# PezCode (`https://pezcode.me`)

Plataforma web educativa y científica sobre acuariofilia de agua dulce, desarrollada con **Next.js 16 (App Router, exportación estática)**, **React 19**, **TypeScript estricto** y **Tailwind CSS 4**, desplegada en **Cloudflare Pages**.

## Requisitos Locales

- **Node.js:** `22` LTS (referencia en `.nvmrc`, `.node-version` y CI).
- **Variables de entorno:** crear `.env` o `.env.local` con `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (ver [docs/PEZCODE_ENV_TEMPLATE.md](docs/PEZCODE_ENV_TEMPLATE.md)).

## Comandos Principales

```bash
npm install               # Instalar dependencias
npm run dev               # Desarrollo local (http://localhost:3000)
npm run build             # Exportación estática (108 páginas en out/ + out/_headers)
npm run lint              # ESLint
npm test                  # Pruebas unitarias y de hidratación (Vitest)
npm run test:e2e          # Pruebas E2E en 6 viewports (Playwright sobre out/)
```

### Quality Gate y Auditorías

```bash
npm run quality:quick     # TypeScript + ESLint + Vitest
npm run quality           # Quality Gate estándar (+ Build SSG)
npm run quality:full      # Quality Gate completo (+ Playwright E2E)
node scripts/test-stop-hook.js   # Suite específica de hooks de agentes
npm run audit:scientific  # Rigor taxonómico y bienestar animal
npm run audit:seo         # Sitemap, canónicos y JSON-LD
npm run audit:security    # Secretos y consumo solo lectura de Supabase
npm run audit:release     # Verificación de pre-release
```

## Documentación Vigente

- [AGENTS.md](AGENTS.md) — Reglas permanentes y contrato compartido para agentes.
- [docs/STATE.md](docs/STATE.md) — Estado operativo actual, rama vigente y pendientes.
- [docs/DECISIONS.md](docs/DECISIONS.md) — Registro de decisiones técnicas (ADR).
- [docs/PEZCODE_ARQUITECTURA.md](docs/PEZCODE_ARQUITECTURA.md) — Arquitectura técnica del sistema.
- [.agents/ORCHESTRATION.md](.agents/ORCHESTRATION.md) — Flujo adaptativo y protocolo Antigravity + Codex.
- [docs/archive/INDEX.md](docs/archive/INDEX.md) — Índice de informes históricos archivados.

## Derechos y licencias

Todos los derechos reservados sobre los materiales originales protegidos cuyos derechos correspondan a PezCode. No se concede una licencia general de código abierto. Se mantienen los permisos de GitHub, las excepciones legales y las licencias de terceros. Consultar [NOTICE.md](NOTICE.md). La disponibilidad de una imagen o una referencia bibliográfica no acredita su licencia de reutilización.
