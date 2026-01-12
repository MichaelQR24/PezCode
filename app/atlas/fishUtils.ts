// app/atlas/fishUtils.ts
import { getAllFish } from '@/lib/fishService';
import { Fish } from './fishData';

/**
 * Obtiene el "Pez del Día" basado en la fecha actual.
 * De esta forma todos los usuarios ven el mismo pez el mismo día.
 */
export async function getFishOfTheDay(): Promise<Fish | null> {
    const fishDatabase = await getAllFish();
    if (fishDatabase.length === 0) return null;

    const today = new Date();
    // Creamos un seed basado en YYYYMMDD
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

    // Usamos el seed para seleccionar un índice del array
    const index = seed % fishDatabase.length;

    return fishDatabase[index];
}
