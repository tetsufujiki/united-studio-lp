const sharp=require('module').createRequire(process.cwd()+'/package.json')('sharp')
const cuts=[['upload',74,122],['upload',272,197],['confirm',413,190],['receive',273,143],['receive',486,100],['receive',419,70]]
Promise.all(cuts.map(([n,top,height],i)=>sharp(__dirname+'/shots/'+n+'.png').extract({left:44,width:692,top:2*top,height:2*height}).webp({lossless:true}).toFile('public/file-guide/'+i+'.webp')))
