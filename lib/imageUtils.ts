/**
 * Utilidades de optimización y normalización de imágenes para PezCode.
 * Compatible con Cloudinary CDN y exportación estática de Next.js (unoptimized: true).
 */

import {
  LOCAL_IMAGE_MANIFEST,
  PUBLIC_ID_TO_SPECIES_ID,
  type LocalImageEntry,
  type LocalImageVariant,
} from './localImageManifest';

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
  /** Cuadrícula de Peces: Tarjetas de catálogo en móvil (340px) y escritorio (380px) */
  card: { width: 440, quality: 'auto' },
  /** Hero principal: Fichas técnicas (estándar y V2) y pez destacado en portada */
  hero: { width: 800, quality: 'auto' },
  /** Hero en dispositivos móviles compactos */
  heroMobile: { width: 640, quality: 'auto' },
  /** Iconos, selectores y comparadores en miniatura */
  mini: { width: 160, quality: 'auto' },
} as const;

export type CloudinaryPreset = keyof typeof CLOUDINARY_PRESETS;

export function extractCloudinaryPublicId(url: string): string | null {
  const uploadPath = url.trim().match(/^https?:\/\/res\.cloudinary\.com\/[^/?#]+\/image\/upload\/([^?#]+)/i);
  if (!uploadPath) return null;

  const segments = uploadPath[1].split('/');
  const versionIndex = segments.findIndex((segment) => /^v\d+$/.test(segment));
  const isTransformation = (segment: string) => /^(?:[a-z]{1,4}_|\$[a-z])/i.test(segment);
  const assetStart = versionIndex >= 0
    ? versionIndex + 1
    : segments.findIndex((segment, index) => index === segments.length - 1 || !isTransformation(segment));

  return segments.slice(assetStart).join('/').replace(/\.[^/.]+$/, '').toLowerCase() || null;
}

export function mapOptionsToLocalVariant(
  optionsOrPreset?: CloudinaryTransformOptions | CloudinaryPreset
): LocalImageVariant {
  const width = typeof optionsOrPreset === 'string'
    ? CLOUDINARY_PRESETS[optionsOrPreset]?.width
    : optionsOrPreset?.width;

  if (width !== undefined && width <= 220) return 'mini';
  if (width !== undefined && width <= 480) return 'card';
  return 'hero';
}

export function resolveLocalSpeciesImage(
  urlOrId: string | undefined | null,
  optionsOrPreset?: CloudinaryTransformOptions | CloudinaryPreset,
  manifestOverride?: Record<string, LocalImageEntry>
): string | null {
  if (typeof urlOrId !== 'string' || !urlOrId) return null;

  const manifest = manifestOverride ?? LOCAL_IMAGE_MANIFEST;
  let speciesId = urlOrId;
  if (!Object.prototype.hasOwnProperty.call(manifest, speciesId)) {
    const publicId = extractCloudinaryPublicId(urlOrId);
    if (!publicId || !Object.prototype.hasOwnProperty.call(PUBLIC_ID_TO_SPECIES_ID, publicId)) return null;
    speciesId = PUBLIC_ID_TO_SPECIES_ID[publicId];
  }

  const entry = manifest[speciesId];
  return entry?.available === true ? entry.variants[mapOptionsToLocalVariant(optionsOrPreset)] : null;
}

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
  const localImage = resolveLocalSpeciesImage(url, optionsOrPreset);
  if (localImage) return localImage;

  if (!url || typeof url !== 'string' || url.trim() === '') {
    return '/pezcode_banner.png';
  }

  // Conservar URLs locales o de orígenes externos que no correspondan a Cloudinary
  const uploadToken = '/upload/';
  const uploadIdx = url.indexOf(uploadToken);
  if (!/^(?:https?:)?\/\/res\.cloudinary\.com\//.test(url) || uploadIdx === -1) {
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

/**
 * Foto de una especie lista para mostrar, o `null` si está pendiente de reponer.
 * Las originales de Cloudinary de las especies del manifiesto se perdieron (HTTP 401), así que nunca se
 * solicitan: al marcar una especie como `available` en `localImageManifest.ts`, su foto local aparece sola.
 */
export function getSpeciesImageSrc(
  url: string | undefined | null,
  optionsOrPreset?: CloudinaryTransformOptions | CloudinaryPreset
): string | null {
  if (!url || !url.trim()) return null;
  const localImage = resolveLocalSpeciesImage(url, optionsOrPreset);
  if (localImage) return localImage;

  const publicId = extractCloudinaryPublicId(url);
  if (publicId && Object.prototype.hasOwnProperty.call(PUBLIC_ID_TO_SPECIES_ID, publicId)) return null;
  return getOptimizedCloudinaryUrl(url, optionsOrPreset);
}

/** Indica si la imagen publicada de la especie se creó con IA, para rotularla siempre como tal. */
export function isAiSpeciesImage(speciesId: string): boolean {
  if (!Object.prototype.hasOwnProperty.call(LOCAL_IMAGE_MANIFEST, speciesId)) return false;
  const entry = LOCAL_IMAGE_MANIFEST[speciesId];
  return entry.available && entry.aiGenerated === true;
}

/** Texto alternativo que no presenta como fotografía una imagen creada con IA. */
export function getSpeciesImageAlt(speciesId: string, title: string, scientific?: string): string {
  const name = scientific ? `${title} (${scientific})` : title;
  return isAiSpeciesImage(speciesId) ? `${name}, imagen creada con IA` : name;
}

/** URL absoluta para Open Graph y JSON-LD; usa el banner de PezCode mientras la foto esté pendiente. */
export function getSpeciesShareImageUrl(url: string | undefined | null): string {
  return getAbsoluteImageUrl(getSpeciesImageSrc(url, 'hero'));
}

export function getAbsoluteImageUrl(
  url: string | undefined | null,
  optionsOrPreset?: CloudinaryTransformOptions | CloudinaryPreset,
  siteOrigin = 'https://pezcode.me'
): string {
  const resolvedUrl = getOptimizedCloudinaryUrl(url, optionsOrPreset);
  return resolvedUrl.startsWith('/') ? `${siteOrigin.replace(/\/+$/, '')}${resolvedUrl}` : resolvedUrl;
}
