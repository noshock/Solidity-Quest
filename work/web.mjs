// Prepares outputs/web for a website host. It is the finished game with the voices and
// larger pictures as separate files, so the page opens before they are all downloaded.
// Run "npm run build" first. The standalone game stays as it is.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
// The address of the website. Shared links need it to find the preview picture.
const site='https://solidity-quest-amber.vercel.app/'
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
html+=page.slice(at)
// What chats and social media show for a shared link. They read only the start of a page.
const picture=fs.readFileSync('share.png'),share='files/'+createHash('sha1').update(picture).digest('hex').slice(0,12)+'.png'
names.add(share);fs.writeFileSync(out+share,picture)
const about=/<meta name="description" content="([^"]+)">/.exec(html)
if(!about)throw Error('The page has no description')
const tags={'og:type':'website','og:site_name':'Solidity Quest','og:title':'Solidity Quest: Learn Solidity by Playing','og:description':about[1],'og:url':site,
 'og:image':site+share,'og:image:width':1200,'og:image:height':630,'og:image:alt':'A pixel-art knight faces a purple slime beside a wizard, next to a Solidity contract with a blank to fill in.'}
html=html.replace(about[0],()=>about[0]+Object.entries(tags).map(([k,v])=>'\n<meta property="'+k+'" content="'+v+'">').join('')+'\n<meta name="twitter:card" content="summary_large_image">')
fs.writeFileSync(out+'index.html',html)
// Files are named after their content, so browsers may keep them. The test site stays
// out of search engines: remove that header for the public launch.
fs.writeFileSync(out+'vercel.json',JSON.stringify({cleanUrls:true,headers:[
 {source:'/files/(.*)',headers:[{key:'Cache-Control',value:'public, max-age=31536000, immutable'}]},
 {source:'/(.*)',headers:[{key:'X-Robots-Tag',value:'noindex'}]}
]},null,1))
console.log(names.size+' separate files, page '+(fs.statSync(out+'index.html').size/1e6).toFixed(1)+' MB')
