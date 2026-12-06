// Shared constants for The Lamplighter's Last Night: canvas size, palette,
// hotspot geometry and the satchel items. Nothing here touches the DOM, so the
// puzzle logic can import it in Node for tests as well as in the browser.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 800;

// The scene is 640 tall; the bottom 160 pixels are the dialogue + satchel bar.
export const SCENE_HEIGHT = 640;
export const FLOOR_TOP = 520;

export const PALETTE = {
  wallTop: '#232a55',
  wallBottom: '#3a3f6e',
  floorLight: '#6b4a2f',
  floorDark: '#54371f',
  floorLine: '#402917',
  wood: '#7a5233',
  woodDark: '#5d3d24',
  brass: '#d9a441',
  brassDark: '#a67c2e',
  glassDark: '#3c4a6b',
  rug: '#8e2f3c',
  rugInner: '#b04a5a',
  ink: '#e9e4d8',
  muted: '#9aa0b8',
  gold: '#f2c14e',
  panel: '#171a2e',
  panelEdge: '#2c3152',
};

// Where Wren stands when she walks to a hotspot (canvas coordinates).
export const HOTSPOTS = [
  { id: 'lamp', label: 'Great Lamp', x: 838, y: 150, w: 150, h: 380, standX: 800, standY: 500 },
  { id: 'drawer', label: 'Desk Drawer', x: 190, y: 400, w: 215, h: 118, standX: 300, standY: 500 },
  { id: 'radio', label: 'Old Radio', x: 480, y: 318, w: 150, h: 82, standX: 555, standY: 500 },
  { id: 'window', label: 'Round Window', x: 470, y: 88, w: 260, h: 240, standX: 600, standY: 500 },
  { id: 'cat', label: 'Pip the Cat', x: 640, y: 520, w: 165, h: 72, standX: 720, standY: 500 },
];

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil Tin' },
  key: { id: 'key', name: 'Brass Key' },
  matches: { id: 'matches', name: 'Matches' },
};

// Wren's walk speed in canvas pixels per second.
export const WALK_SPEED = 260;
