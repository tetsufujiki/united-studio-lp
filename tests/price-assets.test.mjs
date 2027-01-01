import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {priceAsset, serveAsset} from '../delivery/price-assets.mjs'

const routes = ['/', '/guide', '/sitemap.xml', '/guide.txt', '/index.txt',
  '/__next.__PAGE__.txt', '/guide/__next.guide.__PAGE__.txt']
const edition = prefix => Object.fromEntries(routes.map(path => [path, prefix + path]))
const schedule = {announcement: edition('/jan10'), february: edition('/feb1')}

test('rec static files change together at 00:00 JST, without a new build', () => {
  const config = JSON.parse(readFileSync(new URL('../delivery/production.jsonc', import.meta.url)))
  const patterns = config.assets.run_worker_first
  for (const path of [...routes, '/index', '/__rec-rates/private']) {
    assert(patterns.some(rule => rule.endsWith('*') ? path.startsWith(rule.slice(0,-1)) : path === rule), path)
  }
  for (const [time, prefix] of [
    ['2027-01-09T14:59:59.999Z', ''], ['2027-01-09T15:00:00Z', '/jan10'],
    ['2027-01-31T14:59:59.999Z', '/jan10'], ['2027-01-31T15:00:00Z', '/feb1'],
    ['2028-01-01T00:00:00Z', '/feb1'],
  ]) {
    const now = Date.parse(time)
    for (const path of routes) assert.equal(priceAsset(path,schedule,now), prefix + path)
    assert.equal(priceAsset('/index',schedule,now), prefix+'/')
    assert.equal(priceAsset('/faq',schedule,now), '/faq')
    assert.equal(priceAsset('/guide',{},now), '/guide')
  }
})

test('no preview override or direct access to staged prices; preserve HEAD and validators', async () => {
  const calls = []
  const assets = {fetch(req) { calls.push(req); return new Response(null) }}
  const host = 'https://rec.united-studio.com'
  const blocked = await serveAsset(new Request(host+'/__rec-rates/private'),assets,schedule)
  assert.equal(blocked.status,404)
  const req = new Request(host+'/guide?edition=february&utm_source=test', {
    method:'HEAD', headers:{'If-None-Match':'"previous"'},
  })
  await serveAsset(req,assets,schedule,Date.parse('2027-01-11'))
  assert.equal(calls.length,1)
  assert.equal(calls[0].method,'HEAD')
  assert.equal(calls[0].headers.get('If-None-Match'),'"previous"')
  assert.equal(calls[0].url,host+'/jan10/guide')
})
