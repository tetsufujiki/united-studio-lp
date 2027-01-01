import {DurableObject} from 'cloudflare:workers'
import {serveAsset} from './price-assets.mjs'
import schedule from '../work/price-assets.json'
import {refresh,readSnapshot} from './reviews.mjs'
export class ReviewCache extends DurableObject {
 async update(){
  return this.ctx.blockConcurrencyWhile(async()=>refresh(this.ctx.storage))
 }
 async read(){
  return this.ctx.blockConcurrencyWhile(async()=>{
   const store=this.ctx.storage
   if(!await store.get('checked') && Date.now()-(await store.get('attempt')||0)>60000){
    await store.put('attempt',Date.now())
    await refresh(store).catch(()=>{})
   }
   return {data:await readSnapshot(store),ok:await store.get('ok'),checked:await store.get('checked')}
  })
 }
}
const cache=env=>env.REVIEWS.get(env.REVIEWS.idFromName('public-v1'))
export async function serve(req,env){
 const url=new URL(req.url),path=url.pathname
 if(['/guide/','/faq/','/index/'].includes(path)){
  url.pathname=path.slice(0,-1)
  return Response.redirect(url,308)
 }
 if(['/index.html','/guide.html','/faq.html','/404','/404.html','/_not-found.html'].includes(path)){
  const missing=await env.ASSETS.fetch(new URL('/missing-usi-404',url).href)
  return new Response(req.method==='HEAD'?null:missing.body,{status:404,headers:{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex','Cache-Control':'no-store'}})
 }
 if(!['/api/reviews','/api/reviews/health'].includes(path))return serveAsset(req,env.ASSETS,schedule)
 const headers={'Cache-Control':'no-store','X-Robots-Tag':'noindex'}
 if(req.method!=='GET')return new Response(null,{status:405,headers})
 try{
  const {data,ok,checked}=await cache(env).read()
  if(path.endsWith('/health')){
   const healthy=!!(data&&ok&&Date.now()-checked<26*3600000)
   return Response.json({healthy},{status:healthy?200:503,headers})
  }
  if(data)return Response.json(data,{headers})
 }catch{}
 return Response.json({unavailable:true},{status:503,headers})
}
export default {
 async scheduled(event,env){
  if(env.USI_STAGE!=='production')throw Error('Incorrect stage')
  await cache(env).update()
 },
 async fetch(req,env){
  if(env.USI_STAGE!=='production'||new URL(req.url).hostname!=='rec.united-studio.com')return new Response(null,{status:404})
  return serve(req,env)
 }
}
