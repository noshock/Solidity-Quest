function lantern(ctx:CanvasRenderingContext2D,lit:boolean){
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const dark='#281933',bronze='#985047',edge='#ffd47f'
 if(lit){
  const light=ctx.createRadialGradient(0,0,1,0,0,19)
  light.addColorStop(0,'#fff0a2ee');light.addColorStop(1,'#ff9d2500')
  rect(-19,-19,38,38,light)
 }
 rect(-3,-11,6,6,dark);rect(-2,-10,4,4,bronze);rect(-1,-9,2,3,dark)
 rect(-5,-7,10,14,dark);rect(-7,-5,14,3,dark);rect(-7,5,14,3,dark)
 rect(-4,-6,8,1,edge);rect(-6,-5,12,2,bronze);rect(-6,-5,7,1,edge)
 rect(-4,-2,8,7,lit?'#ff9428':'#4e4c70')
 rect(-3,-2,6,6,lit?'#ffdf55':'#73779c')
 rect(-2,0,4,4,lit?'#fffac1':'#373450')
 rect(-1,-1,2,2,lit?'white':'#555874')
 rect(-6,6,12,1,edge);rect(-4,8,8,2,dark);rect(-2,8,4,1,bronze)
}
// Pip appears in the village after the companion exercise.
function fox(ctx:CanvasRenderingContext2D,t:number){
 const pal={k:'#301b32',a:'#a83e29',o:'#fc7827',y:'#ffb341',w:'#fff4cc',b:'#48ccdc'}
 const paint=(rows:string[],x:number,y:number)=>rows.forEach((row,j)=>[...row].forEach((pixel,i)=>{
  if(pixel!=='.'){ctx.fillStyle=pal[pixel];ctx.fillRect(x+i,y+j,1,1)}
 }))
 paint(['.....kkk','...kkwwk','..kowwwk','.kooywk.','.koyyyk.','kaoook..','kaaok...','.kkk....'],3,-9+Math.round(sin(t*4)))
 paint(['..kkkkkkk..','.koowwwokk.','.kaowwwook.','.kaowwwoak.','kaaowoaoaak','kakowkwokak','kkkkkkkkkkk'],-6,-7)
 const bob=Math.round(.55*sin(t*3))
 ctx.save();ctx.translate(0,bob)
 paint(['.kk.........kk.','.kok.......kok.','.kook.....kook.','.kawaykkkyawak.','.kaayyyyyyaoak.','..koooooooook..','.kooyoooyooook.','.koookoookoook.','kwwookoookoowwk','.kwwwwokowwwwk.','..kkwwwwwwwkk..','....kkkkkkk....','.....kbbbk.....','......kyk......'],-7,-18)
 if(t%3.4<.12){ctx.fillStyle=pal.o;ctx.fillRect(-2,-11,5,1)}
 ctx.restore()
}
const studied=(i:number)=>state.learning[i]>=course[i].pages.length
function learnMenu(){if(!busy)catalog(true)}
$('guide').onclick=learnMenu
function study(part:number,finishStudy:()=>void,review=false){
 const chapter=course[part],pages=chapter.pages
 let index=review||studied(part)?0:state.learning[part]
 function record(){
  if(state.learning[part]<=index){state.learning[part]=index+1;save()}
 }
 function render(){
  const page=pages[index],hasQuiz=!!page.options,last=index===pages.length-1
  const browsing=finishStudy===learnMenu
  const canPractice=browsing&&part>0&&(solved(part-1)||(!available(part-1)&&part>GUILD))&&!practiceSave&&!editorDialog.open
  const startHere=browsing&&part>0&&available(part-1)&&!canPractice&&!practiceSave&&!editorDialog.open
  const label=!last?(part===0?'Light a lantern':'Continue'):canPractice?'Practice '+worlds[part-1].file:
   startHere?'Write '+question(part-1,nextExercise(part-1)).file:review?'Back to world':browsing?(part===0?'Next lesson':'Back to lessons'):part===0?'Meet Eldrin':'Write '+current().file
  const mentor=chapter.mentor??Math.min(2,chapter.area),actor=CAST[mentor]
  const key=String(part)+index
  display(page.title,
   '<div class="studyBanner"><img id="studyScene" alt=""><canvas width="64" height="64" id="mentor"></canvas>'+
   '<div><strong>'+actor.name+'</strong><small>'+chapter.name+'</small></div><div class="studyStat">'+
   (part===0?'<canvas width="80" height="80" id="lamp"></canvas>':part===1?'<canvas width="32" height="24" id="fox"></canvas>':'')+'<span id="previewStat">'+page.before+'</span></div><div id="voiceElapsed"></div></div>'+
   '<div class="studyBody"><div class="studyProgress"><span>Step '+(index+1)+' of '+pages.length+'</span>'+
    pages.map((_,i)=>'<i class="'+(i<index?'complete':i===index?'current':'')+'"></i>').join('')+voiceStrip+'</div>'+
   '<div id="spokenText" hidden></div><h2 id="topic">'+page.title+'</h2><p'+(page.body===page.line||part>GUILD&&!hasQuiz?' id="transcriptCopy"':'')+'>'+page.body+'</p>'+
   (page.example?'<pre id="demo"></pre>':'')+
   '<p class="studyPrompt">'+page.ask+'</p>'+
   (hasQuiz?'<div class="options">'+page.options.map(([value])=>'<button>'+clean(value)+'</button>').join('')+'</div>'+
    '<div id="explain" role="status"></div>':'')+
   '<div class="studyFoot"><button id="previous" '+(index===0?'hidden':'')+'>← Back</button>'+
   '<button id="forward" class="primary" '+(hasQuiz?'hidden':'')+'>'+label+icon('arrow-right')+'</button></div></div>')
  modal.classList.add('academy')
  modal.setAttribute('aria-labelledby','topic')
  modal.scrollTop=0
  $('studyScene').src=SCENES[chapter.area]
  castArt.portrait($('mentor'),mentor)
  teachAloud(key)
  function lamp(lit:boolean){
   if(part!==0)return
   const ctx=$('lamp').getContext('2d')
   ctx.setTransform(2,0,0,2,40,40);ctx.clearRect(-20,-20,40,40)
   lantern(ctx,lit)
  }
  lamp(false)
  if(part===1){
   const ctx=$('fox').getContext('2d')
   ctx.translate(14,21);fox(ctx,1)
  }
  function demo(value='___'){
   if(!page.example)return
   $('demo').innerHTML=page.example.split('___').map(highlight).join('<mark>'+clean(value)+'</mark>')
  }
  demo()
  const forward=$('forward')
  forward.onclick=()=>{
   record()
   if(!last){index++;render();return}
   if(startHere){navigate(part-1);lesson();return}
   if(canPractice){modal.close();lesson(part-1);return}
   if(browsing&&part===0){study(1,learnMenu);return}
   finishStudy()
  }
  $('previous').onclick=()=>{if(index>0){index--;render()}}
  const options=Array.from(modal.querySelectorAll('.options button')) as HTMLButtonElement[]
  options.forEach((btn,i)=>btn.onclick=()=>{
   const right=i===page.answer
   const [value,message]=page.options[i]
   for(const b of options)b.classList.remove('incorrect')
   btn.classList.add(right?'correct':'incorrect')
   demo(value)
   $('explain').className=right?'good':'retry'
   $('explain').textContent=message
   narrate(key+(right?'yes':'no'+i))
   if(!right){noise([220,165]);return}
   record()
   for(const b of options)b.disabled=true
   lamp(true)
   $('previewStat').textContent=page.after
   $('previewStat').classList.add('changed')
   forward.hidden=false;forward.focus({preventScroll:true})
   noise([523,659,784])
   if(modal.scrollHeight>modal.clientHeight)$('explain').scrollIntoView({block:'nearest'})
  })
  ;(options[0]||forward).focus({preventScroll:true})
 }
 render()
}
function introduce(){
 if(state.id!==0||state.cleared||studied(0)||modal.open||practiceSave)return
 study(0,()=>{
  modal.close()
  goTo(npcTarget())
  tell('Lantern lit! Press E near Eldrin to talk.',3000)
 })
}
function beginTraining(){
 const part=room+1
 const openEditor=()=>{
  if(modal.open)modal.close()
  lesson()
 }
 const train=()=>studied(part)?openEditor():study(part,openEditor)
 if(room===0&&!studied(0))study(0,train)
 else train()
}
