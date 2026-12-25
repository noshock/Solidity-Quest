// Each landing has its own footprint. Register solid objects with the drawing
// that places them so keyboard and click travel use the same clearances.
function paintDistrict(i,pal,kit){
 const [deep,sky,light,base,tile,tone]=pal
 const {pillar,roof,ring,sails,wheel,timepiece,tower,books}=kit
 const block=(x,y,w,h)=>islandSolids[i].push([x,y,w,h])
 const forest=[0,2,9].includes(i),port=[1,18].includes(i)
 const study=i===5||i===16,wood=study||port||i===14
 const dark='#281b35',oak='#713933',caramel='#c17139',honey='#ffc46b',jade='#1a5261'
 function at(x,y,fn){g.save();g.translate(x,y);fn();g.restore()}
 function border(x,y,w,h,c){
  r(x,y,w,h,dark);r(x+2,y+2,w-4,h-4,c);r(x+2,y+2,w-4,1,'#fff0ae80')
 }
 function medallion(x,y,radius,c,trim,points){
  for(const [k,color] of [[0,dark],[2,trim],[3,c],[6,trim],[7,c]])oval(x,y,radius-k,Math.round((radius-k)*.73),color)
  for(let n=0;n<points*2;n++){
   const a=n*Math.PI/points,b=a+Math.PI/points,d=a-Math.PI/points
   const size=(radius-9)*(n%2?.55:1)
   const tx=x+cos(a)*size,ty=y+sin(a)*size*.73
   for(const q of [b,d])polygon(q===b?trim:'#ffe09466',x,y,tx,ty,x+cos(q)*radius*.24,y+sin(q)*radius*.175)
   if(n%2)oval(x+cos(a)*(radius-11),y+sin(a)*(radius-11)*.73,1,1,trim)
  }
  oval(x,y,5,4,c);gem(x,y,3,trim)
 }
 function greens(x,y,w,colors){
  for(let j=0;j<w*1.25;j++){
   const a=x+ri(w)-w/2,b=y-ri(9),d=3+ri(5)
   oval(a,b,d+1,d,dark);oval(a,b-2,d,d,colors[0]);oval(a-1,b-4,d-1,d-2,colors[1])
   r(a-2,b-d-2,3,1,colors[2])
   if(!ri(5))r(a,b-4,2,2,light)
  }
 }
 function planter(x,y,n=1){
  block(x-9,y-10,18,12);shadow(x,y,15,4)
  polygon(dark,x-10,y-16,x+11,y-16,x+7,y+1,x-7,y+1)
  polygon('#b2583d',x-8,y-14,x+9,y-14,x+5,y-1,x-5,y-1)
  r(x-6,y-12,3,9,caramel);border(x-12,y-18,25,8,caramel)
  for(let j=0;j<18;j++){
   const a=x+ri(36)-18,b=y-22-ri(23*n)
   polygon(dark,x,y-14,a-5,b+6,a,b-4,a+5,b+5)
   polygon(pick(['#226052','#339267','#5ab563']),x,y-15,a-3,b+5,a,b-2,a+4,b+5)
   r(a-1,b,2,6,'#a3d76b')
  }
 }
 function flames(x,y){
  r(x-3,y,7,2,dark);r(x-2,y-8,5,8,honey);r(x-1,y-8,2,7,snow)
  gleam(x,y-10,17,'#ff952b');oval(x,y-11,2,4,gold);r(x,y-13,1,5,snow)
 }
 function stack(x,y,n){
  for(let j=0;j<n;j++){
   const a=x+ri(5)-2,b=y-5*j
   r(a,b-5,17,6,dark);r(a+1,b-5,16,5,pick(['#be4a43','#387678','#754385','#4370a4']))
   r(a+4,b-4,12,3,'#ffd992');r(a+2,b-4,1,3,honey)
  }
 }
 function desk(x,y){
  block(x-41,y-25,82,26)
  shadow(x,y,50,8)
  border(x-39,y-36,78,37,oak)
  for(const a of [x-36,x+6]){
   border(a,y-20,30,17,caramel);r(a+3,y-16,24,10,oak);r(a+13,y-14,4,3,gold)
  }
  border(x-44,y-40,88,22,caramel)
  r(x-41,y-24,82,3,oak)
  for(let j=0;j<2;j++){
   const a=x-11+j*13
   r(a-1,y-36,14,13,dark);r(a,y-37,12,12,snow)
   for(let k=0;k<4;k++)r(a+2,y-35+2*k,5+ri(5),1,brass)
  }
  stack(x-35,y-28,3);flames(x-37,y-34)
  oval(x+25,y-29,6,4,dark);r(x+22,y-32,7,2,jade)
  polygon('#fff0d8',x+25,y-32,x+30,y-47,x+41,y-54,x+37,y-42)
  for(let j=0;j<21;j++)r(x+25+j*.7,y-32-j,1,1,honey)
 }
 const brass='#b87739'
 function globe(x,y){
  shadow(x,y,31,7);block(x-20,y-27,40,28)
  border(x-19,y-8,39,10,oak);border(x-6,y-28,13,24,caramel)
  ring(x,y-40,27,honey);oval(x,y-40,22,22,dark);oval(x,y-40,20,20,'#186174')
  oval(x-4,y-43,16,16,'#2b96a0')
  for(let k=0;k<28;k++){
   const a=k%2?x-9+ri(10):x+4+ri(9),b=y-40+(k%2?-11:1)+ri(12)
   oval(a,b,2+ri(3),2,pick(['#83a963','#d7c672','#9bbc6f']))
  }
  for(let j=-23;j<=23;j++)r(x+j,y-40-j*.37,1,2,honey)
  oval(x-10,y-52,4,2,'#eeffffad');gem(x,y-69,4,gold)
 }
 function panel(x,y,w,h){
  border(x,y,w,h,oak)
  for(let a=x+5;a<x+w-4;a+=8)r(a,y+3,1,h-6,dark+'80')
  r(x+2,y+h-6,w-4,2,caramel)
 }
 function windowArch(x,y,h){
  const t=y-h+19
  for(let j=0;j<3;j++){
   const c=[dark,caramel,dark][j],d=24-j*2
   oval(x,t,d,d,c);r(x-d,t,2*d+1,y-t,c)
  }
  const skybox=g.createLinearGradient(0,t-18,0,y)
  for(const [p,c] of [[0,'#5364a6'],[.42,'#fa9188'],[.75,'#ffe48d'],[1,'#f87c58']])skybox.addColorStop(p,c)
  oval(x,t,17,17,skybox);r(x-17,t,35,y-t-4,skybox)
  for(let k=0;k<9;k++){
   const a=x-16+4*k,b=y-6-ri(13)
   r(a,b,4,y-4-b,'#955074');polygon('#955074',a,b,a+2,b-6,a+4,b)
  }
  for(const a of [x-7,x+6]){r(a,t-15,2,y-t+14,oak);r(a,t-15,1,y-t+14,honey)}
  for(let j=t;j<y-4;j+=23)r(x-17,j,35,2,oak)
  border(x-26,y-4,53,8,caramel);gem(x,t,5,snow);gleam(x,t+17,38,'#ffb557')
 }
 function shelf(x,y,rows){
  const top=y-rows*15-10
  panel(x-34,top,69,y-top);r(x-29,top+3,59,y-top-10,dark)
  for(let j=0;j<rows;j++){
   const b=y-7-j*15
   for(let a=x-28;a<x+26;){
    const w=3+ri(4),h=6+ri(8)
    r(a,b-h,w-1,h,pick(['#275969','#d46145','#3e947d','#98533c','#ad823e','#735197','#85405e']))
    r(a,b-h+2,w-1,1,honey);r(a,b-h,1,h,'#ffdab047')
    a+=w
   }
   r(x-30,b,61,3,oak);r(x-30,b,61,1,caramel)
  }
  border(x-36,top-4,73,8,caramel)
 }
 function sofa(x,y){
  block(x-35,y-26,70,28);shadow(x,y,45,7)
  border(x-35,y-38,70,34,oak);border(x-32,y-36,64,29,'#903052')
  for(const a of [x-26,x+1]){
   border(a,y-21,26,16,'#c4485e')
   r(a+4,y-18,19,3,'#f57769')
   border(a+5,y-30,14,12,a<x?'#e49b56':'#358b82')
  }
  for(const a of [x-36,x+27]){border(a,y-24,10,25,caramel);r(a+2,y-20,6,13,oak)}
 }
 function stand(x,y,c){
  block(x-26,y-34,52,37);shadow(x,y,37,7)
  panel(x-28,y-37,57,36);r(x-24,y-36,49,23,dark)
  for(let k=0;k<7;k++){
   const a=x-31+9*k,col=k%2?snow:c
   polygon(col,a,y-31,a+9,y-31,x+19+(k-6)*6,y-53,x+13+(k-6)*6,y-53)
   oval(a+4,y-31,4,5,col)
   for(let n=0;n<4;n++)oval(a+3+ri(5),y-16-ri(5),3,3,pick([honey,c,'#89ca6d']))
  }
  r(x-31,y-13,63,4,caramel)
 }
 // Wide landings open into offset terraces instead of a strip down the middle.
 const margins=[[40,67],[92,54],[28,50],[78,43],[34,51],[0,0],[22,20],[47,25],[22,44],[42,36],[63,54],[51,67],[26,18],[49,37],[28,56],[68,49],[0,0],[28,19],[41,96],[54,58],[47,53],[25,24],[36,36]]
 const [l,margin]=margins[i],h=W-margin
 block(0,225,l,287);block(h,225,margin,287)
 const turf=forest||i===4
 for(const x of [0,h]){
  const span=x?margin:l
  if(!span)continue
  for(let k=0;k<100;k++){
   const a=x+ri(span),y=202+ri(300)
   if(port||i===20||i===8)r(a,y,ri(23)+2,2,light+'83')
   else if(!turf)oval(a,y,5+ri(24),2+ri(6),light+'26')
  }
 }
 r(l,225,h-l,287,dark)
 g.save();g.beginPath();g.rect(l+2,227,h-l-4,255);g.clip()
 if(turf){
  r(l,225,h-l,260,tile)
  for(let k=0;k<2800;k++){
   const a=l+ri(h-l),b=225+ri(260)
   r(a,b,2+ri(7),1,pick([base+'aa',deep+'44',light+'75']))
   if(k%9===0){r(a,b-3,1,3,base);r(a+2,b-2,1,2,base);r(a-1,b-4,3,1,k%2?light:tone)}
  }
  for(let y=225;y<485;y+=4){
   const x=256+15*sin((y-225)*.029)
   for(let dx=-36;dx<=36;dx+=8){
    if(Math.abs(dx)>28&&ri(3))continue
    r(x+dx,y,8,4,pick(i===4?['#9bc7d0','#72aabe']:['#ba8d70','#ca9e75','#d8af82']))
    r(x+dx,y,6,1,light+'77')
   }
  }
 }else{
  const tw=wood?51:26,th=wood?8:14
  r(l,225,h-l,260,study?'#492435':base)
  for(let y=225;y<486;y+=th){
   for(let x=l-ri(tw);x<h;x+=tw){
    const color=study?pick(['#904935','#985039','#a9563a','#894635','#8e4530']):tile
    r(x,y,tw-1,th-1,color);r(x,y,tw-1,1,light+'51')
    r(x,y+1,tw-1,th-2,deep+(ri(3)?'2b':'44'))
    if(wood){r(x+3,y+2,1,1,dark);r(x+8,y+ri(4)+2,ri(35),1,dark+'44')}
   }
  }
 }
 const rug=['#375475','#57416d','#6b2f4b','#27586b'][i%4]
 if(study){
  border(77,330,359,91,dark);r(80,333,353,85,'#622747')
  for(const y of [337,412])r(82,y,349,2,'#bf7750')
  for(let x=90;x<429;x+=15){r(x,343,7,1,honey);r(x,407,7,1,honey)}
  if(i===5){
   medallion(256,369,78,'#214358','#cb9058',8)
   oval(256,369,26,19,'#164052');oval(256,369,25,18,'#346175');oval(256,369,22,16,'#174055')
  }else{
   for(let j=0;j<4;j++)ring(256,375,21+10*j,'#dfac8799')
   for(let j=0;j<8;j++)gem(256+cos(.7854*j)*40,375+sin(.7854*j)*40,5,light)
  }
 }else if(port){
  for(const y of [255,422])for(const a of [l+25,h-93]){r(a,y,66,5,oak);r(a,y,66,1,honey)}
  for(let j=0;j<5;j++){
   const y=288+j*40
   polygon('#ffffdd42',246,y,256,y-7,266,y,256,y-4)
  }
 }else if([3,11,13,15,20].includes(i)){
  // Constellations in the stone, with unique routes between each set of stars.
  for(let j=0;j<4;j++){
   let a=197+ri(116),b=250+ri(189)
   for(let k=0;k<7;k++){
    const x=188+ri(134),y=251+ri(196)
    for(let p=0;p<1;p+=.007)r(a+(x-a)*p,b+(y-b)*p,1,1,tone+'24')
    a=x;b=y
    oval(x,y,2,2,tone+'90');r(x-3,y,7,1,light);r(x,y-4,1,9,light)
   }
  }
  if(i===11||i===15)for(let j=0;j<3;j++)ring(256,353,32+13*j,tone+'b0')
 }else if([8,14,19].includes(i)){
  for(const y of [271,336,442]){
   for(const x of [l,h-125]){
    r(x,y,125,5,dark);r(x,y+1,125,2,brass)
    for(let k=0;k<125;k+=20)r(x+k,y+1,2,2,honey)
   }
  }
  for(const x of [188,324]){
   r(x,229,6,253,deep);r(x+1,229,3,253,brass)
   for(let y=230;y<480;y+=19)r(x+1,y,3,2,light)
  }
  if(i===19)medallion(256,348,48,base,caramel,6)
 }else if(!forest&&i!==4){
  const cy=345+(i*37)%56
  if([6,12,22].includes(i)){
   border(l+25,cy-34,h-l-50,72,rug)
   for(const y of [cy-30,cy+32])r(l+29,y,h-l-58,2,honey)
  }
  if(i===17||i===21||i===7){
   for(const [x,y] of [[125,333],[381,376]]){
    border(x-68,y-60,136,121,rug);r(x-63,y-55,126,111,brass);r(x-61,y-53,122,107,rug)
    medallion(x,y,39,base,tone,5)
   }
  }else medallion(256,cy,54+i%4*7,rug,tone+'b0',4+i%5)
 }
 const shade=g.createRadialGradient(256,380,48,256,380,247)
 shade.addColorStop(0,'#180c2900');shade.addColorStop(1,'#140f32aa')
 r(l,225,h-l,260,shade)
 g.restore()
 for(let x=l;x<h;x+=9){
  r(x,483,8,ri(13)+10,base);r(x,483,8,3,tile)
 }
 if(!turf&&!study){
  for(let k=0;k<270;k++){
   const x=l+ri(h-l-5),y=245+ri(230)
   r(x,y,2+ri(3),1,light+'39')
  }
 }
 for(const a of [l+4,h-6]){r(a,227,3,257,base);r(a,227,1,257,light)}

 function copse(x,y,n){
  block(x-24,y-15,48,16)
  for(let j=0;j<n;j++){
   const a=x+ri(55)-28,b=y-ri(36)
   block(a-7,b-19,14,20)
   if(i===2){
    r(a-3,b-49,8,49,oak)
    for(let k=0;k<21;k++){
     const u=a+ri(46)-23,v=b-ri(24)-35
     oval(u,v,12,10,'#843957');oval(u,v-3,12,9,pick(['#cf4d7c','#f97897','#ffa1aa']))
     r(u-8,v-10,9,2,'#ffe2c5')
    }
   }else islePine(a,b,46+ri(43),i===4?'#6794ae':pick(['#144951','#21544b','#398361']))
  }
  greens(x,y,58,i===4?[base,tile,snow]:['#194740','#36875b','#a4cc68'])
 }
 function pool(x,y,w){
  block(x-w+5,y-20,2*w-10,41)
  for(const [n,c] of [[0,dark],[2,base],[4,light],[6,jade],[8,'#29899b']])oval(x,y,w-n,26-n,c)
  for(let j=0;j<57;j++)r(x+ri(w*1.35)-w*.7,y+ri(23)-12,2+ri(7),1,'#a4ffef75')
  for(const a of [-1,1])for(let k=0;k<5;k++){
   const u=x+a*ri(w-17),v=y+ri(18)-9
   oval(u,v,6,3,'#538448');oval(u,v-2,3,2,k%2?snow:'#ff97b7')
  }
 }
 function crate(x,y){
  block(x-12,y-12,24,14);border(x-13,y-23,27,25,caramel)
  r(x-10,y-20,21,19,oak)
  for(let a=0;a<19;a++){r(x-10+a,y-20+a,3,1,honey);r(x+8-a,y-20+a,3,1,caramel)}
 }
 function crystal(x,y,size){
  block(x-14,y-9,28,12);shadow(x,y,23,5)
  for(const j of [-1,1,0]){
   const d=j?size*.48:size
   gem(x+j*13,y-d,d,j?light:tone)
  }
  gleam(x,y-size,36,tone)
 }
 function brazier(x,y){
  block(x-9,y-9,19,11);pillar(x,y,19,6)
  for(let j=0;j<7;j++){
   const a=x+j*3-9
   polygon('#ff6325',a-5,y-16,a,y-25-ri(15),a+5,y-16)
  }
  gleam(x,y-25,33,'#ff8536');oval(x,y-21,7,6,'#ffe885')
 }
 function treasure(x,y){
  block(x-18,y-14,36,16);shadow(x,y,26,5)
  for(let j=0;j<53;j++)oval(x+ri(58)-29,y+ri(13)-8,3,2,pick([gold,brass,honey]))
  border(x-17,y-22,35,24,oak)
  for(const a of [-13,10])r(x+a,y-20,3,18,gold)
  r(x-15,y-13,31,2,honey);gem(x,y-11,5,tone)
 }
 function banner(x,y,c){
  r(x-15,y,31,4,dark);r(x-14,y+1,29,1,honey)
  polygon(dark,x-12,y+3,x+12,y+3,x+12,y+42,x,y+54,x-12,y+42)
  polygon(c,x-10,y+3,x+10,y+3,x+10,y+41,x,y+51,x-10,y+41)
  for(const a of [-9,8])r(x+a,y+4,1,36,honey)
  gem(x,y+25,8,gold)
 }
 function balcony(x,y,w){
  block(x,y-7,w,9);r(x,y-15,w,16,dark);r(x,y-14,w,11,base)
  for(let a=x+2;a<x+w-5;a+=11){r(a,y-14,6,14,dark);r(a,y-13,1,12,light)}
  r(x-1,y-18,w+2,5,dark);r(x,y-17,w,2,honey)
 }
 if(study){
  // The two wings frame a real opening onto the bridge.
  for(const [x,w] of [[0,208],[304,208]]){
   block(x,225,w,64)
   panel(x,201,w,88)
   r(x,208,w,71,'#372036')
   r(x,210,w,3,caramel)
   for(let j=0;j<4;j++)r(x,218+17*j,w,2,'#542738')
   for(const a of [x+6,x+w-7])pillar(a,291,100,6)
  }
  const windows=i===5?[40,94,367]:[97,345,398,454]
  for(const a of windows){
   windowArch(a,279,66)
   for(const dx of [-12,3]){
    polygon('#ffd17a18',a+dx,267,a+dx+10,267,a+dx+86,427,a+dx+52,427)
    polygon('#ffc16c21',a+dx,279,a+dx+11,279,a+dx+54,353,a+dx+37,353)
   }
  }
  if(i===5){
   shelf(159,289,4);shelf(455,289,5);banner(322,220,'#793451')
   for(let b=0;b<68;b++)for(const a of [438,452])r(a+b*.24,228+b,3,1,caramel)
   for(let b=0;b<63;b+=9)r(439+b*.24,231+b,15,2,honey)
   globe(367,326);planter(36,309);planter(474,311,.65)
   desk(136,391);sofa(381,414)
   stack(144,403,2);stack(102,402,4)
   stack(349,423,2);flames(345,423)
   planter(438,400,1.3);planter(68,376)
   shelf(33,475,3);shelf(101,475,3);block(0,424,133,54)
   stack(18,414,3);flames(92,414)
   medallion(411,465,38,jade,brass,5);planter(457,475);stack(379,476,3)
  }else{
   shelf(36,288,5);shelf(166,288,5);banner(314,221,'#373a74')
   desk(389,335);desk(100,453);planter(38,341)
   globe(138,372);crystal(407,434,31);stack(370,465,5)
   for(let j=0;j<4;j++){stack(62+22*j,306+ri(12),2+ri(4));flames(341+j*33,462)}
   block(56,298,90,22)
   for(let j=0;j<9;j++)gem(162+j*23,463,4,tone)
  }
  for(const x of [200,312]){flames(x,283);gleam(x,271,33,'#ffa440')}
  for(const a of [0,488]){panel(a,289,24,212);banner(a+12,320,'#4c3058');block(a,289,24,200)}
  for(const x of [0,137,332,463]){panel(x,482,58,33);flames(x+16,487)}
  const vignette=g.createLinearGradient(0,455,0,512)
  vignette.addColorStop(0,'#160f2300');vignette.addColorStop(1,'#140e28cf');r(0,455,W,57,vignette)
  return
 }
 if(turf){
  block(l,225,126,9);block(h-127,225,127,9)
  for(const a of [l+15,h-11])for(let j=0;j<6;j++)copse(a+ri(29)-14,261+j*45,2)
  for(let j=0;j<2;j++)for(let k=0;k<4;k++)greens((j?h-123:l)+k*32,231,33,['#14442e','#2e7547','#87c667'])
 }else{
  balcony(l+2,244,211-l);balcony(302,244,h-304)
  for(const x of [l+11,h-10]){
   pillar(x,259,55);gem(x,198,9,tone);block(x-7,243,15,17)
  }
 }
 switch(i){
  case 0:
   pool(150,332,49);copse(114,315,3);copse(380,354,3)
   crystal(330,426,25);brazier(173,435);break
  case 1:
   sails(49,336);sails(485,452)
   stand(362,300,'#42849a');crate(307,306);crate(367,435);crate(391,429)
   medallion(158,376,46,jade,honey,8);globe(151,404);break
  case 2:
   copse(151,303,3);pool(358,365,62);copse(394,332,3);pool(117,430,53)
   greens(330,387,62,['#245561','#419757','#ffc438']);break
  case 3:
   crystal(164,338,39);crystal(376,440,23)
   ring(383,297,33,tone);ring(383,297,24);gem(383,297,14,tone);block(351,268,64,60)
   for(let k=0;k<7;k++)gem(129+k*12,440-k*4,5,tone)
   break
  case 4:
   crystal(107,361,32);pool(339,429,45);globe(356,316)
   for(const a of [151,180])brazier(a,455)
   break
  case 6:
   for(const x of [91,164,348,421]){pillar(x,298,83,12);banner(x,220,'#3f4d76');block(x-12,281,24,19)}
   globe(120,406);sofa(385,387);planter(439,395);planter(69,455);break
  case 7:
   for(const x of [117,396]){sofa(x,315);desk(x,365);brazier(x,451)}
   planter(176,390);banner(375,211,'#893063');break
  case 8:
   for(const x of [95,385]){
    border(x-38,228,76,85,base);oval(x,283,26,28,dark);block(x-39,236,79,78)
    for(let j=-1;j<2;j++)brazier(x+17*j,308)
   }
   wheel(129,414,37);block(89,372,80,82);crate(336,421);crate(362,424);break
  case 9:
   stand(135,315,'#c03954');stand(352,309,'#425fa3')
   for(const a of [126,380]){banner(a,349,'#ba3147');pillar(a,432,37);block(a-9,348,18,87)}
   break
  case 10:
   timepiece(152,302,40);block(110,260,84,85)
   for(const x of [344,403]){towerBell(x,373);block(x-22,322,45,54)}
   planter(125,450);break
  case 11:
   for(let n=0;n<7;n++){const a=n*6.28/7;crystal(135+cos(a)*42,353+sin(a)*45,13)}
   globe(370,406);desk(348,315);break
  case 12:
   for(const x of [105,402]){pillar(x,300,100,13);brazier(x,331);block(x-14,276,28,28)}
   desk(117,433);sofa(374,407);planter(439,423);break
  case 13:
   pool(146,353,58);crystal(111,330,32)
   for(let k=0;k<5;k++)crystal(376+sin(k)*37,278+k*42,18+ri(28))
   crystal(179,451,24);break
  case 14:
   desk(131,328);globe(357,414);crate(134,434)
   for(const [x,y,n] of [[351,286,27],[403,316,32],[109,402,19]]){
    wheel(x,y,n);block(x-n,y-n,n*2,n*2)
   }break
  case 15:
   for(const x of [122,390]){pillar(x,335,94,13);crystal(x,341,23);block(x-14,305,27,32)}
   globe(167,445);pool(372,411,45);break
  case 17:
   for(const [x,y] of [[90,299],[138,324],[384,425],[415,302],[345,391]])treasure(x,y)
   desk(131,424);brazier(337,295);break
  case 18:
   sails(466,317);sails(455,455);desk(355,358);stand(115,309,'#258ea0')
   for(const [x,y] of [[104,409],[133,424],[76,428],[104,436],[359,446]])crate(x,y)
   break
  case 19:
   timepiece(376,310,43);block(330,261,90,95)
   for(const [x,y,n] of [[130,309,29],[113,378,41],[164,429,28],[381,425,21]]){
    wheel(x,y,n);block(x-n,y-n,n*2,n*2)
   }break
  case 20:
   pool(376,321,51);crystal(410,319,18);treasure(352,415)
   wheel(124,386,41);block(81,342,86,88);crystal(133,300,19);break
  case 21:
   stand(107,309,'#d55043');stand(357,318,'#247d80');stand(420,431,'#884779')
   desk(116,411);crate(58,439);planter(166,425);treasure(342,425);break
  case 22:
   for(const x of [103,409]){
    pillar(x,318,90,13);banner(x,230,'#ab2f4f');block(x-14,294,28,26)
    brazier(x,364);treasure(x,453)
   }
   sofa(356,422);planter(154,401);break
 }
 function towerBell(x,y){
  pillar(x,y,63,4);roof(x,y-63,24,28)
  oval(x,y-33,17,20,brass);r(x-17,y-34,35,16,brass);oval(x,y-13,5,5,gold)
  r(x-20,y-22,41,6,gold);r(x-10,y-44,5,15,light)
 }
}

function animateDistrict(i,tone){
 if(i===5||i===16){
  const candles=i===5?[[99,346],[345,412],[92,403],[200,272],[312,272]]:[[352,290],[63,408],[200,272],[312,272]]
  for(const [x,y] of candles){
   const s=sin(time*5+x)+sin(time*9+y)
   gleam(x,y,10+s*1.5,'#ffb72a');r(x+s*.5,y-3,1,4,snow)
  }
  for(let j=0;j<17;j++){
   const u=(time*.17+j*.361)%1
   const x=(i===5?40:345)+j%2*54+u*49+sin(j+time)*5
   r(x,275+u*77,1,1,u>.3&&u<.8?snow:'#ffe5a666')
  }
 }
 if(i===0||i===2||i===4||i===13||i===15||i===20){
  const pools={0:[[150,332]],2:[[117,430],[358,365]],4:[[339,429]],13:[[146,353]],15:[[372,411]],20:[[376,321]]}
  for(const [x,y] of pools[i])for(let j=0;j<8;j++){
   const t=(j*.37+time*.55)%1
   r(x-28+(j*19)%51+t*6,y-8+(j*43)%15,Math.round(6*sin(t*3.14)),1,'#ffffffbb')
  }
 }
 if(i===10||i===19){
  const [x,y]=i===10?[152,302]:[376,310]
  for(let j=0;j<26;j++)r(x+sin(time*.8)*j,y-cos(time*.8)*j,1,1,tone)
 }
}

