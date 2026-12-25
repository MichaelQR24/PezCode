import { isAiSpeciesImage } from '@/lib/imageUtils';

/** Aviso visible bajo la imagen de una especie cuando se creó con IA. */
export default function AiImageNote({ speciesId }: { speciesId: string }) {
  if (!isAiSpeciesImage(speciesId)) return null;
  return (
    <p className="mt-2 text-xs text-slate-600">
      Imagen ilustrativa creada con IA. No es una fotografía del animal.
    </p>
  );
}
