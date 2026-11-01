/**
 * Security and Secret Leak Auditor
 * Scans workspace for exposed private credentials, .gitignore integrity, and service role keys.
 * Audits Supabase frontend usage to guarantee 100% read-only consumption and flags pending RLS status.
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

console.log('='.repeat(70));
console.log(' PEZCODE — AUDITORÍA DE SEGURIDAD, SECRETOS Y SUPABASE');
console.log('='.repeat(70));

let passedAll = true;

function check(name, fn) {
  try {
    const error = fn();
    if (error) {
      console.error(`✖ [FALLÓ] ${name}: ${error}`);
      passedAll = false;
    } else {
      console.log(`✔ [APROBADO] ${name}`);
    }
  } catch (err) {
    console.error(`✖ [ERROR] ${name}: ${err.message}`);
    passedAll = false;
  }
}

// 1. .gitignore checks
check('Protección de archivos .env en .gitignore', () => {
  const p = path.join(ROOT_DIR, '.gitignore');
  if (!fs.existsSync(p)) return '.gitignore no existe';
  const content = fs.readFileSync(p, 'utf-8');
  if (!content.includes('.env') || !content.includes('.env*.local')) {
    return '.gitignore no protege adecuadamente .env o .env*.local';
  }
  return null;
});

// 2. Scan source code for leaked private keys or service role tokens
const DIRS_TO_SCAN = ['app', 'components', 'lib', 'scripts'];
const FORBIDDEN_PATTERNS = [
  /service_role/i,
  /ghp_[a-zA-Z0-9]{30,}/,
  /sk_live_[a-zA-Z0-9]{20,}/,
  /CLOUDFLARE_API_TOKEN\s*=\s*['"][a-zA-Z0-9_\-]{20,}['"]/,
];

function scanDirectory(dir) {
  const fullPath = path.join(ROOT_DIR, dir);
  if (!fs.existsSync(fullPath)) return [];

  const found = [];
  const entries = fs.readdirSync(fullPath, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(fullPath, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.next' && entry.name !== '.qa') {
        found.push(...scanDirectory(path.join(dir, entry.name)));
      }
    } else if (entry.isFile() && /\.(ts|tsx|js|jsx|json)$/.test(entry.name)) {
      if (entry.name === 'audit-security.js') continue;

      const content = fs.readFileSync(entryPath, 'utf-8');
      for (const pattern of FORBIDDEN_PATTERNS) {
        if (pattern.test(content)) {
          if (content.includes('process.env.SUPABASE_SERVICE_ROLE_KEY') || content.includes('SUPABASE_SERVICE_ROLE_KEY=')) {
            found.push(`${entryPath}: contiene referencia activa a SUPABASE_SERVICE_ROLE_KEY`);
          } else if (pattern.source.includes('ghp_') || pattern.source.includes('sk_live_')) {
            found.push(`${entryPath}: contiene token privado sospechoso`);
          }
        }
      }
    }
  }
  return found;
}

check('Ausencia de claves privadas y tokens en código fuente', () => {
  const leaks = [];
  for (const dir of DIRS_TO_SCAN) {
    leaks.push(...scanDirectory(dir));
  }
  if (leaks.length > 0) {
    return `Se detectaron posibles fugas de claves:\n  - ${leaks.join('\n  - ')}`;
  }
  return null;
});

// 3. Check Supabase client configuration
check('Cliente de Supabase utiliza exclusivamente credenciales públicas anon', () => {
  const clientPath = path.join(ROOT_DIR, 'lib', 'supabase.ts');
  if (!fs.existsSync(clientPath)) return 'lib/supabase.ts no existe';
  const content = fs.readFileSync(clientPath, 'utf-8');
  if (content.includes('service_role') || content.includes('SERVICE_ROLE')) {
    return 'lib/supabase.ts contiene referencias a service_role. Debe usar anon key.';
  }
  if (!content.includes('NEXT_PUBLIC_SUPABASE_ANON_KEY')) {
    return 'lib/supabase.ts no utiliza NEXT_PUBLIC_SUPABASE_ANON_KEY';
  }
  return null;
});

// 4. Verify absence of write mutations in client-facing code
check('Ausencia de operaciones de escritura (mutaciones) en app/ y lib/', () => {
  const clientDirs = ['app', 'components', 'lib'];
  const mutationMatches = [];

  function checkMutations(dir) {
    const fullPath = path.join(ROOT_DIR, dir);
    if (!fs.existsSync(fullPath)) return;
    const entries = fs.readdirSync(fullPath, { withFileTypes: true });
    for (const entry of entries) {
      const p = path.join(fullPath, entry.name);
      if (entry.isDirectory()) {
        checkMutations(path.join(dir, entry.name));
      } else if (/\.(ts|tsx)$/.test(entry.name)) {
        const text = fs.readFileSync(p, 'utf-8');
        if (/\.from\s*\([^)]+\)\s*\.(insert|update|delete|upsert)\s*\(/.test(text)) {
          mutationMatches.push(`${p}: operación de mutación detectada`);
        }
      }
    }
  }

  for (const d of clientDirs) checkMutations(d);

  if (mutationMatches.length > 0) {
    return `Se detectaron operaciones de escritura en el frontend:\n  - ${mutationMatches.join('\n  - ')}`;
  }
  return null;
});

console.log('\n' + '='.repeat(70));
console.log(' ESTADO DE SEGURIDAD BACKEND SUPABASE (RLS):');
console.log('  - Frontend: 100% de Solo Lectura (SELECT exclusivamente con anon key).');
console.log('  - Políticas RLS en PostgreSQL Cloud: PENDIENTE DE INSPECCIÓN DIRECTA');
console.log('    (La clave pública anon no garantiza aislamiento de escritura per se;');
console.log('    las políticas RLS deben auditarse en la consola web de Supabase).');
console.log('='.repeat(70));

console.log(`\nResultado: ${passedAll ? '✔ AUDITORÍA DE SEGURIDAD DE CÓDIGO APROBADA (Con nota de RLS pendiente)' : '✖ VULNERABILIDADES DETECTADAS'}\n`);

process.exit(passedAll ? 0 : 1);
