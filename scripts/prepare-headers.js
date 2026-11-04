const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');
const headersPath = path.join(outDir, '_headers');

const branch = process.env.CF_PAGES_BRANCH || process.env.GITHUB_REF_NAME || '';
const isPreview = (branch && branch !== 'main') || process.env.CF_PAGES_ENVIRONMENT === 'preview';

let headersContent = `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
`;

if (isPreview) {
  headersContent += `  X-Robots-Tag: noindex, nofollow\n`;
}

if (fs.existsSync(outDir)) {
  fs.writeFileSync(headersPath, headersContent, 'utf8');
  console.log(`[prepare-headers] Saved _headers to out/_headers (isPreview: ${isPreview})`);
}

