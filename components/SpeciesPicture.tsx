import Image from 'next/image';
import PezPhotoPlaceholder from '@/components/PezPhotoPlaceholder';
import { getSpeciesImageAlt, resolveLocalSpeciesImage } from '@/lib/imageUtils';

interface SpeciesPictureProps {
  speciesId: string;
  speciesName: string;
  preset: 'hero' | 'card';
  aspectClass: string;
  variant?: 0 | 1 | 2;
  priority?: boolean;
}

/** Imagen local de la especie o, si todavía no existe, el marcador de imagen pendiente. */
export default function SpeciesPicture({ speciesId, speciesName, preset, aspectClass, variant, priority }: SpeciesPictureProps) {
  const src = resolveLocalSpeciesImage(speciesId, preset);
  if (!src) return <PezPhotoPlaceholder speciesName={speciesName} variant={variant} aspectClass={aspectClass} />;
  return (
    <div className={`relative overflow-hidden ${aspectClass}`}>
      <Image src={src} alt={getSpeciesImageAlt(speciesId, speciesName)} fill sizes="(max-width: 640px) 100vw, 560px"
        className="object-cover" priority={priority} />
    </div>
  );
}
