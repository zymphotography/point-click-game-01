// The puzzle heart of The Lamplighter's Last Night, as pure functions with no
// DOM and no canvas: the browser engine and the Node tests share this file.
//
// The story runs in four beats, tracked by `step`:
//   0  the lamp is dry and the drawer is locked
//   1  the wick has drunk the oil, still no spark
//   2  the drawer is open, the matches are in the satchel
//   3  the lamp is lit, the night is won
// Pip the cat, the radio and the window all answer differently as the steps
// pass, so the room remembers what Wren has done.

import { HOTSPOTS, ITEMS } from './config.js';

export const INTRO_LINE = {
  speaker: 'WREN',
  text: "Evening's coming, and the great lamp is dark. A storm is on the sea.",
};

export function freshGame() {
  return {
    step: 0,
    moves: 0,
    seconds: 0,
    lit: false,
    drawerOpen: false,
    satchel: [ITEMS.oil.id, ITEMS.key.id],
    selected: null,
    line: { ...INTRO_LINE },
    won: false,
  };
}

function say(game, speaker, text) {
  game.line = { speaker, text };
}

// Every wrong pairing gets its own refusal, so guessing is never silent.
const REFUSALS = {
  'oil:radio': 'Oil belongs in the lamp, not anywhere else.',
  'oil:window': 'The window is glass and dusk. Oil will not help it shine.',
  'oil:cat': 'Pip sniffs the tin, sneezes, and stalks off. Not dinner, then.',
  'oil:drawer': 'The drawer does not drink oil. It wants a key.',
  'key:lamp': 'The lamp has no keyhole. The key belongs to the drawer.',
  'key:radio': 'No keyhole on the radio. It plays fine without one.',
  'key:window': 'The window is already open to the sky. It needs no key.',
  'key:cat': 'Pip bats the key across the floorboards. Definitely not a toy.',
  'matches:radio': 'The radio is not a candle. Let us not burn the music.',
  'matches:window': 'I will not set fire to the sunset, however pretty it is.',
  'matches:cat': 'Pip sees the matchbox and hides under the desk. Fair enough.',
  'matches:drawer': 'The drawer is already open. The matches are mine now.',
};

// Pip remembers the story so far; his line changes with every step.
function catLine(step, lit) {
  if (lit) return 'Mrrp. Warm at last. I shall sleep in the light.';
  if (step === 2) return 'Mrrp. Matches! Strike one and the room will shine.';
  if (step === 1) return 'Mrrp. Oil smells like dinner. It is not dinner.';
  return 'Mrrp. The lamp is dark, and the dark is boring.';
}

function radioLine(lit) {
  return lit
    ? 'The shanty sounds brighter now the lamp is lit.'
    : 'The radio crackles a sea shanty. Somewhere, a sailor hums along.';
}

function windowLine(lit) {
  return lit
    ? 'The beam sweeps the waves. Every ship for miles will see it.'
    : 'Beyond the glass, the sea turns copper in the last light.';
}

// Use a satchel item on a hotspot. Returns true when the room changed.
export function useItemOn(game, itemId, hotspotId) {
  if (!game.satchel.includes(itemId)) return false;
  game.moves += 1;

  if (itemId === ITEMS.oil.id && hotspotId === 'lamp') {
    if (game.step === 0) {
      game.step = 1;
      say(game, 'WREN', 'The wick drinks the oil. Now it needs a spark.');
      return true;
    }
    say(game, 'WREN', 'The wick is oiled already. It needs a spark, not more oil.');
    return true;
  }
  if (itemId === ITEMS.key.id && hotspotId === 'drawer') {
    if (!game.drawerOpen) {
      game.drawerOpen = true;
      game.step = 2;
      game.satchel = [...game.satchel, ITEMS.matches.id];
      say(game, 'WREN', 'The key turns. Inside: a box of matches, dry as bone.');
      return true;
    }
    say(game, 'WREN', 'The drawer is open already. The key has done its work.');
    return true;
  }
  if (itemId === ITEMS.matches.id && hotspotId === 'lamp') {
    if (game.step === 2) {
      game.step = 3;
      game.lit = true;
      game.won = true;
      say(game, 'WREN', 'The lamp catches — gold spills across the room!');
      return true;
    }
    if (game.step === 1) say(game, 'WREN', 'The wick is oiled and waiting — but the matches are still locked in the drawer.');
    else say(game, 'WREN', 'Nothing to light yet. The wick is still dry.');
    return true;
  }

  const refusal = REFUSALS[`${itemId}:${hotspotId}`];
  say(game, 'WREN', refusal ?? 'That does nothing here.');
  return true;
}

// Touch a hotspot with empty hands.
export function touchHotspot(game, hotspotId) {
  game.moves += 1;
  switch (hotspotId) {
    case 'lamp': {
      if (game.lit) say(game, 'WREN', 'The lamp burns steady. The storm can come now.');
      else if (game.step === 2) say(game, 'WREN', 'The wick is oiled and the matches are in hand. One strike will do it.');
      else if (game.step === 1) say(game, 'WREN', 'The wick is oiled and waiting. It needs a spark.');
      else say(game, 'WREN', 'The wick is dry as old paper. It needs oil before anything else.');
      break;
    }
    case 'drawer': {
      if (game.drawerOpen) say(game, 'WREN', 'The drawer hangs open. The matches are already in my satchel.');
      else say(game, 'WREN', 'Locked tight. The brass key should fit.');
      break;
    }
    case 'radio':
      say(game, 'WREN', radioLine(game.lit));
      break;
    case 'window':
      say(game, 'WREN', windowLine(game.lit));
      break;
    case 'cat':
      say(game, 'PIP', catLine(game.step, game.lit));
      break;
    default:
      break;
  }
  return true;
}

export function hotspotAt(x, y) {
  return HOTSPOTS.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) ?? null;
}

// Run the whole story the right way, step by step. The tests play this.
export function playThrough() {
  const game = freshGame();
  touchHotspot(game, 'lamp');
  useItemOn(game, 'oil', 'lamp');
  touchHotspot(game, 'drawer');
  useItemOn(game, 'key', 'drawer');
  useItemOn(game, 'matches', 'lamp');
  return game;
}
