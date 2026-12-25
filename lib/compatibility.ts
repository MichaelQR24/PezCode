import type { PezCatalogEntry } from '@/lib/pecesFilters';

/**
 * Reglas del comparador de compatibilidad entre dos especies.
 *
 * Los grupos se declaran por ID y proceden de lo que advierten las propias fichas de Peces
 * (campos `behavior` y `compatibility`, y `fishUniqueContent.ts`), no de palabras sueltas del texto.
 */

export type CompatibilityStatus = 'success' | 'warning' | 'error';
export type CompatibilityFactor = 'size' | 'behavior' | 'temp' | 'ph' | 'gh';

export interface CompatibilityDetail {
  status: CompatibilityStatus;
  /** Motivo en pocas palabras, para la lista de compañeros. */
  short: string;
  text: string;
  /** Qué se puede hacer, solo cuando sirve de algo. */
  tip?: string;
}

export interface CompatibilityResult {
  score: CompatibilityStatus;
  details: Record<CompatibilityFactor, CompatibilityDetail>;
  /** El aspecto que decide el resultado. */
  mainFactor: CompatibilityFactor;
}

export type CompatibilityFish = Pick<PezCatalogEntry, 'slug' | 'commonName' | 'tempMinC' | 'tempMaxC' | 'phLabel' | 'ghLabel' | 'minLiters'>;

export interface Range { min: number; max: number }

export const SPECIES_GROUPS = {
  /** Comen o molestan a peces muy pequeños; las fichas desaconsejan Neones y Guppys con ellos. */
  bigMouths: ['escalar', 'goldfish'],
  tinyFish: ['neon-tetra', 'neon-verde', 'guppy', 'guppy-endler', 'killi-payaso'],
  /** «Evitar peces de aletas largas» (ficha del Barbo tigre). */
  longFins: ['betta', 'guppy', 'guppy-endler', 'escalar', 'gourami-perla'],
  /** «Danio cebra, Bocias, Cíclidos robustos» (ficha del Barbo tigre). */
  barbCompanions: ['zebra', 'kuhli', 'locha-kuhli-negra'],
  /** Compañeros que las fichas mencionan para el Betta. */
  bettaCompanions: ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai', 'kuhli', 'locha-kuhli-negra'],
  /** «Corydoras, Tetras grandes (Borrachitos), Discos» (ficha del Escalar). */
  angelfishCompanions: ['cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai', 'borrachito', 'borrachito-verdadero', 'disco'],
  /** «Evitar peces muy movidos que los estresen» (ficha del Ramirezi). */
  restlessFish: ['barbo-tigre', 'zebra', 'swordtail'],
  /** «Evitar peces lentos a los que puedan molestar» (ficha del Cola de espada). */
  slowFish: ['betta', 'escalar', 'gourami-perla'],
  bottomFish: [
    'ancistrus', 'chupa-algas-chino', 'cory', 'corydoras-panda', 'corydoras-pimienta', 'corydoras-sterbai',
    'kuhli', 'locha-kuhli-negra', 'otocinclus', 'otocinclus-zebra', 'sae',
  ],
  /** Pueden comerse las gambas pequeñas y sus crías. */
  shrimpHunters: ['betta', 'barbo-tigre', 'gourami-perla', 'ramirezi', 'ciclido-limon', 'disco'],
} as const satisfies Record<string, readonly string[]>;

type SpeciesGroup = keyof typeof SPECIES_GROUPS;
type Pair = readonly [CompatibilityFish, CompatibilityFish];

const isIn = (fish: CompatibilityFish, group: SpeciesGroup): boolean =>
  (SPECIES_GROUPS[group] as readonly string[]).includes(fish.slug);

/** Ordena la pareja para que `slug` vaya primero, o null si esa especie no está. */
function pairWith(slug: string, [f1, f2]: Pair): Pair | null {
  if (f1.slug === slug) return [f1, f2];
  return f2.slug === slug ? [f2, f1] : null;
}

function pairGroups([f1, f2]: Pair, first: SpeciesGroup, second: SpeciesGroup): Pair | null {
  if (isIn(f1, first) && isIn(f2, second)) return [f1, f2];
  return isIn(f2, first) && isIn(f1, second) ? [f2, f1] : null;
}

const formatNumber = (value: number): string => String(Math.round(value * 10) / 10);
/** «22 a 26 °C», «pH 6.5 a 7» o, si solo hay un valor, «pH 7». */
function formatRange({ min, max }: Range, { prefix, unit }: Pick<WaterRule, 'prefix' | 'unit'>): string {
  return `${prefix}${formatNumber(min)}${max > min ? ` a ${formatNumber(max)}` : ''}${unit}`;
}

export function getTempRange(fish: CompatibilityFish): Range | null {
  return fish.tempMinC === null || fish.tempMaxC === null ? null : { min: fish.tempMinC, max: fish.tempMaxC };
}

function parseLabel(label: string): Range | null {
  const match = label.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)/);
  return match ? { min: Number(match[1]), max: Number(match[2]) } : null;
}

export const getPhRange = (fish: CompatibilityFish): Range | null => parseLabel(fish.phLabel);

/** Algunas fichas solo dicen «blanda» o «suave»; la del Ramirezi la define como menos de 10 dGH. */
export function getGhRange(fish: CompatibilityFish): Range | null {
  return parseLabel(fish.ghLabel) ?? (/blanda|suave/i.test(fish.ghLabel) ? { min: 0, max: 10 } : null);
}

export function getOverlap(a: Range | null, b: Range | null): Range | null {
  if (!a || !b) return null;
  const min = Math.max(a.min, b.min);
  const max = Math.min(a.max, b.max);
  return max >= min ? { min, max } : null;
}

interface WaterRule {
  read: (fish: CompatibilityFish) => Range | null;
  name: string;
  prefix: string;
  unit: string;
  /** Amplitud mínima en común para no tener que afinar tanto. */
  comfortable: number;
  /** Resultado si no comparten ningún valor. */
  apart: CompatibilityStatus;
  apartShort: string;
  narrowShort: string;
  apartText: string;
  narrowTip: string;
}

const WATER_RULES: Record<'temp' | 'ph' | 'gh', WaterRule> = {
  temp: {
    read: getTempRange, name: 'temperatura', prefix: '', unit: ' °C', comfortable: 2, apart: 'error',
    apartShort: 'Necesitan otra temperatura', narrowShort: 'Poco margen de temperatura',
    apartText: 'En un mismo acuario, uno de los dos pasaría siempre frío o calor.',
    narrowTip: 'Usa un calentador con termostato y comprueba la temperatura con un termómetro.',
  },
  ph: {
    read: getPhRange, name: 'pH', prefix: 'pH ', unit: '', comfortable: 0.5, apart: 'error',
    apartShort: 'Necesitan otro pH', narrowShort: 'Poco margen de pH',
    apartText: 'No hay un pH que sirva para los dos a la vez.',
    narrowTip: 'Mide el pH de tu agua antes de decidir. Si queda fuera de ese margen, elige otro compañero.',
  },
  gh: {
    read: getGhRange, name: 'dureza', prefix: '', unit: ' dGH', comfortable: 1, apart: 'warning',
    apartShort: 'Uno pide agua más dura', narrowShort: 'Poco margen de dureza',
    apartText: 'Uno pide agua más dura (con más minerales) que el otro.',
    narrowTip: 'Mide la dureza de tu agua (GH) y elige peces que ya vivan bien con ella.',
  },
};

function evaluateWater(factor: 'temp' | 'ph' | 'gh', [f1, f2]: Pair): CompatibilityDetail {
  const rule = WATER_RULES[factor];
  const range1 = rule.read(f1);
  const range2 = rule.read(f2);
  if (!range1 || !range2) {
    return { status: 'warning', short: `Falta el dato de ${rule.name}`, text: `Falta el dato de ${rule.name} en una de las dos fichas, así que no se puede comparar.` };
  }
  const overlap = getOverlap(range1, range2);
  if (!overlap) {
    return {
      status: rule.apart,
      short: rule.apartShort,
      text: `${f1.commonName} pide ${formatRange(range1, rule)} y ${f2.commonName}, ${formatRange(range2, rule)}. ${rule.apartText}`,
      tip: rule.apart === 'warning' ? rule.narrowTip : undefined,
    };
  }
  if (overlap.max - overlap.min < rule.comfortable) {
    const shared = overlap.max === overlap.min ? `un valor: ${formatRange(overlap, rule)}` : `un margen pequeño: ${formatRange(overlap, rule)}`;
    return { status: 'warning', short: rule.narrowShort, text: `Solo coinciden en ${shared}. Cualquier cambio deja a uno de los dos fuera de lo que necesita.`, tip: rule.narrowTip };
  }
  return { status: 'success', short: 'Comparten el agua', text: `Los dos viven bien con ${formatRange(overlap, rule)}.` };
}

function evaluateSize(pair: Pair): CompatibilityDetail {
  const oscar = pairWith('oscar', pair);
  if (oscar) {
    const other = oscar[1];
    if (['escalar', 'disco', 'chupa-algas-chino', 'goldfish'].includes(other.slug)) {
      return {
        status: 'warning', short: 'Puede comérselo',
        text: `El Óscar se come todo lo que le cabe en la boca. ${other.commonName} solo se libra si ya es grande.`,
        tip: 'La ficha del Óscar recomienda peces grandes y robustos.',
      };
    }
    return { status: 'error', short: 'Se lo comería', text: `El Óscar llega a 30 o 35 cm y se come todo lo que le cabe en la boca. ${other.commonName} acabaría siendo su comida.` };
  }

  const shrimp = pairWith('cherry', pair);
  if (shrimp) {
    const other = shrimp[1];
    if (isIn(other, 'bigMouths')) {
      return { status: 'error', short: 'Se comería las gambas', text: `${other.commonName} come lo que le cabe en la boca, y las gambas le caben.` };
    }
    if (isIn(other, 'shrimpHunters')) {
      return {
        status: 'warning', short: 'Puede comerse gambas',
        text: `${other.commonName} puede comerse las gambas pequeñas y las crías.`,
        tip: 'Pon mucho musgo y plantas para que se escondan, y cuenta con perder algunas.',
      };
    }
    return { status: 'success', short: 'Sin peligro para las adultas', text: `Las fichas no señalan peligro para las gambas adultas. Las crías son tan pequeñas que casi cualquier pez puede comérselas.` };
  }

  const eaten = pairGroups(pair, 'bigMouths', 'tinyFish');
  if (eaten) {
    const [hunter, prey] = eaten;
    return { status: 'error', short: 'Puede comérselo', text: `${prey.commonName} es tan pequeño que cabe en la boca de ${hunter.commonName} cuando crece.`, tip: 'Aunque al principio se lleven bien, el problema llega cuando el grande es adulto.' };
  }

  const disco = pairWith('disco', pair);
  if (disco && isIn(disco[1], 'tinyFish')) {
    return { status: 'warning', short: 'Puede comérselo', text: `${disco[1].commonName} es muy pequeño al lado de un Disco adulto y puede acabar siendo su comida.` };
  }

  const angelfish = pairWith('escalar', pair);
  if (angelfish?.[1].slug === 'zebra') {
    return { status: 'warning', short: 'Puede comerse a los pequeños', text: 'El Pez Ángel adulto caza peces pequeños, y los Peces Cebra jóvenes le caben en la boca.' };
  }

  return { status: 'success', short: 'Ninguno se come al otro', text: 'Las fichas no señalan que uno pueda comerse al otro.' };
}

/** Reglas de convivencia, de la más grave a la más leve: se aplica la primera que coincide. */
const BEHAVIOR_RULES: readonly ((pair: Pair) => CompatibilityDetail | null)[] = [
  (pair) => {
    const match = pairWith('barbo-tigre', pair);
    return match && isIn(match[1], 'longFins') ? {
      status: 'error', short: 'Muerde las aletas',
      text: `El Barbo tigre muerde las aletas largas y persigue a los peces lentos, como ${match[1].commonName}.`,
    } : null;
  },
  (pair) => {
    const match = pairWith('betta', pair);
    return match && ['guppy', 'guppy-endler'].includes(match[1].slug) ? {
      status: 'error', short: 'Se atacan',
      text: `Un Betta puede atacar a ${match[1].commonName} por sus colores y su cola, y también puede recibir mordiscos en las aletas.`,
    } : null;
  },
  (pair) => {
    const match = pairWith('chupa-algas-chino', pair);
    return match && ['escalar', 'disco'].includes(match[1].slug) ? {
      status: 'error', short: 'Se le pega al cuerpo',
      text: `De adulto, el Chupa Algas Chino se pega a los peces planos como ${match[1].commonName} y les daña la piel.`,
    } : null;
  },
  (pair) => {
    const match = pairWith('goldfish', pair);
    return match ? {
      status: 'error', short: 'Goldfish solo con goldfish',
      text: `La ficha del Goldfish solo lo recomienda con otros goldfish: es de agua fría, lento y ensucia mucho. ${match[1].commonName} necesita otro tipo de acuario.`,
    } : null;
  },
  (pair) => {
    const match = pairWith('chupa-algas-chino', pair);
    return match ? {
      status: 'warning', short: 'Se vuelve agresivo',
      text: `De joven es tranquilo, pero de adulto el Chupa Algas Chino defiende su espacio y puede perseguir a ${match[1].commonName}.`,
      tip: 'Para controlar las algas, hay opciones más tranquilas, como el Otocinclus.',
    } : null;
  },
  (pair) => {
    const match = pairWith('falso-zorro-volador', pair);
    if (!match) return null;
    return isIn(match[1], 'bottomFish') ? {
      status: 'warning', short: 'Pelea por el fondo',
      text: `El Falso Zorro Volador es agresivo con otros peces de fondo, como ${match[1].commonName}.`,
      tip: 'Si los juntas, hace falta un acuario largo y varios escondites separados.',
    } : {
      status: 'warning', short: 'Es territorial',
      text: `El Falso Zorro Volador defiende su espacio. Su ficha lo recomienda con peces grandes y de nado rápido.`,
      tip: 'Coloca troncos y rocas que corten la vista entre una zona y otra.',
    };
  },
  (pair) => {
    const match = pairWith('ciclido-limon', pair);
    return match ? {
      status: 'warning', short: 'Mejor con cíclidos africanos',
      text: `El Cíclido Limón defiende su espacio, y su ficha solo lo recomienda con otros cíclidos del lago Malawi.`,
      tip: 'Necesita rocas con huecos. Observa si persigue a sus compañeros.',
    } : null;
  },
  (pair) => {
    const match = pairWith('barbo-tigre', pair);
    return match && !isIn(match[1], 'barbCompanions') ? {
      status: 'warning', short: 'Puede perseguirlo',
      text: `El Barbo tigre es muy inquieto. En grupos pequeños persigue a peces más tranquilos, como ${match[1].commonName}.`,
      tip: 'Ten 8 barbos o más: así se persiguen entre ellos y dejan en paz al resto.',
    } : null;
  },
  (pair) => {
    const match = pairWith('betta', pair);
    if (!match) return null;
    return isIn(match[1], 'bettaCompanions') ? {
      status: 'success', short: 'Buen compañero de fondo',
      text: `${match[1].commonName} vive en el fondo y suele pasar desapercibido para el Betta. Las fichas lo mencionan como compañero.`,
      tip: 'Cada Betta es distinto: observa los primeros días y ten otro acuario por si ataca.',
    } : {
      status: 'warning', short: 'El Betta es territorial',
      text: `El Betta defiende su espacio y puede atacar a ${match[1].commonName}. También puede ocurrir al revés: que le muerdan las aletas.`,
      tip: 'Pon muchas plantas, observa los primeros días y ten otro acuario por si hay que separarlos.',
    };
  },
  (pair) => {
    const match = pairWith('escalar', pair);
    if (!match) return null;
    return isIn(match[1], 'angelfishCompanions') ? {
      status: 'success', short: 'Compañero recomendado',
      text: `La ficha del Pez Ángel recomienda compañeros como ${match[1].commonName}.`,
      tip: 'Cuando forma pareja y pone huevos, el Pez Ángel echa a todos de su zona.',
    } : {
      status: 'warning', short: 'Es territorial',
      text: `El Pez Ángel es semiagresivo y defiende su espacio, sobre todo cuando cría. Puede perseguir a ${match[1].commonName}.`,
      tip: 'Dale un acuario alto, de más de 50 cm, con plantas que dividan el espacio.',
    };
  },
  (pair) => {
    const match = pairWith('ramirezi', pair);
    return match && isIn(match[1], 'restlessFish') ? {
      status: 'warning', short: 'Demasiado movido',
      text: `Los peces muy inquietos, como ${match[1].commonName}, estresan al Ramirezi.`,
      tip: 'Elige compañeros tranquilos, como tetras de agua cálida o corydoras.',
    } : null;
  },
  (pair) => {
    const match = pairWith('swordtail', pair);
    return match && isIn(match[1], 'slowFish') ? {
      status: 'warning', short: 'Puede molestarlo',
      text: `El Cola de Espada es muy activo y puede molestar a peces lentos, como ${match[1].commonName}.`,
      tip: 'Deja zonas con plantas donde el pez lento pueda descansar.',
    } : null;
  },
];

function evaluateBehavior(pair: Pair): CompatibilityDetail {
  for (const rule of BEHAVIOR_RULES) {
    const detail = rule(pair);
    if (detail) return detail;
  }
  return { status: 'success', short: 'Los dos son tranquilos', text: 'Las fichas no señalan peleas entre estas dos especies.' };
}

const STATUS_RANK: Record<CompatibilityStatus, number> = { success: 0, warning: 1, error: 2 };
/** Orden en que se elige el motivo principal cuando varios son igual de graves. */
const FACTOR_ORDER: readonly CompatibilityFactor[] = ['size', 'behavior', 'temp', 'ph', 'gh'];

/** Compara dos especies distintas. Para dos ejemplares de la misma, usa `getOwnKindNote`. */
export function evaluateCompatibility(f1: CompatibilityFish, f2: CompatibilityFish): CompatibilityResult {
  const pair: Pair = [f1, f2];
  const details: CompatibilityResult['details'] = {
    size: evaluateSize(pair),
    behavior: evaluateBehavior(pair),
    temp: evaluateWater('temp', pair),
    ph: evaluateWater('ph', pair),
    gh: evaluateWater('gh', pair),
  };
  const worst = Math.max(...FACTOR_ORDER.map((factor) => STATUS_RANK[details[factor].status]));
  const mainFactor = worst === 0 ? 'behavior' : FACTOR_ORDER.find((factor) => STATUS_RANK[details[factor].status] === worst) ?? 'behavior';
  return { score: details[mainFactor].status, details, mainFactor };
}

interface OwnKindNote { status: CompatibilityStatus; text: string }

const group = (count: string): OwnKindNote => ({ status: 'success', text: `Vive en grupo: ten ${count} o más. Con menos se estresa.` });

/** Convivencia con los de su misma especie, según cada ficha. */
const OWN_KIND: Readonly<Record<string, OwnKindNote>> = {
  betta: { status: 'error', text: 'Nunca juntes dos machos: pelean hasta herirse o morir, sean de la variedad que sean.' },
  oscar: { status: 'warning', text: 'Cada Óscar necesita unos 300 litros para él solo.' },
  goldfish: { status: 'success', text: 'Es su mejor compañía. No mezcles los de cuerpo alargado, que son rápidos, con los de cuerpo redondo, que se quedan sin comida.' },
  escalar: { status: 'warning', text: 'Es territorial: una pareja que cría persigue a los demás.' },
  ramirezi: { status: 'warning', text: 'Vive en pareja y defiende su zona. Para más de una pareja hace falta un acuario grande.' },
  'ciclido-limon': { status: 'warning', text: 'Es territorial, aunque de los más tranquilos de su lago. Dale rocas con muchos huecos.' },
  'chupa-algas-chino': { status: 'warning', text: 'De adulto es agresivo y territorial. Es mejor tener uno solo.' },
  'falso-zorro-volador': { status: 'warning', text: 'Es agresivo con otros peces de fondo, también con los suyos.' },
  sae: { status: 'warning', text: 'Puede ser territorial con los suyos si falta espacio.' },
  swordtail: { status: 'warning', text: 'Los machos pelean entre ellos: ten un solo macho si el acuario tiene menos de 200 litros.' },
  disco: group('5'),
  'barbo-tigre': group('8'),
  'neon-tetra': group('10'),
  'neon-verde': group('10'),
  zebra: group('6'),
  cory: group('6'),
  'corydoras-panda': group('6'),
  'corydoras-pimienta': group('6'),
  'corydoras-sterbai': group('6'),
  kuhli: { status: 'success', text: 'Es tímido y vive en grupo: ten al menos 3, mejor 5.' },
};

export function getOwnKindNote(slug: string): OwnKindNote {
  return OWN_KIND[slug] ?? { status: 'success', text: 'Puede vivir con otros de su especie. Mira en su ficha cuántos conviene tener.' };
}

/** El mayor de los dos litrajes mínimos: por debajo no cabe ni siquiera uno de los dos. */
export function getSharedMinLiters(f1: CompatibilityFish, f2: CompatibilityFish): number {
  return Math.max(f1.minLiters ?? 0, f2.minLiters ?? 0);
}

export type WaterFactor = 'temp' | 'ph' | 'gh';
export interface WaterComfort { isComfortable: boolean; /** Etiqueta corta para el acuario. */ short: string; text: string }

const COMFORT_TEXT: Record<WaterFactor, { low: string; high: string }> = {
  temp: { low: 'Tiene frío', high: 'Tiene calor' },
  ph: { low: 'Agua demasiado ácida', high: 'Agua demasiado alcalina' },
  gh: { low: 'Agua demasiado blanda', high: 'Agua demasiado dura' },
};

export const getWaterRange = (factor: WaterFactor, fish: CompatibilityFish): Range | null => WATER_RULES[factor].read(fish);

/** Cómo está un pez con el valor de agua que marca el usuario. */
export function getWaterComfort(factor: WaterFactor, fish: CompatibilityFish, value: number): WaterComfort {
  const rule = WATER_RULES[factor];
  const range = rule.read(fish);
  if (!range) return { isComfortable: true, short: 'Sin dato', text: 'Su ficha no indica este dato.' };
  if (value < range.min) {
    return { isComfortable: false, short: COMFORT_TEXT[factor].low, text: `Necesita ${rule.prefix}${formatNumber(range.min)}${rule.unit} o más.` };
  }
  if (value > range.max) {
    return { isComfortable: false, short: COMFORT_TEXT[factor].high, text: `Necesita ${rule.prefix}${formatNumber(range.max)}${rule.unit} o menos.` };
  }
  return { isComfortable: true, short: 'Está bien', text: `Le sirve de ${formatRange(range, rule)}.` };
}

/** «24 a 26 °C y pH 6 a 7.5», con lo que comparten los dos, o null si no comparten temperatura ni pH. */
export function getSharedWaterText(f1: CompatibilityFish, f2: CompatibilityFish): string | null {
  const parts = (['temp', 'ph'] as const).flatMap((factor) => {
    const rule = WATER_RULES[factor];
    const shared = getOverlap(rule.read(f1), rule.read(f2));
    return shared ? [formatRange(shared, rule)] : [];
  });
  return parts.length > 0 ? parts.join(' y ') : null;
}
