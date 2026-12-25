import {createAddressFromBigInt,hexToBytes,bytesToHex} from '@ethereumjs/util'
import {keccak_256} from '@noble/hashes/sha3.js'

// Controlled counterparts for cross-contract exercises. No RPC or connected accounts.
export const fixtures=`pragma solidity ^0.8.24;
contract LessonOracle {
 uint256 public value;
 constructor(uint256 n) { value = n; }
}
interface IVault {
 function deposit() external payable;
 function withdraw() external;
 function credit(address) external view returns(uint256);
}
interface IPrize {
 function claim() external;
 function prize() external view returns(uint256);
}
contract LessonChampion {
 bool public refusing;
 function request(IPrize bounty,bool refuse) external {
   refusing=refuse;
   bounty.claim();
 }
 receive() external payable {
   require(!refusing);
   require(IPrize(msg.sender).prize()==0);
 }
}
contract LessonReceiver {
 bool public refusing;
 function load(IVault vault) external payable { vault.deposit{value: msg.value}(); }
 function request(IVault vault,bool refuse) external {
   refusing = refuse;
   vault.withdraw();
 }
 receive() external payable {
   require(!refusing);
   require(IVault(msg.sender).credit(address(this)) == 0);
 }
}`
const hash=(s:string)=>bytesToHex(keccak_256(new TextEncoder().encode(s))).slice(2)
const word=(v:any)=>BigInt(v).toString(16).padStart(64,'0')
const hex=(value:string)=>hexToBytes(('0x'+value) as any)
const raw=(b:Uint8Array)=>bytesToHex(b).slice(2)
const num=(s:string)=>BigInt('0x'+s)
const bytes=(s:string)=>word(32)+word(s.length/2)+s.padEnd(Math.ceil(s.length/64)*64,'0')
const address=(n:bigint)=>createAddressFromBigInt(n)
const A=0x1101n,B=0x2202n,C=0x3303n
const who=(n:bigint)=>n===A?'Alice':n===B?'Ben':'Cara'
function expect(ok:any,message:string){if(!ok)throw Error(message)}
export async function gradeGuild(vm:any,out:any,file:string,id:number){
 const name=file.split('.')[0],contract=out.contracts[file][name]
 const nodes:any[]=[]
 function walk(n:any){
  if(!n||typeof n!=='object')return
  if(n.nodeType)nodes.push(n)
  for(const v of Object.values(n))walk(v)
 }
 walk(out.sources[file].ast)
 const has=(type:string,predicate=(n:any)=>true)=>nodes.some(n=>n.nodeType===type&&predicate(n))
 const check=[false,false,false],trace:string[]=[]
 let gas=0n,clock=1700000000n,stage='Deployment'
 const pass=(s:string)=>{check[trace.length]=true;trace.push(s)}
 let target:any
 async function run(data:string,caller=A,value=0,to=target){
  const result=await vm.runCall({to:to||undefined,caller:address(caller),origin:address(caller),data:hex(data),value:BigInt(value),skipBalance:true,gasLimit:to?600000n:2700000n,
   block:{header:{number:1n,timestamp:clock,coinbase:address(0n),gasLimit:30000000n,difficulty:0n,prevRandao:new Uint8Array(32),baseFeePerGas:0n,getBlobGasPrice:()=>0n}}})
  gas+=result.execResult.executionGasUsed
  return result
 }
 async function deploy(args:any[]=[],value=0,fail=false,c=contract){
  const result=await run(c.evm.bytecode.object+args.map(word).join(''),A,value,null)
  const ok=result.createdAddress&&!result.execResult.exceptionError
  expect(fail?!ok:ok,fail?'This constructor must reject invalid input.':'Creation failed. Check constructor parameters, initial values and payable.')
  return result.createdAddress
 }
 const balance=async (addr:any)=>(await vm.stateManager.getAccount(addr))?.balance??0n
 async function call(sig:string,args:any[]=[],caller=A,opts:any={}){
  const {value=0,fail=false,to=target,encoded,rawData}=opts
  const label=(sig||'message')+' from '+who(caller)+(value?' with '+value+' wei':'')
  if(rawData===undefined&&to===target)expect(contract.evm.methodIdentifiers[sig],'Missing '+sig+'. Check its name, visibility and parameter types.')
  const data=rawData??hash(sig).slice(0,8)+(encoded??args.map(word).join(''))
  const res=(await run(data,caller,value,to)).execResult
  if(fail)expect(res.exceptionError?.error==='revert',label+' should revert. Check who can call it and when.')
  else expect(!res.exceptionError,label+' failed. Check the condition and the current state.')
  return {data:raw(res.returnValue),logs:res.logs||[]}
 }
 async function read(sig:string,args:any[],expected:any,caller=A){
  const result=await call(sig,args,caller)
  const want=(Array.isArray(expected)?expected:[expected]).map(word).join('')
  const actual=result.data
  expect(actual===want,sig+' expected '+expected+' but got '+(actual.length===64?num(actual):actual.length?'different data':'no result')+'.')
 }
 function event(logs:any[],account:bigint,n:number){
  const log=logs[0]
  expect(logs.length===1&&raw(log[0])===raw(target.bytes)&&log[1].length===2&&raw(log[1][0])===hash('Awarded(address,uint256)')&&raw(log[1][1])===word(account)&&raw(log[2])===word(n),'Emit one Awarded event with an indexed address and the amount in the data.')
 }
 const expectRevert=(sig:string,args:any[]=[],caller=A)=>call(sig,args,caller,{fail:true})
 const publicType=(fn:string,type:string)=>contract.abi.some(m=>m.name===fn&&m.outputs?.[0]?.type===type)
 try{
  if(id!==10&&id!==26)target=await deploy()
  stage='First check'
  switch(id){
   case 9:{
    expect(publicType('visits','uint256')&&has('Mapping'),'Declare the public visits mapping with address keys.')
    await read('visits(address)',[A],0);pass('Both visitors start at zero')
    await call('signIn()');await call('signIn()')
    await read('visits(address)',[A],2);pass('Alice signs twice → 2')
    await call('signIn()',[],B);await read('visits(address)',[B],1);await read('visits(address)',[A],2)
    pass('Ben → 1 · Alice stays at 2');break
   }
   case 10:{
    expect(has('VariableDeclaration',n=>n.name==='captain'&&n.mutability==='immutable')&&publicType('captain','address'),'Use a public immutable address for captain.')
    target=await deploy([B]);await read('captain()',[],B);pass('First charter → Ben')
    target=await deploy([C]);await read('captain()',[],C);pass('Second charter → Cara')
    await deploy([0],0,true);pass('Zero address rejected');break
   }
   case 11:{
    expect(has('FunctionDefinition',n=>n.name==='setCode'&&n.modifiers.some(m=>m.modifierName.name==='onlyCaptain')),'Attach onlyCaptain to setCode.')
    await read('captain()',[],A);await expectRevert('setCode(uint256)',[7],B);pass('Ben refused')
    await call('setCode(uint256)',[29]);await read('code()',[],29);pass('Captain writes 29')
    await expectRevert('setCode(uint256)',[9],C);await read('code()',[],29);pass('Cara cannot overwrite 29');break
   }
   case 12:{
    expect(has('VariableDeclaration',n=>n.storageLocation==='storage'&&!n.stateVariable),'Bind a local storage reference to the shield.')
    await read('shields(address)',[A],[0,0]);pass('New shield → 0, false')
    await call('repair(uint256)',[8]);await read('shields(address)',[A],[8,1]);pass('Alice → 8, true')
    await call('repair(uint256)',[3]);await call('repair(uint256)',[4],B)
    await read('shields(address)',[A],[11,1]);await read('shields(address)',[B],[4,1]);pass('Alice → 11 · Ben → 4');break
   }
   case 13:{
    expect(has('EnumDefinition'),'Keep the Stage enum.')
    await read('stage()',[],0);await expectRevert('finish()');pass('Cannot skip Waiting')
    await call('start()');await read('stage()',[],1);await expectRevert('start()');pass('Active · restart blocked')
    await call('finish()');await read('stage()',[],2);await expectRevert('finish()');await expectRevert('start()')
    pass('Finished · both transitions closed');break
   }
   case 14:{
    for(const [caller,n,total] of [[A,4,4],[B,10,10],[A,7,11]] as const){
     const result=await call('win(uint256)',[n],caller);event(result.logs,caller,n)
     await read('score(address)',[caller],total)
     pass(who(caller)+' +'+n+' logged → '+total+' points')
    }break
   }
   case 15:{
    expect(publicType('last','bytes1')&&has('VariableDeclaration',n=>n.storageLocation==='calldata'),'Use a bytes calldata parameter and a bytes1 return type.')
    await call('last(bytes)',[],A,{encoded:bytes(''),fail:true});pass('Empty input rejected')
    for(const s of ['ef','a101ff00','00be47']){
     const result=await call('last(bytes)',[],A,{encoded:bytes(s)})
     expect(result.data===s.slice(-2).padEnd(64,'0'),'For 0x'+s+' return the last byte, 0x'+s.slice(-2)+'.')
     if(s!=='a101ff00')pass('0x'+s+' → 0x'+s.slice(-2))
    }break
   }
   case 16:{
    await read('left(uint256)',[0],12);await read('left(uint256)',[7],5);pass('7 mana spent → 5 left')
    await read('left(uint256)',[12],0);pass('12 allowed → 0 left')
    for(const n of [13,91]){
     const result=await expectRevert('left(uint256)',[n])
     expect(result.data===hash('OverLimit(uint256)').slice(0,8)+word(n),'Revert with OverLimit('+n+') and the rejected amount.')
    }
    pass('OverLimit(13) and OverLimit(91)');break
   }
   case 17:{
    expect(has('InheritanceSpecifier',n=>n.baseName.name==='Spell')&&has('MemberAccess',n=>n.expression?.name==='super'&&n.memberName==='power'),'Inherit Spell and reuse super.power(n).')
    for(const n of [0,4,31]){await read('power(uint256)',[n],2*(n+1));pass('power('+n+') → '+2*(n+1))}break
   }
   case 18:{
    expect(has('ContractDefinition',n=>n.contractKind==='library'&&n.name==='Share')&&has('MemberAccess',n=>n.memberName==='cut'),'Put the calculation in Share and call Share.cut.')
    for(const n of [0,7,19,100,101,279]){
     const expected=Math.floor(n*15/100)
     await read('reward(uint256)',[n],expected)
     if([7,100,279].includes(n))pass('15% of '+n+' → '+expected)
    }break
   }
   case 19:{
    expect(has('ContractDefinition',n=>n.contractKind==='interface'&&n.name==='IOracle'),'Declare IOracle as an interface.')
    for(const n of [4,73]){
     const oracle=await deploy([n],0,false,out.contracts['Fixtures.sol'].LessonOracle)
     await read('read(address)',[oracle.toString()],n+1)
     pass('Oracle '+n+' → '+(n+1))
    }
    await expectRevert('read(address)',[B]);pass('No oracle at Ben’s address');break
   }
   case 20:{
    for(const [n,ok] of [[19,1],[19,0],[401,1]]){
     const packed=word(n)+word(ok)
     expect((await call('pack(uint256,bool)',[n,ok])).data===bytes(packed),'pack must return abi.encode(n, ok).')
     const result=await call('read(bytes)',[],A,{encoded:bytes(packed)})
     expect(result.data===word(ok?n:0),'Decode both fields. A rejected value returns zero.')
     pass('('+n+', '+Boolean(ok)+') → '+(ok?n:0))
    }break
   }
   case 21:{
    await expectRevert('deposit()');pass('Zero deposit rejected')
    await call('deposit()',[],A,{value:2});await call('deposit()',[],A,{value:5})
    await read('paid(address)',[A],7);pass('Alice · 2 + 5 = 7 wei')
    await call('deposit()',[],B,{value:11});await read('paid(address)',[B],11);await read('paid(address)',[A],7)
    expect(await balance(target)===18n,'The treasury must retain 18 wei.');pass('Ben · 11 wei · total 18');break
   }
   case 22:{
    expect(has('FunctionDefinition',n=>n.kind==='receive')&&has('FunctionDefinition',n=>n.kind==='fallback'),'Declare both receive and fallback.')
    for(const value of [5,3])await call('',[],A,{rawData:'',value})
    await read('donations()',[],8);await read('unknown()',[],0);pass('Empty messages → 8 wei')
    await call('',[],A,{rawData:'deadbeef'});await read('unknown()',[],1);pass('Unknown data counted')
    await call('',[],A,{rawData:'cafebabe',value:2,fail:true});pass('Unknown payment refused');break
   }
   case 23:{
    await read('opensAt()',[],clock+3600n);await read('opened()',[],0);pass('Deadline → deployment + 3600 s')
    clock+=3599n;await expectRevert('open()');pass('One second early → rejected')
    clock++;await call('open()');await read('opened()',[],1);pass('Exactly on time → open');break
   }
   case 24:{
    await call('deposit()',[],A,{value:7});await call('deposit()',[],B,{value:3})
    await expectRevert('withdraw()',[],C)
    const before=await balance(address(A))
    await call('withdraw()');await read('credit(address)',[A],0);await expectRevert('withdraw()')
    expect(await balance(address(A))===before+7n,'Send exactly the stored amount to the caller.');pass('Alice withdraws once · 7 wei')
    const probe=await deploy([],0,false,out.contracts['Fixtures.sol'].LessonReceiver)
    await call('load(address)',[target.toString()],C,{to:probe,value:11})
    await call('request(address,bool)',[target.toString(),1],C,{to:probe,fail:true})
    await read('credit(address)',[probe.toString()],11);pass('Refused payment · credit restored')
    stage='The recipient checks that credit is zero before accepting payment'
    await call('request(address,bool)',[target.toString(),0],C,{to:probe})
    expect(await balance(probe)===11n,'Pay the accepting recipient the whole credit.')
    await read('credit(address)',[B],3);pass('Credit cleared before payment');break
   }
   case 25:{
    await read('points(address)',[A],100);await expectRevert('transfer(address,uint256)',[0,1])
    await expectRevert('transfer(address,uint256)',[B,101]);pass('Two invalid transfers refused')
    let a=100,b=0
    for(const n of [31,0,17,52]){
     await call('transfer(address,uint256)',[B,n]);a-=n;b+=n
     await read('points(address)',[A],a);await read('points(address)',[B],b)
    }pass('100 points moved · total preserved')
    await call('transfer(address,uint256)',[B,4],B);await call('transfer(address,uint256)',[A,37],B)
    await read('points(address)',[A],37);await read('points(address)',[B],63);pass('Self transfer safe · 37 + 63 = 100');break
   }
   case 26:{
    stage='Funding'
    await deploy([],0,true)
    for(const [amount,winner,loser] of [[17,B,C],[83,C,B]] as const){
     target=await deploy([],amount);await read('sponsor()',[],A);await read('winner()',[],0);await read('prize()',[],amount)
     if(amount===17)pass('Sponsor funds 17 wei · zero refused')
     stage='Award rules'
     await expectRevert('claim()',[],winner)
     await expectRevert('award(address)',[winner],loser);await expectRevert('award(address)',[0])
     event((await call('award(address)',[winner])).logs,winner,amount)
     await read('winner()',[],winner);await expectRevert('award(address)',[loser])
     if(amount===17)pass('One authorized award · correct log')
     stage='Payment rules'
     await expectRevert('claim()',[],loser);await expectRevert('claim()',[],A)
     const before=await balance(address(winner))
     await call('claim()',[],winner);await read('prize()',[],0)
     expect(await balance(address(winner))===before+BigInt(amount)&&await balance(target)===0n,'Transfer the full prize to the winner.')
     await expectRevert('claim()',[],winner);await expectRevert('award(address)',[loser])
    }
    stage='Reject failed payments and clear prize before sending'
    const recipient=await deploy([],0,false,out.contracts['Fixtures.sol'].LessonChampion)
    target=await deploy([],31)
    await call('award(address)',[recipient.toString()])
    await call('request(address,bool)',[target.toString(),1],C,{to:recipient,fail:true})
    await read('prize()',[],31)
    await call('request(address,bool)',[target.toString(),0],C,{to:recipient})
    expect(await balance(recipient)===31n,'Transfer the full prize after the recipient accepts.')
    pass('Three winners paid once · failed payout rolled back');break
   }
   default:throw Error('Unknown project.')
  }
  expect(trace.length===3,'Complete all three checks.')
  return {check,trace,gas:String(gas)}
 }catch(err){return {check,error:[...trace.map(s=>'✓ '+s),(stage==='First check'?'':stage+' · ')+err.message].join('\n')}}
}
