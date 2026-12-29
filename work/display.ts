// Keep a clickable waypoint on screen when the next objective is beyond the camera.
function trailMarker(){
 if(!northTrail(room)||conversation.open)return null
 const goal=nextTarget()
 if(!goal)return null
 const x=goal.x-camX,y=goal.y-camY
 if(x>12&&x<viewWidth-12&&y>19&&y<viewHeight-4)return null
 return {goal,x:camX+Math.max(16,Math.min(viewWidth-16,x)),y:camY+Math.max(18,Math.min(viewHeight-18,y))}
}
function drawTrailMarker(){
 const pin=trailMarker()
 if(!pin)return
 const angle=Math.atan2(pin.goal.y-pin.y,pin.goal.x-pin.x)
 g.save();g.translate(pin.x,pin.y)
 oval(0,0,10,10,ink);oval(0,0,8,8,gold)
 g.rotate(angle)
 polygon(ink,-5,-5,6,0,-5,6,-2,0)
 g.restore()
}
function frame(now){
 const gap=now-last,dt=Math.min(.04,gap/1000);last=now
 requestAnimationFrame(frame)
 // A paused world still repaints once after a resize clears the canvas.
 const paused=modal.open||editorDialog.open
 if(document.hidden||(paused&&!fieldNeedsPaint))return
 fieldNeedsPaint=false
 if(conversation.open){time+=dt;animateDialogue()}
 else if(!paused)step(dt)
 if(!paused)atmosphere.pace(gap)
 followHero()
 g.save();g.translate(-camX+(shake>0?ri(3)-1:0),-camY+(shake>0?ri(3)-1:0))
 g.drawImage(terrain,LEFT,0,MAPW,levelHeight)
 atmosphere.flow()
 if(room>=ISLES)animateIsle()
 else scenery.animate(gate)
 atmosphere.banks()
 if(route.length){
 for(let i=2;i<route.length;i+=3)r(route[i].x,route[i].y,2,2,'#fffad2c9')
 const end=route.at(-1)
 g.strokeStyle=snow;g.beginPath();g.ellipse(end.x,end.y,7,4,0,0,7);g.stroke()
 }
 for(const item of loot)drop(item.x,item.y,item.kind)
 mobs.forEach(m=>m.boss?drawZones(m):m.guard?foeArt.warning(m):enemies.warning(m))
 const entities=[{y:hero.y,x:hero.x,paint:combat.knight},...mobs.map(m=>({y:m.y,x:m.x,paint:()=>m.boss?keep.drake(m):m.guard?foeArt.draw(m):enemies.draw(m)}))]
 const actor=CAST[room]
 if(room===0&&studied(0)){
  g.save();g.translate(actor.x+20,actor.y-23+Math.round(2*sin(time*3)))
  lantern(g,true);g.restore()
 }
 if(room===0&&studied(1))entities.push({y:actor.y+10,paint:()=>{
  g.save();g.translate(actor.x+17,actor.y+10)
  shadow(0,0,10,2);fox(g,time);g.restore()
 }})
 entities.push({y:actor.y,x:room===3?undefined:actor.x,paint:()=>room===3?keep.forge():castArt.draw(worlds[room].mentor??room,actor.x,actor.y)})
 if(room===3&&!passed())entities.push({y:162,x:295,paint:()=>keep.drake({x:295,y:162,hp:360,max:360})})
 entities.sort((a,b)=>a.y-b.y).forEach(e=>e.x===undefined?e.paint():atmosphere.walker(e.x,e.y,e.paint))
 combat.weapon()
 combat.effects()
 atmosphere.air()
 foeArt.shots()
 mobs.forEach(m=>{if(!m.boss&&!m.elite)enemies.bar(m)})
 updateTalkPrompt()
 if(!conversation.open&&!inTalkRange()){
  if(!passed())beacon(actor.x,actor.y-54)
  else if(room!==3&&room<ISLES)speechBubble(actor.x,actor.y-51)
 }
 if(room!==3&&passed()&&isleReady()&&!mobs.length&&(room!==1||state.keys===2))beacon(exitSpot().x,exitSpot().y-28,'>')
 for(let i=0;i<43;i++){
 const u=LEFT+(i*37+sin(i+time)*5+MAPW)%MAPW,v=(i*97-time*(4+i%3)+1e6)%levelHeight
 if(sin(time*1.5+i)>.12)r(u,v,i%2+1,1,'#fff2a6aa')
 }
 for(const p of particles){
 if(p.txt){
 g.font='bold 10px monospace';g.textAlign='center';g.lineWidth=3;g.strokeStyle=ink;g.strokeText(p.txt,p.x,p.y);g.fillStyle=p.c;g.fillText(p.txt,p.x,p.y)
 }else r(p.x,p.y,2,2,p.c)
 }
 drawTrailMarker()
 g.restore()
}
function point(e){
 const rect=world.getBoundingClientRect()
 const pos={x:(e.clientX-rect.left)/rect.width*viewWidth+camX,y:(e.clientY-rect.top)/rect.height*viewHeight+camY}
 const marker=trailMarker()
 if(marker&&dist(marker,pos)<15)return marker.goal
 const actor=CAST[room]
 if(room>=ISLES){
  if(!passed()&&Math.abs(pos.x-actor.x)<21&&pos.y>=actor.y-60&&pos.y<=actor.y+8)return npcTarget()
  const foe=mobs.find(m=>Math.hypot(pos.x-m.x,pos.y-m.y+12)<(m.elite?28:21))
  if(foe)return foe
  if(passed()&&dist(pos,exitSpot())<34)return nextTarget()
  if(passed()&&!isleReady()&&dist(pos,{x:nextSignal().x,y:nextSignal().y-10})<22)return nextTarget()
  return pos
 }
 if(room===3){
  if(!passed()&&((Math.abs(pos.x-actor.x)<24&&pos.y>=actor.y-65&&pos.y<=actor.y+10)||dist(pos,{x:295,y:137})<47))return npcTarget()
  return mobs.find(m=>m.boss?Math.hypot(pos.x-m.x,pos.y-m.y+24)<32:Math.hypot(pos.x-m.x,pos.y-m.y+10)<21)||pos
 }
 if(Math.abs(pos.x-actor.x)<19&&pos.y>=actor.y-64&&pos.y<=actor.y+7)return npcTarget()
 const np=gateSpot()
 if(Math.abs(pos.x-np.x)<24&&pos.y>=np.y-65&&pos.y<np.y+10){
  if(room===2&&passed())return {...exitSpot(),what:'exit'}
  return npcTarget()
 }
 const mob=mobs.find(m=>Math.hypot(pos.x-m.x,pos.y-m.y+9)<21)
 if(mob)return mob
 const obj=loot.find(o=>Math.hypot(pos.x-o.x,pos.y-o.y+9)<12)
 if(obj)return obj
 if(room<2&&dist(pos,exitSpot())<38)return {...exitSpot(),what:'exit'}
 return pos
}
world.onpointermove=e=>{
 const pt=point(e)
 world.style.cursor=(pt.what||pt.hp||pt.kind)?'pointer':'crosshair'
}
world.onclick=e=>{
 const obj=point(e)
 if(obj.what==='npc'&&inTalkRange())speak()
 else goTo(obj)
}
$('strike').onclick=()=>{world.focus();strike()}
$('act').onclick=interact
window.addEventListener('keydown',e=>{
 if(conversation.open){
  if(e.code==='KeyE'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(!e.repeat)$('accept').click()}
  return
 }
 if(modal.open||editorDialog.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(practiceSave&&e.code==='Escape'){leavePractice();return}
 if(room===3&&e.key==='Shift'&&!e.repeat){dash();return}
 if(['KeyW','KeyS','KeyA','KeyD','ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Space','KeyE'].includes(e.code)){
 if(e.code==='Space'&&document.activeElement?.tagName==='BUTTON')return
 e.preventDefault()
 if(e.code==='KeyE'){if(!e.repeat)interact();return}
 if(e.code==='Space'&&!e.repeat)strike()
 held.add(e.code)
 }
})
window.addEventListener('keyup',e=>held.delete(e.code))
window.addEventListener('blur',()=>held.clear())
document.addEventListener('visibilitychange',()=>held.clear())
modal.addEventListener('close',()=>held.clear())
prepareIsles()
enterWorld(state.id);soundIcon();castArt.portrait($('heroFace'),3);requestAnimationFrame(frame)
requestAnimationFrame(introduce)
