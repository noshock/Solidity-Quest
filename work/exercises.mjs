// Each marked region becomes one editor blank. The optional second expression
// is a compiling counterexample for the regression suite.
function exercise(name,title,intro,steps,hint,body,tests,options={}){
 const source=(options.prefix??'')+'contract '+name+(options.base??'')+' {\n    '+body.replaceAll('\n','\n    ')+'\n}'
 const fill=(wrong=false)=>source.replace(/~([^~]+)~/g,(_,s)=>s.split('::')[wrong?1:0]??s.split('::')[0])
 return {file:name+'.sol',title,intro,tasks:steps.split('|'),hint,
  tip:'Replace the blanks with Solidity. Press Tab to move to the next blank.',
  template:source.replace(/~[^~]+~/g,'___'),sample:fill(),counterexample:fill(true),
  tests:tests.replaceAll('$',name),...options}
}
const e=exercise
const make='$ q = new $(); '
const reject=(call,msg)=>'require(!visitor.sendTo(address(q), abi.encodeCall(q.'+call+')), "'+msg+'"); '
export const exercises=[
[
e('Supplies','Pack the supply chest','Give the party a starting inventory. Numbers and flags have different types.',
'Store 12 arrows as a uint256|Set packed to true','Use a whole number for arrows and a boolean literal for packed.',
`uint256 public arrows = ~12::1~;
bool public packed = ~true~;`,make+'require(q.arrows()==12 && q.packed(), "Pack exactly 12 arrows and set packed to true.");'),
e('Companion','Recruit a companion','Declare two public state variables for your new companion.',
'Name the string species and set it to "Fox"|Name the uint8 speed and set it to 7','Put the type before public, followed by the name and initial value.',
`~string public species = "Fox"::string public species = "Cat"~;
~uint8 public speed = 7~;`,make+'uint8 speed=q.speed(); require(keccak256(bytes(q.species()))==keccak256("Fox") && speed==7, "Expected Fox with speed 7.");')
],[
e('Market','Price the potions','Each potion costs 6 coins. Compute the price for any number of potions.',
'Use the quantity parameter|Return the full price','Multiply the number of potions by the price per potion.',
`function cost(uint256 quantity) public pure returns (uint256) {
    return ~quantity * 6::quantity + 6~;
}`,make+'require(q.cost(0)==0 && q.cost(1)==6 && q.cost(8)==48, "Try zero potions, one potion and eight potions.");'),
e('Share','Split the treasure','Return the whole coins each player receives. Leave any remainder in the chest. The party size is positive.',
'Declare two uint256 inputs, coins and players|Divide coins by players','Separate named inputs with a comma. Integer division rounds down for positive amounts.',
`function split(~uint256 coins, uint256 players~) public pure returns (uint256) {
    return ~coins / players::coins + players~;
}`,make+'require(q.split(13,4)==3 && q.split(1,3)==0 && q.split(44,2)==22, "13 coins divided among 4 players gives 3 each.");')
],[
e('Pass','Check both seals','A traveler needs at least 5 stars and a valid pass.',
'Compare stars with 5|Also require a valid pass','Combine two boolean expressions with &&.',
`function enter(uint256 stars, bool valid) public pure returns (bool) {
    return ~stars >= 5 && valid::stars > 5 && valid~;
}`,make+'require(q.enter(5,true) && q.enter(8,true) && !q.enter(5,false) && !q.enter(4,true), "Check the boundary at 5 and reject missing passes.");'),
e('Rescue','Signal a rescue','Sound the alarm if health falls below 20 or the scout is trapped.',
'Keep 20 HP safe|Accept either danger signal','Use a strict comparison with < and the logical OR operator ||.',
`function alert(uint256 hp, bool trapped) public pure returns (bool) {
    return ~hp < 20 || trapped::hp <= 20 || trapped~;
}`,make+'require(q.alert(19,false) && q.alert(80,true) && !q.alert(20,false) && q.alert(0,true), "At 20 HP the alarm depends on trapped.");')
],[
e('Shield','Drain the shield','Damage drains shield points. Return zero when the shield breaks.',
'Handle damage at or above the shield|Return the remaining points','Compare before subtracting unsigned values.',
`function left(uint256 shield, uint256 damage) public pure returns (uint256) {
    if (~damage >= shield~) return 0;
    return ~shield - damage::shield~;
}`,make+'require(q.left(9,12)==0 && q.left(8,8)==0 && q.left(19,4)==15, "Check a broken shield and a partial hit.");'),
e('Toll','Pay only if affordable','An underfunded traveler keeps all coins. Otherwise subtract the toll, even for an exact payment.',
'Return coins if the toll is too high|Deduct an affordable toll','Use an early return for a balance strictly below the price.',
`function balance(uint256 coins, uint256 toll) public pure returns (uint256) {
    ~if (coins < toll) return coins;::if (coins <= toll) return coins;~
    return ~coins - toll~;
}`,make+'require(q.balance(3,4)==3 && q.balance(4,4)==0 && q.balance(10,3)==7, "Try less than, exactly and more than the toll.");')
],[
e('Lantern','Toggle the lantern','A switch should alternate the stored light between on and off.',
'Start from the default false|Invert lit on every call','Assign the negation of the stored flag back to the same flag.',
`bool public lit;
function toggle() external {
    ~lit = !lit;::lit = true;~
}`,make+'require(!q.lit(),"Start off."); q.toggle(); require(q.lit(),"First toggle should light it."); q.toggle(); require(!q.lit(),"Second toggle should turn it off.");'),
e('Score','Reset the scoreboard','Keep a running score across rounds and clear it for the next contest.',
'Accumulate points in score|Reset the stored score to zero','Use += for earning and = for resetting.',
`uint256 public score;
function earn(uint256 n) external {
    ~score += n;::score = n;~
}
function reset() external {
    ~score = 0;~
}`,make+'q.earn(5); q.earn(8); require(q.score()==13,"Keep earlier points."); q.reset(); require(q.score()==0,"Reset score to zero.");')
],[
e('Ticket','Limit ticket orders','Reject orders outside the range of 1 to 4 tickets per call.',
'Require a positive quantity|Allow at most 4 tickets','Put both boundaries inside require using &&.',
`uint256 public sold;
function buy(uint256 n) external {
    require(~n > 0 && n <= 4::n <= 4~);
    sold += n;
}`,make+reject('buy,(0)','Reject zero tickets.')+reject('buy,(5)','Reject five tickets.')+'q.buy(1); q.buy(4); require(q.sold()==5,"Accept both boundaries.");'),
e('Locker','Seal the locker','A locker can be sealed only once. Repeated attempts must revert.',
'Check the current flag with require|Store the sealed state','Require the opposite of locked before setting it to true.',
`bool public locked;
function seal() external {
    ~require(!locked);::require(true);~
    ~locked = true;~
}`,make+'q.seal(); require(q.locked(),"Seal the locker."); '+reject('seal,()','The second seal must revert.'))
],[
e('Tokens','Credit a teammate','Keep an independent token total for every address.',
'Map addresses to uint256 totals|Accumulate tokens for who','Use the recipient as the mapping key.',
`mapping(~address => uint256~) public tokens;
function credit(address who, uint256 n) external {
    ~tokens[who] += n;::tokens[who] = n;~
}`,make+'q.credit(a,2);q.credit(b,7);q.credit(a,3);require(q.tokens(a)==5 && q.tokens(b)==7,"Keep separate running totals.");'),
e('Roster','Manage the roster','Store membership as a flag. Remove one member without affecting anyone else.',
'Declare a public address-to-bool mapping called member|Add a member|Remove a member','An unset bool is false. Use delete to restore the default.',
`~mapping(address => bool) public member;~
function join(address who) external {
    ~member[who] = true;~
}
function leave(address who) external {
    ~delete member[who];::member[who] = true;~
}`,make+'q.join(a);q.join(b);require(q.member(a),"Set membership.");q.leave(a);require(!q.member(a) && q.member(b),"Remove only the chosen member.");')
],[
e('Trail','Read the last waypoint','Append waypoint IDs and return the newest one on a nonempty trail.',
'Append to the dynamic array|Read the final index','Array indexes start at zero. Subtract one from length.',
`uint256[] public path;
function add(uint256 id) external {
    ~path.push(id);~
}
function latest() external view returns (uint256) {
    return path[~path.length - 1::0~];
}`,make+'q.add(5);q.add(19);require(q.path(0)==5 && q.latest()==19,"Read the latest of two waypoints.");'),
e('Stack','Undo a rune','Remove the last rune and report the new length. An empty stack stays empty.',
'Guard against popping an empty array|Remove one item|Return the new size','Check length before using .pop().',
`uint256[] public runes;
function add(uint256 id) external { runes.push(id); }
function undo() external returns (uint256) {
    if (~runes.length > 0::runes.length > 1~) ~runes.pop();~
    return ~runes.length~;
}`,make+'q.add(7);q.add(8);require(q.undo()==1 && q.runes(0)==7 && q.undo()==0 && q.undo()==0,"Undo down to zero and handle an empty stack.");')
],[
e('Census','Count tall trees','Count how many tree heights reach at least 5. Return zero for an empty grove.',
'Visit every element|Increment count for heights of 5 or more','Loop from index zero up to but excluding length. The named return starts at zero.',
`function tall(uint256[] calldata heights) external pure returns (uint256 count) {
    for (uint256 i; ~i < heights.length~; i++) {
        if (~heights[i] >= 5::heights[i] > 5~) count++;
    }
}` ,make+'uint[] memory v=new uint[](0);require(q.tall(v)==0,"Empty grove."); v=new uint[](4);v[0]=5;v[1]=2;v[3]=8;require(q.tall(v)==2,"Count both 5 and 8.");'),
e('Peak','Find the highest peak','Scan all elevations for the greatest value. Empty input should return zero.',
'Write the for loop header|Replace best only when a higher value appears','Compare each item with the running maximum.',
`function highest(uint256[] calldata h) external pure returns (uint256 best) {
    for (~uint256 i; i < h.length; i++~) {
        ~if (h[i] > best) best = h[i];::best = h[i];~
    }
}`,make+'uint[] memory v=new uint[](3);v[0]=3;v[1]=20;v[2]=9;require(q.highest(v)==20,"The highest value may be in the middle.");v[2]=23;require(q.highest(v)==23 && q.highest(new uint[](0))==0,"Check the last item and empty input.");')
],
[
e('Messenger','Remember the messenger','Every delivery replaces the stored address with the latest caller.',
'Declare a public address named last|Record the sender on each delivery','Read msg.sender inside deliver so the value changes with the caller.',
`~address public last;~
function deliver() external {
    ~last = msg.sender;::last = tx.origin;~
}`,make+'q.deliver();require(q.last()==address(this),"Remember the direct caller.");visitor.sendTo(address(q),abi.encodeCall(q.deliver,()));require(q.last()==address(visitor),"Update last when another caller delivers.");'),
e('Guestbook','Sign your own entry','Callers may sign and erase only their own guestbook entries.',
'Set the caller’s flag|Clear only the caller’s flag','Index the mapping with msg.sender on both calls.',
`mapping(address => bool) public signed;
function sign() external {
    ~signed[msg.sender] = true;~
}
function erase() external {
    ~delete signed[msg.sender];::delete signed[tx.origin];~
}`,make+'q.sign();visitor.sendTo(address(q),abi.encodeCall(q.sign,()));q.erase();require(!q.signed(address(this)) && q.signed(address(visitor)),"Only the caller should be erased.");')
],[
e('EntryFee','Set the entry fee','Each guild sets a permanent fee at deployment. Accept values from 1 through 50, inclusive.',
'Declare fee as a public immutable uint256|Reject fees outside 1 to 50|Store the constructor argument','An immutable gets its value during deployment. Use require with both bounds before assigning amount.',
`~uint256 public immutable fee;~
constructor(uint256 amount) {
    require(~amount >= 1 && amount <= 50::amount >= 1~);
    ~fee = amount;~
}`,'require(new $ (1).fee()==1 && new $(50).fee()==50 && new $(17).fee()==17,"Store the chosen fee per guild, including 1 and 50.");try new $(0) {revert("Reject a zero fee.");} catch {} try new $(51){revert("Reject fees above 50.");} catch {}',{immutable:['fee']}),
e('Arena','Build the guild arena','Set two permanent values on deployment. The builder is the deployer and capacity is rows times seats per row.',
'Write a constructor with two uint256 inputs|Save the deploying address as builder|Compute capacity from both inputs','Declare constructor(uint256 rows, uint256 seats). In a constructor msg.sender is the deployer.',
`address public immutable builder;
uint256 public immutable capacity;

~constructor(uint256 rows, uint256 seats)~ {
    ~builder = msg.sender;~
    ~capacity = rows * seats;::capacity = rows + seats;~
}`,'$ q=new $(3,7);require(q.builder()==address(this),"Use the immediate deployer.");require(q.capacity()==21 && new $(2,9).capacity()==18,"Multiply rows by seats per row.");',{immutable:['builder','capacity']})
],[
e('Hall','Hide the helper','Expose a public quote for visitors. Keep the fee calculation internal to this contract and its descendants.',
'Make doubleFee internal|Make quote public|Call doubleFee from quote','Internal functions are available to derived contracts. Call the helper by name.',
`function doubleFee(uint256 n) ~internal::public~ pure returns (uint256) {
    return n * 2;
}
function quote(uint256 n) ~public~ pure returns (uint256) {
    return ~doubleFee(n)~;
}`,make+'require(q.quote(9)==18 && q.quote(4)==8,"The quote should double the fee.");',{visibility:{doubleFee:'internal',quote:'public'},uses:'doubleFee'}),
e('Archive','Pause the archive','Use one modifier to block both writing and clearing while the archive is paused.',
'Require that paused is false and include _;|Apply whenOpen to write|Apply whenOpen to clear','The placeholder _; runs the protected function body after the check.',
`bool public paused;
uint256 public entry;
function pause() external { paused = true; }
modifier whenOpen() {
    ~require(!paused); _;::require(true); _;~
}
function write(uint256 n) external ~whenOpen~ { entry = n; }
function clear() external ~whenOpen~ { entry = 0; }`,make+'q.write(3);require(q.entry()==3,"Allow writes before pausing.");q.clear();require(q.entry()==0,"Allow clear before pausing.");q.pause();'+reject('write,(4)','Block writes during a pause.')+reject('clear,()','Block clear during a pause.'),{modifier:['write','clear']})
],[
e('Stable','Register a mount','Save a horse’s speed and stamina together under its ID.',
'Declare speed and stamina as uint256 fields|Construct a Mount in field order','Separate struct fields with semicolons. Use Mount(s, t) to make a record.',
`struct Mount { ~uint256 speed; uint256 stamina;~ }
mapping(uint256 => Mount) public mounts;
function add(uint256 id, uint256 s, uint256 t) external {
    mounts[id] = ~Mount(s, t)::Mount(t, s)~;
}`,make+'q.add(1,5,9);q.add(2,8,4);(uint s,uint t)=q.mounts(1);require(s==5 && t==9,"Store speed before stamina and preserve other mounts.");'),
e('Forge','Repair a blade','Update durability through a storage reference while preserving the blade’s rank.',
'Bind item to blades[id] in storage|Increase durability by amount','A storage reference points to the original struct. Memory would create a copy.',
`struct Blade { uint256 rank; uint256 durability; }
mapping(uint256 => Blade) public blades;
function create(uint256 id) external { blades[id] = Blade(3, 10); }
function repair(uint256 id, uint256 amount) external {
    Blade ~storage::memory~ item = blades[id];
    ~item.durability += amount;~
}`,make+'q.create(2);q.repair(2,5);q.repair(2,1);(uint r,uint d)=q.blades(2);require(r==3 && d==16,"Persist both repairs and keep rank 3.");')
],[
e('Parcel','Track a parcel','Declare three delivery phases and advance the parcel one step at a time.',
'Define Packed, Sent, Arrived in that order|Mark the parcel Sent|Mark it Arrived','The first enum value is the default. Use Phase.Name for assignments.',
`enum Phase { ~Packed, Sent, Arrived~ }
Phase public phase;
function ship() external { phase = ~Phase.Sent::Phase.Arrived~; }
function deliver() external { phase = ~Phase.Arrived~; }`,make+'require(uint(q.phase())==0,"Begin packed.");q.ship();require(uint(q.phase())==1,"Ship before delivery.");q.deliver();require(uint(q.phase())==2,"Finish arrived.");'),
e('Duel','Guard the duel phases','Start once from Waiting. Finish once from Active. Reject every invalid transition.',
'Require Waiting to start|Require Active to finish','Compare state to the appropriate enum member inside each require.',
`enum Stage { Waiting, Active, Done }
Stage public state;
function start() external {
    ~require(state == Stage.Waiting);::require(state != Stage.Active);~
    state = Stage.Active;
}
function finish() external {
    ~require(state == Stage.Active);~
    state = Stage.Done;
}`,make+reject('finish,()','Cannot finish before starting.')+'q.start();'+reject('start,()','Cannot start twice.')+'q.finish();require(uint(q.state())==2,"Finish at Done.");'+reject('start,()','Done is final.')+reject('finish,()','Cannot finish twice.'))
],[
e('BeaconLog','Log a beacon signal','Emit a Signal with the caller as its searchable field and the signal strength as data.',
'Index the sender address|Emit Signal with msg.sender and strength','Put indexed between the type and parameter name. Emit inside ping.',
`event Signal(address ~indexed~ sender, uint256 strength);
function ping(uint256 strength) external {
    ~emit Signal(msg.sender, strength);::emit Signal(msg.sender, 0);~
}`,make+'q.ping(7);q.ping(19);',{event:'Signal(address,uint256)',values:[7,19]}),
e('GiftLog','Record a gift','Let explorers filter gifts by both sender and recipient. Keep the quantity in the data.',
'Declare Gift with two indexed addresses then a uint256|Emit caller, to and amount in order','Use event Gift(address indexed from, address indexed to, uint256 amount).',
`~event Gift(address indexed from, address indexed to, uint256 amount);~
function give(address to, uint256 amount) external {
    ~emit Gift(msg.sender, to, amount);::emit Gift(to, msg.sender, amount);~
}`,make+'q.give(a,4);q.give(b,10);',{event:'Gift(address,address,uint256)',values:[4,10]})
],[
e('Packet','Measure a packet','Read arbitrary bytes directly from calldata and report their length in bytes.',
'Declare a bytes calldata input named data|Return its length','Use the .length property on the input.',
`function size(~bytes calldata data~) external pure returns (uint256) {
    return ~data.length::data.length + 1~;
}`,make+'require(q.size(hex"")==0 && q.size(hex"ff0007")==3,"Count raw bytes, including zeros.");',{calldata:'size'}),
e('Suffix','Read the final byte','Return the last byte of a message. For an empty message return bytes1(0).',
'Handle empty input before subtracting|Read the last byte by index','Use data.length - 1 only after the empty case.',
`function last(bytes calldata data) external pure returns (bytes1) {
    ~if (data.length == 0) return bytes1(0);~
    return data[~data.length - 1::0~];
}`,make+'require(q.last(hex"")==0 && q.last(hex"01ff")==0xff && q.last(hex"09")==0x09,"Check empty, single and multi-byte messages.");',{calldata:'last'})
],[
e('ZeroGuard','Reject empty deposits','For zero units revert with Empty(). Otherwise store the deposit.',
'Declare the Empty custom error|Revert only for zero','Use error Empty(); at contract scope and revert Empty(); inside the function.',
`~error Empty();~
uint256 public units;
function add(uint256 n) external {
    ~if (n == 0) revert Empty();::if (n == 99) revert Empty();~
    units += n;
}`,make+'q.add(4);(bool ok,bytes memory data)=address(q).call(abi.encodeCall(q.add,(0)));require(!ok && keccak256(data)==keccak256(abi.encodeWithSignature("Empty()")) && q.units()==4,"Revert with Empty() on zero only.");'),
e('Shortage','Report a shortage','If a purchase exceeds the stock, include both the requested amount and current stock in the error.',
'Declare Short(uint256 requested, uint256 available)|Revert with both values before subtracting','Check n > stock, then revert Short(n, stock). Exact purchases are valid.',
`~error Short(uint256 requested, uint256 available);~
uint256 public stock = 12;
function buy(uint256 n) external {
    ~if (n > stock) revert Short(n, stock);::if (n > stock) revert Short(stock, n);~
    stock -= n;
}`,make+'q.buy(5);(bool ok,bytes memory data)=address(q).call(abi.encodeCall(q.buy,(10)));require(!ok && keccak256(data)==keccak256(abi.encodeWithSignature("Short(uint256,uint256)",10,7)),"Report requested 10, available 7.");q.buy(7);require(q.stock()==0,"Allow buying exactly the stock.");')
],
[
e('Knight','Upgrade inherited armor','Inherit from Guard and override armor to return twice the base protection.',
'Inherit Guard with is|Mark armor as override|Double the parent result','Use super.armor() to call the parent implementation.',
`function armor() public pure ~override~ returns (uint256) {
    return ~super.armor() * 2::super.armor() + 2~;
}`,make+'Guard g=q; require(g.armor()==16,"Double the inherited protection.");',{prefix:'contract Guard {\n    function armor() public pure virtual returns (uint256) { return 8; }\n}\n\n',base:' ~is Guard~',uses:'armor'}),
e('Royal','Extend the reward','Make the base reward overridable. Add 3 to its result in the derived contract.',
'Mark the base method virtual|Override reward in Royal|Add 3 to the result of super.reward(n)','virtual allows a derived implementation. override marks the replacement.',
`function reward(uint256 n) public pure ~override~ returns (uint256) {
    return ~super.reward(n) + 3::super.reward(n) + 1~;
}`,make+'Prize p=q;require(p.reward(0)==3 && p.reward(6)==15,"Add 3 after the base doubles n.");',{prefix:'contract Prize {\n    function reward(uint256 n) public pure ~virtual~ returns (uint256) { return n * 2; }\n}\n\n',base:' is Prize',uses:'reward'})
],[
e('Merchant','Calculate a commission','Implement a library fee of 5 percent, rounded down. Use it to quote small trades.',
'Multiply before dividing|Call Fees.cut with the sale amount','Integer division discards the remainder. Compute n * 5 before dividing by 100.',
`function fee(uint256 sale) external pure returns (uint256) {
    return ~Fees.cut(sale)~;
}`,make+'require(q.fee(19)==0 && q.fee(20)==1 && q.fee(159)==7,"Check rounding for sales below 100.");',{prefix:'library Fees {\n    function cut(uint256 n) internal pure returns (uint256) {\n        return ~n * 5 / 100::n / 100 * 5~;\n    }\n}\n\n',uses:'cut'}),
e('Ranges','Cap a reward','Use the Bounds library as a method on a uint256. Return the smaller of points and limit.',
'Return the smaller value in cap|Attach Bounds to uint256|Call points.cap(limit)','Use using Bounds for uint256; to pass points as the first argument.',
`~using Bounds for uint256;~
function reward(uint256 points, uint256 limit) external pure returns (uint256) {
    return ~points.cap(limit)~;
}`,make+'require(q.reward(5,8)==5 && q.reward(12,8)==8 && q.reward(0,0)==0,"Cap only values above the limit.");',{prefix:'library Bounds {\n    function cap(uint256 n, uint256 limit) internal pure returns (uint256) {\n        ~if (n > limit) return limit;::if (n < limit) return limit;~\n        return n;\n    }\n}\n\n',uses:'cap'})
],[
e('PriceTag','Read a shop price','Query the store at the supplied address and multiply its price by the quantity.',
'Declare price() as external view returning uint256|Read the price through IShop|Multiply by quantity','Cast shop with IShop(shop) and call .price().',
`function total(address shop, uint256 quantity) external view returns (uint256) {
    uint256 unit = ~IShop(shop).price()~;
    return ~unit * quantity::unit + quantity~;
}`,make+'require(q.total(address(new Shop(7)),3)==21 && q.total(address(new Shop(2)),4)==8,"Use the price of each supplied shop.");',{prefix:'interface IShop {\n    ~function price() external view returns (uint256);~\n}\n\n',uses:'price'}),
e('Relay','Send an external update','Call a counter at the supplied address and return its updated count.',
'Call add(n) through ICounter|Read count() after the update','Wrap target in ICounter(target) or bind that instance to a local variable.',
`function forward(address target, uint256 n) external returns (uint256) {
    ICounter counter = ICounter(target);
    ~counter.add(n);::counter.add(1);~
    return ~counter.count()~;
}`,make+'Counter c=new Counter();require(q.forward(address(c),3)==3 && q.forward(address(c),7)==10 && c.count()==10,"Update the same external counter on every call.");',{prefix:'interface ICounter {\n    function add(uint256 n) external;\n    function count() external view returns (uint256);\n}\n\n',uses:'add'})
],[
e('Envelope','Encode a delivery','Create standard ABI data for the recipient and number of packages, in that order.',
'Use abi.encode|Keep recipient before packages','Standard encoding pads both values to 32 bytes.',
`function pack(address recipient, uint256 packages) external pure returns (bytes memory) {
    return ~abi.encode(recipient, packages)::abi.encodePacked(recipient, packages)~;
}`,make+'require(keccak256(q.pack(a,3))==keccak256(abi.encode(a,uint(3))) && keccak256(q.pack(b,8))==keccak256(abi.encode(b,uint(8))),"Use full ABI words for address then quantity.");'),
e('Orders','Decode a supply order','Decode a uint256 and a bool. Double the quantity only for urgent orders.',
'Decode data with the correct tuple types|Branch on urgent','Use abi.decode(data, (uint256, bool)) and return the adjusted quantity.',
`function units(bytes calldata data) external pure returns (uint256) {
    (uint256 n, bool urgent) = ~abi.decode(data, (uint256, bool))~;
    ~if (urgent) return n * 2;::if (!urgent) return n * 2;~
    return n;
}`,make+'require(q.units(abi.encode(7,true))==14 && q.units(abi.encode(3,false))==3,"Only urgent orders should double.");')
],[
e('Booth','Charge the exact fare','A ride costs exactly 7 wei. Reject every other payment.',
'Make ride payable|Check msg.value|Increment rides','Use require with equality. Values in msg.value are in wei.',
`uint256 public rides;
function ride() external ~payable~ {
    ~require(msg.value == 7);::require(msg.value >= 7);~
    ~rides++;~
}`,make+'q.ride{value:7}();(bool x,)=address(q).call{value:6}(abi.encodeCall(q.ride,()));(bool y,)=address(q).call{value:8}(abi.encodeCall(q.ride,()));require(!x && !y && q.rides()==1,"Reject overpayment and underpayment.");'),
e('Pledges','Track each donor','Keep the total wei contributed by each donor over multiple pledges.',
'Declare a public address-to-uint256 mapping called given|Accept ETH|Accumulate the payment for the sender','Add msg.value to given[msg.sender] on each payable call.',
`~mapping(address => uint256) public given;~
function pledge() external ~payable~ {
    ~given[msg.sender] += msg.value;::given[msg.sender] = msg.value;~
}`,make+'q.pledge{value:2}();q.pledge{value:5}();visitor.sendTo{value:9}(address(q),abi.encodeCall(q.pledge,()));require(q.given(address(this))==7 && q.given(address(visitor))==9,"Sum each account independently.");')
],[
e('TipJar','Accept plain tips','Accept payments with empty calldata. Leave unknown function calls unsupported.',
'Write the payable receive header|Add the incoming wei to tips','Use receive() external payable without arguments.',
`uint256 public tips;
~receive() external payable~ {
    ~tips += msg.value;::tips = msg.value;~
}`,make+'(bool x,)=address(q).call{value:2}("");(bool y,)=address(q).call{value:7}("");(bool z,)=address(q).call(hex"ff");require(x && y && !z && q.tips()==9,"Accept plain tips only and add both values.");'),
e('Dispatch','Separate unknown calls','Count plain transfers separately from unknown calls. The fallback must reject payments.',
'Count empty calls in receive|Write a nonpayable fallback|Count unknown calls','Use fallback() external without payable to reject value with unknown data.',
`uint256 public plain;
uint256 public unknown;
receive() external payable { ~plain++;~ }
~fallback() external::fallback() external payable~ { ~unknown++;~ }`,make+'(bool x,)=address(q).call{value:2}("");(bool y,)=address(q).call(hex"f123");(bool z,)=address(q).call{value:3}(hex"f123");require(x && y && !z && q.plain()==1 && q.unknown()==1,"Route empty data to receive and reject paid fallback calls.");')
],[
e('Window','Check the registration window','Registration opens at start and closes exactly at end. Read the current block time.',
'Include the opening instant|Exclude the closing instant','Use block.timestamp twice with >= and <.',
`function open(uint256 start, uint256 end) external view returns (bool) {
    return ~block.timestamp >= start && block.timestamp < end::block.timestamp >= start && block.timestamp <= end~;
}`,make+'uint t=block.timestamp;require(q.open(t,t+1) && !q.open(t,t) && !q.open(t+1,t+3),"Include start and exclude end.");'),
e('Countdown','Count seconds remaining','Return the remaining seconds until a deadline. Return zero once it is reached.',
'Check the deadline first|Subtract the current timestamp','Avoid subtracting a larger timestamp from a smaller one.',
`function left(uint256 deadline) external view returns (uint256) {
    ~if (deadline <= block.timestamp) return 0;~
    return ~deadline - block.timestamp::deadline - block.timestamp + 1~;
}`,make+'uint t=block.timestamp;require(q.left(t+45)==45 && q.left(t)==0 && q.left(t-1)==0,"Test future, current and expired deadlines.");')
],[
e('Purse','Withdraw part of a balance','Allow a caller to withdraw a positive amount up to their credit. Update storage before sending wei.',
'Require a valid amount|Deduct before calling the sender|Require a successful payment','Use credit[msg.sender] -= n; before the external call. Revert if ok is false.',
`mapping(address => uint256) public credit;
function deposit() external payable { credit[msg.sender] += msg.value; }
function take(uint256 n) external {
    ~require(n > 0 && n <= credit[msg.sender]);::require(n <= credit[msg.sender]);~
    ~credit[msg.sender] -= n;~
    (bool ok,) = payable(msg.sender).call{value:n}("");
    ~require(ok);~
}`,make+'q.deposit{value:9}();'+reject('take,(0)','Reject zero amounts.')+reject('take,(1)','Use only the caller credit.')+'watch(q);q.take(4);require(observed==5 && q.credit(address(this))==5 && address(q).balance==5,"Deduct before paying out 4 of 9 wei.");q.take(5);failedPayment(q,abi.encodeCall(q.take,(3)));'),
e('Refunds','Return a canceled entry','Refund the caller’s entire entry once. A failed transfer must restore their entry.',
'Read and validate the caller’s credit|Clear it before the call|Revert if the call failed','Cache the amount before delete. A revert undoes the deletion.',
`mapping(address => uint256) public credit;
function deposit() external payable { credit[msg.sender] += msg.value; }
function cancel() external {
    ~uint256 n = credit[msg.sender]; require(n > 0);~
    ~delete credit[msg.sender];~
    (bool ok,) = payable(msg.sender).call{value:n}("");
    ~require(ok);::if (!ok) return;~
}`,make+'q.deposit{value:11}();watch(q);q.cancel();require(observed==0 && address(q).balance==0,"Clear credit before refunding.");(bool ok,)=address(q).call(abi.encodeCall(q.cancel,()));require(!ok,"Prevent a second refund.");failedPayment(q,abi.encodeCall(q.cancel,()));')
],[
e('Courier','Move guild points','The deployer starts with 100 points. Move points to a nonzero recipient without changing the total.',
'Reject the zero address and insufficient funds|Debit the caller|Credit the recipient','Use matching -= and += amounts. A transfer to yourself should leave the total unchanged.',
`mapping(address => uint256) public points;
constructor() { points[msg.sender] = 100; }
function move(address to, uint256 n) external {
    ~require(to != address(0) && points[msg.sender] >= n);~
    ~points[msg.sender] -= n;~
    ~points[to] += n;::points[to] = n;~
}`,make+'q.move(a,10);q.move(a,7);q.move(address(this),5);require(q.points(a)==17 && q.points(address(this))==83,"Keep 100 points in total.");(bool ok,)=address(q).call(abi.encodeCall(q.move,(address(0),1)));require(!ok,"Reject the zero address.");'+reject('move,(a,1)','Reject overspending.')),
e('Splitter','Divide the guild treasury','Split n points between two addresses. The second gets any odd extra point. Preserve the 100-point supply.',
'Debit the caller|Credit the first half|Credit the entire remainder to the second','Use n / 2 for the first share and n minus that share for the second.',
`mapping(address => uint256) public points;
constructor() { points[msg.sender] = 100; }
function split(address a, address b, uint256 n) external {
    ~points[msg.sender] -= n;~
    ~points[a] += n / 2;~
    ~points[b] += n - n / 2;::points[b] += n / 2;~
}`,make+'q.split(a,b,11);q.split(a,a,4);require(q.points(a)==9 && q.points(b)==6 && q.points(address(this))==85,"Preserve odd remainders and handle identical recipients.");'+reject('split,(a,b,1)','Reject overspending.'))
],[
e('BountyBoard','Publish funded bounties','Build a public board of rewards. Each unique ID records its sponsor and a positive prize in wei.',
'Define Job with address sponsor and uint256 prize|Reject zero funding and duplicate IDs|Store the caller and payment under id','Use jobs[id].prize == 0 to identify an unused ID. Build the record with Job(msg.sender, msg.value).',
`~struct Job { address sponsor; uint256 prize; }~
mapping(uint256 => Job) public jobs;

function post(uint256 id) external payable {
    ~require(msg.value > 0 && jobs[id].prize == 0);::require(msg.value > 0);~
    ~jobs[id] = Job(msg.sender, msg.value);~
}`,make+'q.post{value:13}(1);'+reject('post,(2)','Require a funded job.')+'require(!visitor.sendTo{value:4}(address(q),abi.encodeCall(q.post,(1))),"Protect existing jobs.");visitor.sendTo{value:5}(address(q),abi.encodeCall(q.post,(2)));(address s,uint p)=q.jobs(1);(address t,uint r)=q.jobs(2);require(s==address(this) && p==13 && t==address(visitor) && r==5,"Record each sponsor and prize.");'),
e('PrizePool','Deliver the final prize','The deployer funds a prize at deployment and picks one winner. Only that winner can claim the whole prize once.',
'Write a payable constructor taking a nonzero address and positive payment|Require the winner and clear the prize before paying|Send the cached amount and verify success','Use constructor(address chosen) payable. In claim, check msg.sender and prize, save the amount, set prize to zero, then call the winner and require success.',
`address public immutable winner;
uint256 public prize;

~constructor(address chosen) payable {
    require(chosen != address(0) && msg.value > 0);
    winner = chosen;
    prize = msg.value;
}~

function claim() external {
    ~require(msg.sender == winner && prize > 0);
    uint256 amount = prize;
    prize = 0;::require(prize > 0);
    uint256 amount = prize;
    prize = 0;~
    ~(bool ok,) = payable(winner).call{value: amount}("");
    require(ok);~
}`,'try new ${value:1}(address(0)){revert("Reject the zero address.");} catch {} try new $(a){revert("Require funding.");}catch{} $ q=new ${value:17}(address(this));require(q.prize()==17 && q.winner()==address(this),"Initialize the winner and prize.");watch(q);'+reject('claim,()','Only the winner may claim.')+'q.claim();require(observed==0 && address(q).balance==0 && q.prize()==0,"Clear the prize before paying the winner.");(bool ok,)=address(q).call(abi.encodeCall(q.claim,()));require(!ok,"Prevent repeated claims."); $ r=new ${value:8}(address(visitor));require(visitor.sendTo(address(r),abi.encodeCall(r.claim,())) && address(visitor).balance==8,"Pay the selected winner.");',{immutable:['winner']})
]]


