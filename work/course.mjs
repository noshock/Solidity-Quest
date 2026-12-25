export const course=[
 {name:'Solidity basics',area:0,pages:[
  {title:'What is Solidity?',before:'Emberfall Village',
   body:'<b>Solidity</b> is a programming language for writing smart contracts. A <b>smart contract</b> is a program that stores data and follows rules on a blockchain, a shared record kept by many computers.',
   ask:'In Emberfall, your code controls the world. Let’s light a lantern using a practice contract that runs in your browser.'},
  {title:'Light the village lantern',before:'Lantern off',after:'Lantern lit!',
   body:'<code>contract Lantern</code> names the program. Inside the braces <code>{ }</code>, a <code>bool</code> stores either <code>true</code> (on) or <code>false</code> (off). The <code>=</code> sets its starting value.',
   example:'contract Lantern {\n    bool public lit = ___;\n}',
   ask:'Which value turns the light on?',answer:1,
   options:[['false','False tells the lantern to stay off. Choose the other value to light it.'],['true','The contract now starts with lit set to true. The word public lets the game read that value. Meet Eldrin to create your warrior.']]}
 ]},
 {name:'State variables',area:0,pages:[
  {title:'Give a companion a name',before:'Unknown companion',after:'Pip the fox',
   body:'A <b>state variable</b> is a named value a contract remembers. Here <code>string</code> holds text, <code>public</code> makes it readable, and <code>pet</code> is the variable name. A semicolon ends the line.',
   example:'string public pet = ___;',ask:'Which value names the fox Pip?',answer:2,
   options:[['Pip','Without quotes, Solidity looks for a variable named Pip. Put the text in quotes.'],['7','7 is a number. A string needs text enclosed in quotes.'],['"Pip"','Quotes tell Solidity to store the letters P, i and p as text. You’ll name your warrior the same way.']]},
  {title:'Choose a starting health',before:'Pip · 0 HP',after:'Pip · 50 HP',
   body:'<code>uint256</code> stores a whole number from zero up to a very large limit. Health is a number, so leave off the quotes.',
   example:'uint256 public health = ___;',ask:'Give Pip 50 health.',answer:0,
   options:[['50','Pip starts with 50 HP. Your own contract will use numbers for health and attack power.'],['"50"','Quotes make this text. A uint256 needs a number without quotes.'],['-50','The u in uint means unsigned. These numbers cannot be negative.']]},
  {title:'Read your first contract',before:'Training sword',after:'Attack power · 8',
   body:'A contract can remember several values. Find the name of the stat you need, then read the value after <code>=</code>. In the editor, the <code>pragma</code> line tells the compiler which Solidity versions can read your program.',
   example:'contract Companion {\n    uint256 public health = 50;\n    uint256 public attackPower = 8;\n}',
   ask:'How much attack power does Pip have?',answer:1,
   options:[['50','50 belongs to health. Look at the line named attackPower.'],['8','Pip is ready to join Eldrin in the village. Now name your warrior and set two stats. Lines starting with // are notes for you. The compiler ignores them.'],['256','256 describes how many bits the number can use. Look to the right of the equals sign.']]}
 ]},
 {name:'Functions and arithmetic',area:1,pages:[
  {title:'Call a function',before:'Potion ready',after:'Dose · 15 HP',
   body:'A <b>function</b> is a named set of instructions. Here, <code>heal</code> takes one input called <code>amount</code>. We call that input a parameter. A call supplies its value inside parentheses.',
   example:'function heal(uint256 amount)\n    public view returns (uint256)',
   ask:'When you call heal(15), what is amount?',answer:1,
   options:[['60','60 is your starting health. The input comes from inside the parentheses of the call.'],['15','The function gets 15 this time. A different potion can pass a different amount.']]},
  {title:'Predict the potion’s effect',before:'Health · 60 HP',after:'Health · 75 HP',
   body:'<code>+</code> adds numbers. <code>returns (uint256)</code> promises a number, and <code>return</code> sends it back. A <code>view</code> function can read stored health without changing it. The game applies the result.',
   example:'uint256 public health = 60;\n// Inside heal(15)\nreturn health + amount;',
   ask:'What does heal(15) return?',answer:2,
   options:[['15','That is the amount to add. Start with 60, then add 15.'],['60','60 is the starting health. The plus sign adds the dose.'],['75','60 + 15 gives 75. Your real potion has a different dose, so use the variable names in your formula.']]}
 ]},
 {name:'Booleans and comparisons',area:2,pages:[
  {title:'Make a yes or no decision',before:'Toll · 5 coins',after:'3 coins · Locked',
   body:'A comparison gives a <code>bool</code>, the same true or false value that controlled the lantern. <code>&gt;=</code> means “greater than or equal to”. A <code>pure</code> function can decide using its inputs alone.',
   example:'// The traveler has 3 coins\nreturn coins >= 5;',ask:'Will the gate open for this traveler?',answer:0,
   options:[['false','Three is less than five, so the comparison returns false. The gate stays locked.'],['true','The gate needs at least five coins. Three falls short.']]},
  {title:'Test the exact minimum',before:'5 coins · Locked',after:'5 coins · Open',
   body:'<code>&gt;</code> means strictly greater. <code>&gt;=</code> includes equality. <code>==</code> accepts only an exact match. Test the rule with the smallest number that should pass.',
   example:'return coins ___ 5;',ask:'Which operator accepts both 5 and 6 coins, but rejects 4?',answer:2,
   options:[['>','With >, five coins would fail because five is not greater than itself.'],['==','Equality accepts five, but a traveler with six would be turned away.'],['>=','Both five and six qualify. Apply that same idea to the number of keys at the castle gate.']]}
 ]},
 {name:'Conditions and safe subtraction',area:3,pages:[
  {title:'Choose a path with if',before:'Power 12 · Armor 4',after:'8 damage',
   body:'An <code>if</code> block runs only when its condition is true. If the condition is false, execution skips the braces and continues below. Here the practice sword has 12 power.',
   example:'if (armor >= 12) {\n    return 0;\n}\nreturn 12 - armor;',ask:'With 4 armor, how much damage gets through?',answer:1,
   options:[['0','Four is below twelve, so the first return is skipped. Subtract the armor.'],['8','The condition is false. The last line returns 12 minus 4, which gives 8 damage.'],['12','The sword starts with 12 power, but the armor absorbs 4.']]},
  {title:'Stop before subtracting',before:'Power 12 · Armor 15',after:'Blocked · 0 damage',
   body:'A <code>return</code> ends the function immediately. Subtracting 15 from 12 would give a negative result. With a <code>uint256</code> in Solidity 0.8, that subtraction would normally make the call fail.',
   example:'if (armor >= 12) {\n    return ___;\n}\nreturn 12 - armor;',ask:'What should the sword return when armor blocks all damage?',answer:0,
   options:[['0','Zero damage. The function stops before the unsafe subtraction. Use the same pattern for the 40-power Ember Blade.'],['-3','A uint256 cannot hold a negative number. Block the hit instead.'],['12 - armor','This still subtracts 15 from 12. Return a safe value before doing any subtraction.']]}
 ]}
]

