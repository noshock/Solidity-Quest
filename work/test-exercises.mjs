import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {transformSync} from 'esbuild'
import {exercises} from './exercises.mjs'
import assert from 'node:assert/strict'
globalThis.self=globalThis
await import('./worker.js')
const run=data=>new Promise(resolve=>{self.postMessage=resolve;self.onmessage({data})})
const game=readFileSync('game.ts','utf8')
const intro=game.slice(game.indexOf('const worlds='),game.indexOf('const KEY='))
const originals=runInNewContext(transformSync(intro+'\nworlds.map(q=>[q.file,starter(q),q.solution])',{loader:'ts'}).code,{course:[]})
for(const [id,[file,template,solution]] of originals.entries()){
 const answers=solution??['armor >= 40','40 - armor']
 const source=template.replaceAll('___',()=>answers.shift())
 const res=await run({file,id,source,round:0})
 assert(!res.error,file+': '+res.error)
 assert.doesNotThrow(()=>JSON.stringify(res))
}
console.log('All four Emberfall quest solutions passed and can be saved.')
assert.equal(exercises.length,27)
let failures=0
for(const [id,pair] of exercises.entries()){
 assert.equal(pair.length,2)
 for(const [index,q] of pair.entries()){
  assert(q.template.includes('___'))
  for(const valid of [true,false]){
   const source='// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n'+(valid?q.sample:q.counterexample)
   const res=await run({file:q.file,id,round:index+1,source})
   if(valid?!res.check?.every(Boolean):!res.error || res.line || res.error.includes('required names')){
    console.error(q.file,valid,res);failures++
   }
  }
 }
}
assert.equal(failures,0)
console.log('All 54 solutions passed and all 54 compiling counterexamples failed.')
