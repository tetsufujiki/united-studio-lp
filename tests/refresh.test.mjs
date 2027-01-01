import {test} from 'node:test'
import assert from 'node:assert/strict'
import {refresh,readSnapshot,maxAge} from '../delivery/reviews.mjs'
const review=id=>({id,rating:5,comment:'test',reviewer_name:'test',created_at:'2026-01-01'})
const input={reviews:['a','b','c'].map(review),total_count:4}
const get=data=>async(url,opts)=>{
 assert.equal(url,'https://reserve.united-studio.com/api/public/reviews?limit=3&prefer_text=true')
 assert.equal(opts.redirect,'manual')
 return Response.json(data)
}
test('preserves the public average rather than averaging three cards',async()=>{
 const s={get:k=>s[k],put:o=>Object.assign(s,o)}
 await refresh(s,get(input),100)
 assert.equal(s.snapshot.average_rating,undefined)
 await refresh(s,get({...input,average_rating:4.7}),200)
 assert.equal(s.snapshot.average_rating,4.7)
 for(const value of [0,5.1,'5',null]){
   await assert.rejects(refresh(s,get({...input,average_rating:value}),300))
   assert.equal(s.snapshot.average_rating,4.7)
 }
})
test('only public display fields, no rewrite if unchanged, mirror withdrawal',async()=>{
 const s={get:k=>s[k],put:o=>Object.assign(s,o)}
 assert(await refresh(s,get(input),100))
 const first=s.snapshot
 assert.equal('id' in first.reviews[0],false)
 assert.equal(await refresh(s,get(input),200),false)
 assert.equal(first,s.snapshot)
 assert(await refresh(s,get({reviews:[review('b')],total_count:1}),300))
 assert.equal(s.snapshot.reviews.length,1)
})
test('failed or invalid fetch keeps last good data until stale deadline',async()=>{
 const s={get:k=>s[k],put:o=>Object.assign(s,o)}
 await refresh(s,get(input),100)
 const first=s.snapshot
 for(const bad of [{},{reviews:[],total_count:0},{...input,reviews:[review('b')]},...[{email:'fake'},{is_public:false},{rating:0},{created_at:'bad'},{id:'b'}].map(o=>({...input,reviews:[{...review('a'),...o},review('b'),review('c')]}))]){
   await assert.rejects(refresh(s,get(bad),120))
 }
 await assert.rejects(refresh(s,async()=>Response.json({},{status:503}),200))
 assert.equal(s.ok,false)
 assert.equal(await readSnapshot(s,100+maxAge-1),first)
 assert.equal(await readSnapshot(s,100+maxAge),null)
})
