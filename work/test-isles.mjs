import {strict as assert} from 'node:assert'
import {isles} from './islands.mjs'
globalThis.self=globalThis
await import('./worker.js')
const answers=[
 ['energy += amount;'],
 ['fuel >= cost','fuel -= cost;'],
 ['mapping(uint256 => uint256) public gems;','gems[id] += amount;'],
 ['route.push(star);','return route.length;'],
 [isles[4].sample]
]
const mistakes=[
 ['energy = amount;'],['fuel > cost','fuel -= cost;'],
 [answers[2][0],'gems[id] = amount;'],['route.push(star);','return 0;'],
 ['return 9;']
]
for(const [i,q] of isles.entries()){
 for(const solution of [answers[i],mistakes[i],['invalid;']]){
  const parts=solution.slice()
  const source='pragma solidity ^0.8.24; contract '+q.file.split('.')[0]+' {\n'+q.src.join('\n').replaceAll('___',()=>parts.shift()||'___')+'\n}'
  const report=await new Promise(resolve=>{
   self.postMessage=resolve
   self.onmessage({data:{source,file:q.file,id:i+4}})
  })
  console.log(q.file,report.error||report.trace)
  if(solution===answers[i]){assert(!report.error);assert.equal(report.trace.length,3)}
  else assert(report.error)
 }
}
