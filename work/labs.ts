// In the test lab the player's code is itself the test.
const labs=[
 ['GateTest','Test the gate boundary',
  'A gate should open for two or more keys. Write Solidity assertions that pass for the correct gate and catch two broken copies.',
  'function allows(uint256 keys) external view returns (bool);',
  'One copy needs three keys. Another allows one. Check both sides of the boundary using assert. A failed assert stops a test.',
  'gate'],
 ['ScoreTest','Test a sequence of calls',
  'A fresh scoreboard starts at zero. Each add(n) should increase its stored score by n. Test what happens across multiple calls.',
  'function add(uint256 n) external;\n    function score() external view returns (uint256);',
  'One copy replaces the score instead of adding. Another always adds one. Make two calls with distinct amounts and assert the total.',
  'board'],
 ['SplitTest','Test conservation of points',
  'split(n) should return two shares. The first is n / 2 rounded down, and the second gets the remainder. Assert the sum and the split for an odd input.',
  'function split(uint256 n) external view returns (uint256, uint256);',
  'One copy loses an odd point. Another gives the extra point to the first share. Destructure the return value into two numbers and check both the sum and the first share.',
  'pool']
].map(([name,title,intro,api,hint,subject])=>({
 file:name+'.sol',title,topic:'Testing with assert',place:'Testing hall',alt:'The testing hall',intro,hint,
 tasks:['Call the supplied contract through <code>'+subject+'</code>','Use <code>assert(condition);</code> to check its behavior','Pass the correct version and detect both faulty versions'],
 template:'interface ISubject {\n    '+api+'\n}\n\ncontract '+name+' {\n    function check(ISubject '+subject+') external {\n        ___\n    }\n}',
 sample:'',tip:'Write an assertion such as assert(2 + 3 == 5); using the supplied contract. Hint explains which cases to test.'
}))
function testingHall(){
 const done=labs.filter((_,i)=>state.labWins[i]).length
 display('Testing hall','<div class="studySummary">'+done+' / 3 tests passed</div>'+
  '<p>Write tests for three game rules. The game runs your check against a correct contract and two faulty versions. Your test must accept the correct one and fail both broken versions with an assertion.</p>'+
  '<pre>uint256 value = example.double(3);\nassert(value == 6);</pre>'+
  '<p>Use ! to reverse a Boolean. For example, assert(!open) expects the door to be closed. Each run starts from a clean deployment.</p>'+
  labs.map((lab,i)=>'<button class="route" data-lab="'+i+'">'+(i+1)+' · '+lab.title+icon(state.labWins[i]?'circle-check':'chevron-right')+'</button>').join('')+
  '<button class="secondary" id="returnToCourse">Progress</button>')
 modal.querySelectorAll('[data-lab]').forEach(btn=>btn.onclick=()=>{
  modal.close();lesson(worlds.length+Number(btn.dataset.lab))
 })
 $('returnToCourse').onclick=courseReport
}
function passedLab(result){
 const i=fileId()-worlds.length
 state.labWins[i]=true;save()
 const passedAll=labs.every((_,j)=>state.labWins[j])
 const ready=passedAll&&state.crossed>FINAL-ISLES
 output(result.trace.join('\n'),'success')
 display('Test passed','<pre>'+clean(result.trace.join('\n'))+'</pre><p>'+['You caught both boundary mistakes.','Your test checks the effect of multiple calls.','Your test accounts for every point, including the remainder.'][i]+'</p>'+
  '<button class="primary" id="labNext">'+(ready?'Enter final review':passedAll?'Review progress':'Testing hall')+'</button>'+
  '<button class="secondary" id="labReturn">Back to world</button>')
 $('labNext').onclick=()=>{backToWorld();if(ready)finalTrial();else if(passedAll)courseReport();else testingHall()}
 $('labReturn').onclick=()=>{modal.close();backToWorld()}
}
