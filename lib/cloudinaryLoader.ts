import { getOptimizedCloudinaryUrl } from './imageUtils';

/**
 * Next.js Image Custom Loader para Cloudinary.
 * Delega en la utilidad centralizada de optimización garantizando transformaciones automáticas (f_auto, q_auto, c_limit).
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return getOptimizedCloudinaryUrl(src, { width, quality: quality || 'auto' });
}
