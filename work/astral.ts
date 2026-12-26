// Props for the advanced chapter: coins, relics, mirrors, seals, golems and masks.
function coinFace(x,y,size,mark){
 oval(x,y,size+2,size+2,ink);oval(x,y,size,size,'#a8622b');oval(x-1,y-1,size-2,size-2,gold)
 oval(x,y,size-5,size-5,'#d18a35');oval(x-1,y-1,size-6,size-6,'#ffdc83')
 for(let a=0;a<6.28;a+=.5)r(x+cos(a)*(size-3),y+sin(a)*(size-3),1,1,'#fff3bd')
 gem(x,y,Math.max(4,size*.45),mark)
}
function coinPile(x,y,n){
 for(let k=0;k<n;k++){
  const a=x+ri(3)-1,b=y-4*k
  oval(a,b,10,4,ink);oval(a,b-1,9,3,'#b87034');oval(a,b-2,9,3,k%3?gold:'#ffe09a')
 }
}
function mintPress(x,y,tone){
 for(const d of [-25,20]){r(x+d,y-61,7,61,ink);r(x+d+1,y-60,3,59,'#c98a55');r(x+d+4,y-60,2,59,'#7d4837')}
 r(x-31,y-69,63,11,ink);r(x-30,y-68,61,8,'#b56a43');r(x-30,y-68,61,2,'#ffce86')
 r(x-4,y-80,9,46,ink);for(let j=0;j<44;j+=4)r(x-3,y-79+j,7,2,j%8?'#dfe1ee':'#8f93ad')
 r(x-21,y-83,43,6,ink);r(x-20,y-82,41,3,gold);for(const d of [-22,19])oval(x+d,y-80,4,4,'#d6673f')
 r(x-15,y-37,31,9,ink);r(x-14,y-36,29,6,'#8f93ad');r(x-14,y-36,29,2,snow)
 r(x-32,y-13,65,14,ink);r(x-31,y-12,63,11,'#72404a');r(x-31,y-12,63,2,'#ffb06b')
 oval(x,y-17,13,5,'#8f3e28');oval(x,y-18,12,4,tone);gleam(x,y-20,26,'#ff9d3c')
}
function pictureFrame(x,y,w,h,kind,tone){
 r(x-w/2-4,y-4,w+8,h+8,ink);r(x-w/2-3,y-3,w+6,h+6,'#b87739');r(x-w/2-3,y-3,w+6,1,'#ffe7a0')
 r(x-w/2,y,w,h,ink)
 g.save();g.beginPath();g.rect(x-w/2+1,y+1,w-2,h-2);g.clip()
 const paper=['#24406f','#6d2f55','#1f5a52','#57407f','#7c4a2c','#2b2d55'][kind%6]
 r(x-w/2,y,w,h,paper)
 const m=y+h/2
 if(kind%6===0){oval(x+w/5,y+9,5,5,'#ffe9a8');polygon('#7ba0d0',x-w/2,y+h,x-w/6,y+h*.4,x+w/6,y+h);polygon('#d8e8ff',x-w/6-4,y+h*.56,x-w/6,y+h*.4,x-w/6+4,y+h*.56);r(x-w/2,y+h-6,w,6,'#3b7f6f')}
 if(kind%6===1){oval(x,m-3,7,8,'#ffd2a3');r(x-8,m-12,17,7,'#ffcf5b');polygon('#a83e58',x-13,y+h,x,m+3,x+13,y+h);r(x-4,m-4,2,2,ink);r(x+3,m-4,2,2,ink)}
 if(kind%6===2)for(let j=0;j<5;j++)gem(x-14+j*7,m+(j%2?4:-3),7,j%2?tone:'#8ff0c4')
 if(kind%6===3){oval(x,m,11,11,'#ffe9a8');oval(x+4,m-2,9,9,paper);for(let j=0;j<9;j++)r(x-w/2+3+ri(w-6),y+3+ri(h-6),1,1,snow)}
 if(kind%6===4){r(x-2,m-13,4,22,'#e9ecff');r(x-7,m+4,14,3,gold);r(x-1,m+7,2,7,'#d6673f')}
 if(kind%6===5){for(let j=0;j<4;j++)oval(x,m,15-j*4,9-j*2,j%2?paper:tone);oval(x,m,2,2,snow)}
 g.restore()
}
function relicDome(x,y,kind,tone){
 shadow(x,y,20,5)
 r(x-13,y-19,27,20,ink);r(x-12,y-18,25,18,'#cfc8e4');r(x+5,y-18,8,18,'#968dbb');r(x-16,y-23,33,6,ink);r(x-15,y-22,31,3,gold)
 oval(x,y-41,14,16,'#bcd9ff33');r(x-14,y-41,29,18,'#bcd9ff2b')
 if(kind%4===0){r(x-9,y-34,18,9,ink);r(x-8,y-33,16,7,gold);for(const d of [-8,-1,6])polygon(gold,x+d-1,y-33,x+d+1,y-42,x+d+4,y-33);gem(x,y-30,3,'#f04d69')}
 if(kind%4===1){oval(x,y-34,9,9,ink);oval(x,y-34,8,8,'#3f9e9a');oval(x-2,y-37,4,3,'#b7fff0');r(x-6,y-26,12,3,'#b87739')}
 if(kind%4===2)gem(x,y-36,12,tone)
 if(kind%4===3){polygon(ink,x-9,y-46,x+9,y-46,x+5,y-34,x-5,y-34);polygon('#e07a55',x-7,y-45,x+7,y-45,x+4,y-35,x-4,y-35);r(x-1,y-35,3,8,gold);r(x-6,y-27,13,3,gold)}
 for(let j=0;j<18;j++){r(x-14,y-41+j,1,1,snow);r(x+14,y-41+j,1,1,'#dff0ff9c')}
 for(let a=3.14;a<6.29;a+=.09)r(x+cos(a)*14,y-41+sin(a)*16,1,1,'#eef8ff')
 r(x-9,y-49,2,8,'#ffffffc0')
}
// The mirror holds a smaller mirror, as a call can hold another call.
function deepMirror(x,y,w,h,tone,depth=4){
 for(let k=0;k<depth;k++){
  const q=1-k*.25,a=Math.round(w*q),b=Math.round(h*q),t=y-Math.round((h-b)/2)
  oval(x,t-b+a/2,a/2+3,a/2+3,ink);r(x-a/2-3,t-b+a/2,a+7,b-a/2+3,ink)
  oval(x,t-b+a/2,a/2+2,a/2+2,k%2?'#8c9ed8':gold);r(x-a/2-2,t-b+a/2,a+5,b-a/2+2,k%2?'#8c9ed8':gold)
  const glass=['#4a74c9','#6d9be2','#9cc9f4','#d8f6ff'][k%4]
  oval(x,t-b+a/2,a/2,a/2,glass);r(x-a/2,t-b+a/2,a+1,b-a/2,glass)
  for(let j=0;j<b*.4;j++)r(x-a*.3+j*.5,t-b*.35-j,2,1,'#ffffff66')
 }
 gem(x,y-h/2+3,Math.max(3,w*.09),tone)
}
function waxSeal(x,y,size,c){
 for(const d of [-1,1]){polygon(ink,x+d*3,y+size*.5,x+d*(size*.95),y+size*1.75,x+d*size*.45,y+size*1.62,x+d*size*.2,y+size*1.95);polygon('#f1c25d',x+d*4,y+size*.55,x+d*(size*.8),y+size*1.6,x+d*size*.42,y+size*1.5,x+d*size*.24,y+size*1.75)}
 for(const [grow,tint] of [[2,ink],[0,'#8c1f3b'],[-2,c]])for(let k=0;k<11;k++){
  const a=k*.571,b=size*(k%2?.8:.72)
  oval(x+cos(a)*b,y+sin(a)*b,size*.34+grow,size*.34+grow,tint)
 }
 oval(x,y,size*.85,size*.85,c);oval(x,y,size*.68,size*.68,'#a5264a');oval(x+1,y+1,size*.6,size*.6,c)
 starShape(x,y,size*.48,'#ffd9c4','#8c1f3b')
}
function starShape(x,y,size,c,edge=ink){
 const shape=(q,n=.45)=>Array.from({length:10},(_,k)=>{const a=k*.6283-1.5708,d=k%2?q*n:q;return [x+cos(a)*d,y+sin(a)*d]}).flat() as number[]
 polygon(edge,...shape(size+3));polygon(c,...shape(size));polygon('#ffffff70',...shape(size*.55))
}
function letter(x,y,w,h,c){
 r(x-w/2-1,y-1,w+2,h+2,ink);r(x-w/2,y,w,h,'#f4dfb4');r(x+w/2-4,y,4,h,'#cfa873')
 for(const b of [y-3,y+h-3]){r(x-w/2-4,b,w+8,7,ink);r(x-w/2-3,b+1,w+6,5,'#e8c890');r(x-w/2-3,b+1,w+6,1,snow)}
 for(let b=y+8;b<y+h-15;b+=5)r(x-w/2+5,b,w-14-ri(9),1,'#7d5147')
 oval(x,y+h-11,6,6,'#8c1f3b');oval(x,y+h-12,5,5,c)
}
function golem(x,y,size,c,glow){
 g.save();g.translate(x,y);g.scale(size,size)
 shadow(0,0,15,4)
 for(const d of [-9,2]){r(d,-9,8,10,ink);r(d+1,-8,6,8,c);r(d+1,-8,6,2,'#ffffff55')}
 for(const d of [-20,12]){r(d,-31,9,22,ink);r(d+1,-30,7,20,c);r(d+1,-30,2,20,'#ffffff44');r(d,-12,9,6,ink);r(d+1,-11,7,4,'#c98a55')}
 r(-12,-34,25,26,ink);r(-11,-33,23,24,c);r(-11,-33,23,3,'#ffffff66');r(6,-30,6,21,'#00000033')
 r(-8,-47,17,14,ink);r(-7,-46,15,12,c);r(-7,-46,15,2,'#ffffff66')
 for(const d of [-5,3]){r(d,-41,4,3,ink);r(d+1,-41,2,2,glow)}
 starShape(1,-22,6,glow);g.restore()
}
function theaterMask(x,y,size,c,happy){
 g.save();g.translate(x,y);g.scale(size,size)
 polygon(ink,-15,-19,0,-15,15,-19,16,2,9,15,0,21,-9,15,-16,2)
 polygon(c,-13,-16,0,-12,13,-16,14,1,8,13,0,18,-8,13,-14,1)
 polygon('#ffffff4d',-13,-16,0,-12,0,18,-8,13,-14,1)
 for(const d of [-1,1]){
  for(let k=0;k<7;k++)r(d*(4+k)-(d<0?1:0),-5+(happy?-Math.round(sin(k*.5)*3):Math.round(sin(k*.5)*2)-2),1,4,ink)
  r(d*8-3,happy?-12:-11,7,2,'#7d3b3b')
 }
 r(-1,-3,3,7,'#00000044')
 for(let k=-7;k<=7;k++){const b=(happy?-1:1)*Math.round(k*k*.085);r(k,9+b+(happy?1:-3),1,happy?4:3,ink)}
 oval(-9,4,2,2,'#ff8d8d88');oval(9,4,2,2,'#ff8d8d88');gem(0,-13,4,gold);g.restore()
}
function drape(x,y,w,h,c){
 r(x,y,w,h,ink)
 for(let a=0;a<w;a+=6){r(x+a,y,6,h-2,c);r(x+a,y,2,h-2,'#ffffff30');r(x+a+4,y,2,h-2,'#00000044')}
 r(x,y+h-5,w,3,gold)
}
