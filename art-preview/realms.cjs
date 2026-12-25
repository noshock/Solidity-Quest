const {createCanvas}=require('@napi-rs/canvas'),fs=require('node:fs'),{transformSync}=require('../work/node_modules/esbuild')
const code=['art','maps','starfall','citadel','districts'].map(f=>fs.readFileSync(f+'.ts','utf8')).join('\n;\n')
const grid=createCanvas(4*352,6*198)
const c=grid.getContext('2d');c.imageSmoothingEnabled=false
require('node:vm').runInNewContext(transformSync(code+';prepareIsles();islandArt.forEach((canvas,i)=>c.drawImage(canvas,0,210,512,288,i%4*352,Math.floor(i/4)*198,352,198))',{loader:'ts'}).code,{c,CAST:[],SCENES:[],document:{createElement:()=>createCanvas(512,288)},$:()=>({getContext(){}})})
fs.writeFileSync('../art-preview/realms.png',grid.toBuffer('image/png'))
