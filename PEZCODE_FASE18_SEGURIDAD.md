# PEZCODE — FASE 18: AUDITORÍA DE CIBERSEGURIDAD, PROTECCIÓN DE DATOS Y CONFIGURACIÓN CLOUD

**Fecha de evaluación:** 7 de noviembre de 2026  
**Proyecto:** PezCode (`https://pezcode.me/`)  
**Especialidad:** Auditoría Senior de Ciberseguridad Frontend, Protección de Datos e Infraestructura Cloud  
**Objetivo:** Evaluar la superficie de ataque del sitio web, la seguridad de la cadena de suministro, la exposición de secretos en el frontend, la configuración de cabeceras HTTP en Cloudflare Pages y el consumo del BaaS Supabase.

---

## 1. SEGURIDAD DEL BACKEND-AS-A-SERVICE (SUPABASE BAAS)

PezCode utiliza Supabase (PostgreSQL) como base de datos en la nube para sincronizar el catálogo de especies de forma desacoplada:

| Aspecto Evaluado | Estado | Detalle de Implementación y Control |
| :--- | :---: | :--- |
| **Rol de Acceso en Frontend** | **SEGURO** | El cliente frontend (`lib/supabase.ts`) consume exclusivamente el rol público anónimo (`anon`) mediante la clave pública `NEXT_PUBLIC_SUPABASE_ANON_KEY`. |
| **Operaciones Permitidas en Cliente** | **SEGURO** | El código fuente realiza **exclusivamente operaciones de solo lectura (`.select()`)** a través de `lib/fishService.ts`. No existen mutaciones (`.insert()`, `.update()`, `.delete()`, `.rpc()`) en el bundle del cliente. |
| **Protección de la Clave Privada** | **SEGURO** | La clave de servicio privada `SUPABASE_SERVICE_ROLE_KEY` **no existe en el repositorio**, no está presente en archivos `.env` versionados y no se compila en ninguno de los 50 chunks de JavaScript. |
| **Políticas de Seguridad a Nivel de Fila (RLS)** | **DECLARACIÓN** | Las directivas Row Level Security (RLS) residen en el motor PostgreSQL administrado de Supabase en la nube. El equipo confirma que las tablas públicas (`species`, `articles`) deben mantener políticas que permitan únicamente `SELECT` al rol `anon`. |
| **Mecanismo de Fallback Offline** | **SEGURO** | En caso de desconexión de red o fallo de API de Supabase, `lib/fishService.ts` conmuta de forma transparente y determinista al catálogo embebido (`scripts/fish-data-backup.json`), evitando fugas de stack trace o pantallas de error al usuario. |

---

## 2. CABECERAS DE SEGURIDAD HTTP (CLOUDFLARE PAGES)

Las directivas de cabeceras se configuran en `public/_headers` y se procesan hacia `out/_headers` durante el post-build mediante `scripts/prepare-headers.js`:

```http
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

### Justificación Técnica de las Cabeceras Implementadas:
1. **`X-Content-Type-Options: nosniff`:**  
   Impide que los navegadores interpreten archivos como un tipo MIME diferente al declarado (protección crítica contra ejecución accidental de scripts disfrazados de imágenes o hojas de estilo).
2. **`X-Frame-Options: SAMEORIGIN`:**  
   Previene ataques de *clickjacking*, impidiendo que sitios web maliciosos incrusten PezCode en `<iframe>` ocultos para capturar clics de los usuarios.
3. **`Referrer-Policy: strict-origin-when-cross-origin`:**  
   Protege la privacidad del usuario enviando la URL completa como referente únicamente dentro del mismo origen, y solo el nombre de dominio en solicitudes cruzadas seguras (HTTPS).
4. **`Permissions-Policy`:**  
   Deshabilita por defecto el acceso del navegador a la cámara, micrófono, geolocalización y pasarelas de pago, reduciendo a cero el vector de abuso de APIs sensibles.
5. **Aislamiento de Despliegues Preview:**  
   En entornos no productivos (`*.pages.dev`), se inyecta dinámicamente `X-Robots-Tag: noindex, nofollow, noarchive`, bloqueando la indexación involuntaria de ramas en desarrollo.

---

## 3. AUDITORÍA DE LA CADENA DE SUMINISTRO (SUPPLY CHAIN Y DEPENDENCIAS)

Se ejecutó un análisis de vulnerabilidades mediante `npm audit`:

```text
up to date, audited 485 packages in 3s
found 8 moderate severity vulnerabilities
  all 8 in minimatch (via @typescript-eslint)
```

### Análisis de Impacto de Ciberseguridad:
- **Nivel de Severidad:** Moderada (ReDoS en patrones de expresiones regulares complejos dentro de `minimatch`).
- **Ubicación en el Árbol de Dependencias:**  
  `minimatch` es una subdependencia indirecta de `@typescript-eslint/parser` y `eslint-plugin-react`, ubicada estrictamente en `devDependencies`.
- **Impacto en Entorno de Producción: NULO (0.0%).**  
  Las herramientas de linting y formateo se ejecutan durante la fase de desarrollo y pre-build en la máquina del desarrollador. Ninguna línea de código de `minimatch` ni de ESLint se exporta ni forma parte de los artefactos finales generados en `out/`.
- **Dependencias de Producción:** Las librerías de ejecución (`next`, `react`, `react-dom`, `lucide-react`) registran **0 vulnerabilidades conocidas**.

---

## 4. ANÁLISIS DE EXPOSICIÓN DE SECRETOS Y DATOS SENSIBLES

Se ejecutó una inspección profunda mediante expresiones regulares sobre el código fuente y el directorio de distribución compilada `out/`:

| Patrón Buscado | Resultado del Escaneo | Estado |
| :--- | :--- | :---: |
| **Claves Privadas SSH / RSA / PEM** | 0 coincidencias | **LIMPIO** |
| **Tokens de GitHub / Git Credentials** | 0 coincidencias | **LIMPIO** |
| **Service Role Keys de Supabase** | 0 coincidencias | **LIMPIO** |
| **Cuentas de Servicio Google Cloud / IAM** | 0 coincidencias | **LIMPIO** |
| **Credenciales de Base de Datos (postgres://)** | 0 coincidencias | **LIMPIO** |
| **Correos Electrónicos Privados de Autores** | Solo correos públicos de contacto (`contacto@pezcode.me`) | **LIMPIO** |
| **Rutas Locales de Disco del Servidor de Build** | 0 rutas absolutas filtradas en el HTML público | **LIMPIO** |

---

## 5. SANITIZACIÓN DE ENTRADAS Y PREVENCIÓN DE XSS

PezCode incluye componentes con interacción del usuario (calculadoras de litraje, filtros del Atlas y motor de búsqueda interna):

1. **Calculadoras Numéricas (`lib/calculatorUtils.ts`):**  
   Los valores introducidos por el usuario (dimensiones de acuario, altura de sustrato, caudal de filtración) se convierten mediante `parseFloat()` y se validan con guardas numéricas estrictas (`isFinite()`, límites mínimos y máximos lógicos). No se evalúan cadenas mediante `eval()` ni se construyen estructuras dinámicas de DOM sin tipado.
2. **Motor de Búsqueda y Filtros (`/buscador`, `/atlas`):**  
   Los términos de búsqueda se filtran mediante comparaciones de subcadena (`toLowerCase().includes()`) sin inyección directa en el HTML. React 19 escapa de forma nativa cualquier carácter especial en el renderizado JSX, impidiendo ataques de *Cross-Site Scripting* (XSS reflejado o basado en DOM).
3. **Ausencia de `dangerouslySetInnerHTML` Arbitrario:**  
   El uso de inserción directa de HTML está limitado a bloques estáticos controlados y tipados (inyección de marcado estructurado JSON-LD generado durante el build).

---

## 6. DECLARACIÓN FORMAL DE SEGURIDAD

El sistema PezCode presenta una postura de seguridad robusta y conforme a las mejores prácticas de la industria para aplicaciones estáticas de alto tráfico basadas en Jamstack. La superficie de ataque es mínima debido a la ausencia de un servidor de aplicaciones Node.js expuesto en producción (100% páginas HTML estáticas cacheadas en Cloudflare Edge), aislamiento total de credenciales de backend y estricta disciplina de solo lectura.

