// The advanced chapter opens after the final trial. IDs 27 to 32 follow the
// original course, so saves, lesson keys and labs keep their earlier numbers.
import {exercise as e} from './exercise-kit.mjs'

// Topic, location, mentor, two spoken steps with code, then a prediction.
const lessons=[
['ERC-20 tokens','Ember Mint',1,
 'A token is a contract that keeps a ledger. ERC-20 is the shared list of functions and events that wallets and exchanges expect. Each address has a balance, and the total supply is the sum of them all.',
 'mapping(address => uint256) public balanceOf;\nfunction transfer(address to, uint256 value)\n    external returns (bool);\nevent Transfer(address indexed from,\n    address indexed to, uint256 value);',
 'Balances are whole numbers. A token with 18 decimals stores one coin as 1 followed by 18 zeros. Only the display adds the decimal point.',
 'An allowance lets another address spend some of your tokens. The owner calls approve. The spender then calls transferFrom, which lowers the allowance before moving the coins.',
 'coin.approve(shop, 30);\n// Later, the shop calls:\ncoin.transferFrom(alice, shop, 12);',
 'Approve only what you expect to spend. An unlimited allowance lets the spender take everything, now or later.',
 'Alice approves the shop for 30 coins. The shop takes 12. How much may it still take?','18','30','Each transferFrom lowers the allowance by the amount spent. Thirty minus twelve leaves eighteen.'],
['ERC-721 and NFTs','Relic Gallery',2,
 'Every coin in an ERC-20 ledger is alike. An ERC-721 token is one of a kind. The contract maps each token number to a single owner, and people call these tokens NFTs.',
 'mapping(uint256 => address) private owners;\nfunction ownerOf(uint256 id)\n    public view returns (address);\nevent Transfer(address indexed from,\n    address indexed to, uint256 indexed id);',
 'All three Transfer fields are indexed here. A gallery can look up one token’s whole history by its number.',
 'An owner can approve one address to move one token. Clear that approval on every transfer. A safe transfer also asks a receiving contract to confirm that it can handle the token.',
 'delete getApproved[id];\nownerOf[id] = to;\n// A receiving contract answers with\nreturn this.onERC721Received.selector;',
 'A contract that cannot send tokens onward would trap them forever. The confirmation prevents that accident.',
 'Torren approves a courier for relic 7, then the relic changes hands. Can the courier move it again?','No, approval was cleared','Yes, approval is permanent','Approval belonged to the previous owner. Clearing it on transfer protects the new owner.'],
['Reentrancy','Mirror Caverns',0,
 'Sending ether runs the receiver’s code before your function has finished. That code can call you again. If your ledger still shows the old balance, you pay twice. This attack is called reentrancy.',
 '// Flawed order\n(bool ok, ) = msg.sender.call{value: n}("");\nrequire(ok);\ncredit[msg.sender] = 0; // Too late',
 'In 2016 this mistake let an attacker drain millions of dollars in ether from a contract called The DAO.',
 'Follow three steps in order. Check the rules, update your storage, and only then call out. A guard adds a second defence by refusing any call that arrives while one is still running.',
 'require(!locked);\nlocked = true;\n_; // The function body runs here\nlocked = false;',
 'Every function that shares the same balance needs the same care. An attacker can re-enter through a different door.',
 'A vault pays first and clears the credit afterward. What does a re-entering call see?','The old credit','A credit of zero','The clearing line has not run yet. The vault believes that it still owes the full amount.'],
['Hashing and signatures','Sealwright Tower',1,
 'A hash turns any data into 32 bytes. The same input always gives the same hash, and nobody can work backward to the input. Publish a hash now, reveal the input later, and everyone can check that you kept your word.',
 'bytes32 vow = keccak256(\n    abi.encode(msg.sender, choice, salt)\n);',
 'The salt is a random secret. Without it, anyone could hash every likely choice and compare the results.',
 'A private key signs a hash without ever being shown. The ecrecover function takes the hash and the signature, and returns the address that signed it. For a broken signature it returns address zero.',
 'address signer = ecrecover(digest, v, r, s);\nrequire(signer != address(0));\nrequire(signer == warden);',
 'A signature works forever unless you stop it. Include the chain, the contract and a counter called a nonce in the signed hash.',
 'A signed voucher contains no nonce. What can its holder do?','Use it again','Change the amount','The same signature stays valid, so the claim can be repeated. Changing the amount would change the hash.'],
['Factories and CREATE2','Star Foundry',2,
 'A contract can deploy other contracts with the word new. We call it a factory. Each child has its own address and its own storage. Inside the child’s constructor, the sender is the factory.',
 'Golem golem = new Golem(msg.sender);\ngolems.push(golem);',
 'Pass the real owner as an argument. Reading msg.sender in the child would record the factory instead.',
 'Normally a new address depends on how many contracts the factory has made. Add a salt, and Solidity uses CREATE2. The address then depends on the factory, the salt and the child’s code, so you can work it out in advance.',
 'new Star{salt: salt}();\n// Address: last 20 bytes of\nkeccak256(abi.encodePacked(bytes1(0xff),\n    address(this), salt, codeHash));',
 'The code hash covers the creation code together with any constructor arguments. Change one byte and the address changes.',
 'A factory uses the same salt and the same child code twice. What happens the second time?','The deployment fails','A second copy appears','Both would have the same address. One address can hold only one contract.'],
['Delegatecall and upgrades','Hall of Masks',0,
 'A normal call runs another contract’s code on that contract’s storage. A delegatecall borrows the code and runs it on your storage. It also keeps the original sender and value.',
 '(bool ok, ) = logic.delegatecall(\n    abi.encodeCall(ILogic.add, (5))\n);\nrequire(ok);',
 'Borrowed code can change anything you store. Only delegate to code that you trust completely.',
 'A proxy keeps the data and delegates every call to a logic contract. Point it at new logic to upgrade. Storage is matched by position and not by name, so new versions must keep the old variables in order and add to the end.',
 '// Version 1        // Version 2\naddress logic;      address logic;\naddress owner;      address owner;\nuint256 score;      uint256 score;\n                    uint256 bonus; // Added last',
 'Production proxies keep the logic address in a special far away slot. Use an audited library for real projects.',
 'Mask delegates add(5) to Logic. Whose score goes up?','The score in Mask','The score in Logic','The code comes from Logic, but it runs on the storage of the contract that delegated.']
]
export const arcanaDialogue=[]
const lessonPages=lessons.map(([topic,place,mentor,line,example,note,line2,example2,note2,ask,right,wrong,reason],i)=>{
 const k=String(28+i),answer=(i*5+1)%3%2
 const options=[[right,reason],[wrong,'Try again. '+reason]]
 if(answer)options.reverse()
 for(const [suffix,speech] of [['0',line],['1',line2],['2',ask],['2yes',reason],['2no'+(1-answer),'Try again. '+reason]])arcanaDialogue.push([k+suffix,mentor,speech])
 const pages=[{title:topic,before:'Quest '+k,body:line,example,ask:note},
  {title:topic+' in practice',before:place,body:line2,example:example2,ask:note2},
  {title:'Check your understanding',before:place,body:'Think it through one step at a time.',example:example2,ask,answer,options,after:'Ready to code'}]
 return {name:topic,topic,place,mentor,pages,area:27+i,guide:line+' '+line2,example,alt:place+' in the Astral Reach'}
})

const make='$ q=new $(); '
const token='event Transfer(address indexed from, address indexed to, uint256 value);\n'
const transferred='Transfer(address,address,uint256)'
// Each stage gets a fresh probe. Its label becomes a crystal reading, so state
// only what the test beside it has verified.
const quests=[
[
e('Coin','Strike the guild coin','Mint 1,000 coins for the deployer and let holders send them. Wallets rely on the Transfer event to follow every coin.',
'Declare Transfer(address indexed from, address indexed to, uint256 value)|Log the first 1,000 coins as a transfer from address(0)|Refuse address(0), move the balance, emit Transfer and return true',
'Subtracting from too small a balance reverts by itself. Subtract from msg.sender, add to the receiver, emit Transfer(msg.sender, to, value), then return true.',
`uint256 public totalSupply;
mapping(address => uint256) public balanceOf;
~event Transfer(address indexed from, address indexed to, uint256 value);::event Transfer(address from, address to, uint256 value);~

constructor() {
    totalSupply = 1000;
    balanceOf[msg.sender] = 1000;
    ~emit Transfer(address(0), msg.sender, 1000);::emit Transfer(msg.sender, msg.sender, 1000);~
}

function transfer(address to, uint256 value) external returns (bool) {
    ~require(to != address(0));
    balanceOf[msg.sender] -= value;
    balanceOf[to] += value;
    emit Transfer(msg.sender, to, value);
    return true;::balanceOf[msg.sender] -= value;
    balanceOf[to] = value;
    emit Transfer(msg.sender, to, value);
    return true;~
}`,[
['1,000 coins minted to the deployer',make+'require(q.totalSupply()==1000 && q.balanceOf(address(this))==1000,"Give the deployer the full supply.");',[[transferred,[0,'probe'],1000]]],
['250 + 50 sent · 700 remain',make+'require(q.transfer(a,250),"Return true after a transfer.");q.transfer(a,50);require(q.balanceOf(a)==300 && q.balanceOf(address(this))==700,"Add to the receiver and subtract from the sender.");',[[transferred,[0,'probe'],1000],[transferred,['probe',111],250],[transferred,['probe',111],50]]],
['Overspending and address(0) refused',make+'refused(address(q),abi.encodeCall(q.transfer,(a,1)),"A visitor without coins must not send any.");q.transfer(address(this),400);require(q.balanceOf(address(this))==1000,"A transfer to yourself must keep the balance.");(bool ok,)=address(q).call(abi.encodeCall(q.transfer,(address(0),1)));require(!ok,"Refuse transfers to address(0).");']]),
e('Allowance','Trust a courier','Let owners approve a spender. The courier can then deliver coins from the owner’s balance, up to the approved amount.',
'Record the allowance for the spender and emit Approval|Lower the allowance of the caller before moving coins|Move the coins from the owner to the receiver',
'The first key is the owner and the second is the spender. In transferFrom the spender is msg.sender. Subtraction reverts when the allowance is too small.',
`mapping(address => uint256) public balanceOf;
mapping(address => mapping(address => uint256)) public allowance;
${token}event Approval(address indexed owner, address indexed spender, uint256 value);

constructor() { balanceOf[msg.sender] = 100; }

function approve(address spender, uint256 value) external returns (bool) {
    ~allowance[msg.sender][spender] = value;
    emit Approval(msg.sender, spender, value);::allowance[spender][msg.sender] = value;
    emit Approval(msg.sender, spender, value);~
    return true;
}

function transferFrom(address from, address to, uint256 value) external returns (bool) {
    require(to != address(0));
    ~allowance[from][msg.sender] -= value;::require(allowance[from][msg.sender] >= value);~
    ~balanceOf[from] -= value;
    balanceOf[to] += value;::balanceOf[msg.sender] -= value;
    balanceOf[to] += value;~
    emit Transfer(from, to, value);
    return true;
}`,[
['Approval recorded',make+'q.approve(address(222),30);require(q.allowance(address(this),address(222))==30,"Store the allowance under the owner, then the spender.");',[['Approval(address,address,uint256)',['probe',222],30]]],
['Courier delivered 12 · 18 still allowed',make+'q.approve(address(visitor),30);allowed(address(q),abi.encodeCall(q.transferFrom,(address(this),a,12)),"An approved courier must be able to deliver.");require(q.balanceOf(a)==12 && q.balanceOf(address(this))==88,"Take the coins from the owner.");require(q.allowance(address(this),address(visitor))==18,"Lower the allowance by the amount spent.");'],
['Spending over the allowance refused',make+'refused(address(q),abi.encodeCall(q.transferFrom,(address(this),a,1)),"Refuse a courier without approval.");q.approve(address(visitor),30);allowed(address(q),abi.encodeCall(q.transferFrom,(address(this),a,20)),"Allow 20 of 30.");refused(address(q),abi.encodeCall(q.transferFrom,(address(this),a,11)),"Refuse 11 when only 10 remain.");']]),
e('Mint','Mint and burn','The owner can create coins. Any holder can destroy their own. The total supply must always equal the sum of the balances.',
'Allow only the owner to mint|Raise the supply and the balance, then log a transfer from address(0)|Lower both on burn, then log a transfer to address(0)',
'New coins come from address(0) and burned coins go there. Change totalSupply and balanceOf by the same value in both functions.',
`address public immutable owner = msg.sender;
uint256 public totalSupply;
mapping(address => uint256) public balanceOf;
${token}
function mint(address to, uint256 value) external {
    ~require(msg.sender == owner);::~
    ~totalSupply += value;
    balanceOf[to] += value;
    emit Transfer(address(0), to, value);::balanceOf[to] += value;
    emit Transfer(address(0), to, value);~
}

function burn(uint256 value) external {
    ~balanceOf[msg.sender] -= value;
    totalSupply -= value;
    emit Transfer(msg.sender, address(0), value);::balanceOf[msg.sender] -= value;
    emit Transfer(msg.sender, address(0), value);~
}`,[
['Owner mints 60 · strangers refused',make+'q.mint(a,60);require(q.balanceOf(a)==60 && q.totalSupply()==60,"Raise the supply and the balance together.");refused(address(q),abi.encodeCall(q.mint,(b,1)),"Only the owner may mint.");',[[transferred,[0,111],60]]],
['25 burned · supply matches',make+'q.mint(address(this),40);q.burn(25);require(q.balanceOf(address(this))==15 && q.totalSupply()==15,"Lower the supply and the balance together.");',[[transferred,[0,'probe'],40],[transferred,['probe',0],25]]],
['Nobody burns more than they hold',make+'q.mint(a,9);refused(address(q),abi.encodeCall(q.burn,(1)),"Burn only from the caller’s balance.");']])
],[
e('Relic','Catalogue the relics','Every relic has its own number and exactly one owner. Anyone can register a number that nobody has claimed.',
'Return the owner of a relic, or revert if it does not exist|Refuse a number that already has an owner, then record the caller and raise their count|Emit Transfer from address(0) to the caller with the relic number',
'An unclaimed number has the owner address(0). In ownerOf, read the owner into a local variable, require that it is not address(0), then return it.',
`mapping(uint256 => address) private owners;
mapping(address => uint256) public balanceOf;
event Transfer(address indexed from, address indexed to, uint256 indexed id);

function ownerOf(uint256 id) public view returns (address) {
    ~address owner = owners[id];
    require(owner != address(0));
    return owner;::return owners[id];~
}

function mint(uint256 id) external {
    ~require(owners[id] == address(0));
    owners[id] = msg.sender;
    balanceOf[msg.sender] += 1;::owners[id] = msg.sender;
    balanceOf[msg.sender] += 1;~
    ~emit Transfer(address(0), msg.sender, id);::emit Transfer(msg.sender, address(0), id);~
}`,[
['Relic 7 registered to its finder',make+'q.mint(7);require(q.ownerOf(7)==address(this) && q.balanceOf(address(this))==1,"Record the caller as the owner and count the relic.");',[['Transfer(address,address,uint256)',[0,'probe',7]]]],
['Two owners · two relics',make+'q.mint(7);allowed(address(q),abi.encodeCall(q.mint,(8)),"Anyone may register a free number.");require(q.ownerOf(7)==address(this) && q.ownerOf(8)==address(visitor),"Keep each owner separate.");'],
['Duplicate and unknown relics refused',make+'q.mint(7);refused(address(q),abi.encodeCall(q.mint,(7)),"Refuse a number that already has an owner.");refused(address(q),abi.encodeCall(q.ownerOf,(99)),"Revert when the relic does not exist.");']]),
e('Gallery','Lend with permission','An owner may approve one courier for one relic. The permission must end as soon as the relic changes hands.',
'Let only the owner approve a courier|Accept a transfer from the owner or the approved courier|Clear the approval before the relic moves',
'Compare msg.sender with ownerOf[id] in approve. In transferFrom, allow from or getApproved[id]. The delete keyword resets an entry to address(0).',
`mapping(uint256 => address) public ownerOf;
mapping(address => uint256) public balanceOf;
mapping(uint256 => address) public getApproved;

constructor() {
    ownerOf[1] = msg.sender;
    ownerOf[2] = msg.sender;
    balanceOf[msg.sender] = 2;
}

function approve(address courier, uint256 id) external {
    ~require(msg.sender == ownerOf[id]);::~
    getApproved[id] = courier;
}

function transferFrom(address from, address to, uint256 id) external {
    require(ownerOf[id] == from && to != address(0));
    ~require(msg.sender == from || msg.sender == getApproved[id]);::~
    ~delete getApproved[id];::~
    ownerOf[id] = to;
    balanceOf[from] -= 1;
    balanceOf[to] += 1;
}`,[
['Owner delivers relic 1',make+'q.transferFrom(address(this),a,1);require(q.ownerOf(1)==a && q.balanceOf(a)==1 && q.balanceOf(address(this))==1,"Move one relic to its new owner.");'],
['Approved courier delivers relic 2',make+'q.approve(address(visitor),2);refused(address(q),abi.encodeCall(q.transferFrom,(address(this),a,1)),"Approval for relic 2 must not cover relic 1.");allowed(address(q),abi.encodeCall(q.transferFrom,(address(this),a,2)),"The approved courier must be able to deliver.");require(q.ownerOf(2)==a && q.getApproved(2)==address(0),"Clear the approval on transfer.");'],
['Strangers refused',make+'refused(address(q),abi.encodeCall(q.approve,(address(visitor),1)),"Only the owner may approve a courier.");refused(address(q),abi.encodeCall(q.transferFrom,(address(this),address(visitor),1)),"Refuse a caller who is neither owner nor courier.");']]),
e('Keeper','Accept a relic safely','A safe transfer asks the receiving contract for a confirmation. Build a vault that accepts relics from one trusted collection.',
'Accept calls only from the trusted collection|Record who sent the relic, using from|Return the onERC721Received selector',
'The collection calls this function, so check msg.sender against collection. Return this.onERC721Received.selector to confirm.',
`address public immutable collection;
mapping(uint256 => address) public depositor;

constructor(address trusted) { collection = trusted; }

function onERC721Received(address operator, address from, uint256 id, bytes calldata data)
    external returns (bytes4)
{
    ~require(msg.sender == collection);::~
    ~depositor[id] = from;::depositor[id] = operator;~
    ~return this.onERC721Received.selector;::return bytes4(0);~
}`,[
['Relic 5 accepted with the right answer','Relics box=new Relics();Keeper q=new Keeper(address(box));box.safeTransferFrom(a,address(q),5);require(box.ownerOf(5)==address(q),"Confirm the transfer with the selector.");'],
['Original owner remembered','Relics box=new Relics();Keeper q=new Keeper(address(box));box.safeTransferFrom(a,address(q),5);box.safeTransferFrom(b,address(q),6);require(q.depositor(5)==a && q.depositor(6)==b,"Record from, the previous owner. The operator only delivers.");'],
['Unknown collection refused','Relics box=new Relics();Relics fake=new Relics();Keeper q=new Keeper(address(box));(bool ok,)=address(fake).call(abi.encodeCall(fake.safeTransferFrom,(a,address(q),5)));require(!ok,"Refuse relics from any other collection.");']],
{helpers:`interface IRelicKeeper { function onERC721Received(address,address,uint256,bytes calldata) external returns(bytes4); }
contract Relics {
    mapping(uint256=>address) public ownerOf;
    function safeTransferFrom(address from,address to,uint256 id) external {
        ownerOf[id]=to;
        require(IRelicKeeper(to).onERC721Received(msg.sender,from,id,"")==0x150b7a02,"The vault did not confirm the relic. Return the onERC721Received selector.");
    }
}`})
],[
e('Intruder','Prove the flaw','A training vault pays before it clears the ledger. Write the contract that proves the flaw, so that you can recognize it. This runs only inside the game’s simulator.',
'Deposit the ether you received, then ask for it back|Continue only while the vault can still pay the same amount|Count the echo and withdraw again',
'Use vault.deposit{value: msg.value}() and then vault.withdraw(). In receive, compare address(vault).balance with msg.value using >=.',
`IVault public immutable vault;
uint256 public echoes;

constructor(IVault target) { vault = target; }

function start() external payable {
    ~vault.deposit{value: msg.value}();
    vault.withdraw();::vault.deposit{value: msg.value}();~
}

receive() external payable {
    if (~address(vault).balance >= msg.value::echoes < 1~) {
        ~echoes += 1;
        vault.withdraw();::echoes += 1;~
    }
}`,[
['1 wei deposited · the vault answered twice','LeakyVault v=new LeakyVault();v.deposit{value:1}();Intruder q=new Intruder(IVault(address(v)));q.start{value:1}();require(q.echoes()==1 && address(q).balance==2,"Withdraw again from receive while the vault can still pay.");'],
['4 echoes drained all 5 wei','LeakyVault v=new LeakyVault();v.deposit{value:4}();Intruder q=new Intruder(IVault(address(v)));q.start{value:1}();require(q.echoes()==4 && address(q).balance==5 && address(v).balance==0,"Keep going until the vault cannot pay the amount again.");'],
['Corrected vault stopped the same attack','SafeVault v=new SafeVault();v.deposit{value:4}();Intruder q=new Intruder(IVault(address(v)));(bool ok,)=address(q).call{value:1}(abi.encodeCall(q.start,()));require(!ok && address(v).balance==4,"The corrected vault should refuse the second withdrawal.");']],
{prefix:'interface IVault {\n    function deposit() external payable;\n    function withdraw() external;\n}\n\n',
helpers:`contract LeakyVault {
    mapping(address=>uint256) public credit;
    function deposit() external payable { credit[msg.sender]+=msg.value; }
    function withdraw() external { uint256 n=credit[msg.sender]; require(n>0); (bool ok,)=msg.sender.call{value:n}(""); require(ok); credit[msg.sender]=0; }
}
contract SafeVault {
    mapping(address=>uint256) public credit;
    function deposit() external payable { credit[msg.sender]+=msg.value; }
    function withdraw() external { uint256 n=credit[msg.sender]; require(n>0); credit[msg.sender]=0; (bool ok,)=msg.sender.call{value:n}(""); require(ok); }
}`}),
e('Mirror','Close the second door','This vault has two doors. During a payment, a thief can use move to hand the same credit to a friend. Clear the credit before you call out.',
'Refuse a caller without credit|Clear the credit before sending the ether|Revert if the payment fails',
'Follow checks, effects, interactions. Set credit[msg.sender] to 0, then use call with the saved amount, then require ok.',
`mapping(address => uint256) public credit;
function deposit() external payable { credit[msg.sender] += msg.value; }
function move(address to, uint256 amount) external {
    credit[msg.sender] -= amount;
    credit[to] += amount;
}
function withdraw() external {
    uint256 amount = credit[msg.sender];
    ~require(amount > 0);::~
    ~credit[msg.sender] = 0;
    (bool ok, ) = payable(msg.sender).call{value: amount}("");::(bool ok, ) = payable(msg.sender).call{value: amount}("");
    credit[msg.sender] = 0;~
    ~require(ok);::~
}`,[
['Honest withdrawal paid in full',make+'q.deposit{value:9}();q.withdraw();require(received==9 && q.credit(address(this))==0 && address(q).balance==0,"Pay the full credit once.");(bool ok,)=address(q).call(abi.encodeCall(q.withdraw,()));require(!ok,"Refuse a caller without credit.");'],
['Thief moved nothing · 9 wei safe',make+'q.deposit{value:9}();Thief t=new Thief(q);(bool ok,)=address(t).call{value:3}(abi.encodeCall(t.start,()));require(address(q).balance>=9 && q.credit(address(t.friend()))==0,"The thief moved credit during the payment. Clear it before the call.");ok;'],
['Failed payment restored the credit',make+'refusing=true;q.deposit{value:4}();(bool ok,)=address(q).call(abi.encodeCall(q.withdraw,()));require(!ok && q.credit(address(this))==4,"Revert when the payment fails so the credit survives.");']],
{helpers:`contract Friend { receive() external payable {} }
contract Thief {
    Mirror target; Friend public friend=new Friend();
    constructor(Mirror m){target=m;}
    function start() external payable { target.deposit{value:msg.value}(); target.withdraw(); }
    receive() external payable { uint n=target.credit(address(this)); if(n>0) target.move(address(friend),n); }
}`,
members:'uint received; bool refusing; receive() external payable { require(!refusing); received+=msg.value; }'}),
e('Guard','Lock the bell tower','Ringing the bell calls a listener that you do not control. Write a guard that refuses every call until the current one ends.',
'Refuse entry while locked, then lock|Unlock after the function body|Apply noEcho to ring',
'Before the underscore, require that locked is false and set it to true. After the underscore, set it back to false. Write the modifier name after external.',
`bool private locked;
uint256 public rings;

modifier noEcho() {
    ~require(!locked);
    locked = true;::require(!locked);~
    _;
    ~locked = false;::~
}

function ring(address listener) external ~noEcho::~ {
    (bool ok, ) = listener.call(abi.encodeWithSignature("heard()"));
    require(ok);
    rings += 1;
}`,[
['First bell heard',make+'q.ring(address(new Listener()));require(q.rings()==1,"Count one completed ring.");'],
['Guard reopens after each call',make+'address l=address(new Listener());q.ring(l);(bool ok,)=address(q).call(abi.encodeCall(q.ring,(l)));require(ok && q.rings()==2,"Unlock after the function body so the next caller can enter.");'],
['Echo refused · no rings counted',make+'EchoListener l=new EchoListener();(bool ok,)=address(q).call(abi.encodeCall(q.ring,(address(l))));require(!ok && q.rings()==0,"Refuse a listener that rings again during the call.");']],
{helpers:`contract Listener { function heard() external {} }
contract EchoListener { bool done; function heard() external { if(!done){ done=true; Guard(msg.sender).ring(address(this)); } } }`})
],[
e('Vow','Keep a sealed vow','Players commit to a secret number, then reveal it. Nobody can copy a rival’s choice or change their own.',
'Hash the caller, the choice and the salt with abi.encode, in that order|Accept one vow per caller|Reveal only when the hash matches, then store the choice',
'Wrap abi.encode(who, choice, salt) in keccak256. An empty vow equals bytes32(0). In reveal, compare the stored vow with digest(msg.sender, choice, salt).',
`mapping(address => bytes32) public vows;
mapping(address => uint256) public revealed;

function digest(address who, uint256 choice, bytes32 salt) public pure returns (bytes32) {
    ~return keccak256(abi.encode(who, choice, salt));::return keccak256(abi.encode(choice, salt));~
}

function commit(bytes32 vow) external {
    ~require(vows[msg.sender] == bytes32(0));
    vows[msg.sender] = vow;::vows[msg.sender] = vow;~
}

function reveal(uint256 choice, bytes32 salt) external {
    ~require(vows[msg.sender] == digest(msg.sender, choice, salt));
    revealed[msg.sender] = choice;::revealed[msg.sender] = choice;~
}`,[
['Same choice · different seals',make+'require(q.digest(a,42,"salt")==keccak256(abi.encode(a,uint256(42),bytes32("salt"))),"Encode who, choice and salt in that order.");require(q.digest(a,42,"salt")!=q.digest(b,42,"salt"),"Include the player in the hash.");'],
['Sealed vow cannot be replaced',make+'q.commit(q.digest(address(this),42,"salt"));bytes32 other=q.digest(address(this),7,"salt");(bool ok,)=address(q).call(abi.encodeCall(q.commit,(other)));require(!ok,"Accept only the first vow from each caller.");'],
['Changed choice refused · 42 revealed',make+'q.commit(q.digest(address(this),42,"salt"));(bool ok,)=address(q).call(abi.encodeCall(q.reveal,(43,"salt")));require(!ok && q.revealed(address(this))==0,"Refuse a choice that does not match the vow.");q.reveal(42,"salt");require(q.revealed(address(this))==42,"Store the revealed choice.");']],{uses:'keccak256'}),
e('Seal','Verify the warden’s seal','Orders arrive with a signature. Recover the signer and accept only the warden. A broken signature must never count.',
'Recover the signer from digestOf(order) and v, r, s|Reject address(0), which marks a broken signature|Approve only when the signer is the warden',
'Call ecrecover(digestOf(order), v, r, s). It returns address(0) when recovery fails, so check for that before comparing the signer with warden.',
`address public immutable warden;
constructor(address chosen) { warden = chosen; }

// Wallets add this prefix to every message that a person signs.
function digestOf(bytes32 order) public pure returns (bytes32) {
    return keccak256(abi.encodePacked("\\x19Ethereum Signed Message:\\n32", order));
}

function approved(bytes32 order, uint8 v, bytes32 r, bytes32 s) external view returns (bool) {
    ~address signer = ecrecover(digestOf(order), v, r, s);::address signer = ecrecover(order, v, r, s);~
    ~if (signer == address(0)) return false;::~
    ~return signer == warden;::return true;~
}`,[
['Warden’s seal accepted','Seal q=new Seal(signer(7));(uint8 v,bytes32 r,bytes32 s)=sign(7,q.digestOf("open"));require(q.approved("open",v,r,s),"Recover the signer from digestOf(order).");'],
['Other signers and altered orders refused','Seal q=new Seal(signer(7));(uint8 v,bytes32 r,bytes32 s)=sign(8,q.digestOf("open"));require(!q.approved("open",v,r,s),"Refuse a signature from anyone except the warden.");(v,r,s)=sign(7,q.digestOf("open"));require(!q.approved("close",v,r,s),"A seal for one order must not approve another.");'],
['Broken seal is never address(0)’s approval','Seal q=new Seal(address(0));require(!q.approved("open",99,"r","s"),"A broken signature recovers address(0). Reject it even when no warden is set.");']],{uses:'ecrecover',signs:true}),
e('Voucher','Redeem a voucher once','The issuer signs vouchers without paying for a transaction. Each one must work once, for one player, in one contract.',
'Hash block.chainid, address(this), who, amount and nonce, in that order|Require a valid signature from the issuer|Use up the nonce before paying',
'Encode all five values with abi.encode before hashing. Check that signer is not address(0) and equals issuer. Then add 1 to nonces[msg.sender].',
`address public immutable issuer;
mapping(address => uint256) public nonces;
mapping(address => uint256) public gold;
constructor(address chosen) { issuer = chosen; }

function digestOf(address who, uint256 amount, uint256 nonce) public view returns (bytes32) {
    ~return keccak256(abi.encode(block.chainid, address(this), who, amount, nonce));::return keccak256(abi.encode(who, amount, nonce));~
}

function claim(uint256 amount, uint8 v, bytes32 r, bytes32 s) external {
    bytes32 digest = digestOf(msg.sender, amount, nonces[msg.sender]);
    address signer = ecrecover(digest, v, r, s);
    ~require(signer != address(0) && signer == issuer);::~
    ~nonces[msg.sender] += 1;::~
    gold[msg.sender] += amount;
}`,[
['Voucher bound to this contract','Voucher q=new Voucher(signer(7));Voucher other=new Voucher(signer(7));require(q.digestOf(a,5,0)==keccak256(abi.encode(block.chainid,address(q),a,uint256(5),uint256(0))),"Encode the chain, contract, player, amount and nonce in that order.");require(q.digestOf(a,5,0)!=other.digestOf(a,5,0),"Include address(this) in the hash.");'],
['Forged and stolen vouchers refused','Voucher q=new Voucher(signer(7));(uint8 v,bytes32 r,bytes32 s)=sign(8,q.digestOf(address(this),5,0));(bool ok,)=address(q).call(abi.encodeCall(q.claim,(5,v,r,s)));require(!ok,"Accept only signatures from the issuer.");(v,r,s)=sign(7,q.digestOf(address(this),5,0));refused(address(q),abi.encodeCall(q.claim,(5,v,r,s)),"A voucher must not work for another player.");'],
['5 gold claimed · replay refused','Voucher q=new Voucher(signer(7));(uint8 v,bytes32 r,bytes32 s)=sign(7,q.digestOf(address(this),5,0));q.claim(5,v,r,s);require(q.gold(address(this))==5 && q.nonces(address(this))==1,"Pay once and raise the nonce.");(bool ok,)=address(q).call(abi.encodeCall(q.claim,(5,v,r,s)));require(!ok,"Refuse the same voucher a second time.");(v,r,s)=sign(7,q.digestOf(address(this),3,1));q.claim(3,v,r,s);require(q.gold(address(this))==8,"Accept a new voucher with the next nonce.");']],{signs:true})
],[
e('Foundry','Awaken the golems','Each caller can forge a golem. The foundry keeps a register, so that nobody can pass off a fake.',
'Deploy a Golem that belongs to the caller|Add it to golems and mark it as genuine|Return the address of the new golem',
'Write Golem golem = new Golem(msg.sender). Push golem to the array, then set genuine[address(golem)] to true. Return address(golem).',
`Golem[] public golems;
mapping(address => bool) public genuine;

function forge() external returns (address) {
    ~Golem golem = new Golem(msg.sender);::Golem golem = new Golem(address(this));~
    ~golems.push(golem);
    genuine[address(golem)] = true;::golems.push(golem);~
    ~return address(golem);::return address(this);~
}

function count() external view returns (uint256) { return golems.length; }`,[
['First golem belongs to its caller',make+'Golem g=Golem(q.forge());require(address(g)!=address(q) && g.keeper()==address(this),"Pass msg.sender to the new Golem and return its address.");'],
['Two calls · two separate golems',make+'address one=q.forge();allowed(address(q),abi.encodeCall(q.forge,()),"Anyone may forge a golem.");require(q.count()==2 && address(q.golems(0))==one && address(q.golems(1))!=one,"Add each golem to the array.");require(q.golems(1).keeper()==address(visitor),"Give each golem to its own caller.");'],
['Register spotted the fake golem',make+'address real=q.forge();address fake=address(new Golem(address(this)));require(q.genuine(real) && !q.genuine(fake),"Mark only the golems made here as genuine.");']],
{prefix:'contract Golem {\n    address public immutable keeper;\n    constructor(address chosen) { keeper = chosen; }\n}\n\n'}),
e('Chests','Pack the starlight chests','Lock each player’s ether in a chest of its own. The payment has to reach the new contract while it is being created.',
'Require a payment and only one chest per caller|Create the chest for the caller and forward the ether|Remember the chest in chestOf',
'Compare address(chestOf[msg.sender]) with address(0). Send value with new Chest{value: msg.value}(msg.sender).',
`mapping(address => Chest) public chestOf;

function pack() external payable {
    ~require(msg.value > 0 && address(chestOf[msg.sender]) == address(0));::require(msg.value > 0);~
    ~Chest chest = new Chest{value: msg.value}(msg.sender);::Chest chest = new Chest(msg.sender);~
    ~chestOf[msg.sender] = chest;::chestOf[address(chest)] = chest;~
}`,[
['17 wei locked inside a new chest',make+'q.pack{value:17}();Chest c=q.chestOf(address(this));require(address(c)!=address(0),"Remember the chest under the caller.");require(address(c).balance==17 && address(q).balance==0,"Forward msg.value to the new chest.");'],
['Only its keeper opened the chest',make+'q.pack{value:17}();Chest c=q.chestOf(address(this));refused(address(c),abi.encodeCall(c.open,()),"Give the chest to msg.sender.");c.open();require(received==17,"The keeper should receive the full amount.");'],
['Empty and duplicate chests refused',make+'refused(address(q),abi.encodeCall(q.pack,()),"Refuse an empty chest.");q.pack{value:5}();(bool ok,)=address(q).call{value:5}(abi.encodeCall(q.pack,()));require(!ok,"A second chest would replace the first.");']],
{prefix:'contract Chest {\n    address public immutable keeper;\n    constructor(address chosen) payable { keeper = chosen; }\n    function open() external {\n        require(msg.sender == keeper);\n        (bool ok, ) = payable(keeper).call{value: address(this).balance}("");\n        require(ok);\n    }\n}\n\n',
members:'uint received; receive() external payable { received+=msg.value; }'}),
e('Starmap','Chart a star before it exists','Use CREATE2 to choose where the next star will appear. Work out its address first, then deploy to that exact place.',
'Deploy a Star with the supplied salt|Pack 0xff, address(this), the salt and the code hash, in that order|Convert the hash into an address',
'Deploy with new Star{salt: salt}(). Pack bytes1(0xff), address(this), salt, codeHash. Convert with address(uint160(uint256(hash))).',
`function place(bytes32 salt) external returns (address) {
    ~return address(new Star{salt: salt}());::return address(new Star());~
}

function predict(bytes32 salt) external view returns (address) {
    bytes32 codeHash = keccak256(type(Star).creationCode);
    bytes32 hash = keccak256(abi.encodePacked(~bytes1(0xff), address(this), salt, codeHash::address(this), bytes1(0xff), salt, codeHash~));
    ~return address(uint160(uint256(hash)));::return address(bytes20(hash));~
}`,[
['Star appeared at the predicted address',make+'address p=q.predict("north");require(p.code.length==0,"Nothing should exist there yet.");require(q.place("north")==p && p.code.length>0,"The prediction and the deployed address must match.");require(Star(p).glow()==12,"Deploy a working star.");'],
['Another salt · another place',make+'address n=q.place("north");address s=q.place("south");require(n!=s && s==q.predict("south"),"Use the salt in both functions.");'],
['Occupied place refused',make+'q.place("north");(bool ok,)=address(q).call{gas:900000}(abi.encodeCall(q.place,("north")));require(!ok,"The same salt must lead to the same place.");']],
{prefix:'contract Star {\n    uint256 public glow = 12;\n}\n\n'})
],[
e('Mask','Borrow another’s skill','The mask keeps its own score and borrows the rules from a logic contract. Run that code on the storage of the mask.',
'Accept only an address that contains code|Delegate add(n) to the logic contract|Revert if the borrowed code fails',
'Check chosen.code.length > 0. Then use logic.delegatecall(abi.encodeCall(ILogic.add, (n))). It returns a success flag that you must check.',
`uint256 public score;
address public logic;

constructor(address chosen) {
    ~require(chosen.code.length > 0);::~
    logic = chosen;
}

function add(uint256 n) external {
    ~(bool ok, ) = logic.delegatecall(abi.encodeCall(ILogic.add, (n)));::(bool ok, ) = logic.call(abi.encodeCall(ILogic.add, (n)));~
    ~require(ok);::~
}`,[
['add(5) · mask 5 · logic 0','Adder l=new Adder();Mask q=new Mask(address(l));q.add(5);require(q.score()==5,"Run the logic on the storage of the mask with delegatecall.");require(l.score()==0,"The logic contract should keep its own score of zero.");q.add(2);require(q.score()==7,"The score should add up across calls.");'],
['Failed skill reverted the mask','Mask q=new Mask(address(new Adder()));q.add(5);(bool ok,)=address(q).call(abi.encodeCall(q.add,(101)));require(!ok && q.score()==5,"The logic refuses more than 100. Check the success flag.");'],
['Empty address refused','try new Mask(address(111)) { revert("A delegatecall to an empty address succeeds and does nothing. Check for code first."); } catch {}']],
{uses:'delegatecall',prefix:'interface ILogic {\n    function add(uint256 n) external;\n}\n\n',
helpers:'contract Adder { uint256 public score; address spare; function add(uint256 n) external { require(n<=100); score+=n; } }'}),
e('Proxy','Build an upgradeable shell','The shell stores the data and forwards every unknown call. The admin can point it at new logic without losing the score.',
'Let only the admin upgrade, and only to an address with code|Store the new logic address|Forward the call data with delegatecall and return the answer',
'Every logic contract here also starts with an address, so the storage positions match. In fallback, delegatecall returns a flag and bytes. Require the flag and return the bytes.',
`address public logic; // Position 0 in every version.
address public immutable admin = msg.sender;

constructor(address first) { logic = first; }

function upgrade(address next) external {
    ~require(msg.sender == admin && next.code.length > 0);::require(next.code.length > 0);~
    ~logic = next;::~
}

fallback(bytes calldata data) external payable returns (bytes memory) {
    ~(bool ok, bytes memory answer) = logic.delegatecall(data);
    require(ok);
    return answer;::(bool ok, bytes memory answer) = logic.call(data);
    require(ok);
    return answer;~
}`,[
['Shell answered with borrowed logic','CountOne l=new CountOne();Proxy q=new Proxy(address(l));ICount c=ICount(address(q));c.add(4);require(c.score()==4,"Forward the data and return the answer.");require(l.score()==0,"Use delegatecall so the shell keeps the score.");'],
['Upgraded · score 4 kept, then doubled gains','Proxy q=new Proxy(address(new CountOne()));ICount c=ICount(address(q));c.add(4);q.upgrade(address(new CountTwo()));require(c.score()==4,"The score must survive the upgrade.");c.add(3);require(c.score()==10,"Use the new logic after an upgrade.");'],
['Strangers and empty logic refused','Proxy q=new Proxy(address(new CountOne()));address next=address(new CountTwo());refused(address(q),abi.encodeCall(q.upgrade,(next)),"Only the admin may upgrade.");(bool ok,)=address(q).call(abi.encodeCall(q.upgrade,(address(111))));require(!ok,"Refuse an address without code.");']],
{uses:'delegatecall',helpers:`interface ICount { function add(uint256 n) external; function score() external view returns(uint256); }
contract CountOne { address internal logic; uint256 public score; function add(uint256 n) external { score+=n; } }
contract CountTwo { address internal logic; uint256 public score; function add(uint256 n) external { score+=2*n; } }`}),
e('CounterV2','Upgrade without losing data','Version 1 is live behind a proxy. Write version 2 with a bonus. The existing owner and score must keep their places in storage.',
'Keep logic, owner and score in order, then add uint256 public bonus|Let only the owner set the bonus, and only once|Add n plus the bonus to the score',
'Copy the order from CounterV1 and put bonus last. In setBonus, require msg.sender == owner and bonus == 0 before storing the value.',
`address internal logic;
~address public owner;
uint256 public score;
uint256 public bonus;::uint256 public bonus;
address public owner;
uint256 public score;~

function setBonus(uint256 value) external {
    ~require(msg.sender == owner && bonus == 0);
    bonus = value;::bonus = value;~
}

function add(uint256 n) external {
    ~score += n + bonus;::score += n;~
}`,[
['Owner and score survived the upgrade','(Shell shell,CounterV2 c)=upgraded();require(c.owner()==address(this) && c.score()==6 && c.bonus()==0,"Keep owner and score in their original order and add bonus last.");shell;'],
['Bonus 2 · add(5) raised 6 to 13','(,CounterV2 c)=upgraded();c.setBonus(2);require(c.bonus()==2,"Store the bonus.");c.add(5);require(c.score()==13,"Add both n and the bonus.");'],
['Second setup and strangers refused','(,CounterV2 c)=upgraded();refused(address(c),abi.encodeCall(c.setBonus,(9)),"Only the owner may set the bonus.");c.setBonus(2);(bool ok,)=address(c).call(abi.encodeCall(c.setBonus,(9)));require(!ok && c.bonus()==2,"Allow the setup only once.");']],
{prefix:`contract CounterV1 {
    address internal logic;
    address public owner;
    uint256 public score;
    function start() external { require(owner == address(0)); owner = msg.sender; }
    function add(uint256 n) external { score += n; }
}

`,
helpers:`contract Shell {
    address public target;
    constructor(address first){ target=first; }
    function point(address next) external { target=next; }
    fallback(bytes calldata data) external payable returns(bytes memory) { (bool ok,bytes memory out)=target.delegatecall(data); require(ok); return out; }
}`,
members:`function upgraded() internal returns(Shell shell,CounterV2 c) {
        shell=new Shell(address(new CounterV1()));
        CounterV1(address(shell)).start(); CounterV1(address(shell)).add(6);
        shell.point(address(new CounterV2()));
        c=CounterV2(address(shell));
    }`})
]]
// The first contract of each topic powers its stage. The other two deepen it.
export const arcanaPrimary=quests.map(([first])=>first)
export const arcanaPairs=quests.map(([,...rest])=>rest)
export const arcana=arcanaPrimary.map(({file,title,intro,tasks,template,hint,tip,sample},i)=>
 ({...lessonPages[i],file,title,intro,tasks,template,src:[],sample,hint,tip}))
