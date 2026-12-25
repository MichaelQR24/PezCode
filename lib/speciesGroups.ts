import type { Fish } from '@/app/atlas/fishData';
import fishBackup from '@/scripts/fish-data-backup.json';

export interface SpeciesGroup {
  /** Ficha de la especie; las variedades de selección cuelgan de ella. */
  species: Fish;
  varieties: Fish[];
}

const VARIETY_MARK = /\s+var\..*$/;

const CANONICAL_SCIENTIFIC = new Map(fishBackup.map((fish) => [fish.id, fish.scientific]));

/** Nombre científico según el catálogo canónico, para que un cambio en la base de datos no altere los grupos. */
function getCanonicalScientific(fish: Fish): string {
  return CANONICAL_SCIENTIFIC.get(fish.id) ?? fish.scientific;
}

/** Agrupa las fichas por especie. Solo comparten grupo las que tienen el mismo nombre científico. */
export function groupBySpecies(fishList: Fish[]): SpeciesGroup[] {
  const members = new Map<string, Fish[]>();
  for (const fish of fishList) {
    const key = getCanonicalScientific(fish).replace(VARIETY_MARK, '').trim();
    members.set(key, [...(members.get(key) ?? []), fish]);
  }
  return Array.from(members.values(), (group) => {
    const species = group.find((fish) => !VARIETY_MARK.test(getCanonicalScientific(fish))) ?? group[0];
    return { species, varieties: group.filter((fish) => fish !== species) };
  });
}

export function getSpeciesGroup(fishId: string, fishList: Fish[]): SpeciesGroup | undefined {
  return groupBySpecies(fishList).find(({ species, varieties }) =>
    [species, ...varieties].some((fish) => fish.id === fishId)
  );
}
