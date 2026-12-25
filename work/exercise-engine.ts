import {createAddressFromBigInt,hexToBytes,bytesToHex} from '@ethereumjs/util'
import {keccak_256} from '@noble/hashes/sha3.js'

// The probe and its helper accounts live only in the disposable EVM for this run.
export function probeSource(q,id){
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
export async function gradeExercise(vm,out,q){
 const error=structure(q,out.sources[q.file].ast)
 if(error)return {error}
 const evm=out.contracts['Probe.sol'].Probe.evm
 const common={gasLimit:8000000n,skipBalance:true,block:{header:{number:1n,timestamp:1700000000n,coinbase:createAddressFromBigInt(0n),gasLimit:30000000n,difficulty:0n,prevRandao:new Uint8Array(32),baseFeePerGas:0n,getBlobGasPrice:()=>0n}}}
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
