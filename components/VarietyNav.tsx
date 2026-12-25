import Link from 'next/link';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getShortTitle } from '@/lib/shortTitle';
import { getShortVarieties, type ShortVariety } from '@/lib/shortVarieties';
import { getSpeciesGroup, groupBySpecies } from '@/lib/speciesGroups';
import type { Fish } from '@/app/peces/fishData';

/** Especies distintas que suelen confundirse o compararse; nunca se presentan como variedades. */
const RELATED_SPECIES: readonly (readonly string[])[] = [
  ['guppy', 'guppy-endler'],
  ['neon-tetra', 'neon-verde'],
  ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai'],
  ['otocinclus', 'otocinclus-zebra'],
  ['kuhli', 'locha-kuhli-negra'],
  ['borrachito', 'borrachito-verdadero'],
];

interface VarietyNavProps {
  currentFishId: string;
  allFish: Fish[];
}

const GRID = 'grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4';

function FishTile({ fish, label, isCurrent }: { fish: Fish; label: string; isCurrent: boolean }) {
  const title = getShortTitle(fish.title);
  const content = (
    <>
      <SpeciesPicture speciesId={fish.id} speciesName={title} preset="card" aspectClass="aspect-[16/10]" />
      <div className="p-3 sm:p-4">
        <span className="block font-bold text-slate-900">{title}</span>
        <span className="block mt-1 text-sm text-slate-600">{isCurrent ? 'Estás en esta ficha' : label}</span>
      </div>
    </>
  );
  const frame = 'block overflow-hidden rounded-2xl bg-white border';
  return isCurrent ? (
    <div aria-current="page" className={`${frame} border-blue-500 ring-1 ring-blue-500`}>{content}</div>
  ) : (
    <Link href={`/peces/${fish.id}`} className={`${frame} border-slate-200 hover:border-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600`}>
      {content}
    </Link>
  );
}

/** Variedad sin ficha propia: el texto completo está en la página de su especie. */
function ShortVarietyTile({ variety, isSpeciesPage }: { variety: ShortVariety; isSpeciesPage: boolean }) {
  const content = (
    <>
      <SpeciesPicture speciesId={variety.id} speciesName={variety.name} preset="card" aspectClass="aspect-[16/10]" />
      <div className="p-3 sm:p-4">
        <span className="block font-bold text-slate-900">{variety.name}</span>
        {isSpeciesPage ? (
          <>
            <span className="block mt-1 text-sm text-slate-800 leading-snug">{variety.trait}</span>
            <span className="block mt-2 text-sm text-slate-600 leading-snug">{variety.note}</span>
          </>
        ) : <span className="block mt-1 text-sm text-slate-600">Variedad</span>}
      </div>
    </>
  );
  const frame = 'block overflow-hidden rounded-2xl bg-white border border-slate-200';
  return isSpeciesPage ? (
    <article id={variety.id} className={`${frame} scroll-mt-24`}>{content}</article>
  ) : (
    <Link href={`/peces/${variety.speciesId}#${variety.id}`} className={`${frame} hover:border-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600`}>
      {content}
    </Link>
  );
}

/** Galería de la especie con sus variedades y, aparte, las especies cercanas que no son variedades. */
export function VarietyNav({ currentFishId, allFish }: VarietyNavProps) {
  const group = getSpeciesGroup(currentFishId, allFish);
  if (!group) return null;

  const { species, varieties } = group;
  const isSpecies = species.id === currentFishId;
  const shortVarieties = getShortVarieties(species.id);
  const relatedIds = RELATED_SPECIES.find((ids) => ids.includes(species.id)) ?? [];
  const relatives = groupBySpecies(allFish)
    .map((item) => item.species)
    .filter((fish) => fish.id !== species.id && relatedIds.includes(fish.id));
  if (varieties.length + shortVarieties.length === 0 && relatives.length === 0) return null;

  return (
    <section id="variedades" aria-label="Variedades y especies cercanas" className="mb-12 not-prose space-y-8">
      {varieties.length + shortVarieties.length > 0 && (
        <div data-testid="species-varieties">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            {isSpecies ? 'Variedades de' : 'Más variedades de'} {getShortTitle(species.title)}
          </h2>
          <p className="mt-1 mb-5 text-slate-600">
            Todas pertenecen a la misma especie, <em>{species.scientific}</em>.
            {shortVarieties.length > 0 && isSpecies ? ' Se cuidan igual, salvo lo que indica cada una.' : ''}
            {varieties.length > 0 ? ' Toca las que dicen «Ver ficha» para saber más.' : ''}
          </p>
          <div className={GRID}>
            {!isSpecies && <FishTile fish={species} label="Ficha general" isCurrent={false} />}
            {varieties.map((fish) => (
              <FishTile key={fish.id} fish={fish} label="Ver ficha" isCurrent={fish.id === currentFishId} />
            ))}
            {shortVarieties.map((variety) => <ShortVarietyTile key={variety.id} variety={variety} isSpeciesPage={isSpecies} />)}
          </div>
        </div>
      )}
      {relatives.length > 0 && (
        <div data-testid="species-relatives">
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Especies cercanas</h2>
          <p className="mt-1 mb-5 text-slate-600">Se parecen, pero son especies distintas y tienen su propia ficha.</p>
          <div className={GRID}>
            {relatives.map((fish) => (
              <FishTile key={fish.id} fish={fish} label={fish.scientific} isCurrent={false} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
