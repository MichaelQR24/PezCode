import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Fish } from '@/app/peces/fishData';
import { getShortTitle } from '@/lib/shortTitle';
import { getSpeciesGroup } from '@/lib/speciesGroups';

/** Vuelve al catálogo desde una especie, o a la ficha de la especie desde una de sus variedades. */
export default function FichaBackLink({ currentFishId, allFish }: { currentFishId: string; allFish: Fish[] }) {
  const species = getSpeciesGroup(currentFishId, allFish)?.species;
  const isVariety = species !== undefined && species.id !== currentFishId;

  return (
    <Link
      href={isVariety ? `/peces/${species.id}` : '/peces'}
      className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors gap-2 mb-8 group"
    >
      <div className="p-2 bg-blue-50 rounded-xl group-hover:-translate-x-1 transition-transform">
        <ArrowLeft size={18} />
      </div>
      {isVariety ? `Volver a ${getShortTitle(species.title)}` : 'Volver a Peces'}
    </Link>
  );
}
