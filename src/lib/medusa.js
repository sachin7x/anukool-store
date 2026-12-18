// Medusa Store API integration (optional, fallback-safe).
//
// When VITE_MEDUSA_BACKEND_URL and VITE_MEDUSA_PUBLISHABLE_KEY are set at
// build time, products are read from Medusa (/store/products) and merged
// over the local seed catalog (matched by title), so Medusa becomes the
// source of truth for name/price/description while local images, ratings
// and craft details are preserved. When unset or unreachable this returns
// null and the storefront uses the local catalog unchanged.

const MEDUSA_BACKEND_URL = (import.meta.env.VITE_MEDUSA_BACKEND_URL || '').replace(/\/$/, '');
const MEDUSA_PUBLISHABLE_KEY = import.meta.env.VITE_MEDUSA_PUBLISHABLE_KEY || '';

export const medusaConfigured = Boolean(MEDUSA_BACKEND_URL && MEDUSA_PUBLISHABLE_KEY);

function medusaPriceInr(product) {
  const variant = product?.variants?.[0];
  const calculated = variant?.calculated_price?.calculated_amount;
  if (typeof calculated === 'number') return Math.round(calculated / 100);
  const inr = variant?.prices?.find((p) => p.currency_code?.toLowerCase() === 'inr');
  // Medusa prices are stored in minor units (paise for INR).
  if (typeof inr?.amount === 'number') return Math.round(inr.amount / 100);
  return null;
}

export async function fetchMedusaProducts(seedProducts) {
  if (!medusaConfigured) return null;
  const response = await fetch(
    `${MEDUSA_BACKEND_URL}/store/products?limit=100&fields=id,title,handle,description,thumbnail,images,*variants,*variants.prices`,
    { headers: { 'x-publishable-api-key': MEDUSA_PUBLISHABLE_KEY } },
  );
  if (!response.ok) throw new Error(`Medusa Store API ${response.status}`);
  const data = await response.json();
  const remote = Array.isArray(data.products) ? data.products : [];
  if (remote.length === 0) return null;

  const byTitle = new Map(remote.map((p) => [p.title?.trim().toLowerCase(), p]));
  let matched = 0;
  const merged = seedProducts.map((seed) => {
    const product = byTitle.get(seed.name.trim().toLowerCase());
    if (!product) return seed;
    matched += 1;
    const price = medusaPriceInr(product);
    return {
      ...seed,
      name: product.title || seed.name,
      description: product.description || seed.description,
      ...(price ? { price } : {}),
      ...(product.thumbnail ? { image: product.thumbnail } : {}),
      medusaId: product.id,
      medusaHandle: product.handle,
    };
  });
  // Only trust Medusa as catalog source if it actually overlaps our catalog;
  // otherwise keep the local catalog rather than showing wrong products.
  return matched > 0 ? merged : null;
}
