// Convierte las imágenes de una carpeta a WebP (máx. 1600 px de ancho, calidad 80).
// Uso: npm run images:optimize -- <carpeta-entrada> <carpeta-salida> [--widths=640,1280]
// Se corre a mano; no forma parte del build.
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SUPPORTED = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);
const MAX_WIDTH = 1600;
const QUALITY = 80;

const [inputDir, outputDir, ...flags] = process.argv.slice(2);

if (!inputDir || !outputDir) {
  console.error('Uso: npm run images:optimize -- <carpeta-entrada> <carpeta-salida> [--widths=640,1280]');
  process.exit(1);
}

const widthsFlag = flags.find((flag) => flag.startsWith('--widths='));
const extraWidths = widthsFlag
  ? widthsFlag
      .slice('--widths='.length)
      .split(',')
      .map(Number)
      .filter((width) => Number.isInteger(width) && width > 0)
  : [];

const formatKb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

async function convert(source, target, width) {
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(target);
  return (await stat(target)).size;
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  const files = (await readdir(inputDir)).filter((file) =>
    SUPPORTED.has(path.extname(file).toLowerCase()),
  );

  if (files.length === 0) {
    console.log(`No hay imágenes compatibles en ${inputDir}`);
    return;
  }

  for (const file of files) {
    const source = path.join(inputDir, file);
    const name = path.parse(file).name;
    const before = (await stat(source)).size;

    try {
      const after = await convert(source, path.join(outputDir, `${name}.webp`), MAX_WIDTH);
      console.log(`${file}: ${formatKb(before)} -> ${name}.webp ${formatKb(after)}`);

      for (const width of extraWidths) {
        const size = await convert(source, path.join(outputDir, `${name}-${width}.webp`), width);
        console.log(`  ${name}-${width}.webp ${formatKb(size)}`);
      }
    } catch (error) {
      console.error(`No se pudo convertir ${file}: ${error.message}`);
      process.exitCode = 1;
    }
  }
}

main();
