# PEZCODE — FASE 18: PLAN Y REGISTRO DE CORRECCIONES Y HOJA DE RUTA POST-AUDITORÍA

**Fecha de registro:** 7 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me/`)  
**Rama de trabajo:** `audit/pezcode-fase18-adsense-readiness`  
**Objetivo:** Consolidar el registro de todas las intervenciones correctivas aplicadas durante la Fase 18 y establecer la hoja de ruta priorizada para el despliegue y la monetización progresiva con Google AdSense.

---

## 1. REGISTRO DE CORRECCIONES APLICADAS EN LA FASE 18

Durante el transcurso de la auditoría se detectaron 6 oportunidades de corrección técnica, editorial y de pruebas de aseguramiento de calidad (QA). Todas fueron subsanadas directamente en el código de la rama:

### 1.1. Corrección Estructural de Encabezado en `/compatibilidad`
- **Archivo afectado:** `app/compatibilidad/page.tsx` (Línea ~12).
- **Defecto detectado:** El crawler de validación estática detectó dos etiquetas `<h1>` en el HTML exportado: una etiqueta visualmente oculta `<h1 className="sr-only">Matriz de Compatibilidad de Peces de Acuario</h1>` y el `<h1>` visible en `components/CompatibilityTool.tsx`.
- **Solución implementada:** Se eliminó la etiqueta oculta redundante, unificando la jerarquía bajo el `<h1>` semántico visible del componente de compatibilidad.
- **Verificación:** `node scripts/audit-fase18-routes.js` confirmó 0 páginas con múltiples `<h1>` (103/103 páginas con `<h1>` único).

### 1.2. Corrección Biológica y de Bienestar Animal en Tratamiento de Ich
- **Archivo afectado:** `app/aprende/articlesData.ts` (Sección `ich`, línea ~354).
- **Defecto detectado:** El texto indicaba *"Corydoras y peces sin escamas: No toleran medicamentos estándar. Preferir termoterapia..."*. Esta recomendación contravenía los límites fisiológicos de especies de aguas frescas andinas como *Corydoras panda*, en las cuales elevar la temperatura a 30°C puede resultar letal por hipoxia y estrés metabólico.
- **Solución implementada:** Se redactó una advertencia veterinaria precisa: aislamiento en acuario hospital, uso cauteloso de dosis reducidas de medicación específica para silúridos y evitación de temperaturas extremas en especies no adaptadas al calor.
- **Verificación:** `npm run audit:scientific` y suite de pruebas Vitest aprobadas.

### 1.3. Corrección de Bienestar Animal en el Uso de Sal de Acuario (NaCl)
- **Archivo afectado:** `app/aprende/articlesData.ts` (Sección `enfermedades`, línea ~715).
- **Defecto detectado:** En la guía de baños de sal común de acuario faltaba un aviso explícito de contraindicación en silúridos y peces sin escamas.
- **Solución implementada:** Se añadió una advertencia destacada desaconsejando formalmente la sal de rutina en loricaridos (*Ancistrus*, *Otocinclus*) y silúridos (*Corydoras*), debido al daño irreversible en su mucus cutáneo y shock osmótico.
- **Verificación:** Revisión editorial conforme a los estándares de bienestar animal de la Fase 18.

### 1.4. Erradicación de Hipérbole Comercial en Portada (Home)
- **Archivo afectado:** `app/page.tsx`.
- **Defecto detectado:** Presencia de lemas publicitarios desmesurados: *"The Aquarium Intelligence Platform"* y *"Tecnología de precisión para el cuidado de peces..."*.
- **Solución implementada:** Se reemplazaron por declaraciones institucionales sobrias y realistas: *"Plataforma de Divulgación Acuariófila"* y *"Herramientas y rigor técnico para el cuidado de peces..."*.
- **Verificación:** Alineación total con las directrices de honestidad E-E-A-T de Google Search Central y políticas de AdSense.

### 1.5. Saneamiento de Afirmaciones de Autoridad en Calculadoras y Compatibilidad
- **Archivos afectados:** `app/calculadoras/page.tsx` y `components/CompatibilityTool.tsx`.
- **Defecto detectado:** Declaraciones excesivas: *"control profesional"* y *"análisis técnico multivariable para garantizar el bienestar..."*.
- **Solución implementada:** Se adaptaron los textos a un tono documental responsable: *"Herramientas de cálculo para el manejo responsable"* y *"Análisis de parámetros de compatibilidad para apoyar el bienestar..."*.
- **Verificación:** `scripts/audit-authority-claims.js` confirmó 0 reclamaciones no sustentadas en la interfaz de usuario.

### 1.6. Robustecimiento de Pruebas UX Playwright en Dispositivos Móviles
- **Archivo afectado:** `e2e/behind-the-glass-ux.spec.ts`.
- **Defecto detectado:** 5 de las 204 pruebas E2E fallaban en móviles compactos (320px, 375px) porque el `CookieBanner` se montaba tras 500ms al no coincidir la clave mockeada en la prueba (`pezcode_consent_preferences_v2` en lugar de la clave oficial `pezcode-cookie-consent`), bloqueando los clics en el botón de contraer historia. Además, la interacción móvil requería desplazamiento centrado (`scrollIntoView({ block: 'center' })`) para no quedar solapada bajo la barra de navegación superior pegajosa (`sticky top-0`).
- **Solución implementada:** Se configuró el consentimiento previo con la clave y estructura canónica versión 2 (`STORAGE_KEY = 'pezcode-cookie-consent'`), y se utilizó desplazamiento centrado con soporte táctil (`tap()` en móviles).
- **Verificación:** **30 de 30 pruebas aprobadas** en `behind-the-glass-ux.spec.ts` y **204 de 204 pruebas Playwright aprobadas** en toda la suite E2E.

---

## 2. HOJA DE RUTA PRIORIZADA POST-AUDITORÍA (POST-FASE 18)

| Prioridad | Tarea / Hito | Dimensión | Impacto en AdSense | Esfuerzo Estimado |
| :---: | :--- | :---: | :---: | :---: |
| **Alta** | **Fusión de rama y Despliegue en Cloudflare:** Integrar `audit/pezcode-fase18-adsense-readiness` mediante Pull Request hacia la rama de lanzamiento correspondiente y desplegar a producción en `pezcode.me`. | Despliegue | Crítico (publica mejoras en vivo) | 1 hora |
| **Alta** | **Envío del nuevo Sitemap a Google Search Console:** Re-enviar `https://pezcode.me/sitemap.xml` en GSC para acelerar el descubrimiento de las 66 historias de «Detrás del cristal». | SEO | Alto (acelera indexación) | 15 minutos |
| **Media** | **Monitoreo de Cobertura en Search Console (30-45 días):** Vigilar que la tasa de indexación de las 103 páginas supere el 80% y que las impresiones orgánicas muestren tendencia ascendente sostenida. | SEO / Tráfico | Crítico (evita rechazo por thin content) | Periódico (semanal) |
| **Media** | **Activación del Mensaje de Privacidad en Consola de AdSense:** Configurar formalmente en Google AdSense la CMP certificada con RGPD y CPRA antes de solicitar la revisión de dominio. | AdSense / Legal | Obligatorio en EEE/UK | 30 minutos |
| **Baja** | **Ampliación de Fichas V2:** Migrar gradualmente las siguientes especies de alta demanda (p. ej., Guppy, Corydora Panda, Neón Tetra) desde la plantilla estándar hacia la arquitectura editorial interactiva V2. | Editorial / UX | Medio (mejora retención de usuario) | 2-3 sprints |

---

## 3. PLAN DE ACCIÓN PARA LA MONETIZACIÓN CON GOOGLE ADSENSE

Para maximizar la probabilidad de aprobación al primer intento en Google AdSense, se recomienda seguir estrictamente este protocolo secuencial:

```text
[FASE ACTUAL: LISTO A NIVEL DE CÓDIGO]
         │
         ▼
[DESPLIEGUE A PRODUCCIÓN] ──► Fusión y build en Cloudflare Pages
         │
         ▼
[INDEXACIÓN ACTIVA EN GSC] ──► Enviar sitemap.xml y monitorear estado de páginas (semanas 1 a 4)
         │
         ▼
[MADURACIÓN DE TRÁFICO] ──► Alcanzar 20-30 usuarios únicos/día de búsqueda orgánica sostenida
         │
         ▼
[CONFIGURACIÓN DE PRIVACIDAD] ──► Habilitar mensaje RGPD certificado en la consola de Google AdSense
         │
         ▼
[SOLICITUD FORMAL DE REVISIÓN] ──► Enviar sitio a revisión en AdSense (probabilidad > 90%)
```

### Criterios de Go / No-Go para Enviar la Solicitud a Google:
- **Go:** Dominio con al menos 4 semanas de indexación continua en Google Search Console, >75 páginas indexadas válidas, 0 errores de rastreo y presencia de tráfico orgánico recurrente.
- **No-Go:** Enviar la solicitud inmediatamente el mismo día del despliegue o con menos de 10 páginas indexadas por el motor de búsqueda.

