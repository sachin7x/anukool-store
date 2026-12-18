import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, Sparkles } from "lucide-react";
import { AnukoolPageHeader, AnukoolPageFooter } from "../components/AnukoolLayout";

function FAQPage({ onBack, onNavigate }) {
  const [openItem, setOpenItem] = useState('Ordering & Payment0');

  const faqs = [
    {
      category: 'Ordering & Payment',
      items: [
        { q: 'What payment options do you support?', a: 'UPI payment is available at checkout and your order is dispatched after we verify payment. Card payment and cash on delivery are not currently offered.' },
        { q: 'Can I cancel or edit my order after placing it?', a: 'Contact us as soon as possible with your order number through the Contact page and we will confirm what is possible before dispatch.' },
        { q: 'Are prices shown in rupees?', a: 'Yes, prices are shown in Indian rupees (₹). Shipping is free within India on orders of ₹999 or more, and ₹99 below that.' },
        { q: 'Do you offer bulk or corporate gifting?', a: 'For festive gifting, company offsites or wedding favors, tell us the occasion and quantity through our Contact page and we will confirm options and pricing for your order.' }
      ]
    },
    {
      category: 'Craft Kits & Making',
      items: [
        { q: 'Do I need any prior craft or sewing experience?', a: 'No. Most Anukool kits are designed for beginners, and each product page lists the skill level and what is included. Textile kits use pre-cut panels; other kits list their own contents.' },
        { q: 'How long does a typical kit take to complete?', a: 'Making time is listed on each product page where we have measured it. Textile kits in the current range list 40–90 minutes.' },
        { q: 'What extra tools do I need at home?', a: 'A clean flat surface is enough to start for most kits. Each product page lists what is in the box where contents are published.' },
        { q: 'Are the materials child-safe?', a: 'Age guidance is listed on each product page where available. Children should craft with adult supervision, especially with small parts, paints, heat or tools.' }
      ]
    },
    {
      category: 'Shipping & Delivery',
      items: [
        { q: 'Where do you ship?', a: 'We currently ship within India. International shipping is not yet available at checkout — we are working on it for customers outside India, and will publish countries, rates and delivery times here when it opens.' },
        { q: 'How does free shipping work?', a: 'Free shipping within India on orders of ₹999 or more. Orders below ₹999 carry a flat ₹99 shipping fee. That is the same rule on product pages, in your bag and at checkout.' },
        { q: 'How can I track my shipment?', a: 'Keep your order number safe. Dispatch updates are shared using the contact details on your order.' }
      ]
    },
    {
      category: 'Returns & Refunds',
      items: [
        { q: 'What is your return policy?', a: 'Our full return and exchange details are being finalised and will be published on the Shipping & Returns page. If anything is wrong with your order, contact us with your order number and photos.' },
        { q: 'What if my package arrives damaged?', a: 'Please photograph the damage and contact us as soon as you receive it, with your order number, so we can help.' }
      ]
    }
  ];

  return (
    <div className="anukool-page">
      <AnukoolPageHeader onBack={onBack} />
      <div className="anukool-page-hero">
        <div className="wrap">
          <div className="eyebrow">✦ ANSWERS & ASSISTANCE</div>
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about our kits, materials, Jaipur artisans, and order delivery.</p>
        </div>
      </div>
      <div className="wrap faq-section">
        {faqs.map(cat => (
          <div className="faq-category" key={cat.category}>
            <div className="faq-category-title">
              <Sparkles size={14}/> {cat.category}
            </div>
            {cat.items.map((item, idx) => {
              const id = cat.category + idx;
              const isOpen = openItem === id;
              return (
                <div className="faq-item" key={id}>
                  <button className="faq-q" onClick={() => setOpenItem(isOpen ? '' : id)}>
                    <span>{item.q}</span>
                    <ChevronDown size={17} className={isOpen ? 'faq-chevron open' : 'faq-chevron'}/>
                  </button>
                  {isOpen && <div className="faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        ))}

        <div style={{ textAlign: 'center', padding: '40px 0 60px' }}>
          <p style={{ fontSize: 14, color: '#4a4238', marginBottom: 18 }}>Have a question that is not listed here?</p>
          <button className="button dark-button" onClick={() => onNavigate('contact')}>
            TALK TO OUR TEAM <ArrowUpRight size={16}/>
          </button>
        </div>
      </div>
      <AnukoolPageFooter onNavigate={onNavigate} />
    </div>
  );
}


export default FAQPage;
