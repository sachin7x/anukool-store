import React from "react";
import { ArrowUpRight, Truck, ShieldCheck, Package } from "lucide-react";
import { AnukoolPageHeader, AnukoolPageFooter } from "../components/AnukoolLayout";

function ShippingPage({ onBack, onNavigate }) {
  return (
    <div className="anukool-page">
      <AnukoolPageHeader onBack={onBack} />
      <div className="anukool-page-hero">
        <div className="wrap">
          <div className="eyebrow">✦ PAN-INDIA POLICIES</div>
          <h1>Shipping, Delivery & Returns</h1>
          <p>One shipping rule everywhere: free shipping within India on orders of ₹999 or more; ₹99 below that.</p>
        </div>
      </div>
      <div className="wrap policy-section">
        <h2>Delivery Timelines & Rates</h2>
        <p>Orders are packed in Jaipur, Rajasthan. We currently ship within India; international shipping is not yet available at checkout.</p>
        <table className="shipping-table">
          <thead>
            <tr>
              <th>DESTINATION</th>
              <th>ESTIMATED TIME</th>
              <th>SHIPPING FEE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Orders ₹999 and above (within India)</td>
              <td>Shared after dispatch</td>
              <td><strong style={{ color: '#2E3A8A' }}>FREE</strong></td>
            </tr>
            <tr>
              <td>Orders below ₹999 (within India)</td>
              <td>Shared after dispatch</td>
              <td>₹99 flat</td>
            </tr>
            <tr>
              <td>International</td>
              <td colSpan={2}>Not yet available at checkout</td>
            </tr>
          </tbody>
        </table>

        <h2>Returns &amp; Exchanges</h2>
        <p>Full return and exchange details are being finalised and will be published here. If anything is wrong with your order, contact us with your order number and photos.</p>
        <h2>Cash on Delivery</h2>
        <p>Cash on delivery is not currently offered. Checkout uses UPI, and orders are dispatched after payment verification.</p>
        <h2>Damaged or Incomplete Shipments</h2>
        <p>If anything arrives damaged or missing, photograph it and contact us as soon as you receive it, with your order number, so we can help.</p>

        <div style={{ textAlign: 'center', marginTop: 40, paddingBottom: 60 }}>
          <button className="button dark-button" onClick={onBack}>
            BACK TO STORE <ArrowUpRight size={16}/>
          </button>
        </div>
      </div>
      <AnukoolPageFooter onNavigate={onNavigate} />
    </div>
  );
}


export default ShippingPage;
