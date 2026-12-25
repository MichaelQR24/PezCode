import { describe, expect, it } from 'vitest';
import {
  calculateCO2,
  calculateCO2Range,
  calculateFilterFlow,
  calculateGravel,
  calculateHeater,
  calculateTank,
  calculateWaterChange,
  formatAmount,
  getCO2Level,
  type TankInput,
} from './calculatorUtils';

const TANK: TankInput = {
  lengthRaw: '60', widthRaw: '30', heightRaw: '35', unit: 'cm', gapCmRaw: '3', substrateCmRaw: '5', glassMmRaw: '6',
};

function tankValue(changes: Partial<TankInput> = {}) {
  const result = calculateTank({ ...TANK, ...changes });
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('Litros y peso', () => {
  it('calcula capacidad, agua real, grava y peso', () => {
    const tank = tankValue();
    expect(tank.grossLiters).toBeCloseTo(63, 5);
    // 57.6 L hasta la línea de agua menos 13.5 kg de grava / 2.65 kg/L
    expect(tank.waterLiters).toBeCloseTo(52.51, 2);
    expect(tank.gravelKg).toBeCloseTo(13.5, 5);
    // 8100 cm² de vidrio de 6 mm = 4.86 L = 12.15 kg
    expect(tank.weightKg).toBeCloseTo(52.51 + 13.5 + 12.15, 2);
  });

  it('sin sustrato ni espacio libre, el agua es igual a la capacidad', () => {
    const tank = tankValue({ gapCmRaw: '0', substrateCmRaw: '0' });
    expect(tank.waterLiters).toBeCloseTo(tank.grossLiters, 8);
  });

  it('acepta pulgadas y coma decimal', () => {
    expect(tankValue({ lengthRaw: '10', widthRaw: '10', heightRaw: '10', unit: 'in' }).grossLiters).toBeCloseTo(16.387, 3);
    expect(tankValue({ lengthRaw: '60,5' }).grossLiters).toBeCloseTo(63.525, 5);
  });

  it.each([
    { lengthRaw: '' }, { widthRaw: '-3' }, { heightRaw: 'abc' }, { lengthRaw: '1001' },
    { gapCmRaw: '' }, { substrateCmRaw: '-1' }, { glassMmRaw: '0' }, { gapCmRaw: '20', substrateCmRaw: '15' },
  ])('rechaza medidas imposibles: %o', (changes) => {
    expect(calculateTank({ ...TANK, ...changes }).ok).toBe(false);
  });

  it('la grava depende de la base y la profundidad', () => {
    expect(calculateGravel(100, 40)).toBeCloseTo(30, 5);
    expect(calculateGravel(100, 40, 10)).toBeCloseTo(60, 5);
    expect(calculateGravel(0, 40)).toBe(0);
  });
});

describe('Calentador y filtro', () => {
  it('reproduce la regla de 5 W por galón para subir 10 °F', () => {
    expect(calculateHeater(3.785411784 * 20, 20, 20 + 10 / 1.8).watts).toBeCloseTo(100, 5);
  });

  it('redondea a una potencia comercial y reparte las grandes', () => {
    expect(calculateHeater(52.5, 20, 25).units).toEqual([75]);
    expect(calculateHeater(200, 18, 25).units).toEqual([200, 200]);
    expect(calculateHeater(1000, 15, 25).units.reduce((sum, w) => sum + w, 0)).toBeGreaterThanOrEqual(calculateHeater(1000, 15, 25).watts);
  });

  it('no pide calentador si la habitación ya está a esa temperatura', () => {
    expect(calculateHeater(100, 26, 25)).toEqual({ watts: 0, units: [] });
  });

  it('el filtro mueve entre 4 y 6 veces el agua por hora', () => {
    expect(calculateFilterFlow(60)).toEqual({ min: 240, max: 360 });
  });
});

describe('CO2', () => {
  it('sigue la tabla de pH y KH', () => {
    expect(calculateCO2(7, 4)).toBeCloseTo(12, 5);
    expect(calculateCO2(6.6, 4)).toBeCloseTo(30.14, 2);
    expect(calculateCO2(0, 4)).toBe(0);
  });

  it('el margen de lectura rodea al valor', () => {
    const { min, max } = calculateCO2Range(6.6, 4);
    expect(min).toBeCloseTo(16.64, 1);
    expect(max).toBeCloseTo(53.74, 1);
  });

  it('no deja huecos entre los rangos', () => {
    expect([14.9, 15, 30, 30.1, 34].map(getCO2Level)).toEqual(['bajo', 'objetivo', 'objetivo', 'alto', 'alto']);
  });
});

describe('Cambio de agua', () => {
  it.each([[40, 20, 0], [40, 20, 5], [100, 20, 10], [160, 10, 0]])('de %i a %i ppm con agua de %i ppm llega al objetivo', (current, target, tap) => {
    const result = calculateWaterChange(current, target, tap);
    if (!result.ok) throw new Error(result.error);
    let nitrate = current;
    for (let i = 0; i < result.value.changes; i += 1) {
      nitrate = nitrate * (1 - result.value.fraction) + tap * result.value.fraction;
    }
    expect(nitrate).toBeCloseTo(target, 6);
    expect(result.value.fraction).toBeLessThanOrEqual(0.5 + 1e-9);
  });

  it('cambia la mitad una sola vez para bajar a la mitad', () => {
    expect(calculateWaterChange(40, 20, 0)).toEqual({ ok: true, value: { fraction: 0.5, changes: 1 } });
  });

  it('avisa si ya se cumple o si el agua nueva no lo permite', () => {
    expect(calculateWaterChange(10, 20, 0)).toEqual({ ok: true, value: { fraction: 0, changes: 0 } });
    expect(calculateWaterChange(40, 20, 20).ok).toBe(false);
  });
});

it('formatea sin ceros sobrantes', () => {
  expect([formatAmount(63), formatAmount(52.51), formatAmount(0)]).toEqual(['63', '52.5', '0']);
});
