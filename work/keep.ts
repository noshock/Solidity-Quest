// Cinderkeep Hall. Scenery and character artwork use a two-pixel grid.
const keep=(()=>{
 const {at,masonry,halo,glint}=scenery,p=polygon
 const black='#160f2c',stone='#45395e',trim='#b4593c',brass='#f09d45',sun='#ffe496',red='#cf2e46',fire='#ff6b30'
 function mirror(fn){fn();g.save();g.scale(-1,1);fn();g.restore()}
 function gem(x,y,s,c){
  p(black,x,y-s-3,x+s+2,y,x,y+s+3,x-s-2,y)
  p(brass,x,y-s,x+s,y,x,y+s,x-s,y)
  p(c,x,y-s+3,x+s-3,y,x,y+s-3,x-s+3,y)
  p(snow,x,y-s+3,x,y,x-s+3,y)
 }
 function windowArch(x){
  at(x,0,()=>{
   for(const [n,c] of [[38,black],[34,'#8a6977'],[30,'#301e48'],[24,'#d44335']] as const){
    p(c,-n,151,-n,52,0,52-n,n,52,n,151)
   }
   for(let j=0;j<22;j++)r(-24,59+4*j,48,5,j<5?'#f25a32':j<12?'#ff8b39':'#ffd367')
   for(let i=-18;i<19;i+=12)r(i-1,50,3,98,'#541e3a')
   for(let j=50;j<150;j+=29)r(-26,j,52,4,black)
   p(black,0,48,19,87,0,126,-19,87)
   gem(0,87,12,'#f64c39')
   r(-42,145,84,11,black);r(-41,145,82,4,'#ae8490')
   halo(0,95,84,'#ff652f51')
  })
 }
 function column(x,y){
  at(x,y,()=>{
   r(-34,-164,68,175,black);r(-28,-158,56,150,stone)
   for(let i=-25;i<26;i+=12){r(i,-157,6,154,'#2b2543');r(i,-156,2,150,'#665278')}
   for(const j of [-154,-129,-36,-16]){
    r(-37,j,74,20,black);r(-34,j+1,68,14,'#79516b')
    r(-34,j+1,68,5,'#af7980');r(-34,j+4,68,3,brass)
   }
   p(black,-22,-123,22,-123,22,-57,0,-34,-22,-57)
   p('#781d40',-19,-122,19,-122,19,-59,0,-39,-19,-59)
   r(-15,-121,12,64,'#a82645');r(-17,-121,2,62,brass);r(15,-121,2,62,brass)
   p(sun,0,-112,5,-90,14,-86,5,-79,0,-54,-5,-79,-14,-86,-5,-90)
   gem(0,-85,8,'#ff7453')
  })
 }
 function hall(){
  const left=LEFT*2,wide=MAPW*2,right=RIGHT*2
  r(left,0,wide,576,'#61243b')
  for(let y=200;y<576;y+=4)for(let j=0;j<76;j++){
   const x=left+ri(wide)
   if(x<110||x>914||y>490)r(x,y,ri(70)+8,5,pick(['#fb5325','#eb462a','#8e2435','#ff792a','#ffa72b']))
  }
  masonry(left,0,wide,212,18)
  r(left,0,wide,212,'#200e36b3')
  for(const x of [-134,56,247,428,596,777,968,1158])windowArch(x)
  for(let y of [165,188])masonry(left,y,wide,25,12)
  for(const x of [-41,149,340,512,684,875,1065])column(x,195)
  // Guard galleries stand beyond the lava channels on both sides.
  for(const side of [left,1034]){
   r(side,201,182,330,black);masonry(side,204,182,322,21);r(side,204,182,322,'#21194166')
   const mid=side+91,edge=side<0?side+170:side
   r(mid-27,204,54,322,black);r(mid-23,204,46,322,'#751f43')
   for(const d of [-20,18])r(mid+d,204,2,322,brass)
   for(let y=250;y<520;y+=67)gem(mid,y,11,'#bc2f45')
   r(edge,201,12,330,black);r(edge+3,201,6,330,trim);r(edge+4,201,2,330,brass)
   for(let y=222;y<526;y+=48)gem(edge+6,y,9,'#ff7432')
   for(const y of [330,490])for(const d of [-58,58]){
    oval(mid+d,y,24,8,black);masonry(mid+d-18,y-30,36,31,10)
    r(mid+d-21,y-35,42,8,black);r(mid+d-20,y-34,40,3,brass)
    g.save();g.translate(mid+d,y-33);g.scale(1.6,1.6);golem(0,0,1,'#857a99','#ff8a3c');g.restore()
   }
  }
  r(92,201,840,338,black);masonry(96,202,832,327,21)
  r(96,202,832,327,'#21194188')
  for(const i of [0,1,2,3])r(96,201+i*9,832,9,'#1a1233'+['9a','73','55','32'][i])
  for(const x of [112,900]){
   r(x,210,12,305,black);r(x+3,210,6,305,trim);r(x+4,210,2,304,brass)
   for(let y=222;y<518;y+=48)gem(x+6,y,10,'#ff7432')
  }
  for(let y of [215,499]){r(113,y,798,6,black);r(113,y+2,798,2,brass)}
  for(let x of [234,790]){
   r(x-33,204,66,293,black);r(x-29,204,58,293,'#751f43')
   for(const d of [-1,1]){r(x+d*24,204,2,293,brass);r(x+d*20,204,1,293,trim)}
   for(let y=245;y<480;y+=67)gem(x,y,12,'#bc2f45')
  }
  at(512,354,()=>{
   for(const [n,c] of [[197,black],[193,trim],[190,brass],[187,'#352849'],[167,black],[165,'#ad6353'],[161,'#46365b'],[138,'#392a50'],[121,'#453457']] as const)oval(0,0,n,Math.round(n*.66),c)
   const pt=(a,w)=>[Math.round(cos(a)*w),Math.round(sin(a)*w*.66)]
   for(let i=0;i<32;i++){
    const a=i*Math.PI/16
    p('#92625e',...pt(a,166),...pt(a+.015,166),...pt(a+.015,188),...pt(a,188))
    const [x,y]=pt(a+.1,177)
    if(i%4===0)gem(x,y,6,'#ff9970')
    else r(x-2,y-2,4,4,brass)
    if(i%4===0){
     p('#755265',...pt(a,152),...pt(a+.5,54),0,0,...pt(a-.5,54))
     p('#58405a',...pt(a,152),...pt(a+.5,54),0,0)
    }
   }
   gem(0,0,35,'#a1374c')
  })
  for(let x of [94,930]){
   for(let y of [265,385,517]){
    oval(x,y,42,14,black)
    masonry(x-30,y-46,60,47,12)
    r(x-33,y-53,66,10,black);r(x-32,y-51,64,4,brass)
    p(black,x-18,y-50,x+18,y-50,x+29,y-76,x-29,y-76)
    r(x-28,y-76,56,6,brass);gem(x,y-62,8,'#ff6035')
   }
  }
  for(let x=left+8;x<right-10;x+=43)masonry(x,540+ri(5),42,36,12)
  for(const x of [48,976])halo(x,360,253,'#ff59285c')
 }
 function firelight(){
  for(let x of [94,930])for(let y of [189,309,441]){
   halo(x,y,74,'#ff652c77')
   for(let j=0;j<10;j++){
    const f=(time*1.4+j*.1)%1
    oval(x+sin(time*9+j+y)*f*13,y-f*32,Math.round(17-15*f),Math.round(9-6*f),'#ff4b25')
   }
   oval(x,y-6,10,12,brass);oval(x+2,y-4,5,9,sun)
  }
  for(let j=0;j<89;j++){
   const t=(time*.29+j*.273)%1,x=LEFT*2+(j*37)%(MAPW*2)
   r(x+sin(j+t*7)*9,530-t*(127+j*4),2,4,j%2?brass:fire)
  }
 }
 function forge(){
  g.save();g.scale(.5,.5)
  at(342,356,()=>{
   oval(0,0,40,10,'#20143099')
   r(-25,-17,50,18,black);r(-22,-15,44,13,'#74516b');r(-19,-6,38,3,brass)
   p(black,-35,-40,35,-40,31,-27,14,-21,14,-10,-15,-10,-15,-23,-28,-26)
   p('#857a99',-29,-36,31,-36,28,-30,10,-24,10,-13,-11,-13,-11,-26)
   r(-31,-38,63,5,'#efe1bf');gem(0,-24,9,'#71f2ff')
   const y=-60+Math.round(sin(time*3)*3)
   halo(0,y,52,'#51e4ff77');gem(0,y,16,'#33d6fc');glint(4,y-3,4)
  })
  g.restore()
 }
 // Only wing height, armor phase and casting change the pixel art.
 const poses=new Map<number,HTMLCanvasElement>()
 const flashLayer=document.createElement('canvas')
 flashLayer.width=224;flashLayer.height=132
 const flashCtx=flashLayer.getContext('2d')!
 function drakePose(flap:number,rage:boolean,casting:boolean){
  const key=flap+10+(rage?21:0)+(casting?42:0)
  const cached=poses.get(key)
  if(cached)return cached
  const sprite=document.createElement('canvas')
  sprite.width=flashLayer.width;sprite.height=flashLayer.height
  const hot=rage?'#ffbf31':'#ff6d35',skin=rage?'#ee4526':'#ca3042',shade='#792040'
  const screen=g
  try{
   g=sprite.getContext('2d')!
   g.translate(112,126)
   mirror(()=>{
    // Membrane and three articulated wing fingers.
    p(black,22,-47,46,-94-flap,86,-112-flap,72,-96-flap,94,-78,108,-30,82,-49,61,-41,44,-28)
    p(shade,27,-47,49,-91-flap,76,-105-flap,67,-94-flap,91,-75,103,-39,82,-55,59,-45,43,-35)
    p(skin,32,-50,55,-87-flap,85,-73,97,-46,77,-61,60,-49,44,-42)
    p(hot,54,-85-flap,80,-72,94,-53,75,-65,63,-55)
    p(black,36,-51,55,-90-flap,84,-51,61,-76,57,-44,52,-74)
    p(brass,49,-89-flap,73,-104-flap,60,-91-flap,55,-84-flap)
    p(black,9,-31,43,-37,52,-11,47,0,14,0)
    p(shade,18,-29,39,-33,47,-9,43,-4,18,-4)
    for(let x of [22,32,42])p(sun,x,-12,x+6,-2,x-3,-3)
   })
   oval(0,-34,35,34,black);oval(0,-34,31,31,skin)
   for(let j=0;j<4;j++){
    const w=15+j*2,y=-7-j*7
    p(trim,-w,y-7,w,y-7,0,y+6)
    p(brass,-w,y-8,w,y-8,0,y+3)
   }
   gem(0,-29,12,hot)
   at(0,casting?-6:0,()=>{
    mirror(()=>{
     p(black,12,-72,31,-90,46,-111,43,-80,24,-58)
     p(brass,17,-71,31,-85,41,-99,37,-80,25,-65)
     p(sun,21,-71,41,-99,33,-80)
     p(black,18,-72,49,-71,38,-57,49,-54,27,-39,13,-44)
     p(skin,20,-69,42,-68,31,-57,40,-53,26,-45)
     p(hot,28,-64,42,-68,32,-60)
    })
    p(black,-35,-65,-25,-82,0,-96,25,-82,35,-65,23,-38,0,-30,-23,-38)
    p(skin,-31,-65,-22,-79,0,-91,22,-79,31,-65,19,-42,0,-34,-19,-42)
    mirror(()=>{
     p(shade,4,-52,9,-71,22,-77,30,-61,19,-42)
     p(black,4,-55,6,-65,29,-73,22,-53,10,-50)
     p(sun,7,-61,24,-67,19,-56,10,-55)
     r(14,-64,3,9,black)
     p(hot,4,-64,9,-74,29,-75,19,-70)
    })
    gem(0,-80,10,rage?'#ff3227':'#58ebff')
    oval(0,-42,20,11,black);oval(0,-47,17,8,hot)
    for(const d of [-1,1]){
     r(d*9-2,-50,4,5,black)
     p(snow,d*9,-40,d*15,-42,d*11,-33)
    }
    if(casting){halo(0,-37,43,'#ff6728bb');oval(0,-37,7,5,sun)}
   })
  }finally{g=screen}
  poses.set(key,sprite)
  return sprite
 }
 function drake(m){
  const flap=Math.round(10*sin(time*5)),bob=Math.round(3*sin(time*4))
  let sprite=drakePose(flap,m.hp<=m.max/2,m.cast>0)
  if(m.flash>.09){
   // Tint the assembled sprite once, never filter individual pixel rows.
   flashCtx.globalCompositeOperation='copy'
   flashCtx.drawImage(sprite,0,0)
   flashCtx.globalCompositeOperation='source-atop'
   flashCtx.fillStyle='#fff2bb66'
   flashCtx.fillRect(0,0,sprite.width,sprite.height)
   sprite=flashLayer
  }
  shadow(m.x,m.y,37,8)
  g.save();g.scale(.5,.5)
  g.drawImage(sprite,Math.round(m.x*2)-112,Math.round(m.y*2)-5+bob-126)
  g.restore()
 }
 return {hall,firelight,forge,drake}
})()
