import { describe, it, expect } from 'vitest';
import { evaluateCompatibility, SPECIES_GROUPS } from './compatibility';
import { fallbackFishList, fallbackFishMap } from './fishService';

const evaluate = (id1: string, id2: string) => {
  const f1 = fallbackFishMap.get(id1);
  const f2 = fallbackFishMap.get(id2);
  if (!f1 || !f2) throw new Error(`Especie inexistente: ${id1} / ${id2}`);
  return evaluateCompatibility(f1, f2);
};

describe('evaluateCompatibility', () => {
  it('solo referencia especies que existen en el catálogo', () => {
    const missing = Object.values(SPECIES_GROUPS).flat().filter((id) => !fallbackFishMap.has(id));
    expect(missing).toEqual([]);
  });

  it.each([
    ['oscar', 'neon-tetra'],
    ['oscar', 'gamba-red-fire'],
    ['oscar-albino', 'cory'],
    ['oscar-tigre', 'barbo-tigre'],
    ['escalar', 'guppy'],
    ['escalar-azul', 'cherry'],
    ['goldfish', 'cherry'],
  ])('marca como depredación %s + %s', (predator, prey) => {
    const result = evaluate(predator, prey);
    expect(result.details.size.status).toBe('error');
    expect(result.score).toBe('error');
  });

  it('nunca aprueba un Óscar con ninguna otra especie', () => {
    const oscars: readonly string[] = SPECIES_GROUPS.oscars;
    const approved = fallbackFishList
      .filter((fish) => !oscars.includes(fish.id))
      .filter((fish) => oscars.some((oscar) => evaluate(oscar, fish.id).score === 'success'))
      .map((fish) => fish.id);
    expect(approved).toEqual([]);
  });

  it.each([
    ['betta', 'betta'],
    ['betta', 'betta-halfmoon'],
    ['betta-dumbo', 'betta-plakat'],
    ['barbo-tigre', 'guppy'],
    ['barbo-tigre-albino', 'betta-dumbo'],
    ['chupa-algas-chino', 'escalar'],
  ])('desaconseja por comportamiento %s + %s', (id1, id2) => {
    expect(evaluate(id1, id2).details.behavior.status).toBe('error');
  });

  it('advierte al mezclar Goldfish con otras especies, pero no entre Goldfish', () => {
    expect(evaluate('goldfish', 'platy').score).toBe('warning');
    expect(evaluate('goldfish', 'goldfish-fantail').score).toBe('success');
  });

  it('advierte, sin prohibir, Betta con gambas', () => {
    expect(evaluate('betta', 'cherry').score).toBe('warning');
  });

  it.each([
    ['neon-tetra', 'cory'],
    ['guppy', 'platy'],
    ['cherry', 'otocinclus'],
    ['barbo-tigre', 'barbo-tigre-verde'],
  ])('mantiene como compatibles %s + %s', (id1, id2) => {
    expect(evaluate(id1, id2).score).toBe('success');
  });

  it('da el mismo resultado sin importar el orden de selección', () => {
    for (const f1 of fallbackFishList) {
      for (const f2 of fallbackFishList) {
        const direct = evaluateCompatibility(f1, f2);
        const reverse = evaluateCompatibility(f2, f1);
        expect(reverse.score).toBe(direct.score);
        expect(reverse.details.size).toEqual(direct.details.size);
        expect(reverse.details.behavior).toEqual(direct.details.behavior);
      }
    }
  });
});
