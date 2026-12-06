// Every picture in The Lamplighter's Last Night, drawn with canvas paths and
// gradients — no image files, no fonts from the network. One function per
// thing in the room, so the scene stays easy to read and to change.
import { CANVAS_WIDTH, CANVAS_HEIGHT, SCENE_HEIGHT, FLOOR_TOP, PALETTE, HOTSPOTS, ITEMS } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWallAndFloor(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
  sky.addColorStop(0, PALETTE.wallTop);
  sky.addColorStop(1, PALETTE.wallBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);

  ctx.fillStyle = PALETTE.floorLight;
  ctx.fillRect(0, FLOOR_TOP, CANVAS_WIDTH, SCENE_HEIGHT - FLOOR_TOP);
  ctx.strokeStyle = PALETTE.floorLine;
  ctx.lineWidth = 2;
  for (let i = 0; i <= 10; i += 1) {
    const x = i * 128;
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_TOP);
    ctx.lineTo(x - 40, SCENE_HEIGHT);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(0, FLOOR_TOP);
  ctx.lineTo(CANVAS_WIDTH, FLOOR_TOP);
  ctx.stroke();

  // Oval rug where Pip sleeps.
  ctx.fillStyle = PALETTE.rug;
  ctx.beginPath();
  ctx.ellipse(722, 585, 118, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.rugInner;
  ctx.beginPath();
  ctx.ellipse(722, 585, 88, 18, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBookshelf(ctx) {
  const x = 82;
  const y = 168;
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x, y, 108, 352);
  const spineColors = ['#a8442f', '#3f6b4f', '#4a6a9b', '#c9a13b', '#7a4a8a', '#2f7a7a', '#b06a2f'];
  for (let shelf = 0; shelf < 3; shelf += 1) {
    const sy = y + 14 + shelf * 112;
    for (let book = 0; book < 7; book += 1) {
      ctx.fillStyle = spineColors[(shelf * 3 + book) % spineColors.length];
      ctx.fillRect(x + 8 + book * 14, sy, 11, 92);
    }
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(x, sy + 92, 108, 8);
  }
}

function drawDesk(ctx, drawerOpen) {
  const x = 190;
  const y = 402;
  // Papers and an ink bottle on top.
  ctx.fillStyle = '#e8e0c8';
  ctx.save();
  ctx.translate(x + 42, y - 16);
  ctx.rotate(-0.06);
  ctx.fillRect(0, 0, 62, 26);
  ctx.restore();
  ctx.fillStyle = '#2f4a6b';
  ctx.fillRect(x + 130, y - 26, 16, 26);

  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y, 215, 118);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x, y, 215, 10);
  ctx.fillRect(x, y + 108, 215, 10);
  // Drawer face.
  ctx.fillStyle = drawerOpen ? '#241708' : '#8a5f39';
  ctx.fillRect(x + 14, y + 18, 187, 82);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 14, y + 18, 187, 82);
  if (drawerOpen) {
    // Three matches lying in the open drawer.
    for (let i = 0; i < 3; i += 1) {
      const mx = x + 44 + i * 52;
      ctx.strokeStyle = '#e8dcc0';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(mx, y + 58);
      ctx.lineTo(mx + 34, y + 58);
      ctx.stroke();
      ctx.fillStyle = '#c0392b';
      ctx.beginPath();
      ctx.arc(mx + 38, y + 58, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(x + 107, y + 59, 9, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWindow(ctx) {
  const cx = 600;
  const cy = 208;
  const r = 118;
  // Dusk sky inside the glass.
  const dusk = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  dusk.addColorStop(0, '#5b3a7a');
  dusk.addColorStop(0.55, '#c65f4a');
  dusk.addColorStop(0.75, '#e8a34e');
  dusk.addColorStop(1, '#2f5d8a');
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = dusk;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Setting sun and the copper sea.
  ctx.fillStyle = '#f7e3a1';
  ctx.beginPath();
  ctx.arc(cx + 18, cy + 52, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2f5d8a';
  ctx.fillRect(cx - r, cy + 62, r * 2, r - 62);
  ctx.strokeStyle = 'rgba(247,227,161,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(cx - 70 + i * 22, cy + 78 + i * 14);
    ctx.lineTo(cx - 10 + i * 22, cy + 78 + i * 14);
    ctx.stroke();
  }
  // Two gulls.
  ctx.strokeStyle = '#2b2340';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 62, cy - 42);
  ctx.quadraticCurveTo(cx - 52, cy - 50, cx - 42, cy - 42);
  ctx.quadraticCurveTo(cx - 32, cy - 50, cx - 22, cy - 42);
  ctx.stroke();
  ctx.restore();
  // Brass frame and crossbars.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

function drawRadio(ctx) {
  const x = 480;
  const y = 318;
  ctx.fillStyle = '#6e4526';
  roundRect(ctx, x, y, 150, 82, 10);
  ctx.fill();
  ctx.fillStyle = '#4a2c14';
  ctx.fillRect(x + 12, y + 14, 74, 54);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(x + 20, y + 24 + i * 12);
    ctx.lineTo(x + 78, y + 24 + i * 12);
    ctx.stroke();
  }
  // Tuning dial with a red needle.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.arc(x + 116, y + 40, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c0392b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 116, y + 40);
  ctx.lineTo(x + 126, y + 28);
  ctx.stroke();
  // Antenna.
  ctx.strokeStyle = '#c9c9c9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 128, y);
  ctx.lineTo(x + 168, y - 52);
  ctx.stroke();
}

function drawLamp(ctx, game) {
  const x = 838;
  const y = 150;
  // Brass base and cap.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x + 18, y + 330, 114, 50);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 8, y + 322, 134, 14);
  ctx.fillRect(x + 8, y - 8, 134, 16);
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 8);
  ctx.lineTo(x + 28, y - 30);
  ctx.lineTo(x + 122, y - 30);
  ctx.lineTo(x + 142, y - 8);
  ctx.closePath();
  ctx.fill();
  // Glass chamber.
  const glass = ctx.createLinearGradient(x, y, x + 150, y);
  if (game.lit) {
    glass.addColorStop(0, '#f7d774');
    glass.addColorStop(0.5, '#fbe9a8');
    glass.addColorStop(1, '#e8b84b');
  } else if (game.step >= 1) {
    glass.addColorStop(0, '#4a5a80');
    glass.addColorStop(0.5, '#5d6f94');
    glass.addColorStop(1, '#42527a');
  } else {
    glass.addColorStop(0, '#333f5e');
    glass.addColorStop(0.5, '#46587e');
    glass.addColorStop(1, '#2c3854');
  }
  ctx.fillStyle = glass;
  roundRect(ctx, x + 12, y + 8, 126, 314, 40);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  roundRect(ctx, x + 12, y + 8, 126, 314, 40);
  ctx.stroke();
  // The wick.
  ctx.fillStyle = game.lit ? '#3a2a12' : '#e8dcc0';
  ctx.fillRect(x + 70, y + 268, 10, 54);
  if (game.lit) {
    // Flame.
    ctx.fillStyle = '#ffdf6b';
    ctx.beginPath();
    ctx.moveTo(x + 75, y + 238);
    ctx.quadraticCurveTo(x + 58, y + 268, x + 75, y + 276);
    ctx.quadraticCurveTo(x + 92, y + 268, x + 75, y + 238);
    ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath();
    ctx.moveTo(x + 75, y + 252);
    ctx.quadraticCurveTo(x + 66, y + 270, x + 75, y + 274);
    ctx.quadraticCurveTo(x + 84, y + 270, x + 75, y + 252);
    ctx.fill();
  }
}

function drawLightBeam(ctx, game) {
  if (!game.lit) return;
  // Warm wash over the whole room.
  const wash = ctx.createRadialGradient(913, 310, 40, 913, 310, 620);
  wash.addColorStop(0, 'rgba(242,193,78,0.30)');
  wash.addColorStop(1, 'rgba(242,193,78,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);
  // A beam spilling from the round window down across the floorboards.
  ctx.save();
  ctx.globalAlpha = 0.4;
  ctx.fillStyle = '#f7d774';
  ctx.beginPath();
  ctx.moveTo(600, 208);
  ctx.lineTo(140, 640);
  ctx.lineTo(540, 640);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCat(ctx, game) {
  const cx = 722;
  const cy = 578;
  ctx.fillStyle = '#8d99ae';
  if (game.step >= 2) {
    // Sitting up, ears and tail proud.
    ctx.beginPath();
    ctx.ellipse(cx, cy + 8, 42, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 8, cy - 18, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 26, cy - 34);
    ctx.lineTo(cx - 20, cy - 52);
    ctx.lineTo(cx - 10, cy - 36);
    ctx.closePath();
    ctx.moveTo(cx + 6, cy - 36);
    ctx.lineTo(cx + 12, cy - 52);
    ctx.lineTo(cx + 20, cy - 34);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 38, cy + 6);
    ctx.quadraticCurveTo(cx + 66, cy - 6, cx + 60, cy - 34);
    ctx.quadraticCurveTo(cx + 72, cy - 8, cx + 44, cy + 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2b2b2b';
    ctx.beginPath();
    ctx.arc(cx - 16, cy - 20, 2.5, 0, Math.PI * 2);
    ctx.arc(cx, cy - 20, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d98a94';
    ctx.beginPath();
    ctx.arc(cx - 8, cy - 12, 3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Curled asleep on the rug.
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 52, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 38, cy - 4, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 52, cy - 18);
    ctx.lineTo(cx - 48, cy - 32);
    ctx.lineTo(cx - 38, cy - 20);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 44, cy + 2);
    ctx.quadraticCurveTo(cx + 70, cy - 10, cx + 62, cy - 28);
    ctx.quadraticCurveTo(cx + 74, cy - 8, cx + 50, cy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 40, cy - 2, 6, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
}

function drawWren(ctx, x, walking, timeMs) {
  const bob = walking ? Math.sin(timeMs / 90) * 3 : 0;
  const feetY = 500 + bob;
  // Legs and boots.
  ctx.fillStyle = '#2b2b33';
  ctx.fillRect(x - 12, feetY - 52, 9, 52);
  ctx.fillRect(x + 3, feetY - 52, 9, 52);
  // Yellow raincoat.
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.moveTo(x - 22, feetY - 52);
  ctx.lineTo(x + 22, feetY - 52);
  ctx.lineTo(x + 17, feetY - 128);
  ctx.lineTo(x - 17, feetY - 128);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(x - 2, feetY - 108, 3, 0, Math.PI * 2);
  ctx.arc(x - 2, feetY - 88, 3, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf.
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 16, feetY - 132, 32, 9);
  ctx.fillRect(x + 10, feetY - 124, 7, 22);
  // Head and green cap.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(x, feetY - 146, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3f6b4f';
  ctx.beginPath();
  ctx.arc(x, feetY - 150, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 15, feetY - 152, 30, 5);
  ctx.fillRect(x + 8, feetY - 152, 16, 5);
  ctx.fillStyle = '#2b2b2b';
  ctx.beginPath();
  ctx.arc(x + 6, feetY - 146, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawHotspotFrames(ctx, hover, timeMs) {
  const pulse = 0.55 + Math.sin(timeMs / 420) * 0.2;
  for (const spot of HOTSPOTS) {
    const active = hover && hover.id === spot.id;
    ctx.save();
    ctx.strokeStyle = active ? PALETTE.gold : `rgba(242,193,78,${pulse})`;
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash([8, 7]);
    roundRect(ctx, spot.x, spot.y, spot.w, spot.h, 12);
    ctx.stroke();
    ctx.restore();
    if (active) {
      ctx.font = '600 15px Georgia, serif';
      const label = spot.label;
      const tw = ctx.measureText(label).width;
      const lx = Math.min(Math.max(spot.x + spot.w / 2 - tw / 2 - 10, 8), CANVAS_WIDTH - tw - 20);
      ctx.fillStyle = 'rgba(23,26,46,0.92)';
      roundRect(ctx, lx, spot.y - 30, tw + 20, 24, 6);
      ctx.fill();
      ctx.fillStyle = PALETTE.gold;
      ctx.fillText(label, lx + 10, spot.y - 13);
    }
  }
}

function drawSatchelIcon(ctx, itemId, x, y) {
  if (itemId === ITEMS.oil.id) {
    ctx.fillStyle = '#c9ced6';
    roundRect(ctx, x + 12, y + 16, 30, 26, 4);
    ctx.fill();
    ctx.fillRect(x + 20, y + 8, 14, 10);
    ctx.fillStyle = '#8a8f99';
    ctx.beginPath();
    ctx.moveTo(x + 42, y + 24);
    ctx.lineTo(x + 56, y + 20);
    ctx.lineTo(x + 56, y + 34);
    ctx.lineTo(x + 42, y + 30);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === ITEMS.key.id) {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x + 24, y + 26, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 33, y + 30);
    ctx.lineTo(x + 56, y + 44);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 48, y + 40);
    ctx.lineTo(x + 52, y + 34);
    ctx.moveTo(x + 54, y + 44);
    ctx.lineTo(x + 58, y + 38);
    ctx.stroke();
  } else if (itemId === ITEMS.matches.id) {
    ctx.fillStyle = '#a8442f';
    ctx.fillRect(x + 12, y + 16, 44, 26);
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(x + 12, y + 16, 44, 8);
    ctx.strokeStyle = '#e8dcc0';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + 20 + i * 13, y + 34);
      ctx.lineTo(x + 20 + i * 13, y + 44);
      ctx.stroke();
    }
    ctx.fillStyle = '#c0392b';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(x + 20 + i * 13, y + 32, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawBottomBar(ctx, game, timeMs) {
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, SCENE_HEIGHT, CANVAS_WIDTH, CANVAS_HEIGHT - SCENE_HEIGHT);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, SCENE_HEIGHT, CANVAS_WIDTH, 2);

  // Dialogue, always one line on screen.
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText(game.line.speaker, 48, SCENE_HEIGHT + 34);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '24px Georgia, serif';
  wrapLine(ctx, game.line.text, 48, SCENE_HEIGHT + 72, 760, 30);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click a glowing thing to walk over. Click a satchel item, then click where it goes.', 48, SCENE_HEIGHT + 128);

  // Satchel slots on the right.
  ctx.fillStyle = PALETTE.brass;
  ctx.font = '700 13px Georgia, serif';
  ctx.fillText('SATCHEL', 880, SCENE_HEIGHT + 34);
  game.satchel.forEach((itemId, i) => {
    const sx = 880 + i * 128;
    const sy = SCENE_HEIGHT + 48;
    const chosen = game.selected === itemId;
    ctx.fillStyle = chosen ? 'rgba(242,193,78,0.18)' : 'rgba(255,255,255,0.05)';
    roundRect(ctx, sx, sy, 112, 92, 10);
    ctx.fill();
    ctx.strokeStyle = chosen ? PALETTE.gold : '#3a4066';
    ctx.lineWidth = chosen ? 3 : 1.5;
    roundRect(ctx, sx, sy, 112, 92, 10);
    ctx.stroke();
    drawSatchelIcon(ctx, itemId, sx + 22, sy + 6);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = '15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[itemId].name, sx + 56, sy + 78);
    ctx.textAlign = 'left';
  });
}

function wrapLine(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, cy);
}

function drawTitleAndMoves(ctx, game) {
  ctx.fillStyle = 'rgba(10,12,26,0.55)';
  roundRect(ctx, 40, 36, 330, 40, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '700 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("The Lamplighter's Last Night", 205, 62);
  ctx.fillStyle = 'rgba(10,12,26,0.55)';
  roundRect(ctx, 1000, 36, 170, 40, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 17px Georgia, serif';
  ctx.fillText(`Moves: ${game.moves}`, 1085, 62);
  ctx.textAlign = 'left';
}

function drawWinPanel(ctx, game) {
  ctx.fillStyle = 'rgba(10,12,26,0.55)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, SCENE_HEIGHT);
  // The beam and the lamp's warmth sit on top of the dim, under the panel.
  drawLightBeam(ctx, game);
  const px = 330;
  const py = 170;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, px, py, 620, 300, 18);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  roundRect(ctx, px, py, 620, 300, 18);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '700 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The light is back!', CANVAS_WIDTH / 2, py + 78);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '21px Georgia, serif';
  ctx.fillText('The storm can come now. The lamp is lit, and so', CANVAS_WIDTH / 2, py + 132);
  ctx.fillText('is the room.', CANVAS_WIDTH / 2, py + 164);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText(`Lit in ${game.moves} moves · ${formatTime(game.seconds)}`, CANVAS_WIDTH / 2, py + 216);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Click anywhere to light it again', CANVAS_WIDTH / 2, py + 258);
  ctx.textAlign = 'left';
}

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

// Draw one frame. `view` carries the live game plus the engine's own state:
// where Wren is standing, what the mouse is over, and the clock.
export function drawScene(ctx, game, view) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawWallAndFloor(ctx);
  drawBookshelf(ctx);
  drawDesk(ctx, game.drawerOpen);
  drawWindow(ctx);
  drawRadio(ctx);
  drawLamp(ctx, game);
  drawCat(ctx, game);
  drawWren(ctx, view.wrenX, view.walking, view.timeMs);
  drawHotspotFrames(ctx, view.hover, view.timeMs);
  drawTitleAndMoves(ctx, game);
  drawBottomBar(ctx, game, view.timeMs);
  if (game.won) drawWinPanel(ctx, game);
}
