import React from 'react';
import { ArrowUpRight } from 'lucide-react';

function Page({ eyebrow, title, intro, children, onBack }) {
  return (
    <div className="anukool-page">
      <div className="anukool-page-hero">
        <div className="wrap">
          <div className="eyebrow">✦ {eyebrow}</div>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </div>
      </div>
      <div className="wrap policy-section">
        {children}
        <div style={{ textAlign: 'center', marginTop: 40, paddingBottom: 60 }}>
          <button className="button dark-button" onClick={onBack}>BACK TO STORE <ArrowUpRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPage({ onBack }) {
  return (
    <Page eyebrow="YOUR INFORMATION" title="Privacy Policy" intro="How Anukool handles the information you share with us." onBack={onBack}>
      <h2>What we collect</h2>
      <p>When you place an order or contact us, we collect the details you provide — name, email, phone and delivery address — so we can fulfil your order and reply to you.</p>
      <h2>How we use it</h2>
      <p>Order details are used for payment verification, packing, dispatch and delivery updates. Contact details are used to answer your message. We do not sell your personal information.</p>
      <h2>Payments</h2>
      <p>Checkout currently uses UPI. Card payment is not currently offered, and Anukool does not ask for or store card numbers on this website.</p>
      <h2>Cookies and local storage</h2>
      <p>This website stores your bag, saved kits and preferences in your own browser so the shop works between visits.</p>
      <h2>Your choices</h2>
      <p>To ask what information we hold about you, or to request a correction or deletion, please use the Contact page.</p>
    </Page>
  );
}

export function TermsPage({ onBack }) {
  return (
    <Page eyebrow="SHOPPING WITH ANUKOOL" title="Terms of Sale" intro="The basics of ordering from Anukool, in plain language." onBack={onBack}>
      <h2>Products and prices</h2>
      <p>Prices are shown in Indian rupees (₹). Kits marked “Photo coming soon — ordering opens soon” cannot be ordered yet; ordering opens once the real product photo and contents are published.</p>
      <h2>Orders and payment</h2>
      <p>An order is confirmed once payment is verified. UPI orders show “payment verification pending” until we confirm receipt — we dispatch only after verification. Card payment and cash on delivery are not currently offered.</p>
      <h2>Shipping</h2>
      <p>Free shipping within India on orders of ₹999 or more. Orders below ₹999 carry a flat ₹99 shipping fee. International shipping is not yet available at checkout.</p>
      <h2>Returns, exchanges and refunds</h2>
      <p>Full return, exchange and refund details are being finalised and will be published here and on the Shipping &amp; Returns page. If anything arrives damaged or incomplete, photograph it and contact us with your order number.</p>
      <h2>Digital products</h2>
      <p>Digital pattern subscriptions are delivered electronically. Duration, renewal, cancellation and access details will be published on the product page before ordering opens.</p>
    </Page>
  );
}

export function ArtisansPage({ onBack }) {
  return (
    <Page eyebrow="JAIPUR ARTISANS" title="The hands behind the blocks" intro="Anukool kits begin in Jaipur's block-printing workshops, where wooden blocks are carved and stamped by hand." onBack={onBack}>
      <h2>Block printing in Sanganer and Bagru</h2>
      <p>For generations, artisan families around Jaipur have carved teakwood blocks, mixed dyes, and stamped cotton panel by panel. The slight variations between prints are the mark of that handwork — no two panels are perfectly identical.</p>
      <h2>How Anukool works with artisans</h2>
      <p>Our textile kits use block-printed cotton prepared in Jaipur, cut and packed into guided kits so a beginner at home can finish a piece they are proud to gift. Artisan names and photos are published only with each artisan's permission.</p>
      <h2>What “handmade” means here</h2>
      <p>Printed panels, tassels and trims are made or finished by hand; some kit components (LED lights, jars, tools) are manufactured items chosen to complete the project. Each product page lists exactly what is in the box.</p>
    </Page>
  );
}

export function SustainabilityPage({ onBack }) {
  return (
    <Page eyebrow="SUSTAINABILITY" title="Made to be kept, not thrown away" intro="Honest notes on materials and packaging — and what we are still working on." onBack={onBack}>
      <h2>Materials</h2>
      <p>Our textile kits centre on cotton fabric and wooden printing blocks. Other kits use glass, clay, paper, seeds and similar materials listed on each product page.</p>
      <h2>Packaging</h2>
      <p>We describe packaging only in terms we can verify, and we have removed earlier wording we could not substantiate.</p>
      <h2>Refills and reuse</h2>
      <p>Where a refill pack is offered for a kit, it is listed as its own product with its contents and price.</p>
      <h2>What we will not claim</h2>
      <p>We will not publish maker counts, ratings or environmental claims we cannot show evidence for. If a number appears on this site, we should be able to explain where it came from.</p>
    </Page>
  );
}

export function NotFoundPage({ onBack, onNavigate }) {
  return (
    <div className="anukool-page">
      <div className="wrap not-found">
        <div className="eyebrow muted">404 — PAGE NOT FOUND</div>
        <h1>This page wandered off the printing table.</h1>
        <p>The link may be old, or the page may have moved. The kits are still here.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="button dark-button" onClick={onBack}>SHOP ALL KITS <ArrowUpRight size={16} /></button>
          <button className="button not-found-secondary" onClick={() => onNavigate('faq')}>READ FAQs</button>
          <button className="button not-found-secondary" onClick={() => onNavigate('contact')}>CONTACT US</button>
        </div>
      </div>
    </div>
  );
}
