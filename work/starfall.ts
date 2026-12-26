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
   (bugTips(room).length?'<h3>'+bestiary[room-ISLES].name+'</h3><p>'+bugTips(room).map(clean).join('<br>')+'</p>':'')+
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
 if(signalGuard())return 'Defeat the '+bestiary[room-ISLES].name+' · It guards crystal '+(state.signals[room-ISLES]+1)+' of 3'
 if(isleReady())return room===LAST?'Finish the Astral Reach':room===FINAL?(state.graduated?'Revisit the ending':'Enter the final trial'):room===8?'Enter the aurora portal':room===FINAL-1?'Enter the Crown chamber':'Cross the bridge to '+worlds[room+1].place
 return 'Trace your code · '+(state.signals[room-ISLES]||0)+' / 3 crystals'
}
function isleReward(result,first){
 if(first){
  state.isles++
  state.signals[room-ISLES]=0
  createMonsters()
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
 const guard=signalGuard()
 if(guard){
  if(time>sealNote){sealNote=time+4;tell('The '+bestiary[room-ISLES].name+' seals this crystal. Beat it first.')}
  return
 }
 const i=state.signals[room-ISLES]++
 if(target?.what==='crystal'){target=null;route=[]}
 burst(pt.x,pt.y-10,'#99ffdc',20)
 pop(pt.x,pt.y-32,'✓ '+(i+1)+'/3')
 // A crystal waits right behind its bug, so keep the bug's lesson on screen.
 const reading=state.traces[room][i]+(i===2?'  ·  Bridge restored!':'')
 if(time<bugNoteEnd)tell(bugNote+'\n'+reading,6500)
 else tell(reading,3500)
 if(i<2||!musicOn||!musicLevel)noise([523,659,784,1046].slice(i,i+2))
 if(i===2){bridgeChord();bridgeFloor();burst(256,202,'#ffda8c',38)}
 hud();save()
}
function crossIsle(){
 if(!isleReady()){tell(isleGoal());return}
 state.crossed=Math.max(state.crossed,room-ISLES+1)
 save();noise([523,659,784,1046])
 if([8,14,20,25,FINAL,LAST].includes(room)){
  hero.x=256;hero.y=165;target=null;route=[];held.clear()
  if(room===8)islandBadge()
  else if(room===FINAL)finalTrial()
  else if(room===LAST)astralEnd()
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
// Footprints come from the stage descriptions in realms.ts. The painting itself
// waits until a stage is entered.
const islandSolids:number[][][]=[]
function prepareIsles(){realmSpecs.forEach((_,i)=>{islandSolids[i]=realms.solids(i)})}
function bridgeFloor(){
 for(let y=166;y<=231;y++)blocked.fill(0,cell(239,y),cell(274,y))
 realms.raiseBridge(room-ISLES)
}
function buildIsle(){
 realms.paint(room-ISLES)
 solid(LEFT,0,MAPW,111);solid(LEFT,481,MAPW,31)
 for(const [x,y,w,h] of islandSolids[room-ISLES]??[])solid(x,y,w,h)
 solid(LEFT,171,MAPW,54);solid(trailGuide.x-8,trailGuide.y-12,16,14)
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
function animateIsle(){
 const tone=realmTones[room-ISLES]
 realms.animate(room-ISLES)
 if(isleReady()){
  // The restored gate glows, and sparks rise from its arch.
  gleam(256,116,44,tone)
  for(let j=0;j<18;j++){
   const a=j*.35+time
   r(256+cos(a)*14,117+sin(a)*20,2,2,snow)
  }
  for(let j=0;j<3;j++)gem(238+18*j,70-8*(j%2)+sin(time*2+j)*2,4,tone)
 }else if(passed()){
  const {x,y}=nextSignal(),v=y-12+sin(time*3)*3
  shadow(x,y,10,3);gleam(x,v,24,tone);gem(x,v,9,tone)
  if(signalGuard())foeArt.seal(x,v)
  else beacon(x,y-40,'!')
 }
}
