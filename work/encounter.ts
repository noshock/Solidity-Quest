// Practice swaps in a temporary copy. Only regular adventures can write the save.
let practiceMode='drake',endDelay=0,dashTime=0,dashCooldown=0,dashX=0,dashY=0
let suspendedFight=null
function practiceMenu(title='Battle practice'){
 if(busy)return
 display(title,'<p>Try a fight with full health and a training blade. Practice leaves your adventure and rewards untouched.</p>'+
 '<button id="swarm" class="secondary">Slime trio</button><button id="drake" class="primary">Ash Drake</button>'+
 '<button id="return" class="secondary">Back to adventure</button>')
 $('swarm').onclick=()=>practice('swarm')
 $('drake').onclick=()=>practice('drake')
 $('return').onclick=()=>practiceSave?leavePractice():modal.close()
}
function practice(mode){
 if(!practiceSave){
  practiceSave=state
  suspendedFight={x:hero.x,y:hero.y,dir:hero.dir,back:hero.back,hurt:hero.hurt,mobs,loot,gate,dashCooldown,editing:editorDialog.open}
 }
 practiceMode=mode
 state={...structuredClone(practiceSave),hp:100,attack:20,cleared:4,blade:{10:30,20:20},champion:false}
 navigate(3)
}
function leavePractice(){
 if(!practiceSave)return
 state=practiceSave;practiceSave=null
 navigate(state.id)
 const saved=suspendedFight
 suspendedFight=null
 Object.assign(hero,{x:saved.x,y:saved.y,dir:saved.dir,back:saved.back,hurt:saved.hurt})
 mobs=saved.mobs;loot=saved.loot;gate=saved.gate;dashCooldown=saved.dashCooldown
 hud();updateTalkPrompt()
 if(saved.editing)lesson()
}
function spawnKeep(){
 if(!passed()||state.champion)return
 if(practiceSave&&practiceMode==='swarm'){
  for(const [i,x,y] of [[0,307,173],[1,321,119],[2,344,228]]){
   const hp=i?60:40
   mobs.push({x,y,sx:x,sy:y,i,kind:i,hp,max:hp,oldHP:hp,flash:0,warn:0,bite:0,biteX:0,biteY:0,pushX:0,pushY:0})
  }
 }else mobs.push({boss:true,x:295,y:162,hp:360,max:360,armor:10,flash:0,cast:0,blast:0,wait:1.1,awake:false,zones:[]})
}
function arenaUI(){
 const inHall=room===3,b=mobs.find(m=>m.boss||m.elite&&m.awake)
 $('dash').hidden=!inHall
 $('leavePractice').hidden=!practiceSave
 $('bossBar').hidden=!b
 if(!b)return
 $('bossHp').style.width=b.hp/b.max*100+'%'
 if(b.elite){$('bossName').textContent=bestiary[room-ISLES].name;$('bossStats').textContent=b.hp+' HP';return}
 $('bossStats').textContent=b.hp+' HP · '+b.armor+' armor'
 $('bossName').textContent=b.armor===20?'Ash Drake · Enraged':'Ash Drake'
}
function dash(){
 if(room!==3||dashCooldown>0||modal.open||editorDialog.open||endDelay>0)return
 let x=Number(held.has('KeyD')||held.has('ArrowRight'))-Number(held.has('KeyA')||held.has('ArrowLeft'))
 let y=Number(held.has('KeyS')||held.has('ArrowDown'))-Number(held.has('KeyW')||held.has('ArrowUp'))
 if(!x&&!y){
  const b=mobs.find(m=>m.boss)
  if(b){x=hero.x-b.x;y=hero.y-b.y}
  else x=hero.dir
 }
 const len=Math.hypot(x,y)||1
 dashX=x/len;dashY=y/len
 dashCooldown=1.2;dashTime=.16;hero.hurt=Math.max(hero.hurt,.24)
 route=[];target=null;noise([420,590])
}
function advanceDash(dt){
 if(room!==3)return
 dashCooldown=Math.max(0,dashCooldown-dt)
 const btn=$('dash')
 btn.disabled=dashCooldown>0
 const label=btn.disabled?dashCooldown.toFixed(1)+'s':'Dash'
 if(btn.firstChild.nodeValue!==label)btn.firstChild.nodeValue=label
 if(dashTime<=0)return
 const distance=Math.min(dt,dashTime)*260
 dashTime-=dt
 const x=hero.x+dashX*distance,y=hero.y+dashY*distance
 if(clearLine(hero.x,hero.y,x,y)){hero.x=x;hero.y=y}
 burst(hero.x,hero.y-6,'#85ffff',2)
}
function hurtDrake(b){
 const damage=state.blade[b.armor]
 b.hp=Math.max(0,b.hp-damage);b.flash=.16;b.awake=true
 combat.impact(b.x,b.y-18,2,!b.hp)
 pop(b.x,b.y-48,'−'+damage,'#fff299');shake=.08;noise([154,81])
 if(!b.hp){
  burst(b.x,b.y-18,'#ffce54',42)
  if(!practiceSave)state.champion=true
  mobs=[];save();finishFight()
 }else if(b.hp<=b.max/2&&b.armor===10){
  b.armor=20;burst(b.x,b.y-10,'#ff622e',18)
  tell('Enraged! 20 armor · Dodge the fire circles.',2100)
  noise([164,130,98])
 }
 arenaUI()
}
function finishFight(){
 target=null;route=[];held.clear();endDelay=.72
 $('toast').hidden=true
 hud();noise([392,523,659,784,1046])
}
function updateDrake(b,dt){
 b.flash-=dt;b.blast=Math.max(0,b.blast-dt)
 const rage=b.armor===20,d=dist(b,hero)
 if(d<77)b.awake=true
 if(!b.awake)return
 if(b.cast>0){
  b.cast=Math.max(0,b.cast-dt)
  if(b.cast>0)return
  b.blast=.32;shake=.11;noise([128,72])
  for(const z of b.zones)burst(z.x,z.y,'#ff9c3f',13)
  if(hero.hurt<=0&&b.zones.some(z=>dist(hero,z)<z.radius)){
   state.hp=Math.max(0,state.hp-35);hero.hurt=.8;combat.impact(hero.x,hero.y-10,-1)
   pop(hero.x,hero.y-35,'−35','#ff9484')
   if(!state.hp){state.hp=100;enterWorld(3);tell('Try again. Dash out of the red circle before it fills.');return}
   save();hud()
  }
  b.wait=rage ? .62 : .96
  return
 }
 b.wait-=dt
 if(d>28&&b.blast<=0){
  const speed=dt*(rage?43:30)/d
  const x=b.x+(hero.x-b.x)*speed,y=b.y+(hero.y-b.y)*speed
  if(clearLine(b.x,b.y,x,y)){b.x=x;b.y=y}
  else{
   const step=pathFromDrake(b)
   if(step){
    const amount=Math.min(1,dt*32/(dist(b,step)||1))
    b.x+=(step.x-b.x)*amount;b.y+=(step.y-b.y)*amount
   }
  }
 }
 if(b.wait<=0){
  b.cast=b.windup=rage ? .78 : 1.08
  b.zones=[{x:hero.x,y:hero.y,radius:30}]
  if(rage)for(const side of [-1,1])b.zones.push({x:hero.x+side*62,y:hero.y-12,radius:23})
  noise([220,277,330])
 }
}
function pathFromDrake(b){
 const points=path(b.x,b.y)
 return points.reverse().find(pt=>dist(b,pt)>2&&clearLine(b.x,b.y,pt.x,pt.y))
}
function drawZones(b){
 if(!b.cast&&!b.blast)return
 for(const z of b.zones){
  const q=b.cast?1-b.cast/b.windup:1
  g.save();g.translate(z.x,z.y)
  g.fillStyle='#ff202244';g.strokeStyle='#ff5550';g.lineWidth=1.5
  g.beginPath();g.arc(0,0,z.radius,0,Math.PI*2);g.fill();g.stroke()
  g.fillStyle=b.blast?'#ffb830ac':'#ff562572';g.strokeStyle='#ffe49c'
  g.beginPath();g.arc(0,0,z.radius*q,0,Math.PI*2);g.fill();g.stroke()
  if(b.blast){
   g.globalAlpha=b.blast/.32
   for(let i=0;i<10;i++){
    const x=sin(i*13)*z.radius*.73,h=6+Math.round(13*(1+cos(time*15+i)))
    polygon('#ff6526',x-7,4,x,-h-6,x+6,4)
    polygon('#ffe572',x-4,4,x,-h*.7,x+4,4)
   }
  }else{
   for(let i=0;i<4;i++){g.rotate(Math.PI*.5);r(-1,z.radius-5,2,7,snow)}
  }
  g.restore()
 }
}
$('leavePractice').onclick=leavePractice
$('dash').onclick=()=>{world.focus();dash()}
