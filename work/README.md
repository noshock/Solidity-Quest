# Solidity Quest | Emberfall

Open the supplied Solidity Quest.html directly in a modern browser. All 33 quests with 99 coding exercises, fonts, art and runtime dependencies are bundled into the file. A browser may clear local progress when you move the file or delete site data.

## Coding progression

Each topic has three exercises. Passing an exercise opens the next file in the same popup. Passing all three awards the 100 XP topic reward and applies the first contract’s results to the world. Choose a numbered exercise to review its draft. The quest map resumes unfinished sets. Older saves retain XP and unlocked locations, with one exercise credited per previously cleared topic. Practice uses temporary drafts.

The extra challenges are defined in exercises.mjs. Each marked region becomes one blank. exercise-engine.ts runs the checks in a disposable EVM. To change an exercise, rebuild both worker and preview. Run `node test-exercises.mjs` for the four introductory contracts, all 66 additions and their counterexamples. Run `node test-crossings.mjs` for progression, draft retention and migration checks.

## Build the preview

Use Node.js 22 and npm. Extract this folder and run each command from the directory containing package.json.

```sh
npm ci
node engine.cjs
node pack.mjs
```

The final file goes into the outputs folder alongside the source directory. The compiler worker contains Solidity 0.8.24 and EthereumJS. A new worker and a temporary in-memory chain are created for each attempt. No wallet is required. The XP and badges are local to this preview.

## Editing the game

- game.ts contains lesson text, starter code, the editor and quest navigation.
- run.ts manages feedback and the local completion badges.
- engine.ts compiles submitted Solidity and calls its functions inside a local Ethereum virtual machine. Quest 1 expects the name, health and attackPower getters. Quest 2 calls heal with varying amounts. Quest 3 calls canEnter on both sides of the threshold. Quest 4 calls strike with eight armor values and uses the damage results in combat.
- page.html, style.css, extra.css, world.css and layout.css define the interface. viewport.ts sizes the camera and keeps dialogue inside the map.
- ARTWORK.md contains the prompts for village.png, shrine.png and gate.png.
- engine.cjs and pack.mjs build the virtual machine worker and package the game, respectively.

## Starfall Isles

Choose Quest map → Starfall Isles → Moonrise Landing. The route also opens after the Ash Drake. Each island has two voiced steps and three coding exercises. Use E to approach the mentor, then complete the code. Collect three crystals to read the results of calls to your deployed contract. Code log shows the source and collected results. Cross the bridge to unlock the next island. The Aurora Keeper badge follows the fifth crossing. Older saves retain their original drafts and XP.

Quests 5 to 9 cover storage writes, require and reverts, mappings, dynamic arrays, then for loops. The new content lives in islands.mjs, starfall.ts, starfall.css and voices/isles.json. Rebuild the worker after editing engine.ts. Run `node test-isles.mjs` to test starter solutions, logic mistakes and compiler errors. Run `node test-crossings.mjs` for route, save migration and badge checks.

## Advanced campaign

After the Aurora Observatory, the Guild covers addresses, constructors, modifiers, structs, enums and events. Rune Library covers bytes, errors, inheritance, libraries, interfaces and ABI encoding. High Citadel covers payable calls, receive, fallback, deadlines, withdrawals and ledger invariants. The final Bounty contract requires the Ash Drake victory and the preceding crossings. Review advanced lessons and try their practice editors early through Learn Solidity. Practice cannot unlock the ending.

Quest map → Progress shows your next story objective and contracts to retry without viewing a solution. Testing hall accepts Solidity assertions against three sets of local implementations. A correct implementation should pass and both broken versions should fail by assertion. Complete the first 27 topics, gameplay crossings, three test challenges and 15 review questions to reach the ending. Save Bounty.sol exports your solution. The questions and testing hall are text exercises. The lesson steps have NPC narration.

Campaign content lives in guild-lessons.mjs, guild.mjs and campaign.ts. The practice lab lives in labs.ts. The new scenarios and disposable counterpart contracts live in guild-engine.ts and lab-engine.ts. Test gas is total execution gas across the scenario. The exercises simulate wei and timestamps without contacting a network. These are learning projects. Passing them does not certify production readiness.

After rebuilding the worker run `node test-guild.mjs`, `node test-labs.mjs`, `node test-isles.mjs` and `node test-crossings.mjs`. The tests include complete solutions. Set them aside during independent work.

Further reading in the Solidity 0.8.24 documentation includes [contracts](https://docs.soliditylang.org/en/v0.8.24/contracts.html), [types](https://docs.soliditylang.org/en/v0.8.24/types.html), [ABI encoding](https://docs.soliditylang.org/en/v0.8.24/abi-spec.html) and [security considerations](https://docs.soliditylang.org/en/v0.8.24/security-considerations.html).

## Play

New players learn Solidity by lighting a lantern before meeting Eldrin. Each quest introduces a concept, asks you to predict or choose code, then opens the real Solidity editor. Choose Learn Solidity to resume a section, practice again, or browse the field guide. The guided examples use simulated outcomes. All 99 exercises run through Solidity and EthereumJS. Lesson progress is saved separately from quest completion. The lesson text lives in course.mjs. The lantern, Pip and lesson controls live in academy.ts and academy.css.

To practice a completed contract, open Learn Solidity while exploring, choose the corresponding section and finish its questions. Choose Practice to open a fresh copy of the starter code. Practice runs the same compiler and tests, with no extra XP. Its changes are discarded when you leave the practice editor. Your saved adventure and original code remain intact.

The game fits the current window. Use the full-screen button in the top bar or press F while exploring. Press F again or Escape to exit. If an embedded browser blocks full screen, the button switches to a compact layout within the tab.

Walk up to Eldrin the wizard, Lyra the forest healer, or Torren the gate guardian. Press E when the talk prompt appears, or tap the prompt. Press E again to follow the suggested action, or Escape to leave. Replay repeats the recording. The dialogue speaker icon mutes voices independently of music and effects. Characters give different directions as the adventure progresses.

Coding quests open in a pop-up over the paused world. Press Escape or use the upper-right close button to return to the same spot. While your code is running, the editor stays open until the result arrives. Adventure drafts and test labs autosave. Practice drafts are temporary. Expand the editor for extra space and press Escape to restore its size.

Walk forward with W or ↑. The camera follows the northbound road. Click the yellow edge marker or press E to approach the next objective. You can also use WASD, arrows or click to travel. Press Space to swing the sword, or click a slime to approach and attack. Collect both dropped keys in the forest before entering the castle. The field guide and hints explain Solidity. Each solved contract applies its effect and returns you to the map.

Hold Space for alternating cuts. A red ring fills with gold as a slime prepares to bite. Step away or interrupt it with a hit. The crystal slime guards the bridge. The bloom and ember slimes guard the two forest keys. enemies.ts draws their poses and combat.ts coordinates sword poses, trails and impact timing.

From stage 5 on, two bugs guard the second and third crystals. Each bug is a mistake from that stage's lesson and explains it when beaten. Step away when it glows, then strike. The Code log keeps the explanations. Finished stages stay peaceful.

After the gate opens, enter Cinderkeep Hall and press E near the forge. Complete Blade.sol, then fight the Ash Drake. Use Shift or Dash to escape the fire circles. The drake gains armor at half health. The hall and dragon artwork live in keep.ts. The boss, dash and practice rules live in encounter.ts.

Choose Quest map → Battle practice to try either fight at any time. Exit practice returns you to your previous position with your health, items, code and quest progress intact.

Eldrin, Lyra and Torren narrate every step and answer. The first lesson may need a click on Play voice if autoplay is blocked. Pause or replay from the lesson, and use the speaker to mute both conversations and lessons. Music and effects have their own settings.

The standalone build embeds 160 lesson clips and eight conversations. The original ElevenLabs voices narrate the eight conversations (voices/cast.json), the original 11 lesson steps and seven success messages (voices/lesson-cast.json), the 30 Astral Reach clips (voices/astral.json) and the other 112 lesson clips (voices/recast.json). Each mentor keeps one voice through the whole game. Select CC for transcripts. Word highlighting is available for all 160 lesson clips. Playback is offline.

For a fully local voice set, build with `node pack.mjs --local-voices`. The local voices are Kokoro v1.0 recordings: bm_george, af_heart and am_michael. voices/lessons.json, voices/guild.json, voices/isles.json and voices/mentors.json map those clips to the game. narration.ts manages lesson playback and dialogue.ts handles NPC conversations.

Music starts with the first click or key press. Use the music note to adjust music or mute it. The speaker controls effects independently. Music settings persist across replays. All 33 quest themes in music.ts are synthesized locally with Web Audio. Each stage automatically plays its own theme, including while the music menu or a lesson is open. Starfall and later quests use individual palettes and landmarks in citadel.ts. The landing layouts, animated props and obstacle placements are in districts.ts. Run node test-crossings.mjs to check the paths through all 23 landings. Collect the third crystal to hear a short cadence and light up the bridge. Run node test-themes.mjs to check the scores and switching logic.

maps.ts defines the map geometry and obstacle footprints. scenery.ts paints and caches each 1024 × 576 background, then animates the water, smoke, butterflies, flags, gate and shrine. art.ts contains shared drawing helpers. characters.ts draws the knight and the three NPCs at two pixels per map unit. The dialogue and profile portraits use close-ups of those sprites.

The adventure rules live in play.ts, with input and rendering in display.ts. The editor supports complete single-file contracts without imports. Quest checks use sample inputs for feedback and are not proof of correctness for all inputs.
