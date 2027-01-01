// Coupon validation + discount math. Pure functions — unit-testable without DB.

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase();
}

// Returns a customer-safe error string, or null when the coupon is usable.
export function couponError(coupon, { subtotalPaise, now = new Date() } = {}) {
  if (!coupon) return 'This coupon code is not valid.';
  if (!coupon.active) return 'This coupon is no longer active.';
  if (coupon.expires_at && new Date(coupon.expires_at).getTime() <= now.getTime()) {
    return 'This coupon has expired.';
  }
  if (coupon.max_uses != null && coupon.used_count >= coupon.max_uses) {
    return 'This coupon has reached its usage limit.';
  }
  if (subtotalPaise < coupon.min_subtotal_paise) {
    const min = (coupon.min_subtotal_paise / 100).toFixed(2);
    return `This coupon requires a minimum order of ₹${min}.`;
  }
  return null;
}

// Discount is computed on the items subtotal only (never on shipping),
// capped so the order total can never go below zero.
export function discountFor(coupon, subtotalPaise) {
  if (!coupon) return 0;
  const raw = coupon.discount_type === 'percent'
    ? Math.floor((subtotalPaise * Math.min(coupon.discount_value, 100)) / 100)
    : coupon.discount_value;
  return Math.max(0, Math.min(raw, subtotalPaise));
}
