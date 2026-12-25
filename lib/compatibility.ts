import type { Fish } from '@/app/atlas/fishData';

/**
 * Motor de reglas del Laboratorio de Compatibilidad.
 *
 * Los grupos de especies se declaran por ID y proceden de lo que advierten las propias fichas del Atlas
 * (campos `behavior` y `compatibility`, y `fishUniqueContent.ts`), no de coincidencias en el nombre.
 */

export type CompatibilityStatus = 'success' | 'warning' | 'error';

export interface CompatibilityDetail {
  status: CompatibilityStatus;
  text: string;
}

export interface CompatibilityResult {
  score: CompatibilityStatus;
  details: Record<'temp' | 'ph' | 'behavior' | 'size', CompatibilityDetail>;
}

type CompatibilityFish = Pick<Fish, 'id' | 'title' | 'params' | 'behavior'>;

export const SPECIES_GROUPS = {
  /** «Comerá cualquier pez que le quepa en la boca.» */
  oscars: ['oscar', 'oscar-albino', 'oscar-tigre'],
  /** «Depredador de peces muy pequeños»; evitar Neones y Guppys. */
  angelfish: ['escalar', 'escalar-azul', 'escalar-marmol'],
  discus: ['disco', 'disco-pigeon-blood', 'disco-turquesa'],
  /** «Comen todo lo que les quepa en la boca»; solo se recomiendan con otros goldfish. */
  goldfish: ['goldfish', 'goldfish-fantail', 'goldfish-ranchu', 'goldfish-telescopio'],
  bettas: ['betta', 'betta-crowntail', 'betta-dumbo', 'betta-halfmoon', 'betta-plakat'],
  /** «Evitar peces de aletas largas.» */
  tigerBarbs: ['barbo-tigre', 'barbo-tigre-albino', 'barbo-tigre-glofish', 'barbo-tigre-verde'],
  shrimp: ['cherry', 'gamba-blue-velvet', 'gamba-red-fire'],
  tinyFish: [
    'neon-tetra', 'tetra-neon-diamante', 'neon-verde',
    'guppy', 'guppy-endler', 'guppy-mosaico', 'killi-payaso',
  ],
  zebrafish: ['zebra', 'cebra-glofish'],
  guppies: ['guppy', 'guppy-endler', 'guppy-mosaico'],
  gouramis: ['gourami-perla'],
  dwarfCichlids: ['ramirezi', 'ramirezi-balon', 'ramirezi-electric-blue', 'ramirezi-golden', 'ramirezi-black'],
  malawiCichlids: ['ciclido-limon', 'ciclido-limon-white'],
  /** «Incompatible con peces planos (Discos/Escalares).» */
  chineseAlgaeEaters: ['chupa-algas-chino'],
} as const satisfies Record<string, readonly string[]>;

type SpeciesGroup = keyof typeof SPECIES_GROUPS;

const inGroup = (fish: CompatibilityFish, ...groups: SpeciesGroup[]): boolean =>
  groups.some((group) => (SPECIES_GROUPS[group] as readonly string[]).includes(fish.id));

/** Devuelve [a, b] ordenados si uno pertenece a `first` y el otro a `second`; si no, null. */
const matchPair = (
  f1: CompatibilityFish,
  f2: CompatibilityFish,
  first: SpeciesGroup[],
  second: SpeciesGroup[]
): [CompatibilityFish, CompatibilityFish] | null => {
  if (inGroup(f1, ...first) && inGroup(f2, ...second)) return [f1, f2];
  if (inGroup(f2, ...first) && inGroup(f1, ...second)) return [f2, f1];
  return null;
};

const getRange = (range: string) => {
  const [min, max] = range.split('-').map((part) => parseFloat(part.replace(',', '.')));
  return { min, max };
};

const getOverlap = (a: string, b: string) => {
  const r1 = getRange(a);
  const r2 = getRange(b);
  const min = Math.max(r1.min, r2.min);
  const max = Math.min(r1.max, r2.max);
  return max >= min ? { min, max } : null;
};

const evaluateTemperature = (f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityDetail => {
  const overlap = getOverlap(f1.params.temp, f2.params.temp);
  if (!overlap) {
    return { status: 'error', text: `Incompatible: ${f1.title} (${f1.params.temp}) y ${f2.title} (${f2.params.temp}) no comparten rango de temperatura.` };
  }
  if (overlap.max - overlap.min < 2) {
    return { status: 'warning', text: 'Riesgo: El margen de temperatura común es muy estrecho. Difícil de estabilizar.' };
  }
  return { status: 'success', text: `Óptimo: Rango compartido de ${overlap.min}-${overlap.max}°C.` };
};

const evaluatePh = (f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityDetail => {
  const overlap = getOverlap(f1.params.ph, f2.params.ph);
  if (!overlap) {
    return { status: 'error', text: `Incompatible: ${f1.title} prefiere pH ${f1.params.ph}, mientras que ${f2.title} requiere ${f2.params.ph}.` };
  }
  if (overlap.max - overlap.min < 0.5) {
    return { status: 'warning', text: 'Riesgo: Los requisitos de acidez son muy distintos. Requiere monitoreo constante y aclimatación precisa.' };
  }
  return { status: 'success', text: `Óptimo: Ambos toleran un pH en torno a ${((overlap.min + overlap.max) / 2).toFixed(1)}.` };
};

const evaluateBehavior = (f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityDetail => {
  if (inGroup(f1, 'bettas') && inGroup(f2, 'bettas')) {
    return { status: 'error', text: 'CRÍTICO: Los Bettas machos pelean entre sí hasta herirse o morir, sea cual sea su variedad. No los mantengas juntos.' };
  }

  const finNipping = matchPair(f1, f2, ['tigerBarbs'], ['bettas', 'guppies', 'angelfish', 'goldfish', 'gouramis']);
  if (finNipping) {
    const [barb, victim] = finNipping;
    return { status: 'error', text: `Evitar: ${barb.title} suele mordisquear las aletas de peces lentos o de aletas largas como ${victim.title}.` };
  }

  const flatFish = matchPair(f1, f2, ['chineseAlgaeEaters'], ['angelfish', 'discus']);
  if (flatFish) {
    const [algaeEater, victim] = flatFish;
    return { status: 'error', text: `Evitar: ${algaeEater.title} se adhiere de adulto a peces planos como ${victim.title} y daña su mucosa.` };
  }

  if (inGroup(f1, 'goldfish') !== inGroup(f2, 'goldfish')) {
    return { status: 'warning', text: 'Alerta: Los Goldfish son de agua fría, lentos y ensucian mucho. Solo se recomiendan con otros Goldfish.' };
  }

  const isTerritorial = (fish: CompatibilityFish) =>
    inGroup(fish, 'bettas', 'oscars') || /agresivo|territorial/i.test(fish.behavior);
  if (isTerritorial(f1) || isTerritorial(f2)) {
    return { status: 'warning', text: 'Alerta: Al menos una especie es territorial. Necesitarás muchos escondites y plantas.' };
  }

  return { status: 'success', text: 'Pacíficos: Ambas especies tienen un temperamento compatible para comunitarios.' };
};

const evaluateSize = (f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityDetail => {
  const isOscar1 = inGroup(f1, 'oscars');
  if (isOscar1 !== inGroup(f2, 'oscars')) {
    const [oscar, other] = isOscar1 ? [f1, f2] : [f2, f1];
    if (inGroup(other, 'goldfish', 'angelfish', 'discus', 'chineseAlgaeEaters')) {
      return { status: 'warning', text: `Riesgo de depredación: ${oscar.title} se comerá a ${other.title} mientras le quepa en la boca. Solo convive con peces grandes y robustos.` };
    }
    return { status: 'error', text: `Depredación: ${oscar.title} supera los 30 cm de adulto y se comerá a ${other.title}.` };
  }

  const eaten = matchPair(f1, f2, ['angelfish', 'goldfish'], ['tinyFish', 'shrimp']);
  if (eaten) {
    const [predator, prey] = eaten;
    return { status: 'error', text: `Depredación: ${prey.title} cabe en la boca de ${predator.title} adulto y acabará siendo su comida.` };
  }

  const atRisk =
    matchPair(f1, f2, ['angelfish', 'goldfish'], ['zebrafish']) ??
    matchPair(f1, f2, ['discus'], ['tinyFish', 'zebrafish', 'shrimp']) ??
    matchPair(f1, f2, ['bettas', 'tigerBarbs', 'gouramis', 'dwarfCichlids', 'malawiCichlids'], ['shrimp']);
  if (atRisk) {
    const [predator, prey] = atRisk;
    return { status: 'warning', text: `Riesgo de depredación: ${predator.title} puede comerse a ${prey.title}, sobre todo a las crías y a los ejemplares pequeños.` };
  }

  return { status: 'success', text: 'Sin alertas: Nuestras fichas no señalan riesgo de depredación entre estas especies.' };
};

export const evaluateCompatibility = (f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityResult => {
  const details = {
    temp: evaluateTemperature(f1, f2),
    ph: evaluatePh(f1, f2),
    behavior: evaluateBehavior(f1, f2),
    size: evaluateSize(f1, f2),
  };
  const statuses = Object.values(details).map((detail) => detail.status);
  const score = statuses.includes('error') ? 'error' : statuses.includes('warning') ? 'warning' : 'success';
  return { score, details };
};
