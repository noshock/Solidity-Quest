// Buildings, plants and props for the stages after Emberfall. Everything is
// painted at two art pixels per map unit, with its origin at the base center.
const mixColor=(a:string,b:string,t:number)=>'#'+[0,2,4].map(k=>{
 const u=parseInt(a.slice(k,k+2),16),v=parseInt(b.slice(k,k+2),16)
 return Math.round(u+(v-u)*t).toString(16).padStart(2,'0')
}).join('')
// Spread a few color stops over n steps from shadow to light.
const ramp=(stops:string,n:number)=>{
 const s=stops.split(' ')
 return Array.from({length:n},(_,i)=>{
  const t=i/(n-1)*(s.length-1),k=Math.min(s.length-2,Math.floor(t))
  return mixColor(s[k],s[k+1],t-k)
 })
}
// Width and height in map units of the ground each object takes up.
const FOOT:Record<string,number[]>={
 house:[84,69],manor:[122,64],tower:[42,54],hall:[118,58],dome:[72,58],tent:[56,46],forge:[92,62],mill:[104,69],
 stall:[46,36],shelf:[38,54],belfry:[44,54],igloo:[52,30],gazebo:[60,50],ship:[60,20],theatre:[112,60],
 lantern:[9,7],campfire:[24,14],brazier:[16,12],crystal:[26,16],crate:[25,24],barrel:[16,18],statue:[24,36],fountain:[58,38],
 banner:[9,6],bench:[32,14],chest:[27,20],coins:[26,14],gear:[44,42],clock:[24,14],telescope:[24,14],anvil:[26,16],
 rack:[36,24],letter:[32,16],mirror:[34,18],golem:[30,22],mask:[14,8],relic:[24,20],picture:[34,16],bed:[46,12],hedge:[48,16],
 rocks:[26,12],books:[24,16],globe:[26,20],desk:[50,28],well:[34,18],hay:[30,14],log:[34,10],fence:[44,8],spire:[20,14],
 column:[18,14],shroom:[24,14],shell:[26,14],coral:[24,14],snowman:[20,16],target:[22,12],cart:[42,22],press:[42,24],
 board:[36,14],coal:[28,14],obelisk:[24,18],scales:[28,14],crane:[24,16],topiary:[16,10],standing:[24,24],comet:[36,20],stump:[16,8]
}
function makeKit(look){
 const {at,halo,glint,masonry,crown,evergreen,rock,flower,fence,lamp,cottage,prop,spire}=scenery
 const p=polygon,deep='#27203a',wood='#59303b',bark='#8e4938',cedar='#bf693b',honey='#f69a4c',butter='#ffda82'
 const {roof,wall,stone,tone,leaf,leaf2,cloth}=look
 const brass=['#4a2b34','#7a4438','#b0693c','#dd9a48','#ffdb82']
 const brick=(x,y,w,h,row=12)=>masonry(x,y,w,h,row,stone)
 function box(x,y,w,h,c,lit='#ffffff66'){
  r(x,y,w,h,deep);r(x+2,y+2,w-4,h-4,c);r(x+2,y+2,w-4,2,lit);r(x+2,y+h-4,w-4,2,'#1a113040')
 }
 function pane(x,y,w,h,lit='#ffcf55'){
  const n=w>>1,t=y-h+n
  oval(x,t,n+4,n+4,deep);r(x-n-4,t,2*n+9,h-n+2,deep)
  oval(x,t,n+2,n+2,stone[3]);r(x-n-2,t,2*n+5,h-n,stone[3])
  oval(x,t,n,n,'#e0702f');r(x-n,t,2*n+1,h-n-1,'#e0702f')
  oval(x-1,t+1,n-1,n-1,lit);r(x-n,t+1,2*n-1,h-n-4,lit)
  oval(x-1,t+1,Math.max(1,n-4),Math.max(1,n-4),'#fff3b0')
  r(x-1,y-h,2,h-1,deep);r(x-n,t+(h-n>>1),2*n+1,2,deep)
  r(x-n-5,y,2*n+11,5,deep);r(x-n-4,y+1,2*n+9,2,stone[4])
  halo(x,t+5,w*1.6,'#ffb64455')
 }
 function door(x,y,w,h){
  const n=w>>1,t=y-h+n
  for(const [k,c] of [[6,deep],[4,stone[4]],[2,stone[2]],[0,deep]] as [number,string][]){oval(x,t,n+k,n+k,c);r(x-n-k,t,2*(n+k)+1,y-t,c)}
  for(let j=-n+2;j<n-1;j+=6){
   const top=t-Math.floor(Math.sqrt(Math.max(0,(n-1)**2-(j+2)**2)))
   r(x+j,top,5,y-top-1,bark);r(x+j,top,2,y-top-1,cedar)
  }
  for(const v of [t+4,y-12]){r(x-n+1,v,2*n-1,3,'#3b3148');r(x-n+2,v,3,1,'#a493a6')}
  oval(x+n-6,y-(h>>1)+4,2,2,gold)
 }
 // Overlapping roof tiles between a narrow ridge and wide eaves.
 function tiled(top,bot,a,b,col=roof){
  p(deep,-b-5,bot,-a-4,top-4,a+4,top-4,b+5,bot,b+5,bot+7,-b-5,bot+7)
  const n=Math.max(2,Math.round((bot-top)/9))
  for(let j=0;j<n;j++){
   const y=top+Math.round((bot-top)*j/n),w=Math.round(a+(b-a)*(j+1)/n)
   r(-w,y,2*w,12,col[1])
   for(let u=-w-(j%2)*6;u<w;u+=13){
    const x=Math.max(-w,u),k=Math.min(13-(x-u),w-x),d=ri(3)===0?1:0
    if(k<4)continue
    r(x,y,k,11,col[2]);r(x+1,y,k-2,10,col[3+d]);r(x+1,y+1,3,8,col[4+d]);r(x+1,y+8,k-3,2,col[Math.min(6,4+d)])
   }
   r(Math.round(w*.45),y,Math.round(w*.55),12,'#1a113026')
  }
  r(-a-4,top-6,2*a+9,7,deep);r(-a-3,top-5,2*a+7,4,col[4]);r(-a-3,top-5,2*a+7,1,col[6])
 }
 function finial(y,c=tone){r(-1,y-14,3,15,deep);p(deep,-7,y-20,0,y-31,8,y-20,0,y-9);p(c,-5,y-20,0,y-28,6,y-20,0,y-12);r(-3,y-22,3,3,snow)}
 const face=(x,y,size,mark)=>{
  // A round sign that shows what the building is for.
  const u=size/12,q=(a,b,w,h,c=snow)=>r(x+a*u,y+b*u,Math.max(1,w*u),Math.max(1,h*u),c)
  oval(x,y,size+4,size+4,deep);oval(x,y,size+2,size+2,gold);oval(x,y,size,size,'#8a4a35');oval(x,y,size-2,size-2,cloth[1]);oval(x-1,y-1,size-4,size-4,cloth[2])
  if(mark==='star')starShape(x,y,size*.62,'#ffe9a0')
  else if(mark==='coin'){oval(x,y,size*.55|0,size*.55|0,'#a8622b');oval(x-1,y-1,size*.45|0,size*.45|0,gold);q(-1,-4,2,8,'#a8622b')}
  else if(mark==='scales'){q(-1,-7,2,13);q(-7,-6,14,2);q(-8,-1,5,2,gold);q(3,-1,5,2,gold);q(-6,-5,1,4);q(5,-5,1,4);q(-4,6,8,2)}
  else if(mark==='hammer'){q(-6,-6,12,5,'#d8d6e6');q(-1,-2,3,10,cedar)}
  else if(mark==='book'){q(-7,-5,7,10);q(1,-5,7,10);for(const k of [-3,0,3]){q(-6,k,5,1,'#8a5a50');q(2,k,5,1,'#8a5a50')}}
  else if(mark==='bell'){oval(x,y-2*u,4*u|0,5*u|0,gold);q(-5,0,10,4,gold);q(-7,4,14,2,honey);q(-1,6,3,2)}
  else if(mark==='key'){oval(x-4*u,y,3*u|0,3*u|0,gold);oval(x-4*u,y,1,1,'#7a3a2c');q(-1,-1,9,2,gold);q(5,1,2,3,gold)}
  else if(mark==='gear'){for(let k=0;k<8;k++)r(x+cos(k*.785)*size*.55-2,y+sin(k*.785)*size*.55-2,4,4,gold);oval(x,y,size*.48|0,size*.48|0,gold);oval(x,y,size*.2|0,size*.2|0,'#5b3038')}
  else if(mark==='eye'){oval(x,y,7*u|0,4*u|0,snow);oval(x,y,3*u|0,3*u|0,'#2f5fa8');oval(x,y,1,1,ink)}
  else if(mark==='sword'){q(-1,-8,2,11,'#e8ecff');q(-4,2,8,2,gold);q(-1,4,2,4,cedar)}
  else gem(x,y,size*.62,tone)
 }
 function column(x,y,h,w=8){
  r(x-w,y-h,2*w+1,h,deep);r(x-w+2,y-h,2*w-3,h,stone[2]);r(x-w+2,y-h,4,h,stone[4]);r(x-w+6,y-h,3,h,stone[3]);r(x+w-5,y-h,3,h,stone[1])
  for(let k=-1;k<w-4;k+=4)r(x+k,y-h+8,1,h-16,stone[1])
  for(const v of [y-h-2,y-9]){box(x-w-4,v,2*w+9,10,stone[3])}
 }
 function wheel(x,y,n,col=brass){
  const teeth=Math.max(8,Math.round(n/2.6))
  for(let k=0;k<teeth;k++){const a=k*6.283/teeth;oval(x+cos(a)*n,y+sin(a)*n,5,5,deep)}
  for(let k=0;k<teeth;k++){const a=k*6.283/teeth;oval(x+cos(a)*n,y+sin(a)*n,3,3,col[3])}
  oval(x,y,n,n,deep);oval(x,y,n-2,n-2,col[2]);oval(x-1,y-1,n-4,n-4,col[3]);oval(x,y,n-7,n-7,col[1]);oval(x,y,n-9,n-9,'#2b2036')
  for(let k=0;k<6;k++)for(let d=0;d<n-6;d++){const a=k*1.0472;r(x+cos(a)*d-2,y+sin(a)*d-2,5,5,d%9?col[2]:col[3])}
  oval(x,y,n*.3|0,n*.3|0,deep);oval(x,y,(n*.3|0)-2,(n*.3|0)-2,col[3]);oval(x,y,(n*.12|0)+1,(n*.12|0)+1,col[4])
  for(let a=3.4;a<5;a+=.05)r(x+cos(a)*(n-3),y+sin(a)*(n-3),2,2,col[4])
 }
 function dial(x,y,n){
  oval(x,y,n+5,n+5,deep);oval(x,y,n+3,n+3,brass[3]);oval(x,y,n,n,brass[1]);oval(x,y,n-2,n-2,'#fff2cf');oval(x+1,y+2,n-4,n-4,'#f3dcae')
  for(let k=0;k<12;k++){const a=k*.5236;r(x+cos(a)*(n-6)-1,y+sin(a)*(n-6)-1,k%3?2:4,k%3?2:4,'#5b3038')}
 }
 function flames(x,y,n=1){
  for(const [c,s] of [['#d83f24',1],['#ff7a2a',.74],['#ffbd3f',.5],['#fff2a6',.26]] as [string,number][])
   for(let k=-1;k<=1;k++)p(c,x+k*7*n-8*n*s,y,x+k*8*n,y-(k?17:29)*n*s,x+k*7*n+8*n*s,y)
  halo(x,y-10*n,42*n,'#ff8a3a77')
 }
 const roofs=[roof,ramp([deep,...cloth,'#fff0c8'].map(c=>c.slice(1)).join(' '),7),roof]
 function skin(id){return {roof:roofs[id%3],wall}}
 function chimneyStack(x,y,h,w=14){brick(x-w,y-h,2*w,h,9);box(x-w-4,y-h-7,2*w+8,10,stone[3])}
 function lit(w,h){r(-w,-h,4,h,'#ffffff35');r(w-14,-h,14,h,'#1a113030');r(w-6,-h,6,h,'#1a113038');r(-w-2,-h,2,h,deep);r(w,-h,2,h,deep)}
 function planter(x,y,w){
  box(x-w,y-9,2*w,11,bark)
  for(let k=0;k<w;k++){oval(x-w+3+ri(2*w-6),y-10-ri(5),3,2,leaf[3+ri(4)])}
  for(let k=0;k<w/3;k++)flower(x-w+4+ri(2*w-8),y-13-ri(3),pick(look.blooms))
 }
 const tree=(s,pal)=>{
  shadow(8,0,40*s|0,10)
  p('#30273b',-24,-40,-17,-39,-8,-31,3,-39,14,-35,20,-26,10,-19,12,-7,23,0,7,-2,2,4,-5,2,-7,-2,-22,1,-12,-9,-9,-22)
  p('#68363a',-16,-34,-6,-27,11,-33,5,-16,10,-6,15,-2,2,-6,-1,2,-6,-5,-16,-2,-7,-11,-6,-23)
  p('#995036',-11,-28,-4,-23,3,-26,-1,-14,0,-5,-4,0,-5,-6,-12,-5,-6,-12,-6,-22)
  crown(2,-46,s,pal)
 }
 const facets=(x,y,w,h,col)=>{
  // An upright prism with one lit and one shaded face.
  p(deep,x-w-3,y+2,x-w-3,y-h*.66,x-1,y-h-5,x+w+3,y-h*.6,x+w+3,y+2)
  p(col[2],x-w,y,x-w,y-h*.65,x-2,y-h,x-2,y);p(col[1],x-2,y,x-2,y-h,x+w,y-h*.59,x+w,y)
  p(col[4],x-w+2,y-4,x-w+2,y-h*.63,x-w*.4,y-h*.84,x-w*.4,y-4)
  r(x-3,y-h+4,2,h-6,snow)
 }
 // Plants and rocks for the edges of a stage. Each takes a size near 1.2.
 const flora={
  leaf:s=>tree(s,leaf),
  leafB:s=>tree(s,leaf2),
  pine:s=>{
   shadow(6,0,34*s|0,9);r(-6,-30,12,32,deep);r(-4,-29,7,30,bark);r(-4,-29,3,28,cedar)
   evergreen(0,-20,s,[leaf[0],leaf[1],leaf[2],leaf[4],leaf[5],leaf[7],leaf[8]])
  },
  cypress:s=>{
   shadow(4,0,20,7);r(-3,-14,7,16,wood)
   const h=Math.round(122*s)
   for(const [k,grow] of [[0,3],[2,0],[4,-3],[6,-7]])for(let j=0;j<h;j+=3){
    const t=j/h,w=Math.max(0,Math.sin(Math.min(1,(t+.06)*1.02)**.62*3.14)*20*s+grow+ri(3))
    r(-w-(k>2?2:0),-10-j,w*2-(k>2?k:0),4,leaf[Math.min(8,k+(k>1?1:0))])
   }
   for(let j=0;j<130;j++){const t=rand(),w=Math.sin((t+.05)**.62*3.1)*18*s;r((rand()*2-1.2)*w,-12-t*h,3,3,leaf[3+ri(5)])}
  },
  palm:s=>{
   shadow(10,1,34*s|0,8)
   const h=Math.round(88*s),bend=(ri(2)*2-1)*(8+ri(12)),tx=bend,ty=-h
   for(let j=0;j<h;j+=3){const t=j/h,x=bend*t*t;r(x-6,-j-4,13-t*4,5,deep);r(x-4,-j-4,9-t*4,4,j%9?'#a8693f':'#6d3f35');r(x-4,-j-4,3,3,'#dca062')}
   for(let k=0;k<9;k++){
    const a=k*.698+.2,len=(42+ri(10))*s
    for(let d=0;d<len;d+=2){
     const t=d/len,x=tx+cos(a)*d,y=ty+sin(a)*d*.5+t*t*26-8*Math.sin(t*3)
     const w=Math.round(Math.sin(t*2.7+.3)*9)
     r(x-1,y-1,4,w+4,leaf[0]);r(x,y,3,w,leaf[sin(a)>.2?6:3+k%2]);r(x,y,3,2,leaf[8])
    }
   }
   for(const [a,b] of [[-6,3],[5,5],[0,8]]){oval(tx+a,ty+b,5,5,deep);oval(tx+a,ty+b-1,3,3,'#a35b36')}
  },
  crag:s=>{
   shadow(6,0,48*s|0,11)
   const h=(62+ri(38))*s,w=36*s
   p(deep,-w-4,3,-w+2,-h*.5,-w*.45,-h*.8,-w*.1,-h-4,w*.4,-h*.86,w*.86,-h*.42,w+5,3)
   p(stone[1],-w,0,-w+5,-h*.48,-w*.42,-h*.76,-w*.08,-h,w*.38,-h*.82,w*.8,-h*.4,w,0)
   p(stone[2],-w,0,-w+5,-h*.48,-w*.42,-h*.76,-w*.08,-h,w*.1,-h*.55,-w*.1,0)
   p(stone[3],-w+3,-6,-w+7,-h*.46,-w*.42,-h*.72,-w*.3,-h*.34,-w*.5,-4)
   p(stone[4],-w*.4,-h*.74,-w*.08,-h+2,w*.02,-h*.74,-w*.2,-h*.6)
   for(let k=0;k<26;k++){const x=(rand()*1.6-.9)*w,y=-ri(h*.6);r(x,y,3+ri(8),2,stone[x<0?1:0]);r(x,y+2,2,3,stone[0])}
   for(let k=0;k<9;k++){const x=(rand()*1.7-.85)*w;oval(x,-1-ri(5),6,4,leaf[2]);oval(x-1,-3-ri(5),4,2,leaf[5])}
  },
  prism:s=>{
   shadow(4,1,40*s|0,9);halo(0,-34,80*s,tone+'55')
   const c=ramp(look.crystal??mixColor('201a40',tone.slice(1),.4).slice(1)+' '+tone.slice(1)+' ffffff',5)
   facets(-20*s,0,9*s,46*s,c);facets(21*s,0,10*s,56*s,c);facets(0,2,13*s,86*s,c);facets(-10*s,5,7*s,28*s,c);facets(13*s,6,6*s,24*s,c)
  },
  shroom:s=>{
   shadow(4,1,30*s|0,7);halo(0,-58*s,60*s,tone+'44')
   for(const [x,h,w] of [[-19,34,16],[4,74,30],[24,44,17]]){
    const H=h*s,Wd=Math.round(w*s)
    r(x*s-5,-H,11,H,deep);r(x*s-3,-H,7,H-1,'#e7d3c6');r(x*s-3,-H,3,H-1,snow)
    for(let j=0;j<Wd*.8;j++){const n=Math.round(Wd*Math.sqrt(1-(j/(Wd*.8))**2));r(x*s-n-2,-H-j-2,2*n+5,4,deep)}
    for(let j=0;j<Wd*.75;j++){const n=Math.round((Wd-2)*Math.sqrt(1-(j/(Wd*.78))**2));r(x*s-n,-H-j,2*n+1,1,leaf2[j<4?3:5]);r(x*s-n+3,-H-j,n,1,leaf2[j<4?4:6])}
    for(let k=0;k<5;k++)oval(x*s+(rand()*1.3-.65)*Wd,-H-4-ri(Wd*.4),2,2,tone)
   }
  },
  coral:s=>{
   shadow(4,1,30*s|0,7)
   const branch=(x,y,a,len,w,c)=>{
    for(let d=0;d<len;d+=2)oval(x+cos(a)*d,y+sin(a)*d,w+2,w+2,deep)
    if(w>2)for(const e of [-.55,.5])branch(x+cos(a)*len,y+sin(a)*len,a+e+rand()*.3-.15,len*.72,w-1.5,c)
    for(let d=0;d<len;d+=2){oval(x+cos(a)*d,y+sin(a)*d,w,w,c[4]);r(x+cos(a)*d-w+1,y+sin(a)*d-1,2,2,c[7])}
    oval(x+cos(a)*len,y+sin(a)*len,w,w,c[6])
   }
   const c=ri(2)?leaf:leaf2
   branch(-12*s,0,-1.9,24*s,5,c);branch(10*s,2,-1.25,28*s,6,ri(2)?leaf:leaf2)
  },
  kelp:s=>{
   shadow(2,1,24,6)
   for(let k=0;k<5;k++){const x=-20+k*10,h=(60+ri(56))*s,a=rand()*6
    for(let j=0;j<h;j+=3){const u=x+sin(j*.07+a)*6;r(u-3,-j,8,4,leaf[0]);r(u-2,-j,5,4,leaf[3+k%3]);if(j%12===0)r(u+(j%24?4:-8),-j-3,8,4,leaf[5]);r(u-2,-j,2,3,leaf[7])}}
  },
  cloud:s=>{
   const puffs=Array.from({length:9},(_,k)=>[(k%5-2)*22*s+ri(10),-16-ri(34)*s-(k>4?20:0),(20+ri(12))*s|0])
   for(const [k,c] of [[4,'#6f79b8'],[1,'#a9b4e6'],[-3,'#d8def9'],[-9,'#fbfaff']] as [number,string][])for(const [x,y,n] of puffs)oval(x-(k<0?3:0),y+(k<0?k:0),Math.max(3,n+k),Math.max(2,Math.round((n+k)*.72)),c)
  },
  shelf:()=>shelf(0,0,32,4+ri(3))
 }
 function shelf(x,y,w,rows){
  const h=rows*19+12
  shadow(x+4,y+1,w+8,6);r(x-w-2,y-h,2*w+5,h+2,deep);r(x-w,y-h+2,2*w+1,h-3,bark);r(x-w+4,y-h+7,2*w-7,h-11,'#33202f')
  for(let j=0;j<rows;j++){
   const b=y-6-j*19
   for(let a=x-w+5;a<x+w-6;){
    if(!ri(11)){oval(a+4,b-6,4,5,pick([tone,'#d99a58','#8fb8c9']));a+=11;continue}
    const n=4+ri(4),t=10+ri(6),c=pick(['#275969','#c9523f','#3e947d','#98533c','#c1913e','#735197','#a34561','#3d62a0'])
    r(a,b-t,n,t,c);r(a,b-t,1,t,'#ffffff55');r(a,b-t+3,n,1,'#ffe2a0');r(a,b-4,n,1,'#ffe2a0');a+=n+1
   }
   r(x-w+3,b,2*w-5,4,wood);r(x-w+3,b,2*w-5,1,honey)
  }
  box(x-w-5,y-h-7,2*w+11,10,cedar);gem(x,y-h-3,4,gold)
 }
 function manor(mark='book'){
  shadow(10,2,132,13)
  brick(-116,-34,232,36,11);r(-116,-92,232,58,wood);r(-113,-90,226,54,wall[0]);r(-112,-89,224,34,wall[1])
  for(const k of [-114,-76,-38,30,68,106]){r(k,-92,9,60,wood);r(k+1,-91,5,57,bark);r(k+1,-88,2,50,cedar)}
  r(-116,-38,232,7,wood);r(-115,-38,230,2,honey)
  for(const x of [-92,-54,54,92]){pane(x,-44,20,34);planter(x,-32,15)}
  for(const x of [-84,84])pane(x,-6,14,20)
  door(0,0,40,58)
  chimneyStack(82,-128,46)
  tiled(-150,-88,92,128)
  for(const x of [-70,70])at(x,-92,()=>{
   p(wood,-32,4,0,-40,32,4);p(wall[1],-23,2,0,-29,23,2)
   for(const d of [-1,1])for(let j=0;j<38;j++)r(d*j-3,-46+j*1.35,7,9,j%2?roof[3]:roof[4])
   pane(0,-1,14,20)
  })
  at(0,-96,()=>{
   p(deep,-48,10,0,-62,48,10);p(wall[1],-37,8,0,-46,37,8)
   for(const d of [-1,1])for(let j=0;j<54;j++){r(d*j-5,-68+j*1.42,11,13,deep);r(d*j-4,-67+j*1.42,9,9,j%3?roof[4]:roof[5])}
   face(0,-14,17,mark)
  })
  for(const x of [-30,30])lamp(x,-46)
 }
 function tower(w=25,h=118,top=0,mark=''){
  shadow(8,2,w+16,10);brick(-w,-h,2*w,h,12);lit(w,h)
  box(-w-6,-11,2*w+12,13,stone[3]);for(let v=-54;v>-h+20;v-=44)pane(0,v,14,25)
  door(0,0,22,36)
  if(mark)face(0,-h+16,12,mark)
  if(top===1){
   box(-w-7,-h-8,2*w+14,14,stone[3]);for(let x=-w-7;x<w;x+=15){brick(x,-h-20,11,13,7);r(x,-h-20,11,2,stone[4])}
   at(0,-h-8,()=>{r(-1,-52,3,46,deep);r(0,-52,1,46,gold);p(cloth[1],2,-50,34,-42,2,-32);p(cloth[2],2,-50,34,-44,2,-42)})
  }else if(top===2)cap(w+5,h,w)
  else{at(0,-h,()=>{tiled(-64-w*.5,0,4,w+12);finial(-66-w*.5)})}
 }
 // A round roof, optionally open for a telescope.
 function cap(w,h,R,open=false,glass=false){
  for(let j=0;j<=R+3;j++){const n=Math.round((w+3)*Math.sqrt(1-(j/(R+3))**2));r(-n,-h-j,2*n+1,1,deep)}
  for(let j=0;j<=R;j++){
   const n=Math.round(w*Math.sqrt(1-(j/R)**2)),c=glass?ramp(look.crystal??'2a5f9a 7fd6f2 ffffff',7):roof
   r(-n,-h-j,2*n+1,1,c[3]);r(-n,-h-j,n*1.1,1,c[4]);r(-n*.82,-h-j,n*.5,1,c[5]);r(n*.45,-h-j,n*.55,1,c[2])
   if(glass)for(const q of [-.75,-.35,.1,.5,.85])r(q*n,-h-j,2,1,c[6])
   else if(j%11===0)r(-n,-h-j,2*n+1,2,c[1])
  }
  if(!glass)for(const q of [-.62,.3])for(let j=0;j<R-2;j++){const n=w*Math.sqrt(1-(j/R)**2);r(q*n,-h-j,2,1,roof[1])}
  box(-w-5,-h-3,2*w+10,10,glass?gold:stone[4])
  if(open){
   for(let j=0;j<R-3;j++){const n=w*Math.sqrt(1-(j/R)**2);r(n*.05,-h-j,Math.max(4,n*.36),1,'#141230')}
   for(let j=0;j<44;j++){oval(8+j*.72,-h-R*.42-j*.8,7-(j>30?-1:0),5,deep)}
   for(let j=0;j<43;j++){oval(8+j*.72,-h-R*.42-j*.8,5-(j>30?-1:0),4,j%14<3?gold:brass[2]);r(5+j*.72,-h-R*.42-j*.8-3,3,2,brass[4])}
   oval(40,-h-R*.42-35,6,4,'#9fe4ff')
  }else at(0,-h-R,()=>finial(0))
 }
 function dome(w=58,h=44,mark='star',open=true,glass=false){
  shadow(8,2,w+16,11);brick(-w,-h,2*w,h,11);lit(w,h);box(-w-6,-9,2*w+12,11,stone[3])
  for(const x of [-w*.62,w*.62])pane(Math.round(x),-12,16,25)
  door(0,0,26,38);cap(w+3,h,Math.round(w*.86),open,glass)
  if(!open&&!glass)face(0,-h-w*.36,14,mark)
 }
 function hall(w=104,h=72,mark='star'){
  shadow(8,4,w+26,13)
  for(let j=0;j<4;j++)box(-w-18+j*6,-3-j*5,2*w+36-j*12,7,stone[3+j%2])
  r(-w,-h-22,2*w,h+3,deep);brick(-w+4,-h-20,2*w-8,h,12);r(-w+4,-h-20,2*w-8,h,'#1a113066')
  for(const x of [-w*.62,w*.62])pane(Math.round(x),-34,18,34)
  door(0,-18,34,54)
  const n=w>90?6:4
  for(let k=0;k<n;k++){const x=Math.round(-w+10+k*(2*w-20)/(n-1));if(Math.abs(x)<18)continue;column(x,-18,h+2,8)}
  box(-w-10,-h-34,2*w+20,16,stone[3]);for(let x=-w-4;x<w;x+=12)r(x,-h-28,6,4,stone[1])
  p(deep,-w-18,-h-32,0,-h-32-w*.56,w+18,-h-32);p(roof[3],-w-13,-h-34,0,-h-34-w*.52,w+13,-h-34)
  p(roof[5],-w-13,-h-34,0,-h-34-w*.52,0,-h-28-w*.48,-w,-h-34);p(stone[1],-w+4,-h-36,0,-h-28-w*.42,w-4,-h-36);p(stone[3],-w+10,-h-36,0,-h-24-w*.41,w-18,-h-36)
  face(0,-h-34-w*.17,Math.round(w*.15),mark)
  for(const [x,y] of [[-w-13,-h-34],[0,-h-34-w*.52],[w+13,-h-34]])at(x,y,()=>finial(2,gold))
 }
 function tent(c=cloth[1],h=84){
  shadow(6,2,62,9)
  const n=8,w=54
  for(let k=0;k<n;k++){
   const a=-w+k*w*2/n,b=a+w*2/n,q=k%2?'#fff0d0':c
   p(deep,a-1,-26,-1,-h-2,2,-h-2,b+1,-26);p(q,a,-28,0,-h,b,-28);r(a,-30,b-a,30,q);r(a,-30,3,30,'#ffffff44')
   if(k>4){p('#1a113026',a,-28,0,-h,b,-28);r(a,-30,b-a,30,'#1a113026')}
  }
  r(-w-2,-28,2,30,deep);r(w,-28,2,30,deep);r(-w,0,2*w,2,deep)
  for(let k=0;k<12;k++){const x=-w+4+k*9;oval(x,-28,5,6,deep);oval(x,-29,4,5,k%2?gold:c)}
  p('#33203c',-13,1,0,-44,13,1);p('#ffb65a55',-7,1,0,-26,7,1)
  r(-1,-h-24,3,26,deep);p(gold,2,-h-23,24,-h-16,2,-h-9);p(honey,2,-h-15,24,-h-16,2,-h-9)
 }
 function forge(mark='hammer'){
  shadow(10,3,98,12);chimneyStack(52,-104,72,17);brick(-84,-68,168,70,12);lit(84,68)
  at(0,-62,()=>tiled(-56,0,54,94))
  oval(-34,-30,30,28,deep);r(-64,-30,61,31,deep);oval(-34,-30,25,23,'#7a2c2a');r(-59,-30,51,29,'#7a2c2a');flames(-34,-3,1.25)
  for(let k=0;k<11;k++){const a=3.14+k*.314;r(-34+cos(a)*27-4,-30+sin(a)*25-4,9,8,stone[3]);r(-34+cos(a)*27-4,-30+sin(a)*25-4,8,2,stone[4])}
  door(26,1,28,44);pane(64,-18,16,28);face(26,-62,14,mark)
 }
 function lighthouse(flame=false){
  shadow(10,3,62,12);brick(-56,-26,112,28,10);box(-60,-30,120,8,stone[4])
  for(let j=0;j<96;j++){const w=34-j*.14,k=Math.floor(j/19)%2;r(-w-2,-28-j,2*w+4,1,deep);r(-w,-28-j,2*w,1,k?cloth[1]:'#fff0d6');r(-w,-28-j,w*.5,1,k?cloth[2]:'#fffdf2');r(w*.45,-28-j,w*.55,1,'#1a113030')}
  door(0,-26,24,36);pane(0,-86,12,20)
  box(-30,-130,60,10,stone[3]);for(let x=-28;x<28;x+=8)r(x,-140,3,12,deep);r(-30,-142,60,3,gold)
  r(-19,-160,39,32,deep);r(-16,-158,33,28,'#ffcf4d');r(-13,-156,13,24,'#fff6c4');halo(0,-144,96,'#ffd76699')
  if(flame){flames(0,-132,1.2)}
  for(const x of [-19,-1,17])r(x,-160,3,32,deep)
  at(0,-158,()=>{tiled(-24,0,4,25);r(-2,-34,4,10,gold)})
 }
 function belfry(h=92,big=false){
  const w=big?52:30
  shadow(6,2,w+18,9);box(-w-8,-10,2*w+16,12,stone[3])
  if(big){brick(-w,-52,2*w,44,11);door(0,-8,26,36);box(-w-6,-60,2*w+12,10,stone[4])}
  const b=big?-58:-8
  for(const x of [-w+6,w-6]){r(x-5,b-h,11,h,deep);r(x-3,b-h,7,h,bark);r(x-3,b-h,3,h,honey)}
  const n=big?30:17,y=b-Math.round(h*.52)
  r(-2,b-h,5,h*.4,deep)
  for(let j=0;j<n*1.7;j++){const t=j/(n*1.7),q=Math.round(n*(.42+.42*t+.28*t**6));r(-q-2,y-n+j,2*q+5,1,deep);r(-q,y-n+j,2*q+1,1,brass[2]);r(-q+2,y-n+j,q*.8,1,brass[4]);r(q*.4,y-n+j,q*.6,1,brass[1])}
  r(-n*1.1,y+n*.62,n*2.2,4,brass[3]);oval(0,y+n*.85,5,5,brass[1]);oval(-1,y+n*.8,3,3,gold)
  at(0,b-h,()=>{tiled(-w*.95,2,5,w+14);finial(-w*.95-2)})
 }
 function theatre(){
  shadow(8,3,124,12);r(-108,-128,216,130,deep);brick(-106,-126,212,30,10)
  r(-92,-112,184,94,'#241a3a');halo(0,-60,80,'#ffce6a88')
  for(let k=0;k<9;k++)starShape(-70+k*17,-88+(k*37)%28,3,'#ffe9a0','#241a3a')
  for(const d of [-1,1])for(let k=0;k<6;k++){const x=d*(92-k*8);p(k%2?cloth[1]:cloth[2],x-4,-112,x+5,-112,x+d*k*1.5+5,-18,x+d*k*1.5-4,-18)}
  for(let k=0;k<11;k++){oval(-90+k*18,-112,11,15,deep);oval(-90+k*18,-113,9,13,k%2?cloth[2]:cloth[1]);r(-96+k*18,-100,13,2,gold)}
  box(-114,-20,228,22,bark);for(let x=-106;x<106;x+=16){r(x,-16,13,15,cedar);r(x,-16,13,2,honey)}
  for(const x of [-104,104])column(x,-18,100,8)
  at(0,-124,()=>{p(deep,-122,6,0,-44,122,6);p(roof[3],-114,3,0,-39,114,3);p(roof[5],-114,3,0,-39,0,-33,-96,3)})
  theaterMask(-13,-140,1.35,'#fff0cf',true);theaterMask(17,-134,1.2,'#8c78d8',false)
 }
 function pyramid(){
  shadow(6,4,140,14)
  for(let j=0;j<6;j++){const w=132-j*19,y=-j*21;brick(-w,y-21,2*w,22,11);r(-w,y-21,2*w,3,stone[4]);r(w*.5,y-21,w*.5,22,'#1a113026')}
  for(let j=0;j<20;j++){r(-23,-j*6.4-7,46,7,deep);r(-21,-j*6.4-6,42,4,stone[4])}
  at(0,-126,()=>{box(-36,-34,72,36,brass[2]);for(const x of [-28,20])r(x,-32,8,32,gold);face(0,-17,12,'key');r(-40,-38,80,7,deep);r(-39,-37,78,4,gold)})
  halo(0,-150,90,'#ffd75a66')
 }
 function vault(){
  shadow(8,3,112,13);brick(-98,-92,196,94,13);lit(98,92);cap(100,92,56)
  oval(0,-52,50,50,deep);oval(0,-52,47,47,brass[2]);oval(-1,-53,43,43,brass[3]);oval(0,-52,37,37,'#24496b');oval(-2,-54,33,33,'#3a7596');wheel(0,-52,22)
  for(let k=0;k<12;k++){const a=k*.5236;oval(cos(a)*42,-52+sin(a)*42,3,3,brass[4])}
  for(const x of [-78,78])pane(x,-26,16,34)
 }
 function clocktower(){
  shadow(8,3,72,12);brick(-46,-134,92,136,12);lit(46,134)
  for(const v of [-12,-134])box(-52,v,104,12,stone[3])
  dial(0,-94,30);r(-1,-116,3,23,deep);for(let j=0;j<16;j++)r(j,-94+j*.5,3,3,deep);oval(0,-94,3,3,'#b13b3b')
  door(0,-12,28,42);wheel(-78,-34,27);wheel(80,-40,32);wheel(-112,-16,16);wheel(116,-18,17)
  at(0,-134,()=>{tiled(-44,0,6,58);finial(-42)})
 }
 function stairs(){
  // Broad steps climb from the gate to a landed comet.
  shadow(6,4,132,14)
  for(let j=0;j<11;j++){const w=126-j*8;box(-w,-9-j*11,2*w,13,stone[3-j%2]);r(-w+3,-7-j*11,2*w-6,2,tone+'99')}
  for(const x of [-104,-62,62,104])at(x,-Math.round((126-Math.abs(x))*1.35)-4,()=>{column(0,0,34,6);halo(0,-46,26,tone+'88');gem(0,-46,9,tone)})
  halo(0,-150,100,tone+'99')
  for(let j=0;j<70;j++){const n=Math.max(1,22-j*.3);oval(j*1.25,-150-j*.56,n,n*.7|0,j<18?tone+'cc':tone+'2c')}
  oval(0,-148,27,25,deep);oval(0,-148,24,22,'#7b4a5a');oval(-4,-152,18,16,'#c77757');oval(-8,-156,10,8,'#ffd08a');for(const [a,b] of [[8,-142],[-6,-138],[10,-156]])oval(a,b,4,3,'#6a3b4d')
 }
 function grandstand(){
  shadow(6,3,142,12);r(-132,-98,264,100,deep)
  for(let j=0;j<4;j++){
   box(-130,-24-j*19,260,20,j%2?cedar:bark)
   for(let x=-118;x<120;x+=17)if(ri(7)){const c=pick(['#c94b55','#4f78b8','#e0a83f','#5f9d63','#8d5fae']);oval(x,-27-j*19,6,6,deep);r(x-6,-26-j*19,13,8,deep);r(x-4,-25-j*19,9,7,c);oval(x,-31-j*19,4,4,'#f3c19a');r(x-4,-36-j*19,9,3,pick(['#4a2c35','#8a5230','#e2b45a']))}
  }
  for(const x of [-128,-44,44,128]){r(x-4,-134,9,136,deep);r(x-2,-134,5,134,cedar)}
  for(let k=0;k<17;k++){const x=-136+k*16;p(deep,x-1,-112,x+4,-140,x+13,-140,x+17,-112);p(k%2?'#fff0d0':cloth[1],x,-113,x+5,-138,x+12,-138,x+16,-113);oval(x+8,-112,8,8,deep);oval(x+8,-113,7,7,k%2?'#fff0d0':cloth[1])}
  for(const x of [-100,0,100])at(x,-136,()=>{r(-1,-34,3,34,deep);p(cloth[2],2,-33,28,-25,2,-16)})
 }
 function skyspire(){
  for(const x of [-74,74])at(x,0,()=>tower(18,84))
  shadow(8,3,68,12);tower(36,100,0,'eye')
 }
 function conservatory(){
  shadow(8,3,126,12);for(const x of [-86,86])at(x,0,()=>{brick(-34,-20,68,22,10);r(-32,-58,64,38,'#8fd8e8');for(let k=-32;k<32;k+=13)r(k,-58,3,38,gold);for(let k=0;k<12;k++)flower(-26+ri(52),-24-ri(20),pick(look.blooms));cap(35,56,28,false,true)})
  brick(-54,-24,108,26,10);r(-52,-78,104,54,'#a6e7ef')
  for(let k=0;k<40;k++)oval(-46+ri(92),-28-ri(26),5,4,leaf[3+ri(4)])
  for(let k=0;k<26;k++)flower(-46+ri(92),-30-ri(28),pick(look.blooms))
  for(let k=-52;k<=50;k+=17)r(k,-78,3,54,gold);r(-52,-52,104,2,gold);door(0,0,28,46);cap(56,76,48,false,true)
 }
 function crystalgate(){
  halo(0,-70,140,tone+'77');shadow(6,3,130,12)
  for(const [x,s] of [[-104,1.25],[104,1.2],[-58,1.7],[60,1.75]])at(x,0,()=>flora.prism(s))
  at(0,-8,()=>flora.prism(2.05))
 }
 function monolith(mark='eye'){
  shadow(6,3,120,12)
  for(const [x,h] of [[-92,96],[92,104]])at(x,0,()=>obelisk(20,h))
  for(let j=0;j<3;j++)box(-66+j*7,-8-j*8,132-j*14,11,stone[3])
  at(0,-24,()=>obelisk(38,134,mark))
 }
 function obelisk(w=13,h=66,mark=''){
  p(deep,-w-3,2,-w*.72-2,-h+w*.7,0,-h-5,w*.72+3,-h+w*.7,w+4,2);p(stone[2],-w,0,-w*.72,-h+w*.7,0,-h,0,0);p(stone[1],0,0,0,-h,w*.72,-h+w*.7,w,0)
  p(stone[3],-w+3,-2,-w*.7+2,-h+w*.7+2,-w*.3,-h+w*.7,-w*.4,-2)
  for(let v=-h+w+6;v<-10;v+=w>20?17:12){const k=ri(4),q=w>20?2:1;for(const [a,b,c,d] of [[[-5,0,10,2],[-1,-3,2,8]],[[-4,-3,2,8],[2,-3,2,8]],[[-4,-3,8,2],[-4,3,8,2]],[[-3,-3,6,6],[-1,-1,2,2]]][k])r(a*q,v+b*q,c*q,d*q,tone)}
  halo(0,-h*.5,w*2.4,tone+'44');if(mark)face(0,-h+w*.7+24,16,mark)
 }
 function bigmirror(){halo(0,-90,130,tone+'66');shadow(6,3,100,12);for(const [x,h] of [[-86,104],[86,104]])at(x,0,()=>deepMirror(0,0,54,h,tone,4));for(let j=0;j<3;j++)box(-54+j*5,-8-j*7,108-j*10,10,stone[3]);at(0,-22,()=>deepMirror(0,0,92,150,tone,5))}
 // A wall across the whole north side, for walled towns and indoor stages.
 function rampart(kind='council'){
  const a=LEFT*2-512,b=RIGHT*2-512
  brick(a,-208,b-a,208,14);r(a,-208,b-a,208,'#1c143a30')
  if(kind==='library'){
   for(let y=-208;y<0;y+=9)for(let x=a-ri(30);x<b;x+=60)r(x,y,59,8,pick(['#5b2f35','#663539','#50293a']))
   for(let x=-452;x<470;x+=88)if(Math.abs(x)>70)at(x,-4,()=>shelf(0,0,40,8))
   for(const x of [-496,-408,-320,-232,-144,144,232,320,408,496])at(x,-44,()=>{r(-2,-110,4,60,wood);lamp(0,-44)})
   for(const x of [-592,592])at(x,-4,()=>shelf(0,0,44,8))
   r(-78,-208,156,208,'#3a2036');for(const x of [-84,84])column(x,0,196,11);face(0,-164,30,'book');return
  }
  for(const y of [-202,-60,-16]){r(a,y,b-a,16,deep);brick(a,y,b-a,12,11);r(a,y,b-a,2,stone[4])}
  for(let x=a;x<b;x+=42)brick(x,-216,30,20,10)
  for(const x of [-616,-470,-262,262,470,616])at(x,0,()=>{shadow(8,2,56,10);brick(-40,-206,80,208,14);lit(40,206);for(const v of [-206,-54,-14])box(-47,v,94,14,stone[3]);at(0,-168,()=>flagCloth(96))})
  for(const x of [-548,-384,-326,-188,188,326,384,548])pane(x,-96,22,46)
  if(kind==='palace')at(0,-120,()=>{halo(0,-30,120,'#ffd75a77');p(deep,-62,24,-72,-38,-36,-8,0,-62,36,-8,72,-38,62,24);p(gold,-56,18,-64,-26,-33,2,0,-50,33,2,64,-26,56,18);p('#ffeaa0',-56,18,-64,-26,-33,2,0,-50,0,18);r(-58,14,116,10,brass[2]);for(const [x,y] of [[-64,-34],[0,-58],[64,-34]]){oval(x,y,7,7,deep);oval(x,y,5,5,'#ff5f7d')}gem(0,-2,12,'#ff5f7d')})
 }
 function flagCloth(h=70){
  r(-26,-5,53,6,deep);r(-25,-4,51,2,gold)
  p(deep,-22,0,23,0,23,h-20,0,h,-22,h-20);p(cloth[1],-20,0,21,0,21,h-22,0,h-4,-20,h-22);p(cloth[2],-20,0,0,0,0,h-5,-20,h-22)
  for(const x of [-17,16])r(x,0,2,h-22,gold);gem(0,h*.42,12,gold)
 }
 const skinHouse=(n=0)=>cottage(0,0,[0,2,1][n%3],skin(n))
 const small={
  lantern(){
   shadow(3,1,13,4);r(-7,-7,15,9,deep);r(-6,-6,13,6,stone[2]);r(-3,-64,7,60,deep);r(-2,-63,4,58,look.metal??bark);r(-2,-63,1,58,honey)
   r(-10,-84,21,24,deep);r(-7,-82,15,19,tone);r(-5,-80,7,15,'#ffffffcc');r(-1,-83,2,21,deep);p(deep,-14,-82,0,-97,15,-82);p(roof[4],-10,-84,0,-94,11,-84);halo(0,-72,52,tone+'88')
  },
  campfire(){shadow(0,2,30,8);for(let k=0;k<9;k++){const a=k*.698;rock(cos(a)*25,sin(a)*9,6)}r(-17,-7,35,6,deep);r(-15,-6,31,3,cedar);r(-10,-10,21,5,bark);flames(0,-6,.95)},
  brazier(){shadow(3,1,20,6);r(-4,-22,9,23,deep);r(-2,-22,4,22,stone[3]);box(-12,-5,25,7,stone[2]);p(deep,-20,-36,21,-36,13,-20,-12,-20);p(stone[2],-17,-34,18,-34,11,-22,-10,-22);r(-17,-34,35,2,stone[4]);flames(0,-34,.8)},
  crystal(n=1){at(0,0,()=>flora.prism(.62+.14*n))},
  crate(){shadow(4,1,28,6);box(-24,-42,49,44,cedar);r(-20,-38,41,36,bark);for(let j=0;j<40;j++){r(-20+j,-38+j*.88,5,4,cedar);r(15-j,-38+j*.88,5,4,honey)}for(const v of [-42,-6])box(-26,v,53,9,honey);for(const x of [-21,19])r(x,-39,2,2,butter)},
  barrel(){shadow(3,1,18,5);oval(0,-2,15,5,deep);r(-15,-34,31,32,deep);for(let k=-13;k<13;k+=6){r(k,-36,6,34,k%12?bark:cedar);r(k,-36,1,34,honey)}for(const v of [-28,-10]){r(-16,v,33,5,deep);r(-15,v+1,31,2,'#8f8aa6')}oval(0,-36,15,5,deep);oval(0,-36,13,4,'#b9713f')},
  statue(n=0){
   shadow(4,2,30,7);box(-24,-10,49,12,stone[3]);brick(-19,-32,38,23,10);box(-22,-37,45,8,stone[4])
   const c=stone
   p(deep,-17,-36,-13,-72,13,-72,18,-36);p(c[2],-14,-38,-11,-70,11,-70,15,-38);p(c[3],-14,-38,-11,-70,0,-70,-2,-38)
   for(const k of [-6,3,9])r(k,-62,1,24,c[1]);oval(0,-81,10,11,deep);oval(0,-81,8,9,c[3]);oval(-2,-83,5,6,c[4]);r(-4,-81,2,2,deep);r(3,-81,2,2,deep)
   if(n===1){r(18,-98,5,62,deep);r(19,-97,2,60,c[4]);oval(20,-100,6,6,deep);gem(20,-100,7,tone)}
   else if(n===2){box(-26,-66,22,28,c[3]);gem(-15,-52,7,tone);r(14,-92,4,54,deep);r(15,-91,2,52,c[4])}
   else{r(12,-88,4,50,deep);r(13,-87,2,48,c[4]);r(7,-60,14,4,deep);r(8,-59,12,2,gold)}
  },
  fountain(){
   shadow(4,4,66,19)
   for(const [k,c] of [[0,deep],[3,stone[2]],[6,stone[4]],[10,deep],[12,look.fluid[2]]] as [number,string][])oval(0,-8,60-k,24-Math.round(k*.72),c)
   for(let k=0;k<34;k++)r(ri(80)-40,-16+ri(18),4+ri(8),2,look.fluid[3+ri(2)])
   column(0,-8,34,7);oval(0,-44,27,9,deep);oval(0,-45,25,7,stone[3]);oval(0,-46,21,5,look.fluid[3])
   for(let k=0;k<18;k++){const a=k*.35,q=22+ri(6);for(let j=0;j<20;j+=3)r(cos(a)*(q+j*.3),-46+sin(a)*7+j*1.5,2,3,look.fluid[4]+'cc')}
   column(0,-46,14,4);oval(0,-66,6,6,'#eaffff');for(const d of [-1,1])for(let j=0;j<12;j++)r(d*j*1.5,-68-8*Math.sin(j*.26),2,3,'#eaffffcc')
  },
  banner(){shadow(2,1,10,4);r(-5,-4,11,6,deep);r(-2,-104,5,102,deep);r(-1,-103,2,100,honey);at(0,-96,()=>flagCloth(62));oval(0,-106,4,4,deep);oval(0,-107,3,3,gold)},
  bench(){shadow(3,1,34,5);for(const x of [-24,19]){r(x,-10,6,11,deep);r(x+1,-10,3,10,bark)}box(-31,-16,62,8,cedar);box(-31,-30,62,8,honey);for(const x of [-26,20])r(x,-24,5,10,bark)},
  chest(){shadow(3,1,30,6);box(-26,-22,53,24,bark);p(deep,-26,-20,-21,-38,22,-38,27,-20);p(cedar,-23,-21,-19,-35,20,-35,24,-21);r(-19,-35,39,3,honey);for(const x of [-18,12]){r(x,-37,7,38,gold);r(x,-37,2,38,'#fff0a8')}box(-6,-26,13,13,gold);r(-1,-21,3,5,deep);for(let k=0;k<12;k++)oval(-32+ri(64),1+ri(4),3,2,k%3?gold:'#ffe9a0')},
  coins(n=0){shadow(2,1,28,6);for(const [x,q] of [[-18,5],[16,7],[-2,10+n],[8,4]]){for(let k=0;k<q;k++){oval(x+ri(3)-1,-3-k*4,11,4,deep);oval(x,-4-k*4,9,3,k%2?gold:'#e09c35')}oval(x-1,-5-q*4+4,7,2,'#fff0a8')}},
  gear(){shadow(3,1,38,6);box(-30,-9,60,11,bark);wheel(0,-42,31)},
  clock(){shadow(3,1,20,5);box(-13,-9,27,11,stone[2]);r(-4,-62,9,54,deep);r(-2,-62,5,54,brass[2]);r(-2,-62,2,54,brass[4]);dial(0,-80,20);r(-1,-93,3,14,deep);r(0,-81,11,3,deep);at(0,-103,()=>finial(4))},
  telescope(){shadow(3,1,24,6);for(const [a,b] of [[-20,1],[0,3],[20,1]])for(let j=0;j<38;j++){r(a*(1-j/38)-2,b-j,4,2,deep);r(a*(1-j/38)-1,b-j,2,2,brass[3])}for(let j=0;j<56;j++)oval(-22+j*.82,-28-j*.62,j>38?9:7,j>38?7:5,deep);for(let j=0;j<55;j++){oval(-22+j*.82,-28-j*.62,j>38?7:5,j>38?5:3,j%19<4?gold:brass[2]);r(-25+j*.82,-32-j*.62,3,2,brass[4])}oval(24,-63,6,4,'#a7ecff')},
  anvil(){shadow(3,1,26,6);r(-13,-16,27,18,deep);r(-11,-15,23,15,bark);r(-11,-15,9,15,cedar);p(deep,-32,-36,24,-36,22,-26,11,-24,14,-14,-13,-14,-10,-24,-22,-27);p('#77738f',-28,-34,21,-34,19,-28,8,-25,10,-16,-9,-16,-7,-25,-18,-28);r(-24,-34,44,3,'#d9d8ea');r(-2,-46,5,12,cedar);r(-9,-51,20,8,deep);r(-7,-50,16,5,'#a9a5c0')},
  rack(){shadow(3,1,40,6);for(const x of [-32,28]){r(x,-52,7,54,deep);r(x+1,-51,4,52,cedar)}box(-34,-48,70,8,bark);box(-34,-14,70,8,bark);for(const [k,x] of [-22,-8,7,21].entries()){r(x-2,-72,5,62,deep);r(x-1,-71,3,60,k%2?'#dfe2f2':honey);if(k%2){r(x-6,-30,13,4,gold)}else p('#dfe2f2',x-6,-68,x,-82,x+7,-68)}oval(0,-28,14,15,deep);oval(0,-28,12,13,cloth[1]);oval(-2,-30,8,9,cloth[2]);gem(0,-28,7,gold)},
  letter(){shadow(3,1,30,6);for(const x of [-24,20]){r(x,-14,5,15,deep);r(x+1,-14,3,14,cedar)}letter(0,-86,52,72,tone);waxSeal(0,-26,9,'#d93a57')},
  mirror(n=0){shadow(3,2,34,6);deepMirror(0,0,46+n*8,86+n*12,tone,4);box(-30,-7,61,9,stone[3])},
  golem(n=0){golem(0,0,1.9,['#6b74b8','#9a6b8f','#5f93a3','#a17a5b'][n%4],tone)},
  mask(n=0){shadow(2,1,15,4);box(-13,-8,27,10,stone[2]);r(-3,-74,7,68,deep);r(-1,-73,3,66,gold);theaterMask(0,-88,1.75,['#f5e3c4','#e2566d','#59b39a','#f0b24e'][n%4],n%2===0)},
  relic(n=0){shadow(3,2,26,6);at(0,0,()=>{g.scale(1.45,1.45);relicDome(0,0,n,tone)})},
  picture(n=0){shadow(3,1,32,6);for(const d of [-1,1])for(let j=0;j<80;j+=2){r(d*(27-j*.28)-2,-j,5,3,deep);r(d*(27-j*.28)-1,-j,3,3,cedar)}pictureFrame(0,-76,62,46,n,tone)},
  bed(n=0){
   shadow(2,3,52,8);box(-48,-10,97,14,stone[2])
   for(let k=0;k<44;k++)oval(-42+ri(84),-11-ri(9),5,4,leaf[2+ri(4)])
   for(let k=0;k<30;k++)flower(-43+ri(86),-15-ri(11),n?look.blooms[(k%2)+n-1]:pick(look.blooms))
  },
  hedge(){shadow(3,2,52,7);r(-49,-26,98,28,leaf[0]);for(let k=0;k<150;k++){const y=-ri(28);oval(-46+ri(92),y,5,4,leaf[Math.min(8,2+Math.floor(-y/7)+ri(2))])}for(let k=0;k<12;k++)if(ri(2))flower(-42+ri(84),-8-ri(16),pick(look.blooms))},
  topiary(){shadow(2,1,17,5);p(deep,-13,-18,14,-18,10,2,-9,2);p('#c4623e',-11,-16,12,-16,8,0,-7,0);r(-11,-16,23,3,'#ffab72');r(-2,-28,5,12,bark);for(const [y,n] of [[-38,17],[-62,12],[-79,7]]){oval(0,y,n+2,n,leaf[0]);oval(0,y-1,n,n-2,leaf[3]);oval(-2,y-3,n-4,Math.max(2,n-6),leaf[5]);for(let k=0;k<n;k++)r(ri(n*1.4)-n*.8,y-ri(n)+2,2,2,leaf[7])}},
  rocks(){rock(-16,0,13);rock(14,2,16);rock(0,5,9);for(let k=0;k<4;k++)oval(-20+ri(40),3,5,3,leaf[4])},
  books(){shadow(2,1,24,5);for(const [x,q] of [[-13,5],[11,7]])for(let k=0;k<q;k++){const a=x+ri(5)-2,c=pick(['#be4a43','#387678','#754385','#4370a4','#c1913e']);r(a-13,-7-k*7,27,8,deep);r(a-12,-6-k*7,25,6,c);r(a+6,-5-k*7,7,4,'#ffe9c0');r(a-12,-6-k*7,25,1,'#ffffff66')}},
  globe(){shadow(3,1,26,6);box(-18,-8,37,10,bark);r(-3,-20,7,14,deep);r(-1,-20,3,13,gold);oval(0,-46,28,28,deep);oval(0,-46,26,26,gold);oval(0,-46,23,23,deep);oval(0,-46,21,21,'#1f6f94');oval(-4,-50,15,15,'#3aa3bd');for(let k=0;k<26;k++){const a=rand()*6.3,d=rand()*17;oval(cos(a)*d,-46+sin(a)*d,2+ri(4),2,pick(['#83a963','#d7c672','#9bbc6f']))}oval(-10,-57,5,3,'#ffffffb0')},
  desk(){shadow(4,2,56,8);box(-48,-34,97,36,bark);for(const x of [-43,11]){box(x,-28,33,24,cedar);r(x+13,-18,7,3,gold)}box(-53,-46,107,16,cedar);r(-24,-56,48,14,deep);r(-22,-55,21,11,snow);r(1,-55,21,11,'#ffeab8');for(let k=0;k<4;k++){r(-19,-53+k*2.5,14,1,'#8a5a50');r(4,-53+k*2.5,13,1,'#8a5a50')}for(let k=0;k<3;k++){r(-48,-52-k*6,20,7,deep);r(-47,-51-k*6,18,5,['#be4a43','#387678','#c1913e'][k])}r(36,-60,6,15,snow);r(38,-66,2,6,'#ff9a3c');halo(39,-64,30,'#ffbe5a99')},
  well(){prop('well',0,0,34)},hay(){prop('hay',0,0,30)},log(){prop('log',0,0,34)},
  fence(){fence(-48,0,4);for(let k=0;k<6;k++)flower(-46+ri(92),5+ri(4),pick(look.blooms))},
  spire(){spire(0,0)},
  column(n=0){shadow(3,1,20,5);if(n){column(0,0,44,10);p(deep,-12,-44,-4,-54,2,-45,9,-52,13,-42);p(stone[3],-9,-42,-4,-50,2,-42,8,-48,10,-41);rock(18,2,8)}else{column(0,0,92,10);halo(0,-106,34,tone+'66');gem(0,-108,11,tone)}},
  shroom(n=0){flora.shroom(.66+n*.12)},
  coral(){flora.coral(.95)},
  shell(){shadow(3,1,28,6);for(const [k,c] of [[0,deep],[3,cloth[1]],[7,cloth[2]]] as [number,string][])p(c,-28+k,-8,-25+k,-26+k,-11,-39+k,11,-39+k,25-k,-26+k,28-k,-8,9,1-k/2,-9,1-k/2);for(let k=-4;k<=4;k++)for(let j=6;j<34;j++)r(k*(1+j*.15),-j,1,1,'#ffffff99');oval(0,-5,6,6,'#fffaf0')},
  snowman(){shadow(3,2,24,6);oval(0,-14,19,16,'#7f9bc4');oval(-1,-15,17,14,'#e6f2ff');oval(-4,-18,10,8,snow);oval(0,-39,13,12,'#7f9bc4');oval(-1,-40,11,10,'#f3f9ff');r(-6,-43,3,3,deep);r(4,-43,3,3,deep);p('#ff8a3a',0,-40,13,-37,0,-36);r(-13,-31,27,5,'#c9424f');r(6,-29,6,13,'#c9424f');r(-13,-52,27,4,deep);r(-8,-65,17,14,deep);r(-8,-55,17,3,'#c9424f')},
  target(){shadow(3,1,24,5);for(const d of [-1,1])for(let j=0;j<44;j+=2)r(d*(18-j*.3)-2,-j,4,3,cedar);for(const [n,c] of [[23,deep],[21,'#fff0d0'],[16,'#d6493f'],[11,'#fff0d0'],[6,'#d6493f']] as [number,string][])oval(0,-40,n,n,c);for(let j=0;j<18;j++)r(3+j,-42-j*.6,2,2,bark);r(19,-56,6,5,gold)},
  cart(){shadow(4,2,50,8);box(-42,-34,76,22,cedar);for(let x=-38;x<30;x+=11)r(x,-32,1,18,wood);for(let k=0;k<17;k++){const a=-36+ri(64);oval(a,-36-ri(9),6,5,deep);oval(a,-37-ri(8),4,4,pick(['#e8874a','#d84c4c','#8bbf52','#f2c04d']))}for(let j=0;j<26;j++)r(34+j,-22+j*.5,5,4,bark);wheel(-22,-12,13,['#3a2432','#6a3b38','#9b5c3c','#c98b4f','#ffce86']);wheel(16,-12,13,['#3a2432','#6a3b38','#9b5c3c','#c98b4f','#ffce86'])},
  press(){at(0,0,()=>{g.scale(1.3,1.3);mintPress(0,0,tone)})},
  board(){shadow(3,1,36,5);for(const x of [-30,25]){r(x,-62,6,64,deep);r(x+1,-61,3,62,cedar)}box(-37,-62,75,42,bark);p(deep,-44,-60,0,-80,45,-60);p(roof[4],-39,-62,0,-77,40,-62);for(const [x,y,c] of [[-30,-55,snow],[-9,-52,'#ffe3a0'],[13,-56,'#ffd0c0'],[-22,-38,'#d8f0ff'],[4,-36,snow]] as [number,number,string][]){r(x,y,16,14,c);for(let k=0;k<3;k++)r(x+2,y+3+k*3,11,1,'#8a5a50');r(x+7,y-1,3,3,'#d6493f')}},
  coal(){shadow(2,1,30,7);for(let k=0;k<44;k++){const a=ri(46)-23,b=-ri(24-Math.abs(a)*.8);oval(a,b,6,5,deep);oval(a-1,b-1,4,3,pick(['#3d3850','#5a546e','#2f2a42']));if(!ri(6))r(a-1,b-2,3,2,'#ff8a3a')}},
  obelisk(){shadow(3,2,22,6);box(-19,-7,39,9,stone[2]);at(0,-6,()=>obelisk())},
  scales(){shadow(3,1,34,6);box(-20,-9,41,11,stone[3]);r(-3,-84,7,76,deep);r(-1,-83,3,74,gold);r(-37,-80,75,6,deep);r(-36,-79,73,3,gold);for(const d of [-1,1]){for(let j=0;j<28;j+=2)for(const k of [-1,1])r(d*34+k*j*.42,-76+j,2,2,butter);p(deep,d*34-17,-50,d*34+18,-50,d*34+9,-38,d*34-8,-38);p(gold,d*34-14,-48,d*34+15,-48,d*34+7,-40,d*34-6,-40)}oval(0,-88,6,6,deep);gem(0,-88,7,tone)},
  crane(){shadow(4,2,30,7);box(-22,-14,45,16,stone[2]);r(-6,-128,13,116,deep);r(-4,-126,8,112,cedar);r(-4,-126,3,112,honey);for(let j=0;j<86;j++){r(-14+j,-126+(j>60?0:-j*.12),3,8,deep);r(-14+j,-125+(j>60?0:-j*.12),3,4,bark)}for(let j=0;j<44;j++)r(6+j,-84-j,4,5,bark);r(62,-122,2,48,deep);at(62,-36,()=>{box(-17,-38,34,28,cedar);r(-15,-26,30,3,honey)})},
  standing(){shadow(4,2,28,7);p(deep,-23,3,-20,-62,-6,-78,13,-72,22,-40,24,3);p(stone[1],-20,0,-17,-60,-5,-74,11,-69,19,-39,21,0);p(stone[2],-20,0,-17,-60,-5,-74,2,-30,-4,0);p(stone[3],-17,-6,-15,-58,-6,-70,-7,-28);for(const [a,b] of [[-7,-50],[-7,-34],[-7,-18]]){r(a-4,b,9,2,tone);r(a,b-5,2,12,tone)}halo(-6,-34,30,tone+'66')},
  comet(){oval(0,-2,42,15,'#1a113055');oval(0,-4,36,12,stone[0]);oval(0,-5,30,9,'#3a1f35');halo(0,-18,60,tone+'99');for(let j=0;j<46;j++)oval(j*.9,-18-j*.95,Math.max(1,13-j*.28),Math.max(1,9-j*.2|0),tone+(j<14?'aa':'22'));oval(0,-16,19,17,deep);oval(0,-16,16,14,'#8d5060');oval(-4,-20,11,9,'#e08a5e');oval(-6,-23,6,4,'#ffe09a')},
  stump(){shadow(2,1,17,5);r(-13,-16,27,17,deep);r(-11,-15,23,15,bark);oval(0,-17,13,6,deep);oval(0,-17,11,4,honey);oval(0,-17,6,2,cedar)}
 }
 const big={
  house:n=>skinHouse(n),manor:n=>manor(['book','key','coin','hammer'][n??0]),tower:n=>tower(22,96,n??0),hall:n=>hall(88,58,['star','scales','coin','book'][n??0]),
  dome:n=>dome(52,38,'star',(n??0)===0,n===2),tent:n=>tent(['#c9424f','#4a62b5','#3f9276','#8a56a8'][n??0]),forge:()=>forge(),
  mill(){skinHouse(1);wheel(78,-38,36)},belfry:()=>belfry(),theatre,
  stall(n=0){
   shadow(4,2,50,7);const c=['#c4485e','#3a7f9c','#6f58a8','#3f8f6a','#d98a35'][n%5]
   for(const x of [-42,37]){r(x,-62,6,64,deep);r(x+1,-61,3,62,cedar)}
   r(-38,-46,76,24,'#2e2038');box(-46,-25,92,27,cedar);for(let x=-42;x<42;x+=12)r(x,-20,1,20,wood)
   for(let k=0;k<30;k++){const x=-38+ri(76),y=-28-ri(7);oval(x,y,5,4,deep);oval(x-1,y-1,4,3,pick([['#e8874a','#d84c4c','#f2c04d'],['#9fd0e8','#e6eef8','#6fa8c9'],['#c79bff','#ffd3f2','#8a7be0'],['#8bbf52','#c8e07a','#4f9a5c'],['#ffcf5a','#ffe9a0','#e8963e']][n%5]))}
   for(let k=0;k<9;k++){const x=-50+k*11,q=k%2?'#fff3dc':c;p(deep,x,-52,x*.76+1,-76,(x+11)*.76+1,-76,x+12,-52);p(q,x+1,-53,x*.76+2,-74,(x+11)*.76,-74,x+11,-53);oval(x+6,-52,6,7,deep);oval(x+6,-53,5,6,q)}
   r(-39,-78,79,4,deep);r(-38,-77,77,2,gold)
  },
  shelf:n=>shelf(0,0,34,n??5),
  igloo(){shadow(5,2,60,9);for(let j=0;j<=46;j++){const n=Math.round(52*Math.sqrt(1-(j/47)**2));r(-n-2,-j,2*n+5,1,'#4a6a9c');r(-n,-j,2*n+1,1,'#bcd9f2');r(-n+3,-j,n,1,'#e9f6ff');if(j%11===0)r(-n,-j,2*n+1,2,'#86add6')}for(let j=0;j<46;j+=11)for(let x=-44+(j%22);x<46;x+=22)if(Math.abs(x)<50*Math.sqrt(1-((j+5)/47)**2))r(x,-j-10,2,10,'#86add6');oval(0,-17,19,18,'#4a6a9c');r(-19,-17,39,18,'#4a6a9c');oval(0,-17,16,15,'#e9f6ff');r(-16,-17,33,18,'#e9f6ff');oval(0,-13,11,12,deep);r(-11,-13,23,14,deep);halo(0,-8,24,'#ffbe5a99')},
  gazebo(){shadow(6,3,66,12);for(let j=0;j<2;j++)oval(0,-j*5,58-j*4,18-j*2,j?stone[4]:stone[1]);for(const x of [-44,-18,18,44])column(x,-6,62,5);box(-54,-76,108,10,stone[4]);at(0,-72,()=>{tiled(-46,0,5,58);finial(-48)});for(const x of [-44,44])for(let k=0;k<9;k++)flower(x+ri(14)-7,-10-ri(56),pick(look.blooms))},
  ship(n=0){
   for(let k=0;k<11;k++)r(-62+ri(110),4+ri(7),14+ri(18),2,look.fluid[4])
   r(-2,-116,5,98,deep);r(-1,-115,2,96,cedar)
   p(deep,-6,-108,-56,-26,-6,-26);p('#fff3dc',-8,-100,-51,-28,-8,-28);p('#e6cfae',-8,-60,-8,-28,-36,-28)
   p(deep,6,-96,46,-26,6,-26);p(n?cloth[2]:'#ffe3b0',8,-89,41,-28,8,-28);p(deep,3,-117,26,-110,3,-103);p(cloth[1],3,-115,22,-110,3,-105)
   p(deep,-66,-20,64,-20,48,8,-46,8);p(bark,-61,-17,59,-17,45,5,-43,5);p(cedar,-61,-17,59,-17,56,-11,-57,-11);r(-60,-18,118,3,honey);for(const x of [-34,-8,18,42]){oval(x,-4,4,4,deep);oval(x,-4,2,2,'#ffcf55')}
  }
 }
 const landmarks={
  beacon:()=>lighthouse(true),lighthouse:()=>{at(-116,0,()=>skinHouse(0));lighthouse();at(118,0,()=>skinHouse(1))},conservatory,stairs,
  observatory:()=>{for(const x of [-116,116])at(x,0,()=>tower(20,74,2));dome(82,56)},guildhouse:()=>manor('book'),
  founders:()=>hall(124,84,'star'),council:()=>rampart('council'),smithy:()=>{at(-112,0,()=>chimneyStack(0,0,132,20));at(112,0,()=>chimneyStack(0,0,120,20));forge()},
  grandstand,bells:()=>{for(const x of [-104,104])at(x,0,()=>belfry(74));belfry(96,true)},monolith:()=>monolith(),court:()=>hall(124,84,'scales'),crystalgate,
  workshop:()=>{manor('gear');wheel(-128,-44,40);wheel(130,-52,46);wheel(104,-18,20)},skyspire,library:()=>rampart('library'),pyramid,
  customs:()=>{for(const x of [-146,146])at(x,0,()=>tower(20,108,0,'key'));manor('key')},clocktower,vault,
  exchange:()=>{for(const x of [-134,134])at(x,0,()=>tower(20,88,2));hall(104,66,'coin')},palace:()=>rampart('palace'),
  mint:()=>{at(-118,0,()=>chimneyStack(0,0,140,20));at(118,0,()=>chimneyStack(0,0,140,20));forge('coin');at(0,-150,()=>{halo(0,0,70,'#ffcf5a99');coinFace(0,0,30,tone)})},
  museum:()=>{hall(124,80,'star');for(const x of [-154,154])at(x,0,()=>small.relic(x<0?0:3))},bigmirror,
  sealtower:()=>{for(const x of [-92,92])at(x,0,()=>tower(20,92,0));tower(38,102,0);waxSeal(0,-82,17,'#d93a57')},
  foundry:()=>{for(const x of [-124,124])at(x,0,()=>golem(0,0,2.9,x<0?'#6b74b8':'#a17a5b',tone));forge('star');at(0,-150,()=>{halo(0,0,80,tone+'99');starShape(0,0,31,tone)})},theatre
 }
 // Inlays set flush with the ground at a clearing.
 function mosaic(rx,ry,mark){
  const c=look.path
  for(const [n,d] of [[0,4],[11,2]])for(let k=0;k<34;k++){
   if((k+n)%9===0)continue
   const a=k*.1848,b=a+.16,q=(t,w,e=0)=>[Math.round(cos(t)*(rx-w)),Math.round(sin(t)*(ry-w*ry/rx))+e]
   p(c[0],...q(a,n,d),...q(b,n,d),...q(b,n+9,d),...q(a,n+9,d));p(c[3+k%3],...q(a,n),...q(b,n),...q(b,n+9),...q(a,n+9))
  }
  const s=ry/rx,n=rx-30
  if(mark==='ring'){for(const w of [n,n-10,n-24])if(w>4)for(let a=0;a<6.28;a+=.5/w)r(cos(a)*w,sin(a)*w*s,2,2,tone+'b0');for(let k=0;k<6;k++)gem(cos(k*1.047)*(n-5),sin(k*1.047)*(n-5)*s,6,tone)}
  else if(mark==='gear')for(let k=0;k<10;k++){const a=k*.628;p(c[1],cos(a-.16)*n*.7,sin(a-.16)*n*.7*s,cos(a-.12)*n,sin(a-.12)*n*s,cos(a+.12)*n,sin(a+.12)*n*s,cos(a+.16)*n*.7,sin(a+.16)*n*.7*s)}
  else for(let k=0;k<8;k++){const a=k*.7854,w=k%2?n*.6:n,q=(u,v)=>[Math.round(cos(a)*u-sin(a)*v),Math.round((sin(a)*u+cos(a)*v)*s)];p(c[0],...q(5,0),...q(n*.3,-n*.2),...q(w,0),...q(n*.3,n*.2));p(c[5],...q(5,0),...q(n*.3,-n*.2),...q(w,0))}
  oval(0,0,n*.24|0,n*.24*s|0,c[0]);oval(0,0,n*.18|0,Math.max(2,n*.18*s|0),c[5]);gem(0,0,6,tone)
 }
 return {at,halo,box,brick,pane,column,wheel,flames,lamp,rock,flower,finial,shelf,flora,mosaic,crown,pieces:{...small,...big} as Record<string,(n?:number)=>void>,landmarks:landmarks as Record<string,()=>void>}
}
