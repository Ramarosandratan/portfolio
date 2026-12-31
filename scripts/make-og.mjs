// Fabrique public/og-image.png (1200 x 630), l'image affichée quand le site est partagé.
// À relancer seulement si le titre ou les couleurs changent : npm run og
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="a" cx="15%" cy="10%" r="70%"><stop offset="0" stop-color="#8a3ffc" stop-opacity=".85"/><stop offset="1" stop-color="#8a3ffc" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="95%" cy="25%" r="60%"><stop offset="0" stop-color="#ff4fa3" stop-opacity=".7"/><stop offset="1" stop-color="#ff4fa3" stop-opacity="0"/></radialGradient>
    <radialGradient id="c" cx="50%" cy="110%" r="60%"><stop offset="0" stop-color="#3d7bff" stop-opacity=".6"/><stop offset="1" stop-color="#3d7bff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0514"/>
  <rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/><rect width="1200" height="630" fill="url(#c)"/>
  <g font-family="Segoe UI, Arial, sans-serif" font-weight="700">
    <text x="80" y="250" font-size="104" fill="#dcc4ff" letter-spacing="-3">Rinasoa</text>
    <text x="80" y="360" font-size="104" fill="#ffffff" letter-spacing="-3">Ramarosandratana</text>
    <text x="80" y="450" font-size="42" fill="#f1ecff">Développeur Full Stack</text>
    <text x="80" y="510" font-size="36" fill="#dcc4ff" font-weight="600">Python / Java / Angular</text>
    <text x="80" y="575" font-size="26" fill="#f1ecff" font-weight="400" opacity=".8">Antananarivo, Madagascar</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
console.log('public/og-image.png écrit');
