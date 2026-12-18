import React, { useState } from 'react';
import { Heart, Plus, Play } from 'lucide-react';
import { money } from '../lib/utils';

export function stockState(p) {
  if (p.status === 'coming-soon') return { key: 'coming-soon', label: 'Coming soon' };
  if (p.digital) return { key: 'in', label: 'Digital delivery' };
  if (!p.stock || p.stock <= 0) return { key: 'out', label: 'Sold out' };
  if (p.stock <= 10) return { key: 'low', label: `Low stock — only ${p.stock} left` };
  return { key: 'in', label: 'In stock' };
}

export function isPlaceholderPhoto(p) { return !p.image; }

export function ProductImage({ product: p, className = 'product-card-img', eager = false }) {
  const [loaded, setLoaded] = React.useState(false);
  if (p.image) {
    return (
      <span className={`product-image-frame${loaded ? ' is-loaded' : ''}`} aria-hidden={className === 'cart-thumb-img' ? undefined : undefined}>
        <img src={p.image} alt={p.name} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => setLoaded(true)} />
      </span>
    );
  }
  return (
    <span className="product-placeholder" role="img" aria-label={`${p.name} — product photo coming soon`}>
      <span className="product-placeholder-pattern" aria-hidden="true">✳ ✦ ✳</span>
      <strong>{p.name}</strong>
      <small>Photo coming soon</small>
    </span>
  );
}

export function ProductCard({ product: p, onAdd, onOpen, saved, onSave }) {
  const [variant, setVariant] = useState('');
  const [error, setError] = useState('');
  const stock = stockState(p);
  const photoComingSoon = isPlaceholderPhoto(p);
  const purchaseDisabled = photoComingSoon || stock.key === 'out' || stock.key === 'coming-soon';
  const needsVariant = Array.isArray(p.variantOptions) && p.variantOptions.length > 0;
  const discount = p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

  function quickAdd() {
    if (purchaseDisabled) return;
    if (needsVariant && !variant) {
      setError(`Please choose an option for ${p.name} first.`);
      return;
    }
    setError('');
    onAdd({ variant: variant || null, personalization: '' });
  }

  return (
    <article className="product-card">
      <div className="product-art" style={{ background: p.color }}>
        <span className="product-tag">{p.tag}</span>
        {!photoComingSoon && <span className={`stock-badge stock-${stock.key}`}>{stock.label}</span>}
        {p.video && !photoComingSoon && (
          <span className="product-video-badge" title="Watch maker video">
            <Play size={9} fill="currentColor" /> VIDEO
          </span>
        )}
        <button
          className={saved ? 'save-product saved' : 'save-product'}
          aria-label={saved ? `Remove ${p.name} from saved` : `Save ${p.name}`}
          aria-pressed={!!saved}
          onClick={e => { e.stopPropagation(); onSave(); }}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button className="product-art-open" aria-label={`View ${p.name}`} onClick={onOpen}>
          <ProductImage product={p} />
          <span className="art-spark" aria-hidden="true">✳</span>
        </button>
        {needsVariant && !photoComingSoon && (
          <label className="card-variant">
            <span className="sr-only">{p.variantLabel || 'Choose an option'} for {p.name}</span>
            <select value={variant} onChange={e => { setVariant(e.target.value); setError(''); }} aria-label={`${p.variantLabel || 'Choose an option'} for ${p.name}`}>
              <option value="">{p.variantLabel || 'Choose an option'}…</option>
              {p.variantOptions.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </label>
        )}
        <button className="quick-add" onClick={quickAdd} disabled={purchaseDisabled} aria-label={photoComingSoon ? `${p.name}: photo coming soon, ordering opens soon` : `Quick add ${p.name} to bag`}>
          {photoComingSoon ? 'PHOTO COMING SOON' : stock.key === 'out' ? 'SOLD OUT' : stock.key === 'coming-soon' ? 'COMING SOON' : <><Plus size={15} /> QUICK ADD <span>· {money(p.price)}</span></>}
        </button>
      </div>
      <div className="product-details">
        <span className="product-category-label">{p.category}</span>
        <button className="product-title-button" onClick={onOpen} aria-label={`View ${p.name}`}>{p.name}</button>
        {(p.craftTime || p.difficulty) && (
          <div className="product-meta">{[p.craftTime, p.difficulty].filter(Boolean).join(' · ')}</div>
        )}
        {photoComingSoon && <p className="photo-coming-soon-note">Photo coming soon — ordering opens soon</p>}
        <div className="product-bottom">
          <strong>{money(p.price)}</strong>
          {discount > 0 && <span className="card-mrp"><s>{money(p.mrp)}</s> <em>{discount}% off</em></span>}
        </div>
        {error && <p className="card-error" role="alert">{error}</p>}
      </div>
    </article>
  );
}

export default ProductCard;
