const fs = require('fs');
const path = require('path');

const targetPatterns = [
  /certificad[oa]s?/i,
  /datos verificados/i,
  /contrastad[oa] con especialistas/i,
  /tecnolog[ií]a de precisi[oó]n/i,
  /algoritmo predictivo/i,
  /infalible/i,
  /100%/i,
  /garantizad[oa]s?/i,
  /avalad[oa]s?/i,
  /control profesional/i,
  /especialistas en ictiolog[ií]a/i,
  /veterinarios certificados/i
];

function scanDir(dir) {
  let findings = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.next' && entry.name !== 'out' && entry.name !== '.git' && entry.name !== '.qa') {
        findings = findings.concat(scanDir(fullPath));
      }
    } else if (/\.(tsx?|jsx?|md)$/.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n');
      lines.forEach((line, idx) => {
        targetPatterns.forEach(pattern => {
          if (pattern.test(line)) {
            findings.push({
              file: fullPath.replace(/\\/g, '/'),
              line: idx + 1,
              pattern: pattern.toString(),
              text: line.trim()
            });
          }
        });
      });
    }
  }
  return findings;
}

const results = scanDir('.');
console.log(`Found ${results.length} authority / exaggeration claim occurrences:`);

const grouped = {};
results.forEach(r => {
  grouped[r.file] = (grouped[r.file] || []);
  grouped[r.file].push(r);
});

Object.keys(grouped).forEach(f => {
  console.log(`\nFile: ${f} (${grouped[f].length} occurrences)`);
  grouped[f].forEach(occ => {
    console.log(`  Line ${occ.line}: [${occ.pattern}] -> ${occ.text.substring(0, 120)}`);
  });
});

fs.writeFileSync('scripts/authority-claims-dump.json', JSON.stringify(results, null, 2), 'utf8');

