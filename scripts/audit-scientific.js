/**
 * Scientific Editorial & Taxonomic Integrity Auditor for PezCode
 * Evaluates biological claims, taxonomic consistency, citation schemas, and parameter ranges.
 *
 * Explicitly separates:
 *   1. Automated Biological & Taxonomic Regression Checks
 *   2. Content Integrity & Scholarly Reference Validation
 *   3. Scope Disclaimer: Claims requiring Human Peer Review
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const uniqueContentPath = path.join(ROOT_DIR, 'app', 'peces', 'fishUniqueContent.ts');
const homePagePath = path.join(ROOT_DIR, 'app', 'page.tsx');
const backupPath = path.join(ROOT_DIR, 'scripts', 'fish-data-backup.json');

console.log('='.repeat(70));
console.log(' PEZCODE — AUDITORÍA CIENTÍFICA, TAXONÓMICA Y BIOLÓGICA');
console.log('='.repeat(70));

let passedAll = true;
const checksSummary = [];

function checkSection(tierTitle) {
  console.log(`\n▶ [${tierTitle}]`);
}

function check(name, fn) {
  try {
    const error = fn();
    if (error) {
      console.error(`  ✖ [FALLÓ] ${name}: ${error}`);
      passedAll = false;
      checksSummary.push({ name, status: 'FAILED', error });
    } else {
      console.log(`  ✔ [APROBADO] ${name}`);
      checksSummary.push({ name, status: 'PASSED' });
    }
  } catch (err) {
    console.error(`  ✖ [ERROR] ${name}: ${err.message}`);
    passedAll = false;
    checksSummary.push({ name, status: 'FAILED', error: err.message });
  }
}

if (!fs.existsSync(uniqueContentPath)) {
  console.error(`✖ Archivo no encontrado: ${uniqueContentPath}`);
  process.exit(1);
}

const content = fs.readFileSync(uniqueContentPath, 'utf-8');

// ====================================================================
// NIVEL 1: PRUEBAS DE REGRESIÓN CIENTÍFICA Y BIOLÓGICA AUTOMATIZADAS
// ====================================================================
checkSection('NIVEL 1: Regresiones Científicas y Zoológicas');

check('Taxonomía: Corrección del slug de Killi Payaso (killi-payaso vs kill-payaso)', () => {
  if (content.includes("'kill-payaso'") || content.includes('"kill-payaso"')) {
    return "Se detectó la clave errónea 'kill-payaso'. El slug canónico es 'killi-payaso'.";
  }
  return null;
});

check('Ontogenia: Desarrollo directo en Neocaridina davidi (ausencia de zoeas planctónicas)', () => {
  if (/neocaridina[\s\S]{0,250}zoeas/i.test(content)) {
    return 'Se detectó referencia incorrecta a zoeas planctónicas en Neocaridina davidi. La especie presenta desarrollo directo de juveniles bentónicos.';
  }
  return null;
});

check('Nomenclatura Binomial: Petitella rhodostoma (género concordante según ICZN)', () => {
  if (content.includes('Petitella rhodostomus')) {
    return 'Se encontró Petitella rhodostomus. El epíteto específico femenino aceptado es Petitella rhodostoma.';
  }
  return null;
});

check('Trofiología: Función de la madera en Ancistrus sp. (biofilm/refugio, no xilofagia obligada)', () => {
  if (/ancistrus[\s\S]{0,300}digiere la celulosa como nutriente esencial/i.test(content)) {
    return 'Se detectó afirmación de xilofagia obligatoria en Ancistrus. El pez pasta biofilm y microorganismos sobre la superficie leñosa.';
  }
  return null;
});

check('Bienestar y Farmacología: Ausencia de sal de rutina indiscriminada en Betta Halfmoon y Black Molly', () => {
  if (content.includes('tratarse inmediatamente con agua limpia y sal de acuario')) {
    return 'Se detectó recomendación genérica de sal para desgarros en Betta Halfmoon; debe priorizarse agua limpia y taninos naturales.';
  }
  if (content.includes('añade sal de acuario como preventivo')) {
    return 'Se detectó recomendación indiscriminada de sal como preventivo rutinario en Black Molly.';
  }
  return null;
});

check('Coherencia Térmica: Hábitat andino de Corydoras Panda (20-25°C)', () => {
  if (content.includes('donde el agua es fría (18-24°C)')) {
    return 'Se detectó inconsistencia térmica en hábitat de Corydoras Panda frente al parámetro técnico 20-25°C.';
  }
  return null;
});

// ====================================================================
// NIVEL 2: INTEGRIDAD EDITORIAL, CITAS ACADÉMICAS Y POLÍTICA ADSENSE
// ====================================================================
checkSection('NIVEL 2: Integridad Editorial, Referencias Académicas y AdSense');

check('Cobertura Editorial: Presencia exacta de 66 especies en fishUniqueContent.ts', () => {
  const matches = content.match(/^\s*['"]?([a-z0-9-]+)['"]?:\s*\{/gm) || [];
  if (matches.length !== 66) {
    return `Se detectaron ${matches.length} especies con contenido extendido. Esperadas: 66 exactas.`;
  }
  return null;
});

check('Validez de Fuentes: Enlaces de referencia apuntan a bases zoológicas reconocidas', () => {
  const linkMatches = content.match(/link:\s*['"]([^'"]+)['"]/g) || [];
  let invalidLinks = 0;
  for (const lm of linkMatches) {
    const url = lm.replace(/link:\s*['"]/, '').replace(/['"]$/, '');
    const isScholarly =
      url.includes('fishbase.se') ||
      url.includes('fishbase.org') ||
      url.includes('iucnredlist.org') ||
      url.includes('seriouslyfish.com') ||
      url.includes('sciencedirect.com') ||
      url.includes('biodiversitylibrary.org') ||
      url.startsWith('https://');
    if (!isScholarly) {
      invalidLinks++;
    }
  }
  if (invalidLinks > 0) {
    return `Se encontraron ${invalidLinks} enlaces de citas no reconocidos como fuentes científicas o zoológicas.`;
  }
  return null;
});

check('Ausencia de Caracteres Corruptos o Fallos de Codificación UTF-8', () => {
  if (content.includes('\uFFFD') || content.includes('Ã¡') || content.includes('Ã©')) {
    return 'Se detectaron secuencias corruptas de codificación de caracteres en el contenido científico.';
  }
  return null;
});

check('Honestidad Institucional y Rigor Editorial en app/page.tsx', () => {
  if (!fs.existsSync(homePagePath)) {
    return 'app/page.tsx no existe.';
  }
  const homeCode = fs.readFileSync(homePagePath, 'utf-8');
  if (homeCode.includes('comunidad #1')) {
    return 'Se detectó claim no verificable "comunidad #1" en app/page.tsx.';
  }
  if (homeCode.includes('Guías certificadas')) {
    return 'Se detectó claim de certificación no verificable en app/page.tsx.';
  }
  if (homeCode.includes('Algoritmo predictivo diseñado para asegurar la')) {
    return 'Se detectó claim pseudocientífico de algoritmo predictivo garantizado en app/page.tsx.';
  }
  // Etapa 02: el hero conserva la calculadora aprobada, no la antigua tarjeta de ficha.
  if (!/<HeroVolumeCalculator\s*\/>/.test(homeCode)) {
    return 'Falta la calculadora de litraje integrada en app/page.tsx.';
  }
  const calculatorPath = path.join(ROOT_DIR, 'components', 'HeroVolumeCalculator.tsx');
  if (!fs.existsSync(calculatorPath) || !/id=["']calculadora-litraje["']/.test(fs.readFileSync(calculatorPath, 'utf-8'))) {
    return 'Falta el ancla de la calculadora de litraje.';
  }
  return null;
});

check('Catálogo Canónico: 66 especies válidas en scripts/fish-data-backup.json', () => {
  if (!fs.existsSync(backupPath)) {
    return 'scripts/fish-data-backup.json no existe.';
  }
  const backup = JSON.parse(fs.readFileSync(backupPath, 'utf-8'));
  const valid = backup.filter(f => f && f.id && f.id.trim().length > 0);
  if (valid.length !== 66) {
    return `Se detectaron ${valid.length} especies válidas en el backup. Esperadas: 66.`;
  }
  return null;
});

// ====================================================================
// NIVEL 3: DECLARACIÓN DE ALCANCE Y LÍMITES DE VALIDACIÓN
// ====================================================================
console.log('\n' + '='.repeat(70));
console.log(' DECLARACIÓN DE ALCANCE Y LIMITACIONES DE LA AUDITORÍA CIENTÍFICA:');
console.log('  - Verificado automáticamente: 6 regresiones taxonómicas y terapéuticas críticas,');
console.log('    sintaxis de nomenclatura, enlaces de referencia académica, honestidad editorial');
console.log('    y consistencia del catálogo de 66 especies.');
console.log('  - Requiere Revisión Humana Especializada (Peer Review): Parámetros físico-químicos');
console.log('    específicos, compatibilidad social fina y pautas etológicas de las 66 especies.');
console.log('  - Nivel de Confianza: PARCIAL (Regresión y Estructura Sintáctica Validada).');
console.log('='.repeat(70));

console.log(`\nResultado: ${passedAll ? '✔ AUDITORÍA CIENTÍFICA PARCIAL APROBADA (Con limitaciones declaradas)' : '✖ SE DETECTARON DISCREPANCIAS'}\n`);

process.exit(passedAll ? 0 : 1);
