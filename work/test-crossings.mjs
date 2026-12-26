// Walk the actual route logic without a browser or a player's local storage.
import {transformSync} from 'esbuild'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {strict as assert} from 'node:assert'
import {exercises} from './exercises.mjs'
import {course} from './course.mjs'
import {isles} from './islands.mjs'
import {guild} from './guild.mjs'
import {arcana} from './arcana.mjs'
import {chapters} from './guild-lessons.mjs'
const code=['game','saves','run','art','maps','play','foes','labs','campaign','starfall','astral','realmkit','realms'].map(f=>readFileSync(f+'.ts','utf8')).join('\n;\n')
const tests=`
const enemies={palettes:[]},combat={t:0,reset(){this.t=0},impact(){},start(){this.t=.1},tick(dt){if(this.t>0&&(this.t-=dt)<=0)resolveStrike()}},conversation={open:false}
const npcTarget=()=>({...trailGuide,what:'npc'})
const inTalkRange=()=>false
let fieldNeedsPaint=false,endDelay=0,dashTime=0,dashCooldown=0,trained=0
function beginTraining(){trained++}
function learnMenu(){} function arenaUI(){}
function musicUI(){} function bridgeChord(){} const musicOn=false
function updateTalkPrompt(){}
function fitField(){}
function advanceDash(){}
function stopNarration(){}
assert.equal(state.drafts[0],'saved code')
assert.equal(state.learning.length,34)
assert.equal(state.drafts.length,33)
assert.equal(earned(),3)
const scenery={build(){}},castArt={portrait(){}}
function spawnKeep(){}
const oldState=state
state=fresh()
for(let id=0;id<4;id++){
 room=id
 lesson()
 assert.equal(exerciseIndex,0)
 finish([{name:'Aria',hp:100,attack:20},{hp:85},{},{blade:{10:30,20:20}}][id])
 assert(!passed())
 finish({})
 assert(!passed())
 state=JSON.parse(localStorage.getItem(KEY))
 finish({})
 assert(passed())
 assert.equal(earned(),id+1)
 assert.equal(totalExercises(),3*(id+1))
 if(id===1)assert.equal(state.hp,85)
}
assert.equal(state.hero,'Aria')
assert.equal(state.attack,20)
assert.equal(state.blade[10],30)
state=oldState
// The painter needs a real canvas, so only the layouts are exercised here.
realms.paint=realms.raiseBridge=()=>{}
prepareIsles()
assert.equal(islandSolids.length,29)
for(const id of [0,1]){
 enterWorld(id)
 assert.equal(hero.y,458)
 held.add('KeyW')
 for(let j=0;j<50;j++)step(1/60)
 assert(hero.back&&dist(hero,trailGuide)<34)
 held.clear()
 assert(clearLine(256,450,256,89))
 assert(!clearLine(217,310,217,220))
 assert.equal(path(256,89).at(-1).y,89)
}
// Old completions keep all earned progress. Extra exercises carry no duplicate XP.
enterWorld(0)
lesson()
assert.equal(exerciseIndex,1)
finish({})
assert.equal(exerciseIndex,2)
finish({})
assert.equal(exerciseCount(0),3)
assert.equal(earned(),3)
assert.equal(state.drafts[0],'saved code')
const before=JSON.stringify(state)
lesson(10)
finish({trace:['Practice']})
assert.equal(exerciseIndex,1)
code.value='practice only'
edited()
switchExercise(0)
switchExercise(1)
assert.equal(code.value,'practice only')
backToWorld()
assert.deepEqual(JSON.parse(before).exerciseDrafts,state.exerciseDrafts)
assert.equal(exerciseCount(10),0)
enterWorld(4)
const savedPosition=[hero.x,hero.y]
lesson()
assert($('lesson').open)
assert(!$('play').hidden)
const original=code.value
code.value='// Draft retained after closing'
edited()
backToWorld()
assert(!$('lesson').open)
assert.deepEqual([hero.x,hero.y],savedPosition)
lesson()
assert.equal(code.value,'// Draft retained after closing')
code.value=original;edited()
backToWorld()
const walk=()=>{interact();for(let j=0;j<400&&target;j++)step(1/60)}
for(let id=4;id<=LAST;id++){
 if(id===ARCANA){
  // The original course ends here. Its trial opens the advanced chapter.
  assert.equal($('heading').textContent,'Testing hall')
  assert.equal(nextRoute(),FINAL)
  state.labWins=[true,true,true]
  finalTrial()
  assert.equal($('heading').textContent,'The final trial')
  assert.equal(earned(),27)
  assert(!available(ARCANA))
  state.exam=trials.map((_,i)=>i)
  finalTrial()
  assert(state.graduated)
  assert.equal($('heading').textContent,'The crown of Emberfall')
  // This older save keeps one exercise in each of three early topics.
  assert($('content').innerHTML.includes('27 topics · 75 exercises'))
  $('againTrial').onclick()
  assert(!state.graduated)
  assert(available(ARCANA),'Retaking the review keeps the advanced chapter open')
  state.exam=trials.map((_,i)=>i)
  finalTrial()
  modal.open=false
  $('enterAstral').onclick()
  assert.equal(room,ARCANA)
 }
 if(id===26){
  assert(!available(26))
  state.cleared=4;state.champion=true
  assert(available(26))
 }
 if(room!==id){modal.open=false;enterWorld(id)}
 assert.equal(room,id)
 assert(available(id))
 assert(!available(id+1))
 assert.equal(hero.y,458)
 assert(islandSolids[id-4].length>=4)
 assert(clearLine(256,458,256,234),'North lane obstructed at '+id)
 if(id===9){
  assert(!free(172,388),'Registration desk')
  assert(!free(88,400),'Guild house')
  assert(!free(400,346),'Globe')
  assert(free(195,338)&&free(297,384),'Open floor')
 }
 assert(!clearLine(256,240,256,150))
 walk()
 assert.equal(trained,id-3)
 lesson()
 const earnedBefore=earned()
 switchExercise(2)
 assert.equal(exerciseIndex,0)
 finish({trace:['one','two','three']})
 assert.equal(exerciseIndex,1)
 assert.equal(earned(),earnedBefore)
 assert(!passed())
 assert(!available(id+1))
 assert(editorDialog.open)
 if(id===10){
  assert.equal(current().file,'EntryFee.sol')
  code.value='my second draft'
  edited()
  finish({error:'Fail'})
  assert.equal(exerciseCount(id),1)
  switchExercise(0)
  finish({trace:['repeat']})
  assert.equal(exerciseCount(id),1)
  assert.equal(code.value,'my second draft')
 }
 backToWorld()
 state=JSON.parse(localStorage.getItem(KEY))
 lesson()
 assert.equal(exerciseIndex,1)
 finish({})
 assert.equal(exerciseIndex,2)
 if(id===10)assert.equal(current().file,'Arena.sol')
 assert(!passed())
 assert.equal(earned(),earnedBefore)
 assert(!available(id+1))
 finish({})
 assert.equal(exerciseCount(id),3)
 assert(passed())
 assert(!editorDialog.open)
 assert.equal(state.traces[id].join(','),'one,two,three')
 assert.equal(earned(),id+(id>=26?1:0))
 // Two bugs guard the second and third crystals. Neither opens before its bug falls.
 assert.equal(mobs.length,2,'Two bugs on stage '+(id+1))
 assert(mobs.every(m=>free(m.x,m.y)&&path(m.x,m.y).length),'Bugs stand on open ground on stage '+(id+1))
 for(let j=1;j<=3;j++){
  if(j>1){
   // One swing can reach both bugs, so the second may already be beaten.
   assert(signalGuard()||j===3&&!mobs.length)
   if(signalGuard()){
    assert(isleGoal().startsWith('Defeat the '+bestiary[id-4].name))
    Object.assign(hero,{x:nextSignal().x,y:nextSignal().y});collectSignal()
    assert.equal(state.signals[id-4],j-1,'A sealed crystal opened')
   }
   const alive=()=>mobs.some(m=>m.guard===j-1)
   for(let n=0;n<25&&alive();n++){hero.hurt=2;walk()}
   assert(!alive(),'Unbeatable bug on stage '+(id+1))
   assert(state.kills.includes(id+'-'+(j-1)))
   assert(bugTips(id).length>=j-1)
  }
  // The hero may already have stepped on this crystal during the fight.
  if(state.signals[id-4]<j)walk()
  assert.equal(state.signals[id-4],j)
  if(j===1){state=JSON.parse(localStorage.getItem(KEY));enterWorld(id);assert.equal(mobs.length,2)}
  if(j===2){state=JSON.parse(localStorage.getItem(KEY));enterWorld(id);assert.equal(mobs.length,2-bugTips(id).length,'A beaten bug stays beaten')}
 }
 assert(clearLine(256,240,256,150))
 assert(!clearLine(191,240,191,150))
 walk()
 assert.equal(state.crossed,id-3)
 assert.equal(state.cleared,id>=26?4:3)
 if(id===8)assert.equal($('heading').textContent,'Starfall Isles restored')
 assert.equal(state.reached,3)
 console.log(worlds[id].file,'crossed')
}
assert.equal($('heading').textContent,'Astral Reach · Chapter cleared')
assert.equal(earned(),33)
assert.equal(nextRoute(),LAST)
courseReport()
assert($('content').innerHTML.includes('See ending'))
// A player can walk the entire center lane with Up, even after reloading.
for(let id=4;id<=LAST;id++){
 modal.open=false
 state.signals[id-4]=0
 enterWorld(id)
 held.add('ArrowUp')
 for(let j=0;j<201;j++)step(1/60)
 assert(hero.back&&hero.y<181&&hero.y>160,id+' northbound')
 assert.equal(state.signals[id-4],3)
 assert(!free(209,195))
 assert(free(256,195))
 held.clear()
}
// Walking on from a mentor must reach the crystal at any frame rate and angle.
for(const fps of [30,60,144])for(let id=4;id<=LAST;id++)for(let trial=0;trial<2;trial++){
 modal.open=false
 state.signals[id-4]=0
 enterWorld(id)
 // Stop where a real walk to the mentor stops, with slightly uneven frames.
 hero.x=250+trial*3;hero.y=458-trial*5
 const tick=j=>step((1+.02*Math.sin(j*7+trial))/fps)
 goTo({...trailGuide,what:'npc'})
 for(let j=0;j<fps*4&&target;j++)tick(j)
 assert.equal(target,null)
 goTo(nextTarget())
 for(let j=0;j<fps*4&&!state.signals[id-4];j++)tick(j)
 assert.equal(state.signals[id-4],1,'Stuck beside the mentor on stage '+(id+1)+' at '+fps+' fps')
}
// Holding W after a lesson walks around the mentor, from any side they stand on.
for(let id=4;id<=LAST;id++)for(const x of [222,232,238,244]){
 modal.open=false
 state.signals[id-4]=0
 enterWorld(id)
 hero.x=x;hero.y=396
 held.add('KeyW')
 for(let j=0;j<130;j++)step(1/60)
 held.clear()
 assert(state.signals[id-4]>0,'W misses the first crystal on stage '+(id+1)+' from x '+x)
}
// Saves from before the bugs: finished stages stay peaceful, and a stage left in
// the middle keeps its crystals. A fall costs no progress.
assert.equal(bestiary.length,29)
assert(bestiary.every(b=>b.tips.length===2&&b.tips.every(t=>t.length<80)))
for(let id=4;id<=LAST;id++)for(const [signals,crossed,count] of [[0,99,0],[3,0,0],[2,0,1],[1,0,2],[0,0,2]]){
 modal.open=false
 state.kills=[];state.signals[id-4]=signals;state.crossed=crossed
 enterWorld(id)
 assert.equal(mobs.length,count)
}
state.kills=['32-1'];state.signals[28]=2;enterWorld(LAST)
state.hp=5;hero.hurt=0
assert(hurtHero(10,0,0))
assert.equal(state.hp,100);assert.equal(state.signals[28],2);assert.equal(mobs.length,1);assert.equal(hero.y,458)
state.crossed=29
// The Drake's victor rests before the later stages, including on older saves.
state.hp=30
enterWorld(4)
assert.equal(state.hp,100)
// Damaged saves. One player at several points of the game, as the game stores it.
const plainCopy=v=>JSON.parse(JSON.stringify(v))
function player(id,extra={}){
 const s=fresh(),range=n=>[...Array(n).keys()]
 Object.assign(s,{id,cleared:Math.min(4,id),reached:Math.min(3,id),hero:'Aria',attack:id?20:0,blade:id>3?{10:30,20:20}:null,keys:id>1?2:0,
  kills:id>1?['0-0','1-0','1-1']:[],isles:Math.max(0,id-4),crossed:Math.max(0,id-4),finished:id>2,champion:id>3,astral:id>26,graduated:id>26,
  learning:course.map((c,i)=>i<=id?c.pages.length:0),drafts:worlds.map((_,i)=>i<=id?'my code '+i:starter(worlds[i])),
  exerciseProgress:Object.fromEntries(range(id).map(i=>[i,3])),signals:Array(Math.max(0,id-4)).fill(3),
  traces:Object.fromEntries(range(id).slice(4).map(i=>[i,['a','b','c']])),exam:id>26?range(15):[],...extra})
 return plainCopy(s)
}
const mid={exerciseProgress:{...player(12).exerciseProgress,12:2},questResults:{12:{trace:['x','y','z']}},exerciseDrafts:{'12-1':'second','3-2':'third'}}
const reading={isles:9,signals:[...Array(8).fill(3),1],kills:['0-0','1-0','1-1','12-1'],traces:{...player(12).traces,12:['x','y','z']},exerciseProgress:{...player(13).exerciseProgress}}
const cases=[player(0),player(1,{cleared:2,exerciseProgress:{0:3,1:3},kills:['0-0','1-0'],drops:[{x:218,y:170,kind:'key',tag:'1-0'}]}),player(3),player(4),player(12,mid),player(12,reading),player(26),player(30)]
// Plays the saved stage to its end, the way a player would.
function playOn(what){
 modal.open=false;practiceFile=null
 enterWorld(state.id);hud();stats();$('logbook').onclick;if(room>=ISLES)$('logbook').onclick()
 modal.open=false
 for(let n=0;n<4&&!passed();n++){lesson();finish([{name:'Aria',hp:100,attack:20},{hp:85},{},{blade:{10:30,20:20}}][room]??{trace:['a','b','c']});if(modal.open)modal.close()}
 assert(passed(),what+': cannot pass stage '+(room+1))
 if(room>=ISLES)for(let n=0;n<4&&!isleReady();n++){mobs=[];Object.assign(hero,nextSignal());collectSignal()}
 assert(isleReady(),what+': cannot open the bridge')
 if(room===1){
  const waiting=mobs.length+loot.filter(o=>o.kind==='key').length+state.keys
  assert.equal(waiting,2,what+': the two keys')
 }
 if(room===3&&!state.champion)assert.equal(state.blade[10],30,what+': blade')
}
let damagedSaves=0
for(const [n,healthy] of cases.entries()){
 assert.deepEqual(plainCopy(repairSave(plainCopy(healthy))),healthy,'A healthy save changed '+n)
 state=repairSave(plainCopy(healthy));playOn('healthy '+n)
 const wrong=[null,'x',-1,1.5,999,[],{},[null,null,null],{4:null,12:null,30:'x'},true]
 const tries=Object.keys(healthy).flatMap(key=>wrong.map(v=>({[key]:v})))
 // Damage inside lists and records.
 for(const key of Object.keys(healthy))if(healthy[key]&&typeof healthy[key]==='object')for(const part of Object.keys(healthy[key]))for(const v of [null,{},-1]){
  const copy=plainCopy(healthy[key]);copy[part]=v;tries.push({[key]:copy})
 }
 tries.push(...Object.keys(healthy).flatMap(a=>['exerciseProgress','cleared','isles','id'].map(b=>({[a]:null,[b]:null}))))
 for(const harm of tries){
  const name='save '+n+' '+JSON.stringify(harm).slice(0,70)
  const s=repairSave(plainCopy({...healthy,...harm}))
  for(const key of ['drafts','hero','coins','exam'])if(!(key in harm))assert.deepEqual(plainCopy(s[key]),healthy[key],name+' lost '+key)
  // One broken counter must not cost any stage.
  if(Object.keys(harm).length===1&&Object.values(harm)[0]===null)for(const key of ['cleared','isles','reached'])
   assert(s[key]>=healthy[key]||n===1||n===5,name+' lost '+key)
  assert.deepEqual(plainCopy(repairSave(plainCopy(s))),plainCopy(s),name+' is not stable')
  if(damagedSaves++%11===0||Object.values(harm)[0]===null){state=s;playOn(name)}
 }
}
console.log(damagedSaves+' damaged saves repaired')
`
let saved=JSON.stringify({drafts:['saved code','','',''],learning:[2,3,0,0,0],id:0,cleared:3,reached:3})
const gradient=()=>({addColorStop(){}})
const canvas={drawImage(){},fillRect(){},save(){},restore(){},translate(){},scale(){},beginPath(){},rect(){},clip(){},createLinearGradient:gradient,createRadialGradient:gradient}
const element=()=>({setSelectionRange(){},addEventListener(){},focus(){},children:[],style:{},classList:{contains(){},add(){},toggle(){},remove(){}},getContext(){return canvas},toDataURL(){return ''},querySelector:()=>({style:{}}),removeAttribute(){},querySelectorAll:()=>[],setAttribute(){},showModal(){this.open=true},close(){this.open=false}})
const ids={}
const js=transformSync(code+tests,{loader:'ts',target:'es2022'}).code
runInNewContext(js,{
 assert,console,chapters,exercises,course:[...course,...isles,...guild,...arcana],SCENES:[],ICONS:{},CAST:Array.from({length:33},()=>({name:'Guide',x:120,y:158})),
 window:{addEventListener(){}},matchMedia:()=>({matches:false}),document:{getElementById:id=>ids[id]??=element(),querySelector:element,createElement:element,addEventListener(){}},
 localStorage:{getItem:()=>saved,setItem:(_,s)=>saved=s},getComputedStyle:()=>({lineHeight:'20',fontSize:'14'}),navigator:{platform:''},setTimeout(){},clearTimeout(){}
},{timeout:60000})
