import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { AnukoolPageHeader, AnukoolPageFooter } from "../components/AnukoolLayout";

function HowItWorksPage({ onBack, onNavigate }) {
  return (
    <div className="anukool-page">
      <AnukoolPageHeader onBack={onBack} />
      <div className="anukool-page-hero">
        <div className="wrap">
          <div className="eyebrow">✦ THE GUIDED EXPERIENCE</div>
          <h1>Crafting made joyful, step by step.</h1>
          <p>Most kits are made for beginners. Making time and skill level are listed on each product page and card. Textile kits are one part of the range, alongside art, home, gardening and food kits — each product page describes that kit.</p>
        </div>
      </div>

      <div className="wrap">
        <div className="how-steps">
          <div className="how-step">
            <div className="how-step-visual">
              <img src="/opt/generated-assets-anukool-diwali-craft-kit-1792356758897-jpg.webp" alt="Choose your kit" className="how-step-img" />
              <div className="how-step-num">1</div>
            </div>
            <h3>Choose Your Occasion</h3>
            <p>Choose by occasion or by craft: festive textile kits, painting and clay, home decor, gardening, or sweet-making kits.</p>
          </div>
          <div className="how-step">
            <div className="how-step-visual">
              <img src="/opt/generated-assets-anukool-artisan-hands-crafting-1792356824138-jpg.webp" alt="Make together" className="how-step-img" />
              <div className="how-step-num">2</div>
            </div>
            <h3>Make Together</h3>
            <p>Open the kit and follow the guide included with it. Contents differ by kit and are listed on each product page — textile kits include pre-cut panels, other kits include their own materials.</p>
          </div>
          <div className="how-step">
            <div className="how-step-visual">
              <img src="/opt/generated-assets-anukool-hero-flatlay-1792356742487-jpg.webp" alt="Gift with pride" className="how-step-img" />
              <div className="how-step-num">3</div>
            </div>
            <h3>Gift with Pride</h3>
            <p>Finish the piece, add your personal touch where the kit offers it, and gift it or keep it for your home. Gift packaging is included only where the product page says so.</p>
          </div>
        </div>

        <div style={{ background: '#f5eee3', borderRadius: 20, padding: '40px 36px', marginBottom: 50, border: '1px solid #e5ded2' }}>
          <div className="eyebrow muted" style={{ marginBottom: 14 }}>WHAT IS INSIDE A TEXTILE KIT</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18 }}>
            {[
              'Pre-cut authentic block-printed cotton panels',
              'Coordinating plain backing fabrics and linings',
              'High-grade craft cords, threads, and brass accents',
              'Safe non-toxic adhesives or self-adhesive backings',
              'Illustrated step-by-step instruction booklet',
              'Video guidance where listed on the product page',
              'Gift-ready presentation box where listed'
            ].map(item => (
              <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: '#3f3a34', fontWeight: 600 }}>
                <Check size={16} style={{ color: '#2E3A8A', flexShrink: 0 }}/> {item}
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', paddingBottom: 60 }}>
          <p style={{ fontSize: 14, color: '#4a4238', marginBottom: 20 }}>Ready to begin your hands-on journey?</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="button dark-button" onClick={onBack}>
              EXPLORE KITS NOW <ArrowUpRight size={16}/>
            </button>
            <button className="button" style={{ border: '1.5px solid #2E3A8A', color: '#2E3A8A', background: 'transparent' }} onClick={() => onNavigate('faq')}>
              READ FREQUENT QUESTIONS <ArrowUpRight size={16}/>
            </button>
          </div>
        </div>
      </div>
      <AnukoolPageFooter onNavigate={onNavigate} />
    </div>
  );
}


export default HowItWorksPage;
