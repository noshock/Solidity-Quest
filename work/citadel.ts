// Zenith, horizon, sun, shadow, surface and magic. Indices follow quest order.
const skies=[
 '171336 7253bf ffa894 285558 458568 76ffdb',
 '163169 45a5bf ffdab2 593957 aa6c60 72f6ff',
 '562769 f38498 ffd6a3 2e5458 519473 ffb4e3',
 '100d33 493387 ff795b 28264d 454273 ffaa56',
 '091940 1f808b 9dfce4 306180 5794ab 96ffc1',
 '733458 e79856 ffe79d 773e42 b97355 ffee8c',
 '224169 8cbace ffe3bb 4d4764 867391 97faff',
 '291744 99567d ffba92 453158 724d71 ffa7e6',
 '260f2d ba3434 ff992f 392536 653d46 ff9d4e',
 '17426d 5fa6ca fff4d3 386044 60905a ffe061',
 '3a2553 d56067 ffd889 6d3948 9d5550 fffca5',
 '13123e 364b9a 93fff0 212453 363979 78f9ed',
 '38336b b68ca6 ffe4ad 54476a 99879a ffffbb',
 '0c1936 245791 64cde5 182e51 32507a 78dfff',
 '361738 bf4c67 ffb584 5a314a 935469 99fff0',
 '273e82 b5b1f7 fffbfc 524c89 878cc2 ffe692',
 '141430 483463 ff995c 442949 774563 ffbd71',
 '44244e e48b42 ffffad 724437 bb7750 ffff81',
 '083759 2097af ffd586 59404a 9d6352 94ffde',
 '3b2045 b05b4a ffdf7a 462c3d 78494c ffc15d',
 '041839 086085 72e6ea 173557 286783 65ffe3',
 '38143c a64685 ffbc76 682d54 a04f6f ffdb70',
 '1c103d 883260 ffa251 39244f 61416b ffe872'
].map(row=>row.split(' ').map(c=>'#'+c))
function drawRealm(i,pal){
 const [deep,sky,light,base,tile,tone]=pal
 const sea=[1,18,20].includes(i),garden=[0,2,9].includes(i),wood=[1,5,16,18].includes(i)
 const cave=[8,13,16,20].includes(i),ice=i===4
 const sun=[173,273,76,309,167,264,139,84,207,269,110,193,216,91,104,282,196,246,160,273,95,170,212][i]
 const gradient=g.createLinearGradient(0,0,0,H)
 for(const [p,c] of [[0,deep],[.26,sky],[.38,light],[.45,sky],[1,deep]])gradient.addColorStop(p,c)
 r(0,0,W,trailHeight,gradient)
 const mist=g.createLinearGradient(0,228,0,trailHeight)
 mist.addColorStop(0,deep);mist.addColorStop(.5,sky);mist.addColorStop(1,deep)
 r(0,228,W,trailHeight-228,mist)
 for(let j=0;j<580;j++)r(ri(W),228+ri(284),sea?ri(31)+2:2,1,light+'80')
 for(let j=0;j<130;j++){
  const x=ri(W),y=ri(90)
  r(x,y,1,1,snow)
  if(j%11===0){r(x-1,y,3,1,snow);r(x,y-2,1,5,snow)}
 }
 if(!cave){
  const radius=i===0?29:i===22?38:18
  gleam(sun,62,2.6*radius,light)
  oval(sun,62,radius,radius,light);oval(sun,60,radius-3,radius-3,snow)
  if(i===3||i===11)oval(sun-5,58,16,16,deep)
  if(i!==3&&i!==11)for(let j=0;j<28;j++){
   const x=ri(W),y=22+ri(68)
   r(x,y,16+ri(70),2,light+'55');r(x+12,y-3,12+ri(24),3,light+'44')
  }
 }
 if(i===4)for(let x=0;x<W;x++){
  const y=43+sin(x*.036)*16+sin(x*.08)*6
  r(x,0,1,y,((x%12)<3?'#7effc53c':'#65f8e42b'));r(x,y-17,1,17,'#55eda95c');r(x,y-6,1,6,'#91ffc981')
 }
 for(let layer=0;layer<2;layer++){
  for(let x=-16;x<560;x+=15+ri(40)){
   const y=(sea?88:62)+ri(32)+layer*18,c=deep+(layer?'ad':'70')
   polygon(c,x-49,y+57,x,y,x+20,y+19,x+27,y+18,x+66,y+57)
   polygon(ice?snow+'bc':light+'40',x-27,y+32,x,y,x+12,y+14,x,y+8)
  }
 }
 if(i>=5&&!cave&&!sea&&i!==15)for(let x=0;x<W;x+=10+ri(16)){
  const y=72+ri(34),w=8+ri(18)
  r(x,y,w,126-y,deep);polygon(deep,x-1,y,x+w/2,y-8-ri(22),x+w+1,y)
  for(let j=0;j<6;j++)r(x+ri(w),y+ri(29),2,3,light+'ad')
 }
 if(cave)for(let x=0;x<W;x+=5+ri(10)){
  const y=ri(54)+8
  polygon(deep,x-22,0,x,y,x+15,0);polygon(base,x-8,0,x,y,x,0)
 }
 if(sea||i===8)r(0,93,W,H-93,(i===8?'#e84314':deep)+'97')
 for(let k=0;k<420;k++)r(ri(W),94+ri(H-94),2+ri(32),1,light+(k%3?'30':'81'))
 // The two banks and the gate feet share collision geometry across all quests.
 for(const [top,end] of [[105,171]]){
  const l=117,h=395
  r(l,top,h-l,end-top+5,ink)
  for(let x=l;x<h;x+=6){
   const n=13+ri(19)
   r(x,end,6,n,deep);r(x,end,4,n-3,base);r(x,end,1,n-8,tile)
   if(garden||ice){r(x,end,5,ri(17)+2,tile);r(x,end,2,ri(21),ice?snow:base)}
  }
  g.save();g.beginPath();g.rect(l,top,h-l,end-top);g.clip()
  r(l,top,h-l,end-top,base)
  if(garden||ice){
   r(l,top,h-l,end-top,tile)
   for(let j=0;j<(end-top)*9;j++){
    const x=l+ri(h-l),y=top+ri(end-top)
    r(x,y,ri(ice?26:6)+1,1,pick([base+'70',light+'66',deep+'4a']))
    if(!ice&&!ri(4)){r(x,y-2,1,3,base);r(x+2,y-3,1,3,base);if(!ri(3))r(x,y-3,3,2,i===2?tone:light)}
   }
  }else{
   const w=wood?54:i===3?31:21,ht=wood?7:i===3?16:11
   for(let y=top,j=0;y<end;y+=ht,j++)for(let x=l-(j%2)*Math.floor(w/2);x<h;x+=w){
    r(x,y,w-1,ht-1,tile);r(x,y+1,w-1,ht-2,deep+(ri(3)?'35':'50'))
    r(x+1,y+1,ri(w-2),1,light+'30')
    if(wood){r(x+3,y+3,1,1,ink);r(x+9,y+4,ri(39),1,base+'88')}
   }
  }
  if([5,6,7,10,12,16,17,21,22].includes(i)){
   const cloth=['#7a3354','#493672','#2e4362'][i%3]
   r(225,top,62,end-top,ink);r(227,top,58,end-top,cloth)
   for(const x of [229,281]){
    r(x,top,2,end-top,gold)
    for(let y=top+4;y<end;y+=11)r(x+(x<256?4:-3),y,1,4,light)
   }
   g.globalAlpha=.4
   for(let y=top+9;y<end;y+=36){
    for(let j=-16;j<=16;j++)for(const side of [-1,1])r(256+j,y+side*(16-Math.abs(j)),1,1,light)
    gem(256,y,6,tone)
   }
   g.globalAlpha=1
  }else if(garden){
   for(let y=top;y<end;y+=7){
    const x=256+Math.round(sin((y-225)*.035)*4)
    for(let j=-3;j<=3;j++){
     if(Math.abs(j)===3&&ri(3))continue
     r(x+j*8-4,y,7,6,pick(['#826889','#927891','#896f7d',i===9?'#be8d6e':'#8d8498']))
     r(x+j*8-4,y,7,1,'#fff8cd60')
    }
   }
  }else{
   r(230,top,52,end-top,deep+'50')
   for(const x of [229,282])r(x,top,1,end-top,tone+'a0')
   g.globalAlpha=.38
   for(let y=top+25;y<end;y+=92){
    ring(256,y,19,tone);ring(256,y,14,tone)
    for(let j=0;j<6;j++)gem(256+cos(j*1.047)*16,y+sin(j*1.047)*16,3,tone)
   }
   g.globalAlpha=1
  }
  for(const x of [l,h-11]){
   r(x,top,11,end-top,ink);r(x+2,top,7,end-top,tile)
   r(x+3,top,1,end-top,light)
  }
  g.restore()
  for(const y of [top,end]){r(l,y,h-l,2,base);r(l,y,h-l,1,light+'a9')}
 }
 const brass='#b56a43'
 function pillar(x,y,h,w=6){
  r(x-w,y-h,2*w+1,h,ink);r(x-w+2,y-h,2*w-3,h,tile)
  r(x-w+2,y-h,2,h,light+'a0');r(x+1,y-h,w-2,h,base)
  for(let j=14;j<h-6;j+=12)r(x-w+1,y-j,w*2-1,1,ink)
  for(const t of [y-h,y-7]){
   r(x-w-3,t,w*2+7,9,ink);r(x-w-2,t+1,w*2+5,6,base)
   r(x-w-2,t+1,w*2+5,2,gold);r(x-w,t+5,w*2,1,tile)
  }
 }
 function flag(x,y,c){
  r(x-1,y,3,110-y,ink);r(x,y,1,110-y,gold)
  polygon(ink,x+1,y,x+30,y+9,x+1,y+19);polygon(c,x+2,y+2,x+26,y+9,x+2,y+16)
  gem(x,y-2,3,tone)
 }
 function ring(x,y,rad,c=gold){
  for(let a=0;a<6.3;a+=.55/rad){r(x+cos(a)*rad-1,y+sin(a)*rad-1,3,3,ink)}
  for(let a=0;a<6.3;a+=.55/rad)r(x+cos(a)*rad,y+sin(a)*rad,1,1,c)
 }
 function roof(x,y,w,h){
  polygon(ink,x-w-3,y+2,x,y-h-4,x+w+3,y+2)
  polygon(base,x-w,y,x,y-h,x+w,y);polygon(tile,x-w,y,x,y-h,x-3,y)
  for(let j=0;j<h;j+=6){const d=Math.round(w*(1-j/h));r(x-d,y-j,d*2,1,light+'75')}
  r(x-w,y,w*2,2,gold);gem(x,y-h,4,tone)
 }
 function steps(x,w,n=5){
  for(let j=0;j<n;j++){r(x-w+j*4,109-j*4,2*w-8*j,5,ink);r(x-w+j*4,109-j*4,2*w-8*j,2,tile);r(x-w+4*j,109-j*4,2*w-8*j,1,light)}
 }
 function sails(x,y){
  r(x-1,y-59,3,58,ink)
  polygon(snow,x-3,y-55,x-27,y-11,x-3,y-11)
  polygon(light,x+2,y-45,x+22,y-14,x+2,y-9)
  polygon('#ad4157',x-31,y-8,x+29,y-8,x+19,y+1,x-23,y+1)
  r(x-30,y-9,60,2,ink);r(x-1,y-58,16,4,'#ff775b')
 }
 function wheel(x,y,size){
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6,dx=cos(a)*size,dy=sin(a)*size
   r(x+dx-4,y+dy-4,9,9,ink);r(x+dx-3,y+dy-3,7,7,brass)
   if(!(j%2))for(let k=0;k<=size;k++)r(x+cos(a)*k-2,y+sin(a)*k-2,4,4,brass)
  }
  for(const rad of [size-1,size-4,7])ring(x,y,rad)
  gem(x,y,5,tone)
 }
 function timepiece(x,y,size){
  oval(x,y,size,size,deep);ring(x,y,size);ring(x,y,size-4,brass)
  for(let j=0;j<12;j++){const a=j*Math.PI/6;r(x+cos(a)*(size-8)-1,y+sin(a)*(size-8)-1,3,3,snow)}
  r(x-1,y-13,2,14,gold);for(let j=0;j<11;j++)r(x-j,y-j*.55,2,2,gold)
  gem(x,y,3,tone)
 }
 function tower(x,h,w){
  pillar(x,110,h,w);roof(x,110-h,w+8,23)
  r(x-4,126-h,9,13,ink);r(x-2,127-h,5,10,gold);r(x,127-h,1,10,base)
 }
 function books(x,y){
  r(x-30,y,61,112-y,ink)
  for(let b=106;b-y>=15;b-=17){
   r(x-29,b,59,3,brass);r(x-29,b,59,1,gold)
   for(let a=x-27;a<x+26;a+=5){
    const n=8+ri(7)
    r(a,b-n,4,n,pick([sky,tile,'#c14f4c','#467a77','#a86d42','#8665ab']));r(a,b-n+2,4,1,light)
   }
  }
  r(x-32,y,65,4,brass);r(x-32,y,65,1,gold)
 }
 // Distinct skyline and focal landmark for every contract.
 switch(i){
 case 0:
  for(const x of [19,35,58,90,117,225,254,280,300,322,344,421,474])islePine(x,110,35+ri(41),pick([base,deep,tile]))
  for(const x of [97,251])flag(x,63,'#91428b')
  break
 case 1:
  sails(216,96);sails(76,103)
  for(const x of [108,310]){
   polygon(ink,x-17,110,x-9,48,x+9,48,x+17,110)
   for(let j=0;j<5;j++)r(x-8-j,51+11*j,17+2*j,11,j%2?snow:'#ba4553')
   r(x-10,38,21,14,ink);r(x-8,39,17,12,gold);roof(x,39,14,12);gleam(x,45,23,gold)
  }
  break
 case 2:
  for(const x of [22,51,104,144,287,325,418,476]){
   r(x-5,63,11,47,ink);r(x-3,64,4,46,'#904858')
   for(let j=0;j<25;j++){
    const a=x+ri(47)-23,b=86-ri(31)
    oval(a,b,13,10,base);oval(a,b-3,13,9,pick(['#c04f88','#e76f9f','#ff9aaa']));r(a-9,b-10,9,3,'#ffd1c2')
   }
  }
  for(let j=-2;j<=2;j++){const h=29-8*Math.abs(j);gem(217+j*14,105-h,h,j===0?tone:'#91fffc')}
  steps(217,48,3);break
 case 3:
  for(let j=0;j<16;j++){const x=88+13*j,y=106-j*4;r(x,y,21,9,ink);r(x,y,21,4,tile);r(x,y,21,1,tone)}
  for(const x of [39,83,316,339]){pillar(x,110,39);gem(x,58,10,tone)}
  for(let j=0;j<92;j++){r(246+j,44-j*.43,2,3,light+'88');r(247+j,42-j*.43,1,1,snow)}
  gleam(246,44,24,tone);gem(246,44,8,tone);break
 case 4:
  for(const x of [34,74,284,310,339,416,481])islePine(x,111,46+ri(25),'#4c829a')
  for(const rad of [23,31])ring(210,76,rad)
  for(let j=0;j<8;j++)gem(210+31*cos(j*.7854),76+31*sin(j*.7854),3,tone)
  gem(210,76,12,tone);steps(210,42);break
 case 5:
  for(const x of [42,107,304])books(x,51+ri(26))
  r(149,83,112,29,ink);r(151,85,108,6,brass)
  for(const x of [157,229]){r(x,54,24,34,brass);r(x+2,56,20,29,snow);for(let k=0;k<5;k++)r(x+4,60+k*4,10+ri(8),1,base)}
  for(let j=0;j<27;j++)r(194+j,78-j,6,11,j<9?ink:tone)
  break
 case 6:
  for(const x of [29,83,158,264,319])pillar(x,111,61,9)
  r(13,42,324,10,base);r(13,42,324,2,gold);roof(211,43,85,28)
  for(const x of [56,211,291]){
   polygon(ink,x-15,49,x+15,49,x+15,80,x,95,x-15,80)
   polygon('#3f437d',x-13,50,x+13,50,x+13,79,x,91,x-13,79)
   gem(x,69,10,tone)
  }
  break
 case 7:
  for(const x of [61,310])tower(x,48,15)
  r(139,42,110,68,base);roof(194,43,67,28)
  oval(194,77,35,32,ink);r(159,76,71,35,ink)
  for(let x=-30;x<=30;x+=6){
   const y=Math.floor(79-Math.sqrt(32*32-x*x))
   r(192+x,y,5,110-y,brass);r(192+x,y,1,110-y,light)
  }
  for(const x of [162,198])for(const y of [70,88])r(x,y,29,4,ink)
  r(192,48,4,56,ink);ring(194,78,15);gem(194,78,9,tone);steps(194,51,3);break
 case 8:
  for(const x of [49,155,281]){
   r(x-28,54,57,56,ink);r(x-15,0,31,64,base);r(x-26,56,53,54,tile)
   oval(x,88,19,19,deep);r(x-19,88,39,20,deep)
   for(let j=0;j<7;j++){const p=x-14+j*5;polygon('#ff6326',p-5,108,p,76+ri(19),p+5,108)}
   r(x-16,99,33,7,light);gleam(x,96,33,'#ff6125')
  }
  for(const x of [103,220,334]){r(x-16,85,32,9,ink);r(x-8,94,16,13,ink);r(x-16,85,32,2,snow);r(x-14,105,28,5,ink)}
  break
 case 9:
 case 21:
  for(const x of (i===9?[49,156,304]:[48,130,218,307])){
   const c=pick(i===9?['#c63450','#44418c']:['#ef6c5a','#3a978f','#a74183'])
   r(x-24,67,49,43,ink);r(x-21,70,43,35,base)
   for(let j=0;j<7;j++){
    const a=x-28+j*8
    polygon(j%2?c:snow,x,41,a,71,a+8,71);oval(a+4,70,4,5,j%2?c:snow)
    if(i===21){oval(a+4,99-ri(3),4,4,pick([tone,light,gold]));r(a,104,8,7,brass)}
   }
   if(i===9){r(x-10,75,21,35,ink);flag(x+31,44,c)}
   else r(x-14,79,29,8,brass)
  }
  if(i===9)for(let x=15;x<354;x+=12){r(x,98,5,13,ink);r(x,100,13,3,snow)}
  break
 case 10:
  for(const x of [62,216,310]){
   const y=x===216?37:55
   for(const p of [x-23,x+23])pillar(p,111,112-y)
   roof(x,y,38,31)
   r(x-1,y,3,15,ink);oval(x,y+29,14,17,brass);r(x-14,y+26,29,13,brass);oval(x,y+42,4,5,gold)
   r(x-17,y+36,35,6,gold);r(x-9,y+20,4,15,light);r(x-16,y+37,30,1,snow)
  }break
 case 11:
  for(const x of [37,78,129,260,304,340]){
   const h=29+ri(29)
   pillar(x,110,h,5);gem(x,95-h,10,tone)
  }
  for(const n of [14,27,38])ring(194,70,n,tone)
  for(let j=0;j<6;j++)gem(194+cos(j*1.047)*27,70+sin(j*1.047)*27,4,tone)
  gem(194,70,8,tone);steps(194,41,3);break
 case 12:
  for(const x of [23,65,119,292,336])pillar(x,111,74,9)
  pillar(206,109,54,4);r(154,50,105,4,ink);r(155,50,103,2,gold);gem(206,50,9,tone)
  for(const x of [164,248]){
   for(let j=0;j<33;j++)for(const a of [-1,1])r(x+a*j*.48,53+j,2,2,gold)
   polygon(brass,x-19,85,x+20,85,x+10,95,x-9,95);r(x-19,84,39,3,light)
  }
  steps(206,40);break
 case 13:
 case 20:
  for(let x=20;x<354;x+=14){
   const h=12+ri(34)+Math.round((cos(x*.05)+1)*12)
   if(i===13){
    gem(x,109-h/2,h/2,pick([sky,tone,'#a689ff']));gleam(x,106-h/2,21,tone)
   }else{
    for(let j=0;j<h;j++)r(x+sin(j*.13+x)*4,109-j,3,2,j%7===0?tone:'#228f92')
   }
  }
  if(i===20){
   oval(207,75,41,41,deep);ring(207,75,39);wheel(207,75,28);steps(207,50,3)
  }break
 case 14:case 19:
  for(const x of [26,99,271,343])pillar(x,110,48+ri(27))
  for(const x of [65,147,245,308])wheel(x,78+ri(11),i===14?19:25)
  if(i===19)timepiece(194,65,34)
  else{r(155,90,83,20,ink);r(157,92,79,6,brass);gem(195,67,18,tone);gleam(195,67,32,tone)}
  break
 case 15:
  for(const x of [32,91,201,333])tower(x,x===201?75:42,14)
  for(let j=0;j<52;j++)oval(ri(W),94+ri(14),15+ri(16),5+ri(7),pick(['#bdb5ef','#fff3d8','#dfd8ff']))
  ring(201,68,27);gem(201,68,13,tone);gleam(201,68,29,tone);break
 case 16:
  for(let j=0;j<5;j++)books(47+j*68,31+ri(12))
  for(const x of [81,217,284]){r(x,0,1,65,gold);gem(x,66,10,light);gleam(x,66,26,gold)}
  break
 case 17:
  steps(188,114,14)
  for(const x of [51,112,188,266,331]){
   const y=x===188?46:85
   for(let j=0;j<48;j++)oval(x+ri(42)-21,y+ri(19)-10,4,2,pick([brass,gold,light]))
   r(x-19,y-12,39,25,ink);r(x-17,y-10,35,21,brass);r(x-17,y-2,35,3,gold)
   for(const d of [-14,11])r(x+d,y-10,3,21,gold)
   gem(x,y,5,tone)
  }break
 case 18:
  for(const x of [51,184,309,457])sails(x,99)
  for(const x of [85,106,277,328])for(let j=0;j<(x===85?2:1);j++){
   const y=89-21*j;r(x,y,22,22,ink);r(x+2,y+2,18,18,brass)
   for(let a=2;a<20;a++){r(x+a,y+a,2,2,light);r(x+21-a,y+a,2,2,light)}
  }
  break
 case 22:
  for(const x of [31,84,138,282,333,419,467])tower(x,42+ri(31),13)
  steps(210,74,7);ring(210,62,34)
  polygon(ink,185,49,201,58,210,38,220,58,235,49,229,80,191,80)
  polygon(gold,188,53,202,61,210,43,219,61,232,53,227,78,193,78)
  r(193,73,35,3,brass);gem(210,66,8,'#f33d6f');gleam(210,64,32,tone)
 }
 paintDistrict(i,pal,{pillar,roof,ring,sails,wheel,timepiece,tower,books})
 for(const x of [232,280]){shadow(x,145,11,4);pillar(x,144,38)}
 for(let x=-24;x<=24;x++){
  const y=110-Math.sqrt(24*24-x*x)
  r(256+x,y,2,9,ink);r(256+x,y+1,2,4,tile);r(256+x,y+2,2,1,tone)
 }
 gem(256,94,9,tone)
 for(const x of [232,280])for(const y of [166,231]){r(x-4,y-16,9,19,ink);r(x-3,y-15,7,16,base);r(x-3,y-13,7,3,gold)}
}
function animateRealm(i,tone){
 animateDistrict(i,tone)
 const falling=[2,4,9,15,20].includes(i),fire=[8,14,22].includes(i)
 for(let j=0;j<32;j++){
  const x=(j*79+time*(fire?4:11)+sin(time+j)*6+8)%W
  const y=(j*47+time*(falling?17:fire?-29:-6)%trailHeight+trailHeight)%trailHeight
  r(x,y,falling?3:1,fire?3:2,j%3?tone:snow)
 }
 if(i===3||i===0){
  const t=(time*.34)%1
  for(let j=0;j<19;j++)r(360-t*300+j*2,t*125-j,2,1,j<4?snow:tone+'80')
 }
 if(i===16)for(let j=0;j<4;j++){
  const x=42+j*76,y=73+sin(time*1.5+j)*7
  r(x-8,y,17,5,'#bf514a');r(x-7,y-2,15,5,snow);r(x,y-2,1,6,ink)
 }
 // A restored island keeps its fireworks and illuminated gateway on revisits.
 if(isleReady()){
  for(let j=0;j<3;j++){
   const t=(time*.42+j/3)%1,x=60+((i*53+j*127)%270),y=38+(j*23+i*13)%46
   for(let n=0;n<12;n++){
    const a=n*Math.PI/6+i
    r(x+cos(a)*t*31,y+sin(a)*t*26+t*t*13,2,2,(n%2?tone:snow)+(t>.75?'55':'e8'))
   }
  }
  for(const x of [232,280])for(const y of [166,231]){gleam(x,y-15,14,tone);gem(x,y-17,4,tone)}
  for(let j=0;j<3;j++)gem(238+18*j,80-8*(j%2)+sin(time*2+j)*2,4,tone)
 }
}
