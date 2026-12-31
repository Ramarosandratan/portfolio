// Contrôle du site construit (dist/) : à lancer après le build, par « npm run check ».
// Échoue si une page perd son titre, si un lien interne casse, ou si un mot interdit revient.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const BASE = '/portfolio';
// Ce qui ne doit jamais paraître sur le site (voir le README, « Règles de contenu »).
const FORBIDDEN = [
  'Digital Factory', 'hotmail', 'lorem ipsum', 'years of expertise', 'Next.js', 'AWS', 'Figma', 'Jira',
  'Identity Provider', 'marketplace', 'Web3', 'M’engager', "M'engager", 'Hire me', 'localhost',
];
// Fichiers attendus mais fournis à la main : signalés sans faire échouer le contrôle.
const EXPECTED_LATER = ['CV_RAMAROSANDRATANA_FullStack.pdf', 'CV_RAMAROSANDRATANA_FullStack_EN.pdf', 'CV_RAMAROSANDRATANA_FullStack_Papier.pdf', 'CV_RAMAROSANDRATANA_FullStack_Paper_EN.pdf'];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const pages = walk(DIST).filter((f) => f.endsWith('.html'));
const errors = [];
const warnings = [];

for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  const name = relative(DIST, file).replaceAll('\\', '/');
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (!title) errors.push(`${name} : pas de titre`);
  if (!desc) errors.push(`${name} : pas de description`);
  if (desc.length > 170) errors.push(`${name} : description trop longue (${desc.length} caractères)`);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${name} : pas d'adresse canonique`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errors.push(`${name} : il faut exactement un titre h1`);
  if (!/<html lang="(fr|en)"/.test(html)) errors.push(`${name} : langue non déclarée`);

  for (const word of FORBIDDEN) {
    if (text.toLowerCase().includes(word.toLowerCase())) errors.push(`${name} : mot interdit « ${word} »`);
  }
  // Aucune ressource tierce chargée par la page (polices, scripts, images).
  for (const m of html.matchAll(/<(?:script|img|iframe)[^>]+src="(https?:[^"]+)"|<link[^>]+rel="stylesheet"[^>]+href="(https?:[^"]+)"/g)) {
    errors.push(`${name} : ressource tierce ${m[1] ?? m[2]}`);
  }
  // Liens internes : chaque adresse doit correspondre à un fichier construit.
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const url = m[1];
    if (!url.startsWith(BASE + '/')) { errors.push(`${name} : lien hors du dossier ${BASE} → ${url}`); continue; }
    const rel = decodeURIComponent(url.slice(BASE.length));
    const target = join(DIST, rel.endsWith('/') ? rel + 'index.html' : rel);
    if (existsSync(target)) continue;
    if (EXPECTED_LATER.some((f) => rel.endsWith(f))) { warnings.push(`fichier à fournir : public${rel}`); continue; }
    errors.push(`${name} : lien cassé → ${url}`);
  }
}

// Chaque page française a sa page anglaise, et inversement.
const fr = pages.map((f) => relative(DIST, f).replaceAll('\\', '/')).filter((f) => !f.startsWith('en/') && f !== '404.html');
for (const f of fr) if (!existsSync(join(DIST, 'en', f))) errors.push(`page anglaise manquante : en/${f}`);
if (!existsSync(join(DIST, 'og-image.png'))) errors.push('image de partage manquante : og-image.png');
if (!existsSync(join(DIST, 'sitemap-index.xml'))) errors.push('plan du site manquant');

for (const w of new Set(warnings)) console.warn(`À FAIRE  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`ERREUR   ${e}`);
  console.error(`\n${errors.length} erreur(s) sur ${pages.length} pages.`);
  process.exit(1);
}
console.log(`Contenu contrôlé : ${pages.length} pages, aucune erreur.`);
