const hero={x:140,y:171,dir:1,hurt:0,swing:0,walk:false,back:true}
const held=new Set<string>()
let mobs:any[]=[],loot:any[]=[],particles:any[]=[],route:any[]=[],target:any=null,slow=0,last=0,gate=0,camX=0,camY=0
let lastGoal='',timer,shake=0,attackDelay=0,lockButton=false
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const passed=()=>solved(room)
const gateSpot=()=>room===0?trailGuide:room===1?{x:176,y:337}:{x:256,y:114}
const exitSpot=()=>({x:256,y:room>=ISLES?145:room===2?111:89})
function tell(msg,ms=2400){
 clearTimeout(timer);$('toast').textContent=msg;$('toast').hidden=false;timer=setTimeout(()=>$('toast').hidden=true,ms)
}
function burst(x,y,c,n=12){
 for(let i=0;i<n;i++)particles.push({x,y,dx:Math.random()*68-34,dy:Math.random()*-65-12,t:.3+Math.random()*.5,c})
}
function pop(x,y,txt,c=snow){particles.push({x,y,dx:0,dy:-23,t:.95,txt,c})}
function hud(){
 $('hpText').textContent=state.hp+' HP'
 $('life').style.width=state.hp+'%'
 $('keyCount').textContent=state.keys+' / 2'
 $('goldCount').textContent=state.coins.length
 $('region').textContent=(practiceSave?'Practice':numberOf(room)+' / '+worlds.length)+'   ·   '+worlds[room].place
 arenaUI()
 // Later stages have enemies only while their bugs guard the crystals.
 const peaceful=room>=ISLES&&!mobs.length
 $('strike').hidden=peaceful
 $('play').classList.toggle('peaceful',peaceful)
 world.setAttribute('aria-label','Move with WASD, arrows or a click. E to interact.'+(peaceful?'':' Space to swing your sword.'))
 $('logbook').hidden=room<ISLES
 const count=mobs.length
 const goal=room>=ISLES?isleGoal():room===3?(!passed()?'Use the glowing forge to enchant your blade':count?(mobs[0].boss?'Defeat the Ash Drake · Dodge the fire circles':'Defeat the three slimes'):'Victory · Cinderkeep is safe'):
 !passed()?['Talk to Eldrin, the village wizard','Talk to Lyra at the forest shrine','Talk to Torren at the castle gate'][room]:
 count?(room===0?'Defeat the slime across the bridge':'Defeat the slimes for their keys'):(room===1&&state.keys<2?'Pick up the glowing keys':room===2?'Walk through the open gate':'Follow the road north ↑')
 if(goal!==lastGoal){
 lastGoal=goal;$('goal').textContent=goal
 updateTalkPrompt()
 }
}
function createMonsters(){
 mobs=[];bolts=[]
 if(!passed())return
 if(room>=ISLES){spawnFoes();return}
 if(room===3){spawnKeep();return}
 const positions=room===0?[[256,168]]:room===1?[[218,170],[299,144]]:[]
 positions.forEach(([px,py],i)=>{
 const {x,y}=walkableSpot(px,py)
 const hp=room===0?40:60
 if(!state.kills.includes(room+'-'+i))mobs.push({x,y,sx:x,sy:y,i,kind:room===0?0:i+1,
  hp,max:hp,oldHP:hp,flash:0,warn:0,bite:0,biteX:0,biteY:0,pushX:0,pushY:0})
 })
}
function enterWorld(id,newArea=false){
 state.id=id;if(id<ISLES)state.reached=Math.max(id,state.reached)
 const ambush=newArea&&id===1&&state.cleared===1
 if(ambush)state.hp=60
 // Later stages have no potions, so travelers arrive rested.
 if(state.champion||id>=ISLES)state.hp=100
 save();loadQuest(id);sceneBuild(id)
 Object.assign(hero,walkableSpot(id===3?209:256,northTrail(id)?458:id===2?219:213),{dir:1,hurt:0,swing:0,walk:false,back:true})
 endDelay=0;dashTime=0;dashCooldown=0
 gate=id===2&&passed()?1:0
 particles=[];loot=[];target=null;route=[];held.clear()
 combat.reset();attackDelay=0;shake=0
 createMonsters()
 const coins=[[[255,428],[263,351],[254,310],[256,264],[270,213],[256,125]],[[256,428],[250,351],[256,312],[256,266],[231,203],[272,119]],[[161,175],[192,164],[319,157],[349,172],[265,138]]]
 coins[id]?.forEach(([x,y],i)=>{let tag=id+'c'+i;if(!state.coins.includes(tag))loot.push({...walkableSpot(x,y),tag,kind:'coin'})})
 if(id===1)for(const k of state.drops){
  const pos=walkableSpot(Math.min(380,Math.max(132,k.x)),Math.min(217,Math.max(105,k.y)))
  loot.push({...k,...pos})
 }
 $('toast').hidden=true;backToWorld();hud();musicUI()
 if(ambush)tell('Forest ambush! Find the potion to recover from 60 HP.')
 if(newArea&&id===2&&!passed())tell('Two keys collected. The gate needs a rule.')
}
function backToWorld(){
 practiceFile=null
 if($('studio').classList.contains('wide'))toggle()
 if(editorDialog.open)editorDialog.close()
 held.clear();target=null;route=[]
 fitField();world.focus({preventScroll:true})
}
function lesson(reviewId?:number){
 held.clear();target=null;route=[]
 loadQuest(reviewId??room,reviewId!==undefined)
 fieldNeedsPaint=true
 if(!editorDialog.open)editorDialog.showModal()
 editorDialog.querySelector('article').scrollTop=0
 const first=code.value.indexOf('___')
 if(first>=0)select(first,first+3)
 else code.focus({preventScroll:true})
}
function reward(result){
 const first=!passed()
 if(room>=ISLES){isleReward(result,first);return}
 if(room===0){state.hero=result.name;state.attack=result.attack;if(first)state.hp=result.hp}
 if(room===1&&first)state.hp=result.hp
 if(room===3){state.blade=result.blade;if(first)state.hp=100}
 if(first){state.cleared++;createMonsters()}
 stats();save();backToWorld();hud()
 burst(hero.x,hero.y-10,gold,33)
 if(room===1&&first)pop(hero.x,hero.y-28,'+25 HP','#91ffbd')
 tell([state.hero+' · '+state.hp+' HP · '+state.attack+' attack · Sword unlocked!',
  'heal(25) returned '+result.hp+' HP. Potion brewed!',
  'canEnter(2) returned true. Walk through the gate.',
  'strike(10) deals '+state.blade?.[10]+' damage. Shift to dash.'][room]+(first?'  +100 XP':''),3900)
}
function complete(){
 if(room>=ISLES){crossIsle();return}
 if(room===2){
  if(!state.finished){state.finished=true;state.reached=3;save();noise([392,523,659,784,1046]);badge()}
  else enterWorld(3,true)
 }else enterWorld(room+1,true)
}
function path(tx,ty){
 // Connect the exact position to the grid without rounding into a blocked cell.
 if(clearLine(hero.x,hero.y,tx,ty))return [{x:tx,y:ty}]
 const X=MAPW/4,Y=levelHeight/4,col=k=>(k%X)*4-PAD
 const from=new Int32Array(X*Y).fill(-1),queue:number[]=[]
 const cx=Math.round((hero.x+PAD)/4),cy=Math.round(hero.y/4)
 for(let y=cy-1;y<=cy+1;y++)for(let x=cx-1;x<=cx+1;x++){
  if(!clearLine(hero.x,hero.y,x*4-PAD,y*4))continue
  const k=y*X+x
  queue.push(k);from[k]=k
 }
 if(!queue.length)return []
 let best=queue[0],min=Infinity
 for(let j=0;j<queue.length;j++){
 const k=queue[j],x=col(k),y=k/X|0,d=(x-tx)**2+(y*4-ty)**2
 if(d<min){min=d;best=k}
 if(d<5)break
 for(let step of [-1,1,-X,X]){
 const n=k+step
 if(from[n]!==-1||!clearLine(x,y*4,col(n),(n/X|0)*4))continue
 from[n]=k;queue.push(n)
 }
 }
 const steps=[]
 for(;;){
  steps.push({x:col(best),y:(best/X|0)*4})
  if(from[best]===best)break
  best=from[best]
 }
 const points=[]
 let prev=hero
 for(let i=steps.length-1;i>=0;i--){
  while(i>0&&clearLine(prev.x,prev.y,steps[i-1].x,steps[i-1].y))i--
  points.push(steps[i]);prev=steps[i]
 }
 return points
}
function nextTarget(){
 if(!passed())return npcTarget()
 if(room>=ISLES)return signalGuard()??nextSignal()
 if(mobs.length)return mobs.reduce((a,b)=>dist(a,hero)<dist(b,hero)?a:b)
 const key=loot.find(o=>o.kind==='key')
 return key||{...exitSpot(),what:'exit'}
}
function goTo(obj){
 world.focus({preventScroll:true})
 target=obj;route=path(obj.x,obj.y);slow=.24
}
function interact(){
 if(busy||modal.open||conversation.open||editorDialog.open||endDelay>0)return
 if(room===3&&passed()&&!mobs.length){if(practiceSave)practiceMenu();else badge();return}
 if(inTalkRange()){speak();return}
 goTo(nextTarget())
}
function withinReach(m){
 return dist(m,hero)<33&&clearLine(hero.x,hero.y,m.x,m.y)
}
function strike(){
 if(hero.swing>0||attackDelay>0)return
 attackDelay=.35
 const near=mobs.filter(withinReach).sort((a,b)=>dist(a,hero)-dist(b,hero))
 combat.start(near.includes(target)?target:near[0])
 noise([244,155])
 if(!passed()&&room===0){tell('Talk to the wizard to awaken your sword.',1300);return}
}
function resolveStrike(){
 for(const m of mobs.filter(withinReach)){
 if(m.boss){hurtDrake(m);continue}
 const d=dist(m,hero)||1
 m.pushX=(m.x-hero.x)/d;m.pushY=(m.y-hero.y)/d
 // A player can reach the later stages before earning a sword.
 const damage=Math.max(room>=ISLES?20:0,state.attack)
 m.oldHP=m.hp;m.hp-=damage;m.flash=.16;m.warn=0;m.bite=0;shake=.075
 if(m.guard)hitFoe(m)
 combat.impact(m.x,m.y-10,m.kind,m.hp<=0)
 pop(m.x,m.y-42,'−'+damage,'#fff5a2')
 noise([128,92])
 if(m.hp<=0){
 if(m.guard){foeBeaten(m);continue}
 const tag=room+'-'+m.i
 state.kills.push(tag);mobs=mobs.filter(b=>b!==m)
 if(practiceSave){
  target=null;route=[]
  if(!mobs.length)finishFight()
  else hud()
  continue
 }
 if(room===1){
 const key={x:m.x,y:m.y,kind:'key',tag}
 loot.push(key);state.drops.push({...key});tell('A slime dropped a key! Walk over it.')
 }else tell('Bridge cleared! Follow the road north.')
 noise([392,494,659]);target=null;route=[];save();hud()
 }
 }
}
// After a lesson the hero stands right below the mentor. Holding up or down steps
// sideways, onto the road where the crystals wait, instead of stopping there.
let sidestep:number|null=null
function aroundMentor(dy){
 const actor=CAST[room],off=hero.x-actor.x,near=off<0?-1:1
 if(!passed()||Math.abs(off)>16||Math.abs(hero.y-actor.y+5)>16||(actor.y-5-hero.y)*dy<=0)return
 const sides=[actor.x+near*17,actor.x-near*17]
 if(Math.abs(256-actor.x)<40)sides.unshift(256)
 sidestep=sides.find(x=>clearLine(hero.x,hero.y,x,hero.y))??null
}
function step(dt){
 time+=dt;hero.hurt-=dt;attackDelay-=dt;shake-=dt;slow-=dt
 combat.tick(dt)
 if(endDelay>0){
  endDelay=Math.max(0,endDelay-dt)
  for(const p of particles){p.x+=p.dx*dt;p.y+=p.dy*dt;p.t-=dt}
  particles=particles.filter(p=>p.t>0)
  if(endDelay===0){
   if(practiceSave)practiceMenu('Practice complete')
   else{stats();badge()}
  }
  return
 }
 advanceDash(dt)
 if(room===2&&passed())gate=Math.min(1,gate+dt*1.7)
 let dx=+(held.has('KeyD')||held.has('ArrowRight'))-+(held.has('KeyA')||held.has('ArrowLeft'))
 let dy=+(held.has('KeyS')||held.has('ArrowDown'))-+(held.has('KeyW')||held.has('ArrowUp'))
 let speed=dashTime>0?0:dt*86
 if(dx||dy){route=[];target=null}
 if(target){
 const d=dist(hero,target)
 if(target.what==='npc'&&d<25){target=null;route=[];hero.walk=false;hero.dir=CAST[room].x<hero.x?-1:1;if(room>=3&&!passed())beginTraining();return}
 if(target.what==='exit'&&d<14&&room!==2){
 target=null;route=[]
 if(!passed()||mobs.length||(room===1&&state.keys<2))tell($('goal').textContent)
 else {complete();return}
 }else if(target.hp){
 if(d<26&&clearLine(hero.x,hero.y,target.x,target.y)){route=[];strike()}
 else if(slow<=0){route=path(target.x,target.y);slow=.25}
 }
 }
 const following=route.length>0
 if(following){
 const pt=route[0];dx=pt.x-hero.x;dy=pt.y-hero.y
 const d=Math.hypot(dx,dy)
 speed=Math.min(speed,d)
 if(d<=speed)route.shift()
 }
 if(following||dx||!dy)sidestep=null
 hero.walk=!!(dx||dy)
 if(hero.walk){
 const n=Math.hypot(dx,dy)
 hero.back=dy<0&&-dy>=Math.abs(dx)
 if(dx&&!hero.back)hero.dir=Math.sign(dx)
 const x=hero.x+dx/n*speed,y=hero.y+dy/n*speed
 if(sidestep!==null){
  const move=sidestep-hero.x,to=hero.x+Math.sign(move)*Math.min(speed,Math.abs(move))
  if(clearLine(hero.x,hero.y,to,hero.y)){hero.x=to;hero.back=false;hero.dir=Math.sign(move)||hero.dir}
  else sidestep=null
  if(Math.abs(move)<=speed)sidestep=null
 }else if(clearLine(hero.x,hero.y,x,y)){hero.x=x;hero.y=y}
 else{
  // Slide along the obstacle, then plan again from the new position.
  const ox=hero.x,oy=hero.y
  if(clearLine(ox,oy,x,oy))hero.x=x
  if(clearLine(hero.x,oy,hero.x,y))hero.y=y
  if(!following&&!dx&&hero.y===oy)aroundMentor(dy)
  hero.walk=sidestep!==null||ox!==hero.x||oy!==hero.y
  if(following)route=target?path(target.x,target.y):[]
 }
 }
 if(room>=ISLES&&passed())collectSignal()
 if(held.has('Space'))strike()
 if(bolts.length)moveBolts(dt)
 for(const m of mobs){
 if(m.boss){updateDrake(m,dt);continue}
 if(m.guard){updateFoe(m,dt);continue}
 m.flash-=dt;m.bite=Math.max(0,m.bite-dt)
 let d=dist(m,hero),chase=room===3||(d<62&&hero.y<245)
 let x=chase?hero.x:m.sx+sin(time*1.4+m.i)*13,y=chase?hero.y:m.sy+cos(time*1.7+m.i)*7
 const len=Math.hypot(x-m.x,y-m.y)||1
 if(d>12&&m.flash<=0){
 const v=Math.min(dt*(chase?25:16),len)/len
 if(clearLine(m.x,m.y,m.x+(x-m.x)*v,m.y+(y-m.y)*v)){m.x+=(x-m.x)*v;m.y+=(y-m.y)*v}
 }
 d=dist(m,hero)
 const windup=.30
 const ready=d<22&&m.flash<=0&&m.bite<=0&&hero.hurt<=windup&&clearLine(hero.x,hero.y,m.x,m.y)
 m.warn=ready?Math.min(1,m.warn+dt/windup):0
 if(d<16&&m.warn>=1&&hero.hurt<=0){
 m.warn=0;m.bite=.24;m.biteX=(hero.x-m.x)/(d||1);m.biteY=(hero.y-m.y)/(d||1)
 combat.impact(hero.x,hero.y-11,-1)
 state.hp=Math.max(0,state.hp-10);hero.hurt=1.35;shake=.13;pop(hero.x,hero.y-35,'−10','#ff9b95');noise([130,88])
 if(state.hp===0){state.hp=room===1?85:100;enterWorld(room);tell('You fell in battle. Respawned at the trailhead.');return}
 save();hud()
 }
 }
 for(const item of [...loot])if(dist(item,hero)<13){
 if(item.kind==='key'){state.keys++;state.drops=state.drops.filter(o=>o.tag!==item.tag);tell('Castle keys · '+state.keys+' / 2')}
 else state.coins.push(item.tag)
 noise([784,1046]);burst(item.x,item.y-8,gold);loot=loot.filter(o=>o!==item);if(target===item)target=null
 save();hud()
 }
 if(room!==3&&passed()&&isleReady()&&!mobs.length&&(room!==1||state.keys===2)&&dist(hero,exitSpot())<12&&(room!==2||gate===1)){
 if(room===2){hero.y=136;route=[];target=null}
 complete();return
 }
 for(const p of particles){p.x+=p.dx*dt;p.y+=p.dy*dt;if(!p.txt)p.dy+=105*dt;p.t-=dt}
 particles=particles.filter(p=>p.t>0)
}
