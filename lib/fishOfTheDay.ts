export const FISH_OF_THE_DAY_TIMEZONE = 'America/Lima';

export type FishDifficultyLevel = 'Fácil' | 'Intermedio' | 'Avanzado' | 'Experto';

export interface FishPhotoCredit {
  author: string;
  license: string;
  source?: string;
}

export interface FishOfTheDayEntry {
  id: string;
  commonName: string;
  scientificName: string;
  shortDescription: string;
  temperature: string;
  waterParameters: string;
  adultSize: string;
  difficulty?: FishDifficultyLevel;
  href?: string;
  /** Recurso ilustrativo de Preview, nunca una fotografía científica aprobada. */
  illustrationUrl?: string;
  photoUrl?: string;
  photoAlt?: string;
  photoCredit?: FishPhotoCredit;
}

export interface FishOfTheDaySelection<T extends { id: string }> {
  item: T;
  dateKey: string;
  index: number;
}

/**
 * Devuelve la fecha calendario YYYY-MM-DD en la zona horaria America/Lima (UTC-5 fijo).
 * Evita inconsistencias entre zonas horarias del visitante sin depender de APIs externas.
 */
export function getLimaDateKey(date: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: FISH_OF_THE_DAY_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(date);
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback determinista a UTC-5 (America/Lima no aplica cambio de horario de verano)
  }

  const limaMs = date.getTime() - 5 * 60 * 60 * 1000;
  const limaDate = new Date(limaMs);
  const y = limaDate.getUTCFullYear();
  const m = String(limaDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(limaDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Convierte una clave YYYY-MM-DD a número entero de día consecutivo para garantizar
 * una rotación secuencial sin saltos al cambiar de mes o año.
 */
export function getLimaDayNumber(dateKey: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return 0;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

/**
 * Calcula los milisegundos restantes hasta la próxima medianoche en America/Lima (UTC-5 fijo)
 * para actualizar el Pez del día si la pestaña permanece abierta tras el cambio de día.
 */
export function getMsUntilNextLimaMidnight(now: Date = new Date()): number {
  const limaOffsetMs = 5 * 60 * 60 * 1000;
  const limaNowMs = now.getTime() - limaOffsetMs;
  const msPerDay = 86_400_000;
  const elapsedToday = ((limaNowMs % msPerDay) + msPerDay) % msPerDay;
  // +1000 ms de margen para asegurar que el reloj ya haya cruzado las 00:00:00
  return Math.max(1000, msPerDay - elapsedToday + 1000);
}

/**
 * Selecciona de forma determinista el Pez del Día para la fecha actual en America/Lima.
 * Funciona 100% en cliente/local sin IA, sin consultas a Supabase por visita y sin
 * reconstrucciones diarias del sitio estático.
 */
export function selectFishOfTheDay<T extends { id: string }>(
  catalog: readonly T[],
  date: Date = new Date()
): FishOfTheDaySelection<T> | null {
  if (catalog.length === 0) return null;

  const dateKey = getLimaDateKey(date);
  const dayNumber = getLimaDayNumber(dateKey);
  const index = ((dayNumber % catalog.length) + catalog.length) % catalog.length;

  return {
    item: catalog[index],
    dateKey,
    index,
  };
}

/**
 * Entradas de demostración estrictamente limitadas a desarrollo local (NODE_ENV === 'development').
 * No incluyen fotografías pendientes de aprobación ni enlaces a rutas inactivas (/peces).
 */
export const LOCAL_DEV_PREVIEW_FISH: readonly FishOfTheDayEntry[] = [
  {
    id: 'demo-betta',
    commonName: 'Pez Betta',
    scientificName: 'Betta splendens',
    shortDescription:
      'Anabántido territorial de aguas cálidas y corriente suave. Requiere acuario filtrado, calentador estable y cobertura vegetal en superficie.',
    temperature: '24–28 °C',
    waterParameters: 'pH 6.5–7.5 · Blanda a media',
    adultSize: '6–7 cm',
    difficulty: 'Fácil',
    photoCredit: {
      author: 'Crédito fotográfico real verificado (pendiente de Etapa Peces)',
      license: 'CC / dominio verificado',
    },
  },
  {
    id: 'demo-neon-tetra',
    commonName: 'Tetra Neón',
    scientificName: 'Paracheirodon innesi',
    shortDescription:
      'Carácido pacífico de cardumen originario de aguas blandas amazónicas. Muestra su comportamiento natural en grupos de al menos 8 ejemplares.',
    temperature: '21–25 °C',
    waterParameters: 'pH 6.0–7.0 · Agua blanda',
    adultSize: '3–4 cm',
    difficulty: 'Fácil',
    photoCredit: {
      author: 'Crédito fotográfico real verificado (pendiente de Etapa Peces)',
      license: 'CC / dominio verificado',
    },
  },
  {
    id: 'demo-ancistrus',
    commonName: 'Ancistrus Común',
    scientificName: 'Ancistrus cirrhosus',
    shortDescription:
      'Loricárido de fondo de porte contenido, ideal para acuarios plantados con troncos naturales que aportan celulosa a su dieta.',
    temperature: '23–27 °C',
    waterParameters: 'pH 6.5–7.5 · Blanda a media',
    adultSize: '10–13 cm',
    difficulty: 'Fácil',
    photoCredit: {
      author: 'Crédito fotográfico real verificado (pendiente de Etapa Peces)',
      license: 'CC / dominio verificado',
    },
  },
];
