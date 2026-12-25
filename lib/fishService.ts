import type { Fish } from '@/app/peces/fishData';
import fishBackupData from '@/scripts/fish-data-backup.json';

/**
 * Fichas publicadas. Viven en el repositorio (ADR-40): la web no consulta Supabase
 * ni al construirse ni en el navegador, así que una pausa de Supabase no la afecta.
 */
export const fallbackFishList: Fish[] = (fishBackupData as unknown as Fish[]).filter((fish) => Boolean(fish?.id?.trim()));

const fishById = new Map(fallbackFishList.map((fish) => [fish.id.trim(), fish]));

export async function getAllFish(): Promise<Fish[]> {
  return [...fallbackFishList];
}

export async function getFishById(id: string): Promise<Fish | null> {
  return fishById.get(id.trim()) ?? null;
}
