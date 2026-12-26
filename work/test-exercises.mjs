import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {transformSync} from 'esbuild'
import {exercises} from './exercises.mjs'
import {arcanaPrimary} from './arcana.mjs'
import {guild} from './guild.mjs'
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
assert.equal(exercises.length,33)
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
console.log('All 66 solutions passed and all 66 compiling counterexamples failed.')
// Each advanced blank is also broken alone, so no mistake can hide another.
let faults=0
for(const [i,first] of arcanaPrimary.entries()){
 for(const [round,q] of [first,...exercises[27+i]].entries()){
  const grade=code=>run({file:q.file,id:27+i,round,source:'// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n'+code})
  if(!round){
   const res=await grade(q.sample)
   if(res.trace?.length!==3||!res.check?.every(Boolean)){console.error(q.file,res);failures++}
   assert.doesNotThrow(()=>JSON.stringify(res))
  }
  assert.equal(q.mistakes.length,q.template.split('___').length-1,q.file+' needs one mistake per blank')
  for(const [j,code] of q.mistakes.entries()){
   const res=await grade(code)
   faults++
   if(!res.error||res.line||res.error.includes('required names')||res.error.startsWith('Test deployment')){console.error(q.file,'mistake',j+1,res);failures++}
   else if(process.argv.includes('--verbose'))console.log(q.file,j+1,'→',res.error.split('\n').at(-1))
  }
 }
}
assert.equal(failures,0)
console.log('The advanced chapter rejected all '+faults+' single mistakes.')
// A loop that never ends must say so in every grader, not blame another rule.
const forever='uint256 spin; while (true) { spin = 1; } '
const looped=(source,at)=>{const i=source.indexOf('{',source.search(at));assert(i>0);return source.slice(0,i+1)+forever+source.slice(i+1)}
const head='pragma solidity ^0.8.24;\n'
const loops=[
 ['Potion.sol',1,0,head+'contract Potion { uint256 public health = 60; function heal(uint256 amount) public view returns (uint256) { return health + amount; } }',/function heal/],
 ['Aurora.sol',8,0,head+'contract Aurora { function total(uint256[] calldata lights) external pure returns (uint256) { return lights.length; } }',/function total/],
 ...[[8,1,0],[8,2,1]].map(([id,round,k])=>[exercises[id][k].file,id,round,head+exercises[id][k].sample,/function/]),
 [guild[0].file,9,0,head+guild[0].sample,/function/],
 [arcanaPrimary[0].file,27,0,head+arcanaPrimary[0].sample,/function/],
 ['KeyTest.sol',33,0,head+'interface ISubject { function allows(uint256 n) external pure returns (bool); } contract KeyTest { function check(ISubject gate) external { gate.allows(2); } }',/function check/]
]
for(const [file,id,round,source,at] of loops){
 const start=Date.now(),res=await run({file,id,round,source:looped(source,at)})
 assert.match(res.error??'',/used up all its gas.*loop may be running forever/,file+': '+JSON.stringify(res))
 assert(Date.now()-start<12000,file+' took too long')
 console.log(file,'endless loop explained in',Date.now()-start,'ms')
}
