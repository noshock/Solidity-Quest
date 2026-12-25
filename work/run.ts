function finish(result){
 clearTimeout(watch);worker?.terminate();worker=null
 busy=false;code.readOnly=false;$('run').disabled=false;$('reset').disabled=false;$('run').innerHTML=runLabel
 tasks(result.check)
 if(result.error){
 const message=result.error
 const tip=message.includes('Undeclared identifier')?'Check spelling and capital letters. Put text such as a name in quotes.':
  message.includes("Expected ';'")?'Check that the statement before this point ends in a semicolon.':
  message.includes('not implicitly convertible')?'Check the type. Use quotes for strings, whole numbers for uint256 and true or false for bool.':''
 output(tip?tip+'\n'+message:message,'error');noise([246,196])
 $('output').scrollTop=$('output').scrollHeight
 if(result.line){const lines=code.value.split('\n'),offset=lines.slice(0,result.line-1).reduce((a,v)=>a+v.length+1,0);select(offset,offset+(lines[result.line-1]?.length||0))}
 return
 }
 noise([392,523,659,784,1046])
 if(isLab()){passedLab(result);return}
 if(practiceFile!==null){
  practicePassed[exerciseIndex]=true
  if(!exerciseIndex&&!practiceHelp){state.practiceWins[practiceFile]=true;save()}
  if(exerciseIndex<2){
   switchExercise(exerciseIndex+1)
   output('Practice passed! Try exercise '+(exerciseIndex+1)+' of 3. Your adventure is unchanged.','success')
   return
  }
  exerciseNav(practiceFile,true)
  const report=result.trace?.join(' · ')||[result.name+' has '+result.hp+' HP and '+result.attack+' attack.',
   'heal(25) returned '+result.hp+'. All four doses passed.',
   'The gate rejected 0 and 1 keys and accepted 2, 3 and 7.',
   'Damage against 10 and 20 armor was '+result.blade?.[10]+' and '+result.blade?.[20]+'.'][practiceFile]
  output('Practice passed! '+report,'success')
  display('Practice passed!','<p>'+clean(report)+'</p><p>Your adventure and original code are unchanged.</p>'+
   '<button class="primary" id="nextStudy">Learn Solidity</button><button class="secondary" id="endStudy">Back to world</button>')
  $('nextStudy').onclick=()=>{backToWorld();learnMenu()}
  $('endStudy').onclick=()=>{modal.close();backToWorld()}
  return
 }
 completeExercise(result)
}
function completeExercise(result){
 const id=fileId(),count=exerciseCount(id)
 if(exerciseIndex<count){
  if(count<3)switchExercise(count)
  output('Already passed. '+count+' of 3 exercises complete.','success')
  return
 }
 if(exerciseIndex!==count)return
 if(!exerciseIndex)state.questResults[id]=result
 state.exerciseProgress[id]=count+1
 if(count<2){
  save()
  switchExercise(count+1)
  output('Exercise '+(count+1)+' passed! Now solve '+(count+2)+' of 3 · '+current().topic+'.','success')
  return
 }
 // World stats, gate checks and crystal readings use the original quest contract.
 const original=state.questResults[id]
 delete state.questResults[id]
 if(solved(id)){
  save();backToWorld();tell('All 3 exercises complete · '+worlds[id].topic,3700)
 }else reward(original)
}
async function execute(){
 if(busy)return

 const source=code.value
 const pos=source.indexOf('___')
 if(pos!==-1){
 output(blankTip(),'error')
 select(pos,pos+3);noise([294]);return
 }
 busy=true;code.readOnly=true;$('run').disabled=true;$('reset').disabled=true;$('run').textContent='Running…';output('Compiling '+current().file+'…')
 try{
 const binary=atob($('engine').textContent)
 const bytes=new Uint8Array(binary.length)
 for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i)
 const url=URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}))
 worker=new Worker(url);URL.revokeObjectURL(url)
 worker.onmessage=e=>finish(e.data)
 worker.onerror=e=>finish({error:'Local compiler error. '+(e.message||'Open the file in Chrome or Edge and retry.')})
 watch=setTimeout(()=>finish({error:'Run timed out. Simplify the contract and try again.'}),16000)
 worker.postMessage({id:fileId(),file:current().file,source,round:exerciseIndex})
 }catch(e){finish({error:'Could not start the local compiler. '+e.message})}
}
$('run').onclick=execute
function badge(){
 const won=state.champion
 display(won?'Cinderkeep restored':'Sunstone Gate cleared','<div class="badge">'+icon('award')+'<h2>'+(won?'Drakebreaker':'Emberfall Initiate')+'</h2><p>'+clean(state.hero)+' · Level '+playerLevel()+' · '+earned()*100+' XP</p></div><p>'+(won?'Your armor check powered the Ember Blade. You defeated the Ash Drake and earned both Emberfall badges.':'Beyond the gate, an Ash Drake guards the forge. Write your next contract to pierce its armor.')+'</p><button id="beyond" class="primary">'+(won?'Continue journey':'Enter Cinderkeep')+'</button><button id="seeMap" class="secondary">Review quests</button><button id="again" class="secondary">Start over</button>')
 $('beyond').onclick=()=>won?navigate(Math.min(FINAL,ISLES+state.crossed)):navigate(3)
 $('again').onclick=()=>{
  display('Restart all 27 quests?','<p>Start again with blank code and zero XP. This replaces your saved progress and badges.</p><button id="restart" class="primary">Start over</button><button id="stay" class="secondary">Keep my progress</button>')
  $('restart').onclick=()=>{state={...fresh(),sound:state.sound};soundIcon();navigate(0);requestAnimationFrame(introduce)}
  $('stay').onclick=badge
 }
 $('seeMap').onclick=()=>$('map').click()
}
