import { describe, it, expect } from 'vitest';
import {
  INITIAL_PECES_FILTERS,
  PECES_CATALOG,
  PRESERVED_SPECIES_COUNT,
  filterAndSortPeces,
  getApprovedFishOfTheDayEntries,
  getPreviewFishOfTheDayEntries,
  getHomeCategoryFilters,
  getPezBySlug,
  type PezCatalogEntry,
} from './pecesCatalog';

describe('pecesCatalog (Etapa 02.1)', () => {
  it('incluye exactamente las 6 especies de referencia y preserva las 66 especies del respaldo local', () => {
    expect(PECES_CATALOG.map((p) => p.slug)).toEqual([
      'betta',
      'guppy',
      'neon-tetra',
      'barbo-tigre',
      'ancistrus',
      'cory',
    ]);
    expect(PRESERVED_SPECIES_COUNT).toBe(66);
  });

  it('respeta el alcance taxonómico de género y subfamilia en Ancistrus y Corydoras', () => {
    const ancistrus = getPezBySlug('ancistrus');
    const cory = getPezBySlug('cory');

    expect(ancistrus?.scientificName).toBe('Ancistrus sp.');
    expect(ancistrus?.taxonomicScope).toBe('genero');
    expect(cory?.scientificName).toBe('Corydoradinae');
    expect(cory?.taxonomicScope).toBe('subfamilia');
  });

  it('busca instantáneamente por nombre común, científico y familia ignorando tildes', () => {
    const byCommon = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      query: 'neon',
    });
    expect(byCommon.map((p) => p.slug)).toEqual(['neon-tetra']);

    const byScientific = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      query: 'Puntigrus',
    });
    expect(byScientific.map((p) => p.slug)).toEqual(['barbo-tigre']);
  });

  it('combina filtros de litraje, temperatura, comportamiento y dificultad con precisión', () => {
    const for56L = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      volumeLitersRaw: '56.7',
    });
    // Con 56.7 L estimados solo cumplen orientativamente Betta (20 L) y Guppy (40 L)
    expect(for56L.map((p) => p.slug)).toEqual(['betta', 'guppy']);

    const combined = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      volumeLitersRaw: '80',
      temperatureCRaw: '25',
      behavior: 'fondo',
      difficulty: 'Fácil',
    });
    expect(combined.map((p) => p.slug)).toEqual(['ancistrus', 'cory']);
  });

  it('diferencia estrictamente datos desconocidos (null) de valores reales en filtros numéricos', () => {
    const unknownFish: PezCatalogEntry = {
      ...PECES_CATALOG[0],
      slug: 'especie-sin-datos',
      minLiters: null,
      tempMinC: null,
      tempMaxC: null,
      sizeCategory: null,
      difficulty: null,
    };

    expect(
      filterAndSortPeces([unknownFish], { ...INITIAL_PECES_FILTERS, volumeLitersRaw: '100' })
    ).toEqual([]);
    expect(
      filterAndSortPeces([unknownFish], { ...INITIAL_PECES_FILTERS, temperatureCRaw: '25' })
    ).toEqual([]);
    expect(
      filterAndSortPeces([unknownFish], { ...INITIAL_PECES_FILTERS, sizeCategory: 'pequeno' })
    ).toEqual([]);
    expect(
      filterAndSortPeces([unknownFish], { ...INITIAL_PECES_FILTERS, difficulty: 'Fácil' })
    ).toEqual([]);
  });

  it('no expone especies pendientes de fotos/aprobación al Pez del día en producción', () => {
    expect(getApprovedFishOfTheDayEntries(PECES_CATALOG)).toEqual([]);
  });
});

describe('Categorías de Inicio 2.0', () => {
  it.each([
    ['principiantes', 5],
    ['comunitarios', 4],
    ['acuario-60l', 4],
    ['cuidados-especificos', 2],
  ] as const)('aplica %s a los filtros reales del catálogo', (category, count) => {
    expect(filterAndSortPeces(PECES_CATALOG, { ...INITIAL_PECES_FILTERS, ...getHomeCategoryFilters(category) })).toHaveLength(count);
  });
  it('rechaza categorías desconocidas y preserva la aprobación de publicación', () => {
    expect(getHomeCategoryFilters('invalida')).toBeNull();
    expect(getHomeCategoryFilters(null)).toBeNull();
    expect(getPreviewFishOfTheDayEntries()).toHaveLength(6);
    expect(getPreviewFishOfTheDayEntries().every(entry => entry.href?.startsWith('/peces/') && !entry.photoUrl)).toBe(true);
    expect(getApprovedFishOfTheDayEntries()).toEqual([]);
  });
});
