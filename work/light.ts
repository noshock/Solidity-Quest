// Light for every stage: cast shadows, a moving river, lamps, sun and air.
// Shadows are painted once with the stage. The rest is drawn over each frame.
const atmosphere=(()=>{
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 // air: color of the light everywhere. sun: color of rays and bright spots.
 // The numbers set rays, cloud shadows, lamps, mist and glow.
 const moods:Record<string,any>={
  day:   {air:'#ffffff',sun:'#fff0b8',rays:.4,cloud:.15,lamp:.22,mist:0,glow:.1,warm:.22,pop:.46,day:.24},
  golden:{air:'#ffeedd',sun:'#ffc670',rays:.45,cloud:.1,lamp:.42,mist:0,glow:.13,warm:.22,pop:.44,day:.24},
  forest:{air:'#dcece6',day:.16,sun:'#f2ffa8',rays:.6,cloud:.16,lamp:.6,mist:.05,glow:.17,warm:.18,pop:.42},
  dusk:  {air:'#c0aee8',sun:'#ff9fb4',rays:.2,cloud:.1,lamp:.8,mist:.03,glow:.22,warm:.2,pop:.34},
  night: {air:'#96a5e2',sun:'#a8c8ff',rays:.22,cloud:0,lamp:.95,mist:.05,glow:.24,warm:.1,pop:.36},
  snow:  {air:'#b9c8f2',sun:'#a6ffe0',rays:.2,cloud:.08,lamp:.85,mist:.04,glow:.12,warm:.08,pop:.3},
  cave:  {air:'#98ace8',sun:'#9fe8ff',rays:.26,cloud:0,lamp:.85,mist:.06,glow:.24,warm:.08,pop:.36},
  fire:  {air:'#c49a9e',sun:'#ff9a4a',rays:.1,cloud:0,lamp:.8,mist:.03,glow:.2,warm:.16,pop:.34},
  indoor:{air:'#b8a0ba',sun:'#ffcf8a',rays:.24,cloud:0,lamp:.85,mist:0,glow:.18,warm:.2,pop:.32},
  sea:   {air:'#a2d2ee',sun:'#a8fff0',rays:.55,cloud:.16,lamp:.7,mist:.05,glow:.22,warm:.12,pop:.42}
 }
 const plan='day forest golden fire night day day night snow golden day dusk fire day golden forest day cave golden day indoor day dusk golden sea day day forest day cave golden night dusk'.split(' ')
 const mood=()=>moods[plan[room]]
 const NIGHT='#120d30'

 // Shadows fall to the right and away, so sunlit fronts stay bright.
 const LEAN=.82,FLAT=.36
 const BW=520,BH=400,BX=260,BY=350
 let box,shape,spare
 const fresh=(c,w,h)=>{
  const t=c.getContext('2d');t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='copy';return t
 }
 function silhouette(source,w,h,c=canvas(w,h)){
  const t=fresh(c,w,h)
  t.drawImage(source,0,0)
  // Keep solid paint only. Glows and soft shading should not cast a shadow.
  t.globalCompositeOperation='destination-in';for(let k=0;k<3;k++)t.drawImage(c,0,0)
  t.globalCompositeOperation='source-in';t.fillStyle=NIGHT;t.fillRect(0,0,w,h)
  return c
 }
 function model(t,w,h,bx,by,tall){
  // Light from the left, cool shade to the right and near the ground.
  const keep=spare&&spare.width===w?spare:spare=canvas(w,h);fresh(keep,w,h).drawImage(t.canvas,0,0)
  t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='soft-light'
  const s=t.createLinearGradient(bx-tall*.5,by-tall,bx+tall*.55,by)
  s.addColorStop(0,'#fff4c8a0');s.addColorStop(.42,'#fff4c800');s.addColorStop(.55,'#1c124400');s.addColorStop(1,'#1c1244b0')
  t.fillStyle=s;t.fillRect(0,0,w,h)
  t.globalCompositeOperation='destination-in';t.drawImage(keep,0,0);t.restore()
 }
 function throwShadow(shape,x,y,bx,by,strength){
  g.save();g.imageSmoothingEnabled=true;g.globalAlpha*=strength
  g.transform(1,0,-LEAN,FLAT,x,y);g.drawImage(shape,-bx,-by);g.restore()
 }
 function cast(x,y,paint,tall=130,strength=.5){
  x=Math.round(x);y=Math.round(y)
  box??=canvas(BW,BH)
  const t=box.getContext('2d'),prev=g
  t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,BW,BH);t.setTransform(1,0,0,1,BX-x,BY-y)
  g=t;paint();g=prev
  model(t,BW,BH,BX,BY,tall)
  throwShadow(silhouette(box,BW,BH,shape??=canvas(BW,BH)),x,y,BX,BY,strength)
  g.drawImage(box,x-BX,y-BY);reflect(box,x-BX,y-BY,y)
 }
 // Plants are stamped many times, so each keeps its own ready-made shadow.
 function plant(c,bx,by){
  model(c.getContext('2d'),c.width,c.height,bx,by,170)
  c.shape=silhouette(c,c.width,c.height)
 }
 function stamp(c,x,y,bx,by){
  if(c.shape)throwShadow(c.shape,x,y,bx,by,.36)
  g.drawImage(c,x-bx,y-by);reflect(c,x-bx,y-by,y)
 }

 // The river is kept apart from whatever stands over it, so it can move.
 let bare=null,bank=null
 // Whatever stands on the far bank is also kept for its mirror image.
 function reflect(c,x,y,foot){
  const b=band();if(!bank||!b||foot>b[0]+4||foot<b[0]-110)return
  bank.getContext('2d').drawImage(c,x+PAD*2,Math.round(y-foot+320-(b[0]-foot)*.12))
 }
 const BANDS=[[496,580],[496,580],null,null],band=()=>room<ISLES?BANDS[room]:[358,440]
 const full=()=>MAPW*2
 function river(){
  const b=band();if(!b)return
  bare=canvas(full(),b[1]-b[0]);bank=canvas(full(),320)
  bare.getContext('2d').drawImage(g.canvas,0,b[0],full(),bare.height,0,0,full(),bare.height)
 }
 let patches=null
 function soften(t,h){
  // Broad pools of sun and shade over the finished painting.
  const m=mood(),w=full()
  if(!patches){
   patches=canvas(44,32);const p=patches.getContext('2d')
   for(let y=0;y<32;y++)for(let x=0;x<44;x++){const v=sin(x*.51+y*.33)+sin(x*.23-y*.61+2)+sin(x*.9+y*.72)*.5;p.fillStyle=v>0?'rgba(255,240,190,'+v*.16+')':'rgba(26,18,74,'+-v*.17+')';p.fillRect(x,y,1,1)}
  }
  t.save();t.setTransform(1,0,0,1,0,0);t.imageSmoothingEnabled=true;t.imageSmoothingQuality='high'
  t.globalCompositeOperation='soft-light';t.drawImage(patches,0,0,w,h)
  let s=t.createRadialGradient(w*.42,h*.5,40,w*.42,h*.5,w*.55);s.addColorStop(0,m.sun);s.addColorStop(1,m.sun+'00')
  t.globalAlpha=m.warm;t.fillStyle=s;t.fillRect(0,0,w,h);t.globalAlpha=1
  t.globalCompositeOperation='multiply'
  for(const [a,b] of [[0,330],[w,w-330]]){s=t.createLinearGradient(a,0,b,0);s.addColorStop(0,'#aaa6d2');s.addColorStop(.5,'#e8e5f6');s.addColorStop(1,'#ffffff');t.fillStyle=s;t.fillRect(Math.min(a,b),0,330,h)}
  s=t.createLinearGradient(0,0,0,210);s.addColorStop(0,'#aaa4d0');s.addColorStop(1,'#ffffff');t.fillStyle=s;t.fillRect(0,0,w,210)
  t.restore()
 }
 function finish(c){
  const t=c.getContext('2d'),b=band(),w=full()
  let mask=null
  if(b&&bare){
   const h=bare.height,now=new Uint32Array(t.getImageData(0,b[0],w,h).data.buffer),was=new Uint32Array(bare.getContext('2d').getImageData(0,0,w,h).data.buffer)
   mask=new Uint8Array(w*h);for(let k=0;k<mask.length;k++)mask[k]=now[k]===was[k]?1:0
  }
  // The bare river gets the same light as the painting around it.
  let under=null
  if(mask){under=canvas(w,c.height);const u=under.getContext('2d');u.drawImage(bare,0,b[0]);soften(u,c.height)}
  soften(t,c.height)
  c.river=null
  if(mask){
   const h=bare.height,base=canvas(w,h),cover=canvas(w,h)
   base.getContext('2d').drawImage(under,0,-b[0])
   const o=cover.getContext('2d'),img=t.getImageData(0,b[0],w,h),px=new Uint32Array(img.data.buffer)
   for(let k=0;k<px.length;k++)if(mask[k])px[k]=0
   o.putImageData(img,0,0)
   const back=bank
   c.river={base,cover,back,top:b[0]}
  }
  bare=bank=null
 }
 let current=null
 const use=c=>{current=c.river}
 // Ripples move each row of water a little. The far bank is mirrored on top.
 function flow(){
  if(!current)return
  const {base,back,top}=current,h=base.height,kind=room<ISLES?'water':realmSpecs[room-ISLES].river??'water'
  const slow=kind==='lava'?.5:kind==='ice'?.12:1,mirror=kind==='lava'||kind==='cloud'?0:kind==='ice'?.46:.36
  const a=Math.max(0,(camX+PAD)*2-2),z=Math.min(full(),(camX+PAD+viewWidth)*2+2),L=PAD*2
  g.save();g.scale(.5,.5)
  for(const [from,to] of [[a,446+L],[578+L,z]]){
   if(to<=from)continue
   for(let y=0;y<h;y+=2){
    const wave=Math.round((sin(time*1.9*slow+y*.17)*3+sin(time*1.1*slow-y*.31)*2)*(kind==='ice'?0:1))
    const sx=Math.max(0,Math.min(full()-(to-from),from+wave))
    g.drawImage(base,sx,y,to-from,2,from-L,top+y,to-from,2)
    if(mirror&&y<h*.92){
     const wob=Math.round(sin(time*2.3*slow+y*.42)*(1+y*.05)*(kind==='ice'?.2:1)),s2=Math.max(0,Math.min(full()-(to-from),from+wob))
     g.globalAlpha=mirror*(1-y/h*.55)
     g.drawImage(back,s2,Math.max(0,316-y*2.1|0),to-from,2,from-L,top+y,to-from,2)
     g.globalAlpha=1
    }
   }
  }
  // A band of sunlight glitters on the far side.
  const m=mood()
  if(kind!=='cloud')for(let k=0;k<54;k++){
   const q=sin(time*2.4+k*2.1);if(q<.25)continue
   const x=((k*131+time*9)%(MAPW*2))+LEFT*2,y=top+6+(k*37)%(h-14);if(x>440&&x<584)continue
   g.globalAlpha=(q-.25)*.8;r(x,y,5+k%4*4,1,m.sun);g.globalAlpha=1
  }
  g.restore()
 }

 // Put back everything that stands over the water, except the bridge.
 function banks(){
  if(!current)return
  const {cover,top}=current,h=cover.height,L=PAD*2,a=Math.max(0,(camX+PAD)*2-2),z=Math.min(full(),(camX+PAD+viewWidth)*2+2)
  g.save();g.scale(.5,.5)
  for(const [from,to] of [[a,446+L],[578+L,z]])if(to>from)g.drawImage(cover,from,0,to-from,h,from-L,top,to-from,h)
  g.restore()
 }

 // Characters cast the same shadow as the scenery, in their current pose.
 const live=canvas(280,280)
 const flat=canvas(280,280)
 function walker(x,y,paint){
  const X=Math.round(x*2),Y=Math.round(y*2),t=live.getContext('2d'),prev=g
  t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,280,280);t.setTransform(2,0,0,2,140-X,220-Y);t.imageSmoothingEnabled=false
  g=t;paint();g=prev
  const f=flat.getContext('2d')
  f.globalCompositeOperation='copy';f.drawImage(live,0,0)
  f.globalCompositeOperation='destination-in';f.drawImage(flat,0,0);f.drawImage(flat,0,0)
  f.globalCompositeOperation='source-in';f.fillStyle=NIGHT;f.fillRect(0,0,280,280)
  g.save();g.translate(X/2,Y/2);g.scale(.5,.5)
  g.save();g.globalAlpha=.4;g.imageSmoothingEnabled=true;g.transform(1,0,-LEAN,FLAT,0,0);g.drawImage(flat,-140,-220);g.restore()
  g.drawImage(live,-140,-220);g.restore()
 }

 const glows=new Map<string,HTMLCanvasElement>()
 function glow(c){
  let s=glows.get(c)
  if(!s){
   s=canvas(64,64);const t=s.getContext('2d'),q=t.createRadialGradient(32,32,0,32,32,32)
   q.addColorStop(0,c);q.addColorStop(.35,c+'9a');q.addColorStop(.7,c+'30');q.addColorStop(1,c+'00')
   t.fillStyle=q;t.fillRect(0,0,64,64);glows.set(c,s)
  }
  return s
 }
 // Every light source in a stage: x, y, reach, color, flicker.
 const known=new Map<number,any[]>()
 function lamps(){
  let list=known.get(room)
  if(list)return list
  const fire='#ffa050',window='#ffc070'
  if(room>=ISLES){
   const i=room-ISLES,tone=realmTones[i],shape={lantern:[0,-36,58,tone],campfire:[0,-10,84,fire,1],brazier:[0,-24,62,fire,1],forge:[-17,-14,74,fire,1],desk:[19,-33,34,window,1],
    house:[0,-20,56,window],mill:[0,-20,56,window],tower:[0,-22,40,window],dome:[0,-12,44,window],igloo:[0,-8,34,window],tent:[0,-8,30,window],stall:[0,-14,30,window],crystal:[0,-14,36,tone],spire:[0,-14,36,tone],shroom:[0,-14,40,tone],obelisk:[0,-16,36,tone],comet:[0,-8,44,fire,1],mirror:[0,-22,34,tone],relic:[0,-16,24,tone],coins:[0,-5,22,'#ffd860'],press:[0,-10,32,fire,1]}
   list=realms.items(i).filter(o=>shape[o.name]).map(o=>{const [dx,dy,n,c,f]=shape[o.name];return [o.x+dx,o.y+dy,n,c,f]})
   list.push([256,112,72,tone],[228,158,34,fire,1],[283,158,34,fire,1],[228,220,34,fire,1],[283,220,34,fire,1])
   if(realmSpecs[i].river==='lava')for(let x=LEFT+20;x<RIGHT;x+=46)list.push([x,199,62,'#ff6a2c',1])
   if(i===4)list.push([90,60,150,'#4affb0'],[420,50,170,'#6a9aff'])
  }else if(room<2){
   list=[[221,64,46,fire,1],[291,64,46,fire,1]];for(const x of [228,283])for(const y of [221,286])list.push([x,y,34,fire,1])
   if(room===0)for(const [x,y] of trailHomes)list.push([x,y-22,58,window])
   else{list.push([176,314,84,'#6cfaf0']);for(const [k,x,y] of roadside[1])if(k==='spire')list.push([x,y-20,44,'#49fcde'])}
  }else if(room===2){
   list=[[208,64,84,fire,1],[303,64,84,fire,1],[256,84,70,window]];for(const x of [-160,-52,32,195,273,751,829,992,1076,1184])list.push([x/2,40,34,window])
  }else{
   list=[[171,150,80,'#ff9a4a',1]];for(const x of [47,465])for(const y of [92,152,218])list.push([x,y,86,'#ff8a40',1])
  }
  known.set(room,list);return list
 }

 // Soft drifting shapes used for both cloud shadows and mist.
 let puffs
 function drifting(){
  if(puffs)return puffs
  const make=c=>{
   const s=canvas(256,256),t=s.getContext('2d')
   for(let k=0;k<26;k++){
    const x=(k*97)%256,y=(k*61+k*k*7)%256,n=26+k*13%38
    for(const a of [-256,0,256])for(const b of [-256,0,256]){const q=t.createRadialGradient(x+a,y+b,0,x+a,y+b,n);q.addColorStop(0,c+'78');q.addColorStop(1,c+'00');t.fillStyle=q;t.fillRect(x+a-n,y+b-n,n*2,n*2)}
   }
   return s
  }
  return puffs={shade:make('#1c1450'),mist:make('#dfeaff')}
 }
 function drift(tex,size,speed,alpha){
  if(alpha<=0)return
  g.globalAlpha=alpha
  const ox=((camX-time*speed)%size+size)%size,oy=((camY-time*speed*.35)%size+size)%size
  for(let x=-ox;x<viewWidth;x+=size)for(let y=-oy;y<viewHeight;y+=size)g.drawImage(tex,x,y,size,size)
  g.globalAlpha=1
 }
 let beams
 function rays(m,op='overlay',strength=1){
  if(!beams){
   beams=canvas(400,256);const t=beams.getContext('2d')
   for(const [x,w,a] of [[40,34,.5],[104,16,.34],[150,54,.42],[236,22,.5],[290,40,.3],[352,18,.4]])for(let k=0;k<w;k++){
    const e=sin(k/w*Math.PI),q=t.createLinearGradient(0,0,0,256);q.addColorStop(0,'rgba(255,255,255,'+a*e+')');q.addColorStop(.55,'rgba(255,255,255,'+a*e*.45+')');q.addColorStop(1,'rgba(255,255,255,0)')
    t.fillStyle=q;t.fillRect(x+k,0,1,256)
   }
  }
  const s=tinted(beams,m.sun)
  g.globalCompositeOperation=op
  for(const k of [0,1]){
   g.save();g.globalAlpha=strength*m.rays*(.62+.38*sin(time*.32+k*2.4))
   g.transform(1,0,.62,1,-viewHeight*.5-camX*.12+k*70+sin(time*.1+k)*14,0)
   g.drawImage(s,0,0,viewWidth*1.5,viewHeight*(k?.8:1.05));g.restore()
  }
  g.globalCompositeOperation='source-over'
 }
 const tints=new Map<string,HTMLCanvasElement>()
 function tinted(tex,c){
  let s=tints.get(c)
  if(!s){s=canvas(tex.width,tex.height);const t=s.getContext('2d');t.drawImage(tex,0,0);t.globalCompositeOperation='source-in';t.fillStyle=c;t.fillRect(0,0,s.width,s.height);tints.set(c,s)}
  return s
 }
 const lit=canvas(8,8),small=canvas(8,8),tiny=canvas(8,8)
 let frameShade=null
 function shadeFrame(w,h){
  if(!frameShade||frameShade.w!==w||frameShade.h!==h){
   const c=canvas(128,128),v=c.getContext('2d'),s=v.createRadialGradient(64,62,34,64,64,92);s.addColorStop(0,'#0c082800');s.addColorStop(1,'#0c082844');v.fillStyle=s;v.fillRect(0,0,128,128);frameShade={c,w,h}
  }
  g.drawImage(frameShade.c,0,0,w,h)
 }

 // Slow computers get simpler light. It is mixed on the small light map and
 // laid over the picture once, where the full version needs ten layers.
 const SLOW=25,LOOK=3000
 let simple=false,done=false,tries=0,before=0,seen=-1,rest=0,looked=0,times:number[]=[]
 // Called with the length of every played frame, in milliseconds.
 function pace(ms){
  if(done)return
  if(room!==seen){seen=room;rest=1000;looked=0;times=[]}
  if(rest>0){rest-=ms;return}
  times.push(ms);looked+=ms
  if(looked<LOOK||times.length<20)return
  const middle=times.sort((a,b)=>a-b)[times.length>>1]
  looked=0;times=[]
  if(!simple){
   if(middle>SLOW){simple=true;before=middle;rest=300}
  }else{
   // Some devices cap the frame rate. If simpler light did not help, undo it.
   if(middle>before*.88){simple=false;rest=1000;done=++tries>1}
   else done=true
  }
 }
 function simpleAir(m,t,near,beat){
  const w=viewWidth,h=viewHeight,{shade,mist}=drifting(),prev=g
  // Half brightness means no change, so the map can darken and brighten.
  t.globalCompositeOperation='multiply';t.globalAlpha=1;t.fillStyle='#808080';t.fillRect(0,0,w,h)
  g=t;t.globalCompositeOperation='source-over';drift(shade,520,9,m.cloud*1.5)
  t.globalCompositeOperation='lighter'
  for(const [x,y,n,c,f] of near){const k=n*.62*beat(x,f);t.globalAlpha=.12*m.lamp;t.drawImage(glow(c),x-camX-k,y-camY-k,k*2,k*2)}
  t.globalAlpha=1;drift(mist,430,-6,m.mist*.8)
  if(m.day){
   const s=t.createLinearGradient(0,0,w*.75,h);s.addColorStop(0,m.sun);s.addColorStop(1,m.sun+'00')
   t.globalAlpha=m.day*.2;t.fillStyle=s;t.fillRect(0,0,w,h);t.globalAlpha=1
  }
  rays(m,'lighter',.2);shadeFrame(w,h);g=prev
  g.globalCompositeOperation='hard-light';g.drawImage(lit,0,0,w,h)
 }
 function air(){
  const m=mood(),w=viewWidth,h=viewHeight,{shade,mist}=drifting()
  const list=lamps(),near=list.filter(([x,y,n])=>x+n>camX&&x-n<camX+w&&y+n>camY&&y-n<camY+h)
  g.save();g.setTransform(2,0,0,2,0,0);g.imageSmoothingEnabled=true
  if(!simple)drift(shade,520,9,m.cloud*1.5)
  // The light map: the color of the air, plus a pool of light at every lamp.
  const lw=Math.ceil(w/3),lh=Math.ceil(h/3)
  if(lit.width!==lw||lit.height!==lh){lit.width=lw;lit.height=lh}
  const t=lit.getContext('2d')
  t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.globalAlpha=1;t.fillStyle=m.air;t.fillRect(0,0,lw,lh)
  t.setTransform(lw/w,0,0,lh/h,0,0);t.globalCompositeOperation='lighter'
  const pool=(x,y,n,c,a)=>{t.globalAlpha=a;t.drawImage(glow(c),x-camX-n,y-camY-n*.8,n*2,n*1.6)}
  const beat=(x,f)=>f?1+.07*sin(time*9+x)+.05*sin(time*14.3+x*2):1
  for(const [x,y,n,c,f] of near)pool(x,y+8,n*1.5*beat(x,f),c,m.lamp*.8)
  pool(hero.x,hero.y-14,74,'#fff0d8',.34);pool(CAST[room].x,CAST[room].y-14,60,'#fff0d8',.26)
  if(simple){simpleAir(m,t,near,beat);g.restore();return}
  g.globalCompositeOperation='multiply';g.drawImage(lit,0,0,w,h)
  // The lamps themselves shine.
  g.globalCompositeOperation='lighter'
  for(const [x,y,n,c,f] of near){const k=n*.62*beat(x,f);g.globalAlpha=.2*m.lamp;g.drawImage(glow(c),x-camX-k,y-camY-k,k*2,k*2)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
  if(m.mist){g.globalCompositeOperation='screen';drift(mist,430,-6,m.mist*1.6);g.globalCompositeOperation='source-over'}
  if(m.day){
   // Sunshine pours in from the upper left.
   const s=g.createLinearGradient(0,0,w*.75,h);s.addColorStop(0,m.sun);s.addColorStop(1,m.sun+'00')
   g.globalCompositeOperation='soft-light';g.globalAlpha=m.day;g.fillStyle=s;g.fillRect(0,0,w,h);g.globalAlpha=1;g.globalCompositeOperation='source-over'
  }
  rays(m)
  // Deeper darks and richer color.
  g.globalCompositeOperation='soft-light';g.globalAlpha=m.pop;g.imageSmoothingEnabled=false;g.drawImage(world,0,0,w,h);g.imageSmoothingEnabled=true
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
  // Bright colors bleed softly into what is next to them.
  const bw=Math.ceil(w/3),bh=Math.ceil(h/3)
  if(small.width!==bw||small.height!==bh){small.width=bw;small.height=bh;tiny.width=Math.ceil(bw/3);tiny.height=Math.ceil(bh/3)}
  const b=small.getContext('2d');b.globalCompositeOperation='copy';b.imageSmoothingEnabled=true;b.drawImage(world,0,0,bw,bh)
  b.globalCompositeOperation='multiply';b.drawImage(small,0,0);b.drawImage(small,0,0)
  const q=tiny.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(small,0,0,tiny.width,tiny.height)
  g.globalCompositeOperation='screen';g.globalAlpha=m.glow;g.drawImage(small,0,0,w,h);g.globalAlpha=m.glow*1.5;g.drawImage(tiny,0,0,w,h)
  g.globalAlpha=1;g.globalCompositeOperation='source-over'
  shadeFrame(w,h)
  g.restore()
 }
 return {cast,plant,stamp,river,finish,use,flow,banks,walker,air,pace}
})()
