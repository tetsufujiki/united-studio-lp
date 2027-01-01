// Never persist unknown fields or raw response bodies.
export const endpoint='https://reserve.united-studio.com/api/public/reviews?limit=3&prefer_text=true'
export const maxAge=48*3600000
const check=ok=>{if(!ok)throw Error('Invalid public review snapshot')}
export function selectPublic(data){
 const {reviews,total_count,average_rating}=data
 if(average_rating!==undefined)check(Number.isFinite(average_rating)&&average_rating>=1&&average_rating<=5)
 check(Number.isSafeInteger(total_count)&&total_count>0&&Array.isArray(reviews)&&reviews.length===Math.min(3,total_count))
 const seen=new Set()
 return {total_count,...(average_rating===undefined?{}:{average_rating}),reviews:reviews.map(r=>{
  const {id,rating,comment,reviewer_name,created_at}=r
  check(typeof id==='string'&&id.length>0&&id.length<128&&!seen.has(id))
  seen.add(id)
  check(Object.keys(r).every(k=>['id','rating','comment','reviewer_name','created_at'].includes(k)))
  check(Number.isInteger(rating)&&rating>=1&&rating<=5)
  check((comment===null||typeof comment==='string'&&comment.length<=10000)&&typeof reviewer_name==='string'&&reviewer_name.trim()&&reviewer_name.length<=200)
  check(typeof created_at==='string'&&/^\d{4}-\d\d-\d\d/.test(created_at)&&Number.isFinite(Date.parse(created_at)))
  return {rating,comment:comment??'',reviewer_name,created_at}
 })}
}
export async function refresh(storage,get=fetch,now=Date.now()){
 try{
  const res=await get(endpoint,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(8000)})
  check(res.status===200&&res.headers.get('content-type')?.includes('application/json'))
  const data=selectPublic(await res.json())
  const previous=await storage.get('snapshot')
  const changed=JSON.stringify(previous)!==JSON.stringify(data)
  await storage.put({...(changed?{snapshot:data}:{}),checked:now,ok:true})
  return changed
 }catch{
  await storage.put({ok:false})
  throw Error('Review refresh failed')
 }
}
export async function readSnapshot(storage,now=Date.now()){
 const checked=await storage.get('checked')
 if(!checked||now-checked>=maxAge)return null
 return storage.get('snapshot')
}
