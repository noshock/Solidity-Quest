// Enemy sprites use two art pixels per map unit. Their poses don't move the collision centers.
const enemies=(()=>{
 const palettes=[
  ['#241734','#4b216d','#7026a1','#9b42d1','#c56df6','#ef9fff','#ffe4ff'],
  ['#142239','#113653','#07566b','#068d8e','#17c3ad','#6cf1c0','#ceffea'],
  ['#331636','#711944','#a82742','#de4432','#fd8134','#ffb944','#fff6a3']
 ]
 const white='#fffbed',p=polygon
 const cache=new Map<string,HTMLCanvasElement>()
 function crown(kind,c,tick){
  if(kind===0){
   for(const s of [-1,1]){
    g.save();g.scale(s,1)
    p(c[0],7,-31,20,-45,22,-30,16,-24)
    p(c[2],10,-31,19,-40,20,-30,16,-27)
    p(c[5],10,-31,19,-40,17,-32)
    r(16,-36,2,3,white)
    g.restore()
   }
   p(c[0],0,-51,10,-40,1,-27,-10,-40)
   p(c[3],0,-48,8,-40,0,-30,-8,-40)
   p(c[5],0,-48,0,-30,-8,-40)
   p(c[6],0,-48,8,-40,-8,-40)
   p(white,0,-48,-1,-40,-8,-40)
  }else if(kind===1){
   p(c[0],-2,-30,-15,-34,-24,-47,-10,-46,-3,-42,4,-53,17,-55,14,-43,24,-43,14,-33,4,-30)
   p('#44ac47',0,-31,-14,-36,-20,-45,-10,-44,-2,-38,5,-51,14,-53,10,-40,19,-41,12,-35)
   p('#bff34c',-3,-35,-19,-44,-11,-44,-5,-40)
   p('#d0fc68',0,-39,5,-51,14,-53,7,-48)
   p('#167652',0,-34,9,-48,6,-38,14,-39)
   for(const [x,y] of [[-5,0],[-2,-5],[4,-4],[5,2],[-1,5]]){
    oval(x-2,y-36,4,4,'#bf345a');oval(x-2,y-37,4,3,'#ff7d84');r(x-4,y-39,4,1,'#ffd2ad')
   }
   oval(-2,-37,4,4,'#e48126');oval(-3,-38,3,3,'#ffef69')
  }else{
   const a=[-2,1,3,0][tick]
   p(c[0],-17,-26,-20,-36,-13,-47,-11,-38,-5,-42,2+a,-56,10,-48,12,-39,20,-45,18,-33,13,-26)
   p('#e9382d',-15,-29,-17,-36,-14,-41,-11,-34,-3,-41,3+a,-51,8,-46,10,-35,17,-40,14,-30)
   p('#ff9d25',-10,-30,-3,-37,4+a,-46,5,-36,11,-38,8,-29)
   p('#fffc9d',-5,-31,2,-40,2,-34,6,-31)
  }
 }
 function spriteFor(kind,tick,face,look){
  const key=[kind,tick,face,look].join('/')
  if(cache.has(key))return cache.get(key)
  const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64
  const prev=g
  g=canvas.getContext('2d');g.translate(32,60)
  const c=palettes[kind]
  crown(kind,c,tick)
  p(c[0],-28,-6,-27,-13,-23,-17,-21,-25,-15,-32,-7,-35,7,-35,15,-32,21,-25,23,-17,27,-13,28,-6,24,-2,16,-1,11,1,-14,1,-18,-1,-24,-2)
  p(c[1],-26,-7,-25,-12,-21,-16,-19,-24,-14,-30,-6,-33,6,-33,14,-30,19,-24,21,-16,25,-12,26,-7,22,-4,12,-3,8,-1,-11,-1,-16,-3,-23,-4)
  p(c[2],-24,-8,-19,-17,-18,-24,-11,-30,4,-32,14,-28,18,-24,19,-15,24,-9,21,-6,10,-4,-15,-5)
  p(c[3],-22,-10,-17,-23,-10,-30,3,-32,13,-28,17,-22,17,-15,20,-11,9,-8,0,-10,-11,-7)
  p(c[4],-18,-14,-17,-23,-11,-29,-5,-32,5,-32,12,-28,16,-21,6,-17,-6,-19)
  p(c[5],-16,-21,-13,-26,-6,-31,4,-31,10,-27,-5,-26)
  r(-12,-27,7,3,c[6]);r(-9,-29,7,3,white);r(-14,-24,4,2,white)
  r(10,-26,3,2,c[6]);r(13,-24,2,2,c[5]);r(-24,-11,2,4,c[5])
  for(const s of [-1,1]){
   g.save();g.scale(s,1)
   p(c[4],11,-4,18,-6,24,-10,23,-6,20,-5)
   r(17,-8,3,2,c[5]);r(16,-16,3,3,c[4]);r(17,-16,2,1,c[6])
   if(kind===2){
    p(c[0],14,-12,17,-22,26,-28,25,-17,21,-12)
    p('#714056',17,-14,19,-21,24,-24,22,-16)
    p('#ca6971',17,-14,19,-21,24,-24)
   }
   g.restore()
  }
  g.translate(look,0)
  for(const s of [-1,1]){
   g.save();g.scale(s,1)
   if(face==='hurt')p(c[0],12,-22,14,-19,8,-16,14,-14,12,-11,3,-16)
   else if(face==='blink')r(5,-17,9,3,c[0])
   else{
    p(c[0],3,-18,13,-22,14,-16,11,-12,5,-13)
    p(face==='bite'||face==='ready'?'#ffdc51':white,5,-17,12,-20,11,-15,7,-14)
    r(6,-17,3,4,c[0]);r(7,-17,1,1,white)
    p(c[0],2,-18,3,-15,15,-21,16,-24)
   }
   r(12,-11,4,2,kind===2?'#ffc242':'#ff8ca2')
   g.restore()
  }
  if(face==='bite'||face==='ready'){
   const b=face==='bite'?-2:-5
   p(c[0],-10,-12,-4,-11,0,-13,5,-11,10,-12,7,b-1,2,b,-3,b,-7,b-1)
   r(-4,b-3,8,3,'#ec436b');r(-2,b-3,4,1,'#ffa18f')
   for(const s of [-1,1])p(white,3*s,-11,8*s,-11,5*s,-6)
  }else if(face==='hurt')oval(0,-9,3,3,c[0])
  else{
   p(c[0],-8,-12,-4,-10,0,-12,4,-10,8,-12,6,-8,3,-8,0,-9,-4,-7,-7,-8)
   p(white,-6,-9,-3,-9,-5,-6)
   p(white,3,-9,6,-9,5,-6)
  }
  g=prev
  cache.set(key,canvas)
  return canvas
 }
 function draw(m){
  const {kind,x,y}=m
  const tick=kind===2?Math.floor(time*7)%4:0
  const charging=m.warn>0,biting=m.bite>0,hurt=m.flash>0
  const face=hurt?'hurt':biting?'bite':charging?'ready':(time+kind*.63)%3.3<.11?'blink':'idle'
  const look=Math.round((hero.x-x)/(dist(m,hero)||1)*2)
  const phase=(time*1.36+kind*.37)%1
  const hop=phase<.65?4*phase*(.65-phase)/(.65*.65):0
  const spring=phase>.65?sin((phase-.65)*Math.PI/.35):0
  const recoil=hurt?sin(m.flash/.16*Math.PI):0
  const lunge=biting?sin(m.bite/.24*Math.PI):0
  const squish=hurt?-.21*recoil:biting ? .20*lunge : charging ? .23*m.warn : .13*spring-.08*hop
  const lift=hurt?5*recoil:biting?6*lunge:charging?0:Math.round(hop*4)
  const dx=hurt?m.pushX*recoil*4:m.biteX*lunge*5
  const dy=hurt?m.pushY*recoil*4:m.biteY*lunge*5
  shadow(x,y,14-Math.round(lift*.5),4);shadow(x,y,9,2)
  const sprite=spriteFor(kind,tick,face,look)
  g.save()
  g.translate(Math.round((x+dx)*2)/2,Math.round((y+dy-lift)*2)/2)
  g.scale(.5,.5)
  const w=Math.round(32*(1+squish)),h=Math.round(60*(1-squish))
  if(m.flash>.105)g.filter='brightness(1.8) saturate(.7)'
  g.drawImage(sprite,-w,-h,w*2,h+4)
  g.restore()
 }
 function warning(m){
  if(!m.warn)return
  g.save();g.translate(m.x,m.y);g.scale(1,.48)
  g.lineWidth=1.15
  g.strokeStyle='#992139';g.fillStyle='#ff493224'
  g.beginPath();g.arc(0,0,16,0,Math.PI*2);g.fill();g.stroke()
  g.strokeStyle='#ffdf6b';g.beginPath();g.arc(0,0,16,-Math.PI/2,Math.PI*(2*m.warn-.5));g.stroke()
  g.restore()
 }
 function bar(m){
  if(m.hp===m.max&&!m.warn&&!m.bite)return
  const w=46,fill=Math.ceil(w*m.hp/m.max)
  g.save();g.translate(Math.round(m.x*2)/2,Math.round(m.y*2)/2-37);g.scale(.5,.5)
  r(-25,-2,50,9,ink);r(-26,-1,52,7,ink);r(-23,0,w,5,'#512b47')
  if(m.flash>0)r(-23,0,Math.ceil(w*m.oldHP/m.max),5,'#ffde9e')
  r(-23,0,fill,5,'#ec4058');r(-23,0,fill,2,'#ff9e79')
  for(let hp=20;hp<m.max;hp+=20)r(-23+Math.round(w*hp/m.max),0,1,5,ink)
  g.restore()
 }
 return {draw,bar,warning,palettes}
})()
