// Walk the actual route logic without a browser or a player's local storage.
import {transformSync} from 'esbuild'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {strict as assert} from 'node:assert'
import {exercises} from './exercises.mjs'
import {course} from './course.mjs'
import {isles} from './islands.mjs'
import {guild} from './guild.mjs'
import {chapters} from './guild-lessons.mjs'
const code=['game','run','art','maps','play','labs','campaign','starfall','citadel','districts'].map(f=>readFileSync(f+'.ts','utf8')).join('\n;\n')
const tests=`
const combat={reset(){},tick(){}},conversation={open:false}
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
assert.equal(state.learning.length,28)
assert.equal(state.drafts.length,27)
assert.equal(earned(),3)
const scenery={build(){}}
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
prepareIsles()
assert.equal(islandSolids.length,23)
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
for(let id=4;id<=26;id++){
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
  assert(!free(136,382),'Registration desk')
  assert(!free(381,403),'Reading nook')
  assert(!free(367,318),'Globe')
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
 assert.equal(earned(),id+(id===26?1:0))
 for(let j=1;j<=3;j++){
  walk()
  assert.equal(state.signals[id-4],j)
  if(j===1){state=JSON.parse(localStorage.getItem(KEY));enterWorld(id)}
 }
 assert(clearLine(256,240,256,150))
 assert(!clearLine(191,240,191,150))
 walk()
 assert.equal(state.crossed,id-3)
 assert.equal(state.cleared,id===26?4:3)
 if(id===8)assert.equal($('heading').textContent,'Starfall Isles restored')
 assert.equal(state.reached,3)
 console.log(worlds[id].file,'crossed')
}
assert.equal($('heading').textContent,'Testing hall')
state.labWins=[true,true,true]
finalTrial()
assert.equal($('heading').textContent,'The final trial')
assert.equal(earned(),27)
// A player can walk the entire center lane with Up, even after reloading.
for(let id=4;id<=26;id++){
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
const castArt={portrait(){}}
state.exam=trials.map((_,i)=>i)
finalTrial()
assert(state.graduated)
assert.equal($('heading').textContent,'The crown of Emberfall')
`
let saved=JSON.stringify({drafts:['saved code','','',''],learning:[2,3,0,0,0],id:0,cleared:3,reached:3})
const gradient=()=>({addColorStop(){}})
const canvas={drawImage(){},fillRect(){},save(){},restore(){},translate(){},beginPath(){},rect(){},clip(){},createLinearGradient:gradient,createRadialGradient:gradient}
const element=()=>({setSelectionRange(){},focus(){},children:[],style:{},classList:{contains(){},toggle(){},remove(){}},getContext(){return canvas},toDataURL(){return ''},querySelector:()=>({style:{}}),removeAttribute(){},querySelectorAll:()=>[],setAttribute(){},showModal(){this.open=true},close(){this.open=false}})
const ids={}
const js=transformSync(code+tests,{loader:'ts',target:'es2022'}).code
runInNewContext(js,{
 assert,console,chapters,exercises,course:[...course,...isles,...guild],SCENES:[],ICONS:{},CAST:Array.from({length:27},()=>({name:'Guide',x:120,y:158})),
 window:{},document:{getElementById:id=>ids[id]??=element(),querySelector:element,createElement:element,addEventListener(){}},
 localStorage:{getItem:()=>saved,setItem:(_,s)=>saved=s},getComputedStyle:()=>({lineHeight:'20',fontSize:'14'}),navigator:{platform:''},setTimeout(){},clearTimeout(){}
},{timeout:8000})
