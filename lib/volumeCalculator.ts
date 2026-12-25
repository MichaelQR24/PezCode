export const CM_PER_INCH = 2.54;
export const LITERS_PER_US_GALLON = 3.785411784;
export const MIN_DIMENSION_CM = 1;
export const MAX_DIMENSION_CM = 1000;
export const MIN_FILL_PERCENT = 10;
export const MAX_FILL_PERCENT = 100;
export const DEFAULT_FILL_PERCENT = 90;

export type LengthUnit = 'cm' | 'in';

export type VolumeCalculatorInput = {
  lengthRaw: string;
  widthRaw: string;
  heightRaw: string;
  unit: LengthUnit;
  fillPercent: number;
};

export type VolumeFieldErrors = {
  length?: string;
  width?: string;
  height?: string;
  fillPercent?: string;
};

export type TankDiagramProportions = {
  widthRatio: number;
  depthRatio: number;
  heightRatio: number;
  waterFillRatio: number;
};

export type VolumeCalculationSuccess = {
  valid: true;
  unit: LengthUnit;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  fillPercent: number;
  grossLiters: number;
  grossUsGallons: number;
  estimatedWaterLiters: number;
  estimatedWaterUsGallons: number;
  diagram: TankDiagramProportions;
};

export type VolumeCalculationFailure = {
  valid: false;
  unit: LengthUnit;
  fillPercent: number;
  errors: VolumeFieldErrors;
  summaryError: string;
  diagram: TankDiagramProportions;
};

export type VolumeCalculationResult = VolumeCalculationSuccess | VolumeCalculationFailure;

export function parseDimensionInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(trimmed)) {
    return null;
  }

  const value = Number(trimmed.replace(',', '.'));
  return Number.isFinite(value) ? value : null;
}

export function convertDimensionValue(raw: string, fromUnit: LengthUnit, toUnit: LengthUnit): string {
  const value = parseDimensionInput(raw);
  if (fromUnit === toUnit || value === null || value <= 0) {
    return raw.trim();
  }

  const converted = fromUnit === 'cm' ? value / CM_PER_INCH : value * CM_PER_INCH;
  return converted.toFixed(2).replace(/\.?0+$/, '');
}

function validateDimension(raw: string, cmPerUnit: number): number | string {
  if (raw.trim() === '') {
    return 'Ingresa una medida.';
  }

  const value = parseDimensionInput(raw);
  if (value === null) {
    return 'Ingresa un número válido.';
  }
  if (value <= 0) {
    return 'La medida debe ser mayor que cero.';
  }

  const valueCm = value * cmPerUnit;
  if (valueCm < MIN_DIMENSION_CM || valueCm > MAX_DIMENSION_CM) {
    return `La medida debe estar entre ${MIN_DIMENSION_CM} y ${MAX_DIMENSION_CM} cm o su equivalente.`;
  }

  return valueCm;
}

export function calculateHeroAquariumVolume(input: VolumeCalculatorInput): VolumeCalculationResult {
  const { lengthRaw, widthRaw, heightRaw, unit, fillPercent } = input;
  const cmPerUnit = unit === 'in' ? CM_PER_INCH : 1;
  const lengthCm = validateDimension(lengthRaw, cmPerUnit);
  const widthCm = validateDimension(widthRaw, cmPerUnit);
  const heightCm = validateDimension(heightRaw, cmPerUnit);
  const validFill = Number.isFinite(fillPercent)
    && fillPercent >= MIN_FILL_PERCENT
    && fillPercent <= MAX_FILL_PERCENT;
  const waterFillRatio = Number.isNaN(fillPercent)
    ? DEFAULT_FILL_PERCENT / 100
    : Math.min(MAX_FILL_PERCENT, Math.max(MIN_FILL_PERCENT, fillPercent)) / 100;

  if (typeof lengthCm === 'string' || typeof widthCm === 'string' || typeof heightCm === 'string' || !validFill) {
    const errors: VolumeFieldErrors = {};
    if (typeof lengthCm === 'string') errors.length = lengthCm;
    if (typeof widthCm === 'string') errors.width = widthCm;
    if (typeof heightCm === 'string') errors.height = heightCm;
    if (!validFill) {
      errors.fillPercent = `El porcentaje de llenado debe estar entre ${MIN_FILL_PERCENT} % y ${MAX_FILL_PERCENT} %.`;
    }

    return {
      valid: false,
      unit,
      fillPercent,
      errors,
      summaryError: 'Revisa las medidas y el porcentaje de llenado para calcular el volumen.',
      diagram: { widthRatio: 0.8, depthRatio: 0.55, heightRatio: 0.65, waterFillRatio },
    };
  }

  const grossLiters = (lengthCm * widthCm * heightCm) / 1000;
  const estimatedWaterLiters = grossLiters * (fillPercent / 100);
  const maxDimension = Math.max(lengthCm, widthCm, heightCm);

  return {
    valid: true,
    unit,
    lengthCm,
    widthCm,
    heightCm,
    fillPercent,
    grossLiters,
    grossUsGallons: grossLiters / LITERS_PER_US_GALLON,
    estimatedWaterLiters,
    estimatedWaterUsGallons: estimatedWaterLiters / LITERS_PER_US_GALLON,
    diagram: {
      widthRatio: Math.max(0.45, lengthCm / maxDimension),
      depthRatio: Math.max(0.35, widthCm / maxDimension),
      heightRatio: Math.max(0.4, heightCm / maxDimension),
      waterFillRatio,
    },
  };
}

export function formatVolumeNumber(value: number, decimals = 1): string {
  return Number.isFinite(value) ? value.toFixed(decimals) : '0.0';
}
