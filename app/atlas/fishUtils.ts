// app/atlas/fishUtils.ts
import { fishDatabase, Fish } from './fishData';

/**
 * Obtiene el "Pez del Día" basado en la fecha actual.
 * De esta forma todos los usuarios ven el mismo pez el mismo día.
 */
export function getFishOfTheDay(): Fish {
    const today = new Date();
    // Creamos un seed basado en YYYYMMDD
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

    // Usamos el seed para seleccionar un índice del array
    const index = seed % fishDatabase.length;

    return fishDatabase[index];
}
