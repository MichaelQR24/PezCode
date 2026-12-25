import { describe, it, expect } from 'vitest';
import fishBackup from '@/scripts/fish-data-backup.json';
import { getApprovedFishOfTheDayEntries, getPreviewFishOfTheDayEntries, PECES_CATALOG } from './pecesCatalog';
import { SHORT_VARIETIES } from './shortVarieties';
import {
  INITIAL_PECES_FILTERS,
  PECES_GROUPS,
  filterAndSortPeces,
  getHomeCategoryFilters,
  getMatchingVarieties,
  type PezCatalogEntry,
} from './pecesFilters';

const getPez = (slug: string) => PECES_CATALOG.find((item) => item.slug === slug);

describe('pecesCatalog', () => {
  it('incluye las 35 especies, las 31 variedades con ficha y las 17 breves, sin repetir ni perder ninguna', () => {
    const varieties = PECES_CATALOG.flatMap((item) => item.varieties);
    expect(PECES_CATALOG).toHaveLength(35);
    expect(varieties).toHaveLength(48);
    expect([...PECES_CATALOG, ...varieties].map((item) => item.slug).sort())
      .toEqual([...fishBackup, ...SHORT_VARIETIES].map((item) => item.id).sort());
  });

  it('cada especie tiene grupo, litraje y temperatura, y cada grupo tiene especies', () => {
    for (const item of PECES_CATALOG) {
      expect(PECES_GROUPS, item.slug).toContain(item.group);
      expect(item.minLiters, item.slug).toBeGreaterThan(0);
      expect(item.tempMinC, item.slug).not.toBeNull();
      expect(item.tempMaxC, item.slug).toBeGreaterThan(item.tempMinC ?? Infinity);
    }
    for (const group of PECES_GROUPS) {
      expect(filterAndSortPeces(PECES_CATALOG, { ...INITIAL_PECES_FILTERS, group }).length, group).toBeGreaterThan(0);
    }
    expect(filterAndSortPeces(PECES_CATALOG, { ...INITIAL_PECES_FILTERS, onlyWithVarieties: true })).toHaveLength(20);
  });

  it('encuentra una especie al buscar el nombre de una de sus variedades', () => {
    const result = filterAndSortPeces(PECES_CATALOG, { ...INITIAL_PECES_FILTERS, query: 'halfmoon' });
    expect(result.map((item) => item.slug)).toEqual(['betta']);
    expect(getMatchingVarieties(result[0], 'halfmoon').map((item) => item.slug)).toEqual(['betta-halfmoon']);
    expect(getMatchingVarieties(result[0], '')).toEqual([]);
  });

  it('respeta el alcance taxonómico de género y subfamilia en Ancistrus y Corydoras', () => {
    const ancistrus = getPez('ancistrus');
    const cory = getPez('cory');

    expect(ancistrus?.scientificName).toBe('Ancistrus sp.');
    expect(ancistrus?.taxonomicScope).toBe('genero');
    expect(cory?.scientificName).toBe('Corydoradinae');
    expect(cory?.taxonomicScope).toBe('subfamilia');
  });

  it('busca instantáneamente por nombre común, científico y grupo ignorando tildes', () => {
    const byCommon = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      query: 'neon',
    });
    expect(byCommon.map((p) => p.slug)).toEqual(['neon-tetra', 'guppy-endler', 'neon-verde']);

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
    expect(for56L.map((p) => p.slug)).toEqual([
      'betta', 'guppy', 'goldfish', 'cherry', 'guppy-endler', 'killi-payaso', 'otocinclus',
    ]);

    const combined = filterAndSortPeces(PECES_CATALOG, {
      ...INITIAL_PECES_FILTERS,
      volumeLitersRaw: '80',
      temperatureCRaw: '25',
      behavior: 'fondo',
      difficulty: 'Fácil',
    });
    expect(combined.map((p) => p.slug)).toEqual(['cory', 'ancistrus', 'corydoras-sterbai', 'locha-kuhli-negra']);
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
    expect(getApprovedFishOfTheDayEntries()).toEqual([]);
  });
});

describe('Categorías de Inicio 2.0', () => {
  it.each([
    ['principiantes', 18],
    ['comunitarios', 22],
    ['acuario-60l', 19],
    ['cuidados-especificos', 13],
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
