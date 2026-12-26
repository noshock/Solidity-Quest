const W=512,H=288
// Quests are laid out on 0 to 512. The ground continues past both sides so the
// camera can sit further back without showing an edge.
const PAD=96,LEFT=-PAD,RIGHT=W+PAD,MAPW=W+PAD*2
terrain.width=MAPW*2
const trailHeight=512
let room=0,levelHeight=H
const northTrail=(id:number)=>id<2||id>=ISLES
const trailGuide={x:232,y:390}
CAST.forEach((actor,id)=>{if(northTrail(id))Object.assign(actor,trailGuide)})
const villageTrees=Array.from({length:2},(_,side)=>Array.from({length:15},(_,j)=>
 [side?466+j%3*20:46-j%3*20,54+j*32,1.38+j%4*.09])).flat()
const trailHomes=[[153,182],[364,369],[144,453]]
// Small scenery beside the first two roads: kind, x, y and its footprint.
const roadside:[string,number,number,number,number][][]=[
 [['well',414,196,34,16],['hay',92,226,30,14],['hay',424,446,30,14],['fence',88,330,36,6],['fence',404,472,48,6],['hay',90,372,30,14]],
 [['spire',92,150,22,12],['spire',420,206,22,12],['log',94,404,34,10],['spire',418,340,22,12],['log',410,446,34,10],['spire',92,232,22,12]]
]

// Stamp scenery when it is drawn. All movers share this footprint at their feet.
const blocked=new Uint8Array(MAPW*trailHeight),footX=6,footY=3
const cell=(x,y)=>y*MAPW+x+PAD
function solid(x,y,w,h){
 const left=Math.max(LEFT,Math.floor(x)-footX),right=Math.min(RIGHT,Math.ceil(x+w)+footX)
 if(right<=left)return
 for(let j=Math.max(0,Math.floor(y)-footY);j<Math.min(levelHeight,Math.ceil(y+h)+footY);j++)
  blocked.fill(1,cell(left,j),cell(right,j))
}
function foliage(x,y,rx,ry){
 for(let row=-ry;row<=ry;row++){
  const width=Math.ceil(rx*Math.sqrt(1-(row/ry)**2))
  solid(x-width,y+row,width*2+1,1)
 }
}
function free(x,y){
 return x>=LEFT+16&&x<=RIGHT-16&&y>=63&&y<=levelHeight-23&&!blocked[cell(Math.round(x),Math.round(y))]
}
function clearLine(x,y,tx,ty){
 // Visit every cell the segment crosses. Sampling at intervals let a planned
 // route skim a corner that the shorter steps of the walk then ran into.
 if(!free(tx,ty))return false
 let cx=Math.round(x),cy=Math.round(y)
 const dx=tx-x,dy=ty-y,sx=Math.sign(dx),sy=Math.sign(dy)
 let nx=Math.abs(Math.round(tx)-cx),ny=Math.abs(Math.round(ty)-cy)
 let atX=nx?(cx+sx*.5-x)/dx:Infinity,atY=ny?(cy+sy*.5-y)/dy:Infinity
 while(nx||ny){
  if(nx&&(!ny||atX<atY)){cx+=sx;nx--;atX+=1/Math.abs(dx)}
  else{cy+=sy;ny--;atY+=1/Math.abs(dy)}
  if(blocked[cell(cx,cy)])return false
 }
 return true
}
function walkableSpot(x,y){
 if(free(x,y))return {x,y}
 for(let n=1;n<65;n++)for(let j=-n;j<=n;j++){
  for(const [dx,dy] of [[j,-n],[j,n],[-n,j],[n,j]])if(free(x+dx,y+dy))return {x:x+dx,y:y+dy}
 }
 return {x:150,y:168}
}
// Fixed coordinates in map units. Decoration uses a separate seed.
const groves=[
 {
  trees:[
   [-10,44,1.39907],[-10,308,1.01955],[14,52,1.52437],[14,306,1.19292],[37,40,1.3052],
   [37,309,1.33964],[68,45,1.45409],[68,312,1.43874],[92,48,1.11211],[92,303,1.19389],
   [114,59,1.06551],[114,305,1.60791],[140,49,1.36874],[161,55,1.00829],[182,50,1.51109],
   [209,58,1.57161],[209,310,1.5683],[229,37,1.20226],[229,307,1.22976],[251,55,1.0374],
   [251,308,1.30332],[281,40,1.09609],[281,303,1.42788],[312,58,1.4882],[312,306,1.37287],
   [332,59,1.23038],[332,308,1.37403],[352,305,1.23236],[377,307,1.50006],[400,36,1.31505],
   [400,301,1.44124],[425,58,1.37687],[425,309,1.18795],[449,59,1.28706],[449,302,1.6287],
   [479,56,1.31818],[479,307,1.37933],[510,52,1.04035],[510,306,1.52858],[538,45,1.32428],
   [538,312,1.36974],[42,102,1.1],[187,91,1.1],[313,84,1.1],[32,232,1.1],
   [71,246,1.1],[257,236,1.1],[294,250,1.1],[446,243,1.1],[482,233,1.1],
   [1,83,1.28],[1,125,1.28],[1,235,1.28],[1,271,1.28],[511,83,1.28],
   [511,125,1.28],[511,235,1.28],[511,271,1.28]
  ],
  bushes:[[444,253,0.44],[179,232,0.44],[121,252,0.44],[328,257,0.44],[35,242,0.44],[248,233,0.44],[111,249,0.44],[421,260,0.44],[175,247,0.44],[463,258,0.44],[55,124,0.56],[140,122,0.56],[208,103,0.56],[307,106,0.56],[466,112,0.56],[250,223,0.56],[239,218,0.56],[277,224,0.56],[74,226,0.56]]
 },
 {
  trees:[
   [-10,46,1.39912],[-10,301,1.61047],[20,44,1.2739],[20,309,1.25362],[48,50,1.35653],
   [48,311,1.25521],[68,54,1.43129],[68,302,1.12021],[93,59,1.31007],[93,305,1.19275],
   [114,41,1.12299],[114,304,1.21048],[139,57,1.22398],[139,309,1.24737],[164,46,1.20458],
   [164,301,1.47574],[185,38,1.55414],[185,304,1.1994],[214,36,1.56861],[214,308,1.45185],
   [245,52,1.30789],[245,307,1.59391],[270,303,1.42038],[299,312,1.19765],[327,46,1.11123],
   [327,302,1.14985],[353,59,1.15227],[353,311,1.37528],[384,50,1.22181],[384,306,1.46855],
   [412,48,1.41727],[412,307,1.37354],[434,51,1.00612],[434,310,1.39296],[463,39,1.24005],
   [463,302,1.28708],[487,41,1.047],[487,308,1.30215],[512,53,1.26112],[512,305,1.47498],
   [536,51,1.29547],[536,305,1.3576],[417,62,1.25],[8,59,1.25],[249,80,1.25],
   [452,66,1.25],[67,91,1.25],[410,60,1.25],[184,73,1.25],[226,86,1.25],
   [256,66,1.25],[235,76,1.25],[127,66,1.25],[166,68,1.25],[445,62,1.25],
   [385,84,1.25],[117,82,1.25],[491,89,1.25],[337,59,1.25],[430,68,1.25],
   [41,86,1.25],[101,88,1.25],[233,80,1.25],[46,254,1.25],[85,247,1.25],
   [135,259,1.25],[448,244,1.25],[471,246,1.25],[216,259,1.25],[1,83,1.28],
   [1,125,1.28],[1,235,1.28],[1,271,1.28],[511,83,1.28],[511,125,1.28],
   [511,235,1.28],[511,271,1.28]
  ],
  bushes:[[372,264,0.44],[360,247,0.44],[60,262,0.44],[43,251,0.44],[399,254,0.44],[500,237,0.44],[203,251,0.44],[442,259,0.44],[371,255,0.44],[150,241,0.44]]
 },
 {
  trees:[
   [-92,307,1.4],[-66,310,1.3],[-38,306,1.5],[545,309,1.4],[572,306,1.3],[600,310,1.5],[-66,140,1.25],[578,140,1.25],[-72,252,1.3],[586,252,1.3],
   [-10,309,1.38689],[14,310,1.38623],[39,309,1.24259],[65,311,1.62566],[96,305,1.58373],
   [116,311,1.58428],[136,306,1.47019],[166,307,1.0766],[189,308,1.59004],[219,311,1.24616],
   [250,306,1.214],[273,302,1.01003],[293,307,1.0855],[316,307,1.28048],[341,310,1.59618],
   [372,311,1.11918],[392,301,1.17655],[417,302,1.04058],[440,302,1.28604],[471,310,1.1158],
   [496,301,1.04165],[520,312,1.01817],[16,144,1.2],[16,241,1.35],[106,144,1.2],
   [106,241,1.35],[408,144,1.2],[408,241,1.35],[496,144,1.2],[496,241,1.35],
   [-93,83,1.28],[-93,125,1.28],[-93,235,1.28],[-93,271,1.28],[605,83,1.28],
   [605,125,1.28],[605,235,1.28],[605,271,1.28]
  ],
  bushes:[[-34,250,0.5],[-18,132,0.5],[532,134,0.5],[548,250,0.5],[147,250,0.44],[7,251,0.44],[187,263,0.44],[37,238,0.44],[53,256,0.44],[89,246,0.44],[123,243,0.44],[443,243,0.44],[407,244,0.44]]
 }
]
const crownLobes=[[0,1,17],[-11,-1,11],[11,0,10],[-7,-8,12],[7,-7,11],[0,-12,11]]
function sceneBuild(id){
 room=id;blocked.fill(0)
 levelHeight=northTrail(id)?trailHeight:H
 if(terrain.height!==levelHeight*2)terrain.height=levelHeight*2
 if(id<2){
  solid(LEFT,0,MAPW,78);solid(LEFT,0,PAD+74,levelHeight);solid(438,0,RIGHT-438,levelHeight)
  solid(LEFT,241,PAD+230,55);solid(282,241,RIGHT-282,55)
  for(const [,x,y,w,h] of roadside[id])solid(x-w/2,y-h,w,h)
  if(id===0)for(const [x,y] of trailHomes)solid(x-42,y-67,84,71)
  else solid(142,312,69,43)
  for(const x of [221,291])solid(x-5,82,11,18)
  solid(trailGuide.x-8,trailGuide.y-12,16,14)
  scenery.build(0,[]);g=screenCtx;return
 }
 if(id>=ISLES){buildIsle();g=screenCtx;return}
 if(id===3){
  solid(LEFT,0,MAPW,98);solid(LEFT,0,PAD+53,H);solid(459,0,RIGHT-459,H)
  solid(LEFT,254,MAPW,34)
  solid(156,166,29,15)
  scenery.build(0,[]);g=screenCtx;return
 }
 solid(LEFT,0,MAPW,108)
 function crown(x,y,s){
  for(const [a,b,n] of crownLobes){
   const k=Math.max(4,n*s|0)
   foliage(x+(a*s|0),y+(b*s|0)-2,k,Math.ceil(k*.72)+2)
  }
 }
 const {trees,bushes}=groves[id]
 for(const [x,y,s] of trees){
  solid(x-8,y-25,18,26)
  crown(x+1,y-23,s)
 }
 for(const [x,y,s] of bushes)crown(x,y,s)
 const actor=CAST[id]
 solid(actor.x-8,actor.y-12,16,14)
 scenery.build(0,[])
 g=screenCtx
}
function beacon(x,y,type='!'){
 const bob=Math.round(sin(time*4)*2);y+=bob
 for(let j=-10;j<=10;j++){let w=10-Math.abs(j);r(x-w,y+j,w*2+1,1,ink);if(w>1)r(x-w+2,y+j,2*w-3,1,gold)}
 if(type==='!'){r(x-1,y-5,3,6,ink);r(x-1,y+2,3,2,ink)}
 else{r(x-1,y-4,2,9,ink);for(let j=-4;j<=4;j++)r(x+j,y-4+Math.abs(j),1,2,ink)}
}
