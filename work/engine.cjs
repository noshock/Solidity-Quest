const esbuild=require('esbuild'),fs=require('fs')
const path=require('path')
const alias={}
for(const name of fs.readdirSync('node_modules')){
 if(name.startsWith('.'))continue
 if(name.startsWith('@'))for(const sub of fs.readdirSync('node_modules/'+name))alias[name+'/'+sub]=path.resolve('node_modules',name,sub)
 else alias[name]=path.resolve('node_modules',name)
}
const result=esbuild.buildSync({entryPoints:['engine.ts'],bundle:true,platform:'browser',alias,target:'es2022',minify:true,write:false,define:{'process.env.NODE_ENV':'"production"','process.env.DEBUG':'""'}})
fs.writeFileSync('worker.js',fs.readFileSync('node_modules/solc/soljson.js','utf8')+'\n;\n'+result.outputFiles[0].text)
