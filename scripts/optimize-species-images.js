/**
 * PezCode — Herramienta Reutilizable de Optimización e Ingesta de Imágenes Estáticas (Fase 24)
 *
 * Reutiliza `sharp` ya presente en node_modules (cero dependencias adicionales).
 * Genera 3 variantes WebP optimizadas por especie dentro de `public/images/species/`:
 *   - hero: 800px max width (WebP q=82) -> cubre presets `hero` (800) y `heroMobile` (640)
 *   - card: 440px max width (WebP q=80) -> cubre presets `card` (440) y `thumbnail` (360)
 *   - mini: 160px max width (WebP q=78) -> cubre preset `mini` (160)
 *
 * Modos de uso:
 *   node scripts/optimize-species-images.js --status
 *   node scripts/optimize-species-images.js --input <carpeta-con-originales> [--force]
 *   node scripts/optimize-species-images.js --species <speciesId> --file <ruta-imagen> [--force]
 *   (añadir --ai si los originales se crearon con IA: marca `aiGenerated` y conserva la etiqueta IPTC en los WebP)
 *   node scripts/optimize-species-images.js --self-test   (prueba determinista en os.tmpdir sin tocar public/)
 */
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const sharp = require('sharp');
sharp.cache(false);

const ROOT_DIR = path.resolve(__dirname, '..');
const BACKUP_FILE = path.join(ROOT_DIR, 'scripts', 'fish-data-backup.json');
const SHORT_VARIETIES_FILE = path.join(ROOT_DIR, 'scripts', 'short-varieties.json');
const DEFAULT_OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images', 'species');
const DEFAULT_MANIFEST_FILE = path.join(ROOT_DIR, 'lib', 'localImageManifest.ts');

const VARIANTS = [
  { name: 'hero', width: 800, quality: 82 },
  { name: 'card', width: 440, quality: 80 },
  { name: 'mini', width: 160, quality: 78 },
];

// Metadato IPTC DigitalSourceType con el que se identifica una imagen creada con IA.
const AI_XMP = `<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/" Iptc4xmpExt:DigitalSourceType="http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"/></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`;

const SUPPORTED_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.tiff']);

function extractPublicIdStem(cloudinaryUrl) {
  if (!cloudinaryUrl || typeof cloudinaryUrl !== 'string') return '';
  const uploadToken = '/upload/';
  const idx = cloudinaryUrl.indexOf(uploadToken);
  if (idx === -1) return '';
  let rest = cloudinaryUrl.slice(idx + uploadToken.length);
  const vMatch = rest.match(/(?:^|\/)v\d+\/(.+)$/);
  if (vMatch) {
    rest = vMatch[1];
  } else {
    const segs = rest.split('/');
    const nonTransformIdx = segs.findIndex(s => !/^[a-z]{1,4}_|^(f_auto|q_auto)/i.test(s));
    rest = nonTransformIdx !== -1 ? segs.slice(nonTransformIdx).join('/') : segs[segs.length - 1];
  }
  return rest.replace(/\.[^.\/]+$/, '').toLowerCase();
}

function loadCanonicalCatalog() {
  const raw = JSON.parse(fs.readFileSync(BACKUP_FILE, 'utf8'));
  const fichas = raw.map(f => ({
    id: String(f.id).trim(),
    title: String(f.title || f.id).trim(),
    image: String(f.image || '').trim(),
    publicId: extractPublicIdStem(f.image || ''),
  }));
  // Las variedades breves solo tienen imagen local: nunca estuvieron en Cloudinary.
  const shortVarieties = JSON.parse(fs.readFileSync(SHORT_VARIETIES_FILE, 'utf8'))
    .map(v => ({ id: v.id, title: v.name, image: '', publicId: '' }));
  return [...fichas, ...shortVarieties];
}

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function parseManifestAvailability(manifestPath) {
  const existing = {};
  if (!fs.existsSync(manifestPath)) return existing;
  const content = fs.readFileSync(manifestPath, 'utf8');
  const entryRegex = /['"]([a-z0-9-]+)['"]\s*:\s*\{([\s\S]*?)\n\s*\},?/g;
  let m;
  while ((m = entryRegex.exec(content)) !== null) {
    const id = m[1];
    const body = m[2];
    const availMatch = body.match(/available:\s*(true|false)/);
    const hashMatch = body.match(/sourceHash:\s*['"]([a-f0-9]+)['"]/);
    if (availMatch) {
      existing[id] = {
        available: availMatch[1] === 'true',
        sourceHash: hashMatch ? hashMatch[1] : undefined,
        aiGenerated: /aiGenerated:\s*true/.test(body),
      };
    }
  }
  return existing;
}

function writeManifestFile(manifestPath, catalog, stateById) {
  const lines = [
    '/**',
    ' * Manifiesto centralizado de imágenes estáticas locales de especies (Cloudflare Pages).',
    ' * Actualizado automáticamente por `scripts/optimize-species-images.js`.',
    ' * Solo marca `available: true` cuando las 3 variantes WebP verificadas existen en `public/images/species/`.',
    ' */',
    '',
    "export type LocalImageVariant = 'hero' | 'card' | 'mini';",
    '',
    'export interface LocalImageEntry {',
    '  speciesId: string;',
    '  cloudinaryPublicId: string;',
    '  available: boolean;',
    '  sourceHash?: string;',
    '  /** Creada con IA: el sitio debe indicarlo y nunca llamarla fotografía. */',
    '  aiGenerated?: boolean;',
    '  variants: Record<LocalImageVariant, string>;',
    '}',
    '',
    'export const LOCAL_IMAGE_MANIFEST: Record<string, LocalImageEntry> = {',
  ];

  const sorted = [...catalog].sort((a, b) => a.id.localeCompare(b.id));
  for (const item of sorted) {
    const st = stateById[item.id] || { available: false };
    lines.push(`  '${item.id}': {`);
    lines.push(`    speciesId: '${item.id}',`);
    lines.push(`    cloudinaryPublicId: '${item.publicId}',`);
    lines.push(`    available: ${st.available ? 'true' : 'false'},`);
    if (st.available && st.sourceHash) {
      lines.push(`    sourceHash: '${st.sourceHash}',`);
    }
    if (st.available && st.aiGenerated) {
      lines.push('    aiGenerated: true,');
    }
    lines.push('    variants: {');
    lines.push(`      hero: '/images/species/${item.id}-hero.webp',`);
    lines.push(`      card: '/images/species/${item.id}-card.webp',`);
    lines.push(`      mini: '/images/species/${item.id}-mini.webp',`);
    lines.push('    },');
    lines.push('  },');
  }

  lines.push('};');
  lines.push('');
  lines.push('export const PUBLIC_ID_TO_SPECIES_ID: Record<string, string> = Object.values(');
  lines.push('  LOCAL_IMAGE_MANIFEST');
  lines.push(').reduce<Record<string, string>>((acc, entry) => {');
  lines.push('  if (entry.cloudinaryPublicId) {');
  lines.push('    acc[entry.cloudinaryPublicId.toLowerCase()] = entry.speciesId;');
  lines.push('  }');
  lines.push('  return acc;');
  lines.push('}, {});');
  lines.push('');

  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  fs.writeFileSync(manifestPath, lines.join('\n'), 'utf8');
}

async function processSpeciesImage({ speciesId, inputFile, outputDir, existingState, force = false, aiGenerated = false }) {
  const absInput = path.resolve(inputFile);
  if (!fs.existsSync(absInput)) {
    throw new Error(`Archivo origen no encontrado: ${absInput}`);
  }
  const ext = path.extname(absInput).toLowerCase();
  if (!SUPPORTED_EXTS.has(ext)) {
    throw new Error(`Formato no soportado (${ext}) para ${speciesId}. Soportados: ${[...SUPPORTED_EXTS].join(', ')}`);
  }

  // Validate input image is genuinely decodable
  const inputMeta = await sharp(absInput).metadata();
  if (!inputMeta.width || !inputMeta.height) {
    throw new Error(`Imagen inválida o no decodificable: ${absInput}`);
  }

  const sourceHash = sha256File(absInput);
  fs.mkdirSync(outputDir, { recursive: true });

  // Skip redundant regeneration if exact source hash already processed and all 3 outputs exist
  const allOutputsExist = VARIANTS.every(v =>
    fs.existsSync(path.join(outputDir, `${speciesId}-${v.name}.webp`))
  );
  if (!force && existingState && existingState.available && existingState.sourceHash === sourceHash && allOutputsExist) {
    return { skipped: true, speciesId, sourceHash, bytesIn: fs.statSync(absInput).size, bytesOut: 0 };
  }

  let bytesOut = 0;
  for (const variant of VARIANTS) {
    const outPath = path.join(outputDir, `${speciesId}-${variant.name}.webp`);
    const pipeline = sharp(absInput)
      .rotate()
      .resize({ width: variant.width, withoutEnlargement: true })
      .webp({ quality: variant.quality, effort: 5 });
    if (aiGenerated) pipeline.withXmp(AI_XMP);
    await pipeline.toFile(outPath);

    // Verify generated WebP is decodable
    const outMeta = await sharp(outPath).metadata();
    if (!outMeta.width || !outMeta.height || outMeta.format !== 'webp') {
      throw new Error(`Salida WebP corrupta para ${outPath}`);
    }
    bytesOut += fs.statSync(outPath).size;
  }

  return {
    skipped: false,
    speciesId,
    sourceHash,
    bytesIn: fs.statSync(absInput).size,
    bytesOut,
    width: inputMeta.width,
    height: inputMeta.height,
  };
}

function resolveStatus(catalog, outputDir, manifestPath) {
  const manifestState = parseManifestAvailability(manifestPath);
  const available = [];
  const missing = [];
  let totalBytes = 0;

  for (const item of catalog) {
    const filesExist = VARIANTS.every(v =>
      fs.existsSync(path.join(outputDir, `${item.id}-${v.name}.webp`))
    );
    const markedAvailable = Boolean(manifestState[item.id] && manifestState[item.id].available);
    if (filesExist && markedAvailable) {
      available.push(item.id);
      for (const v of VARIANTS) {
        totalBytes += fs.statSync(path.join(outputDir, `${item.id}-${v.name}.webp`)).size;
      }
    } else {
      missing.push(item);
    }
  }
  return { available, missing, totalBytes };
}

async function runSelfTest() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pezcode-img-opt-test-'));
  try {
    const inputPng = path.join(tmpDir, 'betta-source.png');
    const outDir = path.join(tmpDir, 'species');
    const tmpManifest = path.join(tmpDir, 'localImageManifest.ts');

    // Create a clean synthetic 1000x600 PNG exclusively in os.tmpdir for pipeline verification
    await sharp({
      create: { width: 1000, height: 600, channels: 4, background: { r: 24, g: 120, b: 210, alpha: 1 } },
    })
      .png()
      .toFile(inputPng);

    const catalog = loadCanonicalCatalog();
    const state = {};
    const firstRun = await processSpeciesImage({
      speciesId: 'betta',
      inputFile: inputPng,
      outputDir: outDir,
      existingState: null,
    });
    if (firstRun.skipped || firstRun.bytesOut <= 0) {
      throw new Error('Self-test falló: no generó variantes WebP en la primera corrida.');
    }
    state.betta = { available: true, sourceHash: firstRun.sourceHash };
    writeManifestFile(tmpManifest, catalog, state);

    // Second run with identical file must skip (deduplication by SHA-256)
    const secondRun = await processSpeciesImage({
      speciesId: 'betta',
      inputFile: inputPng,
      outputDir: outDir,
      existingState: state.betta,
    });
    if (!secondRun.skipped) {
      throw new Error('Self-test falló: la deduplicación por SHA-256 no omitió el reprocesamiento.');
    }

    // Verify all 3 generated variants dimensions & format
    for (const v of VARIANTS) {
      const meta = await sharp(path.join(outDir, `betta-${v.name}.webp`)).metadata();
      if (meta.format !== 'webp' || meta.width !== v.width) {
        throw new Error(`Variante ${v.name} inválida: format=${meta.format}, width=${meta.width}`);
      }
    }

    const status = resolveStatus(catalog, outDir, tmpManifest);
    if (status.available.length !== 1 || status.available[0] !== 'betta' || status.missing.length !== catalog.length - 1) {
      throw new Error(`Estado inesperado en self-test: available=${status.available.length}, missing=${status.missing.length}`);
    }

    console.log(
      `✔ [SELF-TEST OK] Pipeline sharp verificado: 3 variantes WebP (800/440/160), deduplicación SHA-256 y manifiesto (${firstRun.bytesOut} bytes totales).`
    );
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
    } catch {
      // ignore Windows handle release delay
    }
  }
}

async function main() {
  const args = process.argv.slice(2);
  const getFlagValue = (flag) => {
    const idx = args.indexOf(flag);
    return idx !== -1 && idx + 1 < args.length ? args[idx + 1] : null;
  };
  const force = args.includes('--force');
  const aiGenerated = args.includes('--ai');

  if (args.includes('--self-test')) {
    await runSelfTest();
    return;
  }

  const catalog = loadCanonicalCatalog();

  if (args.includes('--status') || args.length === 0) {
    const st = resolveStatus(catalog, DEFAULT_OUTPUT_DIR, DEFAULT_MANIFEST_FILE);
    console.log('='.repeat(66));
    console.log(' PEZCODE — ESTADO DE IMÁGENES ESTÁTICAS LOCALES');
    console.log('='.repeat(66));
    console.log(` Especies canónicas:  ${catalog.length}`);
    console.log(` Recuperadas locales: ${st.available.length}/${catalog.length}`);
    console.log(` Faltantes:           ${st.missing.length}/${catalog.length}`);
    console.log(` Peso total local:    ${(st.totalBytes / 1024).toFixed(1)} KB`);
    console.log('='.repeat(66));
    return;
  }

  const existingState = parseManifestAvailability(DEFAULT_MANIFEST_FILE);
  const nextState = { ...existingState };

  // Mode 1: single species import
  const singleSpecies = getFlagValue('--species');
  const singleFile = getFlagValue('--file');
  if (singleSpecies && singleFile) {
    const match = catalog.find(c => c.id === singleSpecies.trim());
    if (!match) {
      throw new Error(`Especie '${singleSpecies}' no existe en scripts/fish-data-backup.json.`);
    }
    const res = await processSpeciesImage({
      speciesId: match.id,
      inputFile: singleFile,
      outputDir: DEFAULT_OUTPUT_DIR,
      existingState: existingState[match.id],
      force,
      aiGenerated,
    });
    nextState[match.id] = { available: true, sourceHash: res.sourceHash, aiGenerated };
    writeManifestFile(DEFAULT_MANIFEST_FILE, catalog, nextState);
    console.log(
      res.skipped
        ? `↷ [OMITIDO] ${match.id} sin cambios (SHA-256 idéntico).`
        : `✔ [OPTIMIZADO] ${match.id}: ${(res.bytesIn / 1024).toFixed(1)} KB -> ${(res.bytesOut / 1024).toFixed(1)} KB (3 variantes WebP).`
    );
    return;
  }

  // Mode 2: batch folder import (matches by speciesId OR Cloudinary public_id stem)
  const inputDir = getFlagValue('--input');
  if (inputDir) {
    const absDir = path.resolve(inputDir);
    if (!fs.existsSync(absDir)) {
      throw new Error(`Directorio de entrada no encontrado: ${absDir}`);
    }
    const byId = new Map(catalog.map(c => [c.id.toLowerCase(), c]));
    const byPublicId = new Map();
    for (const c of catalog) {
      if (!c.publicId) continue;
      const rawKey = c.publicId.toLowerCase();
      byPublicId.set(rawKey, c);
      try {
        byPublicId.set(decodeURIComponent(rawKey).toLowerCase(), c);
      } catch {
        // ignore malformed URI sequence
      }
    }
    const files = fs.readdirSync(absDir).filter(f => SUPPORTED_EXTS.has(path.extname(f).toLowerCase()));

    let processed = 0;
    let skipped = 0;
    let unmatched = [];

    for (const fileName of files) {
      const stem = path.basename(fileName, path.extname(fileName)).toLowerCase();
      let decodedStem = stem;
      try {
        decodedStem = decodeURIComponent(stem).toLowerCase();
      } catch {
        // ignore
      }
      const target = byId.get(stem) || byPublicId.get(stem) || byPublicId.get(decodedStem);
      if (!target) {
        unmatched.push(fileName);
        continue;
      }
      const res = await processSpeciesImage({
        speciesId: target.id,
        inputFile: path.join(absDir, fileName),
        outputDir: DEFAULT_OUTPUT_DIR,
        existingState: existingState[target.id],
        force,
        aiGenerated,
      });
      nextState[target.id] = { available: true, sourceHash: res.sourceHash, aiGenerated };
      if (res.skipped) skipped++;
      else processed++;
    }

    writeManifestFile(DEFAULT_MANIFEST_FILE, catalog, nextState);
    console.log(`✔ Ingesta completada: ${processed} optimizadas, ${skipped} sin cambios, ${unmatched.length} sin coincidencia.`);
    if (unmatched.length > 0) {
      console.log(`  Archivos sin coincidencia: ${unmatched.join(', ')}`);
    }
    return;
  }

  console.error('Uso: --status | --self-test | --input <dir> | --species <id> --file <path>');
  process.exit(1);
}

module.exports = { AI_XMP };

if (require.main === module) {
  main().catch(err => {
    console.error(`✖ [ERROR] ${err.message}`);
    process.exit(1);
  });
}
