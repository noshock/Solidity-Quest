import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {transformSync} from 'esbuild'
import {strict as assert} from 'node:assert'
globalThis.self=globalThis
await import('./worker.js')
const labs=runInNewContext(transformSync(readFileSync('labs.ts','utf8')+'\nlabs',{loader:'ts'}).code)
const answers=['assert(gate.allows(2)); assert(!gate.allows(1));','board.add(7);board.add(3);assert(board.score()==10);','(uint256 a,uint256 b)=pool.split(7);assert(a+b==7);assert(a==3);']
for(const [i,q] of labs.entries()){
 for(const edit of [answers[i],'assert(false);','assert(true);']){
  const report=await new Promise(resolve=>{
   self.postMessage=resolve
   self.onmessage({data:{file:q.file,id:27+i,source:'pragma solidity ^0.8.24;\n'+q.template.replace('___',edit)}})
  })
  console.log(q.file,report.error||report.trace[0])
  assert.equal(!report.error,edit===answers[i])
 }
}
