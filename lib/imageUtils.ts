/**
 * Utilidades de optimización de imágenes para PezCode.
 * Compatible con Cloudinary CDN y exportación estática de Next.js (unoptimized: true).
 */

export interface CloudinaryTransformOptions {
  width?: number;
  quality?: string | number;
}

/**
 * Optimiza URLs de Cloudinary inyectando transformaciones seguras:
 * - `f_auto`: Conversión automática a formatos modernos (AVIF / WebP) según soporte del navegador.
 * - `q_auto`: Compresión perceptualmente sin pérdidas para máxima eficiencia.
 * - `w_[width]`: Escala la imagen al ancho visual requerido sin descargar resoluciones excesivas.
 * - `c_limit`: Mantiene la proporción de aspecto original sin recortar ni deformar la imagen.
 *
 * Si la URL no pertenece a Cloudinary o ya posee transformaciones, se retorna intacta.
 */
export function getOptimizedCloudinaryUrl(
  url: string | undefined | null,
  options: CloudinaryTransformOptions = {}
): string {
  if (!url || typeof url !== 'string') {
    return '/pezcode_banner.png';
  }

  // Conservar URLs locales o de otros orígenes
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url;
  }

  // Evitar duplicar transformaciones si ya existen en la ruta
  if (
    url.includes('/upload/f_auto') ||
    url.includes('/upload/w_') ||
    url.includes('/upload/c_')
  ) {
    return url;
  }

  const width = options.width || 800;
  const quality = options.quality || 'auto';
  const transform = `f_auto,q_${quality},w_${width},c_limit`;

  return url.replace('/upload/', `/upload/${transform}/`);
}

