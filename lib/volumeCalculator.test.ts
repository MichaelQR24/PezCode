import { describe, expect, it } from 'vitest';
import {
  calculateHeroAquariumVolume,
  convertDimensionValue,
  DEFAULT_FILL_PERCENT,
  formatVolumeNumber,
  parseDimensionInput,
  type VolumeCalculatorInput,
} from './volumeCalculator';

const baseInput: VolumeCalculatorInput = {
  lengthRaw: '60',
  widthRaw: '30',
  heightRaw: '35',
  unit: 'cm',
  fillPercent: DEFAULT_FILL_PERCENT,
};

describe('calculateHeroAquariumVolume', () => {
  it.each([
    ['60', '30', '35', 63],
    ['80', '40', '45', 144],
    ['100', '40', '50', 200],
  ])('calculates %s × %s × %s cm as %s L', (lengthRaw, widthRaw, heightRaw, grossLiters) => {
    expect(calculateHeroAquariumVolume({ ...baseInput, lengthRaw, widthRaw, heightRaw }))
      .toMatchObject({ valid: true, grossLiters });
  });

  it.each([[100, 200], [90, 180], [80, 160]])('calculates water volume at %s%% fill', (fillPercent, liters) => {
    expect(calculateHeroAquariumVolume({
      ...baseInput, lengthRaw: '100', widthRaw: '40', heightRaw: '50', fillPercent,
    })).toMatchObject({
      valid: true,
      fillPercent,
      grossLiters: 200,
      grossUsGallons: 200 / 3.785411784,
      estimatedWaterLiters: liters,
      estimatedWaterUsGallons: liters / 3.785411784,
      diagram: { waterFillRatio: fillPercent / 100 },
    });
  });

  it('converts all three dimensions from inches before calculating volume', () => {
    const result = calculateHeroAquariumVolume({
      ...baseInput, unit: 'in', lengthRaw: '20', widthRaw: '10', heightRaw: '10',
    });
    expect(result).toMatchObject({
      valid: true, unit: 'in', lengthCm: 50.8, widthCm: 25.4, heightCm: 25.4,
    });
    if (result.valid) {
      expect(result.grossLiters).toBeCloseTo(32.774128, 10);
    }
  });

  it('calculates with a comma decimal', () => {
    expect(calculateHeroAquariumVolume({ ...baseInput, lengthRaw: '60,5' }))
      .toMatchObject({ valid: true, lengthCm: 60.5, grossLiters: 63.525 });
  });

  it.each([
    ['', /Ingresa una medida/],
    ['   ', /Ingresa una medida/],
    ['-5', /mayor que cero/],
    ['0', /mayor que cero/],
    ['60cm', /número válido/],
    ['0.9', /entre 1 y 1000 cm/],
    ['1000.1', /entre 1 y 1000 cm/],
  ])('reports a field error for %j', (lengthRaw, message) => {
    expect(calculateHeroAquariumVolume({ ...baseInput, lengthRaw })).toMatchObject({
      valid: false,
      errors: { length: expect.stringMatching(message) },
      summaryError: expect.stringMatching(/Revisa las medidas/),
      diagram: { widthRatio: 0.8, depthRatio: 0.55, heightRatio: 0.65, waterFillRatio: 0.9 },
    });
  });

  it('reports simultaneous errors using centimeter-equivalent bounds for inches', () => {
    expect(calculateHeroAquariumVolume({
      ...baseInput, unit: 'in', lengthRaw: '394', widthRaw: '0.3', heightRaw: 'junk', fillPercent: 0,
    })).toMatchObject({
      valid: false,
      unit: 'in',
      fillPercent: 0,
      errors: {
        length: expect.stringMatching(/entre 1 y 1000 cm/),
        width: expect.stringMatching(/entre 1 y 1000 cm/),
        height: expect.stringMatching(/número válido/),
        fillPercent: expect.stringMatching(/entre 10 % y 100 %/),
      },
    });
  });

  it.each([[9, 0.1], [101, 1], [NaN, 0.9], [Infinity, 1], [-Infinity, 0.1]])(
    'rejects %s%% fill and keeps the diagram safe',
    (fillPercent, waterFillRatio) => {
      expect(calculateHeroAquariumVolume({ ...baseInput, fillPercent })).toMatchObject({
        valid: false,
        errors: { fillPercent: expect.stringMatching(/entre 10 % y 100 %/) },
        diagram: { widthRatio: 0.8, depthRatio: 0.55, heightRatio: 0.65, waterFillRatio },
      });
    },
  );

  it.each([
    ['1000', '1', '1', { widthRatio: 1, depthRatio: 0.35, heightRatio: 0.4 }],
    ['1', '1000', '1', { widthRatio: 0.45, depthRatio: 1, heightRatio: 0.4 }],
    ['1', '1', '1000', { widthRatio: 0.45, depthRatio: 0.35, heightRatio: 1 }],
    ['100', '70', '80', { widthRatio: 1, depthRatio: 0.7, heightRatio: 0.8 }],
  ])('normalizes the diagram for %s × %s × %s cm', (lengthRaw, widthRaw, heightRaw, diagram) => {
    expect(calculateHeroAquariumVolume({ ...baseInput, lengthRaw, widthRaw, heightRaw, fillPercent: 10 }))
      .toMatchObject({ valid: true, diagram: { ...diagram, waterFillRatio: 0.1 } });
  });
});

describe('parseDimensionInput', () => {
  it.each([['60,5', 60.5], [' 60.5 ', 60.5], ['-2,5', -2.5], ['0', 0]])(
    'parses %j', (raw, value) => expect(parseDimensionInput(raw)).toBe(value),
  );

  it.each(['', '   ', '60cm', '1e5', 'NaN', 'Infinity', '0x10', '1,2.3', '9'.repeat(309)])(
    'rejects %j', (raw) => expect(parseDimensionInput(raw)).toBeNull(),
  );
});

describe('convertDimensionValue', () => {
  it('converts in both directions with up to two decimals without trailing zeroes', () => {
    expect(convertDimensionValue('60,5', 'cm', 'in')).toBe('23.82');
    expect(convertDimensionValue('80', 'cm', 'in')).toBe('31.5');
    expect(convertDimensionValue('25.4', 'cm', 'in')).toBe('10');
    expect(convertDimensionValue('10', 'in', 'cm')).toBe('25.4');
    expect(convertDimensionValue('50', 'in', 'cm')).toBe('127');
  });

  it.each(['', '0', '-2', '60cm', '1e5'])('only trims %j', (raw) => {
    expect(convertDimensionValue(` ${raw} `, 'cm', 'in')).toBe(raw);
  });

  it('preserves the trimmed input when the unit stays the same', () => {
    expect(convertDimensionValue(' 60,50 ', 'cm', 'cm')).toBe('60,50');
  });
});

describe('formatVolumeNumber', () => {
  it('uses a fixed decimal point and preserves trailing zeroes', () => {
    expect(formatVolumeNumber(1234)).toBe('1234.0');
    expect(formatVolumeNumber(1234.125, 2)).toBe('1234.13');
    expect(formatVolumeNumber(63, 3)).toBe('63.000');
    expect(formatVolumeNumber(63.5, 0)).toBe('64');
  });

  it.each([NaN, Infinity, -Infinity])('formats %s with the fallback', (value) => {
    expect(formatVolumeNumber(value, 3)).toBe('0.0');
  });
});
