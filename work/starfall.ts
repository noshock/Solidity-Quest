// Starfall is a second route. Its first island can be visited from any save.
function openMap(){if(!busy)catalog(false)}
const isleReady=()=>room<ISLES||state.signals[room-ISLES]===3
$('logbook').onclick=()=>{
 const q=worlds[room],seen=state.signals[room-ISLES]||0
 const readings=state.traces[room]?.slice(0,seen)||[]
 display(q.file+' · Code log',
   '<p>'+q.guide+'</p>'+
   (state.gas[room]?'<small>Test run · '+state.gas[room]+' execution gas across the full scenario</small>':'')+
   (readings.length?'<pre class="readings">'+clean(readings.join('\n'))+'</pre>':'')+
   `<pre>${highlight(state.drafts[room])}</pre>`+
   (exerciseCount(room)?'<button class="secondary" id="savedExercises">'+exerciseCount(room)+'/3 exercises · '+(exerciseCount(room)<3?'Continue':'Review code')+'</button>':'')+
   '<button id="reviewLesson" class="secondary">'+icon('book-open')+' Review lesson</button>'+
   '<button id="resumePath" class="primary">'+(passed()?'Back to the path':'Continue quest')+'</button>')
 if(exerciseCount(room))$('savedExercises').onclick=()=>{modal.close();lesson()}
 $('reviewLesson').onclick=()=>study(room+1,()=>modal.close(),true)
 $('resumePath').onclick=()=>modal.close()
}
function isleGoal(){
 if(!passed()&&exerciseCount(room))return worlds[room].topic+' · Exercise '+(exerciseCount(room)+1)+' of 3'
 if(!passed())return 'Learn with '+CAST[room].name+' · '+worlds[room].topic
 if(isleReady())return room===FINAL?'Enter the final trial':room===8?'Enter the aurora portal':room===FINAL-1?'Enter the Crown chamber':'Cross the bridge to '+worlds[room+1].place
 return 'Trace your code · '+(state.signals[room-ISLES]||0)+' / 3 crystals'
}
function isleReward(result,first){
 if(first){
  state.isles++
  state.signals[room-ISLES]=0
 }
 state.traces[room]=result.trace
 if(result.gas)state.gas[room]=result.gas
 stats();save();backToWorld();hud()
 burst(hero.x,hero.y-15,'#96ffeb',25)
 tell((first?'+100 XP · ':'')+'Tests passed! Follow the crystals to see your results.',3700)
}
function nextSignal(){
 const step=state.signals[room-ISLES]||0
 if(step===3)return {...exitSpot(),what:'exit'}
 return {x:256+[0,9,-9,6,-6][(room-ISLES)%5]*[1,-1,0][step],y:[337,291,247][step],what:'crystal'}
}
function collectSignal(){
 if(isleReady())return
 const pt=nextSignal()
 if(dist(hero,pt)>14)return
 const i=state.signals[room-ISLES]++
 if(target?.what==='crystal'){target=null;route=[]}
 burst(pt.x,pt.y-10,'#99ffdc',20)
 pop(pt.x,pt.y-32,'✓ '+(i+1)+'/3')
 tell(state.traces[room][i]+(i===2?'  ·  Bridge restored!':''),3500)
 if(i<2||!musicOn||!musicLevel)noise([523,659,784,1046].slice(i,i+2))
 if(i===2){bridgeChord();bridgeFloor();burst(256,202,'#ffda8c',38)}
 hud();save()
}
function crossIsle(){
 if(!isleReady()){tell(isleGoal());return}
 state.crossed=Math.max(state.crossed,room-ISLES+1)
 save();noise([523,659,784,1046])
 if([8,14,20,25,26].includes(room)){
  hero.x=256;hero.y=165;target=null;route=[];held.clear()
  if(room===8)islandBadge()
  else if(room===FINAL)finalTrial()
  else chapterEnd()
 }else enterWorld(room+1,true)
}
function islandBadge(){
 display('Starfall Isles restored','<div class="badge">'+icon('award')+'<h2>Aurora Keeper</h2><p>'+clean(state.hero)+' · '+earned()*100+' XP</p></div>'+
  '<p>Five bridges shine again. You stored energy, protected fuel, tracked balances, recorded stars and summed an array.</p>'+
  '<button class="primary" id="homeward">Enter the Guild</button><button class="secondary" id="reviewStars">Practice a contract</button>')
 $('homeward').onclick=()=>navigate(GUILD)
 $('reviewStars').onclick=learnMenu
}
// Render at map resolution, then scale with nearest-neighbor sampling.
const islandArt:HTMLCanvasElement[]=[]
const islandSolids:number[][][]=[]
function prepareIsles(){
 const prev=g,prevSeed=seed
 skies.forEach((pal,i)=>{
  const scene=document.createElement('canvas')
  scene.width=W;scene.height=trailHeight
  g=scene.getContext('2d');seed=9785+421*i
  islandSolids[i]=[]
  drawRealm(i,pal)
  islandArt.push(scene)
  const banner=document.createElement('canvas')
  banner.width=W;banner.height=H
  banner.getContext('2d').drawImage(scene,0,-202)
  SCENES.push(banner.toDataURL())
 })
 g=prev;seed=prevSeed
}
function bridgeFloor(){
 for(let y=166;y<=231;y++)blocked.fill(0,y*W+239,y*W+274)
}
function buildIsle(){
 const ctx=terrain.getContext('2d')
 ctx.imageSmoothingEnabled=false
 ctx.drawImage(islandArt[room-ISLES],0,0,W*2,levelHeight*2)
 solid(0,0,W,111);solid(0,481,W,31)
 solid(0,0,131,171);solid(381,0,131,171)
 for(const [x,y,w,h] of islandSolids[room-ISLES]??[])solid(x,y,w,h)
 solid(0,171,W,54);solid(trailGuide.x-8,trailGuide.y-12,16,14)
 for(const x of [232,280]){
  solid(x-6,137,13,8)
  for(const y of [166,231])solid(x-3,y-6,7,9)
 }
 if(isleReady())bridgeFloor()
}
function gleam(x,y,size,tint){
 const glow=g.createRadialGradient(x,y,0,x,y,size)
 glow.addColorStop(0,tint+'a0');glow.addColorStop(1,tint+'00')
 r(x-size,y-size,size*2,size*2,glow)
}
function gem(x,y,h,tone){
 const w=Math.round(h*.49)
 polygon(ink,x-w-2,y-1,x,y-h-3,x+w+2,y-1,x,y+h+2)
 polygon(tone,x-w,y,x,y-h,x+w,y,x,y+h)
 polygon('#32216199',x-w,y,x+w,y,x,y+h)
 polygon('#ffffff9c',x-w,y,x,y-h,x+1,y-2)
 r(x-1,y-h+2,2,h-3,'#fffddc')
}
function islePine(x,y,h,tone){
 r(x-3,y-h,6,h,'#211d40');r(x-1,y-h,2,h,'#784256')
 for(let a=0;a<4;a++){
  const w=Math.round((.32-.045*a)*h),b=y-5-Math.floor(a*h*.19),top=b-Math.ceil(h*.49)
  polygon('#191b3e',x-w-1,b,x,top-2,x+w+1,b,x+1,b+4)
  polygon(tone,x-w,b-3,x,top,x+w,b-3,x,b)
  polygon('#14163e70',x,top+1,x+w,b-3,x,b)
  for(let j=0;j<w-2;j+=3)r(x-j,b-5-Math.floor((w-j)*.95),3,2,'#99ecd43d')
 }
}
function animateIsle(){
 const tone=skies[room-ISLES][5]
 animateRealm(room-ISLES,tone)
 if(isleReady()){
  for(let y=165;y<231;y+=5){
   r(233,y,47,5,ink);r(234,y,45,4,'#a56455');r(234,y,45,1,'#f2b36d')
   for(const x of [236,274])r(x,y+1,2,2,gold)
  }
  for(const x of [232,280]){r(x-1,154,3,66,ink);r(x,154,1,66,tone)}
  gleam(256,123,44,tone)
  for(let j=0;j<18;j++){
   const a=j*.35+time
   r(256+cos(a)*15,123+sin(a)*21,2,2,snow)
  }
 }else if(passed()){
  const {x,y}=nextSignal(),v=y-12+sin(time*3)*3
  shadow(x,y,10,3);gleam(x,v,24,tone);gem(x,v,9,tone)
  beacon(x,y-40,'!')
 }
}
