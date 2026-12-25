// Both the packer and the game use the same lessons and mentor assignments.
export const isles=[
 {place:'Moonrise Landing',title:'Charge the beacon',file:'Beacon.sol',topic:'Writing to storage',mentor:0,
 intro:'The beacon needs six sparks. Write a statement that stores each new delivery in the same contract.',
 tasks:['Start <code>energy</code> at zero','Add <code>amount</code> to the stored energy','Keep the total between calls to <code>charge</code>'],
 src:['    uint256 public energy;','','    function charge(uint256 amount) public {','        // Store the new total','        ___','    }'],
 hint:'Use += to increase the state variable. Include a semicolon. A local variable inside charge would disappear after each call.',
 sample:'energy += amount;',
 guide:'A state variable lives in the contract between calls. A uint256 starts at zero by default. A function that writes to storage cannot be view or pure.',
 example:'uint256 public light;\nfunction add(uint256 n) public {\n    light += n;\n}',
 tip:'Write a complete statement, including the semicolon. Try Tab to jump to the blank.',
 pages:[
  {title:'Make the beacon remember',before:'Beacon · 0',body:'A <code>return</code> sends a result back. To remember it, assign it to a variable declared inside the contract and outside the function. <code>light += n;</code> means <code>light = light + n;</code>.',
   ask:'Imagine calling add twice on the same contract.',
   line:'Welcome to the Starfall Isles! Our beacon needs sparks. A state variable remembers its value between calls. Plus equals adds the new amount and stores the total.'},
  {title:'Follow two deliveries',before:'Light · 0',after:'Light · 7',body:'The contract starts with zero light. First call <code>add(3)</code>, then call <code>add(4)</code>.',
   ask:'How much light remains in storage?',answer:1,options:[['4','Four is the last delivery. Add it to the three we already stored.'],['7','Seven sparks! Use the same pattern to charge the beacon.']],
   line:'Starting at zero, we call add with three, and then with four. What value is stored after both calls?'}
 ]},
 {place:'Tideglass Crossing',title:'Protect the ferry fuel',file:'Ferry.sol',topic:'Checks with require',mentor:2,
 intro:'The ferry starts with ten fuel. Reject trips that cost too much, then deduct the cost of every valid trip.',
 tasks:['Require that <code>fuel</code> covers <code>cost</code>','Allow a trip costing the exact balance','Subtract <code>cost</code> from stored fuel'],
 src:['    uint256 public fuel = 10;','','    function sail(uint256 cost) public {','        require(___, "Low fuel");','        ___','    }'],
 hint:'A valid trip has fuel >= cost. Use -= to subtract and store the result. Keep the supplied message so the crew can tell why a trip failed.',
 sample:'require(fuel >= cost, "Low fuel");\nfuel -= cost;',
 guide:'require checks a condition. If it is false, the call reverts and its changes roll back. Check before spending the fuel.',
 example:'require(coins >= price, "Too few coins");\ncoins -= price;',
 tip:'Write the condition inside require, then write the subtraction statement below it.',
 pages:[
  {title:'Stop an invalid call',before:'Purse · 8',body:'<code>require</code> takes a condition and an optional message. If the check fails, Solidity reverts the call. Changes made by that call are undone.',
   ask:'Use the balance before you subtract. A purchase that spends the last coin is allowed.',
   line:'Our ferry has limited fuel. First, let’s practice with coins. Require checks a condition. If it is false, the call stops, and any changes it made are undone.'},
  {title:'Try to overspend',before:'Purse · 8',after:'Purse · 8',body:'You have eight coins. The shop calls the code below with <code>price = 9</code>.',
   ask:'How many coins are left after the failed purchase?',answer:0,options:[['8','Exactly. The call reverts. Your eight coins are still there.'],['0','The shop cannot take a partial payment. The whole call reverts.']],
   line:'You have eight coins. A merchant asks for nine. How many coins remain after the call fails?'}
 ]},
 {place:'Prism Gardens',title:'Sort the crystal harvest',file:'Vault.sol',topic:'Mappings',mentor:1,
 intro:'Each garden keeps its own crystal count. Declare a public mapping named <code>gems</code> and update only the garden that received a delivery.',
 tasks:['Map each <code>uint256</code> ID to a <code>uint256</code> count','Make <code>gems</code> public','Add <code>amount</code> to <code>gems[id]</code>'],
 src:['    // Declare the gems mapping','    ___','','    function store(uint256 id, uint256 amount)','        public','    {','        ___','    }'],
 hint:'Use mapping(keyType => valueType) public name; then index it with square brackets. The public getter lets us read the balance for any ID.',
 sample:'mapping(uint256 => uint256) public gems;\n// Inside store\ngems[id] += amount;',
 guide:'A mapping stores values by key. Each key has a separate value. Reading a new key in a uint256 mapping returns zero.',
 example:'mapping(uint256 => uint256) public seeds;\n// Inside a function\nseeds[2] += 5;\nseeds[7] += 3;',
 tip:'First declare the mapping. Then use the id parameter inside square brackets.',
 pages:[
  {title:'Give each garden a balance',before:'Gardens · 2 & 7',body:'A <code>mapping</code> links a key to a value. Here both are whole numbers. <code>seeds[2]</code> holds the seed count for garden 2. Each garden starts at zero.',
   ask:'Compare the two keys in the example. Each has its own balance.',
   line:'Our gardens share a vault. A mapping lets us look up a separate count for each garden. Put the garden number inside square brackets to read or update its balance.'},
  {title:'Read a single key',before:'Garden 2',after:'Garden 2 · 5',body:'Garden 2 gets five seeds. Garden 7 gets three. Both updates are in the same contract.',
   ask:'What does seeds[2] contain?',answer:1,options:[['8','Eight is the total across two gardens. Read only the entry for garden two.'],['5','Yes! The second delivery went to garden seven. Now store crystals by garden number.']],
   line:'We give five seeds to garden two, and three seeds to garden seven. How many seeds belong to garden two?'}
 ]},
 {place:'Comet Stair',title:'Chart a path through the stars',file:'Chart.sol',topic:'Dynamic arrays',mentor:0,
 intro:'The navigator needs a list of star IDs in the order visited. Write the body of <code>record</code> and the return statement in <code>count</code>.',
 tasks:['Append <code>star</code> to <code>route</code>','Keep earlier entries, including repeats','Return the length from <code>count()</code>'],
 src:['    uint256[] public route;','','    function record(uint256 star) public {','        ___','    }','','    function count() public view returns (uint256) {','        ___','    }'],
 hint:'Call .push(star) on the route array. Its .length property is a number, so it needs no parentheses. Include return and both semicolons.',
 sample:'// Inside record\nroute.push(star);\n// Inside count\nreturn route.length;',
 guide:'A dynamic array grows as you push values. Its first index is zero. Its last valid index is one less than its length when the array is nonempty.',
 example:'uint256[] public trail;\n// Inside a function\ntrail.push(9);\ntrail.push(4);\n// trail[0] is 9, trail.length is 2',
 tip:'Write two statements. One changes the array and one returns its length.',
 pages:[
  {title:'Keep the stars in order',before:'Trail · empty',body:'<code>uint256[]</code> is a list of whole numbers. <code>push</code> adds a value to the end. <code>length</code> tells you how many values the list holds.',
   ask:'The first item lives at index 0. The second lives at index 1.',
   line:'We need to remember the order of the stars. An array is an ordered list. Push adds an item at the end, and length tells us how many items we have.'},
  {title:'Find the second star',before:'Trail · 9, 4',after:'Index 1 · 4',body:'The trail contains <code>[9, 4]</code>. The list has length 2, so its valid indices are 0 and 1.',
   ask:'Which expression reads star 4?',answer:0,options:[['trail[1]','Right. Index one gives the second star. Now build your own route.'],['trail[2]','Index two would be the third star. There are only two entries.']],
   line:'Nine comes first, and four comes second. Counting from zero, how do we look up the second star?'}
 ]},
 {place:'Aurora Observatory',title:'Awaken the aurora',file:'Aurora.sol',topic:'Loops and totals',mentor:1,
 intro:'Write the entire body of <code>total</code>. Add every light reading, even if the list has repeats, and return zero for an empty array.',
 tasks:['Declare a local <code>uint256</code> sum','Loop while <code>i &lt; lights.length</code> and add <code>lights[i]</code>','Return the sum after the loop'],
 src:['    function total(uint256[] memory lights)','        public pure returns (uint256)','    {','        // Write your function body here','        ___','    }'],
 hint:'Start with uint256 sum = 0; and use the for loop from the lesson. Change the array name to lights. Place return after the closing brace of the loop.',
 sample:'uint256 sum = 0;\nfor (uint256 i = 0; i < lights.length; i++) {\n    sum += lights[i];\n}\nreturn sum;',
 guide:'The loop initializes i once, checks the condition before each iteration, then increments i after the body. memory holds a temporary array for this call.',
 example:'uint256 sum = 0;\nfor (uint256 i = 0; i < stars.length; i++) {\n    sum += stars[i];\n}\nreturn sum;',
 tip:'Write the whole body. Open Hint for the pattern. Press Enter for a new indented line.',
 pages:[
  {title:'Visit every reading once',before:'Stars · 3, 2, 4',body:'Start <code>i</code> at zero. Before each pass, test <code>i &lt; stars.length</code>. After each pass, <code>i++</code> advances one index. The local sum starts over with each call.',
   ask:'For [3, 2, 4], the running sum goes from 0 to 3, then 5, then 9. An empty list skips the loop.',
   line:'One last task. Add the light from every star. Start the index at zero. While the index is below the length, add the current reading to the sum. Then move to the next index.'},
  {title:'Know when to stop',before:'Stars · 3, 2, 4',after:'Sum · 9',body:'Three readings have indices 0, 1 and 2. At <code>i = 3</code> the loop should stop. A <code>return</code> inside the loop would end the function too soon.',
   ask:'Which test keeps every index in bounds?',answer:1,options:[['i <= stars.length','Equality allows index three. That would read past the end of this list.'],['i < stars.length','Exactly. Stop before the length, then return the total. Let’s light up the sky!']],
   line:'For three readings, the last index is two. Which condition stops the loop before we reach index three?'}
 ]}
]
for(const [i,q] of isles.entries()){
 q.area=i+4
 q.name=q.topic
 q.alt='The crystal path through '+q.place
 for(const p of q.pages)p.example=q.example
}
