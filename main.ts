// The Lamplighter's Last Night — the program that hands the entry in.
// Node 22, standard library only. It copies game/ and screenshots/ from
// beside this file into /output (or MAKEFUN_OUTPUT_DIR outside the grader)
// and writes /output/dossier.json with the vendored make.fun library, which
// the judge reads. Run it locally first:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's caps for this competition: the dossier text cap shapes the
// bytes; the rest refuse an entry the scorer would refuse anyway.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log(`dossier.json written to ${outDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written:\n${explainRefusal(outDir, err)}`);
  process.exitCode = 1;
}

// A short, plain-English report of why buildDossier refused, naming each
// file over a cap. buildDossier stops at the first problem it meets; this
// walk lists every problem in one pass so a fix does not need re-running.
function explainRefusal(dir, err) {
  const lines = [`  buildDossier stopped at: ${err.message}`];
  const gameDir = join(dir, 'game');
  if (!existsSync(gameDir)) {
    lines.push('  game/ is missing (the playable game, with index.html at its root)');
  } else {
    let entries = 0;
    let bytes = 0;
    const queue = [gameDir];
    while (queue.length > 0) {
      const current = queue.pop();
      for (const entry of readdirSync(current, { withFileTypes: true })) {
        const full = join(current, entry.name);
        entries += 1;
        if (entry.isDirectory()) queue.push(full);
        else if (entry.isFile()) bytes += lstatSync(full).size;
        else lines.push(`  dossier: ${full} is a link or special file, not a plain file`);
      }
    }
    if (entries > caps.game_max_files) lines.push(`  dossier cap: game/ has ${entries} entries (max ${caps.game_max_files})`);
    if (bytes > caps.game_max_bytes) lines.push(`  dossier cap: game/ is ${bytes} bytes (max ${caps.game_max_bytes})`);
    const index = join(gameDir, 'index.html');
    if (!existsSync(index)) lines.push('  dossier: game/index.html is missing');
    else if (lstatSync(index).size > 1048576) lines.push('  dossier cap: game/index.html is over 1 MiB');
  }
  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) {
    lines.push('  dossier: screenshots/ is missing');
  } else {
    const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort();
    if (shots.length === 0) lines.push('  dossier: screenshots/ holds no image');
    if (shots.length > DOSSIER_MAX_IMAGES) lines.push(`  dossier cap: screenshots/ has ${shots.length} files (max ${DOSSIER_MAX_IMAGES})`);
    for (const name of shots) {
      const full = join(shotsDir, name);
      const size = lstatSync(full).size;
      if (size > DOSSIER_MAX_BYTES) lines.push(`  dossier cap: screenshots/${name} is ${size} bytes (max ${DOSSIER_MAX_BYTES})`);
      const head = readFileSync(full).subarray(0, 3);
      const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
      const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpeg) lines.push(`  dossier: screenshots/${name} is neither a PNG nor a JPEG`);
    }
  }
  return lines.join('\n');
}
