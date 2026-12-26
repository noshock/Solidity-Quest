// Paint the stages outside the browser. Writes the quest map pictures to
// work/stages, or full stage sheets for review:
//   node art-preview/stages.cjs
//   node art-preview/stages.cjs --sheet <folder> [ids, e.g. 5,6,7]
const {createCanvas}=require('./node_modules/@napi-rs/canvas'),fs=require('node:fs'),path=require('node:path')
const work=path.join(__dirname,'../work'),{transformSync}=require(path.join(work,'node_modules/esbuild'))
const read=f=>fs.readFileSync(path.join(work,f+'.ts'),'utf8')
const sheet=process.argv[2]==='--sheet'&&process.argv[3],ids=(process.argv[4]??'').split(',').filter(Boolean).map(Number)
const code=['art','maps','scenery','keep','starfall','astral','realmkit','realms','light'].map(read).join('\n;\n')
const run=`
prepareIsles()
for(let id=sheet?0:ISLES;id<33;id++){
 if(ids.length&&!ids.includes(id+1))continue
 state.signals=Array(40).fill(id%2||!sheet?3:0)
 const t=Date.now();sceneBuild(id)
 save(id+1,terrain,levelHeight,Date.now()-t)
}`
const mk=()=>createCanvas(512,288)
const save=(id,c,h,ms)=>{
 if(sheet){const o=createCanvas(1408,h*2);o.getContext('2d').drawImage(c,0,0);fs.writeFileSync(path.join(sheet,'stage-'+id+'.png'),o.toBuffer('image/png'));console.log(id,ms+' ms');return}
 const o=createCanvas(512,288),t=o.getContext('2d');t.imageSmoothingQuality='high';t.drawImage(c,192,40,1024,576,0,0,512,288)
 fs.mkdirSync(path.join(work,'stages'),{recursive:true});fs.writeFileSync(path.join(work,'stages',id+'.webp'),o.toBuffer('image/webp',82))
}
const ctx={Math,Date,Map,ISLES:4,sheet,ids,save,state:{signals:[]},CAST:Array.from({length:33},()=>({x:178,y:171})),SCENES:[],document:{createElement:mk},console,
 $:()=>({getContext:()=>mk().getContext('2d')}),worlds:[],Uint32Array,Uint8Array}
require('node:vm').runInNewContext(transformSync(code.replace("$('logbook').onclick","$('logbook').x")+run,{loader:'ts'}).code,ctx)
