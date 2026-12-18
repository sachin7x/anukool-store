import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => fs.readFileSync(path.join(rootDir, f), 'utf8');

const shopperFiles = [
  'src/App.jsx', 'src/components/ProductCard.jsx', 'src/components/GiftConciergeModal.jsx',
  'src/components/AnukoolLayout.jsx', 'src/pages/ProductPage.jsx', 'src/pages/FAQPage.jsx',
  'src/pages/PolicyPages.jsx', 'src/pages/ShippingPage.jsx', 'src/pages/ContactPage.jsx',
  'src/pages/OurStoryPage.jsx', 'src/pages/HowItWorksPage.jsx', 'src/pages/BrandAssetsPage.jsx'
];
const shopperCode = shopperFiles.map(read).join('\n');

test('Pass2-1: unknown paths get a real 404 page, no SPA catch-all rewrite', () => {
  const vercel = JSON.parse(read('vercel.json'));
  const rewrites = vercel.rewrites || [];
  assert.ok(!rewrites.some(r => r.destination === '/index.html'),
    'vercel.json must not rewrite unknown paths to index.html (that returns 200 homepage)');
  const notFound = read('public/404.html');
  assert.ok(notFound.includes('404'), 'public/404.html must exist for Vercel 404 status');
  assert.ok(notFound.includes('Page Not Found | Anukool'), '404 page needs its own title');
  assert.ok(shopperCode.includes("setPage('404')"), 'unknown hash routes must render the 404 view');
});

test('Pass2-2: no loading spinner copy; skeleton + reserved image frames', () => {
  assert.ok(!shopperCode.includes('Loading…'), 'No shopper-visible Loading spinner text');
  assert.ok(read('src/components/AnukoolLayout.jsx').includes('page-skeleton'),
    'Lazy pages must use a layout skeleton');
  const css = read('src/styles.css');
  assert.ok(css.includes('.product-image-frame'), 'Images need reserved pattern frames');
  assert.ok(css.includes('.skeleton-block'), 'Skeleton styles required');
});

test('Pass2-3: no reel testimonial quotes/handles, no nested reel buttons', () => {
  for (const banned of ['reel.quote', 'reel.maker', '@diy_by_priya', '@crafting_delhi', 'bohemian cafe']) {
    assert.ok(!shopperCode.includes(banned), `Must not contain: ${banned}`);
  }
  const app = read('src/App.jsx');
  assert.ok(app.includes('reel-play-toggle'), 'Reel play must be its own real button');
  assert.ok(!app.includes('role="button"\n      tabIndex={0}\n      aria-label={`${playing'),
    'Reel card must not be a button-role wrapper around buttons');
});

test('Pass2-7: placeholder-photo SKUs cannot be purchased by any path', () => {
  const card = read('src/components/ProductCard.jsx');
  assert.ok(card.includes('isPlaceholderPhoto'), 'Placeholder detection required');
  assert.ok(card.includes('PHOTO COMING SOON'), 'Card must label placeholder SKUs');
  assert.ok(card.includes('Photo coming soon — ordering opens soon'), 'Card note required');
  const app = read('src/App.jsx');
  assert.ok(app.includes('if (product && !product.image)'), 'addToCart must guard placeholder SKUs');
  assert.ok(app.includes('if (!product.image)'), 'buyNow must guard placeholder SKUs');
  const pdp = read('src/pages/ProductPage.jsx');
  assert.ok(pdp.includes('purchaseDisabled'), 'PDP purchase must be disabled for placeholder SKUs');
  // The 8 placeholder SKUs keep image: null in the seed until owner photos arrive.
  for (const id of [7, 11, 12, 13, 17, 18, 21, 22]) {
    const block = app.match(new RegExp(`id: ${id},[\\s\\S]*?image: (null|"[^"]+")`));
    assert.ok(block && block[1] === 'null', `SKU ${id} expected placeholder photo (image: null)`);
  }
});

test('Pass2-8: no shopper-visible [CONFIRM] placeholders', () => {
  assert.ok(!shopperCode.includes('[CONFIRM'),
    'Shopper surfaces must hide placeholder rows instead of showing [CONFIRM]');
  assert.ok(!shopperCode.includes('98765 43210'), 'No fake-looking phone example');
  const footerNotice = 'Business details and contact channels will be published here once confirmed.';
  assert.equal(shopperCode.split(footerNotice).length - 1, 1,
    'Exactly one honest contact/notice line (footer)');
});

test('Pass2-5/6: payment + international copy matches confirmed status; cards 11-22 metadata', () => {
  assert.ok(!read('src/pages/PolicyPages.jsx').includes('Card and UPI payments are processed'),
    'Privacy must not claim card payments');
  assert.ok(read('src/pages/FAQPage.jsx').includes('International shipping is not yet available at checkout'),
    'FAQ must not promise international countries');
  const app = read('src/App.jsx');
  for (let id = 11; id <= 22; id++) {
    const block = app.match(new RegExp(`id: ${id},[\\s\\S]*?\\n  \\}`));
    assert.ok(block && block[0].includes('craftTime:') && block[0].includes('difficulty:'),
      `Card ${id} needs time/difficulty from existing catalog data`);
  }
});
