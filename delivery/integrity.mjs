import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const stage=process.argv[2]
assert(['production','validation'].includes(stage))
const expected=JSON.parse(readFileSync('work/'+stage+'.json'))
const sha=b=>createHash('sha256').update(b).digest('hex')
const actual={}
for(const f of readdirSync('out',{recursive:true,withFileTypes:true})){
 if(f.isDirectory())continue
 assert(f.isFile())
 const path=f.parentPath+'/'+f.name
 actual[path]=sha(readFileSync(path))
}
assert.deepEqual(actual,expected)
console.log('verified files',Object.keys(actual).length)
if(process.argv.includes('--live')){
 assert.equal(stage,'production')
 for(const slug of ['index','guide','faq','robots.txt','sitemap.xml']){
  const response=await fetch('https://rec.united-studio.com/'+(slug==='index'?'':slug),{redirect:'manual',signal:AbortSignal.timeout(15000)})
  assert.equal(response.status,200)
  assert.equal(sha(Buffer.from(await response.arrayBuffer())),expected['out/'+slug+(slug.includes('.')?'':'.html')])
 }
}
