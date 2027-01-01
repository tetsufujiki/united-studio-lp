import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {createHash, randomUUID} from 'node:crypto'
import sharp from 'sharp'
import { pricingEdition, twoHourPricing } from '../lib/rec-pricing.mjs'

const stage=process.env.USI_STAGE
assert(['production','validation'].includes(stage))
assert(!process.env.NEXT_PUBLIC_RESERVE_URL || process.env.NEXT_PUBLIC_RESERVE_URL==='https://reserve.united-studio.com')
const preview = process.env.USI_PRICE_PREVIEW
assert(!preview || stage === 'validation')
const editions = ['january', 'announcement', 'february']
const current = preview || pricingEdition()
assert(editions.includes(current))
const verifyOnly = process.argv.includes('--verify-existing')
const sha = bytes => createHash('sha256').update(bytes).digest('hex')

function checkExport(edition) {
 const pricing = twoHourPricing(edition)
 const paths=new Set()
 for(const slug of ['index','guide','faq']){
  const html=readFileSync('out/'+slug+'.html','utf8')
  assert(!/blob\.vercel-storage|cms\.united-studio|\/_next\/image/.test(html))
  if (slug !== 'faq') {
    assert(html.includes(pricing.caption), 'Wrong rate table for this build date')
    assert(!pricing.notice || html.includes(pricing.notice), 'Missing rate notice')
    if (pricing.hourly) {
      assert(html.includes('ご予約は2時間から。') && html.includes('料金は1時間ごとに計算します。'))
      if (slug === 'guide') assert(html.includes('15,000円（税込）'))
    } else {
      assert(!html.includes('時間帯別料金（1時間あたり・税込）'))
    }
    for (const row of pricing.rows) {
      assert([row.start, row.weekday, row.weekend].every(value => html.includes(value)))
    }
  }
  if (edition === 'january' || slug === 'faq') {
    assert(!/2027年2月|料金改定|¥15,000|¥19,000/.test(html), 'Unreleased pricing')
  }
  if (edition === 'february') assert(!/1月31日ご利用分まで|平日・17時前開始の場合/.test(html))
  const canonical='https://rec.united-studio.com'+(slug==='index'?'':'/'+slug)
  assert(html.includes('rel="canonical" href="'+canonical+'"')&&html.includes('property="og:'))
  assert(readFileSync('out/sitemap.xml','utf8').includes('<loc>'+canonical+'</loc>'))
  const blocks=[...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  assert(blocks.length)
  for(const [,json] of blocks) JSON.parse(json)
  assert(html.includes('GTM-MKJ484H') && html.includes('G-PPENCNYR54'))
  const gates=html.replaceAll('\\u0026','&').match(/return (true|false) && current\.hostname===host/g)
  assert(gates?.length && gates.every(g=>g.startsWith('return '+(stage==='production')+' ')))
  if(slug==='index'){
    assert(html.includes('href="https://reserve.united-studio.com/"'))
    assert(html.includes('href="https://page.line.me/568repew"'))
    assert(!html.includes('<time ') && html.includes('お客様のレビュー'), 'static snapshot forbidden')
  }
  for(const [s] of html.matchAll(/\/responsive\/assets\/[\w/-]+\.jpg-\d+\.webp/g))paths.add(s)
 }
 return paths
}

// Build remaining editions first, finishing with today's public export in out/.
// Only HTML, navigation payloads and the sitemap may differ between editions.
const buildId = randomUUID()
const pending = stage === 'production' ? editions.slice(editions.indexOf(current)+1) : []
const schedule = {}
const variants = new Map()
let paths
let shared
if (verifyOnly) {
 execFileSync(process.execPath,['delivery/integrity.mjs',stage],{stdio:'inherit'})
 checkExport(current)
 process.exit(0)
}
for (const edition of [...pending, current]) {
 execFileSync('pnpm',['build'],{stdio:'inherit',env:{
   ...process.env, NEXT_TELEMETRY_DISABLED:'1', USI_STATIC:'1',
   REC_STATIC_BUILD_ID:buildId, REC_STATIC_EDITION:edition,
 }})
 paths = checkExport(edition)
 const assets = {}
 const routes = {}
 for (const file of readdirSync('out',{recursive:true,withFileTypes:true})) {
   if (!file.isFile()) continue
   const name = file.parentPath.slice(3)+'/'+file.name
   const data = readFileSync('out'+name)
   if (!/^\/(?:(?:index|guide)\.(?:html|txt)|(?:guide\/)?__next\.[^/]+\.txt|sitemap\.xml)$/.test(name)) {
     if (name.startsWith('/_next/')) assets[name] = sha(data)
     continue
   }
   if (edition === current) continue
   const path = name === '/index.html' ? '/' : name.replace(/\.html$/, '')
   const target = '/__rec-rates/'+sha(data)+name.slice(name.lastIndexOf('.'))
   variants.set(target, data)
   routes[path] = target.replace(/\.html$/, '')
 }
 if (shared) assert.deepEqual(assets, shared, 'Next client assets differ between price editions')
 shared = assets
 if (edition !== current) {
   for (const path of ['/', '/guide', '/sitemap.xml', '/index.txt', '/guide.txt',
     '/__next.__PAGE__.txt', '/guide/__next.guide.__PAGE__.txt']) {
     assert(routes[path], 'Missing scheduled asset: '+path)
   }
   schedule[edition] = routes
 }
}
if (variants.size) mkdirSync('out/__rec-rates',{recursive:true})
for (const [target, bytes] of variants) writeFileSync('out'+target, bytes)
mkdirSync('work',{recursive:true})
writeFileSync('work/price-assets.json',JSON.stringify(schedule,null,2))
assert(paths.size)
for(const s of paths){
 const [,src,width]=s.match(/^\/responsive(.*)-(\d+)\.webp$/)
 const dest='out'+s
 mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true})
 await sharp('public'+src).rotate().resize({width:Number(width),withoutEnlargement:true}).webp({quality:88}).toFile(dest)
}
if(stage==='production')writeFileSync('out/_headers',readFileSync('delivery/headers.txt'))
const manifest={'work/price-assets.json':sha(readFileSync('work/price-assets.json'))}
for(const f of readdirSync('out',{recursive:true,withFileTypes:true})){
 if(f.isDirectory())continue
 assert(f.isFile())
 const path=f.parentPath+'/'+f.name,bytes=readFileSync(path)
 assert(bytes.length<=25*1024*1024&&!path.endsWith('.map'))
 manifest[path]=sha(bytes)
}
writeFileSync('work/'+stage+'.json',JSON.stringify(manifest,null,2))
console.log(stage,paths.size,'responsive images',Object.keys(manifest).length,'files')
