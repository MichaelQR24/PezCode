import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { articlesDatabase } from '@/app/aprende/articlesData';
import { findMatches, parseSigns, PROBLEM_KINDS, PROBLEMS, SIGNS, ZONES } from './diagnosis';

const ROUTES = new Set(['/compatibilidad', '/peces', ...articlesDatabase.map((article) => `/aprende/${article.id}`)]);

describe('diagnosis', () => {
  it('cada parte del pez tiene señales y cada señal lleva a algún problema', () => {
    for (const zone of ZONES) expect(SIGNS.some((sign) => sign.zone === zone.id), zone.id).toBe(true);
    for (const sign of SIGNS) expect(findMatches([sign.id]).length, sign.id).toBeGreaterThan(0);
  });

  it('cada señal tiene sus dos imágenes', () => {
    for (const sign of SIGNS) for (const width of [440, 880]) expect(existsSync(`public/images/diagnostico/${sign.id}-${width}.webp`), sign.id).toBe(true);
  });

  it('cada problema dice qué hacer y enlaza a una página que existe', () => {
    expect(new Set(PROBLEMS.map((problem) => problem.id)).size).toBe(PROBLEMS.length);
    for (const kind of PROBLEM_KINDS) expect(PROBLEMS.some((problem) => problem.kind === kind.id), kind.id).toBe(true);
    for (const problem of PROBLEMS) {
      expect(problem.steps.length, problem.id).toBeGreaterThanOrEqual(3);
      expect(problem.prevention.length, problem.id).toBeGreaterThanOrEqual(2);
      expect(ROUTES.has(problem.link.href), problem.link.href).toBe(true);
      expect(problem.typical.some((sign) => problem.possible.includes(sign)), problem.id).toBe(false);
    }
  });

  it('pone primero lo que más se parece', () => {
    expect(findMatches(['puntos-blancos', 'se-frota'])[0].problem.id).toBe('punto-blanco');
    expect(findMatches(['aletas-rotas', 'perseguido'])[0].problem.id).toBe('mordidas');
    expect(findMatches(['boquea', 'branquias'])[0].problem.id).toBe('agua-toxica');
    expect(findMatches(['escamas-levantadas'])[0].matched).toEqual(['escamas-levantadas']);
    expect(findMatches([])).toEqual([]);
  });

  it('lee las señales de la dirección y descarta las que no existen', () => {
    expect(parseSigns('se-frota,inventada,puntos-blancos')).toEqual(['puntos-blancos', 'se-frota']);
    expect(parseSigns(null)).toEqual([]);
  });
});
