import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check, ArrowUpRight, ShieldCheck, Heart, ShoppingBag } from 'lucide-react';
import { evaluateGiftIntent } from '../lib/typesafe';
import { money } from '../lib/utils';
import { ProductImage, isPlaceholderPhoto } from './ProductCard';

export default function GiftConciergeModal({
  isOpen,
  onClose,
  catalog,
  onSelectProduct,
  onAddToCart
}) {
  const [prompt, setPrompt] = useState('Diwali gift for family under ₹1000 with block-printed fabric');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const samplePrompts = [
    'Diwali gift for family under ₹1000',
    'Rakhi surprise for creative sibling',
    'Relaxing mindful evening for beginner',
    'Eco-friendly home decor under ₹700'
  ];

  async function handleSearch(queryText) {
    const q = queryText !== undefined ? queryText : prompt;
    if (!q || !q.trim()) return;
    setLoading(true);
    try {
      const evaluation = await evaluateGiftIntent(q, catalog);
      setResults(evaluation);
    } catch (e) {
      console.error('Gift concierge evaluation error:', e);
    } finally {
      setLoading(false);
    }
  }

  // Run initial search when modal opens
  useEffect(() => {
    if (isOpen && !results && catalog && catalog.length > 0) {
      handleSearch(prompt);
    }
  }, [isOpen, catalog]);

  // Handle escape key listener inside modal
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="checkout-modal-backdrop" onClick={onClose}>
      <section
        className="checkout-modal gift-concierge-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Anukool Gift Finder"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: 680, width: '92%', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div className="drawer-heading" style={{ borderBottom: '1px solid #e8e1d7', paddingBottom: 16 }}>
          <div>
            <div className="eyebrow" style={{ color: '#D4AF37', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={14} /> GIFT FINDER
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, margin: '4px 0 0', color: '#2E3A8A' }}>
              Gift Concierge
            </h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close gift concierge">
            <X size={20} />
          </button>
        </div>

        <div style={{ marginTop: 18 }}>
          <p style={{ fontSize: 13, color: '#555', margin: '0 0 12px' }}>
            Tell us who the gift is for and your budget. We will suggest kits that fit — for example, “Diwali gift for my mother under ₹1,000”.
          </p>

          <form
            onSubmit={e => {
              e.preventDefault();
              handleSearch();
            }}
            style={{ display: 'flex', gap: 8, marginBottom: 12 }}
          >
            <input
              type="text"
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="e.g. Mindful relaxing Diwali gift for mom under ₹1000..."
              aria-label="Gift recipient description"
              style={{
                flex: 1,
                padding: '12px 14px',
                border: '1.5px solid #2E3A8A',
                borderRadius: 8,
                fontSize: 13,
                fontFamily: 'inherit'
              }}
            />
            <button
              type="submit"
              className="button dark-button"
              disabled={loading}
              style={{ background: '#2E3A8A', whiteSpace: 'nowrap', padding: '0 20px' }}
            >
              {loading ? 'FINDING…' : 'FIND KITS'}
            </button>
          </form>

          {/* Prompt Presets */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
            {samplePrompts.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPrompt(p);
                  handleSearch(p);
                }}
                style={{
                  background: prompt === p ? '#2E3A8A' : '#EEF0F8',
                  color: prompt === p ? '#fff' : '#2E3A8A',
                  border: 0,
                  borderRadius: 16,
                  padding: '5px 12px',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'background 0.15s'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Results Display */}
          {results && (
            <div>
              {/* Recommendations List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {results.topPicks.map((kit, idx) => (
                  <div
                    key={kit.id}
                    className="concierge-card"
                    style={{
                      display: 'flex',
                      gap: 16,
                      alignItems: 'center',
                      background: idx === 0 ? '#FEFBF5' : '#fff',
                      border: idx === 0 ? '1.5px solid #D4AF37' : '1px solid #e8e1d7',
                      borderRadius: 12,
                      padding: 14,
                      position: 'relative'
                    }}
                  >
                    {idx === 0 && (
                      <div
                        style={{
                          position: 'absolute',
                          top: -10,
                          left: 16,
                          background: '#D4AF37',
                          color: '#1a2060',
                          padding: '2px 8px',
                          borderRadius: 4,
                          fontSize: 9,
                          fontWeight: 800,
                          letterSpacing: '0.05em'
                        }}
                      >
                        ✦ OUR TOP PICK FOR YOU
                      </div>
                    )}
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 8,
                        background: kit.color || '#EEF0F8',
                        overflow: 'hidden',
                        flexShrink: 0,
                        display: 'grid',
                        placeItems: 'center'
                      }}
                    >
                      <ProductImage product={kit} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            color: '#6B8E23',
                            background: '#F0FDF4',
                            padding: '2px 6px',
                            borderRadius: 4
                          }}
                        >
                          {kit.category}
                        </span>
                        <span style={{ fontSize: 11, color: '#666' }}>{kit.craftTime}</span>
                      </div>
                      <h4
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: 15,
                          margin: '4px 0 2px',
                          color: '#2E3A8A'
                        }}
                      >
                        {kit.name}
                      </h4>
                      <p style={{ fontSize: 11, color: '#666', margin: '0 0 6px', lineHeight: 1.4 }}>
                        {kit.description?.slice(0, 85)}…
                      </p>
                      <p style={{ fontSize: 11, color: '#4c5a3a', margin: '0 0 6px' }}>{idx === 0 ? 'Best match for what you described.' : 'Also a good fit.'} {kit.craftTime ? `Making time: ${kit.craftTime}.` : ''}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: 14, color: '#2E3A8A' }}>{money(kit.price)}</strong>
                        <span style={{ fontSize: 11, textDecoration: 'line-through', color: '#999' }}>
                          {money(kit.mrp)}
                        </span>
                      </div>
                    </div>
                    <div className="concierge-card-actions" style={{ display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0 }}>
                      <button
                        className="button dark-button"
                        disabled={isPlaceholderPhoto(kit)}
                        aria-label={isPlaceholderPhoto(kit) ? `${kit.name}: photo coming soon, ordering opens soon` : undefined}
                        onClick={() => {
                          if (isPlaceholderPhoto(kit)) return;
                          if (kit.variantOptions?.length) { onSelectProduct(kit); onClose(); }
                          else onAddToCart(kit.id, 1);
                        }}
                        style={{
                          background: '#2E3A8A',
                          fontSize: 10,
                          padding: '8px 12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                      >
                        <ShoppingBag size={12} /> {isPlaceholderPhoto(kit) ? 'PHOTO COMING SOON' : kit.variantOptions?.length ? 'CHOOSE OPTIONS' : 'ADD TO BAG'}
                      </button>
                      <button
                        onClick={() => {
                          onSelectProduct(kit);
                          onClose();
                        }}
                        style={{
                          background: 'transparent',
                          border: '1px solid #2E3A8A',
                          color: '#2E3A8A',
                          borderRadius: 6,
                          fontSize: 10,
                          fontWeight: 700,
                          padding: '6px 10px',
                          cursor: 'pointer'
                        }}
                      >
                        VIEW DETAILS →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
