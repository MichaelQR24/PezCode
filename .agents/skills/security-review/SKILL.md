---
name: security-review
description: >-
  Scans codebase and configuration for accidental secret leaks, dependency vulnerabilities,
  unsafe permissions, Supabase RLS compliance, and Cloudflare Pages security headers.
  Use when modifying dependencies, environment configurations, API integrations, or GitHub Actions.
---

# Security Review Skill — PezCode

## Propósito y Cuándo Usar
Debe activarse cuando se alteren archivos de dependencias (`package.json`, `package-lock.json`), flujos de CI/CD (`.github/workflows/`), clientes de servicios (`lib/supabase.ts`) o variables de entorno.

## Puntos de Control de Seguridad

### 1. Detección de Secretos y Fugas de Credenciales
- Prohibición estricta de incluir cadenas de conexión privadas, claves `service_role` de Supabase o tokens de API de Cloudflare en archivos rastreados por Git.
- Verificar que `.gitignore` excluya `.env`, `.env*.local` y directorios de certificados.
- Solo las variables públicas con prefijo `NEXT_PUBLIC_` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) están permitidas en el bundle de frontend.

### 2. Seguridad en Supabase
- **Rol `anon`**: Restringido exclusivamente a consultas `SELECT` públicas mediante Row Level Security (RLS).
- **Prohibición de Escrituras**: Ningún componente de la aplicación estática debe ejecutar operaciones `INSERT`, `UPDATE` o `DELETE` directas sobre la tabla `fish`.
- **Comprobación de Clientes**: [lib/supabase.ts](file:///c:/Users/USER/Desktop/PezCode/lib/supabase.ts) debe inicializarse únicamente con la clave anónima pública.

### 3. Seguridad en Cloudflare Pages
- El dominio principal `https://pezcode.me` está aislado de cualquier build de rama no productiva.
- Los entornos de vista previa (`*.pages.dev`) deben aislarse con `X-Robots-Tag: noindex`.
- Encabezados de seguridad recomendados: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.

### 4. Permisos Mínimos en GitHub Actions
- Los workflows deben declarar `permissions: contents: read` a nivel de job o workflow para seguir el principio de privilegio mínimo.
- Las variables de entorno secretas deben provenir exclusivamente de GitHub Actions Secrets.

## Herramienta de Auditoría
```bash
node scripts/audit-security.js
```
Escanea el repositorio en busca de patrones de claves privadas conocidas (`service_role`, `ghp_`, `sk_live_`, `AIzaSy`), revisa `.gitignore` y audita la seguridad de los workflows.
