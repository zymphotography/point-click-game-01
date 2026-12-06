// The live game: mouse input, Wren's walk, the clock, and the three
// screenshot presets. It owns no puzzle rules — those live in puzzle.js —
// and no drawing — that lives in art.js. It just connects them.
import { CANVAS_WIDTH, SCENE_HEIGHT, WALK_SPEED, HOTSPOTS, ITEMS } from './config.js';
import { freshGame, useItemOn, touchHotspot, hotspotAt } from './puzzle.js';
import { drawScene } from './art.js';

const SATCHEL_TOP = SCENE_HEIGHT + 48;
const SATCHEL_LEFT = 880;
const SLOT_WIDTH = 128;
const SLOT_HEIGHT = 92;

function satchelSlotAt(game, x, y) {
  if (y < SATCHEL_TOP || y > SATCHEL_TOP + SLOT_HEIGHT) return null;
  const index = Math.floor((x - SATCHEL_LEFT) / SLOT_WIDTH);
  if (index < 0 || index >= game.satchel.length) return null;
  return game.satchel[index];
}

export function createEngine(canvas) {
  const ctx = canvas.getContext('2d');
  const game = freshGame();
  const view = { wrenX: 430, walking: false, hover: null, timeMs: 0 };
  let targetX = null;
  let pendingAction = null;
  let lastTick = performance.now();
  let startedAt = performance.now();
  let pausedSeconds = 0;

  function canvasPoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * 800,
    };
  }

  function arrive() {
    view.walking = false;
    targetX = null;
    const action = pendingAction;
    pendingAction = null;
    if (!action) return;
    if (action.item) useItemOn(game, action.item, action.hotspot);
    else touchHotspot(game, action.hotspot);
    game.selected = null;
  }

  function walkTo(spot, action) {
    targetX = spot.standX;
    pendingAction = action;
    view.walking = true;
  }

  function reset(newGame) {
    Object.assign(game, newGame);
    view.wrenX = 430;
    view.walking = false;
    targetX = null;
    pendingAction = null;
    startedAt = performance.now();
    pausedSeconds = 0;
  }

  // The three stills the dossier carries: start, mid-story, and the win.
  // Each one is a real game state, posed, never a drawing made for the shot.
  function applyShot(shot) {
    if (shot === 'start') {
      reset(freshGame());
      view.wrenX = 430;
      return;
    }
    if (shot === 'play') {
      const mid = freshGame();
      mid.step = 2;
      mid.drawerOpen = true;
      mid.moves = 4;
      mid.seconds = 96;
      mid.satchel = [ITEMS.oil.id, ITEMS.key.id, ITEMS.matches.id];
      mid.line = { speaker: 'WREN', text: 'The radio crackles a sea shanty. Somewhere, a sailor hums along.' };
      reset(mid);
      view.wrenX = 545;
      return;
    }
    if (shot === 'end') {
      const won = freshGame();
      won.step = 3;
      won.drawerOpen = true;
      won.moves = 4;
      won.seconds = 132;
      won.lit = true;
      won.won = true;
      won.satchel = [ITEMS.oil.id, ITEMS.key.id, ITEMS.matches.id];
      won.line = { speaker: 'WREN', text: 'The lamp catches — gold spills across the room!' };
      reset(won);
      view.wrenX = 800;
    }
  }

  function onMove(event) {
    const { x, y } = canvasPoint(event);
    view.hover = y < SCENE_HEIGHT ? hotspotAt(x, y) : null;
    canvas.style.cursor = view.hover || satchelSlotAt(game, x, y) ? 'pointer' : 'default';
  }

  function onClick(event) {
    const { x, y } = canvasPoint(event);
    if (game.won) {
      reset(freshGame());
      return;
    }
    if (y >= SCENE_HEIGHT) {
      const item = satchelSlotAt(game, x, y);
      if (item) game.selected = game.selected === item ? null : item;
      return;
    }
    const spot = hotspotAt(x, y);
    if (!spot) {
      game.selected = null;
      return;
    }
    walkTo(spot, { hotspot: spot.id, item: game.selected });
  }

  function tick(now) {
    const elapsed = Math.min((now - lastTick) / 1000, 0.1);
    lastTick = now;
    view.timeMs = now;
    if (!game.won) game.seconds = Math.floor((now - startedAt) / 1000) + pausedSeconds;
    if (view.walking && targetX !== null) {
      const gap = targetX - view.wrenX;
      const stride = WALK_SPEED * elapsed;
      if (Math.abs(gap) <= stride) {
        view.wrenX = targetX;
        arrive();
      } else {
        view.wrenX += Math.sign(gap) * stride;
      }
    }
    drawScene(ctx, game, view);
    requestAnimationFrame(tick);
  }

  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('mouseleave', () => {
    view.hover = null;
  });

  return { game, view, applyShot, start: () => requestAnimationFrame(tick) };
}

// A hotspot's walk target, exported for the tests.
export function standPointFor(spotId) {
  const spot = HOTSPOTS.find((h) => h.id === spotId);
  return spot ? { x: spot.standX, y: spot.standY } : null;
}
