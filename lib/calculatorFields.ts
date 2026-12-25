/**
 * Límites de cada barra de /calculadoras y la explicación que se muestra debajo.
 * Un límite puede depender de otros datos: la grava, por ejemplo, no puede llegar a la superficie.
 */
import { formatAmount } from '@/lib/calculatorUtils';
import { CM_PER_INCH, parseDimensionInput, type LengthUnit } from '@/lib/volumeCalculator';

export interface SliderRange { min: number; max: number; step: number }

export interface FieldNote {
  /** `limite` explica por qué no se puede seguir; `aviso`, un valor posible pero poco recomendable. */
  tone: 'dato' | 'aviso' | 'limite';
  /** Lado de la barra al que se llegó. */
  edge?: 'min' | 'max';
  text: string;
}

export interface FieldGuide { slider: SliderRange; note: FieldNote }

const info = (text: string): FieldNote => ({ tone: 'dato', text });
const warning = (text: string): FieldNote => ({ tone: 'aviso', text });

interface GuideInput {
  raw: string;
  slider: SliderRange;
  atMin: string;
  atMax: string;
  describe: (value: number) => FieldNote;
}

function buildGuide({ raw, slider, atMin, atMax, describe }: GuideInput): FieldGuide {
  const value = parseDimensionInput(raw);
  if (value === null) return { slider, note: warning('Escribe un número o mueve la barra.') };
  if (value <= slider.min) return { slider, note: { tone: 'limite', edge: 'min', text: atMin } };
  if (value >= slider.max) return { slider, note: { tone: 'limite', edge: 'max', text: atMax } };
  return { slider, note: describe(value) };
}

const numberOr = (raw: string, fallback: number): number => parseDimensionInput(raw) ?? fallback;

/** Rango de una medida del acuario en la unidad elegida. */
function lengthRange(unit: LengthUnit, minCm: number, maxCm: number): SliderRange {
  if (unit === 'cm') return { min: Math.ceil(minCm), max: maxCm, step: 1 };
  return { min: Math.ceil((minCm / CM_PER_INCH) * 2) / 2, max: Math.floor((maxCm / CM_PER_INCH) * 2) / 2, step: 0.5 };
}

const toCm = (value: number, unit: LengthUnit): number => (unit === 'in' ? value * CM_PER_INCH : value);

export function getLengthGuide(raw: string, unit: LengthUnit): FieldGuide {
  const slider = lengthRange(unit, 20, 200);
  return buildGuide({
    raw,
    slider,
    atMin: `La barra no baja de ${slider.min} ${unit}: con menos largo casi no queda espacio para nadar.`,
    atMax: `La barra llega a ${slider.max} ${unit}, más que la mayoría de acuarios de casa. Si el tuyo es mayor, escribe el número arriba.`,
    describe: (value) => (toCm(value, unit) < 45
      ? warning('Es corto para peces que nadan en grupo: necesitan recorrido en línea recta.')
      : info('El largo es el espacio para nadar. Al subirlo aumentan los litros, la grava y el peso.')),
  });
}

export function getWidthGuide(raw: string, unit: LengthUnit): FieldGuide {
  const slider = lengthRange(unit, 15, 80);
  return buildGuide({
    raw,
    slider,
    atMin: `La barra no baja de ${slider.min} ${unit}: más estrecho, a los peces les cuesta girar.`,
    atMax: `La barra llega a ${slider.max} ${unit}: más allá, cuesta alcanzar el fondo de atrás para limpiar. Si el tuyo es mayor, escribe el número arriba.`,
    describe: () => info('Más ancho da más superficie, y por la superficie entra el oxígeno al agua.'),
  });
}

export function getHeightGuide(raw: string, unit: LengthUnit, substrateRaw: string, gapRaw: string): FieldGuide {
  const substrate = numberOr(substrateRaw, 0);
  const gap = numberOr(gapRaw, 0);
  const needed = substrate + gap + 1;
  const slider = lengthRange(unit, Math.min(79, Math.max(15, needed)), 80);
  return buildGuide({
    raw,
    slider,
    atMin: needed > 15
      ? `No puede bajar más: ${formatAmount(substrate)} cm de grava y ${formatAmount(gap)} cm sin llenar no dejarían sitio para el agua. Baja primero uno de esos dos.`
      : `La barra no baja de ${slider.min} ${unit}: con menos alto queda muy poca agua sobre la grava.`,
    atMax: `La barra llega a ${slider.max} ${unit}: más alto, el agua empuja con más fuerza y el vidrio debe calcularlo el fabricante. Si el tuyo es mayor, escribe el número arriba.`,
    describe: (value) => (toCm(value, unit) > 60
      ? warning('Es alto: cuesta llegar al fondo para limpiar y la luz llega más débil a las plantas bajas.')
      : info('Más alto suma litros, pero no superficie: el oxígeno entra igual que antes.')),
  });
}

/** Lo que queda por encima o por debajo del agua no puede ocupar todo el alto. */
function layerRange(heightRaw: string, unit: LengthUnit, otherRaw: string): { slider: SliderRange; isTight: boolean } {
  const free = Math.floor((toCm(numberOr(heightRaw, 35), unit) - numberOr(otherRaw, 0) - 1) * 2) / 2;
  return { slider: { min: 0, max: Math.max(0.5, Math.min(15, free)), step: 0.5 }, isTight: free < 15 };
}

export function getGravelGuide(raw: string, heightRaw: string, unit: LengthUnit, gapRaw: string): FieldGuide {
  const { slider, isTight } = layerRange(heightRaw, unit, gapRaw);
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 0: es un acuario sin grava. Se limpia fácil, pero las plantas de raíz no tienen dónde sujetarse.',
    atMax: isTight
      ? 'No puede subir más: la grava llegaría a la superficie. Para poner más, aumenta el alto del acuario.'
      : `La barra llega a ${slider.max} cm: una capa tan gruesa quita sitio al agua y acumula suciedad en el fondo.`,
    describe: (value) => {
      if (value > 8) return warning('Es una capa gruesa: quita litros, pesa más y acumula suciedad si no la aspiras.');
      if (value < 3) return info('Es una capa fina: basta para decorar, pero muchas plantas de raíz necesitan más.');
      return info('Suficiente para la mayoría de plantas de raíz. Cada centímetro quita un poco de agua y suma peso.');
    },
  });
}

export function getGapGuide(raw: string, heightRaw: string, unit: LengthUnit, substrateRaw: string): FieldGuide {
  const { slider, isTight } = layerRange(heightRaw, unit, substrateRaw);
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 0: el agua ya llega al borde. Así se derrama con facilidad y los peces pueden saltar fuera.',
    atMax: isTight
      ? 'No puede subir más: no quedaría agua sobre la grava.'
      : `La barra llega a ${slider.max} cm: dejar más vacío desperdicia litros sin ninguna ventaja para la mayoría de peces.`,
    describe: () => info('Es la distancia del agua al borde. Evita derrames y ayuda a que los peces no salten fuera.'),
  });
}

export function getGlassGuide(raw: string): FieldGuide {
  const slider = { min: 3, max: 19, step: 1 };
  const safety = 'No uses este dato para elegir el vidrio: el grosor seguro lo decide el fabricante.';
  return buildGuide({
    raw,
    slider,
    atMin: `La barra no baja de ${slider.min} mm, un vidrio ya muy fino para un acuario. ${safety}`,
    atMax: `La barra llega a ${slider.max} mm, que solo usan acuarios muy grandes. Si el tuyo es mayor, escribe el número. ${safety}`,
    describe: () => info(`Solo cambia el peso, no los litros. ${safety}`),
  });
}

export function getLitersGuide(raw: string): FieldGuide {
  const slider = { min: 10, max: 500, step: 5 };
  return buildGuide({
    raw,
    slider,
    atMin: `La barra no baja de ${slider.min} litros: ningún animal de nuestro catálogo vive bien con menos.`,
    atMax: `La barra llega a ${slider.max} litros, suficiente para todas las especies del catálogo. Si tienes más, escribe el número arriba.`,
    describe: (value) => (value < 40
      ? warning('Con pocos litros, la temperatura y la suciedad cambian rápido: hay que vigilar más el agua.')
      : info('Cuantos más litros, más estable es el agua. También hacen falta equipos más potentes.')),
  });
}

export function getRoomGuide(raw: string, targetRaw: string): FieldGuide {
  const slider = { min: 0, max: 40, step: 1 };
  const target = numberOr(targetRaw, 25);
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 0 °C: una habitación así necesita calefacción, no solo un calentador de acuario.',
    atMax: 'La barra llega a 40 °C: con ese calor el problema es enfriar el agua, no calentarla.',
    describe: (value) => {
      if (value > target) return warning(`La habitación está más caliente que el agua que buscas (${formatAmount(target)} °C): un calentador no puede enfriarla.`);
      if (value === target) return info('La habitación ya está a la temperatura que buscas: no hace falta calentar.');
      return info(`El calentador tiene que subir ${formatAmount(target - value)} °C. Cuanto más fría la habitación, más vatios.`);
    },
  });
}

export function getTargetTemperatureGuide(raw: string): FieldGuide {
  const slider = { min: 10, max: 34, step: 1 };
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 10 °C: es la temperatura más baja que admite un pez de nuestro catálogo.',
    atMax: 'No puede subir de 34 °C: ningún pez de nuestro catálogo vive a esa temperatura.',
    describe: (value) => {
      if (value > 28) return warning('Es agua muy caliente y guarda menos oxígeno. Úsala solo si la ficha de tu pez la pide.');
      if (value < 20) return warning('Es agua fresca: sirve para peces como el goldfish, no para los tropicales.');
      return info('Es una temperatura habitual en peces tropicales. Confirma el rango en la ficha del tuyo.');
    },
  });
}

export function getCurrentNitrateGuide(raw: string, targetRaw: string): FieldGuide {
  const slider = { min: 0, max: 160, step: 5 };
  const target = numberOr(targetRaw, 20);
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 0: ya no queda nitrato que quitar.',
    atMax: `La barra llega a ${slider.max} ppm, un valor muy alto. Si tu test marca más, escribe el número arriba.`,
    describe: (value) => (value <= target
      ? info('Ya estás en tu objetivo: no hace falta un cambio extra.')
      : info(`Te sobran ${formatAmount(value - target)} ppm para llegar a tu objetivo. Cuanto más alto, más agua hay que cambiar.`)),
  });
}

export function getTargetNitrateGuide(raw: string, tapRaw: string): FieldGuide {
  const tap = Math.max(0, numberOr(tapRaw, 0));
  const min = Math.floor(tap) + 1;
  return buildGuide({
    raw,
    slider: { min, max: Math.max(50, min + 1), step: 1 },
    atMin: tap > 0
      ? `No puede bajar más: el agua nueva ya trae ${formatAmount(tap)} ppm, y cambiar agua nunca deja menos nitrato del que trae.`
      : 'No puede bajar más: para llegar a 0 habría que cambiar toda el agua, y eso daña a los peces.',
    atMax: 'No conviene subir más: el objetivo es bajar el nitrato, y para la mayoría de peces buscamos menos de 20 ppm.',
    describe: (value) => (value > 20
      ? warning('Es un objetivo alto. Para la mayoría de acuarios procuramos quedar por debajo de 20 ppm.')
      : info('Es un buen objetivo. Cuanto más bajo lo pongas, más agua o más cambios hacen falta.')),
  });
}

export function getTapNitrateGuide(raw: string, targetRaw: string): FieldGuide {
  const slider = { min: 0, max: 50, step: 1 };
  const target = numberOr(targetRaw, 20);
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 0: es agua sin nitrato, la que más lo diluye.',
    atMax: `La barra llega a ${slider.max} ppm, cerca del máximo habitual en agua potable. Con esa agua no podrás bajar mucho el nitrato.`,
    describe: (value) => (value >= target
      ? warning(`El agua nueva trae tanto nitrato como tu objetivo (${formatAmount(target)} ppm): cambiar agua no bastará.`)
      : info('Mide también el agua del grifo. Cuanto más nitrato traiga, más agua tendrás que cambiar.')),
  });
}

export function getPhGuide(raw: string): FieldGuide {
  const slider = { min: 5, max: 9, step: 0.1 };
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 5: en agua tan ácida casi no queda KH y la fórmula deja de servir.',
    atMax: 'No puede subir de 9: a ese pH casi no hay CO2 disuelto que calcular.',
    describe: () => info('Cada 0.3 que baja el pH, el CO2 calculado se duplica. Por eso conviene medirlo con cuidado.'),
  });
}

export function getKhGuide(raw: string): FieldGuide {
  const slider = { min: 1, max: 30, step: 0.5 };
  return buildGuide({
    raw,
    slider,
    atMin: 'No puede bajar de 1: con tan poco KH el pH cambia de golpe y el cálculo no es fiable.',
    atMax: 'No puede subir de 30: es agua durísima, fuera de lo normal en un acuario. Repite la medición.',
    describe: (value) => (value < 3
      ? warning('Es un KH bajo: el pH puede bajar rápido al añadir CO2. Sube la inyección muy poco a poco.')
      : info('El KH amortigua los cambios de pH. Con el mismo pH, más KH significa más CO2.')),
  });
}
