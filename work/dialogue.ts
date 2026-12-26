const conversation=$('conversation') as HTMLDialogElement
const voice=new Audio()
const voiceKey='emberfall-voice-muted'
let voiceMuted=false,spokenWord=-1,captionWords:HTMLElement[]=[],talking=false
try{voiceMuted=localStorage.getItem(voiceKey)==='yes'}catch{}
voice.preload='auto'
voice.volume=.9
const npcTarget=()=>({x:CAST[room].x,y:CAST[room].y,what:'npc'})
const inTalkRange=()=>!(room>=3&&passed())&&dist(hero,CAST[room])<=34
const questAction=()=>mobs.length?'Fight':room===1&&state.keys<2?'Collect':'Enter'
function updateTalkPrompt(){
 const actor=CAST[room],near=inTalkRange(),btn=$('talkPrompt')
 const action=room>=ISLES?(passed()?(isleReady()?'Enter':signalGuard()?'Fight':'Trace'):near?'Learn':'Approach'):room===3?(!passed()?'Forge':mobs.length?'Fight':practiceSave?'Replay':'Badge'):near?'Talk':!passed()?'Approach':questAction()
 if($('act').dataset.action!==action){
  $('act').dataset.action=action
  $('act').innerHTML=action+' <kbd>E</kbd>'
 }
 const show=near&&!conversation.open&&!editorDialog.open
 btn.hidden=!show
 if(!show)return
 const text=room===3?'Use forge':'Talk to '+actor.name
 if($('talkLabel').textContent!==text)$('talkLabel').textContent=text
 const x=(actor.x-camX)/viewWidth*100,y=(actor.y-44-camY)/viewHeight*100
 btn.style.left='clamp(84px,'+x+'%,100% - 84px)'
 btn.style.top='clamp(50px,'+y+'%,100% - 10px)'
}
$('talkPrompt').onclick=interact
function currentClip(){
 const stage=!passed()?0:room===0&&!mobs.length||room===1&&state.keys===2?2:1
 return CAST[room].clips[stage]
}
function highlightWord(index:number){
 if(spokenWord===index)return
 captionWords[spokenWord]?.classList.remove('speaking')
 captionWords[index]?.classList.add('speaking')
 spokenWord=index
}
function paintVoiceToggle(){
 const button=$('voiceToggle')
 button.innerHTML=icon(voiceMuted?'volume-x':'volume-2')
 button.title=voiceMuted?'Enable voices':'Mute voices'
 button.setAttribute('aria-label',button.title)
 button.setAttribute('aria-pressed',String(!voiceMuted))
}
function silence(){
 voice.pause()
 talking=false;highlightWord(-1)
}
function playSpeech(){
 silence()
 if(voiceMuted||!conversation.open)return
 voice.currentTime=0
 voice.play().catch(err=>{
  if(err.name!=='AbortError'&&conversation.open&&!voiceMuted){
   $('listen').innerHTML=icon('play')+' Play voice'
  }
 })
}
voice.onplaying=()=>{talking=true}
voice.onended=voice.onpause=()=>{talking=false;highlightWord(-1)}
function setMute(value:boolean){
 voiceMuted=value
 try{localStorage.setItem(voiceKey,value?'yes':'no')}catch{}
 paintVoiceToggle()
 if(value)silence()
 else playSpeech()
}
$('voiceToggle').onclick=()=>setMute(!voiceMuted)
$('listen').onclick=()=>voiceMuted?setMute(false):playSpeech()
$('leave').onclick=()=>conversation.close()
conversation.addEventListener('close',()=>{
 silence();held.clear();mixMusic()
 if(!editorDialog.open)world.focus({preventScroll:true})
})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&conversation.open)silence()})
function speak(){
 if(conversation.open||!inTalkRange()||modal.open||editorDialog.open)return
 if(room>=3){beginTraining();return}
 const actor=CAST[room],clip=currentClip(),needsLesson=!passed()
 target=null;route=[];held.clear();hero.walk=false;hero.swing=0
 hero.back=false;hero.dir=actor.x<hero.x?-1:1
 $('toast').hidden=true;$('talkPrompt').hidden=true
 $('speakerName').textContent=actor.name
 $('speakerRole').textContent=actor.role
 $('speech').setAttribute('aria-label',clip.line)
 $('speech').innerHTML=clip.line.split(' ').map(s=>'<span>'+clean(s)+'</span>').join(' ')
 captionWords=Array.from($('speech').children);spokenWord=-1
 $('listen').innerHTML=icon('rotate-ccw')+' Replay'
 $('accept').innerHTML=(needsLesson?(studied(room+1)?'Open '+current().file:'Start lesson'):questAction()==='Fight'?'Find a slime':questAction()==='Collect'?'Find the keys':room===2?'Enter the castle':'Head north')+' <kbd>E</kbd>'
 $('accept').onclick=()=>{
  silence();conversation.close()
  if(needsLesson)beginTraining()
  else goTo(nextTarget())
 }
 paintVoiceToggle()
 voice.src=clip.audio
 fitField()
 conversation.showModal()
 $('speech').scrollTop=0
 $('accept').focus({preventScroll:true})
 mixMusic();playSpeech();animateDialogue()
}
function animateDialogue(){
 const clip=currentClip()
 const idx=talking?clip.times.findIndex(([a,b])=>voice.currentTime>=a&&voice.currentTime<=b):-1
 highlightWord(idx)
 castArt.portrait($('face'),room)
}
function speechBubble(x,y){
 y+=Math.round(sin(time*3))
 r(x-9,y-6,19,12,ink);r(x-8,y-7,17,14,ink)
 r(x-7,y-5,15,10,snow);r(x-8,y-4,17,8,snow)
 for(let i=0;i<4;i++)r(x-4+i,y+6+i,7-i*2,1,ink)
 for(let i=-1;i<=1;i++)r(x+i*4-1,y-1,2,2,ink)
}
