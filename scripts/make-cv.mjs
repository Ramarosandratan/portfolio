// Fabrique les quatre PDF du CV à partir du site construit : la version numérique (/cv/, /en/cv/)
// et la version papier (/cv/print/, /en/cv/print/).
// Usage : npm run cv   (construit le site, imprime les PDF dans public/, puis reconstruit)
// Il faut Edge ou Chrome sur le poste ; la variable BROWSER permet d'indiquer un autre chemin.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { extname, join, resolve } from 'node:path';

const DIST = 'dist';
const BASE = '/portfolio';
const JOBS = [
  { page: '/cv/', out: 'public/CV_RAMAROSANDRATANA_FullStack.pdf' },
  { page: '/en/cv/', out: 'public/CV_RAMAROSANDRATANA_FullStack_EN.pdf' },
  { page: '/cv/print/', out: 'public/CV_RAMAROSANDRATANA_FullStack_Papier.pdf' },
  { page: '/en/cv/print/', out: 'public/CV_RAMAROSANDRATANA_FullStack_Paper_EN.pdf' },
];
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };

const browser = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('Aucun navigateur trouvé : indiquez son chemin dans la variable BROWSER.');
if (!existsSync(join(DIST, 'cv', 'index.html'))) throw new Error('Site non construit : lancez d’abord « npm run build ».');

// Petit serveur local, le temps d'imprimer : il sert dist/ sous /portfolio, comme GitHub Pages.
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.startsWith(BASE)) return res.writeHead(404).end();
  path = path.slice(BASE.length) || '/';
  if (path.endsWith('/')) path += 'index.html';
  const file = resolve(DIST, '.' + path);
  if (!file.startsWith(resolve(DIST))) return res.writeHead(403).end();
  try {
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const { port } = server.address();

// Un mot en argument limite la fabrication aux pages qui le contiennent : « node scripts/make-cv.mjs print ».
const only = process.argv[2];
for (const { page, out } of JOBS.filter((j) => !only || j.page.includes(only))) {
  await new Promise((ok, ko) =>
    execFile(
      browser,
      ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${resolve(out)}`, `http://127.0.0.1:${port}${BASE}${page}`],
      (err) => (err ? ko(err) : ok()),
    ),
  );
  console.log(`${out} écrit`);
}
server.close();
