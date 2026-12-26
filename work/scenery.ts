// Static scenery is painted once at two art pixels per map unit.
// Only water, foliage particles, smoke and magic need frame updates.
const scenery=(()=>{
 const p=polygon,pi=Math.PI,deep='#27203a',wood='#59303b',bark='#8e4938',cedar='#bf693b',honey='#f69a4c',butter='#ffda82'
 const sprigs=[
  ['#162f3b','#14443f','#1d5a40','#31743d','#54943d','#80b537','#afcf41','#d5e960','#fff59a'],
  ['#162e3e','#164242','#195b49','#267749','#399748','#64b847','#92d044','#c8e95c','#eff98d'],
  ['#17293f','#163b47','#13544b','#126a51','#208956','#43a953','#74c956','#a3df6a','#def489'],
  ['#182837','#164044','#18594b','#247456','#339962','#5abc66','#80d574','#b7ed82','#fff397']
 ]
 const flowers=['#fff8cf','#ff7076','#ffb942','#ffe9af','#ff97ac']
 function at(x,y,paint){
  g.save();g.translate(Math.round(x),Math.round(y));paint();g.restore()
 }
 function halo(x,y,size,color){
  const light=g.createRadialGradient(x,y,0,x,y,size)
  light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+'00')
  r(x-size,y-size,size*2,size*2,light)
 }
 function glint(x,y,n,c=snow){
  r(x-n,y,n*2+1,1,c);r(x,y-n,1,n*2+1,c)
  if(n>3)r(x-1,y-1,3,3,c)
 }
 function flower(x,y,c){
  r(x-2,y+2,6,2,'#204c4255');r(x,y,1,4,'#38683e')
  r(x-2,y-1,5,3,c);r(x-1,y-2,3,5,c);r(x-1,y-2,2,1,snow);r(x,y,2,2,'#e6853b')
 }
 function tuft(x,y,shade=false){
  const d=shade?'#174f47':'#49883f',m=shade?'#40975b':'#7cb53c',l=shade?'#88cc5b':'#cbe855'
  r(x-4,y,11,2,'#203d4433')
  for(let i=-1;i<=1;i++){
   const h=3+ri(5),u=x+i*3
   r(u,y-h,2,h+1,d);r(u+i,y-h-1,2,h-1,m);r(u+i*2,y-h-2,2,2,l)
  }
 }
 function rock(x,y,n){
  oval(x+2,y,n+2,3,'#21334848')
  oval(x,y-2,n,Math.ceil(n*.57),'#514157')
  oval(x,y-3,n-1,Math.ceil(n*.5),'#817787')
  oval(x-1,y-5,n-2,Math.ceil(n*.3),'#b6abaa')
  r(x-n+2,y-5,n-1,2,'#efdbb5')
 }
 function distance(x,y,bx){
  let d=Math.abs(y-(166+6*sin((x-bx)/46)))
  if(room===2)return Math.min(Math.abs(x-256)-18,d+6)
  const trail=Math.abs(x-256-7*sin((y-268)*.027))-6
  if(room===0)return Math.min(trail,x<256?Math.abs(y-196):Math.abs(y-385))
  return Math.min(trail,Math.hypot(x-178,(y-352)*.94)-28,Math.hypot(x-328,(y-166)*.72)-34)
 }
 const spread=()=>ri(MAPW*2)-PAD*2
 function ground(bx){
  const forest=room===1,castle=room===2
  const grass=forest?['#296357','#347959','#438e5b','#54a65f','#66b85f','#82c85c','#9bd161']:
   ['#508a47','#639e45','#78b344','#8bc247','#9ecc4b','#aed850','#c0e064']
  const dirt=castle?['#8a7177','#aa8981','#ba9d8c','#c4a894','#cbb49d','#dec9a7']:
   ['#b57c49','#d69b54','#e3ae61','#ecbc70','#f3c777','#ffdb8b']
  // Broad overlapping patches of sunlight with small, irregular edges.
  const img=g.createImageData(MAPW*2,levelHeight*2),data=new Uint32Array(img.data.buffer)
  const pack=c=>parseInt('ff'+c.slice(5,7)+c.slice(3,5)+c.slice(1,3),16)
  const lawn=grass.map(pack),path=dirt.map(pack)
  for(let j=0;j<levelHeight;j++)for(let i=LEFT;i<RIGHT;i++){
   const d=distance(i,j,bx)+1.5*sin(i*.13+j*.09)+sin(j*.37-i*.38)+rand()*2
   const v=sin(i*.052+j*.031)+sin(i*.023-j*.15)+sin(i*.17+j*.22)*.45+sin(i*.43-j*.6)*.2+rand()*.42
   const light=3+v*.86-Math.max(0,Math.abs(j-levelHeight*.53)-levelHeight*.27)*.04
   const color=d>20?lawn[Math.max(0,Math.min(6,Math.floor(light)))]:path[d>18?0:d>16?1:Math.min(4,Math.floor(3.1+v*.37))]
   const wide=MAPW*2,u=j*wide*2+(i+PAD)*2
   data[u]=data[u+1]=data[u+wide]=data[u+wide+1]=color
  }
  g.putImageData(img,0,0)
  for(let i=0;i<levelHeight*40;i++){
   const x=spread(),y=ri(levelHeight*2),d=distance(x/2,y/2,bx)
   if(d>19){
    if(d<22||i%12===0)tuft(x,y,forest)
    else{
     const c=pick(grass)
     r(x,y,2+ri(7),2,c);r(x-2,y-2,2,3,c)
     if(i%3===0)r(x+3,y-2,2,1,grass[6])
    }
   }else{
    if(d>15&&ri(3)===0)r(x,y,ri(6)+3,2,grass[2])
    else{
     r(x,y,2+ri(9),2,pick(dirt.slice(1)))
     if(i%5===0){r(x-2,y+1,4,2,dirt[1]);r(x-2,y,3,1,dirt[5])}
    }
   }
  }
  for(let y=0;y<levelHeight*2;y+=castle?12:15){
   for(let x=ri(21)-PAD*2;x<RIGHT*2;x+=19+ri(12)){
    if(distance(x/2,y/2,bx)>14||(!castle&&ri(4)!==0))continue
    const a=x-2,b=y+ri(3),w=12+ri(10)
    r(a,b+2,w,7,dirt[1]);r(a+2,b+1,w-4,10,dirt[1])
    r(a,b+1,w,6,dirt[4]);r(a+2,b,w-4,9,dirt[4]);r(a+2,b,w-5,2,dirt[5]);r(a+1,b+2,3,3,dirt[5])
   }
  }
  for(let i=0;i<260;i++){
   const x=spread(),y=ri(levelHeight*2)
   if(distance(x/2,y/2,bx)<25)continue
   const color=pick(forest?['#b9a1ff','#fffecb','#67fff7','#ffd973']:flowers)
   for(let j=0;j<5;j++)flower(x+ri(25)-12,y+ri(13)-6,j?color:snow)
   tuft(x-9,y+4,forest)
  }
 }
 function crown(x,y,s,pal,berries=false){
  // Lighter leaf clusters face upper left. Scalloped edges overlap the layer beneath.
  const lobes=berries?crownLobes:[[0,1,17],[-12,-2,10],[12,-1,10],[-3,1,9],[5,-5,11],[-9,-8,11],[9,-13,8],[0,-14,11]]
  const tilt=ri(9)-4
  for(const [u,v,n] of lobes){
   const cx=x+Math.round((u*2+tilt*v/14+ri(5)-2)*s),cy=y+Math.round((v*2+ri(5)-2)*s),size=Math.max(7,Math.round(n*2*s))
   const cap=v<=-8?2:1
   const layers=v>0?4:5
   for(let layer=0;layer<layers;layer++){
    const a=cx-Math.floor(layer*size*.047),b=cy-Math.floor(layer*size*.104)
    const w=Math.round(size*(1-layer*.115)),h=Math.round(w*.72),col=pal[layer===0?0:layer+cap]
    oval(a,b,w,h,col)
    const count=Math.max(9,Math.floor(w*.65))
    for(let k=0;k<count;k++){
     const t=k*2*pi/count,xx=a+Math.round(cos(t)*w*.93),yy=b+Math.round(sin(t)*h*.93)
     const z=Math.max(2,Math.round((.09+rand()*.18)*w))
     r(xx-z,yy-1,2*z+1,z,col);r(xx-z+1,yy-z+1,2*z-1,z+2,col)
     if(layer>1&&k%3===0){
      r(xx+z,yy+z,3,2,col);r(xx-z,yy-1,3,3,pal[layer+cap-1])
     }
    }
   }
   for(let j=0;j<size*1.4;j++){
    const dx=ri(size*2)-size,dy=ri(size*1.52)-size*.89
    if(dx*dx+dy*dy*1.65>size*size*.94)continue
    const a=cx+dx,b=cy+Math.round(dy)
    const l=Math.min(8,Math.max(1,Math.floor(2+cap-(dy*4+dx*1.6)/size+ri(3))))
    const c=pal[l]
    r(a,b,4,2,c);r(a+1,b-2,4,2,c);r(a-2,b-1,2,2,pal[Math.max(0,l-1)])
    if(l>=5&&j%2===0)r(a+6,b-2,2,2,c)
    if(berries&&j%7===0&&l>=3)flower(a,b,pick(flowers))
   }
  }
 }
 function evergreen(x,y,s,tones=['#152b3c','#114449','#0d6058','#198065','#32a36c','#66bf72','#a9de7c']){
  at(x,y,()=>{
   for(let i=0;i<4;i++){
    const w=Math.round(s*(39-7*i)),b=-Math.round(s*13*i)
    for(let k=-w;k<=w;k++){
     const d=Math.abs(k)/w,t=b-Math.round((1-d)*w*1.13)
     const tip=Math.round(b-9+8*d+sin(k*.53)*3+sin(k*.94)*1.5+ri(3))
     for(let j=0;j<4;j++){
      const e=tip-j*4
      if(e>=t)r(k,t-7,1,e-t+8,tones[j===0?0:j+(k<0?1:0)])
     }
     if(ri(3)===0)r(k,t-6,2,3+ri(5),tones[k<0?5:3])
    }
   }
   for(let j=0;j<38;j++){
    const k=ri(43)-22,v=-ri(50)-6
    r(k,v,2,3,tones[k<0?5:3]);r(k-2,v+2,2,2,tones[k<0?4:2])
   }
  })
 }
 function tree(x,y,s){
  const forest=room===1||room===2&&y<540
  const pal=sprigs[(forest?2:0)+ri(2)]
  shadow(x+11,y,44*s|0,12);shadow(x+4,y-2,25,8)
  at(x,y,()=>{
   p('#30273b',-24,-40,-17,-39,-8,-31,3,-39,14,-35,28,-43,20,-26,10,-19,12,-7,23,0,7,-2,2,4,-5,2,-7,-2,-22,1,-12,-9,-9,-22)
   p('#68363a',-16,-34,-6,-27,11,-33,5,-16,10,-6,15,-2,2,-6,-1,2,-6,-5,-16,-2,-7,-11,-6,-23)
   p('#995036',-11,-28,-4,-23,3,-26,-1,-14,0,-5,-4,0,-5,-6,-12,-5,-6,-12,-6,-22)
   p('#d78241',-6,-20,-3,-17,-4,-10,-13,-4,-7,-11)
   r(2,-16,2,8,'#482638');r(-2,-8,2,5,'#e8964e')
   if(x>20&&x<1000){
    tuft(-16,1,forest);tuft(15,2,forest)
    if(ri(3)===0)rock(21,1,6)
    if(ri(2)===0){
     for(const [a,b] of [[-10,2],[-18,5]]){
      r(a-1,b-6,3,6,'#ffe595');oval(a,b-7,5,3,'#a73743');oval(a-1,b-8,4,2,'#ff6042');r(a-3,b-9,2,2,snow)
     }
    }
   }
  })
  if(forest&&y<550&&((x/2)%5<2))evergreen(x,y-26,s)
  else{
   crown(x+2,y-46,s,pal)
   if(room===0&&y>140&&y<530&&x>45&&x<970&&x%7<4){
    for(const [u,v] of [[-28,-48],[-21,-44],[13,-66],[23,-40],[0,-53]]){
     const a=x+u+(x*v%9)-4,b=y+v+(y*u%7)
     oval(a,b,4,4,'#4a3031');oval(a,b-1,3,3,'#d6362e')
     r(a-2,b-3,3,3,'#ff9659');r(a,b-6,2,3,wood);r(a+2,b-6,3,2,'#cced53')
    }
   }
  }
 }
 function shrub(x,y,s){
  shadow(x,y+3,Math.round(s*41),6)
  crown(x,y,s,sprigs[room===1?2:1],true)
  tuft(x-8,y+6,room===1)
 }

 function fence(x,y,n,bridge=false){
  const w=24*n
  shadow(x+w/2,y+2,w/2+6,4)
  for(const k of [8,19]){
   r(x,y-k,w,7,wood);r(x,y-k,w,4,cedar);r(x,y-k,w,2,honey)
   for(let j=0;j<n;j++)r(x+j*24+ri(9),y-k+3,ri(10)+3,1,bark)
  }
  for(let j=0;j<=n;j++){
   const u=x+j*24
   r(u-5,y-26,10,28,deep);r(u-4,y-24,7,24,bark);r(u-4,y-24,4,21,cedar);r(u-4,y-25,1,22,honey)
   r(u-6,y-28,12,6,wood);r(u-5,y-28,10,4,honey);r(u-4,y-28,7,2,butter)
   for(const k of [17,6]){r(u-1,y-k,3,3,wood);r(u-1,y-k,2,1,butter)}
   if(bridge&&(j===0||j===n))lamp(u,y-34)
  }
 }
 function lamp(x,y){
  r(x-6,y-7,13,15,deep);r(x-4,y-5,9,11,'#e36b25');r(x-3,y-4,7,8,'#ffce41')
  r(x-1,y-3,3,6,'#fffbd2');r(x-7,y-8,15,3,deep);r(x-5,y-10,11,3,bark);r(x-2,y-12,5,3,wood)
  r(x-4,y+7,9,2,cedar);halo(x,y,25,'#ffc44e71')
 }
 // Later stages pass their own roof and wall colours.
 function tiles(id,look=null){
  const col=look?look.roof:id===1?['#24243e','#293462','#3a5290','#4a72b0','#628fd5','#8ac2ee','#c7efff']:
   id===2?['#46203c','#692337','#912c38','#bb3738','#de4e39','#f87346','#ffab63']:
   ['#4a2538','#842e34','#b3412c','#db5830','#f27531','#ff9c42','#ffc563']
  p(deep,-86,-71,-57,-137,57,-137,86,-71,86,-65,-86,-65)
  for(let j=0;j<7;j++){
   const y=-135+j*9,w=57+j*4
   r(-w,y,2*w,13,col[1])
   for(let a=-w;a<w;a+=13){
    const k=Math.min(13,w-a),d=ri(3)===0?1:0
    r(a,y,k,11,col[2]);r(a+1,y,k-2,12,col[1])
    r(a+1,y,k-2,10,col[3+d]);r(a+1,y+1,3,9,col[4+d])
    r(a+2,y+9,k-4,2,col[4+d]);r(a+1,y+8,4,2,col[5+d])
    if(j<2)r(a,y,k,3,'#591e352c')
   }
  }
  for(const side of [-1,1]){
   for(let j=0;j<63;j++){
    const x=side*(55+Math.floor(j*.43))
    r(x-4,j-135,8,1,col[1]);r(x-2,j-135,4,1,col[4]);r(x-2,j-135,1,1,col[6])
   }
  }
  r(-61,-140,122,9,col[0]);r(-60,-139,120,6,col[3]);r(-60,-139,120,2,col[6])
  for(let j=-56;j<60;j+=12){r(j,-139,2,6,col[1]);r(j+2,-139,1,4,col[5])}
 }
 function cottage(x,y,id,look=null){
  at(x,y,()=>{
   shadow(8,1,83,12)
   r(-71,-75,142,76,deep)
   masonry(-68,-28,136,26,10,true)
   r(-66,-72,132,49,look?look.wall[0]:'#dea15b');r(-65,-61,130,31,look?look.wall[1]:'#ffdc93')
   for(const k of [-68,-27,20,61]){
    r(k,-72,8,51,wood);r(k+1,-71,4,47,bark);r(k+1,-62,2,37,cedar)
   }
   r(-68,-32,136,7,wood);r(-67,-32,134,2,cedar)
   for(const a of [-44,44]){
    // Recessed stained glass and a planted window box.
    r(a-14,-59,28,30,wood);r(a-12,-57,24,26,deep)
    for(let j=0;j<2;j++)for(let k=0;k<2;k++){
     const u=a-10+11*j,v=-55+k*11
     r(u,v,9,9,'#fa9633');r(u,v,8,7,'#ffcf55');r(u+1,v,6,4,'#fff4aa')
    }
    halo(a,-44,24,'#ffb64463')
    for(const side of [-1,1]){
     const u=a+side*16
     r(u-3,-57,6,25,wood);r(u-2,-56,4,22,id===1?'#46768e':'#b75536')
     for(let j=0;j<5;j++)r(u-2,-53+j*4,4,1,honey)
    }
    r(a-17,-30,34,11,wood);r(a-15,-28,30,7,bark);r(a-16,-30,32,3,honey)
    for(let j=0;j<13;j++){oval(a-15+ri(30),-32+ri(3),4,3,pick(sprigs[1].slice(1,6)))}
    for(let j=0;j<8;j++)flower(a-14+j*4,-32+ri(4),pick(flowers))
   }
   oval(0,-36,20,21,wood);r(-21,-36,42,36,wood)
   oval(0,-36,17,18,deep);r(-18,-36,36,36,deep)
   oval(0,-36,15,15,bark)
   for(let j=-15;j<15;j+=6){
    const top=-36-Math.floor(Math.sqrt(225-(j+3)**2))
    r(j,top,5,-top-2,cedar);r(j,top,2,-top-4,'#da8540')
    r(j+2,-27+ri(10),1,9,bark)
   }
   for(const j of [-27,-10]){r(-16,j,15,4,deep);r(-15,j,12,1,'#897077');r(-13,j+1,2,2,butter)}
   oval(0,-39,8,8,deep);oval(0,-39,6,6,'#ffbf42')
   r(-1,-46,2,14,wood);r(-7,-40,14,2,wood)
   oval(9,-20,4,4,wood);oval(9,-21,3,3,gold);r(7,-23,3,2,snow)
   r(-23,-5,46,8,'#716071');r(-22,-5,44,4,'#d1a278')
   r(-26,2,52,6,'#966859');r(-25,2,50,3,'#ffdc97')
   r(-75,-75,150,15,wood)
   for(let j=-72;j<73;j+=12){r(j,-68,7,12,wood);r(j,-64,5,6,bark);r(j,-61,4,2,honey)}
   masonry(34,-152,22,40,8,false)
   r(30,-156,30,8,deep);r(31,-155,28,5,'#ac7971');r(31,-155,28,2,'#ffc186')
   tiles(id,look)
   // Projecting gable with a timber frame and round attic window.
   p('#51223877',-45,-65,3,-121,58,-65)
   p(wood,-46,-61,0,-125,46,-61)
   p(look?look.wall[1]:'#f8c681',-34,-66,0,-113,34,-66)
   r(-3,-111,6,49,bark);r(-32,-73,64,5,bark)
   for(const side of [-1,1]){
    for(let j=0;j<=48;j++){
     const u=j*side,v=-127+Math.floor(j*1.21)
     r(u-4,v,9,16,deep);r(u-4,v+2,9,10,bark);r(u-4,v+2,9,5,honey);r(u-4,v+2,9,2,butter)
    }
    r(side*44-4,-64,9,9,wood);r(side*44-2,-62,5,5,cedar)
   }
   oval(0,-83,14,14,wood);oval(0,-83,12,12,honey);oval(0,-83,10,10,deep);oval(0,-83,8,8,'#ffbe49')
   r(-1,-92,3,18,wood);r(-9,-84,18,3,wood);glint(-4,-87,2)
   r(-4,-128,8,8,wood);r(-2,-127,4,4,gold)
   if(id===1){
    p(deep,0,-150,10,-136,0,-121,-10,-136)
    p(gold,0,-146,7,-136,0,-125,-7,-136)
    glint(0,-136,4,snow)
   }else{
    const a=id===0?-1:1
    ivy(a*69,-71,41);ivy(a*64,-70,21);ivy(a*59,-71,12)
    for(let i=0;i<7;i++)flower(a*(56+ri(15)),-71+ri(14),id===0?'#ff8091':'#fff4aa')
   }
   lamp(24,-42)
   for(const side of [-1,1]){
    for(let j=0;j<5;j++)tuft(side*(35+ri(31)),ri(5))
    rock(side*60,0,6)
   }
  })
 }
 function masonry(x,y,w,h,row,warm:boolean|string[]=false){
  const c=Array.isArray(warm)?warm:warm?['#664550','#a16b58','#be8867','#d9a37a','#ffd399']:['#38334e','#5d5874','#726e88','#898497','#bbb2b2']
  r(x,y,w,h,c[0])
  for(let j=0;j<h;j+=row){
   const v=y+j,b=Math.min(row,h-j)
   for(let i=0;i<w;){
    const a=Math.min(w-i,(i===0&&j/row%2?row:row*2)+ri(5)),u=x+i
    if(a>=4&&b>=4){
     r(u,v,a-1,b-1,c[1]);r(u+1,v,a-3,b-3,c[2+ri(2)])
     r(u+1,v,a-3,1,c[4]);r(u,v+1,1,b-4,c[3])
     r(u+a-3,v+b-4,2,2,c[1]);r(u+ri(a-3),v+ri(b-3),2,1,c[2])
    }
    i+=a
   }
  }
 }

 function riverCrossing(){
  for(let x=LEFT*2;x<RIGHT*2;x+=2){
   const y=480+Math.round(sin(x*.035)*3)+ri(3)
   r(x,y,2,114,deep);r(x,y+5,2,105,'#216386');r(x,y+12,2,90,'#2a91ab')
   r(x,y+10,2,4,'#89e9dd');r(x,y+101,2,5,'#70dbd3')
   for(const b of [y-5,y+111]){r(x,b,2,9,bark);r(x,b-3,2,6,'#85bd54')}
  }
  for(let k=0;k<690;k++)r(spread(),498+ri(82),6+ri(22),2,pick(['#65dedd','#21829b','#367fa6']))
  for(const y of [473,598])for(let j=0;j<92;j++){
   const x=spread()
   if(Math.abs(x-512)>70){tuft(x,y,room===1);if(!ri(3))rock(x,y,5+ri(8))}
  }
  r(454,465,116,145,deep)
  for(let y=466;y<606;y+=11){
   r(456,y,112,10,bark);r(457,y,110,7,cedar);r(457,y,110,2,butter)
   r(465+ri(24),y+4,18+ri(40),1,bark)
   for(const x of [471,549])r(x,y+2,3,3,wood)
  }
  for(const x of [457,567]){
   r(x-4,450,9,145,wood);r(x-2,451,4,142,honey)
   for(const y of [473,539,603]){
    r(x-7,y-23,15,31,deep);r(x-5,y-21,11,27,bark);r(x-3,y-21,4,27,cedar)
    r(x-7,y-23,15,6,butter);r(x-6,y-15,13,4,honey)
    if(y!==539)lamp(x,y-30)
   }
  }
 }
 function prop(kind,x,y,w){
  if(kind==='spire'){spire(x,y);rock(x-20,y+3,8);tuft(x+18,y+4,true);return}
  if(kind==='fence'){
   fence(x-w,y,Math.max(1,Math.round(w/12)))
   for(let k=0;k<7;k++)flower(x-w+ri(w*2),y+5+ri(5),pick(flowers))
   return
  }
  at(x,y,()=>{
   shadow(4,2,w+8,9)
   if(kind==='hay'){
    oval(0,-12,30,17,deep);oval(0,-14,28,15,'#c98a35');oval(-2,-17,25,12,'#eab54c');oval(-5,-21,17,7,'#ffd976')
    for(let k=0;k<60;k++){const a=ri(50)-25;r(a,-4-ri(22),2,4+ri(4),pick(['#a8692c','#ffe79a','#dca03f']))}
    r(-29,-11,58,3,bark)
   }else if(kind==='well'){
    masonry(-32,-30,64,32,10);oval(0,-31,32,12,deep);oval(0,-32,29,10,'#aaa2a7');oval(0,-31,22,7,'#1c4863');oval(-4,-32,11,3,'#4fb9cf')
    for(const d of [-30,25]){r(d,-84,7,56,wood);r(d+1,-83,3,54,cedar)}
    r(-28,-66,56,5,bark);r(-3,-64,3,24,butter);r(-9,-44,15,13,wood);r(-7,-43,11,10,cedar);r(-7,-43,11,2,honey)
    p(deep,-46,-76,0,-116,46,-76);p('#b3412c',-41,-78,0,-112,41,-78);p('#f27531',-41,-78,0,-112,-4,-78)
    for(let k=1;k<5;k++)r(-41+k*9,-78-k*8+7,82-k*18,2,'#ffc56399')
    r(-44,-78,88,4,honey);for(const d of [-1,1]){tuft(d*37,3);flower(d*43,2,pick(flowers))}
   }else{
    // A fallen trunk with moss and glowing mushrooms.
    r(-34,-20,68,20,deep);r(-32,-18,64,16,bark);r(-32,-18,64,5,cedar);r(-30,-19,42,4,'#43a953')
    oval(33,-10,8,10,deep);oval(33,-10,6,8,honey);oval(33,-10,3,4,cedar)
    for(const [a,b] of [[-20,-20],[-10,-23],[8,-20]]){r(a-1,b-5,3,7,'#ffe595');oval(a,b-7,6,3,'#2f8f9c');oval(a-1,b-8,4,2,'#79f5e4')}
    halo(-8,-28,30,'#54f4d944');tuft(-38,2,true);tuft(24,4,true)
   }
  })
 }
 function northRoad(){
  riverCrossing();atmosphere.river()
  const cast=atmosphere.cast,tree2=(x,y,s)=>cast(x,y,()=>tree(x,y,s))
  for(let row=0;row<3;row++)for(let x=LEFT*2-10;x<RIGHT*2+32;x+=53){
   if(row===2&&Math.abs(x-512)<57)continue
   tree2(x,48+row*52+ri(16),1.2+rand()*.55)
  }
  for(const [x,y,s] of villageTrees){
   tree2(x*2,y*2,s)
   for(const far of [118,59])tree2((x<256?x-far:x+far)*2,y*2+6,s+.24)
  }
  for(const x of [442,582]){
   r(x-6,131,12,69,wood);r(x-4,131,4,67,honey);lamp(x,128)
  }
  if(room===0)trailHomes.forEach(([x,y],j)=>cast(2*x,2*y,()=>cottage(2*x,2*y,j)))
  else sanctuary()
  for(const [kind,x,y,w] of [...roadside[room]].sort((a,b)=>a[2]-b[2]))cast(x*2,y*2,()=>prop(kind,x*2,y*2,w))
  for(let x=LEFT*2+10;x<RIGHT*2;x+=41)shrub(x,1035-ri(22),1.1)
 }
 function ivy(x,y,len){
  for(let j=0;j<len;j+=3){
   const a=x+Math.round(3*sin(j*.27)),v=y+j
   r(a,v,2,5,'#203849')
   for(const s of [-1,1]){
    const u=a+ri(5)*s
    r(u-3,v,7,5,'#153d42');r(u-2,v-1,5,4,pick(['#2c7251','#308358','#50994b']));r(u-2,v-1,3,1,'#9ec849')
   }
  }
 }
 function spire(x,y){
  at(x,y,()=>{
   p(deep,-14,0,-14,-67,0,-89,14,-67,14,0)
   p('#4d5b75',-11,-2,-11,-66,0,-83,11,-66,11,-2)
   p('#98aba2',-11,-6,-11,-65,0,-82,0,-8)
   p('#dacfa5',-11,-12,-11,-65,-7,-70,-7,-14)
   for(const v of [-62,-19,-7]){
    r(-15,v,30,9,'#363756');r(-14,v,28,5,'#91a49b');r(-14,v,27,2,'#e6d593')
   }
   r(-4,-51,8,31,'#214655');r(-1,-49,2,24,'#97fff5')
   p('#166b78',-8,-42,0,-51,8,-42,0,-32)
   p('#49fcde',-5,-42,0,-48,5,-42,0,-36)
   halo(0,-42,22,'#35ffcb66')
   ivy(11,-60,19);ivy(-12,-19,13)
  })
 }
 function sanctuary(){
  at(352,674,()=>{
   shadow(8,8,77,27)
   for(let i=0;i<3;i++){
    const w=71-i*6,h=31-i*3
    oval(0,7-6*i,w,h,'#323551');oval(0,4-6*i,w,h,'#63727f')
    oval(0,-6*i,w,h,'#d4ce9b');oval(0,1-6*i,w-2,h-2,'#8aa29a')
   }
   oval(0,-12,53,21,'#335664');oval(0,-13,49,19,'#56debd')
   oval(0,-13,46,16,'#217c83');oval(0,-13,32,11,'#123850');oval(0,-14,29,10,'#9cbcb2')
   for(let i=0;i<16;i++){
    const a=pi*i/8
    r(cos(a)*39,-13+sin(a)*14,3,2,'#b1ffe9')
   }
   for(const i of [-1,1]){
    spire(i*49,-1)
    rock(i*61,8,10);tuft(i*58,10,true)
    for(let j=0;j<6;j++)flower(i*(49+ri(21)),ri(12)+5,pick(['#6effef','#eda9ff',snow]))
   }
   halo(0,-36,80,'#4df7f039')
  })
  // Worn, inlaid compass in the forest clearing, flush with the path.
  at(656,332,()=>{
   for(const h of [0,11]){
    for(let i=0;i<32;i++){
     if((i+h)%9===0)continue
     const a=i*pi/16,b=a+pi/16-.023
     function slab(d,c){
      const pt=(t,w)=>[Math.round(cos(t)*(67-w)),Math.round(sin(t)*(85-w))+d]
      p(c,...pt(a,h),...pt(b,h),...pt(b,h+9),...pt(a,h+9))
     }
     slab(3,'#af7750');slab(0,pick(['#e7b775','#e9c483','#f4cc8b']))
    }
   }
   for(let i=0;i<8;i++){
    const a=i*pi/4,w=i%2?30:46
    const pt=(u,v)=>[Math.round(sin(a)*u+cos(a)*v),Math.round((cos(a)*u-sin(a)*v)*1.28)]
    p('#cb9054',...pt(6,0),...pt(15,-10),...pt(w,0),...pt(15,10))
    p('#fddd96',...pt(6,0),...pt(15,-10),...pt(w,0))
   }
   oval(0,0,12,15,'#ce9154');oval(0,0,9,12,'#ffe0a1')
   p('#a17452',0,-8,6,0,0,8,-6,0)
   for(let i=0;i<56;i++)r(ri(112)-56,ri(144)-72,ri(5)+1,2,'#db9d5866')
  })
 }
 function pennant(x){
  at(x,40,()=>{
   r(-27,-5,54,6,deep);r(-26,-4,52,2,butter)
   p('#321d51',-22,0,23,0,23,74,0,96,-22,74)
   p('#682d86',-20,0,21,0,21,72,0,91,-20,72)
   p('#9545a9',-14,0,0,0,0,86,-14,71)
   for(const d of [-1,1]){
    r(d*17,0,2,70,gold)
    for(let j=0;j<18;j++)r(d*(17-j),69+j,2,3,gold)
    r(d*13-2,0,5,9,'#401d60')
   }
   p(gold,0,14,5,32,15,40,5,47,0,63,-5,47,-15,40,-5,32)
   p('#fffaaf',0,14,0,63,-5,47,-15,40,-5,32)
   p('#7c337d',0,29,6,40,0,50,-6,40)
   glint(0,40,3,butter)
  })
 }
 function castle(){
  const left=LEFT*2,wide=MAPW*2
  masonry(left,0,wide,198,14)
  r(left,0,wide,198,'#30284b40')
  for(const j of [8,122,178]){
   r(left,j,wide,17,'#322c4f');masonry(left,j,wide,11,11)
  }
  for(let x=left;x<RIGHT*2;x+=42){
   masonry(x,0,30,24,12)
   r(x,24,30,5,'#211e3a61')
  }
  for(const x of [-160,-52,32,195,273,751,829,992,1076,1184]){
   p(deep,x-16,104,x-16,63,x,41,x+16,63,x+16,104)
   p('#f2a04f',x-10,99,x-10,64,x,51,x+10,64,x+10,99)
   r(x-2,52,4,49,deep);r(x-12,73,24,4,deep);r(x-20,103,40,5,'#afa0a1')
   halo(x,80,41,'#ffb2443d')
   ivy(x+21,24,23+ri(22))
  }
  for(let i=0;i<4;i++)r(left,198+i*7,wide,7,'#281d4c'+['56','3a','27','16'][i])
  for(const x of [-106,108,368,656,916,1130]){
   shadow(x+12,207,66,12)
   masonry(x-44,0,88,208,15)
   r(x+22,0,22,204,'#30213f71');r(x-42,0,9,204,'#ffeebe45')
   r(x+44,0,11,194,'#22193867')
   for(let y of [0,22,154,193]){
    r(x-51,y,102,21,'#312643');masonry(x-50,y,100,15,15)
    r(x-49,y,98,3,'#dec6ac')
   }
   pennant(x)
   for(const d of [-1,1]){ivy(x+d*40,35,24+ri(39));ivy(x+d*44,166,16)}
  }
  // Radial arch stones surrounding the portcullis.
  for(let k=0;k<3;k++){
   const radius=[89,81,69][k],c=[deep,'#ba9984',deep][k]
   oval(512,112,radius,radius,c);r(512-radius,112,2*radius+1,85,c)
  }
  for(const x of [427,579])masonry(x,110,19,87,15,true)
  for(let i=0;i<17;i++){
   const a=pi+i*pi/17,b=a+pi/17-.016
   function wedge(w,n,c){
    const pt=(t,v)=>[Math.round(512+cos(t)*v),Math.round(112+sin(t)*v)]
    p(c,...pt(a,w),...pt(b,w),...pt(b,n),...pt(a,n))
   }
   wedge(87,68,'#6f4d54');wedge(85,69,'#d59c71');wedge(84,81,'#ffe299');wedge(72,69,'#f6c387')
  }
  p(deep,494,19,530,19,525,46,512,58,499,46)
  p(gold,498,22,526,22,522,44,512,54,502,44)
  p('#ae563b',512,25,521,36,512,48,503,36)
  glint(512,36,6,snow)
  // Sunlit passage behind the rising gate.
  halo(512,167,65,'#ffaf4544')
  for(let j=0;j<7;j++){
   const w=11+j*8,y=143+j*8
   r(512-w,y,w*2,8,'#604b60');r(512-w,y,w*2,3,'#ac857b')
  }
  for(let x=left;x<RIGHT*2;x+=11)if(Math.abs(512-x)>92){
   const y=ri(14)+212
   if(ri(4)===1)rock(x,y,4+ri(7))
   else tuft(x,y,true)
  }
 }

 const backgrounds:HTMLCanvasElement[]=[]
 function build(bx,banks){
  if(backgrounds[room]){
   terrain.getContext('2d').drawImage(backgrounds[room],0,0);atmosphere.use(backgrounds[room])
   return
  }
  const prev=g
  g=terrain.getContext('2d')
  // Paint in quest coordinates, with the extra ground at both sides.
  g.save();g.translate(PAD*2,0)
  seed=6131+room*394
  if(room===3){
   keep.hall()
  }else{
  ground(bx)
  if(room<2)northRoad()
  else{
   castle()
   const {trees,bushes}=groves[room]
   const objects=trees.map(([x,y,s])=>({y,paint:()=>atmosphere.cast(x*2,y*2,()=>tree(x*2,y*2,s))}))
   for(const [x,y,s] of bushes)objects.push({y,paint:()=>shrub(x*2,y*2,s)})
   objects.sort((a,b)=>a.y-b.y).forEach(o=>o.paint())
  }
  }
  // Soft perimeter shade, keeping the walkable area bright.
  const shade=g.createRadialGradient(512,levelHeight,215,512,levelHeight,levelHeight+430)
  shade.addColorStop(0,'#18184000')
  shade.addColorStop(1,room===1?'#12123b70':'#22153d3c')
  r(LEFT*2,0,MAPW*2,levelHeight*2,shade)
  g.restore();atmosphere.finish(terrain)
  const cache=document.createElement('canvas')
  cache.width=terrain.width;cache.height=terrain.height
  cache.getContext('2d').drawImage(terrain,0,0)
  cache.river=terrain.river;atmosphere.use(cache);backgrounds[room]=cache
  g=prev
 }
 function flag(x,y,tone){
  r(x-2,y,5,54,deep);r(x-1,y,2,53,cedar);oval(x,y,4,4,wood);oval(x,y-1,3,3,gold)
  for(let j=0;j<39;j++){
   const dy=Math.round(3*sin(time*4-j*.16)),h=27-Math.floor(j*.47)
   r(x+3+j,y+4+dy,1,h,tone);r(x+3+j,y+5+dy,1,2,butter)
   r(x+3+j,y+3+h+dy,1,1,honey)
   if(j>=6&&j<21)r(x+3+j,y+15+dy-Math.floor((7-Math.abs(13-j))*.8),1,1+Math.floor((7-Math.abs(13-j))*1.6),gold)
  }
 }
 function water(){
  for(let i=0;i<117;i++){
   const x=LEFT*2+(time*36+i*106.5)%(MAPW*2),y=501+(i*51)%76
   if(Math.abs(x-512)<66)continue
   const s=sin(time*3+i)
   r(x,y,7+s*5,1,i%2?'#a3f7dc':'#60dff6')
   if(i%3===0)r(x-4,y+2,6,1,'#88e7d8')
   if(i%7===0&&s>.65)glint(x,y,Math.round(s*4),snow)
  }
 }
 function smoke(){
  for(const [x,y] of trailHomes)for(let j=0;j<6;j++){
   const t=(time*.35+j/6)%1
   g.globalAlpha=(1-t)*.45
   oval(x*2+44+sin(t*8)*5+t*12,y*2-158-t*64,5+Math.floor(t*8),5+Math.floor(t*6),'#fff7da')
  }
  g.globalAlpha=1
 }
 function potion(){
  at(352,629+sin(time*3)*4,()=>{
   halo(0,0,58,'#6cfafaab')
   oval(0,0,17,19,deep);oval(0,0,15,17,'#b5fff3');oval(0,0,13,15,'#3685ac')
   oval(0,3,12,11,'#9c2363');oval(0,1,12,9,'#f32659');oval(0,-2,12,4,'#ff7c72')
   r(-7,-26,14,11,wood);r(-5,-25,10,9,cedar);r(-5,-25,8,2,butter)
   r(-10,-18,20,5,'#7adfee');r(-9,-18,18,2,snow)
   glint(-9,-5,4);r(7,3,2,5,'#eea0aa')
   for(let j=0;j<5;j++)glint(cos(time+j*5)*29,sin(time*1.3+j*4)*24,2,'#b5fff9')
  })
 }
 function portcullis(open){
  g.save();g.beginPath();g.rect(450,112,124,82);g.arc(512,112,62,pi,pi*2);g.clip()
  at(0,-open*161,()=>{
   for(let i=0;i<10;i++){
    const x=448+13*i
    r(x,40,12,155,bark);r(x+1,41,3,153,'#cf7139');r(x+6,44,3,150,'#a54b2e')
   }
   for(const j of [82,139,179]){
    r(445,j,134,12,deep);r(445,j,134,3,'#947781')
    for(let i=0;i<10;i++){oval(454+i*13,j+6,3,3,'#b17b45');r(453+i*13,j+4,3,2,butter)}
   }
   p(deep,512,86,538,106,532,140,512,155,492,140,486,106)
   p(gold,512,91,534,108,527,138,512,150,497,138,490,108)
   p('#c26832',512,96,529,110,523,134,512,144,501,134,495,110)
   oval(512,115,7,7,deep);p(deep,512,112,518,133,506,133)
  })
  g.restore()
  for(const x of [417,607]){
   r(x-4,139,9,33,deep);r(x-2,144,4,26,cedar)
   r(x-10,137,21,9,deep);r(x-10,139,20,3,gold)
   halo(x,132,48,'#ff771c99')
   for(let j=0;j<9;j++){
    const f=(time*1.3+j/9)%1
    oval(x+sin(time*10+j)*f*7,134-f*22,Math.round(9-f*8),Math.round(8-f*6),'#ff5a26')
   }
   oval(x,131,5,9,'#ffba36');oval(x-1,134,3,6,'#fff7a1')
  }
 }
 function animate(gate){
  g.save();g.scale(.5,.5)
  if(room===3){keep.firelight();g.restore();return}
  if(room!==2)water()
  if(room===0)smoke()
  if(room<2){flag(442,82,'#a03158');flag(582,82,'#4552b6')}
  if(room===1)potion()
  if(room===2)portcullis(gate)
  for(const [j,x,y] of [[0,214,409],[1,841,234],[2,555,368]]){
   const a=time*1.3+j*4
   const u=x+sin(a)*22,v=y+cos(a*1.7)*8+sin(a*3)*4
   const wing=2+Math.round(sin(a*13)*2)
   for(const side of [-1,1]){
    const k=u+side*(wing+1)
    r(Math.min(k,u),v-1,wing+1,2,room===1?'#5adacc':'#ffe68a')
    r(k-1,v-2,3,4,deep)
    r(k-1,v-3,3,4,room===1?'#87fef9':j===1?'#ffd868':'#fffaf1')
   }
   r(u,v-1,1,4,deep)
  }
  for(let j=0;j<25;j++){
   const t=(j*.473+time*.12)%1,x=LEFT*2+((j*157+t*46)%(MAPW*2))+sin(t*9+j)*10,y=j*83%355+30+t*155
   g.globalAlpha=sin(t*pi)*.88
   if(room===1)glint(x,y,2,'#b9ff8c')
   else{
    r(x,y,5,2,'#91bc36');r(x+2,y-1,3,2,'#ffe472')
   }
  }
  g.restore()
 }
 return {build,animate,masonry,at,halo,glint,crown,evergreen,rock,flower,fence,lamp,cottage,prop,spire}
})()
