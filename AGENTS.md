# Pezcode - Documentación del Proyecto

## Descripción General
Pezcode es una plataforma web dedicada a la educación y recursos para acuaristas, enfocada en la acuariofilia tropical. El sitio proporciona herramientas inteligentes, información detallada sobre especies de peces, calculadoras para parámetros de acuario y guías de cuidado experto.

## Tecnología y Stack
- **Framework**: Next.js 16.0.10 (con App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4 con PostCSS
- **Fuentes**: Google Fonts (Geist y Geist Mono)
- **Servidor**: Aplicación estática (output: 'export')
- **Editor de código**: Compatible con desarrollo en Windows

## Estructura del Proyecto
```
app/
├── layout.tsx (diseño raíz con metadata global)
├── page.tsx (página de inicio)
├── atlas/ (sección de fichas de peces)
│   ├── [fishId]/ (rutas dinámicas para cada pez)
│   ├── fishData.ts (base de datos de peces)
│   └── page.tsx (listado de todos los peces)
├── calculadoras/ (herramientas de cálculo para acuarios)
├── compatibilidad/ (herramientas de compatibilidad entre especies)
├── contacto/ (página de contacto)
├── aprende/ (contenido educativo)
├── faq/ (preguntas frecuentes)
├── buscador/ (funcionalidad de búsqueda)
├── trucos-y-ahorro/ (consejos y ahorro en acuariofilia)
└── páginas legales (privacidad, términos, cookies, etc.)
```

## Características Principales

### 1. Atlas de Peces
- Base de datos de 12 especies de peces tropicales
- Fichas técnicas detalladas con:
  - Nombre científico y común
  - Origen geográfico
  - Parámetros de agua (temperatura, pH, dureza)
  - Comportamiento y compatibilidad
  - Requisitos del acuario
  - Notas expertas de ingeniería acuícola

### 2. Herramientas de Cálculo
- Calculadoras para parámetros de acuario
- Herramientas de compatibilidad entre especies
- Recursos para determinar capacidad del acuario

### 3. Contenido Educativo
- Guías detalladas de cuidado
- Consejos para principiantes y expertos
- Recomendaciones basadas en fuentes científicas

### 4. SEO y Rendimiento
- Implementación de sitemap dinámico
- Schema markup estructurado
- Metadatos optimizados para cada página
- Open Graph y Twitter Cards
- Canonical URLs
- Responsive design

## Base de Datos de Peces
La aplicación incluye una base de datos integrada de especies de peces en `app/atlas/fishData.ts` con las siguientes propiedades:
- `id`: Identificador único
- `title`: Nombre común del pez
- `scientific`: Nombre científico
- `origin`: Origen geográfico
- `popularity`: Descripción de popularidad y características
- `params`: Parámetros de agua (temperatura, pH, dureza)
- `aquarium`: Requisitos del acuario
- `behavior`: Comportamiento del pez
- `compatibility`: Compatibilidad con otras especies
- `engineerTip`: Notas expertas de ingeniería acuícola

## Componentes Principales
- `Navbar.tsx`: Navegación principal con enlaces a todas las secciones
- `GoogleAdSense.tsx`: Integración de anuncios de Google AdSense
- `GoogleAd.tsx`: Componentes de anuncios específicos
- Componentes de herramientas de compatibilidad

## Metodología de Desarrollo
- Enfoque en contenido educativo y científico
- Énfasis en la tenencia responsable de peces
- Diseño centrado en el usuario con experiencia visual atractiva
- Implementación de mejores prácticas de SEO
- Código limpio y mantenible con TypeScript

## Público Objetivo
- Acuaristas principiantes y experimentados
- Personas interesadas en la acuariofilia tropical
- Estudiantes y educadores en biología/acuicultura
- Comunidades de entusiastas de la vida acuática

## Objetivos del Proyecto
- Educar sobre el cuidado responsable de peces
- Proporcionar información científica precisa y actualizada
- Fomentar prácticas éticas en la acuariofilia
- Crear una comunidad de acuaristas informados
- Ofrecer herramientas útiles para el mantenimiento de acuarios

## Aspectos Legales y de Seguridad
- Páginas de privacidad, términos de servicio y cookies
- Advertencias claras sobre el uso educativo de la información
- Descargo de responsabilidad médica para animales
- Compromiso con la seguridad y calidad

## Internacionalización
- Contenido en español
- Consideración para usuarios hispanohablantes
- Enfoque en el mercado latinoamericano y español

## Monetización
- Integración de Google AdSense
- Posibilidad de anuncios para marcas de acuariofilia
- Enfoque en contenido de valor para mantener audiencia

## Futuras Expansiones
- Posible adición de más especies de peces
- Expansión a acuariofilia de agua salada
- Funcionalidades de comunidad de usuarios
- Integración con expertos veterinarios
- Aplicación móvil

## Historial de Versiones de Mejoras SEO

### Fase 1: SEO Técnico (Completada)
- **sitemap.ts dinámico**: Creación de sitemap dinámico que incluye automáticamente todas las páginas de peces individuales
  - Incluye todas las rutas estáticas del sitio
  - Genera dinámicamente rutas para todas las páginas de peces individuales
  - Incluye frecuencia de cambio y prioridad adecuadas
  - Se actualiza automáticamente cuando se añaden nuevos peces

- **robots.ts dinámico**: Creación de archivo robots dinámico
  - Define reglas de rastreo para motores de búsqueda
  - Incluye la referencia al sitemap
  - Especifica páginas que deben ser excluidas del rastreo

- **Schema markup en páginas de peces**: Mejora de páginas de detalles de peces con datos estructurados
  - Metadatos más completos (Open Graph, Twitter Cards, canonical URL)
  - Schema markup estructurado en formato JSON-LD
  - Información más detallada para mejorar la visibilidad en motores de búsqueda

### Fase 2: Optimización de Contenido (Completada)
- **Contenido estructurado en páginas de peces**: Reorganización del contenido en formato pregunta-respuesta
  - Secciones de preguntas frecuentes sobre cada especie de pez
  - Información estructurada que puede posicionar para fragmentos destacados
  - Mejora de la experiencia de usuario y estructura del contenido

- **Esquema FAQ**: Implementación de componente FAQ y schema markup
  - Componente de FAQ reutilizable con animaciones
  - Schema markup estructurado en formato JSON-LD para FAQPage
  - Sistema de acordeón para mejor experiencia de usuario

- **Mejora de enlaces internos**: Optimización de la estructura de enlaces internos
  - Actualización de la página principal con enlaces estratégicos
  - Mejora de la navegación entre secciones del sitio
  - Estructura de enlaces lógica y útil para SEO

- **Optimización de imágenes**: Mejora del texto alternativo y metadatos de imágenes
  - Logo con texto alternativo descriptivo
  - Etiquetas ARIA y títulos SVG donde era necesario
  - Actualización de metadatos Open Graph y Twitter Cards
  - Mejora de la accesibilidad y SEO de imágenes

### Fase 3: SEO Avanzado (Completada)
- **Breadcrumb Schema**: Implementación de esquema de migas de pan para mejorar la estructura de navegación
  - Componente reutilizable de Breadcrumbs para todas las páginas
  - Schema markup estructurado en formato JSON-LD para BreadcrumbList
  - Mejora de la experiencia de usuario con navegación clara
  - Aumento del valor SEO con estructura de datos jerárquica

- **Integración de Google Analytics**: Implementación de seguimiento de análisis web
  - Archivo de utilidades gtag para Google Analytics
  - Componente de Google Analytics que rastrea vistas de página
  - Seguimiento de interacciones del usuario para análisis de comportamiento
  - Configuración para integración con Google Search Console

### Fase 4: Análisis y Corrección de Estructura (Completada)
- **Corrección de estructura de proyecto**: Identificación y eliminación de directorios incorrectos
  - Eliminación de directorios vacíos `app/components` y `app/lib` que no pertenecían allí
  - Corrección de la estructura para seguir las mejores prácticas de Next.js

- **Optimización de recursos**: Limpieza de archivos innecesarios y organización de recursos
  - Eliminación de archivos estáticos duplicados (robots.txt y sitemap.xml del directorio público)
  - Eliminación de archivos SVG de ejemplo no utilizados
  - Creación del directorio `public/images/fish` para imágenes de peces

- **Actualización completa de metadatos**: Asegurar consistencia en todas las páginas
  - Implementación de `metadataBase` en todas las páginas principales
  - Adición de metadatos Open Graph y Twitter Cards a todas las páginas
  - Establecimiento de URLs canónicas correctas
  - Verificación de que todas las páginas tengan metadatos completos

- **Verificación de integridad**: Análisis completo del proyecto para detectar errores
  - Confirmación de que todas las rutas y referencias son correctas
  - Validación de que no hay archivos mal colocados o sin usar
  - Aseguramiento de que no hay conflictos entre archivos estáticos y dinámicos