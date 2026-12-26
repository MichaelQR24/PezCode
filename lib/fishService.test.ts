import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAllFish, getFishById } from './fishService';

function listSources(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listSources(full);
    return /\.tsx?$/.test(entry.name) && !entry.name.includes('.test.') ? [full] : [];
  });
}

describe('fishService', () => {
  it('entrega las 35 fichas sin repetir', async () => {
    const fish = await getAllFish();
    expect(fish).toHaveLength(35);
    expect(new Set(fish.map((item) => item.id)).size).toBe(35);
  });

  it('busca por identificador y devuelve null si no existe', async () => {
    expect((await getFishById('betta'))?.scientific).toBe('Betta splendens');
    expect((await getFishById(' betta '))?.id).toBe('betta');
    expect(await getFishById('pez-inexistente')).toBeNull();
    expect(await getFishById('')).toBeNull();
  });

  it('la web no depende de Supabase (ADR-40)', () => {
    const users = ['app', 'components', 'lib'].flatMap(listSources)
      .filter((file) => /@supabase\/|SUPABASE_|supabase\.co/.test(fs.readFileSync(file, 'utf8')));
    expect(users).toEqual([]);
  });
});
