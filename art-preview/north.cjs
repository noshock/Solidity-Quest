const {createCanvas}=require('@napi-rs/canvas'),fs=require('node:fs'),{transformSync}=require('../work/node_modules/esbuild')
const code=['art','maps','scenery','keep','play','characters','starfall','citadel','districts'].map(f=>fs.readFileSync(f+'.ts','utf8')).join('\n;\n')
const grid=createCanvas(1536,1024)
const c=grid.getContext('2d');c.imageSmoothingEnabled=false
const CAST=require('../work/voices/cast.json')
while(CAST.length<27)CAST.push({...CAST[0]})
const check=`
const state={signals:[]},combat={},talking=false
prepareIsles()
for(const [j,id] of [0,1,2,4,9,26].entries()){
 sceneBuild(id)
 g=c; g.save();g.translate(j%3*512,Math.floor(j/3)*512)
 g.drawImage(terrain,0,0,W,levelHeight)
 castArt.draw(3,256,levelHeight-54,1,true,0,0,true);castArt.draw(0,CAST[id].x,CAST[id].y)
 g.restore()
}`
require('node:vm').runInNewContext(transformSync(code+check,{loader:'ts'}).code,{CAST,ISLES:4,c,SCENES:[],document:{createElement:()=>createCanvas(512,288)},$:()=>({getContext(){}})})
fs.writeFileSync('../art-preview/north.png',grid.toBuffer('image/png'))
