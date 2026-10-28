import test from 'node:test';
import assert from 'node:assert/strict';

const API_BASE = 'http://127.0.0.1:4000';

test('Checkout: POST /api/checkout/create-order requires CSRF', async () => {
  const res = await fetch(`${API_BASE}/api/checkout/create-order`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: [], customer: {} }),
  });
  assert.equal(res.status, 403);
});

test('Checkout: POST /api/checkout/verify-payment requires CSRF', async () => {
  const res = await fetch(`${API_BASE}/api/checkout/verify-payment`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderId: '', razorpay_order_id: '', razorpay_payment_id: '', razorpay_signature: '' }),
  });
  assert.equal(res.status, 403);
});

test('Checkout: GET /api/admin/orders requires auth', async () => {
  const res = await fetch(`${API_BASE}/api/admin/orders`);
  assert.equal(res.status, 401);
});

test('Checkout: GET /api/admin/orders/summary requires auth', async () => {
  const res = await fetch(`${API_BASE}/api/admin/orders/summary`);
  assert.equal(res.status, 401);
});
