import type { Fish } from '@/app/peces/fishData';
import type { FishOfTheDayEntry } from '@/lib/fishOfTheDay';
import type {
  PecesBehaviorFilter,
  PecesCareGroup,
  PecesGroup,
  PecesSizeCategory,
  PezCatalogEntry,
} from '@/lib/pecesFilters';
import { getShortTitle } from '@/lib/shortTitle';
import { getShortVarieties } from '@/lib/shortVarieties';
import { groupBySpecies } from '@/lib/speciesGroups';
import fishBackupData from '@/scripts/fish-data-backup.json';

/** Datos de una especie contrastados con su guía especializada; el grupo y las variedades salen del catálogo. */
type VerifiedEntry = Omit<PezCatalogEntry, 'group' | 'varieties'>;

interface EditorialTraits {
  careGroup: PecesCareGroup;
  behaviors: readonly PecesBehaviorFilter[];
  /** Tamaño adulto solo cuando la propia ficha lo indica. */
  size?: { maxCm: number; label: string };
}

/**
 * Seis especies de referencia, respaldadas por el contenido científico de su
 * guía especializada (`app/peces/[slug]/v2/data`).
 */
const REFERENCE_PECES: readonly VerifiedEntry[] = [
  {
    slug: 'betta',
    commonName: 'Betta',
    scientificName: 'Betta splendens',
    taxonomicScope: 'especie',
    careGroup: 'Cuidados específicos',
    behaviors: ['territorial'],
    shortDescription:
      'Laberíntido territorial de aguas cálidas y corriente suave. Requiere acuario ciclado con tapa y filtración atenuada.',
    minLiters: 20,
    tempMinC: 24,
    tempMaxC: 28,
    adultSizeMaxCm: 7,
    sizeCategory: 'mediano',
    difficulty: 'Fácil',
    volumeLabel: 'Desde 20 L',
    tempLabel: '24–28 °C',
    phLabel: '6.0–7.5',
    ghLabel: '5–15 dGH',
    adultSizeLabel: '6–7 cm',
  },
  {
    slug: 'guppy',
    commonName: 'Guppy',
    scientificName: 'Poecilia reticulata',
    taxonomicScope: 'especie',
    careGroup: 'Comunitarios',
    behaviors: ['comunitario'],
    shortDescription:
      'Vivíparo tropical activo de aguas medias a duras. Requiere proporción controlada de sexos o grupo de un solo sexo.',
    minLiters: 40,
    tempMinC: 22,
    tempMaxC: 28,
    adultSizeMaxCm: 6.5,
    sizeCategory: 'mediano',
    difficulty: 'Fácil',
    volumeLabel: 'Desde 40 L',
    tempLabel: '22–28 °C',
    phLabel: '7.0–8.2',
    ghLabel: '10–25 dGH',
    adultSizeLabel: '3–6.5 cm',
  },
  {
    slug: 'neon-tetra',
    commonName: 'Tetra neón',
    scientificName: 'Paracheirodon innesi',
    taxonomicScope: 'especie',
    careGroup: 'Comunitarios',
    behaviors: ['comunitario', 'cardumen'],
    shortDescription:
      'Carácido pacífico de cardumen estricto (10+ ejemplares) que necesita espacio horizontal de nado y agua estable.',
    minLiters: 60,
    tempMinC: 20,
    tempMaxC: 26,
    adultSizeMaxCm: 4,
    sizeCategory: 'pequeno',
    difficulty: 'Fácil',
    volumeLabel: 'Desde 60 L',
    tempLabel: '20–26 °C',
    phLabel: '6.0–7.2',
    ghLabel: '3–8 dGH',
    adultSizeLabel: '3.5–4 cm',
  },
  {
    slug: 'barbo-tigre',
    commonName: 'Barbo tigre',
    scientificName: 'Puntigrus tetrazona',
    taxonomicScope: 'especie',
    careGroup: 'Cuidados específicos',
    behaviors: ['cardumen', 'territorial'],
    shortDescription:
      'Ciprínido muy activo de cardumen jerárquico (8–12 ejemplares) para canalizar energía y reducir el picoteo de aletas.',
    minLiters: 80,
    tempMinC: 20,
    tempMaxC: 26,
    adultSizeMaxCm: 7,
    sizeCategory: 'mediano',
    difficulty: 'Intermedio',
    volumeLabel: 'Desde 80 L',
    tempLabel: '20–26 °C',
    phLabel: '6.0–8.0',
    ghLabel: '5–19 dGH',
    adultSizeLabel: '6–7 cm',
  },
  {
    slug: 'ancistrus',
    commonName: 'Ancistrus',
    scientificName: 'Ancistrus sp.',
    taxonomicScope: 'genero',
    careGroup: 'Comunitarios',
    behaviors: ['comunitario', 'fondo'],
    shortDescription:
      'Loricárido de fondo de talla manejable (10–15 cm) que requiere troncos naturales, refugios y dieta vegetal.',
    minLiters: 80,
    tempMinC: 23,
    tempMaxC: 27,
    adultSizeMaxCm: 15,
    sizeCategory: 'mediano',
    difficulty: 'Fácil',
    volumeLabel: 'Desde 80 L',
    tempLabel: '23–27 °C',
    phLabel: '6.5–7.5',
    ghLabel: '5–15 dGH',
    adultSizeLabel: '10–15 cm',
  },
  {
    slug: 'cory',
    commonName: 'Corydoras',
    scientificName: 'Corydoradinae',
    taxonomicScope: 'subfamilia',
    careGroup: 'Comunitarios',
    behaviors: ['comunitario', 'cardumen', 'fondo'],
    shortDescription:
      'Siluriformes bentónicos pacíficos de cardumen (6+ ejemplares) que requieren sustrato de arena fina para proteger sus barbillones.',
    minLiters: 60,
    tempMinC: 20,
    tempMaxC: 26,
    adultSizeMaxCm: 7,
    sizeCategory: 'mediano',
    difficulty: 'Fácil',
    volumeLabel: 'Desde 60 L',
    tempLabel: '20–26 °C',
    phLabel: '6.0–7.5',
    ghLabel: '3–12 dGH',
    adultSizeLabel: '4.5–7 cm',
  },
];

const GROUP_BY_CATEGORY: Readonly<Record<string, PecesGroup>> = {
  Laberíntidos: 'Bettas y gouramis',
  Vivíparos: 'Vivíparos',
  Tetras: 'Tetras y afines',
  Carácidos: 'Tetras y afines',
  Cíclidos: 'Cíclidos',
  'Cíclidos Enanos': 'Cíclidos',
  Ciprínidos: 'Barbos, rasboras y cebras',
  'Agua Fría': 'Agua fría',
  Siluriformes: 'Fondo y algas',
  Loricáridos: 'Fondo y algas',
  Lochas: 'Fondo y algas',
  Gyrinocheilids: 'Fondo y algas',
  Killis: 'Killis',
  Invertebrados: 'Gambas',
};

/** Clasificación de las demás especies según el comportamiento, la convivencia y el tamaño que indica su ficha. */
const EDITORIAL_TRAITS: Readonly<Record<string, EditorialTraits>> = {
  arlequin: { careGroup: 'Comunitarios', behaviors: ['comunitario'] },
  borrachito: { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen'] },
  'borrachito-verdadero': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen'] },
  cherry: { careGroup: 'Cuidados específicos', behaviors: ['comunitario'] },
  'chupa-algas-chino': { careGroup: 'Cuidados específicos', behaviors: ['territorial'], size: { maxCm: 25, label: '15–25 cm' } },
  'ciclido-limon': { careGroup: 'Cuidados específicos', behaviors: ['territorial'] },
  'corydoras-panda': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen', 'fondo'] },
  'corydoras-pimienta': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen', 'fondo'] },
  'corydoras-sterbai': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen', 'fondo'] },
  disco: { careGroup: 'Cuidados específicos', behaviors: ['cardumen'] },
  escalar: { careGroup: 'Cuidados específicos', behaviors: ['territorial'] },
  'falso-zorro-volador': { careGroup: 'Cuidados específicos', behaviors: ['territorial', 'fondo'] },
  goldfish: { careGroup: 'Cuidados específicos', behaviors: [] },
  'gourami-perla': { careGroup: 'Comunitarios', behaviors: ['comunitario'] },
  'guppy-endler': { careGroup: 'Comunitarios', behaviors: ['comunitario'], size: { maxCm: 3, label: '2–3 cm' } },
  'killi-payaso': { careGroup: 'Cuidados específicos', behaviors: [], size: { maxCm: 4, label: '3–4 cm' } },
  kuhli: { careGroup: 'Comunitarios', behaviors: ['comunitario', 'fondo'] },
  'locha-kuhli-negra': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'fondo'] },
  molly: { careGroup: 'Comunitarios', behaviors: ['comunitario'] },
  'neon-verde': { careGroup: 'Cuidados específicos', behaviors: ['cardumen'], size: { maxCm: 2.5, label: '2–2.5 cm' } },
  oscar: { careGroup: 'Cuidados específicos', behaviors: ['territorial'], size: { maxCm: 35, label: '30–35 cm' } },
  otocinclus: { careGroup: 'Comunitarios', behaviors: ['comunitario'], size: { maxCm: 4, label: '3–4 cm' } },
  'otocinclus-zebra': { careGroup: 'Comunitarios', behaviors: ['cardumen'] },
  'pez-hacha': { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen'] },
  platy: { careGroup: 'Comunitarios', behaviors: ['comunitario'] },
  ramirezi: { careGroup: 'Cuidados específicos', behaviors: ['territorial'], size: { maxCm: 7, label: '5–7 cm' } },
  sae: { careGroup: 'Comunitarios', behaviors: ['comunitario'], size: { maxCm: 15, label: '8–15 cm' } },
  swordtail: { careGroup: 'Comunitarios', behaviors: ['comunitario', 'territorial'] },
  zebra: { careGroup: 'Comunitarios', behaviors: ['comunitario', 'cardumen'] },
};

/** Las especies más buscadas abren el catálogo; después van las que tienen más variedades. */
const FIRST_SPECIES = [
  'betta', 'guppy', 'goldfish', 'neon-tetra', 'escalar', 'platy',
  'molly', 'oscar', 'barbo-tigre', 'ramirezi', 'disco', 'cory',
];

const allFish = fishBackupData as Fish[];

function getSizeCategory(maxCm: number): PecesSizeCategory {
  if (maxCm <= 5) return 'pequeno';
  return maxCm <= 15 ? 'mediano' : 'grande';
}

function toCatalogEntry(fish: Fish): VerifiedEntry {
  const traits = EDITORIAL_TRAITS[fish.id];
  if (!traits) throw new Error(`Falta la clasificación editorial de "${fish.id}" en el catálogo de Peces`);

  const volume = fish.aquarium.match(/Mínimo (\d+)(?:-\d+)? ?L(?:itros)?( por pez)?/);
  const temperature = fish.params.temp.match(/(\d+)-(\d+)/);
  return {
    slug: fish.id,
    commonName: getShortTitle(fish.title),
    scientificName: fish.scientific,
    taxonomicScope: 'especie',
    careGroup: traits.careGroup,
    behaviors: traits.behaviors,
    shortDescription: fish.popularity,
    minLiters: volume ? Number(volume[1]) : null,
    tempMinC: temperature ? Number(temperature[1]) : null,
    tempMaxC: temperature ? Number(temperature[2]) : null,
    adultSizeMaxCm: traits.size?.maxCm ?? null,
    sizeCategory: traits.size ? getSizeCategory(traits.size.maxCm) : null,
    difficulty: fish.difficulty,
    volumeLabel: volume ? `Desde ${volume[1]} L${volume[2] ?? ''}` : fish.aquarium,
    tempLabel: temperature ? `${temperature[1]}–${temperature[2]} °C` : fish.params.temp,
    phLabel: fish.params.ph.replace(' - ', '–'),
    ghLabel: fish.params.gh.replace(' - ', '–'),
    adultSizeLabel: traits.size?.label ?? null,
  };
}

function getStartPosition(slug: string): number {
  const position = FIRST_SPECIES.indexOf(slug);
  return position === -1 ? FIRST_SPECIES.length : position;
}

/** Las 35 especies del catálogo, cada una con sus variedades. */
export const PECES_CATALOG: readonly PezCatalogEntry[] = groupBySpecies(allFish)
  .map(({ species, varieties }) => ({
    ...(REFERENCE_PECES.find((entry) => entry.slug === species.id) ?? toCatalogEntry(species)),
    group: GROUP_BY_CATEGORY[species.category],
    varieties: [
      ...varieties.map((fish) => ({ slug: fish.id, name: getShortTitle(fish.title), trait: fish.popularity, hasPage: true })),
      ...getShortVarieties(species.id).map(({ id, name, trait }) => ({ slug: id, name, trait, hasPage: false })),
    ],
  }))
  .sort((a, b) =>
    getStartPosition(a.slug) - getStartPosition(b.slug)
    || b.varieties.length - a.varieties.length
    || a.commonName.localeCompare(b.commonName, 'es')
  );

function toFishOfTheDayEntry(item: VerifiedEntry): FishOfTheDayEntry {
  return {
    id: item.slug,
    commonName: item.commonName,
    scientificName: item.scientificName,
    shortDescription: item.shortDescription,
    temperature: item.tempLabel,
    waterParameters: `pH ${item.phLabel} · ${item.ghLabel}`,
    adultSize: item.adultSizeLabel ?? '',
    difficulty: item.difficulty ?? undefined,
    href: `/peces/${item.slug}`,
  };
}

/**
 * Especies de referencia aprobadas para el Pez del día en producción.
 * Mientras Michael no apruebe ninguna, devuelve `[]` (cero publicación prematura).
 */
const APPROVED_FISH_OF_THE_DAY: readonly string[] = [];

export function getApprovedFishOfTheDayEntries(): FishOfTheDayEntry[] {
  return REFERENCE_PECES.filter((item) => APPROVED_FISH_OF_THE_DAY.includes(item.slug)).map(toFishOfTheDayEntry);
}

/** Datos reales de referencia para revisión visual; no cambia la aprobación editorial. */
export function getPreviewFishOfTheDayEntries(): FishOfTheDayEntry[] {
  return REFERENCE_PECES.map(toFishOfTheDayEntry);
}
