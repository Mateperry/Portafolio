// Genera public/sitemap.xml con las rutas públicas y los slugs de proyectos.
// Uso: npm run sitemap  (córrelo cuando agregues un proyecto o cambies el dominio).
import { readFile, writeFile } from 'node:fs/promises';

const SITE_FILE = new URL('../src/data/site.ts', import.meta.url);
const PROJECTS_FILE = new URL('../src/data/projects.ts', import.meta.url);
const OUTPUT = new URL('../public/sitemap.xml', import.meta.url);

const STATIC_ROUTES = ['/', '/proyectos', '/sobremi', '/contacto'];

async function main() {
  const site = await readFile(SITE_FILE, 'utf8');
  const projects = await readFile(PROJECTS_FILE, 'utf8');

  const siteUrl = site.match(/SITE_URL\s*=\s*"([^"]+)"/)?.[1];
  if (!siteUrl) throw new Error('No se encontró SITE_URL en src/data/site.ts');

  const slugs = [...projects.matchAll(/^\s{4}slug:\s*"([a-z0-9-]+)"/gm)].map((match) => match[1]);
  if (slugs.length === 0) throw new Error('No se encontraron slugs en src/data/projects.ts');

  const urls = [...STATIC_ROUTES, ...slugs.map((slug) => `/proyecto/${slug}`)];
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((path) => `  <url><loc>${siteUrl}${path === '/' ? '/' : path}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  await writeFile(OUTPUT, xml, 'utf8');
  console.log(`sitemap.xml con ${urls.length} rutas`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
