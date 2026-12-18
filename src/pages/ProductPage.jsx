import React, { useState, useEffect } from "react";
import {
  ArrowLeft, ShoppingBag, Paintbrush, ShieldCheck, Truck, Share2,
  Check, Heart, ArrowUpRight, Play, Star, ChevronDown, Plus, Minus
} from "lucide-react";
import { money } from "../lib/utils";
import { ProductCard, ProductImage, stockState, isPlaceholderPhoto } from "../components/ProductCard";
import ReviewModal from "../components/ReviewModal";

function ProductPage({
  product: p, products, onBack, onAddToCart, onBuyNow,
  onSelectRelated, isWishlisted, onToggleWishlist, cartCount, onOpenCart, onAddRelated, wishlisted = []
}) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('story');
  const [copied, setCopied] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [variant, setVariant] = useState('');
  const [personalization, setPersonalization] = useState('');
  const [variantError, setVariantError] = useState('');
  const [pin, setPin] = useState('');
  const [pinMessage, setPinMessage] = useState('');
  // Reset gallery/tab/options whenever the product changes — never show the
  // previous product's image or tab on the next product.
  useEffect(() => {
    setActiveImgIndex(0); setQty(1); setActiveTab('story');
    setVariant(''); setPersonalization(''); setVariantError(''); setPin(''); setPinMessage('');
    try {
      const all = JSON.parse(localStorage.getItem('ank_reviews') || '[]');
      setReviewsList(all.filter(r => r.productId === p.id));
    } catch { setReviewsList([]); }
  }, [p.id]);
  const [reviewsList, setReviewsList] = useState(() => {
    try {
      const all = JSON.parse(localStorage.getItem('ank_reviews') || '[]');
      return all.filter(r => r.productId === p.id);
    } catch {
      return [];
    }
  });

  const gallery = [...new Set(p.images && p.images.length > 0 ? p.images : (p.image ? [p.image] : []))];
  const stock = stockState(p);
  const needsVariant = Array.isArray(p.variantOptions) && p.variantOptions.length > 0;
  const isDigital = !!p.digital;
  const photoComingSoon = isPlaceholderPhoto(p);
  const purchaseDisabled = photoComingSoon || stock.key === 'out' || stock.key === 'coming-soon';
  const isTextile = p.category === 'Gifting & Fabric' && !isDigital;
  const currentImg = gallery[activeImgIndex] || gallery[0] || null;

  const related = products.filter(item => item.id !== p.id && item.category === p.category).slice(0, 4);

  function shareKit() {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="product-page">

      <div className="wrap">
        <nav className="product-breadcrumbs" aria-label="Breadcrumb">
          <button onClick={onBack}>Store</button>
          <span>/</span>
          <button onClick={onBack}>{p.category}</button>
          <span>/</span>
          <b>{p.name}</b>
        </nav>

        <section className="product-hero-layout">
          {/* Gallery Column */}
          <div className="product-gallery">
            <div className="product-gallery-main" style={{ background: p.color }}>
              <span className="product-gallery-badge">{p.tag || 'Craft Kit'}</span>
              {currentImg ? (
                <span className="product-image-frame is-loaded">
                  <img key={p.id + currentImg} src={currentImg} alt={p.name} fetchPriority="high" decoding="async" />
                </span>
              ) : (
                <ProductImage product={p} className="product-gallery-placeholder" />
              )}
            </div>

            {gallery.length > 1 && (
              <div className="product-thumbs">
                {gallery.map((img, i) => (
                  <button
                    aria-label={`Show photo ${i + 1} of ${p.name}`}
                    key={img + i}
                    className={`product-thumb-btn ${activeImgIndex === i ? 'active' : ''}`}
                    onClick={() => setActiveImgIndex(i)}
                  >
                    <img src={img} alt={`${p.name} photo ${i + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            )}

            {p.video && (
              <button
                className="watch-video-btn"
                onClick={() => {
                  setActiveTab('video');
                  document.querySelector('.product-deep-dive')?.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  marginTop: 12,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '9px 18px',
                  background: 'var(--anukool-indigo, #2E3A8A)',
                  color: '#fff',
                  border: 0,
                  borderRadius: 99,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  width: 'fit-content'
                }}
              >
                <Play size={14} fill="currentColor" /> WATCH MAKING REEL (HD)
              </button>
            )}

            <div className="trust-row" style={{ padding: '16px 0 0', justifyContent: 'flex-start', gap: 20 }}>
              <div><Paintbrush/><span>{isTextile ? 'Block-printed in Jaipur' : isDigital ? 'Patterns from Jaipur' : 'Jaipur-inspired craft'}</span></div>
              <div><ShieldCheck/><span>Step-by-step guide included</span></div>
              {!isDigital && <div><Truck/><span>Free shipping in India ₹999+</span></div>}
            </div>
          </div>

          {/* Info Column */}
          <div className="product-info-panel">
            <span className="product-tag-pill">{p.category}</span>
            <h1>{p.name}</h1>

            <div className="product-review-summary">
              <span>{reviewsList.length ? `${reviewsList.length} review${reviewsList.length === 1 ? '' : 's'} on this device` : 'No reviews yet'}</span>
              <button
                onClick={shareKit}
                aria-label={`Share ${p.name}`}
                style={{ marginLeft: 'auto', background: 'none', border: 0, color: '#4a4238', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, minHeight: 44 }}
              >
                <Share2 size={13}/> {copied ? 'Link Copied!' : 'Share kit'}
              </button>
            </div>

            <div className="product-pricing-card">
              <div className="product-price-line">
                <strong>{money(p.price)}</strong>
                {p.mrp && p.mrp > p.price && (
                  <>
                    <span className="mrp">{money(p.mrp)}</span>
                    <span className="save-pill">Save {money(p.mrp - p.price)}</span>
                  </>
                )}
              </div>
              <div className="product-tax-note">{isDigital ? 'Digital product — no shipping charge.' : 'Prices in ₹. Free shipping within India on orders of ₹999 or more; ₹99 below that.'}</div>
            </div>

            <p className="product-description-lead">{p.description}</p>

            {photoComingSoon && (
              <p className="photo-coming-soon-note" role="status">Photo coming soon — ordering opens soon for this kit.</p>
            )}
            {!isDigital && !photoComingSoon && (
            <div className="product-perks-checklist">
              <div><Check size={16}/> Contents listed in full below — check before you buy</div>
              {isTextile && <div><Check size={16}/> Block-printed Jaipur cotton panels in this kit</div>}
              <div><Check size={16}/> Step-by-step guide included</div>
            </div>
            )}

            <div className="detail-stock" style={{ margin: 0 }}>
              <span className={photoComingSoon || stock.key === 'out' || stock.key === 'coming-soon' ? 'stock-dot out' : 'stock-dot'}/>
              {photoComingSoon ? 'Photo coming soon — ordering opens soon' : stock.label}{!photoComingSoon && stock.key === 'in' && !isDigital ? ' — ready to ship from Jaipur' : ''}
            </div>

            {needsVariant && !photoComingSoon && (
              <label className="variant-field">
                <span>{p.variantLabel || 'Choose an option'} *</span>
                <select value={variant} onChange={e => { setVariant(e.target.value); setVariantError(''); }} aria-label={`${p.variantLabel || 'Choose an option'} for ${p.name}`} required>
                  <option value="">Please choose…</option>
                  {p.variantOptions.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </label>
            )}
            {p.personalization && !photoComingSoon && (
              <label className="variant-field">
                <span>Personalisation (optional) — name, initials or date</span>
                <input value={personalization} onChange={e => setPersonalization(e.target.value)} maxLength={40} placeholder="e.g. For Ananya, 2026" aria-label={`Personalisation for ${p.name}`} />
              </label>
            )}
            {variantError && <p className="card-error" role="alert">{variantError}</p>}

            <div className="product-purchase-row">
              {!isDigital && !photoComingSoon && (
                <div className="product-qty-selector">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Minus size={13}/></button>
                  <span aria-label={`Quantity ${qty}`}>{qty}</span>
                  <button onClick={() => setQty(Math.min(p.stock || 99, qty + 1))} disabled={qty >= p.stock} aria-label="Increase quantity"><Plus size={13}/></button>
                </div>
              )}
              <button className="button dark-button product-add-cart-btn" disabled={purchaseDisabled}
                onClick={() => {
                  if (needsVariant && !variant) { setVariantError(`Please choose an option for ${p.name} first.`); return; }
                  onAddToCart(isDigital ? 1 : qty, { variant: variant || null, personalization });
                }}>
                {photoComingSoon ? 'PHOTO COMING SOON — ORDERING OPENS SOON' : stock.key === 'out' ? 'SOLD OUT' : stock.key === 'coming-soon' ? 'COMING SOON' : <>ADD TO BAG · {money(p.price * (isDigital ? 1 : qty))}</>}
              </button>
              <button className="button product-buy-now-btn" disabled={purchaseDisabled}
                onClick={() => {
                  if (needsVariant && !variant) { setVariantError(`Please choose an option for ${p.name} first.`); return; }
                  onBuyNow(isDigital ? 1 : qty, { variant: variant || null, personalization });
                }}>
                BUY NOW <ArrowUpRight size={15}/>
              </button>
              <button
                className={`product-wish-btn ${isWishlisted ? 'saved' : ''}`}
                onClick={onToggleWishlist}
                aria-label={isWishlisted ? `Remove ${p.name} from saved` : `Save ${p.name}`}
                aria-pressed={!!isWishlisted}
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'}/>
              </button>
            </div>

            {isDigital ? (
              <div className="digital-terms">
                <h3>Digital subscription — how it works</h3>
                <ul>
                  <li>Delivered digitally. No shipping, no PIN code, nothing physical is posted.</li>
                  <li>Subscription duration, renewal, cancellation and access details will be published here before ordering opens.</li>
                </ul>
              </div>
            ) : (
              <>
                <form className="pin-check" onSubmit={e => {
                  e.preventDefault();
                  if (!/^\d{6}$/.test(pin.trim())) setPinMessage('Please enter a valid 6-digit Indian PIN code.');
                  else setPinMessage(`PIN ${pin.trim()} format looks right. We ship within India: free on orders of ₹999 or more, ₹99 below that. Delivery date is shared after dispatch.`);
                }}>
                  <label htmlFor="pin-input">Check delivery PIN code</label>
                  <div>
                    <input id="pin-input" inputMode="numeric" maxLength={6} value={pin} onChange={e => setPin(e.target.value.replace(/[^0-9]/g, ''))} placeholder="e.g. 302001" aria-label="Delivery PIN code" />
                    <button type="submit" className="button">CHECK</button>
                  </div>
                  {pinMessage && <p role="status">{pinMessage}</p>}
                </form>
                <div className="buy-trust">
                  <p><Truck size={15}/> Free shipping in India on orders of ₹999 or more · ₹99 below ₹999. International shipping is not yet available at checkout.</p>
                  <p><ShieldCheck size={15}/> Payment is verified before dispatch. See Shipping &amp; Returns for the current policy.</p>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Deep Dive Tabs */}
        <section className="product-deep-dive">
          <div className="product-tabs-nav">
            {p.video && (
              <button className={`product-tab-link ${activeTab === 'video' ? 'active' : ''}`} onClick={() => setActiveTab('video')}>
                Watch Making Video 📹
              </button>
            )}
            <button className={`product-tab-link ${activeTab === 'story' ? 'active' : ''}`} onClick={() => setActiveTab('story')}>
              The Craft Experience
            </button>
            <button className={`product-tab-link ${activeTab === 'box' ? 'active' : ''}`} onClick={() => setActiveTab('box')}>
              {isDigital ? "What's included" : "What's in the Box"}
            </button>
            <button className={`product-tab-link ${activeTab === 'how' ? 'active' : ''}`} onClick={() => setActiveTab('how')}>
              How to Make It
            </button>
            <button className={`product-tab-link ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>
              Specifications
            </button>
          </div>

          <div className="product-tab-panel">
            {p.video && activeTab === 'video' && (
              <div>
                <h3>Watch how it comes together</h3>
                <p>See a real maker unbox and craft this project step-by-step:</p>
                <div className="product-video-preview">
                  <video
                    src={p.video}
                    poster={p.image}
                    controls
                    playsInline
                    preload="metadata"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      const fb = e.target.parentElement?.querySelector('.video-error-fallback');
                      if (fb) fb.style.display = 'block';
                    }}
                  />
                  <div className="video-error-fallback" style={{ display: 'none', position: 'relative' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 14 }} />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', borderRadius: 14, color: '#fff', flexDirection: 'column', gap: 8 }}>
                      <Play size={44} fill="currentColor" />
                      <span style={{ fontSize: 13, fontWeight: 700 }}>Artisan Making Video</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'story' && (
              <div>
                <h3>{isDigital ? 'Patterns from Jaipur, delivered digitally' : 'Made to be made by hand'}</h3>
                <p>{p.description}</p>
                {isTextile
                  ? <p>The fabric panels in this kit are block-printed in Jaipur using carved wooden blocks. Slight variations between prints are part of hand printing.</p>
                  : isDigital
                    ? <p>These patterns are drawn from Jaipur block-print motifs and delivered as digital files. Nothing physical is posted.</p>
                    : <p>This kit is part of Anukool's Jaipur-inspired DIY range. It is not a textile kit — the contents for this project are listed below.</p>}
              </div>
            )}

            {activeTab === 'box' && (
              <div>
                <h3>Everything you need is packed inside</h3>
                <p>{isDigital ? 'Your digital subscription includes:' : 'Packed inside this kit:'}</p>
                {p.components ? (
                <div className="components-pill-list">
                  {p.components
                    .split(',')
                    .map((item, idx) => (
                      <div className="component-item-pill" key={item + idx}>
                        <Check size={16}/> {item.trim()}
                      </div>
                    ))}
                </div>
                ) : (
                  <p>The full contents list for this kit will be published here before ordering opens.</p>
                )}
              </div>
            )}

            {activeTab === 'how' && (
              <div>
                <h3>Three simple steps to completion</h3>
                <div className="how-steps" style={{ padding: '16px 0 0' }}>
                  <div className="how-step">
                    <div className="how-step-num">1</div>
                    <h3>{isDigital ? 'Open & Choose' : 'Unbox & Prep'}</h3>
                    <p>{isDigital ? 'Open your pattern files and choose a project.' : p.category === 'Food' ? 'Wash hands, clear a clean work surface, and read the guide once before starting.' : p.category === 'Gardening' ? 'Choose a spot with the light this plant needs and lay out the kit contents.' : 'Lay out the kit contents on a clean flat table and read the guide once before starting.'}</p>
                  </div>
                  <div className="how-step">
                    <div className="how-step-num">2</div>
                    <h3>{isDigital ? 'Print & Make' : p.category === 'Food' ? 'Make & Taste' : p.category === 'Gardening' ? 'Plant & Settle' : 'Assemble & Embellish'}</h3>
                    <p>{isDigital ? 'Print a pattern at the size you need and follow the project guide.' : 'Follow the step-by-step guide included with this kit.'}</p>
                  </div>
                  <div className="how-step">
                    <div className="how-step-num">3</div>
                    <h3>{p.category === 'Food' ? 'Serve & Share' : p.category === 'Gardening' ? 'Water & Watch' : 'Finish & Gift'}</h3>
                    <p>{p.category === 'Food' ? 'Serve fresh and share it while it is at its best.' : p.category === 'Gardening' ? 'Water as guided and watch it settle in over the coming days.' : 'Finish the piece, add your personal touch, and gift it or keep it for your home.'}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                <h3>Kit Specifications</h3>
                <table className="product-specs-table">
                  <tbody>
                    {p.materials && <tr><td>Materials</td><td>{p.materials}</td></tr>}
                    {p.dimensions && <tr><td>Dimensions</td><td>{p.dimensions}</td></tr>}
                    <tr><td>From</td><td>Anukool, Jaipur, Rajasthan</td></tr>
                    {p.craftTime && <tr><td>Craft Time</td><td>{p.craftTime}</td></tr>}
                    {p.difficulty && <tr><td>Skill Level</td><td>{p.difficulty}</td></tr>}
                    <tr><td>Customization</td><td>{p.customization || 'No options for this kit'}</td></tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section style={{ margin: '40px 0 60px' }}>
          <div className="section-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow muted">REVIEWS</div>
              <h2>{reviewsList.length ? `${reviewsList.length} review${reviewsList.length === 1 ? '' : 's'}` : 'No reviews yet'}</h2>
            </div>
            <button
              className="button dark-button"
              onClick={() => setShowReviewModal(true)}
              style={{ background: '#2E3A8A', color: '#fff', fontSize: 11, padding: '10px 18px' }}
            >
              + WRITE A REVIEW
            </button>
          </div>

          <div className="reviews-grid">
            {reviewsList.map(r => (
              <div className="review-card" key={r.id} style={{ border: '2px solid #D4AF37' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="stars" style={{ color: '#D4AF37' }}>
                    {"★".repeat(r.rating || 5)}{"☆".repeat(5 - (r.rating || 5))}
                  </div>
                  <span style={{ fontSize: 10, background: '#FEF3C7', color: '#92400E', padding: '2px 8px', borderRadius: 99, fontWeight: 700 }}>
                    {r.craftExperience || 'Maker'}
                  </span>
                </div>
                {r.title && <h4 style={{ margin: '8px 0 4px', fontSize: 14, color: '#2E3A8A' }}>{r.title}</h4>}
                <p>"{r.body}"</p>
                {r.photo && (
                  <div style={{ margin: '10px 0' }}>
                    <img
                      src={r.photo}
                      alt="Maker's finished craft"
                      style={{ width: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 8, border: '1px solid #e8e1d7' }}
                    />
                  </div>
                )}
                <div className="review-author">
                  <strong>{r.author} {r.city ? `(${r.city})` : ''}</strong>
                  <span className="review-verified">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : 'Date not recorded'} · submitted on this device</span>
                </div>
              </div>
            ))}

            {reviewsList.length === 0 && (
              <p className="no-reviews">No reviews for this kit yet. If you have made it, your honest review — with the date — will appear here.</p>
            )}
          </div>
        </section>

        {/* Related Products Grid */}
        {related.length > 0 && (
          <section style={{ margin: '40px 0 80px' }}>
            <div className="section-heading">
              <div>
                <div className="eyebrow muted">COMPLETE THE OCCASION</div>
                <h2>You might also love</h2>
              </div>
              <button className="text-link" onClick={onBack}>VIEW ALL KITS <ArrowUpRight size={14}/></button>
            </div>
            <div className="product-grid">
              {related.map(item => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onAdd={(opts) => onAddRelated && onAddRelated(item, opts)}
                  onOpen={() => onSelectRelated(item)}
                  saved={wishlisted.includes(item.id)}
                  onSave={() => onToggleWishlist(item.id)}
                />
              ))}
            </div>
          </section>
        )}
      </div>


      {showReviewModal && (
        <ReviewModal
          product={p}
          onClose={() => setShowReviewModal(false)}
          onReviewSubmitted={(newRev) => {
            setReviewsList(prev => [newRev, ...prev]);
            setShowReviewModal(false);
          }}
        />
      )}
    </div>
  );
}

export default ProductPage;
