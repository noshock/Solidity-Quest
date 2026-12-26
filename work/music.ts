// Opening four themes in 6/8. Digits are scale degrees,
// a dash holds the preceding note, a dot leaves a rest.
const songs=[
 {name:'Emberfall Morning',bpm:92,root:60,mode:[0,2,4,5,7,9,11],
 chords:[1,5,6,4,1,2,5,5,1,3,4,5,6,2,5,1],
 lead:['3-5 6-5','2-- .12','3-5 6-8','6-- 5-4','3-2 1-3','4-6 5-4','2-- 3-2','5-- ...',
 '8-7 6-5','3-- 235','6-5 4-6','5-- 2-3','3-5 8-6','4-3 2-4','5-4 3-2','1-- ...']},
 {name:'Whisperwood Waltz',bpm:76,root:57,mode:[0,2,3,5,7,8,10],
 chords:[1,7,6,3,4,1,6,7,1,3,7,4,6,3,7,1],
 lead:['5-- .35','4-- 2--','3-4 5-3','2-- ...','6-- .46','5-3 1--','3-- 4-3','2-- ...',
 '8-- 7-5','3-- .35','7-8 9-7','6-- .54','3-- 1-3','5-- 3--','4-2 7-2','1-- ...']},
 {name:'Sunstone March',bpm:100,root:62,mode:[0,2,4,5,7,9,11],
 chords:[1,4,6,5,1,4,2,5,6,3,4,1,2,4,5,1],
 lead:['1-3 5--','6-5 4--','3-5 6-8','7-- 5--','8-- 7-5','6-5 4-3','2-4 6-4','5-- ...',
 '6-8 9-8','7-- 5-3','4-6 8--','5-- .35','6-- 4-2','4-5 6-4','5-4 2--','1-- ...']},
 {name:'Ash and Iron',bpm:114,root:55,mode:[0,2,3,5,7,8,11],
 chords:[1,1,6,5,1,4,6,5,3,6,4,5,1,6,5,1],
 lead:['1-5 8-7','8-- 5.3','6-5 3-2','5-- .72','3-5 8.5','4-6 8-9','8-6 5-3','7-- ...',
 '3-5 8-9','8-- 6.5','6-4 2-4','5-- 7-5','8-5 3-1','6-5 3-2','7-5 2-7','1-- ...']}
]
// The later quests use their own meter, harmony, melody and accompaniment.
// Patterns count eighth notes. A dot leaves space between plucks.
const modes={
 major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],
 bright:[0,2,4,6,7,9,11],harmonic:[0,2,3,5,7,8,11],folk:[0,2,4,5,7,9,10]
}
function score(name,bpm,root,mode,voice,backing,pattern,chords,melody,drums=''){
 songs.push({name,bpm,root,mode:modes[mode],voice,backing,pattern,drums,
  chords:[...chords].map(Number),lead:melody.split(' ')})
}
// Starfall
score('Lanterns Above the Sea',82,59,'major','flute','harp','047247','1345634515642541',
 '5-32-- 3--.35 6-86-5 2--... 3-68-- 7-53-- 4--6-8 5--... 8--5-3 2-57-- 8-98-6 5--4-- 6-42-- 5-79-7 8--6-4 3-21--')
score('A Sail of Glass',93,57,'dorian','reed','marimba','0.42.742','17453171',
 '.1355-4- 2-4-7--- 6-545-3- 2---.432 3-58-753 4-6-8--- 7-42.124 3-21----','04')
score('Petal Waltz',114,62,'bright','harp','strings','0.2.4.','12653151',
 '3.58-7 64-2-- 3.68.9 7--5-- 5.37-5 3-25-3 2.57.9 8-----')
score('Orbit Breaker',122,53,'minor','synth','harp','040742.4','16173451',
 '1.155-32 3-6.68-- 5.588.75 4-27--.. 3.357-58 6.468-64 5-2.5-72 1---..35','0346')
score('Curtain of Light',68,60,'bright','strings','bell','0..4..2.','15263121',
 '8-----75 9---7--- 6-42--4- 3----.56 7---5-3- 1-----23 4-69--6- 8-------')
// Guild
score('Ink and Amber',102,55,'major','marimba','harp','0.24.2.4','15412651',
 '3.1.5-35 2.57-5.. 6-848.64 3..51--- .2466.42 3-1.6-53 2.257-92 3-5.8---')
score('Pillars of the First',78,58,'folk','horn','strings','0..42.','14715341',
 '1--3-5 6--4-- 7-45-2 3----- 5--7-9 8-75-- 4-36-4 5--1--','03')
score('The Quiet Vote',76,57,'harmonic','reed','harp','0..4.2..','14651541',
 '5---3-21 4--6-4.. 3-1--3-6 7----.57 8---5-32 2--5--.. 4-6-4-2- 1-------')
score('Copper Sparks',117,52,'dorian','marimba','synth','0.40.4.2','14173141',
 '1.1.3-5. 4.46.84. 5-31.3.5 7.24-2.. 3.3.5-7. 8-85.53. 4.64-2.4 1-..1-..','0247')
score('Scarlet Pennants',132,60,'major','horn','harp','042.474.','11564151',
 '5-5.358- 3-1.5--- 7-79-752 3--68--- 6-6.486- 5-3.1-35 2.527-9- 8-----..','046')
score('The Sixth Bell',88,55,'major','bell','strings','0.4..2','16342511',
 '8--5-- 6---3. 7--3-5 6----- 4--2-6 5--7-- 8-53-- 1-----')
// Rune halls
score('Shifting Glyphs',104,58,'dorian','synth','marimba','0.427.4','17431571',
 '1-35.8. 7.42-4. 6-48.6. 5--3.5. 8-5.31. 2-57.9. 7-4.24. 3-21---','04')
score('The Ivory Scales',74,53,'harmonic','strings','harp','024742','16451351',
 '3--2-1 6--3-- 4-68-- 7----- 8--5-3 5-32-- 2--7-5 1-----')
score('Voices in Stone',72,59,'minor','flute','bell','0...4.2.','17364571',
 '1-5-..5. 2---..2. 3-7-..7. 8-----6- 4-8-..8. 5---..5. 7-42--.. 3-1-----')
score('Silver Filigree',126,60,'bright','harp','marimba','0.24724.','32156121',
 '3.57.535 4.26-4.. 3.15.358 9.75-2.. 6.38.638 5.13-5.. 6.49-642 3.58----','06')
score('Above the Clouds',66,62,'dorian','reed','strings','0..2.4','14374171',
 '5--8-9 8--6-- 7-53-- 4----- 6--4-2 3--1-- 2-47-- 8-----')
score('Pages at Midnight',84,57,'minor','marimba','harp','047.24.7','13647531',
 '.31-..5- 7--5.3-2 1-6--.86 4---.6-8 7-4--.72 5-2-..5- 3.57--5- 1-------')
// Treasury
score('Stairs of Gold',96,58,'major','horn','marimba','0.2.47','12345151',
 '1.33-5 2.44-6 3.55-7 4.66-8 9-75-- 8--3-- 5-72-- 1-----','03')
score('Saltwind',108,55,'folk','flute','harp','04204.','14714541',
 '3-55.3 4-66.4 7-92-4 3--1-- 6-88.6 5-77.5 4-64-2 1--.12','03')
score('Brass Pendulum',120,57,'harmonic','marimba','reed','0.4.2.4.','15164351',
 '1.5.3.5. 2.7.5.2. 1.8.5.3. 6-31-3.. 4.8.6.4. 3.7.5.3. 2.57.927 8---5---','0246')
score('Pearls in the Deep',70,55,'dorian','bell','flute','0..4..2..','14576141',
 '5---.3-1- 6--4----- 2---.5-9- 7--4----- 8---.6-3- 5--3----- 4-26--4-- 1--------')
score('Silks and Spices',116,59,'harmonic','reed','harp','0.47.240','15415651',
 '3-23.581 2.57-5.. 6-46.842 3.15-3.. 7-57.925 8.36-8.. 7.52-7.2 1---..12','035')
score('Crownfire',104,60,'major','horn','strings','0.42.747','1564132564125411',
 '1---3-5- 7-57-9-- 8---6-3- 4-68---- 5-31--35 7---5-3- 4-26--4- 5-----.. 6---8-9- 8-64-6-- 5-3-1-35 9---6--- 7-5-2-57 8-6-4-6- 5-3-2-3- 8-------','046')
// Astral Reach
score('Hammer and Mint',112,57,'folk','marimba','horn','0.42.4.2','14151421',
 '1.35.3.5 4-6.8-6. 5.31.358 7-5.2--. 3.13.5.8 6-42.4-6 7.5.42.. 1---3---','0346')
score('Gallery by Candlelight',68,62,'major','bell','strings','0..4..7..','16251436',
 '5--3--8-- 6-----3-- 4--6--9-- 7-----5-- 8--5--3-- 4--2--6-- 3-5-8---- 6--5-----')
score('Echo Upon Echo',88,58,'minor','reed','bell','0.7.4.7.','16471345',
 '1.1.5.5. 3.3.8.8. 4.4.6.6. 7---5.5. 8.8.5.5. 3.3.1.1. 6.6.4.4. 5---2---','05')
score('Ink and Oath',78,55,'harmonic','strings','harp','0.4247','14627514',
 '1-3-5- 8--7-- 6-4-1- 2--4-- 7-5-2- 4--7-- 8-5-3- 1-----')
score('Sparks in Orbit',128,59,'bright','synth','marimba','02474.42','15263415',
 '1-5-8-9- 7.5.2--. 6.8.4-2. 5-9-7--. 3.5.8.5. 4-6-8--. 9.7.5.2. 8-----..','0257')
score('The Last Mask',100,57,'dorian','flute','reed','0.4.27','1745163471451641',
 '1-35-8 7--5-- 4-68-6 9--7-- 8-53-1 3--6-- 5-37-5 4--1-- 7-92-7 8--5-- 4-14-6 2--5-- 3-58-- 6-42-- 5-7-9- 8-----','03')
function performScore(song,index,at,u){
 const n=song.pattern.length,k=index%n,b=Math.floor(index/n),bar=b%song.lead.length
 const second=b>=song.lead.length,root=song.chords[bar],line=song.lead[bar]
 const pitch=d=>song.root+12*Math.floor((d-1)/7)+song.mode[(d-1)%7]
 const hit=song.pattern[k]
 if(!k)note('bass',pitch(root)-(root<4?12:24),at,u*n*.84,.092,0)
 if(hit!=='.'){
  const d=root+Number(hit)
  note(song.backing,pitch(d)-12,at,u*2.16,.059,k%2?-.27:.33)
  if(second&&k===0)note('strings',pitch(root+2)-12,at,u*n*.94,.041,-.18)
 }
 if(Number(line[k])){
  let len=1
  while(line[k+len]==='-')len++
  const plucked=['bell','harp','marimba'].includes(song.voice)
  note(song.voice,pitch(+line[k]),at,u*(len+(plucked?1.7:.05)),plucked?.115:.085,.085)
  if(second&&k===0)note('bell',pitch(+line[k])+12,at,u*3,.038,-.36)
 }
 if(song.drums.includes(String(k)))note('bass',k?43:38,at,.14,k?.065:.108,0)
}
function bridgeChord(){
 if(!musicBus||!musicOn||!musicLevel||document.hidden)return
 const song=songs[room],u=12/song.bpm
 for(const [i,d] of [0,2,4,7,9].entries()){
  note(i===3?'bell':song.voice,song.root+song.mode[d%7]+(d>=7?12:0),ctx.currentTime+.04+i*u,u*6,.106,i*.15-.3)
 }
}
const audioPrefs='emberfall-music-v1'
let musicOn=true,musicLevel=42
try{
 const saved=JSON.parse(localStorage.getItem(audioPrefs))
 if(typeof saved?.on==='boolean')musicOn=saved.on
 if(Number.isFinite(saved?.volume))musicLevel=Math.min(100,Math.max(0,saved.volume))
}catch{}
let musicBus:any,echoSend:any,timbres:any,beatAt=0,tick=0,track=-1,clockId=0,prevVolume=-1
function makeBand(){
 musicBus=ctx.createGain()
 musicBus.gain.value=0
 musicBus.connect(ctx.destination)
 echoSend=ctx.createDelay()
 echoSend.delayTime.value=.29
 const wet=ctx.createGain(),filter=ctx.createBiquadFilter()
 filter.frequency.value=2300;wet.gain.value=.18
 echoSend.connect(filter);filter.connect(wet);wet.connect(musicBus)
 const wave=(a:number[])=>ctx.createPeriodicWave(new Float32Array(a.length),new Float32Array(a))
 timbres={
  strings:wave([0,1,.45,.23,.17,.12,.08,.06,.03]),
  marimba:wave([0,1,.02,0,.5,.04,0,0,.08]),horn:wave([0,1,.6,.26,.11,.04]),
  synth:wave([0,1,0,.38,0,.19,0,.08]),reed:wave([0,1,.075,.49,.13,.24,.07,.12]),
  harp:wave([0,1,.34,.14,.12,.06,.035]),flute:wave([0,1,.12,.21,.04,.03]),bass:wave([0,1,.14,.06]),bell:wave([0,1,.09,.45,.02,.06,.11])}
}
function note(voice:string,midi:number,start:number,duration:number,amp:number,pan:number){
 const osc=ctx.createOscillator(),env=ctx.createGain(),pos=ctx.createStereoPanner()
 const bright=voice==='bell'||voice==='harp'||voice==='marimba',attack=bright?.008:.044
 const freq=440*Math.pow(2,(midi-69)/12)
 osc.setPeriodicWave(timbres[voice]);osc.frequency.setValueAtTime(freq,start)
 if(voice==='flute'){
  osc.detune.setValueAtTime(-9,start)
  osc.detune.linearRampToValueAtTime(0,start+.054)
  for(let s=.13;s<duration;s+=.05)osc.detune.linearRampToValueAtTime(4*Math.sin(s*32),start+s)
 }
 pos.pan.value=pan
 env.gain.setValueAtTime(0,start)
 env.gain.linearRampToValueAtTime(amp,start+attack)
 if(!bright)env.gain.linearRampToValueAtTime(amp*.68,start+duration*.78)
 env.gain.exponentialRampToValueAtTime(.0001,start+duration)
 env.gain.linearRampToValueAtTime(0,start+duration+.018)
 osc.connect(env);env.connect(pos);pos.connect(musicBus)
 if(voice!=='bass')pos.connect(echoSend)
 osc.start(start);osc.stop(start+duration+.025)
}
function playBeat(song,index,at,unit){
 if(song.pattern)return performScore(song,index,at,unit)
 const beat=index%6,bar=Math.floor(index/6)%16,variation=Math.floor(index/96)%2
 const degree=(d:number)=>song.root+12*Math.floor((d-1)/7)+song.mode[((d-1)%7+7)%7]
 const root=song.chords[bar],line=song.lead[bar].replaceAll(' ','')
 const pattern=variation?[2,4,7,4,2,4]:[0,4,7,2,4,7]
 if(beat===0||beat===3)note('bass',degree(root+(beat?4:0))-24+(root<=3&&!beat?12:0),at,unit*2.9,beat?.074:.114,0)
 if(beat!==5||bar%4!==3){
  const tone=degree(root+pattern[beat])-12
  note('harp',tone,at,unit*3,beat%3?.072:.096,beat%2?-.34:.23)
 }
 if(Number(line[beat])){
  let length=1
  while(line[beat+length]==='-')length++
  const lead=degree(Number(line[beat]))
  const high=variation&&bar<8
  note(high?'bell':'flute',lead+(high?12:0),at,unit*(length+(high?1.8:.08)),high?.054:.092,.09)
 }
 if(beat===3&&bar%4===3)note('bell',degree(root+4)+12,at,unit*4,.044,-.44)
 if(track>=2&&track<ISLES&&beat%3===0){
  const drum=ctx.createOscillator(),amp=ctx.createGain()
  drum.frequency.setValueAtTime(133,at);drum.frequency.exponentialRampToValueAtTime(52,at+.1)
  amp.gain.setValueAtTime(.085,at);amp.gain.exponentialRampToValueAtTime(.0001,at+.19)
  drum.connect(amp);amp.connect(musicBus);drum.start(at);drum.stop(at+.2)
 }
}
function mixMusic(){
 if(!musicBus)return
 const speaking=conversation.open||!narrator.paused
 const level=musicOn&&!document.hidden?musicLevel/100*(speaking ? .24 : $('lesson').open?.4:1):0
 if(level!==prevVolume){
  prevVolume=level
  musicBus.gain.setTargetAtTime(level,ctx.currentTime,.045)
 }
}
function scheduleMusic(){
 mixMusic()
 if(!musicOn||document.hidden||!musicLevel||ctx.state!=='running')return
 const now=ctx.currentTime
 const id=room,song=songs[id],n=song.pattern?.length||6
 if(track!==id){track=id;tick=0;beatAt=now+.08;echoSend.delayTime.setTargetAtTime(30/song.bpm,now,.07)}
 if(beatAt<now)beatAt=now+.018
 const unit=(n%3===0?20:30)/song.bpm
 while(beatAt<now+.145){
  playBeat(song,tick,beatAt,unit);tick=(tick+1)%(n*song.lead.length*2);beatAt+=unit
 }
}
function wakeMusic(){
 if(!musicOn||!musicLevel||document.hidden)return
 try{
  ctx??=new AudioContext()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  if(!musicBus)makeBand()
  if(!clockId){scheduleMusic();clockId=window.setInterval(scheduleMusic,45)}
 }catch{$('music').title='Audio unavailable in this browser'}
}
function musicUI(){
 const active=musicOn&&musicLevel>0
 $('music').classList.toggle('playing',active)
 $('music').title=active?'Music · '+songs[room].name:'Music muted'
 if($('musicToggle')){
  $('musicToggle').textContent=active?'Mute music':'Play music'
  $('musicToggle').setAttribute('aria-pressed',String(active))
  $('musicReading').textContent=musicLevel+'%'
  $('musicVolume').value=musicLevel
 }
}
function rememberMusic(){
 try{localStorage.setItem(audioPrefs,JSON.stringify({on:musicOn,volume:musicLevel}))}catch{}
 if(musicOn&&musicLevel)wakeMusic()
 else{clearInterval(clockId);clockId=0}
 mixMusic();musicUI()
}
$('music').onclick=()=>{
 display('Stage music','<div id="soundtrack">'+
  '<div class="trackArt"><img id="album" alt=""><strong><span>'+clean(worlds[room].place)+'</span>'+clean(songs[room].name)+'</strong></div>'+
  '<div class="music-row"><label for="musicVolume">Music volume</label><output id="musicReading"></output></div><input type="range" min="0" max="100" id="musicVolume">'+
  '<div class="music-row"><button id="musicToggle" class="secondary"></button><button class="primary" id="musicDone">Done</button></div></div>')
 $('album').src=SCENES[room]
 musicUI()
 $('musicToggle').onclick=()=>{musicOn=!musicOn||!musicLevel;if(musicOn&&!musicLevel)musicLevel=42;rememberMusic()}
 $('musicVolume').oninput=()=>{musicLevel=Number($('musicVolume').value);musicOn=musicLevel>0;rememberMusic()}
 $('musicDone').onclick=()=>modal.close()
}
window.addEventListener('pointerdown',wakeMusic,{capture:true})
window.addEventListener('keydown',e=>{if(!e.repeat)wakeMusic()},{capture:true})
document.addEventListener('visibilitychange',()=>{
 mixMusic()
 if(!musicBus)return
 if(document.hidden)ctx.suspend().catch(()=>{})
 else if(musicOn||state.sound)ctx.resume().catch(()=>{})
})
