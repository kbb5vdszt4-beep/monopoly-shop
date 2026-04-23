/**
 * Build WhatsApp URL with pre-filled message
 */
export function buildWhatsAppURL(number, productName) {
  const clean = (number || '').replace(/\D/g, '')
  const msg = encodeURIComponent(`Hi, I'm interested in ordering: ${productName}`)
  return `https://wa.me/${clean}?text=${msg}`
}

/**
 * Format price — returns text price or "DM for Price"
 */
export function formatPrice(price) {
  if (!price || price.trim() === '') return 'DM for Price'
  return price
}

/**
 * Slugify a string
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/**
 * Truncate text
 */
export function truncate(str, n = 80) {
  if (!str) return ''
  return str.length > n ? str.slice(0, n) + '…' : str
}

/**
 * Get Unsplash image with seed for deterministic results
 */
export function unsplashFashion(seed, w = 600, h = 750) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}
