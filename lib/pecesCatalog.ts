import type { SpeciesEditorialV2 } from '@/app/atlas/[fishId]/v2/types';
import { v2SpeciesMap } from '@/app/atlas/[fishId]/v2/data';
import type { Fish } from '@/app/atlas/fishData';
import type { FishDifficultyLevel, FishOfTheDayEntry } from '@/lib/fishOfTheDay';
import fishBackupData from '@/scripts/fish-data-backup.json';

export type PecesSizeCategory = 'pequeno' | 'mediano' | 'grande';
export type PecesCareGroup = 'Comunitarios' | 'Cuidados específicos';
export type PecesBehaviorFilter = 'comunitario' | 'cardumen' | 'fondo' | 'territorial';
export type PecesSortOption = 'default' | 'az' | 'za' | 'volume-asc';
export type TaxonomicScope = 'especie' | 'genero' | 'subfamilia';

export interface PezCatalogEntry {
  slug: string;
  commonName: string;
  scientificName: string;
  taxonomicScope: TaxonomicScope;
  taxonomicNote?: string;
  family: string;
  careGroup: PecesCareGroup;
  behaviors: readonly PecesBehaviorFilter[];
  shortDescription: string;
  /** Datos numéricos estructurados (null cuando no estén verificados; jamás se confunden con 0). */
  minLiters: number | null;
  tempMinC: number | null;
  tempMaxC: number | null;
  adultSizeMaxCm: number | null;
  sizeCategory: PecesSizeCategory | null;
  difficulty: FishDifficultyLevel | null;
  /** Textos verificados visibles en ficha y tarjetas. */
  volumeLabel: string;
  tempLabel: string;
  phLabel: string;
  ghLabel: string;
  adultSizeLabel: string;
  dietLabel: string;
  socialBehaviorLabel: string;
  swimmingZoneLabel: string;
  /** Estado editorial de publicación (actualmente pendiente de fotografías reales aprobadas). */
  approvedForProduction: boolean;
  photoStatus: 'pending';
  photoCreditNote: string;
  feedingNote?: string;
  compatibilityNote?: string;
  editorialV2: SpeciesEditorialV2;
}

export interface PecesFilterState {
  query: string;
  family: string;
  careGroup: '' | PecesCareGroup;
  volumeLitersRaw: string;
  temperatureCRaw: string;
  sizeCategory: '' | PecesSizeCategory;
  behavior: '' | PecesBehaviorFilter;
  difficulty: '' | FishDifficultyLevel;
  sort: PecesSortOption;
}

export const INITIAL_PECES_FILTERS: PecesFilterState = {
  query: '',
  family: '',
  careGroup: '',
  volumeLitersRaw: '',
  temperatureCRaw: '',
  sizeCategory: '',
  behavior: '',
  difficulty: '',
  sort: 'default',
};

const backupById = new Map<string, Fish>(
  (fishBackupData as Fish[]).filter((f) => Boolean(f?.id)).map((f) => [f.id, f])
);

/** Total de especies preservadas en el respaldo local (66). */
export const PRESERVED_SPECIES_COUNT = backupById.size;

/**
 * Seis especies de referencia para Etapa 02.1, respaldadas por el contenido
 * científico verificado de Editorial V2 (sin historias ficticias ni datos inventados).
 */
export const PECES_CATALOG: readonly PezCatalogEntry[] = [
  {
    slug: 'betta',
    commonName: 'Betta',
    scientificName: 'Betta splendens',
    taxonomicScope: 'especie',
    family: 'Osphronemidae',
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
    dietLabel: v2SpeciesMap.betta.verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap.betta.verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap.betta.verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap.betta,
    feedingNote: backupById.get('betta')?.feeding,
    compatibilityNote: backupById.get('betta')?.compatibility,
  },
  {
    slug: 'guppy',
    commonName: 'Guppy',
    scientificName: 'Poecilia reticulata',
    taxonomicScope: 'especie',
    family: 'Poeciliidae',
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
    dietLabel: v2SpeciesMap.guppy.verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap.guppy.verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap.guppy.verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap.guppy,
    feedingNote: backupById.get('guppy')?.feeding,
    compatibilityNote: backupById.get('guppy')?.compatibility,
  },
  {
    slug: 'neon-tetra',
    commonName: 'Tetra neón',
    scientificName: 'Paracheirodon innesi',
    taxonomicScope: 'especie',
    family: 'Characidae',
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
    dietLabel: v2SpeciesMap['neon-tetra'].verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap['neon-tetra'].verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap['neon-tetra'].verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap['neon-tetra'],
    feedingNote: backupById.get('neon-tetra')?.feeding,
    compatibilityNote: backupById.get('neon-tetra')?.compatibility,
  },
  {
    slug: 'barbo-tigre',
    commonName: 'Barbo tigre',
    scientificName: 'Puntigrus tetrazona',
    taxonomicScope: 'especie',
    family: 'Cyprinidae',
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
    dietLabel: v2SpeciesMap['barbo-tigre'].verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap['barbo-tigre'].verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap['barbo-tigre'].verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap['barbo-tigre'],
    feedingNote: backupById.get('barbo-tigre')?.feeding,
    compatibilityNote: backupById.get('barbo-tigre')?.compatibility,
  },
  {
    slug: 'ancistrus',
    commonName: 'Ancistrus',
    scientificName: 'Ancistrus sp.',
    taxonomicScope: 'genero',
    taxonomicNote: 'Ficha a nivel de género (Ancistrus sp., loricáridos de porte contenido).',
    family: 'Loricariidae',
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
    dietLabel: v2SpeciesMap.ancistrus.verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap.ancistrus.verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap.ancistrus.verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap.ancistrus,
    feedingNote: backupById.get('ancistrus')?.feeding,
    compatibilityNote: backupById.get('ancistrus')?.compatibility,
  },
  {
    slug: 'cory',
    commonName: 'Corydoras',
    scientificName: 'Corydoradinae',
    taxonomicScope: 'subfamilia',
    taxonomicNote:
      'Ficha de grupo/subfamilia (Corydoradinae; revisión filogenética Dias et al. 2024: Hoplisoma, Osteogaster y Brochis).',
    family: 'Callichthyidae',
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
    dietLabel: v2SpeciesMap.cory.verifiedParams.dietCategory,
    socialBehaviorLabel: v2SpeciesMap.cory.verifiedParams.socialBehavior,
    swimmingZoneLabel: v2SpeciesMap.cory.verifiedParams.swimmingZone,
    approvedForProduction: false,
    photoStatus: 'pending',
    photoCreditNote: 'La imagen de esta ficha es ilustrativa y se creó con IA (Google Gemini). No es una fotografía del animal.',
    editorialV2: v2SpeciesMap.cory,
    feedingNote: backupById.get('cory')?.feeding,
    compatibilityNote: backupById.get('cory')?.compatibility,
  },
];

export function getPezBySlug(slug: string): PezCatalogEntry | undefined {
  return PECES_CATALOG.find((item) => item.slug === slug);
}

export function getPecesFamilies(items: readonly PezCatalogEntry[] = PECES_CATALOG): string[] {
  return [...new Set(items.map((item) => item.family))].sort((a, b) => a.localeCompare(b, 'es'));
}

export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function parseOptionalPositiveNumber(raw: string): number | null {
  const trimmed = raw.trim().replace(',', '.');
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  return parsed;
}

/**
 * Filtra y ordena el catálogo de Peces diferenciando estrictamente los valores
 * desconocidos (`null`) de los valores reales: una especie sin dato verificado
 * no coincide con un filtro numérico activo.
 */
export function filterAndSortPeces(
  items: readonly PezCatalogEntry[],
  filters: PecesFilterState
): PezCatalogEntry[] {
  const q = normalizeSearchText(filters.query);
  const volumeFilter = parseOptionalPositiveNumber(filters.volumeLitersRaw);
  const tempFilter = parseOptionalPositiveNumber(filters.temperatureCRaw);

  const filtered = items.filter((item) => {
    if (q) {
      const searchable = normalizeSearchText(
        `${item.commonName} ${item.scientificName} ${item.family} ${item.shortDescription}`
      );
      if (!searchable.includes(q)) return false;
    }

    if (filters.family && item.family !== filters.family) return false;
    if (filters.careGroup && item.careGroup !== filters.careGroup) return false;
    if (filters.behavior && !item.behaviors.includes(filters.behavior)) return false;

    if (filters.sizeCategory) {
      if (item.sizeCategory === null || item.sizeCategory !== filters.sizeCategory) return false;
    }

    if (filters.difficulty) {
      if (item.difficulty === null || item.difficulty !== filters.difficulty) return false;
    }

    if (volumeFilter !== null) {
      if (item.minLiters === null || volumeFilter < item.minLiters) return false;
    }

    if (tempFilter !== null) {
      if (item.tempMinC === null || item.tempMaxC === null) return false;
      if (tempFilter < item.tempMinC || tempFilter > item.tempMaxC) return false;
    }

    return true;
  });

  if (filters.sort === 'az') {
    return [...filtered].sort((a, b) => a.commonName.localeCompare(b.commonName, 'es'));
  }
  if (filters.sort === 'za') {
    return [...filtered].sort((a, b) => b.commonName.localeCompare(a.commonName, 'es'));
  }
  if (filters.sort === 'volume-asc') {
    return [...filtered].sort((a, b) => {
      const va = a.minLiters ?? Number.POSITIVE_INFINITY;
      const vb = b.minLiters ?? Number.POSITIVE_INFINITY;
      return va - vb || a.commonName.localeCompare(b.commonName, 'es');
    });
  }

  return filtered;
}

/**
 * Conecta el catálogo de Peces con `FishOfTheDayCard` usando exclusivamente
 * especies aprobadas para publicación comercial. Mientras `approvedForProduction`
 * sea `false`, devuelve `[]` (cero publicación prematura).
 */
export function getApprovedFishOfTheDayEntries(
  items: readonly PezCatalogEntry[] = PECES_CATALOG
): FishOfTheDayEntry[] {
  return items
    .filter((item) => item.approvedForProduction)
    .map((item) => ({
      id: item.slug,
      commonName: item.commonName,
      scientificName: item.scientificName,
      shortDescription: item.shortDescription,
      temperature: item.tempLabel,
      waterParameters: `pH ${item.phLabel} · ${item.ghLabel}`,
      adultSize: item.adultSizeLabel,
      difficulty: item.difficulty ?? undefined,
      href: `/peces/${item.slug}`,
    }));
}


/** Categorías de Inicio respaldadas por los filtros existentes; no infiere compatibilidad. */
export function getHomeCategoryFilters(category: string | null): Partial<PecesFilterState> | null {
  switch (category) {
    case 'principiantes': return { difficulty: 'Fácil' };
    case 'comunitarios': return { careGroup: 'Comunitarios' };
    case 'acuario-60l': return { volumeLitersRaw: '60' };
    case 'cuidados-especificos': return { careGroup: 'Cuidados específicos' };
    default: return null;
  }
}

/** Datos reales de referencia para revisión visual; no cambia la aprobación editorial. */
export function getPreviewFishOfTheDayEntries(items: readonly PezCatalogEntry[] = PECES_CATALOG): FishOfTheDayEntry[] {
  return items.map(item => ({
    id: item.slug,
    commonName: item.commonName,
    scientificName: item.scientificName,
    shortDescription: item.shortDescription,
    temperature: item.tempLabel,
    waterParameters: `pH ${item.phLabel} · ${item.ghLabel}`,
    adultSize: item.adultSizeLabel,
    difficulty: item.difficulty ?? undefined,
    href: `/peces/${item.slug}`,
  }));
}
