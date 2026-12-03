export const formatPrice = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

const MARKETPLACE_HOSTS = {
  Amazon: ['amazon.in', 'www.amazon.in'],
  Flipkart: ['flipkart.com', 'www.flipkart.com', '1.www.flipkart.com'],
  Meesho: ['meesho.com', 'www.meesho.com'],
  Myntra: ['myntra.com', 'www.myntra.com'],
};

export function safeMarketplaceUrl(value, marketplace) {
  if (!value || !MARKETPLACE_HOSTS[marketplace]) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return null;
    if (!MARKETPLACE_HOSTS[marketplace].includes(url.hostname.toLowerCase())) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function safeExternalUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}
