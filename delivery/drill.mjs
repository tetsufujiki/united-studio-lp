import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdtempSync,cpSync} from 'node:fs'
import {randomUUID,createHash} from 'node:crypto'
import assert from 'node:assert/strict'
execFileSync(process.execPath,['delivery/integrity.mjs','validation'])
const token='Bearer '+randomUUID()
const digest=createHash('sha256').update(token).digest('hex'),end=Date.now()+900000
const dir=mkdtempSync('work/drill-')
const cfg=JSON.parse(readFileSync('delivery/validation.jsonc'))
cfg.main='../../delivery/validation.mjs'
const url='https://usi-rec-check-4b991ca.tetsuf.workers.dev/'
function run(name,rollback){
 cfg.assets.directory='./'+name
 const config=dir+'/'+name+'.jsonc'
 if(!rollback){
   cpSync('out',dir+'/'+name,{recursive:true})
   writeFileSync(dir+'/'+name+'/generation.txt',name)
   writeFileSync(config,JSON.stringify(cfg))
 }
 const cmd=rollback?['rollback',rollback,'-y','-m','rec generation test']:['deploy','--var','DIGEST:'+digest,'--var','END:'+end]
 const result=execFileSync(process.execPath,[process.argv[2],...cmd,'-c',config],{encoding:'utf8',env:{...process.env,WRANGLER_SEND_METRICS:'false',NO_COLOR:'1'}})
 return result.match(/Current Version ID:\s*([\da-f-]{36})/i)?.[1]
}
async function check(name){
 const get=path=>fetch(url+path,{headers:{Authorization:token},redirect:'error',signal:AbortSignal.timeout(10000)})
 for(let n=0;n<15;n++){
  const page=await get('generation.txt')
  if(await page.text()===name){
   assert.equal((await fetch(url+'generation.txt')).status,404)
   assert.equal(await (await get('')).text(),readFileSync('out/index.html','utf8'))
   assert.equal((await get('api/reviews/health')).status,200)
   console.log('generation',name,page.headers.get('cf-ray')?.slice(-3))
   return
  }
  await new Promise(r=>setTimeout(r,1500))
 }
 throw Error('stale version')
}
const first=run('a')
assert(first)
await check('a')
try{console.log(run('b'));await check('b')}finally{run('a',first);await check('a');console.log('restored',first)}
