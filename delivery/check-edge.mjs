import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import assert from 'node:assert/strict'
execFileSync(process.execPath,['delivery/integrity.mjs','validation'],{stdio:'inherit'})
const sha=b=>createHash('sha256').update(b).digest('hex')
const files=JSON.parse(readFileSync('work/validation.json'))
const headers={Authorization:'Bearer '+randomUUID()}
const base="https://usi-rec-check-4b991ca.tetsuf.workers.dev"
execFileSync(process.execPath,[process.argv[2],'deploy','--config','delivery/validation.jsonc','--var','DIGEST:'+sha(headers.Authorization),'--var','END:'+(Date.now()+900000)],{stdio:'inherit',env:{...process.env,WRANGLER_SEND_METRICS:'false'}})
const get=(path,auth=true)=>fetch(base+path,{redirect:'manual',headers:auth?headers:{},signal:AbortSignal.timeout(15000)})
// A previous generation rejects the new ephemeral authorization until propagation.
for(let n=0;n<12;n++){
 const probe=await get('/')
 console.log('ready',n,probe.status,probe.headers.get('cf-ray')?.slice(-3))
 await probe.body?.cancel()
 if(probe.status===200)break
 assert.equal(probe.status,404)
 await new Promise(r=>setTimeout(r,2000))
}
for(const p of ['/','/guide','/faq','/assets/rec/usi.jpg'])assert.equal((await get(p,false)).status,404)
for(const path of ['/','/guide','/faq','/sitemap.xml','/robots.txt','/missing-check']){
 const res=await get(path)
 const html=await res.text()
 console.log(path,res.status,res.headers.get('cf-ray')?.slice(-3))
 assert.equal(res.status,path==='/missing-check'?404:200)
 if(['/','/guide','/faq'].includes(path)){
 assert.equal(sha(html),files['out'+(path==='/'?'/index':path)+'.html'])
 assert.match(res.headers.get('x-robots-tag'),/noindex/)
 }
}
assert.equal((await get('/api/reviews',false)).status,404)
const health=await get('/api/reviews/health')
assert.equal(health.status,200)
assert.equal((await health.json()).healthy,true)
const reviews=await get('/api/reviews')
assert.equal(reviews.status,200)
const data=await reviews.json()
assert(data.reviews.length && data.reviews.every(r=>Object.keys(r).sort().join(',')==='comment,created_at,rating,reviewer_name'))
console.log('reviews',data.reviews.length)
const assets=Object.keys(files).filter(p=>/^(out\/(responsive|assets\/rec)\/)|\.woff2$/.test(p))
for(let i=0;i<assets.length;i+=4)await Promise.all(assets.slice(i,i+4).map(async p=>{
 const res=await get(p.slice(3))
 assert.equal(res.status,200)
 assert.equal(sha(Buffer.from(await res.arrayBuffer())),files[p])
}))
console.log('asset hashes',assets.length)
