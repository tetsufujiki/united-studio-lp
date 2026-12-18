"use client"
export default function loader({src,width}:{src:string,width:number}) {
  if(!/^\/assets\/[\w/-]+\.jpg$/.test(src)) return src
  const max = src.endsWith('/usi.jpg') ? 960 : 1920
  return '/responsive'+src+'-'+Math.min(width,max)+'.webp'
}
