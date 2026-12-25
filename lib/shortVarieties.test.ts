import { describe, expect, it } from 'vitest';
import fishBackup from '@/scripts/fish-data-backup.json';
import { PECES_CATALOG } from './pecesCatalog';
import { getShortVarieties, SHORT_VARIETIES } from './shortVarieties';

describe('variedades breves', () => {
  it('cada una pertenece a una especie del catálogo y no repite una ficha', () => {
    const fichas = new Set(fishBackup.map((fish) => fish.id));
    const species = new Set(PECES_CATALOG.map((fish) => fish.slug));
    expect(new Set(SHORT_VARIETIES.map((variety) => variety.id)).size).toBe(SHORT_VARIETIES.length);
    for (const variety of SHORT_VARIETIES) {
      expect(fichas.has(variety.id), variety.id).toBe(false);
      expect(species.has(variety.speciesId), variety.id).toBe(true);
    }
  });

  it('aparecen en el catálogo junto a las que tienen ficha', () => {
    const guppy = PECES_CATALOG.find((fish) => fish.slug === 'guppy');
    expect(guppy?.varieties.map((variety) => [variety.slug, variety.hasPage])).toEqual([
      ['guppy-mosaico', true], ['guppy-cobra', false], ['guppy-dorado', false], ['guppy-medio-negro', false],
    ]);
    expect(getShortVarieties('guppy')).toHaveLength(3);
    expect(getShortVarieties('oscar')).toEqual([]);
  });
});
