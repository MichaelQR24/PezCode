/**
 * Antigravity PostToolUse Hook Handler
 * Reads protojson payload from stdin, performs lightweight proportional checks,
 * and responds with valid {} on stdout according to the Antigravity hook contract.
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

let inputData = '';

process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => {
  inputData += chunk;
});

process.stdin.on('end', () => {
  try {
    const payload = inputData.trim() ? JSON.parse(inputData) : {};
    const toolCall = payload.toolCall || {};
    const toolName = toolCall.name || '';
    const args = toolCall.args || {};
    const targetPath = args.Path || args.path || '';

    // Proportional check: Only inspect if modifying source files or configuration
    if (targetPath) {
      const relPath = path.relative(ROOT_DIR, targetPath).replace(/\\/g, '/');

      // 1. Immediate Secret Leak Guard
      if (relPath.endsWith('.env') || relPath.includes('.env.')) {
        console.error(`[Guard] Alerta: Modificación de archivo de variables de entorno: ${relPath}`);
      }

      // 2. Immediate Forbidden Keyword Guard in TypeScript / JSX files
      if (fs.existsSync(targetPath) && (targetPath.endsWith('.ts') || targetPath.endsWith('.tsx'))) {
        try {
          const content = fs.readFileSync(targetPath, 'utf8');
          if (content.includes('SUPABASE_SERVICE_ROLE_KEY') && !targetPath.includes('audit-security.js')) {
            console.error(`[Guard] Alerta de Seguridad: Uso potencial de SUPABASE_SERVICE_ROLE_KEY en ${relPath}`);
          }
          if (content.includes('@ts-ignore') || content.includes('@ts-nocheck')) {
            console.error(`[Guard] Alerta de Calidad: Directiva supresora encontrada en ${relPath}`);
          }
        } catch {
          // ignore read error
        }
      }
    }
  } catch (err) {
    // Non-blocking fallback
    console.error(`[Hook PostToolUse Warning] ${err.message}`);
  }

  // Contract requirement: PostToolUse expects an empty JSON object on stdout
  process.stdout.write(JSON.stringify({}));
  process.exit(0);
});
