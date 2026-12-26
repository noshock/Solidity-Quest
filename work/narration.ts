// The lesson player has its own channel. The conversation's asynchronous close
// handler can then finish without cutting off the first instruction.
const narrator=new Audio()
narrator.preload='auto'
narrator.volume=.9
let spokenLesson='',questionKey=''
let captions=false
try{captions=localStorage.getItem('emberfall-captions')==='yes'}catch{}
const voiceStrip='<div class="voiceStrip">'+
 '<small id="captionsOnly" hidden>Captions only</small>'+
 '<button id="lessonPlay" type="button">Play voice</button>'+
 '<button id="lessonReplay" type="button" aria-label="Replay explanation" title="Replay explanation">'+icon('rotate-ccw')+'</button>'+
 '<button id="lessonCC" type="button" aria-label="Lesson captions" title="Lesson captions">CC</button>'+
 '<button id="lessonMute" type="button"></button></div>'
let captionFrame=0,captionIndex=-1
function showCaptions(){
 cancelAnimationFrame(captionFrame)
 const box=$('spokenText')
 if(!box||!spokenLesson)return
 const shown=captions&&!!LESSON_AUDIO[spokenLesson].src
 box.hidden=!shown
 const repeated=$('transcriptCopy')
 if(repeated)repeated.hidden=shown&&spokenLesson===questionKey
 $('lessonCC').setAttribute('aria-pressed',String(captions))
 if(!shown)return
 const clip=LESSON_AUDIO[spokenLesson]
 if(!clip.words){box.textContent=clip.line;return}
 const i=clip.words.findIndex(([,start,end])=>start<=narrator.currentTime&&narrator.currentTime<end)
 if(i!==captionIndex){
  captionIndex=i
  box.querySelector('.activeWord')?.classList.remove('activeWord')
  box.children[i]?.classList.add('activeWord')
 }
 if(!narrator.paused)captionFrame=requestAnimationFrame(showCaptions)
}
function updateNarrator(){
 mixMusic()
 if(!spokenLesson||!$('lessonPlay'))return
 // Without a recording, the page text is the caption. Hide the voice controls.
 const silent=!LESSON_AUDIO[spokenLesson].src
 $('captionsOnly').hidden=!silent
 for(const id of ['lessonPlay','lessonReplay','lessonCC','lessonMute'])$(id).hidden=silent
 const playing=!narrator.paused&&!narrator.ended
 const label=playing?'Pause':narrator.ended?'Replay':narrator.currentTime>0?'Resume':'Play voice'
 const pause='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="4"/></svg>'
 $('lessonPlay').innerHTML=(playing?pause:icon('play'))+label
 $('lessonMute').innerHTML=icon(voiceMuted?'volume-x':'volume-2')
 $('lessonMute').title=voiceMuted?'Enable voices':'Mute voices'
 $('lessonMute').setAttribute('aria-label',$('lessonMute').title)
 $('lessonMute').setAttribute('aria-pressed',String(!voiceMuted))
 $('mentor').classList.toggle('speaking',playing)
 $('lessonReplay').title=spokenLesson===questionKey?'Replay explanation':'Hear the question again'
 $('lessonReplay').setAttribute('aria-label',$('lessonReplay').title)
 showCaptions()
}
function stopNarration(){
 if(!spokenLesson)return
 cancelAnimationFrame(captionFrame)
 spokenLesson='';narrator.pause()
 narrator.removeAttribute('src');narrator.load()
 mixMusic()
}
function playNarration(){
 if(!spokenLesson||!LESSON_AUDIO[spokenLesson].src||!modal.open||voiceMuted||document.hidden)return
 const key=spokenLesson
 narrator.play().catch(()=>{
  // Some browsers need a click before the very first lesson can speak.
  if(key===spokenLesson)updateNarrator()
 })
}
function narrate(key:string){
 narrator.pause()
 spokenLesson=key
 captionIndex=-2
 const clip=LESSON_AUDIO[key]
 if(clip.src)narrator.src=clip.src
 else{narrator.removeAttribute('src');narrator.load()}
 $('spokenText').innerHTML=clip.words?clip.words.map(([word])=>'<span>'+clean(word)+'</span>').join(' '):clean(clip.line)
 $('voiceElapsed').style.transform='scaleX(0)'
 updateNarrator()
 playNarration()
}
function teachAloud(key:string){
 questionKey=key
 $('lessonCC').onclick=()=>{
  captions=!captions
  try{localStorage.setItem('emberfall-captions',captions?'yes':'no')}catch{}
  showCaptions()
 }
 $('lessonPlay').onclick=()=>{
  if(voiceMuted)setMute(false)
  if(narrator.paused)playNarration()
  else narrator.pause()
  updateNarrator()
 }
 $('lessonReplay').onclick=()=>{
  if(voiceMuted)setMute(false)
  narrate(questionKey)
 }
 $('lessonMute').onclick=()=>{
  setMute(!voiceMuted)
  if(voiceMuted)narrator.pause()
  else playNarration()
  updateNarrator()
 }
 narrate(key)
}
narrator.onplay=narrator.onpause=narrator.onended=updateNarrator
narrator.ontimeupdate=()=>{
 if(spokenLesson&&narrator.duration&&$('voiceElapsed')){
  $('voiceElapsed').style.transform='scaleX('+narrator.currentTime/narrator.duration+')'
 }
}
modal.addEventListener('close',()=>{if(!modal.open)stopNarration()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)narrator.pause()})
