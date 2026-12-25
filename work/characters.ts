// The cast is drawn at two art pixels per map unit. The origin is at eye level
// and the soles sit on row 38. Only the current animation poses are rasterized.
const castArt=(()=>{
 const edge='#1c1932',night='#343051',iron='#595b85',slate='#8895ba',silver='#c0d4eb',ice='#f1fcff'
 const bronze='#90412e',ochre='#da7932',amber='#ffba44',sun='#ffed96',cream='#fffbe0'
 const ruby='#871e43',red='#d32a49',coral='#ff624e',rose='#ffa37b'
 const sea='#13668a',aqua='#1dd7dd',mint='#99fff1',blush='#f28a65',skin='#ffc481',light='#ffe3a8'
 const frames=new Map<string,HTMLCanvasElement>()
 const box=r
 function at(x,y,fn,dir=1){
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(dir,1);fn();g.restore()
 }
 function pair(fn){
  fn();at(0,0,fn,-1)
 }
 const shape=polygon
 function jewel(x,y,n,glow=false){
  at(x,y,()=>{
   shape(edge,0,-n-3,n+2,0,0,n+3,-n-2,0)
   shape(amber,0,-n-1,n+1,0,0,n+1,-n-1,0)
   shape(sun,0,-n-1,0,0,-n-1,0)
   shape(sea,0,1-n,n-1,0,0,n-1,1-n,0)
   shape(glow?mint:aqua,0,1-n,n-1,0,0,n-2,2-n,-1)
   box(-1,-2,2,2,ice)
  })
 }
 function star(x,y,n,c=cream){
  box(x-n,y,n*2+1,1,c);box(x,y-n,1,n*2+1,c)
  if(n>2)box(x-1,y-1,3,3,c)
 }
 function eye(x,y,blink,iris=sea){
  box(x-1,y,6,2,edge)
  if(blink)return
  box(x,y+1,4,5,edge);box(x+1,y+4,2,2,iris);box(x,y+1,2,2,ice)
 }
 function shoe(x,y){
  at(x,y,()=>{
   shape(edge,-5,-13,4,-13,5,-6,9,-4,9,0,6,1,-5,1)
   box(-3,-10,6,8,iron);box(-3,-9,3,5,slate)
   box(-4,-11,8,2,amber);box(-3,-11,3,1,sun)
   shape(night,-4,-5,4,-6,7,-4,7,-1,-4,-1)
   shape(slate,-3,-4,4,-5,7,-3,7,-2,-3,-2)
   box(0,-4,4,1,ice)
  })
 }
 function sword(angle){
  // Re-rasterize the blade for each swing pose, including its beveled ridge.
  function part(c,...v:number[]){
   const pts=[]
   for(let i=0;i<v.length;i+=2)pts.push(Math.round(v[i]*cos(angle)-v[i+1]*sin(angle)),Math.round(v[i]*sin(angle)+v[i+1]*cos(angle)))
   shape(c,...pts)
  }
  part(edge,-3,9,-3,-3,-10,-5,-9,-11,-4,-9,-4,-31,0,-39,5,-31,5,-9,10,-11,10,-5,3,-3,3,9)
  part('#6c89b0',-2,-7,-2,-30,0,-36,3,-30,3,-7)
  part(ice,-2,-8,-2,-30,0,-36,1,-9)
  part('#aff4ff',0,-19,3,-24,3,-20,0,-15)
  part(ochre,-8,-9,0,-6,8,-9,8,-6,0,-3,-8,-6)
  part(sun,-8,-9,0,-7,8,-9,8,-8,0,-5,-8,-8)
  part(amber,-1,-5,2,-5,2,8,-1,8)
  part(aqua,-3,-6,0,-9,3,-6,0,-3)
 }
 function warrior(phase,walk,hit,blink){
  const stride=walk?sin(phase*Math.PI/4):0,bob=walk?Math.round(Math.abs(stride)*2):phase%2
  const swing=hit<0?null:combat.pose(hit/100)
  const lean=swing?.lean??0,drop=swing?.low??-bob
  const wind=swing?Math.max(1,lean+4):walk?Math.round(5+stride*3):phase%3
  // Split crimson cape and blue surcoat.
  shape(edge,-11,9,9,11,12,32,-6,31,-15,35,-14,31,-26-wind,33,-19,22)
  shape(ruby,-10,11,3,15,9,30,-11,29,-22-wind,31,-17,20)
  shape(red,-10,12,-7,17,-20-wind,30,-16,21)
  shape(coral,-12,14,-16,23,-22-wind,30,-17,21)
  shape(red,-5,18,-6,27,-14,30)
  shoe(-7-Math.round(stride*3),37-Math.round(Math.max(0,stride)*5))
  shoe(6+Math.round(stride*3)+Math.max(0,lean),37-Math.round(Math.max(0,-stride)*5))
  at(lean,drop,()=>{
   shape(edge,-11,9,11,9,14,18,10,22,12,30,3,32,-11,30,-10,21,-14,16)
   shape('#263e95',-9,13,10,12,8,21,10,28,3,30,-9,28)
   shape('#497bdb',-5,13,9,13,7,28,1,29,-4,27)
   shape('#8fccfa',-4,14,8,15,3,20,-4,18)
   box(-10,21,21,5,edge);box(-9,22,18,2,bronze)
   box(0,21,6,5,amber);box(1,21,4,1,sun);box(2,22,2,2,bronze)
   box(-8,27,16,1,amber)
   // Pauldrons and gauntlets.
   pair(()=>{
    shape(edge,8,11,15,11,19,17,18,20,15,21,16,26,12,29,8,26,8,20,6,18)
    shape(iron,9,12,14,12,17,17,16,19,9,19,8,17)
    shape(silver,9,12,14,12,16,16,9,17)
    box(10,13,4,2,ice);box(10,18,7,2,amber);box(11,18,3,1,sun)
    box(10,21,4,5,slate);box(10,21,4,2,silver);box(13,23,2,2,iron)
   })
   shape(ruby,-14,10,12,8,10,15,2,19,-9,16)
   shape(red,-12,10,9,11,4,16,-7,15)
   shape(coral,-10,12,4,14,7,12,4,16,-6,14)
   jewel(-6,14,3)
   // Plume streams behind a ridged, open-faced helm.
   at(-1,-13,()=>{
    shape(edge,5,1,1,-9,-6,-14,-17,-14,-24,-10,-29,-2-wind,-23,-4-wind,-26,1-wind,-19,-1-wind,-20,2-wind,-10,-4,-3,-3,0,4)
    shape(ruby,3,0,-1,-8,-8,-12,-16,-12,-22,-9,-25,-5-wind,-18,-8,-22,-2-wind,-13,-6,-16,-2-wind,-8,-6,-1,-4)
    shape(red,1,-4,-7,-12,-16,-12,-24,-7-wind,-15,-9,-18,-5-wind,-9,-8,-4,-6)
    shape(coral,-2,-7,-7,-12,-16,-12,-21,-9-wind,-14,-10,-13,-8,-9,-10)
    box(-13,-12,6,1,rose);box(-3,-6,6,5,edge);box(-2,-5,4,3,amber)
   })
   shape(edge,-16,-6,-12,-13,-4,-17,6,-17,13,-13,17,-7,18,0,14,1,14,8,9,12,-3,12,-13,9,-16,3)
   shape(iron,-14,-6,-10,-12,-3,-15,6,-15,12,-12,15,-7,16,-2,-6,1,-8,8,-13,6)
   shape(slate,-13,-6,-9,-12,0,-15,7,-14,13,-10,15,-5,-5,-2,-11,1)
   shape(silver,-11,-7,-7,-12,0,-15,7,-14,12,-10,14,-7,0,-5,-7,-3)
   shape(ice,-8,-8,-4,-12,1,-14,6,-13,0,-11,-4,-8)
   shape(iron,1,-15,4,-15,8,-11,9,-4,6,-4,5,-11)
   shape(ice,2,-15,5,-15,8,-12,9,-6,7,-6,6,-11)
   shape(edge,-6,-4,16,-7,17,-1,-4,3)
   shape(silver,-5,-4,15,-7,16,-3,-4,1)
   for(let i=0;i<4;i++)box(-1+i*4,-3-Math.floor(i/2),2,2,iron)
   shape(blush,-5,2,13,0,13,7,9,10,1,10,-5,7)
   shape(light,-2,3,13,1,13,7,9,10,2,9)
   eye(-1,2,blink);eye(8,1,blink)
   box(5,8,3,1,bronze);box(-2,7,3,1,blush)
   shape(edge,-14,-1,-7,-5,-3,-2,-4,5,-1,10,-7,11,-13,8)
   shape(slate,-12,0,-7,-3,-5,-1,-6,5,-4,8,-8,9,-11,7)
   oval(-9,2,4,4,bronze);oval(-9,2,3,3,amber);box(-11,0,3,2,sun);box(-9,2,2,2,ochre)
   // Small kite shield on the leading forearm.
   at(-14-Math.round(lean*.5),22+Math.round(stride*2)-Math.abs(lean),()=>{
    shape(edge,-8,-5,-1,-9,8,-6,8,2,3,9,-3,7,-8,1)
    shape(amber,-6,-4,-1,-7,6,-5,6,2,3,7,-2,5,-6,1)
    shape('#244994',-5,-3,-1,-5,5,-4,5,1,2,5,-2,3,-5,0)
    shape('#588cde',-5,-3,-1,-5,2,4,-2,3,-5,0)
    star(0,-1,3,sun)
   })
   if(hit>=0)return
   at(16,21+Math.round(stride),()=>{
    sword(.56+stride*.1)
    if(!walk&&hit<0&&phase===3)star(15,-24,3,ice)
    oval(-1,0,5,4,edge);oval(-1,-1,4,3,iron);box(-4,-3,6,3,silver);box(-3,-3,4,1,ice)
   })
  })
 }

 function staff(x,y,tick,leaf){
  at(x,y,()=>{
   box(-3,0,6,38-y,edge);box(-1,2,3,35-y,bronze);box(-1,3,1,33-y,amber)
   for(const j of [7,10,34-y]){box(-3,j,6,3,edge);box(-2,j,4,2,amber);box(-2,j,2,1,sun)}
   if(leaf){
    shape(edge,0,3,0,-4,5,-9,12,-10,9,-2,4,2)
    shape('#29ba83',1,1,4,-6,10,-8,7,-2)
    shape(mint,1,1,4,-6,10,-8,5,-5)
   }
   oval(0,-3,10,11,'#3efbff28')
   shape(edge,-9,-6,-4,-1,4,-1,9,-6,8,2,3,7,-3,7,-8,2)
   shape(ochre,-7,-2,0,2,7,-2,3,5,-3,5)
   shape(sun,-7,-2,0,2,7,-2,2,4,-2,4)
   jewel(0,-4+tick,6,tick===1)
   star(-4,-7+tick,tick===1?3:1)
   box(4,-14-tick,2,2,mint)
   oval(1,24-y,5,5,edge);oval(1,24-y,3,3,blush);box(-2,21-y,5,3,light)
  })
 }
 function eldrin(tick,blink,speak){
  const purple='#472684',iris='#7848c7',violet='#ac70ef',lilac='#e2acff',beard='#9a9cbf'
  pair(()=>shoe(6,37))
  shape(edge,-13,7,11,7,18,16,22,25,16,29,14,28,18,35,4,37,-18,35,-15,27,-23,23,-18,13)
  shape(purple,-12,10,11,10,17,18,20,24,15,27,11,23,15,33,3,35,-15,33,-11,24,-20,22)
  shape(iris,-9,12,8,11,13,31,6,33,-9,32,-6,20,-14,23)
  shape(violet,-7,18,-5,20,-7,31,-11,32)
  shape(amber,-15,30,0,32,15,30,16,33,0,35,-16,33)
  shape(night,0,16,5,17,9,34,-3,34)
  shape(sun,-1,18,1,18,-1,34,-4,34)
  shape(amber,4,18,6,17,10,34,7,34)
  shape(violet,12,13,18,19,19,24,13,22)
  box(13,22,6,3,amber);box(14,25,4,3,skin)
  star(-9,26,2);star(10,27,1,sun)
  at(0,tick,()=>{
   shape(edge,-16,-5,16,-5,15,4,18,12,13,10,14,16,9,15,6,21,3,19,0,26,-6,20,-8,21,-11,15,-15,16,-14,11,-18,13,-15,5)
   shape(beard,-14,-4,14,-4,13,4,15,10,11,8,12,14,7,12,6,18,3,16,0,23,-5,17,-7,19,-10,12,-13,13,-11,6,-15,9)
   shape(silver,-13,-3,13,-3,10,7,6,15,2,14,0,21,-3,14,-6,16,-11,6)
   shape(cream,-9,6,7,7,8,12,4,11,2,17,0,13,-2,19,-5,11,-8,13)
   oval(0,0,11,9,bronze);oval(0,1,10,7,blush);box(-8,-1,16,6,skin)
   pair(()=>{
    eye(4,0,blink)
    shape(beard,1,0,4,-4,10,-3,12,0,6,-1,2,2)
    shape(cream,1,-1,5,-4,10,-3,12,-1,6,-2,2,1)
    shape(cream,0,6,4,4,9,7,14,5,11,10,6,11,1,8)
   })
   oval(0,5,3,2,blush);box(-2,4,3,1,light)
   if(speak){oval(0,9,3,2,edge);box(-1,10,3,1,coral)}else box(-2,8,4,1,bronze)
   // Bent hat, gold edging and a tiny constellation.
   shape(edge,-16,-10,-12,-23,-3,-36,6,-40,16,-37,21,-29,20,-24,13,-28,9,-26,16,-10,24,-6,22,-2,14,0,3,-4,-8,-4,-21,0,-24,-5)
   shape(purple,-14,-9,-10,-23,-2,-34,6,-38,15,-35,19,-28,13,-30,7,-27,14,-10)
   shape(iris,-14,-10,-9,-23,-2,-34,7,-38,13,-35,3,-31,6,-28,3,-19,8,-14)
   shape(violet,-12,-12,-9,-23,0,-35,7,-37,-1,-29,-5,-20,-4,-18)
   shape(lilac,-10,-20,-4,-29,-6,-23)
   shape(amber,-13,-16,-2,-19,11,-17,13,-12,-2,-14,-14,-11)
   shape(sun,-13,-16,0,-19,1,-17,-14,-13)
   shape(iris,-22,-5,-13,-11,-2,-14,12,-12,22,-5,14,-3,3,-6,-7,-6,-20,-2)
   shape(violet,-22,-5,-13,-11,-2,-14,8,-12,-6,-10)
   shape(lilac,-21,-5,-13,-10,-6,-11,-16,-7)
   jewel(5,-14,4)
   star(-2,-24,3,sun);star(4,-31,1);star(-12,-7,1)
   oval(19,-25,2,2,amber)
  })
  staff(-23,2,tick,false)
 }
 function lyra(tick,blink,speak){
  const pine='#104360',teal='#087e83',jade='#2ab995',lime='#9bf3b2',hair='#8a3237',copper='#d75a33',peach='#ff9961'
  pair(()=>shoe(6,37))
  // Swept cloak, ivory skirt and gold-trimmed sleeves.
  shape(edge,-15,1,15,1,16,13,22,24,16,25,19,33,8,32,0,36,-11,32,-20,34,-16,22,-20,19)
  shape(pine,-14,4,12,3,15,14,19,23,13,21,16,31,7,28,-17,31,-12,15)
  shape(silver,-6,11,6,11,12,30,0,34,-13,30)
  shape(cream,-4,11,6,14,8,29,0,33,-6,29)
  pair(()=>{
   shape(teal,3,12,12,10,17,20,11,23,15,30,6,27,3,17)
   shape(jade,8,12,12,13,16,20,11,18,10,22)
   shape(amber,2,14,5,15,8,26,15,29,15,31,6,28)
   box(10,20,6,3,amber);box(11,23,4,4,skin)
  })
  box(-7,19,14,4,bronze);box(-7,19,14,2,amber);jewel(0,20,3)
  at(0,tick,()=>{
   shape(edge,-18,-7,-13,-19,-5,-24,6,-23,15,-17,19,-7,18,6,21,11,15,12,15,18,7,16,0,20,-9,15,-17,18,-16,11,-21,9,-18,3)
   shape(pine,-16,-8,-11,-18,-4,-22,5,-21,13,-15,17,-6,16,7,18,10,13,10,13,15,5,13,0,18,-9,13,-15,15,-14,9,-18,8)
   shape(teal,-16,-7,-10,-18,-4,-22,5,-21,13,-15,17,-6,11,2,1,-8,-12,5,-15,12)
   shape(jade,-16,-7,-10,-18,-4,-22,5,-21,-5,-16,-12,-5,-15,4)
   shape(lime,-13,-12,-6,-21,-1,-21,-7,-18)
   shape(amber,-16,-2,-9,-12,0,-17,11,-12,17,-2,9,-8,0,-13,-10,-6)
   oval(0,0,14,14,edge);oval(0,1,13,13,hair)
   oval(0,2,11,10,blush);oval(0,3,10,9,skin);oval(1,4,8,7,light)
   pair(()=>{
    eye(4,0,blink,'#199b88');box(8,-1,2,2,edge)
    box(7,6,3,1,blush)
    shape(hair,0,-9,9,-10,14,-4,13,7,15,10,10,14,7,11,11,6,10,-1,5,-3,3,-6,0,-4)
    shape(copper,0,-10,10,-8,13,-3,12,7,13,10,9,12,11,8,11,-2,4,-6)
    shape(peach,5,-8,10,-6,12,-1,10,-3)
    box(12,6,2,4,amber);box(12,6,2,2,sun)
   })
   shape(copper,-8,-8,6,-10,-1,-4,-6,-2,-3,-6,-10,-2)
   shape(peach,-8,-8,4,-9,-3,-6)
   if(speak){oval(0,8,2,2,ruby);box(-1,9,3,1,coral)}
   else{box(-2,8,4,1,bronze);box(2,7,1,1,bronze)}
   jewel(0,-13,4)
   // Leaf pin and five-petaled blossom.
   shape(pine,-14,-12,-22,-23,-14,-21,-11,-15)
   shape(lime,-14,-13,-20,-21,-15,-19)
   shape(jade,-14,-9,-24,-13,-19,-15,-14,-13)
   for(const [x,y] of [[-4,0],[-1,-4],[3,-2],[3,3],[-2,4]])oval(-14+x,-11+y,3,3,cream)
   oval(-14,-11,3,3,ochre);oval(-15,-12,2,2,sun)
   shape(jade,-10,12,0,15,11,11,6,16,0,18,-7,16)
  })
  staff(21,3,tick,true)
 }

 function torren(tick,blink,speak){
  const dark='#433953',rock='#746480',stone='#a48c8c',sand='#d7b397',rim='#ffe2ad'
  const pulse=tick===1?mint:aqua
  pair(()=>{
   shape(edge,3,18,17,19,18,27,21,31,21,37,18,39,4,39,2,35)
   box(5,21,10,11,rock);box(5,26,11,3,amber);box(6,26,6,1,sun)
   shape(stone,5,31,15,30,19,32,19,36,5,36)
   box(6,31,10,2,sand);box(6,33,3,3,rock);box(15,33,2,3,rock)
  })
  at(0,tick,()=>{
   shape(edge,-20,5,20,5,17,19,13,26,0,30,-13,26,-17,19)
   shape(dark,-18,7,18,7,14,19,11,24,0,28,-12,24)
   pair(()=>{
    shape(rock,2,12,17,7,14,17,8,22,2,24)
    shape(stone,4,14,16,10,13,16,7,20)
    shape(amber,6,18,15,14,12,19,6,21)
    box(8,23,4,2,pulse)
    // Floating stone gauntlet and articulated fingers.
    at(0,tick,()=>{
     shape(edge,18,9,31,9,33,17,31,21,34,25,33,32,27,35,19,34,16,31,16,24,19,21)
     box(20,12,10,10,dark);box(21,16,9,3,sea);box(21,17,7,1,pulse)
     shape(rock,19,22,29,21,32,25,31,31,26,33,19,31)
     shape(stone,19,23,30,23,31,27,26,30,19,28)
     for(let j=0;j<3;j++){box(19+4*j,27,3,5,dark);box(19+4*j,27,3,3,sand)}
     box(18,20,14,5,edge);box(19,21,12,3,ochre);box(19,21,10,2,amber)
    })
    shape(edge,12,4,20,-2,29,-1,36,5,37,13,32,18,22,18,14,14)
    shape(rock,14,5,21,0,28,1,34,6,35,12,30,16,23,16,16,12)
    shape(stone,16,5,21,0,28,1,34,6,33,10,21,12)
    shape(sand,16,6,21,0,28,1,33,5,24,4,20,8)
    shape(rim,19,3,21,0,28,1,30,3,23,2)
    shape(amber,16,10,24,14,35,10,34,13,24,16,16,12)
    shape(dark,29,4,27,8,29,8,25,12,26,9,24,9)
    box(20,8,3,3,bronze);box(20,8,2,2,sun)
   })
   jewel(0,19,8,tick===1)
   if(tick===1)star(-2,17,3)
   // Carved crown and recessed luminous visor.
   at(0,tick,()=>{
    shape(edge,-17,-16,-13,-20,-7,-20,-5,-23,5,-23,7,-20,13,-20,17,-16,17,0,14,3,12,10,0,15,-12,10,-14,3,-17,0)
    shape(rock,-15,-15,-12,-18,12,-18,15,-15,15,-6,-15,-5)
    shape(stone,-15,-15,-12,-18,12,-18,15,-15,15,-10,-15,-10)
    shape(sand,-14,-15,-12,-18,12,-18,14,-15,5,-16,-6,-15,-14,-12)
    shape(amber,-15,-12,0,-10,15,-12,15,-9,0,-6,-15,-9)
    pair(()=>{
     shape(dark,1,-4,14,-7,14,0,11,2,10,9,3,11)
     shape(edge,1,-3,13,-6,12,1,4,3)
     shape(stone,7,4,13,1,10,8,6,10)
     shape(sand,7,4,12,2,9,5)
     if(blink)box(4,-1,7,1,sea)
     else{
      shape(pulse,3,-2,11,-4,10,0,5,1)
      box(6,-2,3,2,ice)
     }
     box(9,-16,2,5,rock)
    })
    shape(ochre,-5,-17,-3,-21,3,-21,5,-17,3,-6,0,4,-3,-6)
    shape(amber,0,-21,3,-21,5,-17,3,-6,0,4)
    jewel(0,-14,4)
    shape(rock,-6,4,0,6,6,4,5,10,0,12,-5,10)
    box(-4,6,8,speak?4:2,edge);box(-3,6,6,speak?3:1,speak?mint:sea)
   })
  })
 }
 function northWarrior(phase,walk){
  const stride=walk?sin(phase*Math.PI/4):0,sway=Math.round(stride*3)
  for(const side of [-1,1])shoe(side*7,37-Math.round(Math.max(0,side*stride)*5))
  at(0,walk?-Math.round(Math.abs(stride)*2):phase%2,()=>{
   at(16,20+sway,()=>sword(.47+stride*.13))
   pair(()=>{
    shape(edge,6,10,15,9,20,16,18,22,16,29,8,28)
    shape(iron,7,12,14,11,18,16,17,20,10,20)
    shape(silver,7,11,13,11,17,16,8,16)
    box(10,12,4,2,ice);box(11,18,6,2,amber);box(13,22,3,4,slate)
   })
   shape(edge,-12,10,12,10,16+sway,33,3+sway,31,-2+sway,35,-16+sway,32)
   shape(ruby,-10,12,10,12,14+sway,31,sway,29,-13+sway,31)
   shape(red,-9,13,8,13,11+sway,27,-10+sway,29)
   shape(coral,-8,13,-4,13,-7+sway,27,-10+sway,28)
   jewel(0,21,4)
   oval(0,-2,17,15,edge);oval(0,-3,15,13,iron);oval(0,-6,14,10,slate)
   oval(-2,-8,11,7,silver);box(-9,-11,6,3,ice)
   box(-15,1,31,4,edge);box(-14,1,29,2,amber)
   for(const x of [-11,-6,5,10])box(x,5,2,2,slate)
   shape(edge,-4,-15,-4,-22,3,-28,15,-26,21,-18,14,-20,15,-16,7,-20,3,-13)
   shape(red,-2,-16,-2,-22,4,-26,14,-24,17,-21,8,-23,2,-16)
   box(3,-25,8,2,coral);box(-3,-16,6,3,amber)
  })
 }
 function pose(id,walk=false,attack=0,back=false){
  const phase=walk?Math.floor(time*16)%8:Math.floor(time*2.6+id)%4
  const blink=(time+id*.83)%3.75<.13
  const speak=id!==3&&talking&&spokenWord!==-1&&sin(voice.currentTime*23)>.1
  const hit=attack>0?Math.round((combat.duration-attack)*100):-1
  const key=[id,phase,walk,blink,speak,hit,back].join('/')
  let frame=frames.get(key)
  if(!frame){
   frame=document.createElement('canvas');frame.width=128;frame.height=104
   const previous=g
   g=frame.getContext('2d');g.translate(60,48)
   const tick=[0,1,0,-1][phase]
   if(back)northWarrior(phase,walk)
   else if(id===3)warrior(phase,walk,hit,blink)
   else [eldrin,lyra,torren][id](tick,blink,speak)
   g=previous
   if(frames.size>=128)frames.delete(frames.keys().next().value)
   frames.set(key,frame)
  }
  return frame
 }
 function draw(id,x,y,dir=1,walk=false,attack=0,hurt=0,back=false){
  const width=id===2?17:id===3?11:13
  shadow(x,y,width,4);shadow(x,y,width-4,2)
  const frame=pose(id,walk,attack,back)
  g.save()
  g.translate(Math.round(x*2)/2,Math.round(y*2)/2)
  g.scale(back?.5:dir/2,.5)
  if(hurt>0&&Math.floor(time*14)%2)g.globalAlpha=.55
  g.drawImage(frame,-60,-86)
  g.restore()
 }
 function portrait(canvas,id){
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingEnabled=false
  ctx.clearRect(0,0,canvas.width,canvas.height)
  const top=[6,21,21,18][id]
  ctx.drawImage(pose(id),32,top,56,56,0,0,canvas.width,canvas.height)
 }
 return {draw,portrait,sword}
})()
