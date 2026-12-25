# The Lost Parcel

## A 12-week plan for a browser game that teaches a language

**First release** — A player explores a small town, follows spoken directions, delivers a parcel and earns a badge. They can finish the entire game as a guest. Afterward, they can choose to record the badge on a blockchain test network.

**Planning assumptions** — One developer who knows basic TypeScript, about 20 hours a week for 12 weeks, existing art assets and access to a fluent speaker for review. The schedule is an estimate of roughly 240 hours. If you are learning programming at the same time, use the completion criteria to set your pace. A public blockchain launch needs a separate decision after the beta.

**Creative defaults** — A 2D, top-down map with three characters and three quests. The examples teach beginner Japanese to English speakers. The same map can teach a different language by replacing the lesson data and audio. Start with a square tile grid to simplify movement and collisions. Decide on isometric art after the first playtest.

## What players do

| Quest | What the player experiences | What you learn from it |
| --- | --- | --- |
| 1 · Find the bakery | A courier gives directions. The player hears “右に曲がってください” (Please turn right) and sees a right arrow. They walk to the bakery and collect the parcel. | Can the player connect an unfamiliar sound with an action? |
| 2 · Deliver the parcel | The baker gives a new route using left, right and straight ahead. Players can replay a line or reveal a hint. A wrong turn leads to a helpful character who repeats the clue. | Can the player follow directions with less help? |
| 3 · Find the way home | The recipient guides the player back by a different route. Hide arrows at first and vary the starting point. Returning to the courier unlocks a town badge. | Can the player reuse the phrases on a route they have not memorized? |

Keep audio replay free. Track translation and arrow hints separately. Give players a text alternative for every spoken line. Repeat missed phrases later in a new situation. A badge records completion of the adventure, not a language qualification.

## Build checklist

### Week 1 · Define the first five minutes

- [ ] Pick the learner, language pair and five target phrases. Start with left, right, straight ahead, stop and “one more time, please.”
- [ ] Draw a map with a fork, a bakery and a destination. Write the successful route and one recoverable mistake.
- [ ] Start a [Phaser TypeScript project](https://phaser.io/oss/docs/phaser/getting-started/installation) with Vite. Publish a preview with a placeholder map.

**Done when** someone can open a link, see their character and explain the delivery goal.

### Weeks 2–3 · Make one quest playable

- [ ] Add movement, collisions, camera tracking, keyboard controls and tap controls. Make turning relative to the character clear.
- [ ] Add a conversation, a sound replay button and a visible goal. Pause walking during dialogue.
- [ ] Build the bakery quest with three states — offered, accepted and parcel collected. Save the current state locally for the prototype.
- [ ] Watch three people try the quest without coaching. Fix the first point where they get stuck.

**Done when** a new player can make a wrong turn, recover, collect the parcel and reload the page without losing progress.

### Weeks 4–5 · Make the language matter

- [ ] Move lesson content into data files. Give each entry an ID, target text, translation, audio reference, expected action and hint.
- [ ] Add the other two quests. Reuse the five phrases, changing the route and speaker each time. Have a fluent speaker review the text, tone and audio.
- [ ] Record first attempts, hints and replays separately. Bring back missed phrases at the next fork and in a later session.
- [ ] Invite five beginners. After a day, give each a fresh route with four decisions and the same vocabulary.

**Decision point** — A suggested early goal is for at least four of five to finish the first quest unaided and three of five to make at least three of four correct first choices on the next day's route without arrows or translations. Let players replay audio. Use these observations to improve the game. Five players cannot establish learning effectiveness.

If players memorize turns, change the map. If they skip the dialogue, make the spoken clue necessary. If they understand the words but miss turns, fix orientation and controls before expanding the story.

### Weeks 6–7 · Save progress and verify completion

- [ ] Add a Node.js API in TypeScript and PostgreSQL. Store guest sessions, quest steps, phrase attempts, review dates and earned badges. Give each guest a persistent session on the same browser.
- [ ] Send player actions to the server. Validate the current quest step and expected action there. The server decides when the three quests are complete.
- [ ] Migrate local practice saves without granting a verified badge from local data. Offer a short replay for prototype players.
- [ ] Award the in-game badge once. Make repeated requests safe by enforcing one award per player and badge in the database.

**Done when** refreshing resumes the correct step, a repeated submission produces one reward and a guest can finish with no wallet. Be clear that clearing guest cookies can lose access to a save.

### Week 8 · Write one small Solidity contract

- [ ] Use Foundry locally. Create an achievement registry with an issuer role using [OpenZeppelin AccessControl](https://docs.openzeppelin.com/contracts/5.x/access-control). Keep the administrator separate from the issuing service.
- [ ] Implement `award(address player, uint256 badgeId)`, `hasBadge(address player, uint256 badgeId)` and a `BadgeAwarded` event. Use one supported ID for the first adventure. A badge cannot be transferred or sold.
- [ ] Cover a successful award, an unauthorized caller, a revoked issuer, zero address, unknown badge and duplicate award in contract tests.

**Done when** only the designated issuer can record a valid award once per address and badge. Anyone can look it up. The contract trusts the game's issuer to check completion. It cannot independently prove what a player learned.

### Weeks 9–10 · Connect the optional blockchain reward

- [ ] Deploy and verify the contract on [Base Sepolia](https://docs.base.org/get-started/connect-to-base). Keep the test issuer key on the server. Publish the network, contract address and interface used by the client.
- [ ] Show “Record badge on testnet” only after the adventure. Explain that the address and badge will be public. Offer “Skip” with the same gameplay reward.
- [ ] Bind the wallet to the current session with a single-use, expiring sign-in message. Use [viem verification](https://viem.sh/docs/siwe/actions/verifySiweMessage) to check the signature, domain, address, network and challenge.
- [ ] Check the saved award, reserve one claim per player and badge, then have the issuer simulate and [submit the transaction](https://viem.sh/docs/contract/writeContract). The service pays test gas. Save the transaction hash, wait for confirmation and reconcile before retrying.
- [ ] Show pending, confirmed and retry states. Handle a declined signature, changed account, lost connection and a repeat click without blocking play.

**Done when** a player can skip the wallet, return later and record exactly one badge. The game still works during a network outage. Keep answers, mistakes, names and learning history out of the contract.

### Weeks 11–12 · Run a closed beta

- [ ] Publish the browser build, API and database in a beta environment. Check the complete journey on desktop and a real phone, including touch, audio, text sizing and resuming a session.
- [ ] Invite 10–20 learners to play twice. Record how many start, finish, return and use the phrases correctly on a new route. Count wallet opt-ins separately.
- [ ] Fix lost saves, blocked quests and incorrect rewards first. Repeat the affected journeys. Document how to disable new on-chain claims while keeping the game online.
- [ ] Decide what to build next from the observations. Expand lessons if players learn and want more. Rework confusing clues if players guess. Keep badges optional if players rarely claim them.

**Done when** testers can complete all three quests, resume play and choose either reward path. Publish a short beta report with counts, recurring problems and the next development priority.

## Where the code lives

| Folder | Responsibility |
| --- | --- |
| `apps/game` | Phaser, TypeScript and Vite. Draw the map, play audio, display conversations and collect actions. |
| `content/lessons` | Language files, reviewed audio, hints and route definitions. Send only the needed prompt to the player. |
| `apps/api` | Node.js and TypeScript. Manage guest sessions, validate actions, schedule review and issue earned badges. |
| `packages/shared` | Shared TypeScript types and validation for messages exchanged between the game and API. |
| `contracts` | Solidity registry, Foundry tests, deployment scripts and exported contract interface. |

## What can wait

Keep multiplayer, a tradable currency, a marketplace, AI conversations, additional languages and a public mainnet deployment outside this estimate. Before committing to mainnet, decide whether players value a public badge, estimate ongoing transaction costs and arrange an independent review of the contract and issuer permissions.
