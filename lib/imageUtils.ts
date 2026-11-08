/**
 * Utilidades de optimización y normalización de imágenes para PezCode.
 * Compatible con Cloudinary CDN y exportación estática de Next.js (unoptimized: true).
 */

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: string | number;
}

/**
 * Presets estandarizados para consolidar el uso de la caché perimetral (CDN cache)
 * y prevenir la proliferación de transformaciones heterogéneas.
 */
export const CLOUDINARY_PRESETS = {
  /** Miniaturas compactas: Buscador, tarjetas de comparación y navegación */
  thumbnail: { width: 360, quality: 'auto' },
  /** Cuadrícula del Atlas: Tarjetas de catálogo en móvil (340px) y escritorio (380px) */
  card: { width: 440, quality: 'auto' },
  /** Hero principal: Fichas técnicas (estándar y V2) y pez destacado en portada */
  hero: { width: 800, quality: 'auto' },
  /** Hero en dispositivos móviles compactos */
  heroMobile: { width: 640, quality: 'auto' },
  /** Iconos, selectores y comparadores en miniatura */
  mini: { width: 160, quality: 'auto' },
} as const;

export type CloudinaryPreset = keyof typeof CLOUDINARY_PRESETS;

/**
 * Optimiza y normaliza URLs de Cloudinary inyectando transformaciones seguras:
 * - `f_auto`: Negociación automática de formato moderno (AVIF / WebP) según cabeceras Accept.
 * - `q_auto`: Compresión perceptualmente calibrada por el motor gráfico de Cloudinary.
 * - `w_[width]`: Escala la imagen al ancho visual requerido sin descargar resoluciones excesivas.
 * - `c_limit`: Mantiene la proporción de aspecto original sin distorsión ni recorte involuntario.
 *
 * Soporta de forma robusta:
 * - URLs originales sin transformar (con o sin segmento de versión `v\d+/`).
 * - URLs con transformaciones previas simples o encadenadas en múltiples segmentos.
 * - URLs con parámetros de efectos (`e_blur`, `e_sharpen`, etc.).
 * - Múltiples formatos de origen (.png, .jpg, .jpeg, .webp, .avif).
 * - Conservación intacta de URLs locales y orígenes externos.
 *
 * @param url URL de la imagen en Cloudinary, local o externa.
 * @param optionsOrPreset Opciones numéricas o nombre del preset estandarizado.
 */
export function getOptimizedCloudinaryUrl(
  url: string | undefined | null,
  optionsOrPreset?: CloudinaryTransformOptions | CloudinaryPreset
): string {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return '/pezcode_banner.png';
  }

  // Conservar URLs locales o de orígenes externos que no correspondan a Cloudinary
  const uploadToken = '/upload/';
  const uploadIdx = url.indexOf(uploadToken);
  if (!url.includes('res.cloudinary.com') || uploadIdx === -1) {
    return url;
  }

  // Resolver opciones según preset o configuración personalizada
  let resolvedOptions: CloudinaryTransformOptions = {};
  if (typeof optionsOrPreset === 'string' && optionsOrPreset in CLOUDINARY_PRESETS) {
    resolvedOptions = CLOUDINARY_PRESETS[optionsOrPreset as CloudinaryPreset];
  } else if (typeof optionsOrPreset === 'object' && optionsOrPreset !== null) {
    resolvedOptions = optionsOrPreset;
  }

  const width = resolvedOptions.width || 800;
  const quality = resolvedOptions.quality || 'auto';
  const targetTransform = `f_auto,q_${quality},w_${width},c_limit`;

  const prefix = url.slice(0, uploadIdx + uploadToken.length);
  const rest = url.slice(uploadIdx + uploadToken.length);

  // Extraer el camino del activo aislando cualquier segmento de transformación previo.
  // Caso 1: Existe un segmento canónico de versión de Cloudinary (v\d+/)
  const versionMatch = rest.match(/(?:^|\/)(v\d+\/.+)$/);
  let assetPath = '';
  let existingTransform = '';

  if (versionMatch) {
    assetPath = versionMatch[1];
    const transformPart = rest.slice(0, versionMatch.index);
    existingTransform = transformPart.replace(/^\/+|\/+$/g, '');
  } else {
    // Caso 2: Sin segmento de versión (e.g. /upload/transform/public_id.ext)
    const segments = rest.split('/');
    // Localizar el primer segmento que no parezca un parámetro de transformación
    const nonTransformIdx = segments.findIndex(
      (s) => !/^[a-z]{1,4}_|^(f_auto|q_auto)/i.test(s)
    );
    if (nonTransformIdx !== -1) {
      assetPath = segments.slice(nonTransformIdx).join('/');
      existingTransform = segments.slice(0, nonTransformIdx).join('/');
    } else {
      assetPath = segments[segments.length - 1];
      existingTransform = segments.slice(0, segments.length - 1).join('/');
    }
  }

  // Si la transformación existente ya es exactamente la solicitada, devolver URL intacta
  if (existingTransform === targetTransform) {
    return url;
  }

  return `${prefix}${targetTransform}/${assetPath}`;
}
