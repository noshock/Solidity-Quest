import {guildPages} from './guild-lessons.mjs'
// Each solution fills a whole statement, declaration or function. The last project has no answer in the lesson.
const projects=[
['Register','Sign the guild roll','Track visits by caller. Alice and Ben should each see their own total.',
['Declare public visits from address to uint256','Write signIn() as an external function','Add one visit for the caller'],
`contract Register {
    ___
    function signIn() external {
        ___
    }
}`,
['mapping(address => uint256) public visits;','visits[msg.sender] += 1;'],
'Use msg.sender as the key. A missing entry already has the value zero.'],
['Charter','Name the guild captain','Two guilds choose different captains. Each charter remembers its chosen address.',
['Declare an immutable public address called captain','Accept an address in the constructor','Reject address(0) before saving the captain'],
`contract Charter {
    ___

    constructor(address chosen) {
        ___
    }
}`,
['address public immutable captain;','require(chosen != address(0));\n        captain = chosen;'],
'Use address public immutable captain. Guard against the zero address, then assign the argument.'],
['Council','Guard the council door','The deployer holds the only key. Write a reusable modifier, then attach it to setCode.',
['Check that the caller is captain','Include the modifier placeholder _;','Protect setCode and store the supplied code'],
`contract Council {
    address public captain = msg.sender;
    uint256 public code;

    modifier onlyCaptain() {
        ___
    }

    function setCode(uint256 n) external ___ {
        ___
    }
}`,
['require(msg.sender == captain);\n        _;','onlyCaptain','code = n;'],
'Inside onlyCaptain, check equality and then use the single underscore followed by a semicolon. Write the modifier name after external.'],
['Armory','Repair a shield','Each caller owns a shield. The workshop restores durability without losing the equipped flag.',
['Create a storage reference to the caller’s shield','Add the repair amount to durability','Mark the shield equipped'],
`contract Armory {
    struct Shield {
        uint256 durability;
        bool equipped;
    }
    mapping(address => Shield) public shields;

    function repair(uint256 amount) external {
        ___
    }
}`,
['Shield storage s = shields[msg.sender];\n        s.durability += amount;\n        s.equipped = true;'],
'Declare Shield storage s and assign it the mapping entry. Access fields with a dot.'],
['Tournament','Run the tournament','Guard both transitions. The contest goes from Waiting to Active to Finished, once each.',
['Only start from Waiting','Only finish from Active','Block restarts and repeated finishes'],
`contract Tournament {
    enum Stage { Waiting, Active, Finished }
    Stage public stage;
    function start() external {
        ___
    }
    function finish() external {
        ___
    }
}`,
['require(stage == Stage.Waiting);\n        stage = Stage.Active;','require(stage == Stage.Active);\n        stage = Stage.Finished;'],
'Use == to check the enum in require. Then use = to store the next stage.'],
['Bell','Announce the victor','Keep a score for each caller. Log each award so listeners can identify the victor.',
['Declare Awarded(address indexed who, uint256 amount)','Add n to the caller’s score in win','Emit one event with the caller and n, not the total'],
`contract Bell {
    mapping(address => uint256) public score;
    ___

    function win(uint256 n) external {
        ___
    }
}`,
['event Awarded(address indexed who, uint256 amount);','score[msg.sender] += n;\n        emit Awarded(msg.sender, n);'],
'Use event at contract scope and emit inside win. Only who should be indexed.'],
['Scroll','Read the last rune','Packets vary in length. Read the final byte without copying the input into a new array.',
['Accept bytes calldata in last','Reject an empty packet','Return the final bytes1 value'],
`contract Scroll {
    function last(bytes calldata packet)
        external pure returns (bytes1)
    {
        ___
    }
}`,
['require(packet.length > 0);\n        return packet[packet.length - 1];'],
'The final valid position is one less than length. Check for an empty packet before subtracting.'],
['Limit','Explain a rejected spell','A spell may cost up to 12 mana. A custom error should tell the caster which amount failed.',
['Declare error OverLimit(uint256 cost)','Reject only values above 12 with OverLimit(cost)','Return 12 minus the cost for valid spells'],
`contract Limit {
    ___
    function left(uint256 cost)
        external pure returns (uint256)
    {
        ___
    }
}`,
['error OverLimit(uint256 cost);','if (cost > 12) revert OverLimit(cost);\n        return 12 - cost;'],
'An error declaration ends with a semicolon. Use revert followed by the error name and the argument.'],
['Echo','Upgrade an inherited spell','The base spell already adds one. Build a derived contract that doubles the result of the base spell.',
['Inherit Spell without changing it','Override power with the same signature','Return twice the result of super.power(n)'],
`contract Spell {
    function power(uint256 n)
        public pure virtual returns (uint256)
    {
        return n + 1;
    }
}

contract Echo is Spell {
    ___
}`,
['function power(uint256 n) public pure override returns (uint256) {\n        return 2 * super.power(n);\n    }'],
'Repeat the function signature, changing virtual to override. Inside, multiply the base result by two.'],
['Workshop','Divide the harvest','Each artisan receives 15 percent of a small harvest, rounded down. Keep the calculation inside the library.',
['Implement Share.cut(uint256 n) as internal pure','Calculate 15 percent using integer math','Return the library result from reward'],
`library Share {
    function cut(uint256 n) internal pure returns (uint256) {
        ___
    }
}
contract Workshop {
    function reward(uint256 n) external pure returns (uint256) {
        ___
    }
}`,
['return n * 15 / 100;','return Share.cut(n);'],
'For these small inputs, multiply the harvest by 15 before dividing by 100. Dividing first loses precision.'],
['Reader','Consult two oracles','The game deploys two different oracles. Query whichever address is supplied and return its value plus one.',
['Declare value() on IOracle as external view returning uint256','Use the supplied target in read','Return the reported value plus one'],
`interface IOracle {
    ___
}
contract Reader {
    function read(address target)
        external view returns (uint256)
    {
        ___
    }
}`,
['function value() external view returns (uint256);','return IOracle(target).value() + 1;'],
'An interface signature ends with a semicolon. Cast target to IOracle and call its value function.'],
['Decoder','Translate the royal seal','A seal contains a quantity and an approval flag. Encode both, then write the inverse operation.',
['Encode n and ok with abi.encode','Decode the same pair in the same order','Return n for approval or zero for rejection'],
`contract Decoder {
    function pack(uint256 n, bool ok)
        external pure returns (bytes memory)
    {
        ___
    }
    function read(bytes calldata note)
        external pure returns (uint256)
    {
        ___
    }
}`,
['return abi.encode(n, ok);','(uint256 n, bool ok) = abi.decode(note, (uint256, bool));\n        if (ok) return n;\n        return 0;'],
'Use a tuple to receive the two decoded values. Parentheses around the two types are part of abi.decode.'],
['Treasury','Fund the expedition','Accept contributions in simulated wei. Each donor’s total must persist across deposits.',
['Declare public paid from address to uint256','Write external payable deposit()','Reject zero and add msg.value to the sender’s balance'],
`contract Treasury {
    ___
}`,
['mapping(address => uint256) public paid;\n    function deposit() external payable {\n        require(msg.value > 0);\n        paid[msg.sender] += msg.value;\n    }'],
'Declare the mapping outside deposit. Use the payable keyword after external. No function arguments are needed.'],
['Harbor','Route messages at the port','The port accepts direct payments. Count unrecognized messages separately and refuse payments on that route.',
['Add incoming wei to donations in receive','Increment unknown once per fallback call','Keep fallback nonpayable'],
`contract Harbor {
    uint256 public donations;
    uint256 public unknown;

    ___
}`,
['receive() external payable { donations += msg.value; }\n    fallback() external { unknown++; }'],
'Both handlers are external. Receive takes no arguments. Only receive should have the payable keyword here.'],
['TimeLock','Set the clockwork lock','The bridge unlocks one hour after deployment. An early call must fail and an on-time call must set opened.',
['Initialize public opensAt from block.timestamp','Allow open() once the deadline arrives','Set opened to true on success'],
`contract TimeLock {
    uint256 public opensAt;
    bool public opened;
    constructor() {
        ___
    }
    function open() external {
        ___
    }
}`,
['opensAt = block.timestamp + 1 hours;','require(block.timestamp >= opensAt);\n        opened = true;'],
'One hour is 3600 seconds. Compare block.timestamp against the saved deadline, including equality.'],
['TideVault','Return a deposit','Each depositor can withdraw their own credit once. If the recipient refuses payment, the credit must survive.',
['Require positive credit for the caller','Clear credit before the external call','Send the full amount and revert on failure'],
`contract TideVault {
    mapping(address => uint256) public credit;
    function deposit() external payable {
        credit[msg.sender] += msg.value;
    }
    function withdraw() external {
        ___
    }
}`,
['uint256 n = credit[msg.sender];\n        require(n > 0);\n        credit[msg.sender] = 0;\n        (bool ok, ) = payable(msg.sender).call{value: n}("");\n        require(ok);'],
'Read credit into a local number first. The call returns a success flag and bytes. Ignore the bytes with a trailing comma in the tuple.'],
['Exchange','Balance the royal ledger','The deployer gets 100 points. Write the transfer function for this practice ledger. It is not a complete token standard.',
['Write transfer(address to, uint256 n) external','Reject the zero address and insufficient funds','Move points without changing the combined supply'],
`contract Exchange {
    mapping(address => uint256) public points;
    constructor() {
        points[msg.sender] = 100;
    }
    ___
}`,
['function transfer(address to, uint256 n) external {\n        require(to != address(0));\n        require(points[msg.sender] >= n);\n        points[msg.sender] -= n;\n        points[to] += n;\n    }'],
'Debit first, then add to the destination. Avoid saving an old destination balance that would overwrite the debit in a self transfer.'],
['Bounty','Build the guild bounty','Write the full Bounty contract inside the supplied braces. Use public sponsor, winner and prize. Start with a payable constructor and finish with a one-time payout.',
['Require a positive initial payment. Set sponsor to the deployer and prize to msg.value in wei.','Only sponsor can call award(address who) once. Reject the zero address. Store winner and emit Awarded(address indexed who, uint256 amount).','Only winner can call claim(). Clear prize before paying in full. Require successful payment. Reject repeat claims.'],
`contract Bounty {
    // Declare storage and the event.
    // Implement constructor(), award(address) and claim().
    ___
}`,
[],'Plan the lifecycle first. What proves that award has already run, even after the prize becomes zero? Use the field guide to revisit the individual techniques.']
]
export const header='// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\n'
export const guild=projects.map(([file,title,intro,tasks,template,answers,hint],i)=>{
 const parts=answers.slice()
 const sample=answers.length?template.replaceAll('___',()=>parts.shift()):''
 return {...guildPages[i],file:file+'.sol',title,intro,tasks,template,src:[],sample,hint,tip:i===17?'Start with the state declarations. Run your code often to check each milestone.':'Replace each blank with Solidity. Tab selects the next blank. Ctrl + Enter runs the tests.'}
})
