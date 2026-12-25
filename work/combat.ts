// Time in seconds. The blade, the trail and the damage event use one timeline.
const combat=(()=>{
 const duration=.33,contact=.105
 let aim=0,reverse=false,since=1,locked=1
 const sparks:any[]=[]
 function smooth(v:number){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 function reset(){
  sparks.length=0;hero.swing=0;since=1;locked=1
 }
 function start(foe){
  reverse=since<.62&&!reverse
  since=0;hero.swing=duration
  if(foe)hero.dir=foe.x>=hero.x?1:-1
  locked=hero.dir
  aim=foe?Math.atan2(foe.y-hero.y+1,Math.abs(foe.x-hero.x)):0
 }
 function tick(dt){
  for(const s of sparks)s.age+=dt
  while(sparks.length&&sparks[0].age>.55)sparks.shift()
  since+=dt
  if(hero.swing<=0)return
  const prev=duration-hero.swing
  hero.swing=Math.max(0,hero.swing-dt)
  if(prev<contact&&duration-hero.swing>=contact)resolveStrike()
 }
 function pose(t){
  const sign=reverse?-1:1
  const wind=smooth(t/.052),cut=smooth((t-.052)/.106),recover=smooth((t-.19)/.14)
  const thrust=(1-recover)*smooth((t-.045)/.067)
  const lean=Math.round((7*thrust-3*wind*(1-thrust))*(1-recover))
  const low=Math.round(3*wind*(1-recover)-2*thrust)
  const start=aim*.67-sign*1.33,end=aim*.67+sign*1.33
  const bias=sin(cut*Math.PI)*.33*aim
  const angle=-1+(1-recover)*wind*(1+start+(end-start)*cut+bias)
  const x=lean+15+Math.round(cos(angle)*8*wind*(1-recover))
  const y=-17+low+Math.round(sin(angle)*8*wind*(1-recover))
  const reach=1-Math.max(0,sin(angle))*.4*(1-Math.abs(sin(aim)))
  return {lean,low,angle,x,y,reach}
 }
 function arc(t,outer,width,color,tail){
  const points=[]
  for(let edge=0;edge<2;edge++)for(let j=0;j<=18;j++){
   const k=(edge?18-j:j)/18
   const v=pose(Math.max(.052,Math.min(.158,t-tail*(1-k))))
   const radius=outer-(edge?width*k:0)
   points.push(Math.round(v.x+cos(v.angle)*radius),Math.round(v.y+sin(v.angle)*radius*v.reach))
  }
  polygon(color,...points)
 }
 function knight(){
  if(hero.swing<=0)castArt.draw(3,hero.x,hero.y,hero.dir,hero.walk,0,hero.hurt,hero.back)
  else castArt.draw(3,hero.x,hero.y,locked,false,hero.swing,hero.hurt)
 }
 function weapon(){
  if(hero.swing<=0)return
  const t=duration-hero.swing,v=pose(t)
  g.save();g.translate(Math.round(hero.x*2)/2,Math.round(hero.y*2)/2);g.scale(locked*.5,.5)
  if(t>.052&&t<.248){
   g.save()
   g.globalAlpha=1-smooth((t-.156)/.092)
   arc(t,45,18,reverse?'#ff84284d':'#3198ff55',.106)
   arc(t,44,12,reverse?'#ffbb48cc':'#3adcffb8',.098)
   arc(t,43,7,reverse?'#fff5a6':'#caffff',.084)
   arc(t,42,3,'#fffefa',.072)
   arc(t,49,2,reverse?'#fff6b2':'#9afcff',.058)
   g.restore()
  }
  const h=v.lean+13,k=v.low-18
  polygon(ink,h-3,k-4,v.x+3,v.y-5,v.x+4,v.y+4,h-4,k+4)
  polygon('#aabdda',h-2,k-2,v.x+2,v.y-3,v.x+2,v.y+2,h-2,k+2)
  g.translate(v.x,v.y)
  g.save();g.scale(1,v.reach);castArt.sword(v.angle+Math.PI/2);g.restore()
  oval(0,0,5,5,ink);oval(0,0,4,3,'#7580a4');r(-3,-3,6,3,'#cddfff');r(-2,-3,3,1,snow)
  g.restore()
 }
 function impact(x,y,kind,dead=false){
  const colors=kind<0?['#ff5e61','#ffd784','#fffbc7']:enemies.palettes[kind].slice(3)
  const bits=[]
  const n=dead?22:10
  for(let i=0;i<n;i++){
   const a=(i+Math.random()*.4)*Math.PI*2/n
   const speed=(dead?28:19)+Math.random()*38
   bits.push({dx:cos(a)*speed,dy:sin(a)*speed-(dead?28:6),color:colors[i%colors.length],size:2+Math.floor(Math.random()*4)})
  }
  sparks.push({x,y,age:0,dead,bits,reverse,heroHit:kind<0})
 }
 function effects(){
  for(const s of sparks){
   const t=s.age,end=s.dead ? .52 : .27
   if(t>=end)continue
   g.save();g.translate(Math.round(s.x*2)/2,Math.round(s.y*2)/2);g.scale(.5,.5)
   if(t<.145){
    const q=t/.145
    const a=s.heroHit?'#ff624b':s.reverse?'#ffa832':'#53e9ff'
    g.globalAlpha=1-q*q
    g.strokeStyle=a;g.lineWidth=2
    g.beginPath();g.arc(0,0,6+q*28,0,Math.PI*2);g.stroke()
    for(const [c,k] of [[a,1],['#fff9d6',.75]] as const){
     const pts=[]
     for(let i=0;i<16;i++){
      const size=(i%2?6:i%4===0?28:16)*k*(1-q)
      pts.push(Math.round(cos(i*Math.PI/8+.4)*size),Math.round(sin(i*Math.PI/8+.4)*size))
     }
     polygon(c,...pts)
    }
   }
   g.globalAlpha=1-smooth(t/end)
   for(const b of s.bits){
    const x=Math.round(b.dx*t*2),y=Math.round(b.dy*t*2+120*t*t)
    const k=Math.max(1,Math.round(b.size*(1-t/end)))
    if(s.dead){
     oval(x,y,k+1,k+1,ink);oval(x,y,k,k,b.color);r(x-1,y-1,2,1,snow)
    }else{
     const u=Math.round(b.dx*.08),v=Math.round(b.dy*.08)
     polygon(b.color,x-u,y-v,x+k,y,x+u,y+v,x-k,y)
     r(x,y,2,2,snow)
    }
   }
   g.restore()
  }
 }
 return {start,tick,reset,knight,weapon,impact,effects,pose,duration}
})()
