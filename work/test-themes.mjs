import {transformSync} from 'esbuild'
import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const param=()=>({setTargetAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},setValueAtTime(value){assert.ok(Number.isFinite(value))}})
let count=0
const unit=()=>({gain:param(),frequency:param(),pan:param(),detune:param(),delayTime:param(),connect(){},start(){count++},stop(t){assert.ok(Number.isFinite(t))},setPeriodicWave(wave){assert.ok(wave)}})
const ctx={state:'running',currentTime:1,createGain:unit,createDelay:unit,createBiquadFilter:unit,createOscillator:unit,createPeriodicWave:unit,createStereoPanner:unit}
const code=readFileSync('music.ts','utf8')+'\n'+`
makeBand()
assert.equal(songs.length,33)
for(const prop of ['lead','name','chords'])assert.equal(new Set(songs.map(s=>String(s[prop]))).size,33,prop)
for(room=0;room<33;room++){
 const song=songs[room], n=song.pattern?.length||6
 assert.equal(song.chords.length,song.lead.length,song.name)
 for(const bar of song.lead)assert.equal(bar.replaceAll(' ','').length,n,song.name+' '+bar)
 let start=notes()
 scheduleMusic()
 assert.equal(track,room)
 $('lesson').open=true
 scheduleMusic()
 assert.equal(track,room,'Lesson keeps the stage theme')
 $('lesson').open=false
 for(let k=0;k<n*song.lead.length*2;k++)playBeat(song,k,1+k*.2,.2)
 assert.ok(notes()>start+50)
 if(room>=4){
  start=notes();bridgeChord();assert.equal(notes(),start+5)
  musicOn=false;bridgeChord();assert.equal(notes(),start+5);musicOn=true
 }
}
room=4;scheduleMusic();assert.equal(track,4)
const before=tick
$('music').onclick()
const panel=view.panel
assert.ok(!panel.includes('<select') && !/Next track|Previous track|Preview/i.test(panel))
assert.ok(panel.includes(songs[room].name))
scheduleMusic();assert.equal(track,4);assert.equal(tick,before)
room=5;scheduleMusic();assert.equal(track,5)
console.log('33 distinct scores, automatic stage changes, music panel, loops, mute and reward checks passed')
`
const stub={addEventListener(){}}
const elements={}
const $=id=>elements[id]??={hidden:true,classList:{toggle(){}},setAttribute(){}}
const view={worlds:Array(33).fill({place:'Stage'}),SCENES:[],clean:s=>s,display(title,html){view.panel=html},panel:'',$}
runInNewContext(transformSync(code,{loader:'ts'}).code,{assert,ctx,ISLES:4,room:0,notes:()=>count,console,...view,view,conversation:{open:false},narrator:{paused:true},window:stub,document:stub})
