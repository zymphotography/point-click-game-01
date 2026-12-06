// Logic tests for the puzzle state machine. Run with: node --test tests/
// They import the same pure functions the browser game uses — no DOM, no canvas.
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { freshGame, useItemOn, touchHotspot, hotspotAt, playThrough } from '../game/src/puzzle.js';

describe('fresh game', () => {
  it('opens with oil and key, two moves to nothing, and the intro line', () => {
    const game = freshGame();
    assert.deepEqual(game.satchel, ['oil', 'key']);
    assert.equal(game.step, 0);
    assert.equal(game.moves, 0);
    assert.equal(game.lit, false);
    assert.equal(game.drawerOpen, false);
    assert.match(game.line.text, /great lamp is dark/);
  });
});

describe('the four-beat puzzle chain', () => {
  it('a dry lamp asks for oil before anything else', () => {
    const game = freshGame();
    touchHotspot(game, 'lamp');
    assert.match(game.line.text, /dry as old paper/);
    assert.equal(game.moves, 1);
  });

  it('oil on the lamp moves the story to step 1', () => {
    const game = freshGame();
    useItemOn(game, 'oil', 'lamp');
    assert.equal(game.step, 1);
    assert.match(game.line.text, /drinks the oil/);
  });

  it('a locked drawer asks for the key', () => {
    const game = freshGame();
    touchHotspot(game, 'drawer');
    assert.match(game.line.text, /brass key should fit/);
  });

  it('the key opens the drawer and the matches join the satchel', () => {
    const game = freshGame();
    useItemOn(game, 'key', 'drawer');
    assert.equal(game.drawerOpen, true);
    assert.equal(game.step, 2);
    assert.deepEqual(game.satchel, ['oil', 'key', 'matches']);
    assert.match(game.line.text, /box of matches/);
  });

  it('matches on the oiled lamp light it and win the game', () => {
    const game = playThrough();
    assert.equal(game.step, 3);
    assert.equal(game.lit, true);
    assert.equal(game.won, true);
    assert.equal(game.moves, 5);
    assert.match(game.line.text, /lamp catches/);
  });
});

describe('wrong pairings', () => {
  it('oil on the radio is refused with its own line', () => {
    const game = freshGame();
    useItemOn(game, 'oil', 'radio');
    assert.match(game.line.text, /belongs in the lamp/);
    assert.equal(game.step, 0);
  });

  it('the key does not belong in the lamp', () => {
    const game = freshGame();
    useItemOn(game, 'key', 'lamp');
    assert.match(game.line.text, /no keyhole/);
  });

  it('an item the satchel does not hold changes nothing', () => {
    const game = freshGame();
    const changed = useItemOn(game, 'matches', 'lamp');
    assert.equal(changed, false);
    assert.equal(game.moves, 0);
  });

  it('matches on the lamp before the drawer is open say where they are', () => {
    const game = freshGame();
    useItemOn(game, 'oil', 'lamp');
    game.satchel = [...game.satchel, 'matches'];
    useItemOn(game, 'matches', 'lamp');
    assert.match(game.line.text, /locked in the drawer/);
    assert.equal(game.lit, false);
  });
});

describe('the room remembers', () => {
  it('Pip the cat answers differently at each step', () => {
    const game = freshGame();
    touchHotspot(game, 'cat');
    const first = game.line.text;
    useItemOn(game, 'oil', 'lamp');
    touchHotspot(game, 'cat');
    assert.notEqual(game.line.text, first);
    useItemOn(game, 'key', 'drawer');
    touchHotspot(game, 'cat');
    assert.match(game.line.text, /Matches!/);
  });

  it('the radio and the window change their lines once the lamp is lit', () => {
    const game = freshGame();
    touchHotspot(game, 'radio');
    const darkRadio = game.line.text;
    const lit = playThrough();
    touchHotspot(lit, 'radio');
    assert.notEqual(lit.line.text, darkRadio);
    assert.match(lit.line.text, /brighter/);
    touchHotspot(lit, 'window');
    assert.match(lit.line.text, /beam sweeps/);
  });
});

describe('hotspot hit-testing', () => {
  it('finds the lamp by a point inside it and nothing outside the room', () => {
    assert.equal(hotspotAt(900, 300).id, 'lamp');
    assert.equal(hotspotAt(300, 450).id, 'drawer');
    assert.equal(hotspotAt(600, 200).id, 'window');
    assert.equal(hotspotAt(10, 10), null);
  });
});
