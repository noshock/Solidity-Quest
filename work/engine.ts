import {exercises} from './exercises.mjs'
import {arcanaPrimary} from './arcana.mjs'
import {gradeExercise,probeSource,wallet} from './exercise-engine'
import {gradeLab,subjectSource} from './lab-engine'
import {gradeGuild,fixtures} from './guild-engine'
import {createEVM} from '@ethereumjs/evm'
import {Common, Mainnet, Hardfork} from '@ethereumjs/common'
import {hexToBytes, bytesToHex} from '@ethereumjs/util'
declare const Module:any
const compile=Module.cwrap('solidity_compile','string',['string','number','number'])
const reset=Module.cwrap('solidity_reset',null,[])
// The labs' file IDs start after the last topic.
const LABS=exercises.length,ARCANA=LABS-arcanaPrimary.length
// A loop that never ends burns the gas of its whole call. The outer test call then
// only reports a revert, so watch every inner call for the real cause.
let gasBurned=false
function watchGas(vm){
 vm.events.on('afterMessage',(result,next)=>{
  const {exceptionError,executionGasUsed}=result.execResult
  if(exceptionError?.error==='out of gas'&&executionGasUsed>100000n)gasBurned=true
  next?.()
 })
}
function gasAdvice(source){
 const code=source.replace(/\/\/.*|\/\*[^]*?\*\//g,'')
 return 'Your code used up all its gas and never finished. '+(/\b(for|while|do)\b/.test(code)?
  'A loop may be running forever. Change the index on every pass, and check that the condition can become false.':
  'Check for a function that keeps calling itself or a very large array.')
}
async function solve({source,id,file,round=0}){
 const input={language:"Solidity",sources:{[file]:{content:source}},settings:{evmVersion:'shanghai',outputSelection:{'*':{'*':['evm.bytecode.object','evm.methodIdentifiers','abi']}}}}
 const extra=round?exercises[id]?.[round-1]:id<LABS?arcanaPrimary[id-ARCANA]:null
 if(extra){
  if(file!==extra.file)return {error:'Check the exercise file name.'}
  input.settings.outputSelection['*']['']=['ast']
  input.sources['Probe.sol']={content:probeSource(extra,id)}
 }else if(id>=9){
  input.settings.outputSelection['*']['']=['ast']
  if(id>=LABS)input.sources['Subjects.sol']={content:subjectSource(id-LABS)}
  if(id===19||id===24||id===26)input.sources['Fixtures.sol']={content:fixtures}
 }
 const out=JSON.parse(compile(JSON.stringify(input),0,0))
 reset()
 const err=out.errors?.find(e=>e.severity==='error')
 if(err){
  if(extra && err.sourceLocation?.file==='Probe.sol')return {error:'Check the required names, types and visibility. '+err.message}
  const loc=err.formattedMessage.match(/\.sol:(\d+):(\d+)/)
  return {error:(loc?'Line '+loc[1]+' · ':'')+err.message,line:loc?+loc[1]:0}
 }
 const contract=out.contracts?.[file]?.[file.split('.')[0]]
 if(!contract?.evm.bytecode.object) return {error:'Keep the contract name '+file.split('.')[0]+' and its starter structure.'}
 const vm=await createEVM({common:new Common({chain:Mainnet,hardfork:Hardfork.Shanghai}),customPrecompiles:[wallet]})
 watchGas(vm)
 if(extra)return gradeExercise(vm,out,extra)
 if(id>=LABS)return gradeLab(vm,contract,out.contracts['Subjects.sol'],id-LABS)
 if(id>=9)return gradeGuild(vm,out,file,id)
 const code=contract.evm.bytecode.object
 const deployed=await vm.runCall({data:hexToBytes(('0x'+code) as any),gasLimit:2000000n})
 if(deployed.execResult.exceptionError || !deployed.createdAddress)return {error:'The constructor could not finish. Restore the starter code and check your values.'}
 async function read(signature:string,type:string,arg?:number){
  const selector=contract.evm.methodIdentifiers[signature]
  if(!selector || !contract.abi.some(m=>m.name===signature.split('(')[0]&&m.outputs?.[0]?.type===type))throw Error('Keep '+signature+' public with a '+type+' result.')
  const data=hexToBytes(('0x'+selector+(arg===undefined?'':arg.toString(16).padStart(64,'0'))) as any)
  const res=(await vm.runCall({to:deployed.createdAddress,data,gasLimit:250000n})).execResult
  const b=res.returnValue
  if(res.exceptionError || b.length<32)throw Error('The call to '+signature+' failed. Check your expression.')
  if(type==='string')return new TextDecoder().decode(b.slice(64,64+Number(BigInt(bytesToHex(b.slice(32,64))))))
  return BigInt(bytesToHex(b.slice(0,32)))
 }
 if(id>=4){
  // Every call in one run uses the same deployed instance.
  const check=[false,false,false],trace:string[]=[]
  let lastChange=''
  const word=(n:number)=>n.toString(16).padStart(64,'0')
  async function invoke(sig:string,args:number[],shouldFail=false,expected?:number){
   const selector=contract.evm.methodIdentifiers[sig]
   const entry=contract.abi.find(m=>m.type==='function'&&m.name===sig.split('(')[0]&&m.inputs.map(v=>v.type).join(',')===sig.split('(')[1].slice(0,-1))
   if(!selector||!entry)throw Error('Keep '+sig+' public. Check the spelling, parameter types and visibility.')
   if(expected!==undefined&&(entry.outputs.length!==1||entry.outputs[0].type!=='uint256'))throw Error(sig+' must return one uint256.')
   const array=sig.includes('[]'),label=sig.split('(')[0]+'('+(array?'['+args+']':args.join(', '))+')'
   if(expected===undefined)lastChange=label
   const data=hexToBytes(('0x'+selector+(array?word(32)+word(args.length):'')+args.map(word).join('')) as any)
   const res=(await vm.runCall({to:deployed.createdAddress,data,gasLimit:350000n})).execResult
   if(shouldFail){
    if(!res.exceptionError)throw Error(label+' succeeded with only 7 fuel. Reject trips that exceed the balance.')
    if(bytesToHex(res.returnValue).slice(0,10)!=='0x08c379a0'||new TextDecoder().decode(res.returnValue.slice(68,76))!=='Low fuel')
     throw Error('Reject this trip with require and the supplied "Low fuel" message before subtracting.')
    return 'reverted'
   }
   if(res.exceptionError)throw Error(label+' failed. '+(id===5?'Allow a trip that uses the exact balance.':id>=7?'Keep each index below the array length. Check the loop increment.':'Check the storage update.'))
   if(expected!==undefined){
    const actual=res.returnValue.length===32?BigInt(bytesToHex(res.returnValue)):null
    if(actual!==BigInt(expected)){
     const help=['Add to the previous balance instead of replacing it.','Subtract the trip cost only after the check.','Update the count for this ID and keep other IDs unchanged.','Append to the end and count every entry.','Start at zero and visit every element once.'][id-4]
     throw Error((lastChange?'After '+lastChange+', ':'')+label+' returned '+(actual??'no number')+'. Expected '+expected+'. '+help)
    }
    return String(actual)
   }
  }
  try{
   if(id===4){
    const energy='energy()'
    await invoke(energy,[],false,0);check[0]=true
    let stored=0
    for(const n of [2,3,1,0,17]){
     await invoke('charge(uint256)',[n]);stored+=n
     const value=await invoke(energy,[],false,stored)
     if(trace.length<3)trace.push('charge('+n+') → '+value+' energy')
     if(trace.length===2)check[1]=true
    }
   }else if(id===5){
    await invoke('fuel()',[],false,10)
    await invoke('sail(uint256)',[3])
    trace.push('sail(3) → '+await invoke('fuel()',[],false,7)+' fuel')
    check[2]=true
    await invoke('sail(uint256)',[8],true)
    trace.push('sail(8) reverted → '+await invoke('fuel()',[],false,7)+' fuel')
    check[0]=true
    await invoke('sail(uint256)',[7])
    trace.push('sail(7) → '+await invoke('fuel()',[],false,0)+' fuel')
    await invoke('sail(uint256)',[0])
   }else if(id===6){
    const balance='gems(uint256)'
    await invoke(balance,[2],false,0);check[0]=check[1]=true
    for(const [key,n,total,other] of [[2,5,5,0],[7,3,3,5],[2,4,9,3],[51,11,11,9]]){
     await invoke('store(uint256,uint256)',[key,n])
     const value=await invoke(balance,[key],false,total)
     await invoke(balance,[key===2?7:2],false,other)
     if(trace.length<3)trace.push('store('+key+', '+n+') → gems['+key+'] = '+value)
    }
   }else if(id===7){
    const trail=[9,4,9,0,21]
    await invoke('count()',[],false,0)
    for(let i=0;i<trail.length;i++){
     await invoke('record(uint256)',[trail[i]])
     for(let j=0;j<=i;j++)await invoke('route(uint256)',[j],false,trail[j])
     check[0]=true
     const n=await invoke('count()',[],false,i+1)
     if(i<3)trace.push('record('+trail[i]+') → length '+n)
    }
   }else if(id===8){
    for(const list of [[],[5],[3,2,4],[2,0,7,2],[12,14,6,1,8,0]]){
     const value=await invoke('total(uint256[])',list,false,list.reduce((a,b)=>a+b,0))
     if(trace.length<3)trace.push('total(['+list+']) → '+value)
    }
   }else throw Error('Unknown quest.')
   return {check:[true,true,true],trace}
  }catch(err){
   return {check,error:[...trace.map(s=>'✓ '+s),err.message].join('\n')}
  }
 }
 if(id===0){
  const name=String(await read('name()','string')).trim(), hp=await read('health()','uint256'), atk=await read('attackPower()','uint256')
  const check=[name.length>0&&name.length<=20,hp===100n,atk===20n]
  return {check,name,hp:Number(hp),attack:Number(atk),error:!check[0]?'Choose a name with 1–20 characters.':!check[1]?'Your health is '+hp+'. Set it to 100.':!check[2]?'Attack power is '+atk+'. Set it to 20.':''}
 }
 if(id===1){
  let healed=0
  for(const amount of [25,5,0,42]){
   const hp=await read('heal(uint256)','uint256',amount)
   if(amount===25)healed=Number(hp)
   if(hp!==BigInt(60+amount))return {error:'heal('+amount+') returned '+hp+'. It should return '+(60+amount)+'. Use the amount parameter.'}
  }
  return {hp:healed,check:[true,true,true]}
 }else if(id===3){
  const blade:Record<number,number>={}
  for(const armor of [10,20,40,55,0,39,41,7]){
   const expected=Math.max(0,40-armor)
   let value
   try{value=await read('strike(uint256)','uint256',armor)}
   catch(err){
    if(armor>40&&err.message.includes('failed'))return {error:'strike('+armor+') failed. Check the armor before subtracting to avoid a negative result.'}
    throw err
   }
   if(value!==BigInt(expected))return {error:'strike('+armor+') returned '+value+'. Expected '+expected+'. '+(armor>=40?'Return zero when armor is at least 40.':'Subtract the armor from 40.')}
   blade[armor]=Number(value)
  }
  return {blade,check:[true,true,true]}
 }else{
  for(const keys of [2,3,1,0,7]){
   const yes=await read('canEnter(uint256)','bool',keys)
   if(yes!==BigInt(keys>=2))return {error:'With '+keys+' keys the gate should '+(keys>=2?'open.':'stay closed.')+' Compare keys with 2.'}
  }
 }
 return {check:[true,true,true]}
}
self.onmessage=async e=>{
 gasBurned=false
 let result
 try{result=await solve(e.data)}
 catch(err){result={error:err.message||'Could not run this contract.'}}
 // Keep the checks that passed, then explain the one that ran out of gas.
 if(result.error&&gasBurned)result.error=[...result.error.split('\n').filter(line=>line.startsWith('✓')),gasAdvice(e.data.source)].join('\n')
 self.postMessage(result)
}
