// Prepares outputs/web for a website host. It is the finished game with the voices and
// larger pictures as separate files, so the page opens before they are all downloaded.
// Run "npm run build" first. The standalone game stays as it is.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const out='../outputs/web/',types={'audio/mpeg':'mp3','image/png':'png','image/webp':'webp'}
const page=fs.readFileSync('../outputs/Solidity Quest.html','utf8')
fs.rmSync(out+'files',{recursive:true,force:true})
fs.mkdirSync(out+'files',{recursive:true})
let html='',at=0
const names=new Set()
for(let i=page.indexOf('data:');i>=0;i=page.indexOf('data:',i+5)){
 const head=/^data:([a-z]+\/[a-z]+);base64,/.exec(page.slice(i,i+40)),type=types[head?.[1]]
 if(!type)continue
 let end=i+head[0].length
 while(/[A-Za-z0-9+/=]/.test(page[end]))end++
 if(end-i<8000)continue
 const bytes=Buffer.from(page.slice(i+head[0].length,end),'base64')
 const name='files/'+createHash('sha1').update(bytes).digest('hex').slice(0,12)+'.'+type
 if(!names.has(name)){names.add(name);fs.writeFileSync(out+name,bytes)}
 html+=page.slice(at,i)+name;at=end
}
fs.writeFileSync(out+'index.html',html+page.slice(at))
// Files are named after their content, so browsers may keep them. The test site stays
// out of search engines: remove that header for the public launch.
fs.writeFileSync(out+'vercel.json',JSON.stringify({cleanUrls:true,headers:[
 {source:'/files/(.*)',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},
 {source:'/(.*)',headers:[{key:'X-Robots-Tag',value:'noindex'}]}
]},null,1))
console.log(names.size+' separate files, page '+(fs.statSync(out+'index.html').size/1e6).toFixed(1)+' MB')
