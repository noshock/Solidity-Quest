const field=$('field'),fullButton=$('fullscreen')
const root=document.documentElement
let viewWidth=W,viewHeight=H,fieldNeedsPaint=true

// Match the canvas to the available space while keeping pixels square.
function fitField(){
 const rect=field.getBoundingClientRect()
 if(!rect.width||!rect.height)return
 // Never show past the map. Otherwise aim for a view about 360 units tall.
 const scale=Math.max(rect.width/MAPW,rect.height/levelHeight,Math.min(rect.width/290,rect.height/360))
 viewWidth=Math.max(1,Math.round(rect.width/scale))
 viewHeight=Math.max(1,Math.round(rect.height/scale))
 if(world.width!==viewWidth*2||world.height!==viewHeight*2){
  fieldNeedsPaint=true
  world.width=viewWidth*2;world.height=viewHeight*2
  screenCtx.setTransform(2,0,0,2,0,0)
  screenCtx.imageSmoothingEnabled=false
 }
 // Native modal dialogs live in the browser's top layer, outside the field's layout.
 conversation.style.setProperty('--field-height',rect.height+'px')
 conversation.style.setProperty('--field-bottom',Math.max(0,root.clientHeight-rect.bottom)+'px')
 followHero()
}
function followHero(){
 const w=viewWidth,h=viewHeight
 const actor=CAST[room]
 const x=conversation.open?(hero.x+actor.x)/2:hero.x
 const y=conversation.open?actor.y:hero.y
 camX=Math.min(RIGHT-w,Math.max(LEFT,Math.round(x-w/2)))
 const anchor=conversation.open?.43:northTrail(room)?.67:.56
 camY=Math.min(levelHeight-h,Math.max(0,Math.round(y-h*anchor)))
}
const fieldObserver=new ResizeObserver(fitField)
fieldObserver.observe(field)
window.addEventListener('resize',fitField)

function fullScreenUI(){
 const active=!!document.fullscreenElement||root.classList.contains('immersive')
 root.classList.toggle('expanded',active)
 fullButton.innerHTML=icon(active?'minimize':'maximize')
 fullButton.title=(active?'Exit':'Enter')+' full screen (F)'
 fullButton.setAttribute('aria-label',fullButton.title)
 fitField()
}
let fullWait:any
async function toggleFullScreen(){
 if(document.fullscreenElement){
  await document.exitFullscreen()
 }else if(root.classList.contains('immersive')){
  root.classList.remove('immersive')
 }else{
  // Fill the tab at once. Embedded browsers may refuse full screen or never
  // answer the request, so nothing here waits for a reply.
  root.classList.add('immersive')
  const explain=()=>{
   clearTimeout(fullWait)
   if(!document.fullscreenElement&&root.classList.contains('immersive'))tell('This browser blocks full screen, so the game fills its tab. For full screen, open the game in Chrome or Edge.',6000)
  }
  clearTimeout(fullWait);fullWait=setTimeout(explain,1200)
  try{root.requestFullscreen().catch(explain)}catch{explain()}
 }
 fullScreenUI()
 if(!editorDialog.open&&!conversation.open&&!modal.open)world.focus({preventScroll:true})
}
fullButton.onclick=toggleFullScreen
document.addEventListener('fullscreenchange',()=>{
 // Real full screen replaces the fallback, so leaving it restores the layout.
 root.classList.remove('immersive')
 fullScreenUI()
})
window.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||modal.open||conversation.open)return
 if(e.code==='Escape'&&root.classList.contains('immersive')&&!$('studio').classList.contains('wide')){
  root.classList.remove('immersive')
  fullScreenUI()
 }
 if(e.code==='KeyF'&&!editorDialog.open){
  e.preventDefault()
  toggleFullScreen()
 }
})
fullScreenUI()
