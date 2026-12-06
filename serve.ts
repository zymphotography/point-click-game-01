// Serve this entry's game/ folder at http://localhost:8080 for play-testing
// and screenshots. Plain static files, nothing else, no directory listing.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), 'game');
const mime = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
]);

createServer((req, res) => {
  const cleaned = decodeURIComponent((req.url ?? '/').split('?')[0] || '/');
  let target = resolve(root, `.${cleaned}`);
  if (extname(target) === '') target = join(target, 'index.html');
  if (!target.startsWith(root) || !existsSync(target) || !statSync(target).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found\n');
    return;
  }
  const file = target;
  res.writeHead(200, { 'content-type': mime.get(extname(file)) ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(8080, () => console.log('Serving game/ at http://localhost:8080'));
