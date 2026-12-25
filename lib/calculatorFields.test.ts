import { describe, expect, it } from 'vitest';
import fishBackup from '@/scripts/fish-data-backup.json';
import {
  getCurrentNitrateGuide, getGapGuide, getGlassGuide, getGravelGuide, getHeightGuide, getKhGuide, getLengthGuide,
  getLitersGuide, getPhGuide, getRoomGuide, getTapNitrateGuide, getTargetNitrateGuide, getTargetTemperatureGuide,
  getWidthGuide, type FieldGuide,
} from './calculatorFields';
import { PECES_CATALOG } from './pecesCatalog';

const GUIDES: Record<string, (raw: string) => FieldGuide> = {
  largo: (raw) => getLengthGuide(raw, 'cm'),
  'largo en pulgadas': (raw) => getLengthGuide(raw, 'in'),
  ancho: (raw) => getWidthGuide(raw, 'cm'),
  alto: (raw) => getHeightGuide(raw, 'cm', '5', '3'),
  grava: (raw) => getGravelGuide(raw, '35', 'cm', '3'),
  borde: (raw) => getGapGuide(raw, '35', 'cm', '5'),
  vidrio: getGlassGuide,
  litros: getLitersGuide,
  habitación: (raw) => getRoomGuide(raw, '25'),
  agua: getTargetTemperatureGuide,
  nitrato: (raw) => getCurrentNitrateGuide(raw, '20'),
  objetivo: (raw) => getTargetNitrateGuide(raw, '5'),
  grifo: (raw) => getTapNitrateGuide(raw, '20'),
  ph: getPhGuide,
  kh: getKhGuide,
};

describe('Explicación de cada barra', () => {
  it.each(Object.entries(GUIDES))('%s: explica el mínimo, el máximo y los valores intermedios', (_, guide) => {
    const { slider } = guide('');
    expect(guide('').note.tone).toBe('aviso');
    expect(guide(String(slider.min)).note).toMatchObject({ tone: 'limite', edge: 'min' });
    expect(guide(String(slider.max)).note).toMatchObject({ tone: 'limite', edge: 'max' });
    const middle = guide(String((slider.min + slider.max) / 2)).note;
    expect(middle.tone).not.toBe('limite');
    expect(middle.text.length).toBeGreaterThan(20);
  });

  it('la grava se detiene antes de la superficie y el alto, antes de quedarse sin agua', () => {
    const gravel = getGravelGuide('11', '15', 'cm', '3');
    expect(gravel.slider.max).toBe(11);
    expect(gravel.note.text).toContain('aumenta el alto');
    const height = getHeightGuide('24', 'cm', '15', '8');
    expect(height.slider.min).toBe(24);
    expect(height.note.text).toContain('15 cm de grava');
  });

  it('el objetivo de nitrato nunca baja del que trae el agua nueva', () => {
    expect(getTargetNitrateGuide('8', '7.5').slider.min).toBe(8);
    expect(getTargetNitrateGuide('8', '7.5').note.text).toContain('7.5 ppm');
    expect(getTapNitrateGuide('20', '20').note.tone).toBe('aviso');
  });

  it('los límites que citan el catálogo coinciden con las fichas', () => {
    expect(getLitersGuide('').slider.min).toBe(Math.min(...PECES_CATALOG.map((fish) => fish.minLiters ?? Infinity)));
    expect(getLitersGuide('').slider.max).toBeGreaterThanOrEqual(Math.max(...PECES_CATALOG.map((fish) => fish.minLiters ?? 0)));
    const temperatures = fishBackup.flatMap((fish) => (fish.params.temp.match(/\d+/g) ?? []).map(Number));
    expect(getTargetTemperatureGuide('').slider.min).toBe(Math.min(...temperatures));
    expect(getTargetTemperatureGuide('').slider.max).toBeGreaterThan(Math.max(...temperatures));
  });
});
