const fs=require('fs'), R=require('module').createRequire(process.cwd()+'/package.json'),ts=R('typescript'),{chromium}=require('playwright')
const src=p=>require('child_process').execFileSync('git',['-C',process.argv[2],'show','a4889dc:'+p],{encoding:'utf8'})
let raw='',mods={}; function load(p,code=src(p)){
raw+=code;let exports={};new Function('require','exports',ts.transpile(code,{jsx:4,module:1,target:9}))(k=>mods[k]||R(k),exports);return exports}
mods['./account-heading']=load('components/account/account-heading.tsx')
mods['@/lib/format']=load('lib/format.ts')
mods['@/lib/exchange-audio']={}
mods['@/lib/exchange-media']={mediaKind:()=> 'audio'}
mods['@/components/exchange-media']=load('components/exchange-media.tsx')
mods['@/tools/file-exchange/quotas.mjs']={quotas:JSON.parse(src('tools/file-exchange/inspector/limits.json'))}
mods['@/tools/file-exchange/links.mjs']={sharingLink:()=>null}
let row={date:'2027-01-16',start:'13:00',end:'15:00',id:'example'},rows=[row,row]
mods['./exchange-entry']={}
let data={...row,writable:true,used:0,materials:[],files:[],recordings:[]}
mods['@/components/admin/reservations/use-transfers']={useTransfers:()=>({data,jobs:[]})}
let code=src('components/account/customer-files.tsx')
let component=review=>load('',code.replace(/const \[rows, setRows\].*/,'const rows = '+JSON.stringify(rows)).replace(/const \[selected, select\].*/,'const selected="example"').replace('const [review, setReview] = useState("")','const review='+JSON.stringify(review))).CustomerFiles
const render=r=>R('react-dom/server').renderToStaticMarkup(R('react').createElement(component(r)))
let upload=render('')
let file={id:'1',name:'伴奏.wav',type:'audio/wav',size:14500000,state:'verified',expires:'2099-02-15',inspection:'scanned'}
data.files=[file];let confirm=render('sample')
data.files=[];data.recordings=[{...file,name:'星空.wav',state:'available',fresh:true,until:'2027-02-15T06:00:00Z',at:'2027-01-16T06:00:00Z'}]
Date.now=()=>Date.parse("2027-01-16T06:01:00Z");let receive=render('')
;(async()=>{
const css=(await R('postcss')([R('@tailwindcss/postcss')()]).process('@import "tailwindcss" source(none);@source inline("'+[...new Set(raw.match(/[a-zA-Z0-9@#_.:/%\[\]-]+/g))].join(' ')+'");',{from:process.cwd()+'/mock.css'})).css
fs.mkdirSync(__dirname+'/shots',{recursive:true});let b=await chromium.launch({channel:'chrome'}),p=await b.newPage({deviceScaleFactor:2,viewport:{width:390,height:2400}})
for(let [name,html] of Object.entries({upload,confirm,receive})){
await p.setContent('<style>'+css+' body{background:#f6f6f5;color:#1c2835;font-family:Arial,Hiragino Sans;padding:16px}:where(*){border-color:#d9dce0}</style>'+html)
console.log(name,await p.locator('header,#send,#receive,button').evaluateAll(a=>a.map(e=>[e.textContent.slice(0,10),e.getAttribute('aria-label'),e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight]).slice(0,13)))
await p.screenshot({path:__dirname+'/shots/'+name+'.png'});await p.setViewportSize({width:1240,height:1350});await p.screenshot({path:__dirname+'/'+name+'-pc.png'});await p.setViewportSize({width:390,height:2400})
}await b.close()})()
