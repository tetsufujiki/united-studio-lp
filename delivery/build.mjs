import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import sharp from 'sharp'
import { pricingEdition, twoHourPricing } from '../lib/rec-pricing.mjs'
const stage=process.env.USI_STAGE
const edition = (stage === 'validation' && process.env.USI_PRICE_PREVIEW) || pricingEdition()
const pricing = twoHourPricing(edition)
assert(['production','validation'].includes(stage))
assert(!process.env.NEXT_PUBLIC_RESERVE_URL || process.env.NEXT_PUBLIC_RESERVE_URL==='https://reserve.united-studio.com')
if(!process.argv.includes('--verify-existing'))execFileSync('pnpm',['build'],{stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1',USI_STATIC:'1'}})
const paths=new Set()
for(const slug of ['index','guide','faq']){
 const html=readFileSync('out/'+slug+'.html','utf8')
 assert(!/blob\.vercel-storage|cms\.united-studio|\/_next\/image/.test(html))
 if (slug !== 'faq') {
   assert(html.includes(pricing.caption), 'Wrong rate table for this build date')
   assert(!pricing.notice || html.includes(pricing.notice), 'Missing rate notice')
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
assert(paths.size)
for(const s of paths){
 const [,src,width]=s.match(/^\/responsive(.*)-(\d+)\.webp$/)
 const dest='out'+s
 mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true})
 await sharp('public'+src).rotate().resize({width:Number(width),withoutEnlargement:true}).webp({quality:88}).toFile(dest)
}
if(stage==='production')writeFileSync('out/_headers',readFileSync('delivery/headers.txt'))
const manifest={}
for(const f of readdirSync('out',{recursive:true,withFileTypes:true})){
 if(f.isDirectory())continue
 assert(f.isFile())
 const path=f.parentPath+'/'+f.name,bytes=readFileSync(path)
 assert(bytes.length<=25*1024*1024&&!path.endsWith('.map'))
 manifest[path]=createHash('sha256').update(bytes).digest('hex')
}
mkdirSync('work',{recursive:true})
writeFileSync('work/'+stage+'.json',JSON.stringify(manifest,null,2))
console.log(stage,paths.size,'responsive images',Object.keys(manifest).length,'files')
