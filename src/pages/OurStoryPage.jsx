import React from "react";
import { ArrowUpRight } from "lucide-react";
import { AnukoolPageHeader, AnukoolPageFooter } from "../components/AnukoolLayout";

function OurStoryPage({ onBack, onNavigate }) {
  return (
    <div className="anukool-page">
      <AnukoolPageHeader onBack={onBack} />
      <div className="anukool-page-hero">
        <div className="wrap">
          <div className="eyebrow">✦ OUR ROOTS & PHILOSOPHY</div>
          <h1>अनुकूल — Crafted for Connection</h1>
          <p>From Jaipur's historic artisan workshops to your hands: the story of a brand bridging Indian textile heritage with the heartfelt joy of making.</p>
        </div>
      </div>
      <div className="wrap">
        <div className="story-grid">
          <div className="story-visual">
            <img src="/opt/generated-assets-anukool-artisan-hands-crafting-1792356824138-jpg.webp" alt="Artisan hands block printing in Jaipur" className="story-img" />
          </div>
          <div className="story-copy">
            <div className="eyebrow muted">WHERE IT ALL BEGINS</div>
            <h2>The Heritage of Jaipur</h2>
            <p>In the historic alleys of Sanganer and Bagru outside Jaipur, artisan families have practiced the meditative art of wooden block printing for over three centuries. Hand-carved teakwood blocks dip into natural dyes, rhythmic thumps echo in open courtyards, and vibrant textiles dry in the desert sun.</p>
            <p>Every print carries human touch — the slight, beautiful variations that machine prints can never replicate.</p>
          </div>
        </div>

        <div className="story-grid">
          <div className="story-copy">
            <div className="eyebrow muted">THE DILEMMA OF MODERN GIFTING</div>
            <h2>Making Gifts Meaningful Again</h2>
            <p>In a world of mass-produced, one-click purchases, gifting has often lost its soul. We give things out of obligation rather than connection. Yet people yearn for gifts that embody time, thoughtfulness, and personal warmth.</p>
            <p>Anukool was founded with a singular purpose: to enable anyone, regardless of craft skill, to create a stunning, personalized gift that carries their own care and creativity.</p>
          </div>
          <div className="story-visual">
            <img src="/opt/generated-assets-anukool-hero-flatlay-1792356742487-jpg.webp" alt="Handcrafted Anukool gift craft box" className="story-img" />
          </div>
        </div>

        <div className="story-grid">
          <div className="story-visual">
            <img src="/opt/generated-assets-anukool-sku10-quarterly-craft-box-1792359715251-jpg.webp" alt="V K Enterprises Jaipur workshop textiles" className="story-img" />
          </div>
          <div className="story-copy">
            <div className="eyebrow muted">OUR PARENTAGE</div>
            <h2>V K Enterprises, Jaipur</h2>
            <p>Anukool is proudly nurtured by V K Enterprises, an established textile house in Jaipur. Our textile kits begin with the printers and makers behind Jaipur's block-printed cotton.</p>
            <p>When you purchase a textile kit, you are buying work that begins in Jaipur's printing workshops.</p>
          </div>
        </div>

        <div style={{ padding: '60px 0 30px' }}>
          <div className="section-heading">
            <div>
              <div className="eyebrow muted">GENERATIONS OF MASTERY</div>
              <h2>Meet our artisan partners</h2>
            </div>
          </div>
          <p style={{ maxWidth: 720, lineHeight: 1.8 }}>Artisan names, photos and stories are published only with each artisan's permission.</p>
        </div>

        <div style={{ background: '#eef2fb', borderRadius: 20, padding: '44px 36px', margin: '40px 0 60px', border: '1px solid #d5dfef' }}>
          <div className="eyebrow" style={{ color: '#2E3A8A', marginBottom: 12 }}>OUR ETHICAL PROMISE</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: '#2E3A8A', margin: '0 0 16px' }}>Materials &amp; Refills</h2>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: '#455068', maxWidth: 740, margin: 0 }}>
            Textile kits centre on cotton and wooden printing blocks. We publish packaging, dye and refill details only where we can verify them.
          </p>
        </div>

        <div style={{ textAlign: 'center', paddingBottom: 60 }}>
          <button className="button dark-button" onClick={onBack}>
            EXPLORE THE KITS <ArrowUpRight size={16}/>
          </button>
        </div>
      </div>
      <AnukoolPageFooter onNavigate={onNavigate} />
    </div>
  );
}


export default OurStoryPage;
