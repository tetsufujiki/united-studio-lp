import {serve} from './worker.mjs'
export {ReviewCache} from './worker.mjs'
export default {async fetch(req,env){
 const token=req.headers.get('Authorization')||''
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join('')
 const headers={'Cache-Control':'private,no-store','X-Robots-Tag':'noindex,nofollow'}
 if(env.USI_STAGE!=='validation'||!(Date.now()<Number(env.END))||!token||digest!==env.DIGEST)return new Response(null,{status:404,headers})
 const asset=await serve(new Request(req.url,{method:req.method}),env)
 const res=new Response(asset.body,asset)
 for(const [k,v] of Object.entries(headers))res.headers.set(k,v)
 res.headers.set('Content-Security-Policy',"connect-src 'self'; script-src 'self' 'unsafe-inline'; frame-src 'none'; img-src 'self' data:; media-src 'self'")
 return res
}}
