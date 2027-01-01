import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCode, couponError, discountFor } from '../server/src/lib/coupons.js';

const base = {
  id: 'c1', code: 'DIWALI100', discount_type: 'percent', discount_value: 10,
  min_subtotal_paise: 0, max_uses: null, used_count: 0,
  active: true, expires_at: null,
};

test('normalizeCode uppercases and trims', () => {
  assert.equal(normalizeCode('  diwali100 '), 'DIWALI100');
  assert.equal(normalizeCode(''), '');
});

test('percent discount math floors correctly', () => {
  assert.equal(discountFor(base, 129900), 12990); // 10% of ₹1,299
  assert.equal(discountFor({ ...base, discount_value: 100 }, 129900), 129900);
});

test('fixed discount capped at subtotal, never negative', () => {
  const fixed = { ...base, discount_type: 'fixed', discount_value: 50000 };
  assert.equal(discountFor(fixed, 129900), 50000);
  assert.equal(discountFor(fixed, 30000), 30000); // capped at subtotal
  assert.equal(discountFor(null, 129900), 0);
});

test('couponError rejects missing/inactive/expired/exhausted/below-min', () => {
  assert.match(couponError(null, { subtotalPaise: 100 }), /not valid/);
  assert.match(couponError({ ...base, active: false }, { subtotalPaise: 100 }), /no longer active/);
  assert.match(couponError({ ...base, expires_at: '2020-01-01T00:00:00Z' }, { subtotalPaise: 100 }), /expired/);
  assert.match(couponError({ ...base, max_uses: 5, used_count: 5 }, { subtotalPaise: 100 }), /usage limit/);
  assert.match(couponError({ ...base, min_subtotal_paise: 100000 }, { subtotalPaise: 99900 }), /minimum order/);
  assert.equal(couponError(base, { subtotalPaise: 100 }), null);
});

test('future expiry is accepted', () => {
  assert.equal(couponError({ ...base, expires_at: '2999-01-01T00:00:00Z' }, { subtotalPaise: 100 }), null);
});
