import {createAddressFromBigInt,hexToBytes,bytesToHex} from '@ethereumjs/util'
import {keccak_256} from '@noble/hashes/sha3.js'
import {secp256k1} from '@noble/curves/secp256k1.js'

// Signature lessons need a wallet. This address signs a 32-byte digest with a
// throwaway test key, and exists only in the disposable EVM for one run.
const SIGNER=0x51609en
const word=(n:bigint)=>hexToBytes(('0x'+n.toString(16).padStart(64,'0')) as any)
export const wallet={address:createAddressFromBigInt(SIGNER),function:({data})=>{
 const key=data.slice(0,32),out=new Uint8Array(128)
 const pub=secp256k1.getPublicKey(key,false)
 out.set(keccak_256(pub.slice(1)).slice(12),12)
 const [bit,...rs]=secp256k1.sign(data.slice(32,64),key,{prehash:false,format:'recovered'})
 out.set(word(27n+BigInt(bit)),32)
 out.set(rs,64)
 return {executionGasUsed:3000n,returnValue:out}
}}

// The advanced chapter runs each reading as its own test on a fresh probe.
function arcanaProbe(q){
 return `pragma solidity ^0.8.24;
import "./${q.file}";
contract Visitor {
    function sendTo(address target,bytes calldata data) external payable returns(bool ok){ (ok,)=target.call{value:msg.value}(data); }
    receive() external payable {}
}
${q.helpers??''}
contract Probe {
    address constant a=address(111);
    address constant b=address(222);
    Visitor visitor=new Visitor();
    constructor() payable {}
    ${q.members??''}
    function refused(address target,bytes memory data,string memory why) internal { require(!visitor.sendTo(target,data),why); }
    function allowed(address target,bytes memory data,string memory why) internal { require(visitor.sendTo(target,data),why); }
    ${q.signs?`function wallet(uint256 key,bytes32 digest) private view returns(address who,uint8 v,bytes32 r,bytes32 s) {
        (,bytes memory out)=address(${SIGNER}).staticcall(abi.encode(key,digest));
        return abi.decode(out,(address,uint8,bytes32,bytes32));
    }
    function signer(uint256 key) internal view returns(address who) { (who,,,)=wallet(key,"any"); }
    function sign(uint256 key,bytes32 digest) internal view returns(uint8 v,bytes32 r,bytes32 s) { (,v,r,s)=wallet(key,digest); }`:''}
    ${q.tests.map(([,body],i)=>'function test'+i+'() external payable { '+body+' }').join('\n    ')}
}`
}

// The probe and its helper accounts live only in the disposable EVM for this run.
export function probeSource(q,id){
 if(Array.isArray(q.tests))return arcanaProbe(q)
 const name=q.file.split('.')[0]
 const observes=id===24 || name==='PrizePool'
 const credit=name==='PrizePool'?'prize()':'credit(address(this))'
 return `pragma solidity ^0.8.24;
import "./${q.file}";
contract Visitor {
    function sendTo(address target,bytes calldata data) external payable returns(bool){
        (bool ok,)=target.call{value:msg.value}(data);
        return ok;
    }
    receive() external payable {}
}
${id===19?'contract Shop {uint public price;constructor(uint n){price=n;}} contract Counter {uint public count;function add(uint n) external {count+=n;}}':''}
contract Probe {
    address constant a=address(111);
    address constant b=address(222);
    ${observes?`
    uint observed=type(uint).max;
    ${name} watched;
    function watch(${name} target) internal { watched=target; }
    receive() external payable { observed=watched.${credit}; }`:''}
    ${id===24?`
    bool refuse;
    function failedPayment(${name} target,bytes memory payload) internal {
        target.deposit{value:3}();
        refuse=true;
        (bool ok,)=address(target).call(payload);
        require(!ok && target.credit(address(this))==3,"Restore credit on a failed transfer.");
    }`:''}
    function test() external payable {
        Visitor visitor=new Visitor();
        ${q.tests}
    }
}`.replace('observed=watched.',id===24?'require(!refuse); observed=watched.':'observed=watched.')
}
function structure(q,ast){
 const nodes=ast.nodes.find(n=>n.name===q.file.split('.')[0])?.nodes??[]
 const named=name=>nodes.find(n=>n.name===name)
 for(const v of q.immutable??[])if(named(v)?.mutability!=='immutable')return 'Declare '+v+' as immutable so it stays fixed after deployment.'
 for(const [fn,mode] of Object.entries(q.visibility??{}))if(named(fn)?.visibility!==mode)return 'Make '+fn+' '+mode+'.'
 for(const fn of q.modifier??[])if(!named(fn)?.modifiers?.some(m=>m.modifierName.name==='whenOpen'))return 'Apply whenOpen to '+fn+'.'
 if(q.calldata && named(q.calldata)?.parameters?.parameters[0]?.storageLocation!=='calldata')return 'Read the input directly from calldata.'
 if(q.uses){
  const calls=node=>node && typeof node==='object' && (node.nodeType==='FunctionCall' && (node.expression?.memberName??node.expression?.name)===q.uses || Object.values(node).some(calls))
  if(!calls(nodes))return 'Use the '+q.uses+' function in your solution.'
 }
}
function reason(bytes){
 if(bytes.length>=68 && bytesToHex(bytes.slice(0,4))==='0x08c379a0'){
  return new TextDecoder().decode(bytes.slice(68,68+Math.min(300,Number(BigInt(bytesToHex(bytes.slice(36,68)))))))
 }
}
const callOptions=()=>({gasLimit:8000000n,skipBalance:true,block:{header:{number:1n,timestamp:1700000000n,coinbase:createAddressFromBigInt(0n),gasLimit:30000000n,difficulty:0n,prevRandao:new Uint8Array(32),baseFeePerGas:0n,getBlobGasPrice:()=>0n}}})
async function gradeArcana(vm,out,q){
 const {evm}=out.contracts['Probe.sol'].Probe
 const trace=[],fail=error=>({error:[...trace.map(s=>'✓ '+s),error].join('\n')})
 for(const [i,[label,,events]] of q.tests.entries()){
  const probe=await vm.runCall({...callOptions(),data:hexToBytes(('0x'+evm.bytecode.object) as any)})
  if(probe.execResult.exceptionError || !probe.createdAddress)return fail('Test deployment failed. Check the contract size and constructor.')
  const result=(await vm.runCall({...callOptions(),to:probe.createdAddress,value:1000n,data:hexToBytes(('0x'+evm.methodIdentifiers['test'+i+'()']) as any)})).execResult
  if(result.exceptionError)return fail(reason(result.returnValue)||'A test call reverted. '+q.hint)
  if(events){
   const logs=result.logs??[],me=BigInt(probe.createdAddress.toString())
   const same=logs.length===events.length && events.every(([sig,topics,value],j)=>{
    const [,found,data]=logs[j]
    return found.length===topics.length+1 && bytesToHex(found[0])===bytesToHex(keccak_256(new TextEncoder().encode(sig))) &&
     topics.every((t,k)=>BigInt(bytesToHex(found[k+1]))===(t==='probe'?me:BigInt(t))) &&
     (value===undefined?!data.length:data.length===32 && BigInt(bytesToHex(data))===BigInt(value))
   })
   if(!same)return fail('Check the '+events[0][0].split('(')[0]+' event. Its indexed fields, addresses, amounts and order must match every change.')
  }
  trace.push(label)
 }
 return {check:q.tasks.map(()=>true),trace}
}
export async function gradeExercise(vm,out,q){
 const error=structure(q,out.sources[q.file].ast)
 if(error)return {error}
 if(Array.isArray(q.tests))return gradeArcana(vm,out,q)
 const evm=out.contracts['Probe.sol'].Probe.evm
 const common=callOptions()
 const deployed=await vm.runCall({...common,data:hexToBytes(('0x'+evm.bytecode.object) as any)})
 if(deployed.execResult.exceptionError || !deployed.createdAddress)return {error:'Test deployment failed. Check the contract size and constructor.'}
 const result=(await vm.runCall({...common,to:deployed.createdAddress,value:1000n,data:hexToBytes(('0x'+evm.methodIdentifiers['test()']) as any)})).execResult
 if(result.exceptionError)return {error:reason(result.returnValue)||'A test call reverted. '+q.hint}
 if(q.event){
  const sig=bytesToHex(keccak_256(new TextEncoder().encode(q.event)))
  const logs=result.logs??[]
  const ok=logs.length===2 && logs.every(([,topics,data],i)=>topics.length===(q.file==='GiftLog.sol'?3:2) &&
   bytesToHex(topics[0])===sig && BigInt(bytesToHex(topics[1]))===BigInt(deployed.createdAddress.toString()) &&
   (topics.length===2 || BigInt(bytesToHex(topics[2]))===BigInt(111*(i+1))) &&
   data.length===32 && BigInt(bytesToHex(data))===BigInt(q.values[i]))
  if(!ok)return {error:'Check the event name, indexed addresses and amount for each call.'}
 }
 return {check:q.tasks.map(()=>true),trace:[q.title+' passed.']}
}
