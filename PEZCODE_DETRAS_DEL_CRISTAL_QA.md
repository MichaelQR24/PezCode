# PEZCODE — DETRÁS DEL CRISTAL: ESTADO QA

## Entrega actual
- Catálogo real comprobado: **66 fichas** (63 peces y 3 invertebrados).
- Historias **redactadas e integradas: 6** (otocinclus, cherry, oscar, goldfish, betta-crowntail, guppy).
- **60 historias pendientes de escritura, validación e integración.** No afirmar que la colección completa está publicada.
- Estructura: `app/atlas/stories/types.ts`, `data.ts`, `FishStorySection.tsx`, `data.test.ts`.
- Plantilla estándar y Editorial V2: componente compartido, renderizado condicional según ID.
- Fichas sin relato aún no renderizan el nuevo módulo.
- V2: vínculo al módulo en el índice únicamente cuando existe una historia.
- Rama de trabajo: `feat/atlas-detras-del-cristal-66`. Producción y `main` no modificados.

## Calidad editorial
- Títulos de los seis pilotos: distintos.
- Narradores y tonos variados (misterio, sorpresa, humor, emoción y suspenso).
- Disclosure visible en cada relato; hechos ficticios no atribuidos al propietario de PezCode.
- Pilotos redactados entre ~374 y 433 palabras narrativas; **aún no cumplen** el objetivo ideal de 500–900 palabras del encargo. Los resúmenes educativos tienen ~58–69 palabras, por debajo de las 100–180 orientativas.
- Estado editorial de los seis: `pending-human-review`.
- Afirmaciones científicas y bibliografía específica: **pendientes de revisión humana y contraste directo por especie**.

## Verificación técnica
- Se ha comprobado por inspección que el módulo usa TypeScript, no introduce nuevas dependencias, conserva IDs y renderiza solo cuando existe una historia.
- Se añadió prueba Vitest de cobertura de pilotos, IDs y nota de ficción.
- **No se han ejecutado** en este entorno: TypeScript, ESLint, Vitest, Playwright, build Next.js ni auditorías del proyecto. No reportar 'aprobado' hasta ejecutarlos en entorno de desarrollo/CI con dependencias instaladas.

## Pasos pendientes antes de publicar
1. Ampliar los pilotos cuando la narración lo amerite y validar la guía de estilo.
2. Validar fuentes verificables y exactitud para cada enseñanza técnica.
3. Revisar y redactar por lotes las 60 historias restantes con control de originalidad.
4. Ejecutar `npm ci` y los scripts `npm run lint`, `npm test`, `npm run build` y las auditorías relevantes en entorno adecuado.
5. Ejecutar Playwright donde exista navegador de pruebas y comprobar diseño/índice en desktop y mobile.
6. Inspeccionar la rama y autorizar expresamente cualquier merge o deploy.
