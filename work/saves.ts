// Loads a stored game. A healthy save comes back as it was. When a part is damaged
// (empty or of the wrong kind), only that part is replaced: from what the rest of the
// save shows, or else with the value of a new game. Older saves lack some parts, which
// is normal, so a missing part (undefined) is not treated as damage.
function repairSave(saved){
 const base:any=fresh(),s:any={...base,...saved}
 const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
 const whole=(v,max,min=0)=>Number.isInteger(v)&&v>=min&&v<=max
 const damaged=(key,ok)=>saved[key]!==undefined&&!ok(saved[key])
 const STAGES=worlds.length-ISLES
 for(const key in base){
  const value=base[key]
  const ok=Array.isArray(value)?Array.isArray:value===null||plain(value)?plain:v=>typeof v===typeof value
  if(damaged(key,ok))s[key]=value
 }
 // Exercise counts tell how far the player came if a counter is lost.
 const lostProgress=damaged('exerciseProgress',plain)
 const counts=s.exerciseProgress={...s.exerciseProgress}
 const badCount=Object.keys(counts).filter(id=>!whole(counts[id],3))
 for(const id of badCount)delete counts[id]
 const run=(from,to)=>{let n=0;while(from+n<to&&counts[from+n]===3)n++;return n}
 const furthest=Math.max(-1,...Object.keys(counts).map(Number))
 // Stages open in order, so standing in one proves the stages before it.
 const spot=whole(saved.id,LAST)?saved.id:0
 if(damaged('cleared',v=>whole(v,ISLES)))
  s.cleared=saved.champion===true||saved.graduated===true?ISLES:Math.max(run(0,ISLES),saved.finished===true?3:0,whole(saved.reached,3)?saved.reached:0,spot<ISLES?spot:0)
 if(damaged('isles',v=>whole(v,STAGES)))s.isles=Math.max(run(ISLES,worlds.length),whole(saved.crossed,STAGES)?saved.crossed:0,spot-ISLES)
 if(damaged('crossed',v=>whole(v,STAGES)))
  s.crossed=Math.max(0,Math.min(s.isles,Math.max(furthest,spot)-ISLES))
 if(damaged('graduated',v=>typeof v==='boolean'))s.graduated=s.crossed>ARCANA-ISLES
 if(damaged('astral',v=>typeof v==='boolean'))s.astral=s.graduated||s.crossed>=ARCANA-ISLES&&furthest>=ARCANA
 if(damaged('champion',v=>typeof v==='boolean'))s.champion=s.cleared===ISLES&&(s.graduated||s.crossed>FINAL-ISLES)
 if(damaged('finished',v=>typeof v==='boolean'))s.finished=s.champion||s.reached===3
 if(damaged('reached',v=>whole(v,3)))s.reached=Math.min(3,s.cleared)
 if(s.finished||s.champion)s.reached=3
 if(s.graduated)s.astral=true
 const done=id=>id<ISLES?s.cleared>id:s.isles>id-ISLES

 if(damaged('id',v=>whole(v,LAST)))s.id=s.champion?Math.min(s.astral?LAST:FINAL,ISLES+s.crossed):s.reached
 if(s.id<ISLES)s.id=Math.min(s.id,s.cleared)
 else s.id=Math.min(s.id,ISLES+s.isles)
 if(damaged('hp',v=>v>0&&v<=100))s.hp=100
 if(damaged('attack',v=>v>=0&&Number.isFinite(v)))s.attack=0
 if(s.cleared&&!s.attack)s.attack=20
 if(!s.hero)s.hero=base.hero
 // A finished forge always grants the same damage: 40 minus the armor.
 if(s.cleared===ISLES&&!(s.blade?.[10]>0&&s.blade?.[20]>0))s.blade={10:30,20:20}

 const text=(value,other)=>typeof value==='string'?value:other
 s.drafts=worlds.map((w,i)=>text(s.drafts[i],base.drafts[i]))
 s.labDrafts=s.labDrafts.map(v=>text(v,undefined))
 s.exerciseDrafts=Object.fromEntries(Object.entries(s.exerciseDrafts).filter(([,v])=>typeof v==='string'))
 s.learning=course.map((c,i)=>{
  const read=Array.isArray(saved.learning)?saved.learning[i]:saved.learning
  if(read===undefined)return 0
  return Number.isInteger(read)&&read>=0?read:i&&done(i-1)?c.pages.length:0
 })
 s.exam=[...new Set(s.exam.filter(v=>whole(v,999)))]
 s.kills=s.kills.filter(v=>typeof v==='string')
 s.coins=s.coins.filter(v=>typeof v==='string')

 // Both slimes of stage 2 hold a key. Keys on the ground and in the bag must match the
 // beaten slimes, or the gate could never open.
 s.drops=s.drops.filter(v=>plain(v)&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&typeof v.tag==='string')
 if(damaged('keys',v=>whole(v,2)))s.keys=s.reached>1?2:0
 if(s.kills.filter(v=>v.startsWith('1-')).length!==s.keys+s.drops.length){
  s.kills=s.kills.filter(v=>!v.startsWith('1-'));s.drops=[]
  if(s.keys>1)s.kills.push('1-0','1-1')
  else s.keys=0
 }

 // The first exercise of a topic decides its result in the world. If that result is
 // lost, the topic starts again at exercise 1, where the player's code still waits.
 const usable=(id,r)=>plain(r)&&(id>=ISLES?Array.isArray(r.trace):[r.name&&r.hp&&r.attack,r.hp,true,r.blade?.[10]][id])
 for(let id=0;id<worlds.length;id++){
  if(done(id)){if(lostProgress||badCount.includes(String(id)))counts[id]=3}
  else if(counts[id]&&(counts[id]===3||!usable(id,s.questResults[id])))delete counts[id]
  if(id<ISLES)continue
  const i=id-ISLES
  if((s.signals[i]!=null||done(id)||s.crossed>i)&&!whole(s.signals[i],3))s.signals[i]=s.crossed>i?3:0
  if(!Array.isArray(s.traces[id])){
   delete s.traces[id]
   if(done(id)&&s.signals[i]<3)s.traces[id]=['Test 1 passed','Test 2 passed','Test 3 passed']
  }
 }
 return s
}
