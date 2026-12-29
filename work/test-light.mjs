// Checks when the game changes to simpler light, using made-up frame times.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {runInNewContext} from 'node:vm'
import {transformSync} from 'esbuild'
const source=fs.readFileSync('light.ts','utf8')
const checks=`
// The full light is drawn in many layers, the simpler light in one.
const layers=()=>{let n=0;world.count=()=>n++;atmosphere.air();world.count=()=>{};return n}
const play=(ms,seconds)=>{for(let t=0;t<seconds*1000;t+=ms)atmosphere.pace(ms)}
const simple=()=>layers()===1
`
const start=()=>{
 const make=()=>{
  const c={width:0,height:0,count(){}}
  c.getContext=()=>context(c);return c
 }
 const context=c=>{const stop={addColorStop(){}},t={canvas:c,drawImage(){c.count()},fillRect(){c.count()},createLinearGradient:()=>stop,createRadialGradient:()=>stop}
  for(const k of ['save','restore','translate','scale','transform','setTransform','clearRect'])t[k]=()=>{};return t}
 const world=make(),box={world,g:world.getContext(),document:{createElement:make},room:0,ISLES:4,PAD:96,LEFT:-96,RIGHT:608,MAPW:704,camX:0,camY:0,time:1,viewWidth:600,viewHeight:360,sin:Math.sin,
  hero:{x:256,y:300},CAST:Array(33).fill({x:200,y:250}),trailHomes:[],roadside:[[],[]]}
 runInNewContext(transformSync(source+checks+';Object.assign(globalThis,{play,simple})',{loader:'ts',target:'es2022'}).code,box)
 return box
}
let t=start();t.play(16.7,60);assert(!t.simple(),'A smooth game keeps the full light')
t=start();t.play(60,3);assert(!t.simple(),'The first second of a stage does not count');t.play(60,3);assert(t.simple(),'A slow game gets simpler light')
t.play(22,10);assert(t.simple(),'Simpler light stays when it helps');t.room=1;t.play(16.7,60);assert(t.simple(),'It does not change back and forth')
t=start();for(let k=0;k<20;k++){t.play(16.7,1.5);t.play(90,.6)}assert(!t.simple(),'Short hiccups do not change the light')
t=start();for(let k=0;k<33;k++){t.room=k%2;t.play(80,.9);t.play(16.7,4)}assert(!t.simple(),'Painting a new stage does not change the light')
t=start();t.play(33.4,60);assert(!t.simple(),'A screen capped at 30 frames keeps the full light')
console.log('Simpler light starts only when it helps')
