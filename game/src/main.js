// Boot the game: find the canvas, start the engine, and honour ?shot= for
// the dossier stills. Everything else lives in engine.js, art.js and puzzle.js.
import { createEngine } from './engine.js';

const canvas = document.getElementById('stage');
const engine = createEngine(canvas);
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot === 'start' || shot === 'play' || shot === 'end') engine.applyShot(shot);
engine.start();
