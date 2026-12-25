import type { FishDifficultyLevel } from '@/lib/fishOfTheDay';

export type PecesSizeCategory = 'pequeno' | 'mediano' | 'grande';
export type PecesCareGroup = 'Comunitarios' | 'Cuidados específicos';
export type PecesBehaviorFilter = 'comunitario' | 'cardumen' | 'fondo' | 'territorial';
export type PecesSortOption = 'default' | 'az' | 'za' | 'volume-asc';
export type TaxonomicScope = 'especie' | 'genero' | 'subfamilia';

/** Grupos con los que se navega el catálogo; el orden es el de los botones. */
export const PECES_GROUPS = [
  'Bettas y gouramis',
  'Vivíparos',
  'Tetras y afines',
  'Cíclidos',
  'Barbos, rasboras y cebras',
  'Agua fría',
  'Fondo y algas',
  'Killis',
  'Gambas',
] as const;
export type PecesGroup = (typeof PECES_GROUPS)[number];

export interface PezVariety {
  slug: string;
  name: string;
  /** Cómo se reconoce. */
  trait: string;
  /** Las variedades breves no tienen página: se ven en la ficha de su especie. */
  hasPage: boolean;
}

export interface PezCatalogEntry {
  slug: string;
  commonName: string;
  scientificName: string;
  taxonomicScope: TaxonomicScope;
  group: PecesGroup;
  careGroup: PecesCareGroup;
  behaviors: readonly PecesBehaviorFilter[];
  shortDescription: string;
  /** Variedades de selección de la misma especie. */
  varieties: readonly PezVariety[];
  /** Datos numéricos estructurados (null cuando no estén verificados; jamás se confunden con 0). */
  minLiters: number | null;
  tempMinC: number | null;
  tempMaxC: number | null;
  adultSizeMaxCm: number | null;
  sizeCategory: PecesSizeCategory | null;
  difficulty: FishDifficultyLevel | null;
  /** Textos visibles en las tarjetas. */
  volumeLabel: string;
  tempLabel: string;
  phLabel: string;
  ghLabel: string;
  adultSizeLabel: string | null;
}

export interface PecesFilterState {
  query: string;
  group: '' | PecesGroup;
  onlyWithVarieties: boolean;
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
  group: '',
  onlyWithVarieties: false,
  careGroup: '',
  volumeLitersRaw: '',
  temperatureCRaw: '',
  sizeCategory: '',
  behavior: '',
  difficulty: '',
  sort: 'default',
};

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

/** Variedades cuyo nombre coincide con la búsqueda, para señalarlas en la tarjeta de su especie. */
export function getMatchingVarieties(item: PezCatalogEntry, query: string): PezVariety[] {
  const q = normalizeSearchText(query);
  return q ? item.varieties.filter((variety) => normalizeSearchText(variety.name).includes(q)) : [];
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
        `${item.commonName} ${item.scientificName} ${item.group} ${item.shortDescription}`
      );
      if (!searchable.includes(q) && getMatchingVarieties(item, filters.query).length === 0) return false;
    }

    if (filters.group && item.group !== filters.group) return false;
    if (filters.onlyWithVarieties && item.varieties.length === 0) return false;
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
