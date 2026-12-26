import {exercises} from './exercises.mjs'
const challenges=exercises.map(pair=>pair.map(({file,title,intro,tasks,template,hint,tip,sample})=>({file,title,intro,tasks,template,hint,tip,sample})))
import {course} from './course.mjs'
import {isles} from './islands.mjs'
import {guild} from './guild.mjs'
import {arcana,arcanaDialogue} from './arcana.mjs'
import {chapters} from './guild-lessons.mjs'
isles.push(...guild,...arcana)
course.push(...isles)
import fs from 'node:fs'
import {transformSync} from 'esbuild'
const read=f=>fs.readFileSync(f,'utf8')
const encode=f=>fs.readFileSync(f).toString('base64')
const sheets=[['Inter','-variable/inter','inter-latin-wght'],['Space','-variable/space-grotesk','space-grotesk-latin-wght'],['Jet','/jetbrains-mono','jetbrains-mono-latin-500']]
const fonts=sheets.map(([name,p,file])=>'@font-face{font-family:'+name+';font-weight:'+(name==='Jet'?'500':'100 900')+';font-display:swap;src:url(data:font/woff2;base64,'+encode('node_modules/@fontsource'+p+'/files/'+file+'-normal.woff2')+') format("woff2")}').join('')
const scenes=['village','shrine','gate','keep'].map(f=>'data:image/png;base64,'+encode(f+'.png'))
// Small pictures of the later stages. Run art-preview/stages.cjs after changing realms.ts.
for(let id=5;id<=33;id++)scenes.push('data:image/webp;base64,'+encode('stages/'+id+'.webp'))
let body=read('page.html')
const icons={music:'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="M8 18V6l13-3v12M8 10l13-3"/><ellipse cx="5" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="15" rx="3" ry="2.5"/></svg>'}
for(const n of 'sword map book-open volume-2 volume-x map-pin expand scroll-text rotate-ccw maximize minimize lightbulb play terminal x circle-check lock chevron-right arrow-right award'.split(' ')){
 const {default:paths}=await import('./node_modules/lucide/dist/esm/icons/'+n+'.mjs')
 icons[n]='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+paths.map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([key,val])=>key+'="'+val+'"').join(' ')+'/>').join('')+'</svg>'
}
const sword='<svg viewBox="0 0 40 40" aria-hidden="true" shape-rendering="crispEdges"><path fill="#aa82ff" d="M11 23h3v-3h3v-3h3v-3h3v-3h3V8h3V5h3V2h6v8h-3v3h-3v3h-3v3h-3v3h-3v3h-3v3h-3z"/><path fill="#edf0ff" d="M12 23h2v-3h3v-3h3v-3h3v-3h3V8h3V5h3V2h6v2h-3v3h-3v3h-3v3h-3v3h-3v3h-3v3h-3v3h-5z"/><path fill="#9470e8" d="M2 33h3v-3h3v-3h3v-3h5v5h-3v3h-3v3H7v3H2z"/><path fill="#ffbd59" d="M4 19h6v3h3v3h4v3h3v3h2v5h-5v-4h-3v-3h-4v-3H7v-3H4zM1 33h6v6H1z"/><path fill="#fff4ad" d="M5 19h5v2H5zM1 33h4v2H1zM10 23h4v3h-4z"/><path fill="#c6a3ff" d="M7 4h2v3h3v2H9v3H7V9H4V7h3zM32 27h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/></svg>'
const star='<svg viewBox="0 0 16 16"><path fill="#ffae3d" d="M7 0h2v3h2v2h5v3h-2v2h-2v3h1v3h-3v-2H6v2H3v-3h1v-3H2V8H0V5h5V3h2z"/><path fill="#ffdf65" d="M7 1h2v3h1v2h5v1h-2v2h-2v4H9v-1H7v1H5V9H3V7H1V6h5V4h1z"/></svg>'
const helmet='<canvas id="heroFace" width="56" height="56" aria-hidden="true"></canvas>'
const localVoices=process.argv.includes('--local-voices')
const cast=JSON.parse(read(localVoices?'voices/mentors.json':'voices/cast.json'))
// Use the original first sentences without the old eastbound directions.
for(const actor of cast.slice(0,2)){
 const clip=actor.clips[2]
 clip.file='north-'+clip.file
 clip.line=clip.line.split(' Follow')[0]
 clip.times=clip.times.slice(0,4)
}
cast.push({name:'Ember Forge',x:171,y:178,clips:[]})
for(const q of isles)cast.push({...cast[q.mentor],clips:[]})
for(const actor of cast)for(const clip of actor.clips)clip.audio='data:audio/mpeg;base64,'+encode('voices/'+clip.file)
const js=transformSync(['game','saves','run','art','maps','scenery','keep','play','music','dialogue','characters','enemies','combat','encounter','foes','narration','academy','labs','campaign','starfall','astral','realmkit','realms','light','viewport','display'].map(f=>read(f+'.ts')).join('\n;\n'),{loader:'ts',target:'es2022',format:'iife'}).code
const narration=JSON.parse(read('voices/lessons.json'))
Object.assign(narration,JSON.parse(read('voices/guild.json')))
Object.assign(narration,JSON.parse(read('voices/isles.json')))
if(!localVoices){
 const recast=JSON.parse(read('voices/recast.json'))
 const original={...JSON.parse(read('voices/lesson-cast.json')),...recast,...JSON.parse(read('voices/astral.json'))}
 for(const [key,clip] of Object.entries(original)){
  if(clip.voice!==cast[clip.mentor]?.voice_id)throw Error('Incorrect NPC for '+key)
  if(key in recast&&narration[key]?.line!==clip.line)throw Error('Record the changed line again: '+key)
  narration[key]=clip
 }
}
// The advanced chapter has no local voices, so that build shows its captions.
// The recordings must match the lesson text.
for(const [key,mentor,line] of arcanaDialogue){
 narration[key]??={mentor,line}
 if(narration[key].line!==line)throw Error('Record the changed line again: '+key)
}
// Check that every step and answer has a clip or caption for the right mentor.
const spoken=course.length-(localVoices?arcana.length:0)
course.forEach(({area,pages,mentor},part)=>pages.forEach((page,i)=>{
 const prefix=String(part)+i
 const keys=[prefix,...(page.options||[]).map((_,j)=>prefix+(page.answer===j?'yes':'no'+j))]
 for(const key of keys)if(narration[key]?.mentor!==(mentor??Math.min(2,area))||part<spoken&&!narration[key].file||!localVoices&&narration[key].voice!==cast[mentor??Math.min(2,area)].voice_id)throw Error('Missing lesson voice or wrong speaker for '+key)
}))
const audio=Object.fromEntries(Object.entries(narration).map(([key,clip])=>[key,{
 src:clip.file&&'data:audio/mpeg;base64,'+encode('voices/'+clip.file),
 line:clip.line,words:clip.words
}]))
const app='const exercises='+JSON.stringify(challenges)+',chapters='+JSON.stringify(chapters)+',course='+JSON.stringify(course)+',ICONS='+JSON.stringify(icons)+',SCENES='+JSON.stringify(scenes)+',CAST='+JSON.stringify(cast)+',LESSON_AUDIO='+JSON.stringify(audio)+';\n'+js
const fills={FONTS:fonts,CSS:['style','extra','world','dialogue','layout','academy','starfall','campaign'].map(f=>read(f+'.css')).join('\n'),APP:app,ENGINE:encode('worker.js'),SWORD:sword,ICON:'data:image/svg+xml,'+encodeURIComponent(sword.replace('<svg viewBox="0 0 40 40"','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"').replace('>','><rect width="40" height="40" rx="8" fill="#1d1a30"/>')),HELMET:helmet,STAR:star}
body=body.replace(/<i data-i="([^"]+)"><\/i>/g,(_,name)=>icons[name]).replace(/__([A-Z]+)__/g,(_,key)=>fills[key])
fs.mkdirSync('../outputs',{recursive:true})
const modules=Object.entries(JSON.parse(read('package-lock.json')).packages)
let credits='Solidity 0.8.24 compiler source: https://github.com/ethereum/solidity/tree/v0.8.24\nEthereumJS source: https://github.com/ethereumjs/ethereumjs-monorepo\n'
for(const [dir,item] of modules){
 if(!dir||!fs.existsSync(dir))continue
 const file=fs.readdirSync(dir).find(k=>/^licen[cs]e(\.md|\.txt)?$/i.test(k))
 if(file)credits+='\n'+dir.replace('node_modules/','')+' '+item.version+'\n'+read(dir+'/'+file)+'\n'
}
fs.writeFileSync('NOTICE.txt',credits)
fs.writeFileSync('../outputs/Solidity Quest.html',body.replace('</body>',()=>'<template id="notices">'+credits.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>'))
