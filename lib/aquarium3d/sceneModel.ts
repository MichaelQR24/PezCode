import type { CO2Level } from '@/lib/calculatorUtils';
import { FISH_STYLES, type FishStyle } from './fishStyles';

export interface FishGroup { slug: string; count: number; lengthCm: number }

/** Grupo con su nombre escrito encima; `isUncomfortable` lo marca cuando el agua no le sirve. */
export interface LabeledFishGroup extends FishGroup { label: string; isUncomfortable: boolean }

export type SceneEffect =
  | { kind: 'tank' }
  | { kind: 'equipment'; heaterLabel: string | null; heat: number; flowLabel: string; flow: number }
  | { kind: 'change'; fraction: number; before: number; after: number; label: string }
  | ({ kind: 'fish' } & FishGroup)
  /** Hasta dos especies elegidas; si no pueden convivir, un cristal las separa. */
  | { kind: 'pair'; groups: readonly LabeledFishGroup[]; separated: boolean }
  | { kind: 'co2'; level: CO2Level; ppm: number };

/** Todo lo que dibuja la escena, en centímetros. */
export interface SceneModel {
  length: number;
  width: number;
  height: number;
  /** Altura de la superficie del agua desde la base. */
  water: number;
  substrate: number;
  /** Medidas que se escriben junto a cada lado, o null si los litros se escribieron a mano. */
  dimLabels: readonly [length: string, width: string, height: string] | null;
}

/** Cambia el tamaño del acuario para que contenga otros litros sin variar su forma. */
export function scaleModelToLiters(model: SceneModel, currentLiters: number, liters: number): SceneModel {
  const factor = Math.cbrt(liters / currentLiters);
  return {
    length: model.length * factor,
    width: model.width * factor,
    height: model.height * factor,
    water: model.water * factor,
    substrate: model.substrate * factor,
    dimLabels: null,
  };
}

export type Rgb = readonly [number, number, number];

const CLEAR_WATER: Rgb = [40, 150, 214];
const NITRATE_WATER: Rgb = [138, 152, 48];

export function mixColor(from: Rgb, to: Rgb, amount: number): Rgb {
  const t = Math.min(1, Math.max(0, amount));
  return [0, 1, 2].map((i) => Math.round(from[i] + (to[i] - from[i]) * t)) as unknown as Rgb;
}

/** El nitrato no se ve a simple vista: el color solo ayuda a entender el cambio de agua. */
export function getWaterColor(nitrate: number): Rgb {
  return mixColor(CLEAR_WATER, NITRATE_WATER, nitrate / 100);
}

export interface WaterCycle {
  /** Agua que queda respecto al nivel normal (0 a 1). */
  level: number;
  nitrate: number;
}

/** Vaciado y llenado en bucle de un cambio de agua; `progress` va de 0 a 1. */
export function getWaterCycle(progress: number, fraction: number, before: number, after: number): WaterCycle {
  const ease = (t: number) => t * t * (3 - 2 * t);
  if (progress < 0.2) return { level: 1, nitrate: before };
  if (progress < 0.45) return { level: 1 - fraction * ease((progress - 0.2) / 0.25), nitrate: before };
  if (progress < 0.55) return { level: 1 - fraction, nitrate: before };
  if (progress < 0.8) {
    const refill = ease((progress - 0.55) / 0.25);
    return { level: 1 - fraction * (1 - refill), nitrate: before + (after - before) * refill };
  }
  return { level: 1, nitrate: after };
}

export function getFishStyle(slug: string): FishStyle {
  return FISH_STYLES[slug] ?? FISH_STYLES.platy;
}
