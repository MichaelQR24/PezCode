---
name: frontend-qa
description: >-
  Runs automated browser tests with Playwright to validate responsiveness across 6 viewports,
  real image loading, zero horizontal overflow, component interactivity, and clean React 19 hydration.
  Use when modifying UI components, pages, images, or layout styles.
---

# Frontend QA Skill — PezCode

## Propósito y Cuándo Usar
Debe activarse cuando se modifiquen páginas (`app/**/page.tsx`), componentes React (`components/` o `v2/components/`), hojas de estilo o imágenes, para verificar visual y funcionalmente la aplicación en un navegador real Chromium.

## Herramientas
- **Playwright Test**: Framework de automatización de navegador.
- **Servidor Estático Local**: Servidor Node.js ligero sobre la carpeta `out/` (`scripts/serve-out.js`) o servidor dev (`npm run dev`).
- **Capturas de Pantalla**: Guardadas en `.qa/screenshots/`.

## Viewports Obligatorios de Prueba
| Viewport | Ancho | Dispositivo de Referencia |
| :--- | :--- | :--- |
| Ultra-compacto | 320 px | iPhone SE (1st gen) |
| Móvil Estándar | 375 px | iPhone SE (2nd/3rd gen) |
| Móvil Moderno | 390 px | iPhone 12 / 13 / 14 / 15 |
| Tablet Portrait | 768 px | iPad Mini / Air |
| Laptop / Desktop base | 1024 px | MacBook Air / iPad Landscape |
| Desktop Estándar | 1440 px | Pantalla Full HD / Monitor de escritorio |

## Verificaciones Automatizadas en Cada Página
1. **Código HTTP**: La página debe responder con estado `200 OK`.
2. **Carga Real de Imágenes**:
   - `naturalWidth > 0 && naturalHeight > 0`.
   - La imagen principal debe ser visible y hallarse dentro del contenedor sin recortes desproporcionados.
3. **Cero Overflow Horizontal**:
   - `document.documentElement.scrollWidth <= window.innerWidth` (margen de tolerancia: 0 px).
4. **Interacción con Componentes**:
   - Betta: Marcado/desmarcado de ítems del checklist y actualización del contador de progreso.
   - Barbo Tigre: Selección de tamaño de cardumen (botones 2x2 en móvil) y cambio de estado de compatibilidad.
   - Ancistrus: Alternancia de pestañas de comparación y desplazamiento suave en la tabla comparativa.
5. **Consola Limpia y Cero Errores de Hidratación**:
   - Monitoreo de eventos `page.on('console')` y `page.on('pageerror')`.
   - Cero mensajes `Hydration failed because the server rendered HTML didn't match the client`.
   - Cero advertencias de scripts duplicados de AdSense.
6. **Estructura Semántica**:
   - Presencia de un único `<h1>` por página y título no vacío.
   - Enlaces internos operativos sin redirecciones rotas.

## Ejecución
```bash
# Ejecutar todas las pruebas E2E con Playwright
npm run test:e2e

# Ejecutar con interfaz visual para depuración
npx playwright test --ui
```
