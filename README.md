# Solidity Quest

Solidity Quest is a playable pixel-art RPG for learning Solidity. Walk through five regions, talk to voiced mentors, and write contracts that change the game world.

## Project guide

[CURRICULUM.md](CURRICULUM.md) lists all 27 topics and 81 coding exercises. [work/README.md](work/README.md) documents the controls, audio, lessons and build process.

## Play or develop

Double-click [the standalone game](outputs/Solidity%20Quest.html) for offline play. To work on the game, use a terminal at this folder's root with Node.js 22 and npm. This Windows copy already includes the installed development dependencies.

| Command | What it does |
| --- | --- |
| `npm run setup` | Reinstall the locked dependencies inside work if needed |
| `npm run build` | Rebuild the compiler worker and standalone game |
| `npm test` | Run the six project test suites after building |
| `npm start` | Serve this copy at [127.0.0.1 on port 4187](http://127.0.0.1:4187/) until Ctrl+C |

Use `npm.cmd` instead of `npm` if Windows PowerShell blocks npm.ps1. After an edit, rebuild and refresh the preview.

The original preview uses port 4186. Browser saves belong to the browser profile and site address. Port 4187 has independent progress. The handoff includes the game, source and development materials. Browser saves and chat transcripts stay outside the project.

## Additional materials

- **outputs** contains the playable game, character and landscape sheets, and combat animations.
- **art-preview** contains earlier visual studies, rendering helpers and optional voice production materials. The working game uses the finished recordings in **work/voices**.
- **history** contains the initial language-game concept. The design evolved into the Solidity curriculum described above.

The original project remains separate. Edits made here apply to this copy only.
