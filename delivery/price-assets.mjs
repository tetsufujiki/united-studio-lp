import { pricingEdition } from '../lib/rec-pricing.mjs'

// Only exact public paths from the build manifest can select a different static asset.
// Keep query strings, cookies and the visitor's local time out of the selection.
export function priceAsset(path, schedule, now = Date.now()) {
  const edition = pricingEdition(now)
  const publicPath = path === '/index' ? '/' : path
  return schedule[edition]?.[publicPath] ?? publicPath
}

export function serveAsset(req, assets, schedule, now = Date.now()) {
  const url = new URL(req.url)
  if (url.pathname.startsWith('/__rec-rates/')) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
  }
  const selected = priceAsset(url.pathname, schedule, now)
  if (selected === url.pathname) return assets.fetch(req)
  url.pathname = selected
  url.search = ''
  return assets.fetch(new Request(url, req))
}
