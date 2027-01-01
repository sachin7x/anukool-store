import { Router } from 'express';
import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { z } from 'zod';
import { pool } from '../lib/db.js';
import { normalizeCode, couponError, discountFor } from '../lib/coupons.js';
import { createCheckoutSession, retrieveCheckoutSession, stripeEnabled, verifyWebhookSignature } from '../lib/stripe.js';
import { sendOrderConfirmation } from '../lib/email.js';
const router = Router();
const checkoutSchema = z.object({
  items:z.array(z.object({productId:z.coerce.number().int().positive(),quantity:z.coerce.number().int().min(1).max(20)})).min(1).max(50),
  customer:z.object({name:z.string().trim().min(2).max(120),email:z.string().email().max(254),phone:z.string().trim().min(8).max(20),addressLine1:z.string().trim().min(3).max(200),addressLine2:z.string().max(200).optional().default(''),city:z.string().trim().min(2).max(100),state:z.string().trim().min(2).max(100),postalCode:z.string().trim().min(4).max(12),country:z.string().trim().min(2).max(80).default('India')}),
  couponCode:z.string().trim().max(40).optional(),
  paymentMethod:z.enum(['razorpay','stripe']).optional().default('razorpay'),
});
function razorpay(){if(!process.env.RAZORPAY_KEY_ID||!process.env.RAZORPAY_KEY_SECRET)throw new Error('Razorpay credentials are not configured.');return new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});}

// Preview a coupon before checkout (public, rate-limited by /api limiter).
router.post('/validate-coupon', async (req, res, next) => {
  const parsed = z.object({
    code: z.string().trim().min(1).max(40),
    subtotal: z.coerce.number().int().min(0).max(500000000),
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid coupon check.' });
  try {
    const { rows } = await pool.query('SELECT * FROM coupons WHERE code=$1', [normalizeCode(parsed.data.code)]);
    const coupon = rows[0];
    const err = couponError(coupon, { subtotalPaise: parsed.data.subtotal });
    if (err) return res.json({ valid: false, error: err });
    const discount = discountFor(coupon, parsed.data.subtotal);
    res.json({ valid: true, code: coupon.code, discountType: coupon.discount_type, discountValue: coupon.discount_value, discountPaise: discount, discount: discount / 100 });
  } catch (e) { next(e); }
});

router.post('/create-order', async(req,res,next)=>{
 const parsed=checkoutSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({error:'Check the checkout details.',details:parsed.error.flatten()});
 const client=await pool.connect();let order;let orderItems=[];
 try {
  await client.query('BEGIN');
  const quantities=new Map();for(const item of parsed.data.items)quantities.set(item.productId,(quantities.get(item.productId)||0)+item.quantity);
  const ids=[...quantities.keys()];const {rows:products}=await client.query('SELECT * FROM products WHERE id=ANY($1::bigint[]) AND active=TRUE ORDER BY id FOR UPDATE',[ids]);
  if(products.length!==ids.length){await client.query('ROLLBACK');return res.status(400).json({error:'One or more products are no longer available.'});}
  let subtotal=0;const items=[];
  for(const p of products){const quantity=quantities.get(Number(p.id));if(p.stock<quantity){await client.query('ROLLBACK');return res.status(409).json({error:`Not enough stock for ${p.name}.`});}const line=p.price_paise*quantity;subtotal+=line;items.push({productId:Number(p.id),name:p.name,pricePaise:p.price_paise,quantity,lineTotal:line});}
  const shipping=subtotal>=99900?0:9900;

  // --- Coupon application (locked row, atomic usage increment) ---
  let discountPaise=0,coupon=null;
  const couponCode=parsed.data.couponCode?normalizeCode(parsed.data.couponCode):null;
  if(couponCode){
   const {rows:cRows}=await client.query('SELECT * FROM coupons WHERE code=$1 FOR UPDATE',[couponCode]);
   coupon=cRows[0];
   const cerr=couponError(coupon,{subtotalPaise:subtotal});
   if(cerr){await client.query('ROLLBACK');return res.status(400).json({error:cerr});}
   discountPaise=discountFor(coupon,subtotal);
   const used=await client.query('UPDATE coupons SET used_count=used_count+1,updated_at=NOW() WHERE id=$1 AND (max_uses IS NULL OR used_count<max_uses) RETURNING id',[coupon.id]);
   if(!used.rowCount){await client.query('ROLLBACK');return res.status(409).json({error:'This coupon has just reached its usage limit.'});}
  }
  const total=subtotal+shipping-discountPaise;if(total<=0||total>500000000){await client.query('ROLLBACK');return res.status(400).json({error:'Order total is outside allowed limits.'});}
  const orderNumber=`MG-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  const address={addressLine1:parsed.data.customer.addressLine1,addressLine2:parsed.data.customer.addressLine2,city:parsed.data.customer.city,state:parsed.data.customer.state,postalCode:parsed.data.customer.postalCode,country:parsed.data.customer.country};
  const inserted=await client.query(`INSERT INTO orders(order_number,customer_name,customer_email,customer_phone,shipping_address,subtotal_paise,shipping_paise,discount_paise,coupon_code,total_paise) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,[orderNumber,parsed.data.customer.name,parsed.data.customer.email.toLowerCase(),parsed.data.customer.phone,address,subtotal,shipping,discountPaise,coupon?coupon.code:null,total]);order=inserted.rows[0];
  for(const item of items){await client.query('INSERT INTO order_items(order_id,product_id,product_name,unit_price_paise,quantity,line_total_paise) VALUES($1,$2,$3,$4,$5,$6)',[order.id,item.productId,item.name,item.pricePaise,item.quantity,item.lineTotal]);await client.query('UPDATE products SET stock=stock-$1,updated_at=NOW() WHERE id=$2',[item.quantity,item.productId]);}
  if(coupon){await client.query('INSERT INTO coupon_redemptions(order_id,coupon_id,discount_paise) VALUES($1,$2,$3)',[order.id,coupon.id,discountPaise]);}
  orderItems=items;
  await client.query('COMMIT');
 }catch(e){await client.query('ROLLBACK').catch(()=>{});return next(e);}finally{client.release();}

 // --- Payment provider selection ---
 if(parsed.data.paymentMethod==='stripe'){
  if(!stripeEnabled()){await releaseStockAndFail(order.id,'payment_failed');return res.status(503).json({error:'Card payments are not configured yet. Please use UPI or Razorpay.'});}
  try {
   const frontendOrigin=(process.env.FRONTEND_ORIGIN||'').split(',')[0].trim()||'http://localhost:5173';
   const session=await createCheckoutSession(order,orderItems,{frontendOrigin});
   await pool.query('UPDATE orders SET stripe_session_id=$1,updated_at=NOW() WHERE id=$2',[session.id,order.id]);
   return res.status(201).json({payment:'stripe',checkoutUrl:session.url,orderId:order.id,orderNumber:order.order_number,amount:order.total_paise,currency:'INR',customer:{name:order.customer_name,email:order.customer_email,phone:order.customer_phone}});
  }catch(e){await releaseStockAndFail(order.id,'payment_failed');return next(e);}
 }
 try {
  const rp=await razorpay().orders.create({amount:order.total_paise,currency:'INR',receipt:order.order_number,notes:{internal_order_id:order.id,order_number:order.order_number}});
  await pool.query('UPDATE orders SET razorpay_order_id=$1,updated_at=NOW() WHERE id=$2',[rp.id,order.id]);
  res.status(201).json({orderId:order.id,orderNumber:order.order_number,amount:order.total_paise,currency:'INR',razorpayOrderId:rp.id,keyId:process.env.RAZORPAY_KEY_ID,discountPaise:order.discount_paise||discountPaise,customer:{name:order.customer_name,email:order.customer_email,phone:order.customer_phone}});
 }catch(e){await releaseStockAndFail(order.id,'payment_failed');next(e);}
});

router.post('/verify-payment',async(req,res,next)=>{
 const schema=z.object({orderId:z.string().uuid(),razorpay_order_id:z.string().min(1),razorpay_payment_id:z.string().min(1),razorpay_signature:z.string().regex(/^[a-f0-9]{64}$/i)});const p=schema.safeParse(req.body);if(!p.success)return res.status(400).json({error:'Invalid payment verification payload.'});
 try {const {orderId,razorpay_order_id,razorpay_payment_id,razorpay_signature}=p.data;const {rows}=await pool.query('SELECT * FROM orders WHERE id=$1',[orderId]);const order=rows[0];if(!order||order.razorpay_order_id!==razorpay_order_id)return res.status(400).json({error:'Order does not match this payment.'});const expected=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');const a=Buffer.from(expected,'hex'),b=Buffer.from(razorpay_signature,'hex');if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return res.status(400).json({error:'Payment signature verification failed.'});const updated=await pool.query(`UPDATE orders SET payment_status='authorized',status=CASE WHEN status='awaiting_payment' THEN 'paid' ELSE status END,razorpay_payment_id=$1,updated_at=NOW() WHERE id=$2 AND payment_status IN ('created','authorized','captured') RETURNING *`,[razorpay_payment_id,orderId]);res.json({verified:true,orderNumber:order.order_number});
  const fresh=updated.rows[0];if(fresh&&fresh.status==='paid')void notifyOrderPaid(fresh.id);}catch(e){next(e);}
});

// Stripe return-URL verification: customer lands on /?stripe_session_id=cs_...
// Webhook may lag; this retrieves the session and marks the order paid.
router.get('/verify-stripe', async (req, res, next) => {
  const sessionId = String(req.query.session_id || '');
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return res.status(400).json({ error: 'Invalid session id.' });
  if (!stripeEnabled()) return res.status(503).json({ error: 'Card payments are not configured.' });
  try {
    const session = await retrieveCheckoutSession(sessionId);
    const orderId = session?.metadata?.order_id;
    if (!orderId) return res.status(404).json({ error: 'Order not found for this session.' });
    const paid = session.payment_status === 'paid';
    if (paid) {
      const { rows } = await pool.query(
        `UPDATE orders SET payment_status='captured',status=CASE WHEN status='awaiting_payment' THEN 'processing' ELSE status END,stripe_payment_intent=$1,updated_at=NOW() WHERE id=$2 AND payment_status IN ('created','authorized') RETURNING *`,
        [session.payment_intent || null, orderId],
      );
      if (rows[0]) void notifyOrderPaid(rows[0].id);
    }
    res.json({ paid, orderNumber: session.metadata?.order_number, paymentStatus: session.payment_status });
  } catch (e) { next(e); }
});

async function notifyOrderPaid(orderId) {
  try {
    const { rows } = await pool.query('SELECT * FROM orders WHERE id=$1', [orderId]);
    const order = rows[0];
    if (!order || order.email_sent_at) return;
    const { rows: items } = await pool.query('SELECT product_name,quantity,line_total_paise FROM order_items WHERE order_id=$1', [orderId]);
    const mapped = items.map(i => ({ name: i.product_name, quantity: i.quantity, lineTotal: i.line_total_paise }));
    const result = await sendOrderConfirmation(order, mapped);
    if (result?.sent) await pool.query('UPDATE orders SET email_sent_at=NOW() WHERE id=$1', [orderId]);
  } catch (e) {
    console.error('[email] order confirmation failed:', e.message);
  }
}

async function releaseStockAndFail(orderId,status){const client=await pool.connect();try{await client.query('BEGIN');const r=await client.query('SELECT * FROM orders WHERE id=$1 FOR UPDATE',[orderId]);const o=r.rows[0];if(o&&!o.stock_released&&['awaiting_payment','payment_failed'].includes(o.status)){const items=await client.query('SELECT product_id,quantity FROM order_items WHERE order_id=$1',[orderId]);for(const i of items.rows)if(i.product_id)await client.query('UPDATE products SET stock=stock+$1,updated_at=NOW() WHERE id=$2',[i.quantity,i.product_id]);if(o.coupon_code)await client.query('UPDATE coupons SET used_count=GREATEST(used_count-1,0),updated_at=NOW() WHERE code=$1',[o.coupon_code]);await client.query('UPDATE orders SET status=$1,payment_status=$2,stock_released=TRUE,updated_at=NOW() WHERE id=$3',[status,'failed',orderId]);}await client.query('COMMIT');}catch(e){await client.query('ROLLBACK');throw e;}finally{client.release();}}
export async function handleRazorpayWebhook(req,res){
 const secret=process.env.RAZORPAY_WEBHOOK_SECRET;if(!secret)return res.status(503).json({error:'Webhook secret is not configured.'});const signature=req.get('x-razorpay-signature');if(!signature)return res.status(400).json({error:'Missing webhook signature.'});const expected=crypto.createHmac('sha256',secret).update(req.body).digest('hex');const a=Buffer.from(expected,'hex'),b=Buffer.from(signature,'hex');if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return res.status(400).json({error:'Invalid webhook signature.'});
 try {const event=JSON.parse(req.body.toString('utf8'));const eventId=req.get('x-razorpay-event-id')||crypto.createHash('sha256').update(req.body).digest('hex');const already=await pool.query('SELECT 1 FROM razorpay_webhook_events WHERE event_id=$1',[eventId]);if(already.rowCount)return res.status(200).json({received:true,duplicate:true});const entity=event.payload?.payment?.entity;const rpOrderId=entity?.order_id;
  if(event.event==='payment.captured'&&rpOrderId){const upd=await pool.query(`UPDATE orders SET payment_status='captured',status=CASE WHEN status='awaiting_payment' OR status='paid' THEN 'processing' ELSE status END,razorpay_payment_id=COALESCE(razorpay_payment_id,$1),updated_at=NOW() WHERE razorpay_order_id=$2 RETURNING id`,[entity.id,rpOrderId]);if(upd.rows[0])void notifyOrderPaid(upd.rows[0].id);}
  if(event.event==='payment.failed'&&rpOrderId){const r=await pool.query('SELECT id FROM orders WHERE razorpay_order_id=$1',[rpOrderId]);if(r.rows[0])await releaseStockAndFail(r.rows[0].id,'payment_failed');}
  if(event.event==='refund.processed'&&entity?.id){await pool.query(`UPDATE orders SET payment_status='refunded',status='refunded',updated_at=NOW() WHERE razorpay_payment_id=$1`,[entity.id]);}
  await pool.query('INSERT INTO razorpay_webhook_events(event_id,event_type) VALUES($1,$2) ON CONFLICT DO NOTHING',[eventId,event.event]);
  res.status(200).json({received:true});
 }catch(e){console.error('Razorpay webhook processing failed',e);res.status(500).json({error:'Webhook processing failed.'});}
}

// Stripe webhook: checkout.session.completed / expired / async_payment_failed
export async function handleStripeWebhook(req,res){
 const secret=process.env.STRIPE_WEBHOOK_SECRET;if(!secret)return res.status(503).json({error:'Webhook secret is not configured.'});
 if(!verifyWebhookSignature(req.body,req.get('stripe-signature'),secret))return res.status(400).json({error:'Invalid webhook signature.'});
 try {
  const event=JSON.parse(req.body.toString('utf8'));const eventId=event.id||crypto.createHash('sha256').update(req.body).digest('hex');
  const already=await pool.query('SELECT 1 FROM stripe_webhook_events WHERE event_id=$1',[eventId]);if(already.rowCount)return res.status(200).json({received:true,duplicate:true});
  const session=event.data?.object;
  if(event.type==='checkout.session.completed'&&session?.payment_status==='paid'){
   const orderId=session.metadata?.order_id||session.client_reference_id;
   const {rows}=await pool.query(`UPDATE orders SET payment_status='captured',status=CASE WHEN status='awaiting_payment' THEN 'processing' ELSE status END,stripe_session_id=$1,stripe_payment_intent=$2,updated_at=NOW() WHERE (id=$3 OR stripe_session_id=$1) AND payment_status IN ('created','authorized') RETURNING id`,[session.id,session.payment_intent||null,orderId||'00000000-0000-0000-0000-000000000000']);
   if(rows[0])void notifyOrderPaid(rows[0].id);
  }
  if((event.type==='checkout.session.expired'||event.type==='checkout.session.async_payment_failed')&&session?.id){
   const r=await pool.query('SELECT id FROM orders WHERE stripe_session_id=$1',[session.id]);if(r.rows[0])await releaseStockAndFail(r.rows[0].id,'payment_failed');
  }
  await pool.query('INSERT INTO stripe_webhook_events(event_id,event_type) VALUES($1,$2) ON CONFLICT DO NOTHING',[eventId,event.type]);
  res.status(200).json({received:true});
 }catch(e){console.error('Stripe webhook processing failed',e);res.status(500).json({error:'Webhook processing failed.'});}
}
export default router;
