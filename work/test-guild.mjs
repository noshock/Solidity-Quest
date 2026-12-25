import {strict as assert} from 'node:assert'
import {guild,header} from './guild.mjs'
globalThis.self=globalThis
await import('./worker.js')
const final=`contract Bounty {
 address public sponsor;
 address public winner;
 uint256 public prize;
 event Awarded(address indexed who,uint256 amount);
 constructor() payable {require(msg.value>0); sponsor=msg.sender; prize=msg.value;}
 function award(address who) external {
  require(msg.sender==sponsor && who!=address(0) && winner==address(0));
  winner=who;
  emit Awarded(who,prize);
 }
 function claim() external {
  require(msg.sender==winner && prize>0);
  uint256 n=prize;
  prize=0;
  (bool ok,)=payable(msg.sender).call{value:n}("");
  require(ok);
 }
}`
const faults=[
 ['+= 1','= 1'],['chosen != address(0)','true'],['msg.sender == captain','true'],['s.durability +=','s.durability ='],['stage == Stage.Active','true'],['indexed who','who'],
 ['packet.length - 1','0'],['OverLimit(cost)','OverLimit(12)'],['2 * super','3 * super'],['n * 15 / 100','n / 100 * 15'],['IOracle(target).value()','4'],['if (ok)','if (!ok)'],
 ['paid[msg.sender] +=','paid[msg.sender] ='],['fallback() external','fallback() external payable'],['>= opensAt','> opensAt'],['require(ok);',''],['points[to] +=','points[to] ='],['msg.sender==sponsor','true']
]
const test=(file,id,source)=>new Promise(resolve=>{
 self.postMessage=resolve
 self.onmessage({data:{file,id,source:header+source}})
})
for(const [i,q] of guild.entries()){
 const good=q.sample||final
 const report=await test(q.file,i+9,good)
 console.log(q.file,report.error||report.gas)
 if(report.error){process.exitCode=1;continue}
 assert.equal(report.trace.length,3)
 const bad=await test(q.file,i+9,good.replace(...faults[i]))
 if(!bad.error||bad.line){console.error('Incorrect validation',q.file,bad);process.exitCode=1}
}

