const field=$('field'),fullButton=$('fullscreen')
const root=document.documentElement
let viewWidth=W,viewHeight=H,fieldNeedsPaint=true

// Match the canvas to the available space while keeping pixels square.
function fitField(){
 const rect=field.getBoundingClientRect()
 if(!rect.width||!rect.height)return
 const scale=Math.max(rect.width/W,rect.height/levelHeight,Math.min(rect.width/248,rect.height/288))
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
 camX=Math.min(W-w,Math.max(0,Math.round(x-w/2)))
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
async function toggleFullScreen(){
 if(document.fullscreenElement){
  await document.exitFullscreen()
 }else if(root.classList.contains('immersive')){
  root.classList.remove('immersive')
 }else{
  try{
   await root.requestFullscreen()
  }catch{
   // Embedded browsers may disallow fullscreen. Reclaim space within their tab.
   root.classList.add('immersive')
  }
 }
 fullScreenUI()
 if(!editorDialog.open&&!conversation.open&&!modal.open)world.focus({preventScroll:true})
}
fullButton.onclick=toggleFullScreen
document.addEventListener('fullscreenchange',fullScreenUI)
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
