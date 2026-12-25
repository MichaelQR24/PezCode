/**
 * Prepara las imágenes de síntomas de Diagnóstico a partir de originales creados con IA.
 *
 * Uso: node scripts/optimize-symptom-images.js <carpeta-con-{señal}.png>
 * Recorta 1 % por lado para quitar el borde de la captura, genera `public/images/diagnostico/{señal}-{ancho}.webp`
 * y conserva la etiqueta IPTC de imagen creada con IA.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { AI_XMP } = require('./optimize-species-images');

const OUTPUT_DIR = path.resolve(__dirname, '..', 'public', 'images', 'diagnostico');
const VARIANTS = [{ width: 880, quality: 80 }, { width: 440, quality: 78 }];
const TRIM = 0.01;

async function main(inputDir) {
  if (!inputDir) throw new Error('Falta la carpeta con los originales.');
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const files = fs.readdirSync(inputDir).filter((file) => file.endsWith('.png'));
  for (const file of files) {
    const source = path.join(inputDir, file);
    const { width, height } = await sharp(source).metadata();
    const left = Math.ceil(width * TRIM);
    const top = Math.ceil(height * TRIM);
    const area = { left, top, width: width - left * 2, height: height - top * 2 };
    for (const variant of VARIANTS) {
      const target = path.join(OUTPUT_DIR, `${path.parse(file).name}-${variant.width}.webp`);
      await sharp(source).extract(area).resize(variant.width, Math.round((variant.width * 9) / 16)).webp({ quality: variant.quality, effort: 5 }).withXmp(AI_XMP).toFile(target);
    }
  }
  console.log(`${files.length} imágenes preparadas en ${OUTPUT_DIR}`);
}

main(process.argv[2]).catch((error) => {
  console.error(error.message);
  process.exit(1);
});
