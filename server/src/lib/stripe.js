// Minimal Stripe integration over plain HTTPS (no SDK dependency).
// Env-gated: STRIPE_SECRET_KEY enables Checkout Sessions; STRIPE_WEBHOOK_SECRET
// verifies webhook signatures. Everything fails closed when unset.

import crypto from 'node:crypto';

const API = 'https://api.stripe.com/v1';

export function stripeEnabled() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

async function stripeFetch(path, { method = 'GET', params, idempotencyKey } = {}) {
  const headers = { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` };
  let body;
  if (params) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
    body = new URLSearchParams(params).toString();
  }
  if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
  const res = await fetch(`${API}${path}`, { method, headers, body, signal: AbortSignal.timeout(15_000) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Stripe API ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

// Creates a one-off Stripe coupon so Checkout can apply our order discount.
async function createOrderDiscountCoupon(order) {
  return stripeFetch('/coupons', {
    method: 'POST',
    params: {
      amount_off: String(order.discount_paise),
      currency: 'inr',
      duration: 'once',
      name: `Anukool order ${order.order_number}`.slice(0, 40),
      'metadata[order_id]': order.id,
    },
    idempotencyKey: `coupon-${order.id}`,
  });
}

// Creates a hosted Stripe Checkout Session for an already-created order.
// items: [{name, pricePaise, quantity}]; order: DB row (paise amounts).
// Session total = items + shipping - discount = order.total_paise exactly.
export async function createCheckoutSession(order, items, { frontendOrigin }) {
  const params = {
    mode: 'payment',
    success_url: `${frontendOrigin}/?stripe_session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${frontendOrigin}/?checkout=cancelled`,
    customer_email: order.customer_email,
    'metadata[order_id]': order.id,
    'metadata[order_number]': order.order_number,
    'payment_intent_data[metadata][order_id]': order.id,
    'payment_intent_data[metadata][order_number]': order.order_number,
  };
  items.forEach((item, i) => {
    params[`line_items[${i}][price_data][currency]`] = 'inr';
    params[`line_items[${i}][price_data][unit_amount]`] = String(item.pricePaise);
    params[`line_items[${i}][price_data][product_data][name]`] = item.name;
    params[`line_items[${i}][quantity]`] = String(item.quantity);
  });
  if (order.shipping_paise > 0) {
    const i = items.length;
    params[`line_items[${i}][price_data][currency]`] = 'inr';
    params[`line_items[${i}][price_data][unit_amount]`] = String(order.shipping_paise);
    params[`line_items[${i}][price_data][product_data][name]`] = 'Shipping';
    params[`line_items[${i}][quantity]`] = '1';
  }
  if (order.discount_paise > 0) {
    const coupon = await createOrderDiscountCoupon(order);
    params['discounts[0][coupon]'] = coupon.id;
  }
  return stripeFetch('/checkout/sessions', {
    method: 'POST',
    params,
    idempotencyKey: `order-${order.id}`,
  });
}

export async function retrieveCheckoutSession(sessionId) {
  return stripeFetch(`/checkout/sessions/${encodeURIComponent(sessionId)}`);
}

// Verifies Stripe-Signature header: "t=timestamp,v1=sig[,v0=...]"
export function verifyWebhookSignature(rawBody, header, secret, toleranceSec = 300) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(',').map(p => p.split('=')));
  const timestamp = parts.t;
  const signatures = header.split(',').filter(p => p.startsWith('v1=')).map(p => p.slice(3));
  if (!timestamp || signatures.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > toleranceSec) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody.toString('utf8')}`)
    .digest('hex');
  const a = Buffer.from(expected, 'hex');
  return signatures.some(sig => {
    const b = Buffer.from(sig, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}
