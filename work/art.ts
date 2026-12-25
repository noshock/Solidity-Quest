const world=$('world'),screenCtx=world.getContext('2d')
const terrain=document.createElement('canvas')
terrain.width=1024;terrain.height=576
let g=terrain.getContext('2d'),seed=4,time=0
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const ri=n=>Math.floor(rand()*n),pick=a=>a[ri(a.length)],sin=Math.sin,cos=Math.cos
const ink='#241f38',snow='#fff4cd',gold='#ffcc4f',dark='#29334c'
function r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function oval(x,y,w,h,c){
 for(let j=-h;j<=h;j++){let n=Math.round(w*Math.sqrt(1-(j/h)**2));r(x-n,y+j,n*2+1,1,c)}
}
function shadow(x,y,w,h){oval(x,y,w,h,'#13274450')}
function sprite(rows,pal,x,y,flip=false,scale=1){
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const c=pal[row[i]];if(c)r(x+(flip?row.length-1-i:i)*scale,y+j*scale,scale,scale,c)}})
}
function drop(x,y,kind){
 const h=Math.round(sin(time*4+x)*1.7)
 shadow(x,y,6,2);y-=10+h
 if(kind==='key'){
 sprite(['..xxxx........','xxggggxx......','xgwwgggxxxxxxx','xwgxxggwwwwwwx','xggxxggggggggx','xxggggxxgxggxx','..xxxx.xxxggx.','..........xxx.'],{x:'#773743',w:snow,g:gold},x-7,y-3)
 }else{
 const w=Math.round(1+Math.abs(sin(time*3+x))*3)
 oval(x,y,w,5,'#82412a');oval(x,y,w-1,4,'#ffb326');r(x-w+1,y-3,1,5,snow);r(x,y-4,w,1,'#ffea65');r(x,y-2,1,5,'#ffe798')
 }
}
// Fill at pixel centers to preserve sharp silhouettes at any display scale.
function polygon(c,...v:number[]){
 let top=100,bottom=-100
 for(let i=1;i<v.length;i+=2){top=Math.min(top,v[i]);bottom=Math.max(bottom,v[i])}
 for(let y=top;y<bottom;y++){
  const xs:number[]=[]
  for(let i=0,j=v.length-2;i<v.length;j=i,i+=2){
   if((v[i+1]>y)===(v[j+1]>y))continue
   xs.push(Math.round(v[i]+(y+.5-v[i+1])*(v[j]-v[i])/(v[j+1]-v[i+1])))
  }
  xs.sort((a,b)=>a-b)
  for(let i=0;i<xs.length;i+=2)r(xs[i],y,xs[i+1]-xs[i],1,c)
 }
}
