/**
 * Fórmulas de /calculadoras. Las fuentes de cada constante se citan en la propia página
 * (`components/calculators/calculatorSources.ts`).
 */
import { CM_PER_INCH, parseDimensionInput } from '@/lib/volumeCalculator';

/** Profundidad de sustrato con la que empieza la calculadora (cm). */
export const GRAVEL_DEPTH_CM = 5;
/** Densidad aparente aproximada de la grava seca (kg por litro de capa). */
export const GRAVEL_DENSITY_KG_PER_LITER = 1.5;
/** Densidad del grano de cuarzo (kg/L): lo que no es grano es hueco que se llena de agua. */
const QUARTZ_DENSITY_KG_PER_LITER = 2.65;
const GLASS_DENSITY_KG_PER_LITER = 2.5;

/** 5 W por galón US para subir 10 °F, expresado en vatios por litro y grado Celsius. */
export const HEATER_WATTS_PER_LITER_DEGREE = 5 / 3.785411784 / (10 / 1.8);
const HEATER_SIZES_W = [25, 50, 75, 100, 150, 200, 250, 300] as const;

export const FILTER_MIN_TURNOVER = 4;
export const FILTER_MAX_TURNOVER = 6;

export const CO2_LOW_PPM = 15;
export const CO2_HIGH_PPM = 30;
/** Error habitual de lectura con el que se calcula el margen del CO2. */
const PH_READING_ERROR = 0.2;
const KH_READING_ERROR = 0.5;

/** Cambio de agua máximo que se propone de una sola vez. */
export const MAX_SINGLE_WATER_CHANGE = 0.5;

export function calculateGravel(lengthCm: number, widthCm: number, depthCm: number = GRAVEL_DEPTH_CM): number {
  if (lengthCm <= 0 || widthCm <= 0 || depthCm <= 0) return 0;
  return ((lengthCm * widthCm * depthCm) / 1000) * GRAVEL_DENSITY_KG_PER_LITER;
}

export interface TankInput {
  lengthRaw: string;
  widthRaw: string;
  heightRaw: string;
  unit: 'cm' | 'in';
  /** Distancia del agua al borde (cm). */
  gapCmRaw: string;
  substrateCmRaw: string;
  glassMmRaw: string;
}

export interface TankResult {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  gapCm: number;
  substrateCm: number;
  grossLiters: number;
  waterLiters: number;
  gravelKg: number;
  /** Agua, sustrato y vidrio; no incluye rocas, tapa ni mueble. */
  weightKg: number;
}

export type Calculation<T> = { ok: true; value: T } | { ok: false; error: string };

function fail<T>(error: string): Calculation<T> {
  return { ok: false, error };
}

/** Número dentro de un rango cerrado, o null si está vacío, no es un número o se sale. */
export function parseInRange(raw: string, min: number, max: number): number | null {
  const value = parseDimensionInput(raw);
  return value !== null && value >= min && value <= max ? value : null;
}

export function calculateTank(input: TankInput): Calculation<TankResult> {
  const factor = input.unit === 'in' ? CM_PER_INCH : 1;
  const [length, width, height] = [input.lengthRaw, input.widthRaw, input.heightRaw]
    .map((raw) => parseInRange(raw, 1 / factor, 1000 / factor));
  if (length === null || width === null || height === null) {
    return fail('Escribe el largo, el ancho y el alto con números entre 1 y 1000 cm.');
  }
  const gap = parseInRange(input.gapCmRaw, 0, 100);
  const substrate = parseInRange(input.substrateCmRaw, 0, 50);
  const glass = parseInRange(input.glassMmRaw, 1, 50);
  if (gap === null || substrate === null || glass === null) {
    return fail('Revisa el espacio libre, el sustrato y el grosor del vidrio.');
  }

  const lengthCm = length * factor;
  const widthCm = width * factor;
  const heightCm = height * factor;
  if (gap + substrate >= heightCm) {
    return fail('El sustrato y el espacio libre ocupan todo el alto del acuario.');
  }

  const base = lengthCm * widthCm;
  const gravelKg = calculateGravel(lengthCm, widthCm, substrate);
  const waterLiters = (base * (heightCm - gap)) / 1000 - gravelKg / QUARTZ_DENSITY_KG_PER_LITER;
  const glassArea = base + 2 * heightCm * (lengthCm + widthCm);
  const glassKg = ((glassArea * (glass / 10)) / 1000) * GLASS_DENSITY_KG_PER_LITER;

  return {
    ok: true,
    value: {
      lengthCm, widthCm, heightCm, gapCm: gap, substrateCm: substrate,
      grossLiters: (base * heightCm) / 1000, waterLiters, gravelKg, weightKg: waterLiters + gravelKg + glassKg,
    },
  };
}

export interface HeaterResult {
  watts: number;
  /** Potencias comerciales que cubren los vatios; vacío si no hace falta calentador. */
  units: readonly number[];
}

/** Vatios para mantener el agua a `targetC` en una habitación que baja hasta `roomC`. */
export function calculateHeater(liters: number, roomC: number, targetC: number): HeaterResult {
  const watts = liters * Math.max(0, targetC - roomC) * HEATER_WATTS_PER_LITER_DEGREE;
  if (watts <= 0) return { watts: 0, units: [] };
  // Desde 200 W se reparte entre varios: si uno falla, los otros siguen protegiendo a los peces.
  let count = watts > 200 ? 2 : 1;
  while (watts / count > 300) count += 1;
  const size = HEATER_SIZES_W.find((option) => option >= watts / count) ?? 300;
  return { watts, units: Array.from({ length: count }, () => size) };
}

export function calculateFilterFlow(liters: number): { min: number; max: number } {
  return { min: liters * FILTER_MIN_TURNOVER, max: liters * FILTER_MAX_TURNOVER };
}

/** CO2 (ppm) = 3 × KH × 10^(7 − pH). Solo vale si el carbonato es lo que regula el pH. */
export function calculateCO2(ph: number, kh: number): number {
  if (ph <= 0 || kh <= 0) return 0;
  return 3 * kh * Math.pow(10, 7 - ph);
}

/** Valores posibles del CO2 si el pH se lee con ±0.2 y el KH con ±0.5 de error. */
export function calculateCO2Range(ph: number, kh: number): { min: number; max: number } {
  return {
    min: calculateCO2(ph + PH_READING_ERROR, kh - KH_READING_ERROR),
    max: calculateCO2(ph - PH_READING_ERROR, kh + KH_READING_ERROR),
  };
}

export type CO2Level = 'bajo' | 'objetivo' | 'alto';

export function getCO2Level(ppm: number): CO2Level {
  if (ppm < CO2_LOW_PPM) return 'bajo';
  return ppm > CO2_HIGH_PPM ? 'alto' : 'objetivo';
}

export interface WaterChangeResult {
  /** Fracción del agua que se cambia cada vez (0 a 1). */
  fraction: number;
  changes: number;
}

/** Cambios de agua para bajar el nitrato de `current` a `target` usando agua nueva con `tap` ppm. */
export function calculateWaterChange(current: number, target: number, tap: number): Calculation<WaterChangeResult> {
  if (current <= target) return { ok: true, value: { fraction: 0, changes: 0 } };
  if (tap >= target) {
    return fail('El agua nueva ya tiene tanto nitrato como tu objetivo: cambiar agua no basta para llegar a ese valor.');
  }
  const remaining = (target - tap) / (current - tap);
  const changes = Math.ceil(Math.log(remaining) / Math.log(1 - MAX_SINGLE_WATER_CHANGE) - 1e-9);
  return { ok: true, value: { fraction: 1 - Math.pow(remaining, 1 / changes), changes } };
}

/** Un decimal como máximo, con el mismo punto decimal que el resto del sitio. */
export function formatAmount(value: number, decimals = 1): string {
  return String(Number(value.toFixed(decimals)));
}
