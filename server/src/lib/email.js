// Transactional email via Resend HTTP API (no SDK dependency).
// Env-gated: without RESEND_API_KEY + EMAIL_FROM, sends are logged and skipped,
// so checkout never blocks on email. Fire-and-forget at call sites.

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export async function sendEmail({ to, subject, html, text }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[email] skipped (RESEND_API_KEY/EMAIL_FROM not set): to=${to} subject="${subject}"`);
    }
    return { sent: false, reason: 'not_configured' };
  }
  const res = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject, html, text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Resend API ${res.status}: ${body.slice(0, 200)}`);
  }
  return { sent: true };
}

function moneyINR(paise) {
  return `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
}

function orderRows(order, items) {
  return (items || []).map(i =>
    `<tr><td>${esc(i.name)}</td><td style="text-align:center">${i.quantity}</td><td style="text-align:right">${moneyINR(i.lineTotal)}</td></tr>`
  ).join('');
}

export async function sendOrderConfirmation(order, items) {
  const addr = order.shipping_address || {};
  const addrLine = [addr.addressLine1, addr.addressLine2, addr.city, addr.state, addr.postalCode, addr.country]
    .filter(Boolean).map(esc).join(', ');
  const discount = order.discount_paise ? `<tr><td>Discount${order.coupon_code ? ` (${esc(order.coupon_code)})` : ''}</td><td></td><td style="text-align:right">-${moneyINR(order.discount_paise)}</td></tr>` : '';
  const html = `
    <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#2b2620">
      <h2 style="color:#2E3A8A">Thank you, ${esc(order.customer_name)} — your order is confirmed.</h2>
      <p>Order <strong>${esc(order.order_number)}</strong> is confirmed. We'll email you again when it ships.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <thead><tr style="border-bottom:2px solid #2E3A8A;text-align:left">
          <th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Amount</th>
        </tr></thead>
        <tbody>${orderRows(order, items)}</tbody>
        <tfoot>
          <tr><td>Subtotal</td><td></td><td style="text-align:right">${moneyINR(order.subtotal_paise)}</td></tr>
          <tr><td>Shipping</td><td></td><td style="text-align:right">${order.shipping_paise ? moneyINR(order.shipping_paise) : 'FREE'}</td></tr>
          ${discount}
          <tr><td><strong>Total paid</strong></td><td></td><td style="text-align:right"><strong>${moneyINR(order.total_paise)}</strong></td></tr>
        </tfoot>
      </table>
      <p style="font-size:13px;color:#6b6257">Delivering to: ${addrLine}</p>
      <p style="font-size:13px;color:#6b6257">Questions? Reply to this email or reach us via the Contact page.</p>
      <p style="font-size:12px;color:#9a8f80">Anukool — Crafted for Connection · V K Enterprises, Jaipur</p>
    </div>`;
  const text = `Order ${order.order_number} confirmed.\nTotal: ${moneyINR(order.total_paise)}\nItems:\n${(items || []).map(i => `- ${i.name} x${i.quantity}`).join('\n')}\nShip to: ${addrLine}`;

  return sendEmail({
    to: order.customer_email,
    subject: `Anukool order ${order.order_number} confirmed`,
    html, text,
  });
}

export async function sendDispatchNotification(order) {
  const html = `
    <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#2b2620">
      <h2 style="color:#C75B39">Your Anukool order is on its way.</h2>
      <p>Order <strong>${esc(order.order_number)}</strong> has been dispatched and is heading to you.</p>
      <p style="font-size:13px;color:#6b6257">Track your parcel via the link shared on WhatsApp, or reply to this email with your order number for an update.</p>
      <p style="font-size:12px;color:#9a8f80">Anukool — Crafted for Connection · V K Enterprises, Jaipur</p>
    </div>`;
  return sendEmail({
    to: order.customer_email,
    subject: `Anukool order ${order.order_number} dispatched`,
    html,
    text: `Order ${order.order_number} has been dispatched.`,
  });
}
