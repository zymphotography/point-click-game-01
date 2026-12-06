# The Lamplighter's Last Night

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/zymphotography/point-click-game-01/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/zymphotography/point-click-game-01/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A hand-drawn point-and-click puzzle game. Young lamplighter Wren must light
the great lamp of the lighthouse before the storm reaches the sea — but the
wick is dry, the drawer with the matches is locked, and Pip the cat has
opinions about every step.

## How to play

Run `node serve.ts`, then open http://localhost:8080 in a desktop browser.

- Click a glowing hotspot to walk over to it. Wren walks there first, then
  the interaction happens.
- Click a satchel item, then click where it goes. Click empty floor to put
  the item away.
- Four beats, in story order: oil the wick, unlock the drawer with the brass
  key, take the matches, strike the lamp.
- Pip the cat, the old radio and the round window all answer differently as
  the story moves on — the room remembers what you did.

## The build

- `game/` — the playable game as static files: `index.html` plus ES modules
  under `src/` (`puzzle.js` is the pure state machine, `art.js` draws the
  room by hand, `engine.js` walks Wren and runs the clock).
- `main.ts` — the program that hands the entry in: it copies `game/` and
  `screenshots/` to `/output` and writes `dossier.json`.
- `tests/` — Node logic tests for the puzzle chain (`node --test tests/puzzle.test.js`).
- `screenshots/` — three real renders of the game: the opening, mid-story,
  and the lit lamp.

An entry for the [make.fun "Make the best point and click game" bounty](https://make.fun/c/best-point-and-click-game-20261206-2000).
