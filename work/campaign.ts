const foundations='<h3>Anatomy of a contract</h3><pre>// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\ncontract Pack {\n    uint256 public items;\n    function add(uint256 n) external {\n        items += n;\n    }\n}</pre>'+
 '<p>The first line identifies the source license. The pragma accepts compiler versions from 0.8.24 up to but excluding 0.9.0. The game uses 0.8.24. Braces group code, parentheses enclose parameters and a semicolon ends a statement.</p>'+
 '<h3>Choose a type</h3><p>Use bool for true or false, string for text, address for an account and bytes for raw data. A uint8 holds 0 through 255. An int8 holds −128 through 127. Plain uint is uint256. A smaller width changes the valid range. Integer arithmetic normally reverts on overflow or underflow in this compiler.</p>'+
 '<h3>Read a function</h3><pre>function plusOne(uint256 n)\n    public pure returns (uint256) {\n    return n + 1;\n}</pre><p>Here n is a parameter, public controls visibility, pure limits state access, returns declares the output type and return sends back a value. Use = for assignment, == for equality, &amp;&amp; for both conditions, || for either and ! for negation.</p>'+
 '<h3>Data and visibility</h3><p>Storage persists in a deployed contract. Memory lasts for a call. Calldata contains read-only inputs. Public functions are callable directly and externally. External functions expose an outside entry point. Internal functions are shared with derived contracts. Private functions are available directly only in the declaring contract.</p>'
const bounds=[0,4,9,15,21,ARCANA,worlds.length]
const chapterFor=(id:number)=>bounds.findIndex(v=>v>id)-1
const sectionNames=['First contracts','Storage and collections','Accounts and permissions','Reusable contracts','Payments and final project','Tokens, security and upgrades']
const chapterTopics=['Solidity basics','Storage & loops','Access & data types','Contract design','Payments & projects','Advanced contracts']
// Fragments from the lesson or contract, keyed by file so they follow the quest.
const syntaxCue:Record<string,string>={
 'Warrior.sol':'uint256','Potion.sol':'function','Gate.sol':'bool','Blade.sol':'if',
 'Beacon.sol':'+=','Ferry.sol':'require','Vault.sol':'mapping','Chart.sol':'.push()','Aurora.sol':'for',
 'Register.sol':'address','Charter.sol':'constructor','Council.sol':'modifier','Armory.sol':'struct',
 'Tournament.sol':'enum','Bell.sol':'emit','Scroll.sol':'calldata','Limit.sol':'revert','Echo.sol':'override',
 'Workshop.sol':'library','Reader.sol':'interface','Decoder.sol':'abi.encode','Treasury.sol':'msg.value',
 'Harbor.sol':'receive()','TimeLock.sol':'block.timestamp','TideVault.sol':'.call','Exchange.sol':'points[to]','Bounty.sol':'contract',
 'Coin.sol':'transfer()','Relic.sol':'ownerOf()','Intruder.sol':'withdraw()','Vow.sol':'keccak256','Foundry.sol':'new','Mask.sol':'delegatecall'
}
const routeFinished=(id:number)=>id<ISLES?(id===3?state.champion:state.reached>id):state.crossed>id-ISLES
function nextRoute(){
 if(!state.champion)return Math.min(state.reached,3)
 return Math.min(state.astral?LAST:FINAL,ISLES+state.crossed)
}
function catalog(studyMode=false,part=chapterFor(room)){
 const from=bounds[part],to=bounds[part+1],ids=Array.from({length:to-from},(_,j)=>from+j)
 const completed=course.reduce((n,c,i)=>n+Math.min(c.pages.length,state.learning[i]),0)
 const total=course.reduce((n,c)=>n+c.pages.length,0)
 const locked=ids.every(i=>!available(i))
 const desc=studyMode?'Review any lesson. Practice runs earn no XP and leave your saved code untouched.':
   locked&&part===5?'Pass the final trial to unlock this chapter. You can study these lessons now.':
   locked?'Cross the portal at '+worlds[from-1].place+' to unlock this chapter. You can study these lessons now.':
   part===4&&!state.champion?'Clear Emberfall and finish the preceding crossings to unlock the final project.':
   ['Speak to the mentors, solve the contracts and defeat the Ash Drake.','Solve three exercises per topic, then collect the crystals to restore the bridge.','Build a guild, manage permissions and record the tournament.','Read the scrolls and connect contracts across the library.','Manage simulated wei and build a bounty from a brief.','Build tokens, stop an attack, check signatures and upgrade a live contract.'][part]
 function row(id:number){
  const q=worlds[id],lesson=id+1,done=studyMode?studied(lesson):routeFinished(id)
  const closed=!studyMode&&!available(id)
  return '<button class="route '+(done?'completed':'')+'" data-quest="'+id+'" '+(closed?'disabled':'')+'><img alt=""><span><strong>'+
   (id<0?'What is Solidity?':clean(q.topic))+'</strong><small>'+
   (id<0?'Start here · Light the lantern':numberOf(id)+' · '+clean(studyMode?q.file:q.place)+(!studyMode?' · '+exerciseCount(id)+'/3 exercises':''))+
   '</small></span>'+(id>=0&&syntaxCue[q.file]?'<code class="syntaxCue">'+clean(syntaxCue[q.file])+'</code>':'')+icon(done?'circle-check':closed?'lock':'chevron-right')+'</button>'
 }
 display(studyMode?'Learn Solidity':'Quest map',
  '<div class="journeyTop"><div><strong>'+earned()+' / '+worlds.length+' topics</strong><small>'+totalExercises()+' / '+worlds.length*3+' exercises · '+completed+' / '+total+' lesson steps</small></div>'+
  '<button class="secondary" id="skills">Progress</button></div>'+
  '<div class="journey"><div class="volumes">'+chapters.map((name,p)=>
   '<button data-chapter="'+p+'" aria-pressed="'+(part===p)+'"><span>0'+(p+1)+'</span><span class="chapterTitle">'+clean(chapterTopics[p])+'<small>'+clean(name)+'</small></span></button>').join('')+'</div>'+
  '<div class="routeBody"><h3>'+clean(sectionNames[part])+'</h3><p>'+desc+'</p>'+
  (studyMode&&part===0?row(-1):'')+ids.map(row).join('')+'</div></div>'+
  '<div class="journeyFoot"><button class="secondary" id="openLabs">Testing hall</button><button class="secondary" id="book">'+icon(studyMode?'book-open':'sword')+(studyMode?'Field guide':'Battle practice')+'</button>'+
  '<button class="primary" id="switchCatalog">'+(studyMode?'Quest map':'Study lessons')+icon('arrow-right')+'</button></div>')
 modal.classList.add('codexMap')
 modal.querySelectorAll('[data-chapter]').forEach(el=>el.onclick=()=>catalog(studyMode,Number(el.dataset.chapter)))
 modal.querySelectorAll('[data-quest]').forEach(el=>{
  const id=Number(el.dataset.quest)
  el.querySelector('img').src=SCENES[Math.max(0,id)]
  el.onclick=()=>{
   if(studyMode){study(id+1,learnMenu);return}
   navigate(id)
   if(exerciseCount(id)>0&&exerciseCount(id)<3)lesson()
  }
 })
 $('openLabs').disabled=!!practiceSave||editorDialog.open
 $('openLabs').onclick=testingHall
 $('book').onclick=()=>studyMode?reference():practiceMenu()
 $('skills').onclick=courseReport
 $('switchCatalog').onclick=()=>catalog(!studyMode,part)
 modal.scrollTop=0
}
function chapterEnd(){
 const part=chapterFor(room),next=available(room+1)?room+1:nextRoute()
 display(chapters[part]+' · Chapter cleared',
  '<div class="badge">'+icon('award')+'<h2>'+['Guild Steward','Rune Scholar','Vault Keeper'][part-2]+'</h2><p>'+earned()+' topics · '+earned()*100+' XP</p></div>'+
  '<p>'+(room===14?'Your guild recognizes different callers and records their achievements. The library now needs a reader for its scrolls.':
  room===20?'Your reader can call another contract and decode its reply. Next, take charge of the treasury.':
  next===FINAL?'Your final commission is a complete contract. Read the brief, implement the rules and test the payout.':'Finish the Emberfall quests and defeat the Ash Drake to enter the final chamber.')+'</p>'+
  '<button id="carryOn" class="primary">Continue to '+worlds[next].place+'</button><button id="report" class="secondary">Review progress</button>')
 $('carryOn').onclick=()=>navigate(next)
 $('report').onclick=courseReport
}
function astralEnd(){
 noise([392,523,659,784,1046])
 display(chapters[5]+' · Chapter cleared',
  '<div class="badge">'+icon('award')+'<h2>Astral Master</h2><p>'+earned()+' topics · '+(earned()*100).toLocaleString('en-US')+' XP</p></div>'+
  '<p>You wrote a token and an NFT, proved a reentrancy flaw and closed it, checked signatures, deployed contracts from a contract, and upgraded one without losing its data.</p>'+
  '<p>Real projects use audited libraries for these patterns. Read the OpenZeppelin contracts next. Many parts will look familiar.</p>'+
  '<button id="report" class="primary">Review progress</button><button id="backHere" class="secondary">Back to world</button>')
 $('report').onclick=courseReport
 $('backHere').onclick=()=>modal.close()
}
function courseReport(){
 const next=nextRoute(),complete=state.graduated&&state.crossed>LAST-ISLES
 const ready=!state.graduated&&state.crossed>FINAL-ISLES
 const guided=worlds.map((_,i)=>i).filter(i=>solved(i)&&state.revealed[i]&&!state.practiceWins[i])
 const canMove=!practiceSave&&!busy&&!editorDialog.open
 display('Your Solidity progress',
  '<div class="journeyTop"><div><strong>'+clean(state.hero)+' · '+earned()*100+' XP</strong><small>'+earned()+' of '+worlds.length+' topics · '+totalExercises()+' of '+worlds.length*3+' exercises</small></div>'+icon('award')+'</div>'+
  chapters.map((name,i)=>{
   const length=bounds[i+1]-bounds[i],done=worlds.slice(bounds[i],bounds[i+1]).filter((_,j)=>solved(bounds[i]+j)).length
   return '<button class="chapterReport" data-go="'+i+'"><span>'+clean(chapterTopics[i])+'<small>'+clean(name)+'</small></span><progress value="'+done+'" max="'+length+'"></progress><strong>'+done+' / '+length+'</strong></button>'
  }).join('')+
  '<p>'+ (complete?'Every topic is complete. You can revisit any stage and repeat the review.':ready?'Your bounty passed. Complete the testing hall and final review to finish the adventure.':
  'Next in the story · '+worlds[next].place+' · '+worlds[next].topic)+'</p>'+
  (guided.length?'<p>You viewed a solution on '+guided.length+' completed '+(guided.length===1?'quest':'quests')+'. Try again from a fresh starter without revealing the answer.</p><button class="secondary" id="retrySolo">Practice '+worlds[guided[0]].file+'</button>':'')+
  '<button class="primary" id="continueCourse">'+(complete?'See ending':ready?(state.labWins.filter(Boolean).length===3?'Continue final review':'Enter testing hall'):'Continue adventure')+'</button>'+
  '<button class="secondary" id="testing">Testing hall · '+state.labWins.filter(Boolean).length+' / 3</button>'+
  '<button class="secondary" id="workbench">Testing, gas and deployment</button>')
 modal.classList.add('reportCard')
 modal.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>catalog(true,Number(el.dataset.go)))
 if(guided.length){
  $('retrySolo').disabled=!canMove
  $('retrySolo').onclick=()=>{modal.close();lesson(guided[0])}
 }
 $('continueCourse').disabled=!canMove
 $('continueCourse').onclick=()=>ready||complete?finalTrial():navigate(next)
 $('testing').onclick=testingHall
 $('testing').disabled=!canMove
 $('workbench').onclick=labGuide
}
function labGuide(){
 display('From a local test to a release',
  '<h3>1 · Write down the rules</h3><p>For the bounty, the initial prize must equal the amount still owed plus the amount paid. Check this after every action. That recurring rule is an invariant.</p>'+
  '<h3>2 · Test failures as well as success</h3><pre>fund(17 wei)\nclaim before award → revert\naward by stranger → revert\naward Ben → event for 17\nclaim by Ben → pays 17\nclaim again → revert</pre>'+
  '<p>In a project test suite, vary the amounts, caller order and edge cases. Fuzz tests try many generated inputs. Invariant tests check properties across sequences of calls. Test recipients that refuse payment and verify rollback.</p>'+
  '<h3>3 · Measure gas</h3><p>Gas measures execution work. The code log shows the combined execution gas of the simulated scenario, including setup calls. It is not a transaction fee estimate. Repeated writes and loops over growing data can make calls expensive. Prefer bounded work per call.</p>'+
  '<h3>4 · Review the build</h3><p>This local lab compiles with Solidity 0.8.24 for Shanghai. The compiler produces bytecode to deploy and an ABI for applications. Record the exact compiler settings, dependencies, constructor arguments and tests used for a release.</p>'+
  '<h3>5 · Rehearse in isolation</h3><p>Deploy to a disposable local chain. Check the deployment receipt, read back settings, compare emitted logs and verify the expected roles. A local pass cannot establish production safety. Arrange independent review before a real deployment.</p>'+
  '<button id="backReport" class="primary">Back to progress</button>')
 $('backReport').onclick=courseReport
}
const trials=[
 ['State variables','A public uint256 is declared without an initial value. What does its getter return?','0','An empty string','A random number','Unsigned integers default to zero.'],
 ['Functions','Which function can read a score from storage without changing it?','A view function','A pure function','Only a constructor','A view function can read state. A pure function cannot read the stored score.'],
 ['Conditions','Armor is 70 and power is 50. Which calculation avoids unsigned underflow?','Return 0 if armor >= power','Subtract, then compare with 0','Return power - armor directly','Check the boundary before the subtraction.'],
 ['Data locations','You change a local memory copy of a stored shield. What must you do to save the change?','Write the copy back to storage','Emit an event only','Return the copy only','Memory lasts for a call. Storage persists.'],
 ['Mapping keys','A router calls Register on Alice’s behalf. Who is msg.sender inside Register?','The router','Alice','The deployer of Register','The immediate caller is the router.'],
 ['Arrays','An array has length 5. Which index is its final element?','4','5','6','The first index is zero and the last is length minus one.'],
 ['Reverts','A function writes a score and then reverts. What remains of that update?','The old score','The new score','The score becomes zero','The reverted call rolls back its changes.'],
 ['Events','A listener wants to find awards by winner. Which field belongs in an indexed topic?','The winner address','The contract balance','The gas limit','Indexing the winner supports filtering by address.'],
 ['Contract calls','A target implements the right function signature. Does that guarantee a successful response?','No, it may revert','Yes, interfaces guarantee success','Yes, if the caller is public','An interface specifies the call shape. The target still controls its behavior.'],
 ['ABI','Which information does a decoder need to read an encoded tuple?','The ordered list of types','The variable names only','The original sender','The ABI encodes values according to their types and order.'],
 ['Value','Two callers each deposit 4 wei. What is msg.value on the second deposit?','4 wei','8 wei','0 wei','Each call has its own value.'],
 ['Payment order','A withdrawal sends ether before clearing credit. Which detail needs correction?','Clear the credit before calling out','Emit another event first','Make the balance public','Update internal accounting before external control passes to the recipient.'],
 ['Testing','The ledger starts with 100 points. Which property should hold after any sequence of valid transfers with no mint or burn?','The total stays 100','Every account stays positive','No balance can increase','A transfer changes who holds the points and preserves total supply.'],
 ['Gas','A single call must process a list that can grow forever. What is a practical improvement?','Process bounded batches','Make every entry public','Add a second full loop','A bounded batch limits the work required in one call.'],
 ['Deployment','What should you do after this simulator accepts the project?','Test more cases and seek review','Assume it is safe for real funds','Discard the compiler settings','A passing set of examples cannot prove every possible behavior.']
]
function shuffled<T>(items:T[]){
 const copy=items.slice()
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
function finalTrial(){
 if(!state.champion||state.cleared<4||!solved(FINAL)||state.crossed<=FINAL-ISLES){courseReport();return}
 if(!labs.every((_,j)=>state.labWins[j])){testingHall();return}
 if(state.graduated){ending();return}
 const remaining=trials.map((_,i)=>i).filter(i=>!state.exam.includes(i))
 if(!remaining.length){state.graduated=state.astral=true;save();stats();ending();return}
 const id=shuffled(remaining)[0]
 const [topic,question,correct,b,c,explain]=trials[id]
 const options=shuffled([correct,b,c])
 display('The final trial','<div class="studySummary">'+state.exam.length+' / '+trials.length+' correct · '+topic+'</div>'+
  '<progress value="'+state.exam.length+'" max="'+trials.length+'"></progress><h3>'+clean(question)+'</h3>'+
  options.map((option,i)=>'<button data-choice="'+i+'" class="secondary trialChoice">'+clean(option)+'</button>').join('')+
  '<p id="reason" role="status"></p><button id="continueTrial" hidden class="primary">Continue</button>')
 modal.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
  const good=options[Number(btn.dataset.choice)]===correct
  modal.querySelectorAll('[data-choice]').forEach(b=>{b.disabled=true;b.classList.toggle('rightAnswer',options[Number(b.dataset.choice)]===correct)})
  if(good){state.exam.push(id);save()}
  $('reason').textContent=(good?'Correct. ':'Try this topic again later. ')+explain
  noise(good?[523,659,784]:[294,220])
  $('continueTrial').hidden=false;$('continueTrial').onclick=finalTrial
 })
}
function ending(){
 noise([392,523,659,784,1046])
 // The advanced chapter counts separately from the course that ends here.
 const drills=worlds.slice(0,ARCANA).reduce((n,_,id)=>n+exerciseCount(id),0),more=state.crossed<=LAST-ISLES
 display('The crown of Emberfall','<div class="badge"><canvas id="winnerFace" width="72" height="72"></canvas><h2>Guild Architect</h2><p>'+clean(state.hero)+' · '+(earned()*100).toLocaleString('en-US')+' XP</p></div>'+
  '<h3>'+ARCANA+' topics · '+drills+' exercises · 3 written tests · 15 final checks</h3><p>Your bounty paid its winner, and the guild has opened its doors to the next apprentice. Your final contract is ready to take with you.</p>'+
  '<p>You have completed the course. Keep practicing independent projects, testing and code review before working with real assets.</p>'+
  (more?'<p>A new road has opened beyond the Crown chamber. The '+chapters[5]+' holds '+(worlds.length-ARCANA)+' advanced topics, from tokens to upgrades.</p><button class="primary" id="enterAstral">Enter the '+chapters[5]+'</button>':'')+
  '<button class="'+(more?'secondary':'primary')+'" id="exportBounty">Save Bounty.sol</button><button class="secondary" id="extraStudy">Review progress</button>'+
  '<button class="secondary" id="againTrial">Retake final review</button>')
 castArt.portrait($('winnerFace'),3)
 if(more)$('enterAstral').onclick=()=>navigate(nextRoute())
 $('exportBounty').onclick=()=>{
  const url=URL.createObjectURL(new Blob([state.drafts[FINAL]],{type:'text/plain'}))
  const link=document.createElement('a');link.href=url;link.download='Bounty.sol';link.click()
  setTimeout(()=>URL.revokeObjectURL(url),5000)
 }
 $('extraStudy').onclick=courseReport
 $('againTrial').onclick=()=>{state.exam=[];state.graduated=false;save();stats();finalTrial()}
}
