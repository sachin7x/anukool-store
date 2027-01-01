import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { pool } from '../lib/db.js';
import { safeOrder } from '../middleware/security.js';

const router = Router();

// Guest order lookup: email + phone must both match. Stricter limit than /api default.
const lookupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
});

async function getItems(orderId) {
  const { rows } = await pool.query(
    'SELECT product_id,product_name,unit_price_paise,quantity,line_total_paise FROM order_items WHERE order_id=$1 ORDER BY id',
    [orderId],
  );
  return rows.map(item => ({
    productId: item.product_id === null ? null : Number(item.product_id),
    name: item.product_name,
    price: item.unit_price_paise / 100,
    qty: item.quantity,
    lineTotal: item.line_total_paise / 100,
  }));
}

router.post('/lookup', lookupLimiter, async (req, res, next) => {
  const parsed = z.object({
    email: z.string().email().max(254),
    phone: z.string().trim().min(8).max(20),
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Enter the email and phone used at checkout.' });
  try {
    const { rows } = await pool.query(
      `SELECT * FROM orders
       WHERE lower(customer_email)=lower($1) AND regexp_replace(customer_phone,'[^0-9]','','g')=regexp_replace($2,'[^0-9]','','g')
       ORDER BY created_at DESC LIMIT 50`,
      [parsed.data.email, parsed.data.phone],
    );
    if (!rows.length) return res.status(404).json({ error: 'No orders found for these details.' });
    const orders = await Promise.all(rows.map(async o => safeOrder(o, await getItems(o.id))));
    res.json({ orders });
  } catch (e) { next(e); }
});

export default router;
