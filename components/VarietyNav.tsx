import Link from 'next/link';
import type { Fish } from '@/app/peces/fishData';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getShortTitle } from '@/lib/shortTitle';
import { getShortVarieties } from '@/lib/shortVarieties';

/** Especies distintas que suelen confundirse o compararse; nunca se presentan como variedades. */
const RELATED_SPECIES: readonly (readonly string[])[] = [
  ['guppy', 'guppy-endler'],
  ['neon-tetra', 'neon-verde'],
  ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai'],
  ['ancistrus', 'otocinclus', 'otocinclus-zebra'],
  ['kuhli', 'locha-kuhli-negra'],
  ['borrachito', 'borrachito-verdadero'],
  ['sae', 'falso-zorro-volador', 'chupa-algas-chino'],
];

const GRID = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4';
const FRAME = 'overflow-hidden rounded-2xl bg-white border border-slate-200';

/** Variedades de la especie, con su texto completo, y aparte las especies que se le parecen. */
export function VarietyNav({ species, allFish }: { species: Fish; allFish: Fish[] }) {
  const varieties = getShortVarieties(species.id);
  const relatedIds = RELATED_SPECIES.find((ids) => ids.includes(species.id)) ?? [];
  const relatives = allFish.filter((fish) => fish.id !== species.id && relatedIds.includes(fish.id));
  if (varieties.length === 0 && relatives.length === 0) return null;

  return (
    <section id="variedades" aria-label="Variedades y especies cercanas" className="mb-8 not-prose space-y-8 scroll-mt-24">
      {varieties.length > 0 && (
        <div data-testid="species-varieties">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Variedades de {getShortTitle(species.title)}</h2>
          <p className="mt-1 mb-4 text-slate-700">Son la misma especie y viven en la misma agua. Cambian el color, la forma y lo que se indica en cada una.</p>
          <div className={GRID}>
            {varieties.map((variety) => (
              <article key={variety.id} id={variety.id} className={`${FRAME} scroll-mt-24 target:ring-2 target:ring-blue-600`}>
                <SpeciesPicture speciesId={variety.id} speciesName={variety.name} preset="card" aspectClass="aspect-video" />
                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-900">{variety.name}</h3>
                  <p className="mt-1 text-slate-900">{variety.trait}</p>
                  <p className="mt-2 text-slate-700">{variety.note}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-600">Imágenes ilustrativas creadas con IA. No son fotografías.</p>
        </div>
      )}
      {relatives.length > 0 && (
        <div data-testid="species-relatives">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900">Peces que se le parecen</h2>
          <p className="mt-1 mb-4 text-slate-700">Son especies distintas y cada una tiene su ficha.</p>
          <div className={GRID}>
            {relatives.map((fish) => (
              <Link key={fish.id} href={`/peces/${fish.id}`} className={`block ${FRAME} hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-600`}>
                <SpeciesPicture speciesId={fish.id} speciesName={getShortTitle(fish.title)} preset="card" aspectClass="aspect-video" />
                <span className="block p-4">
                  <span className="block font-bold text-slate-900">{getShortTitle(fish.title)}</span>
                  <span className="block text-slate-600 italic">{fish.scientific}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
