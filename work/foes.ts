// Bugs of stages 5 to 33. Each one is a mistake from that stage's lesson. Two of
// them guard the second and third crystals, one fight at a time, and explain
// themselves when beaten. The last stage of a chapter has a larger one.
// name | hue, saturation of its body | first lesson | second lesson
const bestiary=`
Forgetling|268 48|A local variable is gone after the call. Storage keeps its value.|Use += to add to storage. A plain = throws the old total away.
Overdraft|352 62|require stops a trip that costs more than the fuel left.|When require fails, every change in that call rolls back.
Mix-Up|158 50|Each key has its own value. Changing one leaves the others alone.|A number under an unused key reads as zero. It is not an error.
Off-by-One|18 66|The first index is 0, so the last one is length minus 1.|Reading past the end of an array reverts the call.
Endless Loop|206 60|Move the index on every pass, or the loop burns all its gas.|Loop while i < length. With <= you read one past the end.
Impostor|276 42|msg.sender is the account or contract that called this function.|Use msg.sender as the key, so players change only their own score.
Late Founder|348 52|A constructor runs once, at creation. Nobody can call it again.|An immutable value is set at creation and never changes after.
Gatecrasher|24 66|A check placed before the underscore guards the whole function.|An internal function cannot be called from outside.
Paper Copy|196 48|Changing a memory copy of a struct leaves the record untouched.|A storage reference edits the original record.
Stage Skipper|300 46|Check the current stage first, so nobody can skip a step.|An enum starts at its first member.
Hush|230 48|An event writes a log. It does not update a balance for you.|Mark a field as indexed so apps can filter logs by it.
Empty Scroll|356 54|An empty byte array has no first byte. Check its length first.|calldata is read only. Reading from it avoids a copy in memory.
Vague Refusal|262 46|A custom error names what went wrong and can carry the bad value.|revert undoes the changes made in the call.
False Echo|334 54|A base function must be virtual before a child can override it.|super runs the next version up, so you can add to it.
Remainder|172 50|Integer division drops the remainder, so 7 / 2 is 3.|Multiply before you divide, or you lose part of the answer.
False Oracle|22 62|An interface says how to call a contract, not whether to trust it.|The address decides whose code runs. Choose it with care.
Scrambler|146 44|Decode values with the types and order used to encode them.|Decoding with the wrong types can revert or give wrong values.
Wei Pincher|286 44|A function must be payable to accept ether.|msg.value counts wei. One ether is 10 to the 18th wei.
Stowaway|10 60|An empty message goes to receive. Unknown functions go to fallback.|A handler must be payable to accept ether.
Early Riser|212 50|Time passing runs no code. Someone must send a transaction.|block.timestamp counts seconds. Use it for coarse deadlines.
Double Dipper|340 56|Clear the credit before you send the payment.|Check the success flag. Revert on failure to restore the credit.
Ghost Point|256 48|A transfer moves points, so the total must stay the same.|Test a transfer to yourself. Careless code creates new points.
Bounty Snatcher|4 62|Only the chosen winner may claim, and only once.|Ask who may act, which calls must fail and where the funds go.
Counterfeiter|290 50|The total supply equals the sum of every balance.|A courier may spend only up to the allowance.
Relic Thief|16 66|Clear the old approval on every transfer.|One token number has one owner at a time.
Reentrant|350 64|Sending ether can run the receiver's code before you finish.|Check, update your storage, and only then call out.
Forger|198 58|The same input always gives the same hash.|Mark a voucher as used, or its signature works again.
Stray Golem|322 52|Each child contract has its own address and its own storage.|Inside a child's constructor, msg.sender is the factory.
Storage Breaker|8 64|delegatecall runs borrowed code on your own storage.|Keep old variables in order and add new ones at the end.`
 .trim().split('\n').map(line=>{const [name,tint,...tips]=line.split('|');return {name,tint:tint.split(' ').map(Number),tips}})
// Crabs, helmets, spell books, stone sentries and phantoms, one kind per chapter.
const foeFamily=(id:number)=>id<9?0:id<15?1:id<21?2:id<ARCANA?3:4
const chapterBoss=(id:number)=>[8,14,20,FINAL,LAST].includes(id)
let bolts:any[]=[],sealNote=0,bugNote='',bugNoteEnd=0
const signalGuard=()=>room<ISLES?undefined:mobs.find(m=>m.guard===(state.signals[room-ISLES]||0))
const bugTips=(id:number)=>bestiary[id-ISLES].tips.filter((_,i)=>state.kills.includes(id+'-'+(i+1)))
function spawnFoes(){
 bolts=[];bugNoteEnd=0
 // A crossed stage stays peaceful, and a crystal already read needs no guard.
 if(isleReady()||state.crossed>room-ISLES)return
 const [hue,sat]=bestiary[room-ISLES].tint
 enemies.palettes[3]=[[16,.8],[25,.95],[36,1],[49,1.05],[62,1.15],[76,1.2],[92,1]].map(([l,k])=>`hsl(${hue} ${Math.min(96,Math.round(sat*k))}% ${l}%)`)
 for(const guard of [1,2]){
  if(guard<(state.signals[room-ISLES]||0)||state.kills.includes(room+'-'+guard))continue
  const elite=guard===2&&chapterBoss(room),hp=elite?(foeFamily(room)===2?140:180):guard===1?80:100
  const side=(room+guard)%2?1:-1,spot=walkableSpot(256+side*26,guard===1?289:248)
  mobs.push({...spot,sx:spot.x,sy:spot.y,i:guard,guard,kind:3,family:foeFamily(room),elite,hp,max:hp,oldHP:hp,
   flash:0,warn:0,bite:0,biteX:0,biteY:0,pushX:0,pushY:0,awake:false,mode:'rest',clock:.7,face:-side,fade:1,moving:false})
 }
}
function foeBeaten(m){
 const bug=bestiary[room-ISLES]
 state.kills.push(room+'-'+m.i);mobs=mobs.filter(b=>b!==m);bolts=[]
 target=null;route=[]
 state.hp=Math.min(100,state.hp+20);pop(hero.x,hero.y-35,'+20','#91ffbd')
 burst(m.x,m.y-12,realmTones[room-ISLES],m.elite?40:20)
 bugNote=bug.name+' beaten! '+bug.tips[m.i-1];bugNoteEnd=time+5;tell(bugNote,6000)
 noise(m.elite?[392,523,659,784,1046]:[392,494,659]);save();hud()
}
function hurtHero(amount,x,y){
 if(hero.hurt>0)return false
 combat.impact(hero.x,hero.y-11,-1)
 state.hp=Math.max(0,state.hp-amount);hero.hurt=1.2;shake=.13
 pop(hero.x,hero.y-35,'−'+amount,'#ff9b95');noise([130,88])
 if(!state.hp){
  state.hp=100;enterWorld(room)
  tell('The '+bestiary[room-ISLES].name+' got you. Try again: step away when it glows.',4200)
  return true
 }
 save();hud()
 return false
}
// Every attack glows first, so a player who steps away takes no damage.
const foeMoves=[
 {near:21,wind:.45,act:.18,rest:.75},{near:74,wind:.6,act:.42,rest:1},{near:96,wind:.6,act:.12,rest:1.5},
 {near:29,wind:.8,act:.26,rest:1.05},{near:88,wind:.3,act:.62,rest:1.05}
]
function foeWalk(m,x,y,speed,dt){
 const len=Math.hypot(x-m.x,y-m.y)
 if(len<1.5)return
 const v=Math.min(speed*dt,len)/len,tx=m.x+(x-m.x)*v,ty=m.y+(y-m.y)*v
 if(clearLine(m.x,m.y,tx,ty)){m.x=tx;m.y=ty;m.moving=true}
 else if(clearLine(m.x,m.y,tx,m.y)){m.x=tx;m.moving=true}
 else if(clearLine(m.x,m.y,m.x,ty)){m.y=ty;m.moving=true}
}
function updateFoe(m,dt){
 m.flash-=dt;m.bite=Math.max(0,m.bite-dt);m.moving=false
 const move=foeMoves[m.family],d=dist(m,hero),home={x:m.sx,y:m.sy}
 const turn=m.guard<=(state.signals[room-ISLES]||0)
 if(!m.awake){
  if(m.hp<m.max||turn&&d<(m.elite?72:64)){m.awake=true;noise([196,247]);pop(m.x,m.y-34,'!','#fff299');hud()}
  return
 }
 // Nobody follows the hero back to the mentor.
 if(hero.y>362||dist(hero,home)>128){
  m.mode='rest';m.clock=.5;m.warn=0;m.fade=1
  foeWalk(m,home.x,home.y,40,dt)
  if(dist(m,home)<4&&m.hp===m.max)m.awake=false
  return
 }
 if(m.flash>0)return
 m.clock-=dt
 if(m.mode!=='act')m.face=hero.x<m.x?-1:1
 const rage=m.elite&&m.hp<=m.max/2?m.family===2?1.1:1.3:1
 if(m.mode==='rest'){
  m.fade=Math.min(1,m.fade+dt*4)
  if(m.family===0){
   // Crabs circle sideways while they close in.
   const a=Math.atan2(m.y-hero.y,m.x-hero.x)+sin(time*1.8+m.i)*.9
   foeWalk(m,hero.x+cos(a)*15,hero.y+sin(a)*13,38*rage,dt)
  }else if(m.family===1){if(m.clock<.45&&d>46)foeWalk(m,hero.x,hero.y,26*rage,dt)}
  else if(m.family===2){
   // A book lands beside the hero to catch its breath, where the sword reaches it.
   // It drifts back shortly before it glows again.
   const tired=m.clock>.55,want=tired?(d>20?1:0):d<27?-1:d>38?1:0
   if(want&&(want>0||dist(m,home)<44))foeWalk(m,m.x+(hero.x-m.x)*want,m.y+(hero.y-m.y)*want,(tired?60:24)*rage,dt)
  }else if(m.family===3)foeWalk(m,hero.x,hero.y,d>20?23*rage:0,dt)
  else if(d>40)foeWalk(m,hero.x,hero.y,24*rage,dt)
  if(m.clock<=0&&d<move.near&&clearLine(m.x,m.y,hero.x,hero.y)){
   m.mode='wind';m.clock=m.wound=move.wind/rage
   const len=d||1;m.biteX=(hero.x-m.x)/len;m.biteY=(hero.y-m.y)/len
  }
  return
 }
 if(m.mode==='wind'){
  m.warn=Math.min(1,1-m.clock/m.wound)
  if(m.clock>0)return
  m.warn=0;m.mode='act';m.clock=move.act;m.bite=.24
  if(m.family===0){if(d<24)hurtHero(m.elite?15:10,m.x,m.y)}
  else if(m.family===2){
   for(const turn of m.elite?[-.6,0,.6]:[0]){
    const a=Math.atan2(hero.y-m.y,hero.x-m.x)+turn
    bolts.push({x:m.x,y:m.y-4,dx:cos(a)*62,dy:sin(a)*62,t:1.7,power:10})
   }
   noise([523,440])
  }else if(m.family===3){
   shake=.1;noise([110,72]);burst(m.x,m.y-3,'#ffe0a0',12)
   if(d<foeReach(m))hurtHero(m.elite?20:15,m.x,m.y)
  }else if(m.family===4){
   // The phantom steps through the dark to an open spot beside the hero.
   const spots=[[24,0],[-24,0],[0,-22],[0,20]].map(([x,y])=>({x:hero.x+x*-m.face,y:hero.y+y}))
   const spot=spots.find(s=>dist(s,home)<110&&clearLine(hero.x,hero.y,s.x,s.y))
   if(spot){burst(m.x,m.y-12,'#b99cff',9);m.x=spot.x;m.y=spot.y}
   m.bite=0;m.fade=.25;noise([330,247])
  }
  return
 }
 if(m.family===1){
  const speed=132*rage*dt,x=m.x+m.biteX*speed,y=m.y+m.biteY*speed
  if(clearLine(m.x,m.y,x,y)){m.x=x;m.y=y;m.bite=.12}
  else if(m.clock>0){m.clock=0;shake=.08;burst(m.x,m.y-6,'#fff0c0',8)}
  if(dist(m,hero)<14)hurtHero(m.elite?15:10,m.x,m.y)
 }else if(m.family===4){
  m.fade=Math.min(1,m.fade+dt*2.4);m.warn=Math.max(.01,1-m.clock/move.act)
  if(m.clock<=0){m.warn=0;m.bite=.24;if(d<foeReach(m))hurtHero(m.elite?20:10,m.x,m.y)}
 }
 if(m.clock<=0&&mobs.includes(m)){m.mode='rest';m.clock=move.rest/rage+(m.elite&&m.family===2?.5:0)}
}
const foeReach=m=>m.family===3?(m.elite?42:33):m.elite?31:25
function hitFoe(m){
 m.awake=true
 m.flash=.1
 // The first strike breaks the attack of a small bug. After that it hits back, so
 // stepping away from the glow beats pressing Attack without looking.
 if(m.mode==='wind'&&!m.elite&&!m.broken){m.broken=true;m.mode='rest';m.clock=.4}
 else if(m.mode==='rest'&&!(m.elite&&m.family===2))m.clock=Math.min(m.clock,m.family===2?.9:.2)
}
function moveBolts(dt){
 for(const b of bolts){
  b.t-=dt
  const x=b.x+b.dx*dt,y=b.y+b.dy*dt
  if(Math.hypot(x-hero.x,y-hero.y+4)<9){b.t=0;if(hurtHero(b.power,x,y))return}
  else if(!free(x,y+4)){b.t=0;burst(x,y,'#ffe7a8',5)}
  b.x=x;b.y=y
 }
 bolts=bolts.filter(b=>b.t>0)
}
const foeArt=(()=>{
 const p=polygon,white='#fffbed',eye='#ffdc51'
 const cache=new Map<string,HTMLCanvasElement>()
 const both=fn=>{for(const s of [-1,1]){g.save();g.scale(s,1);fn(s);g.restore()}}
 function eyes(c,x,y,look,face,w=5,h=6){
  both(s=>{
   const at=x+look*s
   if(face==='hurt'){p(c[0],x-w,y-3,x+w-1,y,x-w,y+3,x-w,y+1,x+1,y,x-w,y-1);return}
   if(face==='blink'||face==='sleep'){r(x-w+1,y,w*2-2,2,c[0]);return}
   oval(x,y,w,h,c[0]);oval(x,y,w-1,h-1,face==='idle'?white:eye)
   r(at-1,y-2,3,5,c[0]);r(at,y-2,1,2,white)
  })
 }
 const shapes=[
  // Shellback crab: a ridged shell, two raised claws and quick legs.
  (c,tick,face,look)=>{
   const lift=face==='ready'?-9:face==='bite'?5:0,step=tick%2*2
   both(s=>{
    for(const [x,y] of [[13,-7],[19,-10],[22,-15]]){
     const e=(x%2?step:2-step)
     p(c[0],x-3,y-3,x+9,y-6-e,x+13,3-e,x+9,3-e,x+6,y,x-3,y+4)
     p(c[3],x-2,y-1,x+8,y-4-e,x+11,1-e,x+10,1-e,x+6,y-2,x-2,y+2)
    }
    g.save();g.translate(0,lift)
    p(c[0],13,-19,24,-26,31,-24,30,-17,18,-12);p(c[3],15,-18,24,-24,29,-22,28,-18,18,-14)
    p(c[0],20,-24,18,-37,25,-46,31,-42,27,-37,35,-39,37,-30,30,-21)
    p(c[4],22,-25,20,-36,25,-43,28,-41,24,-34,28,-32,34,-36,35,-30,29,-23)
    p(c[6],21,-35,25,-42,27,-41,23,-34)
    g.restore()
    p(c[0],5,-28,8,-41,12,-40,10,-27);r(8,-38,2,9,c[4])
   })
   p(c[0],-23,-9,-25,-19,-19,-29,-9,-35,9,-35,19,-29,25,-19,23,-9,14,-1,-14,-1)
   p(c[2],-21,-10,-23,-19,-17,-27,-8,-33,8,-33,17,-27,23,-19,21,-10,13,-3,-13,-3)
   p(c[3],-20,-17,-16,-27,-8,-33,8,-33,16,-27,20,-17,10,-13,-10,-13)
   p(c[4],-16,-22,-8,-32,7,-32,12,-28,0,-24)
   for(const x of [-13,-1,11]){p(c[1],x-4,-20,x,-26,x+4,-20,x,-15);p(c[5],x-2,-20,x,-24,x+2,-20,x,-19)}
   r(-11,-31,8,2,c[6])
   p(c[5],-17,-10,17,-10,12,-4,-12,-4);p(c[0],-7,-9,7,-9,4,-5,-4,-5)
   if(face==='bite'||face==='ready')p('#ec436b',-5,-8,5,-8,3,-6,-3,-6)
   g.save();g.translate(0,-41);eyes(c,10,0,look,face,5,5);g.restore()
  },
  // A walking helmet with nobody inside.
  (c,tick,face,look)=>{
   const step=tick%2?3:0,tilt=face==='ready'?3:0
   both(s=>{const up=(s>0)===(tick%2>0)?step:0;p(c[0],3,-9,15,-9,18,-1-up,16,2-up,3,2-up);p('#8b91ad',5,-8,13,-8,15,-2-up,5,-1-up);r(6,-2-up,9,2,c[1])})
   g.save();g.translate(tilt,0)
   p(c[0],-4,-46,-10,-58,2,-63,17,-58,27,-46,30,-31,24,-22,21,-34,12,-45)
   p(c[3],-2,-47,-6,-57,3,-60,15,-55,24,-44,26,-31,23,-36,13,-47)
   p(c[5],0,-51,-3,-56,4,-58,14,-53,20,-46,11,-51)
   p(c[0],-21,-8,-23,-31,-16,-44,-6,-50,7,-50,17,-44,23,-31,21,-8,12,-4,-12,-4)
   p('#5a6384',-19,-9,-21,-31,-14,-42,-5,-48,6,-48,15,-42,21,-31,19,-9,11,-6,-11,-6)
   p('#8f9bbd',-19,-12,-20,-31,-14,-42,-5,-48,5,-48,3,-30,-3,-7,-11,-7)
   p('#cfdaf0',-17,-28,-13,-39,-5,-46,-1,-46,-8,-36,-12,-24);r(-13,-37,4,3,white)
   p(c[0],-17,-32,17,-32,16,-20,3,-17,3,-7,-3,-7,-3,-17,-16,-20)
   both(()=>{r(13,-13,3,3,c[5]);r(12,-39,3,3,c[5])})
   p(c[2],-22,-9,22,-9,18,-3,-18,-3);r(-19,-8,38,2,c[4])
   if(face==='sleep')both(()=>r(5,-26,8,2,c[4]))
   else if(face==='hurt')both(()=>p(c[5],5,-29,13,-26,5,-23,5,-25,9,-26,5,-27))
   else both(s=>{p(face==='idle'?c[5]:eye,5,-29,14,-27,12,-22,6,-23);r(8+look*s,-27,3,3,white)})
   g.restore()
  },
  // A spell book that bites. Its pages beat like wings.
  (c,tick,face,look)=>{
   const flap=[0,-5,-8,-4][tick],open=face==='bite'?9:face==='ready'?6:3
   g.save();g.translate(0,-9)
   both(()=>{
    p(c[0],14,-24,31,-36+flap,37,-27+flap,32,-14+flap/2,14,-10)
    p('#e8d9bd',15,-23,30,-33+flap,34,-26+flap,30,-16+flap/2,15,-12)
    p(white,15,-23,30,-33+flap,31,-30+flap,15,-19);for(const k of [0,1])p('#b59b86',17,-18+k*4,30,-25+k*4+flap*.8,30,-24+k*4+flap*.8,17,-17+k*4)
   })
   p(c[0],-21,-39,21,-39,23,-36,23,-19,-23,-19,-23,-36)
   p(c[2],-20,-37,20,-37,21,-20,-21,-20);p(c[3],-19,-36,19,-36,17,-24,-17,-24);r(-18,-36,32,2,c[5])
   both(()=>{p(gold,14,-37,20,-37,20,-30);p(gold,15,-20,20,-20,20,-26)})
   p('#8e1f49',-18,-20,18,-20,16,-19+open,-16,-19+open)
   if(open>4)p('#ff6d8f',-3,-19,8,-19,11,-14+open,6,-11+open,1,-15+open)
   both(()=>{for(const x of [3,10])p(white,x-2,-20,x+4,-20,x+1,-14)})
   g.save();g.translate(0,open)
   p(c[0],-23,-18,23,-18,23,-6,21,-2,-21,-2,-23,-6);p('#e8d9bd',-20,-17,20,-17,20,-11,-20,-11);r(-20,-15,40,1,'#b59b86');r(-20,-13,40,1,'#b59b86')
   p(c[2],-21,-11,21,-11,21,-6,19,-4,-19,-4,-21,-6);r(-19,-10,38,2,c[4])
   both(()=>{for(const x of [6,13])p(white,x-2,-16,x+3,-16,x,-21)})
   g.restore()
   p(c[0],-11,-37,-5,-32,-5,-31,-13,-34);p(c[0],11,-37,5,-32,5,-31,13,-34)
   g.save();g.translate(0,-28);eyes(c,9,0,look,face,5,5);g.restore()
   g.restore()
  },
  // A stone sentry with a crystal heart.
  (c,tick,face,look)=>{
   const up=face==='ready'?-15:face==='bite'?3:0,step=tick%2
   both(s=>{p(c[0],3,-13,17,-13,20,2,3,2);p('#7f7896',5,-12,15,-12,17,0,5,0);r(6,-3,11,3,'#544e6b');r(6,-11,3,6,'#b9b2c9')})
   p(c[0],-22,-41,-13,-48,13,-48,22,-41,20,-14,12,-8,-12,-8,-20,-14)
   p('#6c6583',-20,-40,-12,-46,12,-46,20,-40,18,-15,11,-10,-11,-10,-18,-15)
   p('#9a92ad',-19,-39,-12,-46,10,-46,4,-34,-2,-13,-11,-11,-17,-15)
   p('#cfc7d6',-17,-37,-11,-44,6,-44,-4,-39,-13,-28)
   p('#4b4561',9,-40,15,-34,12,-31,15,-26,13,-26,9,-31,12,-34);r(-16,-19,6,2,'#6c6583')
   p(c[0],0,-31,9,-22,0,-12,-9,-22);p(face==='ready'?eye:c[4],0,-29,7,-22,0,-14,-7,-22);p(c[6],0,-28,0,-21,-6,-22)
   both(s=>{
    g.save();g.translate(0,up+(up?0:step*s))
    p(c[0],18,-41,27,-43,33,-35,34,-18,36,-9,31,-2,22,-3,20,-12,23,-22,18,-30)
    p('#7f7896',20,-39,26,-41,31,-34,32,-18,34,-9,30,-4,23,-5,22,-12,25,-22,20,-31)
    p('#bdb5cb',21,-38,26,-40,29,-35,25,-32);r(24,-10,7,2,'#bdb5cb');r(24,-17,8,3,c[3])
    g.restore()
   })
   p(c[0],-13,-46,-15,-58,-8,-64,8,-64,15,-58,13,-46);p('#8a829f',-11,-47,-13,-57,-7,-62,7,-62,13,-57,11,-47)
   p('#c5bdce',-11,-51,-13,-57,-7,-62,5,-62,-5,-57);r(-10,-56,20,7,c[0])
   both(s=>{p(c[3],12,-60,18,-68,17,-55);p(c[0],13,-62,19,-70,19,-55,14,-53,16,-57,17,-65);if(face==='sleep')r(3,-52,5,1,c[4]);else if(face==='hurt')p(c[5],3,-55,8,-53,3,-51);else{r(3,-55,6,5,face==='idle'?c[5]:eye);r(5+look*s,-54,2,3,white)}})
  },
  // A phantom wrapped in a piece of night sky.
  (c,tick,face,look)=>{
   const w=[0,2,3,1][tick],up=face==='ready'?-6:0
   p(c[0],0,-61,13,-55,21,-42,24,-23,29,-6+w,22,-9,17,1-w,10,-7,3,3+w,-4,-6,-12,1-w,-17,-8,-27,-2+w,-24,-23,-21,-42,-13,-55)
   p(c[1],0,-58,12,-53,19,-41,22,-23,25,-9+w,20,-12,16,-3-w,10,-11,3,-1+w,-4,-10,-11,-3-w,-17,-12,-24,-6+w,-22,-23,-19,-41,-12,-53)
   p(c[2],0,-58,-12,-53,-19,-41,-22,-23,-22,-9+w,-16,-15,-9,-23,-12,-40)
   p(c[3],-1,-58,-12,-52,-18,-40,-20,-25,-15,-38,-8,-49,1,-54)
   for(const [x,y,s] of [[-13,-19,2],[8,-17,2],[15,-27,1],[-3,-14,1],[17,-14,2],[-18,-29,1],[2,-23,1]]){r(x-s,y,s*2+1,1,(x+tick)%3?c[5]:white);r(x,y-s,1,s*2+1,(x+tick)%3?c[5]:white)}
   p(c[0],0,-53,11,-47,14,-37,9,-28,0,-25,-9,-28,-14,-37,-11,-47);p('#0d0a1c',0,-51,9,-46,12,-37,8,-30,0,-27,-8,-30,-12,-37,-9,-46)
   p(c[5],0,-59,4,-54,0,-50,-4,-54);r(-1,-57,2,4,white)
   if(face==='sleep')both(()=>r(3,-38,6,2,c[4]))
   else if(face==='hurt')both(()=>p(c[5],3,-42,9,-39,3,-36,3,-38,6,-39,3,-40))
   else both(s=>{p(face==='idle'?c[5]:eye,2,-38,10,-43,10,-37,5,-34);r(6+look*s,-40,2,3,white)})
   if(face==='bite'||face==='ready')p('#ff6d8f',-5,-33,5,-33,2,-29,-2,-29)
   both(()=>{g.save();g.translate(0,up);p(c[0],20,-34,31,-37,35,-31,33,-23,29,-27,27,-20,24,-26,19,-25);p(c[4],22,-32,30,-35,33,-31,32,-27,29,-30,27,-24,25,-28,21,-27);g.restore()})
  }
 ]
 function sprite(m,tick,face,look){
  const key=[room,m.family,tick,face,look,m.elite].join('/')
  if(cache.has(key))return cache.get(key)
  if(cache.size>240)cache.clear()
  const canvas=document.createElement('canvas');canvas.width=96;canvas.height=96
  const prev=g
  g=canvas.getContext('2d');g.translate(48,88)
  shapes[m.family](enemies.palettes[3],tick,face,look)
  if(m.elite){
   const y=[-49,-61,-47,-64,-58][m.family]
   p(ink,-13,y+3,-15,y-11,-7,y-5,0,y-15,7,y-5,15,y-11,13,y+3);p('#f0a12d',-11,y+1,-13,y-7,-6,y-3,0,y-12,6,y-3,13,y-7,11,y+1)
   p('#ffe784',-11,y+1,-12,y-6,-6,y-2,0,y-11,-2,y+1);r(-1,y-5,3,3,'#ff5871')
  }
  // Canvas filters are slow, so a sleeping bug gets its darker colors once.
  if(face==='sleep'){g.globalCompositeOperation='source-atop';g.fillStyle='#1a163055';g.fillRect(-48,-88,96,96)}
  g=prev;cache.set(key,canvas)
  return canvas
 }
 function draw(m){
  const sleeping=!m.awake,hurt=m.flash>0,ready=m.warn>0||m.mode==='wind'
  const face=hurt?'hurt':m.bite>0?'bite':ready?'ready':sleeping?'sleep':(time+m.i*.7)%3.1<.1?'blink':'idle'
  const beat=m.family===2?8:m.family===4?5:9,tick=m.family===2||m.family===4||m.moving?Math.floor(time*beat+m.i)%4:0
  const look=sleeping?0:Math.max(-2,Math.min(2,Math.round((hero.x-m.x)/14)))
  const floats=m.family===2||m.family===4,lift=floats?5+sin(time*2.6+m.i)*2:m.moving?Math.abs(sin(time*11))*1.4:0
  const recoil=hurt?sin(m.flash/.16*Math.PI)*4:0,lunge=m.bite>0&&m.family!==1?sin(m.bite/.24*Math.PI)*5:0
  const breathe=sleeping?sin(time*1.7+m.i)*.02:ready?-.09*m.warn:0,size=m.elite?.74:.5
  shadow(m.x,m.y,m.elite?20:14,m.elite?5:4);shadow(m.x,m.y,m.elite?13:9,2)
  g.save()
  g.translate(Math.round((m.x+m.pushX*recoil+m.biteX*lunge)*2)/2,Math.round((m.y-lift+m.pushY*recoil+m.biteY*lunge)*2)/2)
  g.globalAlpha=m.mode==='wind'&&m.family===4?1-.75*m.warn:m.fade
  if(m.flash>.105)g.filter='brightness(1.8) saturate(.7)'
  g.scale(size*(1-breathe),size*(1+breathe))
  g.drawImage(sprite(m,tick,face,look),-48,-88)
  g.restore()
 }
 function warning(m){
  if(!m.warn||m.mode==='wind'&&m.family===4)return
  g.save()
  if(m.family===1){
   // A charge follows the line it shows.
   const len=foeMoves[1].act*132*(m.elite?1.3:1)
   g.translate(m.x,m.y-1);g.rotate(Math.atan2(m.biteY,m.biteX))
   g.fillStyle='#ff493238';g.fillRect(6,-8,len,16);g.fillStyle='#ffdf6b88';g.fillRect(6,-8,len*m.warn,16)
   g.strokeStyle='#992139';g.strokeRect(6,-8,len,16)
  }else if(m.family===2){
   g.globalAlpha=.4+.6*m.warn;halo(m.x,m.y-20,8+m.warn*12)
  }else{
   const size=m.family===0?18:foeReach(m)
   g.translate(m.x,m.y);g.scale(1,.8);g.lineWidth=1.3
   g.fillStyle='#ff493230';g.strokeStyle='#992139';g.beginPath();g.arc(0,0,size,0,Math.PI*2);g.fill();g.stroke()
   g.fillStyle='#ffb83048';g.strokeStyle='#ffdf6b';g.beginPath();g.arc(0,0,size*m.warn,0,Math.PI*2);g.fill();g.stroke()
  }
  g.restore()
 }
 function halo(x,y,size){
  const glow=g.createRadialGradient(x,y,0,x,y,size);glow.addColorStop(0,'#fff2a8');glow.addColorStop(.4,'#ff9a4a99');glow.addColorStop(1,'#ff5a3200')
  g.fillStyle=glow;g.fillRect(x-size,y-size,size*2,size*2)
 }
 function shots(){
  for(const b of bolts){
   shadow(b.x,b.y+7,4,1);halo(b.x,b.y-3,11)
   const a=time*9;for(const [n,c] of [[5,ink],[4,'#ff7a3d'],[2,'#fff6c9']] as const)p(c,b.x+cos(a)*n,b.y-3+sin(a)*n,b.x-sin(a)*n,b.y-3+cos(a)*n,b.x-cos(a)*n,b.y-3-sin(a)*n,b.x+sin(a)*n,b.y-3-cos(a)*n)
  }
 }
 // A guarded crystal sits behind turning runes until its bug is beaten.
 function seal(x,y){
  g.save();g.translate(x,y);g.strokeStyle='#ff6a5c';g.lineWidth=1.2;g.globalAlpha=.75+.2*sin(time*4)
  g.beginPath();g.ellipse(0,0,13,15,0,0,Math.PI*2);g.stroke()
  for(let i=0;i<6;i++){const a=time*.9+i*Math.PI/3;p('#ffb08a',cos(a)*13-2,sin(a)*15,cos(a)*13,sin(a)*15-3,cos(a)*13+2,sin(a)*15,cos(a)*13,sin(a)*15+3)}
  g.restore()
 }
 return {draw,warning,shots,seal}
})()
