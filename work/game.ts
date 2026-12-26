const $=(id:string)=>document.getElementById(id) as any
const icon=(id:string)=>ICONS[id]
const clean=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const worlds=[
 {title:"Create Your Warrior",place:"Emberfall Village",file:"Warrior.sol",topic:"State variables",alt:"A knight and a wizard meet in the village square.",
 intro:'The village needs a hero. Replace the three <code>___</code> blanks to give your warrior a name and starting stats.',
 tasks:['Choose a <code>name</code> in quotes, like <b>"Aria"</b>','Set <code>health</code> to <b>100</b>','Set <code>attackPower</code> to <b>20</b>'],
 src:['    // Choose your warrior’s name','    string public name = ___;','','    // Set your starting health','    uint256 public health = ___;','','    // Set your attack power','    uint256 public attackPower = ___;'],
 hint:'A string stores text inside double quotes. A uint256 stores a whole number from zero upward. Numbers don’t need quotes. Keep the semicolon at the end of each line.',
 sample:'string public name = "Aria";\nuint256 public health = 100;\nuint256 public attackPower = 20;',
 guide:'A contract groups data and functions. A state variable remembers a value. Writing public creates a way for others to read it. The equals sign assigns its initial value.',
 example:'uint256 public coins = 5;\nstring public pet = "Fox";',solution:['"Aria"','100','20']},
 {title:"Brew a Healing Potion",place:"Whisperwood Shrine",file:"Potion.sol",topic:"Functions & arithmetic",alt:"A knight finds a magical red potion in a forest shrine.",
 intro:'A forest ambush left you with 60 health. Complete the potion function so it restores the amount you drink.',
 tasks:['Start from <code>health</code>','Add the <code>amount</code> parameter with <b>+</b>','Return the sum so <code>heal(25)</code> gives <b>85</b>'],
 src:['    uint256 public health = 60;','','    // Return health after drinking','    function heal(uint256 amount)','        public view returns (uint256)','    {','        return ___;','    }'],
 hint:'Use both variable names in the blank. The amount can change with each call. A fixed answer like 85 only works for one potion.',
 sample:'return health + amount;',guide:'A function accepts inputs called parameters and can return a result. The view keyword lets it read stored data without changing it. The game uses the returned value as your new health.',
 example:'function total(uint256 bonus)\n    public view returns (uint256)\n{\n    return coins + bonus;\n}',solution:['health + amount']},
 {title:"Unlock the Castle Gate",place:"The Sunstone Gate",file:"Gate.sol",topic:"Booleans & comparisons",alt:"A stone golem stands guard at the castle gate.",
 intro:'The gatekeeper demands at least two keys. Write a rule that lets every qualified traveler through.',
 tasks:['Compare <code>keys</code> with <b>2</b>','Return <b>true</b> for two or more keys','Return <b>false</b> for zero or one key'],
 src:['    // Is this traveler allowed in?','    function canEnter(uint256 keys)','        public pure returns (bool)','    {','        return ___;','    }'],
 hint:'A comparison produces a bool. The operator >= means “greater than or equal to”. Remember that exactly two keys must work too.',
 sample:'return keys >= 2;',guide:'A bool is either true or false. A comparison returns one of those values. A pure function uses only its inputs and local values, without reading or changing contract storage.',
 example:'return coins >= 5;  // at least five',solution:['keys >= 2']},
 {title:"Forge the Ember Blade",place:"Cinderkeep Hall",file:"Blade.sol",topic:"Conditionals & safe subtraction",alt:"A winged fire drake guards the glowing forge in Cinderkeep.",
 intro:'Your new blade has 40 power. Make it deal only the damage left after armor. Your function will decide each hit against the Ash Drake.',
 tasks:['Test whether <code>armor</code> is at least <b>40</b>','Return <b>0</b> if the armor blocks the hit','Otherwise subtract <code>armor</code> from <b>40</b>'],
 src:['    function strike(uint256 armor)','        public pure returns (uint256)','    {','        if (___) {','            return 0;','        }','        return ___;','    }'],
 hint:'Use armor >= 40 in the if condition. The early return prevents subtraction from going below zero. For lighter armor, return the difference.',
 sample:'if (armor >= 40) {\n    return 0;\n}\nreturn 40 - armor;',
 guide:'An if statement runs a block only when its condition is true. A return ends the function. Check before subtracting because uint256 cannot hold a negative number.',
 example:'if (cost >= coins) return 0;\nreturn coins - cost;'}
]
const ISLES=4,GUILD=9,FINAL=26,ARCANA=27
const numberOf=(id:number)=>String(id+1).padStart(2,'0')
worlds.push(...course.slice(ISLES+1))
const LAST=worlds.length-1
const solved=(id:number)=>id<ISLES?state.cleared>id:state.isles>id-ISLES
const available=(id:number)=>id<ISLES?state.reached>=id:id<worlds.length&&id-ISLES<=state.crossed&&(id!==FINAL||state.champion&&state.cleared===4)&&(id<ARCANA||state.astral)
const earned=()=>state.cleared+state.isles
const starter=w=>w.template?'// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\n'+w.template:['// SPDX-License-Identifier: MIT','pragma solidity ^0.8.24;','','contract '+w.file.split('.')[0]+' {',...w.src,'}'].join('\n')
const KEY='emberfall-solidity-quest-world-v2'
const fresh=()=>({id:0,cleared:0,exerciseProgress:{},exerciseDrafts:{},questResults:{},drafts:worlds.map(starter),learning:course.map(()=>0),isles:0,crossed:0,signals:[],traces:{},gas:{},revealed:{},practiceWins:{},exam:[],graduated:false,astral:false,labWins:[],labDrafts:[],hero:'Apprentice',sound:false,hp:100,attack:0,coins:[],drops:[],kills:[],keys:0,reached:0,finished:false,champion:false,blade:null})
let state=fresh()
let practiceSave:ReturnType<typeof fresh>|null=null
try{
 const s=JSON.parse(localStorage.getItem(KEY))
 if(s&&typeof s==='object'&&!Array.isArray(s))state=repairSave(s)
}catch{}
function save(){if(practiceSave)return;try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}
const code=$('code'),modal=$('dialog')
const editorDialog=$('lesson') as HTMLDialogElement
let won=false,busy=false,ctx:any,worker:any,watch:any
let practiceFile:number|null=null,practiceHelp=false
const fileId=()=>practiceFile??state.id
let exerciseIndex=0, practiceDrafts:string[]=[],practicePassed:boolean[]=[],usedHelp:boolean[]=[]
const exerciseCount=(id:number)=>state.exerciseProgress[id]??(solved(id)?1:0)
const totalExercises=()=>worlds.reduce((n,_,id)=>n+exerciseCount(id),0)
const nextExercise=(id:number)=>Math.min(2,exerciseCount(id))
const question=(id:number,index:number)=>index?{...worlds[id],...exercises[id][index-1]}:worlds[id]??labs[id-worlds.length]
const current=()=>question(fileId(),exerciseIndex)
function storeCode(value:string){
 const id=fileId()
 if(isLab())state.labDrafts[id-worlds.length]=value
 else if(practiceFile!==null){practiceDrafts[exerciseIndex]=value;return}
 else if(exerciseIndex)state.exerciseDrafts[id+'-'+exerciseIndex]=value
 else state.drafts[id]=value
 save()
}
function switchExercise(index:number){
 if(busy||isLab()||index<0||index>2||practiceFile===null&&index>exerciseCount(fileId()))return
 if($('studio').classList.contains('wide'))toggle()
 loadQuest(fileId(),practiceFile!==null,index)
 editorDialog.querySelector('article').scrollTop=0
 const first=code.value.indexOf('___')
 if(first>=0)select(first,first+3)
 else code.focus({preventScroll:true})
}
function exerciseNav(id:number,review:boolean){
 const bar=$('exerciseNav')
 bar.hidden=isLab()
 if(isLab())return
 bar.innerHTML=[0,1,2].map(i=>{
  const done=review?practicePassed[i]:i<exerciseCount(id)
  const locked=!review&&i>exerciseCount(id)
  return '<button aria-pressed="'+(i===exerciseIndex)+'" '+(locked?'disabled':'')+' title="'+clean(question(id,i).title)+'">'+
    (done?icon('circle-check'):locked?icon('lock'):'')+'Exercise '+(i+1)+'</button>'
 }).join('')
 Array.from(bar.children).forEach((btn:any,i)=>btn.onclick=()=>switchExercise(i))
}
const isLab=()=>fileId()>=worlds.length
const runLabel=icon('play')+' Run code <kbd>'+(/Mac/.test(navigator.platform)?'⌘':'Ctrl')+' ↵</kbd>'
function noise(tune){
 if(!state.sound)return
 try{
 ctx??=new AudioContext()
 ctx.resume()
 tune.forEach((hz,i)=>{
 const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+i*.095
 osc.type='triangle';osc.frequency.value=hz;gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(.13,at+.015);gain.gain.exponentialRampToValueAtTime(.0001,at+.36);osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.4)
 })
 }catch{}
}
function soundIcon(){
 $('sound').innerHTML=icon(state.sound?'volume-2':'volume-x')
 $('sound').title=state.sound?'Mute sound effects':'Enable sound effects'
 $('sound').setAttribute('aria-pressed',state.sound)
}
$('sound').onclick=()=>{state.sound=!state.sound;soundIcon();noise([523,784]);save()}
function output(msg,kind=''){$('output').className=kind;$('output').textContent=msg}
const playerLevel=()=>1+Number(state.cleared>=3)+Number(state.champion)+Number(state.isles>=2)+Number(state.isles>=5)+Math.floor(Math.max(0,state.isles-5)/3)+Number(state.graduated)
function stats(){
 $('xp').textContent=practiceSave?'Practice':earned()*100+' / '+worlds.length*100+' XP'
 $('level').textContent='Lv. '+playerLevel()
 $('fill').style.width=earned()/worlds.length*100+'%'
 $('profile').title=state.hero+' · Warrior profile'
}
function tasks(done=[]){
 Array.from($('steps').children).forEach((el:any,i)=>el.classList.toggle('done',!!done[i]))
}
function loadQuest(id,review=false,index?:number){
 if(busy)return
 if(index===undefined){practiceDrafts=[];practicePassed=[];usedHelp=[]}
 exerciseIndex=index??(review?0:nextExercise(id))
 practiceFile=review?id:null;practiceHelp=!!usedHelp[exerciseIndex]
 if(!review){state.id=id;save()}
 won=false
 const q=current()
 $('land').src=SCENES[id]??SCENES[20];$('land').alt=q.alt
 $('title').textContent=q.title;$('place').textContent=q.place;$('number').textContent='QUEST '+numberOf(id)+' / '+worlds.length
 $('mission').innerHTML=q.intro
 $('filename').textContent=q.file
 document.querySelector('.kicker .gold').hidden=review||solved(id)
 $('lesson').classList.toggle('isleEditor',id>=ISLES)
 if(review)$('number').textContent=isLab()?'TEST LAB · DRAFT SAVED':'CODE PRACTICE · NO SAVE'
 if(!isLab())$('number').textContent=(review?'PRACTICE · ':numberOf(id)+' · ')+q.topic
 exerciseNav(id,review)
 $('steps').innerHTML=q.tasks.map(t=>'<button class="step"><span>'+t+'</span></button>').join('')
 Array.from($('steps').children).forEach((el:any,i)=>el.onclick=()=>jump(i))
 $('reward').hidden=true;code.value=isLab()?(state.labDrafts[id-worlds.length]??starter(q)):review?(practiceDrafts[exerciseIndex]??starter(q)):exerciseIndex?(state.exerciseDrafts[id+'-'+exerciseIndex]??starter(q)):state.drafts[id];code.scrollTop=code.scrollLeft=0
 $('run').innerHTML=runLabel;stats();paint()
 output(blankTip()||'Run your code to check the quest.')
 if(!review&&exerciseIndex<exerciseCount(id))output('Exercise passed. Select another exercise or run this code again.','success')
}
const token=/\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|___|\b(?:pragma|contract|solidity|public|returns|function|view|pure|return|private|memory|external|internal|if|else|true|false|string|uint256|uint|bool|mapping|require|assert|for|address|bytes|bytes1|calldata|storage|payable|constructor|immutable|constant|modifier|struct|enum|indexed|emit|event|error|revert|fallback|receive|new|delete|this|keccak256|ecrecover|delegatecall|bytes4|bytes32|uint8|interface|library|is|override|virtual|super|msg|block|abi|Beacon|Ferry|Vault|Chart|Aurora|charge|sail|store|record|count|total|Warrior|Potion|Gate|Blade|heal|canEnter|strike)\b|\b\d+(?:\.\d+)*\b/g
function highlight(text:string){
 let result='',pos=0
 for(const match of text.matchAll(token)){
 let word=match[0],cls=word.startsWith('//')?'com':word==='___'?'blank':/^['"]/.test(word)?'str':/^\d/.test(word)?'num':/^(string|uint256|uint8|bool|uint|address|bytes|bytes1|bytes4|bytes32)$/.test(word)?'type':/^(Beacon|Ferry|Vault|Chart|Aurora|charge|sail|store|record|count|total|Warrior|Potion|Gate|Blade|heal|canEnter|strike)$/.test(word)?'cls':'kw'
 result+=clean(text.slice(pos,match.index))+'<span class="'+cls+'">'+clean(word)+'</span>';pos=match.index+word.length
 }
 return result+clean(text.slice(pos))
}
function paint(){
 $('nums').innerHTML=Array.from({length:code.value.split('\n').length},(_,i)=>i+1).join('<br>')
 $('paint').innerHTML=highlight(code.value)+'\n'
 sync()
}
function sync(){
 $('paint').style.transform='translate('+-code.scrollLeft+'px,'+-code.scrollTop+'px)'
 $('nums').style.transform='translateY('+-code.scrollTop+'px)'
}
code.onscroll=sync
function select(from,to){
 code.focus({preventScroll:true});code.setSelectionRange(from,to)
 let lines=code.value.slice(0,from).split('\n'),font=getComputedStyle(code)
 code.scrollTop=Math.max(0,(lines.length-1)*parseFloat(font.lineHeight)-code.clientHeight/2)
 code.scrollLeft=Math.max(0,lines.at(-1).length*parseFloat(font.fontSize)*.61-code.clientWidth*.68)
 sync()
}
function jump(i){
 if(exerciseIndex||fileId()>=ISLES){
  const blanks=Array.from(code.value.matchAll(/___/g)) as any[]
  if(blanks.length){
   const m=exerciseIndex||fileId()>=GUILD?blanks[Math.min(i,blanks.length-1)]:blanks[[[0,0,0],[0,0,1],[0,0,1],[0,0,1],[0,0,0]][fileId()-ISLES][i]]||blanks[0]
   select(m.index,m.index+3);return
  }
 }
 if(exerciseIndex){code.focus();return}
 if(fileId()===3){
  const expr=[/\bif\s*\(([^)\n]*)\)/,/\breturn\s+([^;\n]+)/,/\breturn\s+([^;\n]+);\s*}/g][i]
  const match=i===2?Array.from(code.value.matchAll(expr)).at(-1):code.value.match(expr)
  if(match){const start=match.index+match[0].indexOf(match[1]);select(start,start+match[1].length);return}
 }
 if(fileId()===0){
 const match=code.value.match(new RegExp('\\b'+['name','health','attackPower'][i]+'\\s*=\\s*([^;\\n]*)'))
 if(match){const end=match.index+match[0].length;select(end-match[1].length,end);return}
 }
 const pos=code.value.indexOf('___')
 if(pos>=0)select(pos,pos+3);else code.focus()
}
code.onclick=()=>{
 if(code.selectionEnd!==code.selectionStart)return
 for(let m of code.value.matchAll(/___/g))if(code.selectionStart>=m.index&&code.selectionStart<=m.index+3){code.setSelectionRange(m.index,m.index+3);break}
}
// Phones have no Tab key, and tapping a blank selects it.
const touchScreen=matchMedia('(pointer:coarse)').matches
const tapTip=text=>touchScreen?text.replace(/Press Tab[^.]*/,'Tap a blank to select it').replace('press Tab for the next blank','tap the next blank').replace('press Tab to','tap the next blank to'):text
const blankTip=(pos=code.value.indexOf('___'))=>tapTip(tipForBlank(pos))
function tipForBlank(pos){
 if(pos<0)return ''
 if(exerciseIndex||fileId()>=ISLES)return current().tip
 const line=code.value.slice(0,pos).split('\n').at(-1)
 if(fileId()===0){
  if(line.includes('name'))return 'Name your warrior. Type text in double quotes, then press Tab for the next blank.'
  if(line.includes('health'))return 'Set health to 100 without quotes. Press Tab to jump to the next blank.'
  if(line.includes('attackPower'))return 'Set attackPower to 20 without quotes. Keep the semicolon and run your code.'
 }
 if(fileId()===1)return 'Write the sum using both health and amount. The game will test different doses.'
 if(fileId()===2)return 'Compare keys with the minimum. A traveler with exactly two keys must pass.'
 if(fileId()===3)return line.includes('if')?'When does armor block the full 40 power? Write a comparison inside the parentheses.':'Subtract the armor from your sword’s power. The earlier return handles blocked attacks.'
 return 'Replace the highlighted blank with a value.'
}
// Offer hints while typing. Only the Solidity compiler and contract tests award XP.
function typingTip(){
 if(exerciseIndex)return blankTip()||'Run your code to check this exercise.'
 const line=code.value.slice(0,code.selectionStart).split('\n').at(-1)
 if(fileId()===0){
  const stat=line.match(/\b(name|health|attackPower)\s*=\s*([^;]*)$/)
  if(stat){
   const [,field,raw]=stat,value=raw.trim()
   if(field==='name'&&!/^("[^"]+"|'[^']+')$/.test(value))return 'A name is text. Put a quote on each side, like "Nova".'
   if(field!=='name'&&/^['"]/.test(value))return 'Quotes turn a number into text. Write the health and attack stats as numbers.'
   if(field!=='name'&&/^\d+$/.test(value)&&Number(value)!==(field==='health'?100:20))return field==='health'?'Aim for 100 starting health.':'Your warrior needs 20 attack power.'
  }
 }
 if(fileId()===1&&/\breturn\s+85\s*$/.test(line))return '85 works for one dose. What happens if the amount is only 5? Use the parameter.'
 if(fileId()===2&&/\bkeys\s*>\s*2\s*$/.test(line))return 'Try exactly 2 keys. The > operator leaves that traveler outside.'
 if(fileId()===2&&/\bkeys\s*==\s*2\s*$/.test(line))return 'Try 3 keys. Equality only accepts exactly 2.'
 if(fileId()===3&&/\bif\s*\([^)]*$/.test(line)&&code.value.includes('___'))return tapTip('Check whether the armor absorbs all 40 power, then press Tab to write the damage formula.')
 return blankTip()||'Run your code to test it and see what happens in the world.'
}
function edited(){
 storeCode(code.value)
 paint()
 const tip=typingTip()
 if($('output').textContent!==tip||$('output').className)output(tip)
 $('reward').hidden=true;won=false;$('run').innerHTML=runLabel;tasks()
}
code.oninput=edited
code.onkeydown=e=>{
 if((exerciseIndex||fileId()>=ISLES)&&e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!code.readOnly){
  e.preventDefault()
  const line=code.value.slice(0,code.selectionStart).split('\n').at(-1)
  const pad=line.match(/^\s*/)[0]+(line.trimEnd().endsWith('{')?'    ':'')
  code.setRangeText('\n'+pad,code.selectionStart,code.selectionEnd,'end');edited()
  select(code.selectionStart,code.selectionStart);return
 }
 if(e.key==='Tab'&&!e.shiftKey){
 const choices=Array.from(code.value.matchAll(/___/g)) as any[]
 if(choices.length){e.preventDefault();const m=choices.find(m=>m.index>=code.selectionEnd)||choices[0];select(m.index,m.index+3);output(blankTip(m.index))}
 }
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('run').click()}
}
function display(title,html,big=false){
 stopNarration()
 modal.classList.remove('academy','atlas','codexMap','reportCard');modal.setAttribute('aria-labelledby','heading')
 modal.scrollTop=0
 $('heading').textContent=title;$('content').innerHTML=html;modal.classList.toggle('big',big)
 if(room>=ISLES&&html.includes('class="badge"')){
  const badge=modal.querySelector('.badge')
  badge.style.backgroundImage='linear-gradient(#100d2766,#100d27ed),url("'+SCENES[room]+'")'
  badge.style.backgroundSize='cover'
 }
 if(!modal.open)modal.showModal()
}
$('close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&e.clientX!==0){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
$('view').onclick=()=>{if(!busy)backToWorld()}
$('hint').onclick=()=>{
 const q=current()
 display('Hint · '+q.topic,'<p>'+clean(q.hint)+'</p><button class="secondary" id="example">Show solution</button><button class="primary" id="try">Back to the editor</button>')
 $('example').hidden=!q.sample
 $('example').onclick=()=>{
  if(practiceFile===null){state.revealed[fileId()]=true;save()}
  else usedHelp[exerciseIndex]=practiceHelp=true
  $('example').outerHTML='<pre>'+clean(q.sample)+'</pre>'}
 $('try').onclick=()=>{modal.close();const j=code.value.indexOf('___');if(j>=0)select(j,j+3);else code.focus()}
}
const reference=()=>display('Solidity field guide',foundations+'<p>Select a quest objective to jump to the code. Click a blank or press Tab in the editor to select it. Replace it, then run your code.</p>'+worlds.map(q=>'<div><h3>'+q.topic+'</h3><p>'+q.guide+'</p></div><pre>'+clean(q.example)+'</pre>').join('')+'<p>Solidity 0.8.24 compiles your contract in this browser. A temporary Ethereum simulator runs it from scratch each time. No transactions leave your device.</p>')
$('reset').onclick=()=>{
 if(busy)return
 display('Reset this file?','<p>Restore the original '+current().file+' code. Your earned XP and unlocked quests stay saved.</p><button class="primary" id="restore">Reset code</button><button id="cancel" class="secondary">Keep editing</button>')
 $('restore').onclick=()=>{modal.close();storeCode(starter(current()));loadQuest(fileId(),practiceFile!==null,exerciseIndex)}
 $('cancel').onclick=()=>modal.close()
}
function toggle(){
 const expanded=$('studio').classList.toggle('wide')
 $('max').innerHTML=icon(expanded?'minimize':'maximize')
 $('max').title=expanded?'Restore editor':'Expand editor'
 $('max').setAttribute('aria-label',$('max').title)
}
$('max').onclick=toggle
editorDialog.oncancel=e=>{
 e.preventDefault()
 if($('studio').classList.contains('wide'))toggle()
 else if(!busy)backToWorld()
}
// Browsers close a dialog on a second quick Escape without asking. Stop the key
// first, so a running test keeps its editor and one press only shrinks it.
window.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||e.isComposing||!editorDialog.open||modal.open)return
 const wide=$('studio').classList.contains('wide')
 if(!busy&&!wide&&!e.repeat)return
 e.preventDefault()
 if(wide&&!e.repeat)toggle()
},true)
// A phone's back gesture cannot be stopped. Reopen the editor until the run ends.
editorDialog.addEventListener('close',()=>{if(busy)editorDialog.showModal()})
function outsideEditor(e){
 const b=editorDialog.getBoundingClientRect()
 return e.target===editorDialog&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)
}
let pressedBackdrop=false
editorDialog.onpointerdown=e=>{pressedBackdrop=outsideEditor(e)}
editorDialog.onclick=e=>{
 if(pressedBackdrop&&outsideEditor(e)&&!busy)backToWorld()
 pressedBackdrop=false
}
function navigate(id){
 if(busy)return
 if(modal.open)modal.close()
 if($('studio').classList.contains('wide'))toggle()
 enterWorld(id);noise([392,523])
}
$('map').onclick=()=>practiceSave?practiceMenu():openMap()
$('profile').onclick=()=>{
 if(busy)return
 if(practiceSave){practiceMenu();return}
 if(room>=ISLES){courseReport();return}
 if(state.finished&&room<ISLES){badge();return}
 display('Warrior profile','<h3>'+clean(state.hero)+'</h3><p>'+earned()*100+' XP · '+state.hp+' HP · '+state.attack+' attack</p><p>'+state.coins.length+' coins · '+state.keys+' castle keys</p><button class="primary" id="routes">Quest map</button>')
 $('routes').onclick=()=>$('map').click()
}
