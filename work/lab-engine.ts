import {hexToBytes,bytesToHex} from '@ethereumjs/util'
const rules=[
 ['allows(uint256 n) external pure returns(bool) { return ','n >= 2','n > 2','n >= 1'],
 ['add(uint256 n) external { ','score += n','score = n','score += 1'],
 ['split(uint256 n) external pure returns(uint256,uint256) { return ','(n/2,n-n/2)','(n/2,n/2)','(n-n/2,n/2)']
]
export function subjectSource(i:number){
 const [head,...cases]=rules[i]
 return 'pragma solidity ^0.8.24;\n'+cases.map((body,j)=>'contract Subject'+j+' { '+(i===1?'uint256 public score; ':'')+'function '+head+body+'; } }').join('\n')
}
export async function gradeLab(vm:any,contract:any,examples:any,id:number){
 const selector=contract.evm.methodIdentifiers['check(address)']
 if(!selector)return {error:'Keep the public or external check function with its ISubject parameter.'}
 const checks=[false,false,false],trace=[]
 const deploy=async c=>{
  const result=await vm.runCall({data:hexToBytes(('0x'+c.evm.bytecode.object) as any),gasLimit:2000000n})
  if(result.execResult.exceptionError||!result.createdAddress)throw Error('Could not deploy this test. Keep the starter structure.')
  return result.createdAddress
 }
 const tips=[
  ['Check the exact minimum of two keys.','Try a traveler one key below the minimum.'],
  ['One call cannot show whether storage accumulates. Try two.','Use an amount other than one and check the result.'],
  ['Check the total for an odd number.','Check which share gets the remainder.']
 ]
 for(let i=0;i<3;i++){
  const test=await deploy(contract),peer=await deploy(examples['Subject'+i])
  const res=(await vm.runCall({to:test,data:hexToBytes(('0x'+selector+peer.toString().slice(2).padStart(64,'0')) as any),gasLimit:600000n})).execResult
  const assertion=bytesToHex(res.returnValue)==='0x4e487b71'+'1'.padStart(64,'0')&&res.exceptionError?.error==='revert'
  if(!i&&res.exceptionError)return {check:checks,error:'The correct contract failed. Recheck your expected result.'}
  if(i&&!assertion)return {check:checks,error:'Fault '+i+' needs a failing assert. '+tips[id-27][i-1]}
  checks[i]=true;trace.push(i?'✓ Fault '+i+' caught with assert':'✓ Correct implementation passed')
 }
 return {check:checks,trace}
}
