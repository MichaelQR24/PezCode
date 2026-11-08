/**
 * Utilidades de optimización y normalización de imágenes para PezCode.
 * Compatible con Cloudinary CDN y exportación estática de Next.js (unoptimized: true).
 */

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: string | number;
}

/**
 * Presets estandarizados para maximizar la tasa de aciertos de caché (CDN cache hit ratio)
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
 * Optimiza URLs de Cloudinary inyectando transformaciones seguras:
 * - `f_auto`: Conversión automática a formatos modernos (AVIF / WebP) según cabeceras Accept.
 * - `q_auto`: Compresión perceptualmente sin pérdidas calibrada por el motor de Cloudinary.
 * - `w_[width]`: Escala la imagen al ancho visual requerido para evitar descargas desproporcionadas.
 * - `c_limit`: Mantiene la proporción de aspecto original sin distorsión ni recorte involuntario.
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

  // Conservar URLs locales o de orígenes externos no pertenecientes a Cloudinary
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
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

  // Si la URL ya contiene transformaciones de Cloudinary bajo /upload/
  const uploadIndex = url.indexOf('/upload/');
  const afterUpload = url.slice(uploadIndex + '/upload/'.length);

  // Detectar si el segmento inmediato tras /upload/ contiene parámetros de transformación
  const firstSlashIndex = afterUpload.indexOf('/');
  if (firstSlashIndex !== -1) {
    const firstSegment = afterUpload.slice(0, firstSlashIndex);
    // Si el segmento es una transformación Cloudinary existente (contiene f_, w_, q_, c_, e_, etc.)
    if (
      firstSegment.includes('f_auto') ||
      firstSegment.includes('w_') ||
      firstSegment.includes('c_') ||
      firstSegment.includes('q_')
    ) {
      // Si ya tiene exactamente la transformación objetivo, devolver intacta
      if (firstSegment === targetTransform) {
        return url;
      }
      // Si tiene una transformación diferente pero se especificó una nueva explícitamente, normalizar
      if (optionsOrPreset !== undefined) {
        return `${url.slice(0, uploadIndex)}/upload/${targetTransform}/${afterUpload.slice(firstSlashIndex + 1)}`;
      }
      return url;
    }
  }

  return url.replace('/upload/', `/upload/${targetTransform}/`);
}
