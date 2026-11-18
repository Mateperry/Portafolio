// Genera public/og.png (1200x630), la imagen que se ve al compartir el enlace.
// Uso: npm run og  (córrelo si cambian el nombre o el titular).
// Usa los colores de src/styles/tokens.css (tema oscuro). La tipografía depende de las
// fuentes instaladas en la máquina; si no está Geist se usa una sans-serif del sistema.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUTPUT = fileURLToPath(new URL('../public/og.png', import.meta.url));

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="b1" cx="12%" cy="0%" r="60%">
      <stop offset="0" stop-color="rgb(148,102,255)" stop-opacity="0.45"/>
      <stop offset="1" stop-color="rgb(148,102,255)" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b2" cx="95%" cy="30%" r="55%">
      <stop offset="0" stop-color="rgb(94,211,234)" stop-opacity="0.35"/>
      <stop offset="1" stop-color="rgb(94,211,234)" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="b3" cx="50%" cy="110%" r="60%">
      <stop offset="0" stop-color="rgb(236,72,153)" stop-opacity="0.3"/>
      <stop offset="1" stop-color="rgb(236,72,153)" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="rgb(10,12,20)"/>
  <rect width="1200" height="630" fill="url(#b1)"/>
  <rect width="1200" height="630" fill="url(#b2)"/>
  <rect width="1200" height="630" fill="url(#b3)"/>
  <rect x="80" y="90" width="1040" height="450" rx="32" fill="rgba(18,21,31,0.6)" stroke="rgba(255,255,255,0.10)"/>
  <rect x="140" y="160" width="84" height="84" rx="42" fill="rgb(148,102,255)"/>
  <text x="182" y="214" text-anchor="middle" font-family="Geist Mono, Consolas, monospace" font-size="30" font-weight="600" fill="rgb(10,12,20)">MC</text>
  <text x="140" y="340" font-family="Geist, Segoe UI, Arial, sans-serif" font-size="76" font-weight="600" fill="rgb(232,234,242)">Mateo Castro</text>
  <text x="140" y="410" font-family="Geist, Segoe UI, Arial, sans-serif" font-size="40" font-weight="500" fill="rgb(148,102,255)">Desarrollador Full Stack</text>
  <text x="140" y="470" font-family="Geist Mono, Consolas, monospace" font-size="24" fill="rgb(154,161,181)">React · TypeScript · Node.js · Supabase · PostgreSQL</text>
</svg>`;

sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(OUTPUT)
  .then((info) => console.log(`og.png ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB`))
  .catch((error) => {
    console.error(`No se pudo generar og.png: ${error.message}`);
    process.exitCode = 1;
  });
