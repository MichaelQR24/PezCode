import { describe, expect, it } from 'vitest';
import { evaluateCompatibility, getGhRange, getOwnKindNote, getPhRange, getSharedMinLiters, getTempRange, getWaterComfort, SPECIES_GROUPS } from './compatibility';
import { PECES_CATALOG } from './pecesCatalog';

const find = (slug: string) => {
  const fish = PECES_CATALOG.find((item) => item.slug === slug);
  if (!fish) throw new Error(`Especie inexistente: ${slug}`);
  return fish;
};
const evaluate = (a: string, b: string) => evaluateCompatibility(find(a), find(b));

describe('evaluateCompatibility', () => {
  it('solo referencia especies del catálogo y puede leer el agua de todas', () => {
    expect(Object.values(SPECIES_GROUPS).flat().filter((slug) => !PECES_CATALOG.some((fish) => fish.slug === slug))).toEqual([]);
    expect(PECES_CATALOG.filter((fish) => !getTempRange(fish) || !getPhRange(fish) || !getGhRange(fish)).map((fish) => fish.slug)).toEqual([]);
  });

  it.each([
    ['oscar', 'neon-tetra'], ['oscar', 'cherry'], ['oscar', 'cory'], ['oscar', 'barbo-tigre'],
    ['escalar', 'guppy'], ['escalar', 'cherry'], ['goldfish', 'cherry'],
  ])('marca que uno se come al otro: %s + %s', (hunter, prey) => {
    const result = evaluate(hunter, prey);
    expect(result.score).toBe('error');
    expect(result.mainFactor).toBe('size');
  });

  it.each([
    ['barbo-tigre', 'guppy'], ['barbo-tigre', 'betta'], ['chupa-algas-chino', 'escalar'], ['betta', 'guppy'],
  ])('desaconseja por carácter %s + %s', (a, b) => {
    expect(evaluate(a, b).details.behavior.status).toBe('error');
  });

  it('nunca aprueba un Óscar ni un Goldfish con otra especie', () => {
    for (const slug of ['oscar', 'goldfish']) {
      expect(PECES_CATALOG.filter((fish) => fish.slug !== slug && evaluate(slug, fish.slug).score === 'success')).toEqual([]);
    }
  });

  it.each([
    ['neon-tetra', 'cory'], ['guppy', 'platy'], ['cherry', 'otocinclus'], ['betta', 'cory'], ['escalar', 'borrachito'], ['guppy', 'swordtail'],
  ])('mantiene como compatibles %s + %s', (a, b) => {
    expect(evaluate(a, b).score).toBe('success');
  });

  it('no toma como agresivo al Pez Cebra, que solo lo es si vive solo', () => {
    expect(evaluate('zebra', 'cory').details.behavior.status).toBe('success');
  });

  it('explica cuando el agua no coincide o apenas coincide', () => {
    expect(evaluate('disco', 'neon-tetra').details.temp).toMatchObject({ status: 'error', short: 'Necesitan otra temperatura' });
    expect(evaluate('arlequin', 'guppy').details.ph.text).toContain('un valor: pH 7.');
    expect(evaluate('molly', 'cory').details.gh.status).toBe('warning');
  });

  it('da el mismo veredicto sin importar el orden y siempre explica el motivo', () => {
    for (const a of PECES_CATALOG) {
      for (const b of PECES_CATALOG) {
        if (a === b) continue;
        const direct = evaluateCompatibility(a, b);
        const reverse = evaluateCompatibility(b, a);
        expect(reverse.score).toBe(direct.score);
        expect(reverse.mainFactor).toBe(direct.mainFactor);
        expect(reverse.details.size).toEqual(direct.details.size);
        expect(reverse.details.behavior).toEqual(direct.details.behavior);
        expect(direct.score).toBe(direct.details[direct.mainFactor].status);
      }
    }
  });
});

describe('Datos de apoyo', () => {
  it('avisa de los Bettas machos y usa el mayor litraje', () => {
    expect(getOwnKindNote('betta').status).toBe('error');
    expect(getOwnKindNote('neon-tetra').text).toContain('10 o más');
    expect(getSharedMinLiters(find('betta'), find('cory'))).toBe(60);
  });

  it('dice cómo está cada pez con el agua que marca el usuario', () => {
    expect(getWaterComfort('temp', find('betta'), 18)).toMatchObject({ isComfortable: false, short: 'Tiene frío', text: 'Necesita 24 °C o más.' });
    expect(getWaterComfort('temp', find('betta'), 26).isComfortable).toBe(true);
    expect(getWaterComfort('ph', find('betta'), 8.5).text).toBe('Necesita pH 7.5 o menos.');
  });
});
