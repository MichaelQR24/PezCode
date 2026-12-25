import { describe, expect, it } from 'vitest';
import { fallbackFishList } from './fishService';
import { getShortTitle } from '@/lib/shortTitle';
import { getSpeciesGroup, groupBySpecies } from './speciesGroups';

describe('speciesGroups', () => {
  const groups = groupBySpecies(fallbackFishList);

  it('reparte las 66 fichas en 35 especies y 31 variedades sin perder ni repetir ninguna', () => {
    const ids = groups.flatMap(({ species, varieties }) => [species, ...varieties]).map((fish) => fish.id);
    expect(groups).toHaveLength(35);
    expect(groups.flatMap((group) => group.varieties)).toHaveLength(31);
    expect(new Set(ids).size).toBe(66);
  });

  it('coloca cada variedad bajo su especie', () => {
    const betta = getSpeciesGroup('betta-plakat', fallbackFishList);
    expect(betta?.species.id).toBe('betta');
    expect(betta?.varieties.map((fish) => fish.id).sort()).toEqual([
      'betta-crowntail', 'betta-dumbo', 'betta-halfmoon', 'betta-plakat',
    ]);
    expect(getSpeciesGroup('gamba-red-fire', fallbackFishList)?.species.id).toBe('cherry');
  });

  it('no trata como variedades a especies distintas', () => {
    for (const id of ['guppy-endler', 'neon-verde', 'corydoras-panda', 'corydoras-sterbai', 'otocinclus-zebra']) {
      const group = getSpeciesGroup(id, fallbackFishList);
      expect(group?.species.id).toBe(id);
      expect(group?.varieties).toEqual([]);
    }
  });

  it('acorta los títulos', () => {
    expect(getShortTitle('Platy Sunset / Marigold')).toBe('Platy Sunset');
    expect(getShortTitle('Betta Crowntail (Cola de Corona)')).toBe('Betta Crowntail');
  });
});
