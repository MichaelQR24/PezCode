import { describe, it, expect } from 'vitest';
import {
  LOCAL_DEV_PREVIEW_FISH,
  getLimaDateKey,
  getLimaDayNumber,
  selectFishOfTheDay,
} from './fishOfTheDay';

describe('fishOfTheDay (rotación determinista en America/Lima)', () => {
  it('calcula la fecha exacta en zona horaria America/Lima (UTC-5) incluso cerca de medianoche UTC', () => {
    // 2026-12-07T04:59:59Z equivale a 2026-12-06 23:59:59 en Lima
    expect(getLimaDateKey(new Date('2026-12-07T04:59:59Z'))).toBe('2026-12-06');
    // 2026-12-07T05:00:00Z equivale a 2026-12-07 00:00:00 en Lima
    expect(getLimaDateKey(new Date('2026-12-07T05:00:00Z'))).toBe('2026-12-07');
  });

  it('mantiene la misma especie durante todo el día en America/Lima sin cambios al recargar', () => {
    const morning = selectFishOfTheDay(LOCAL_DEV_PREVIEW_FISH, new Date('2026-12-06T12:00:00Z'));
    const night = selectFishOfTheDay(LOCAL_DEV_PREVIEW_FISH, new Date('2026-12-07T04:30:00Z'));

    expect(morning).not.toBeNull();
    expect(night).not.toBeNull();
    expect(morning?.dateKey).toBe('2026-12-06');
    expect(night?.dateKey).toBe('2026-12-06');
    expect(morning?.item.id).toBe(night?.item.id);
    expect(morning?.index).toBe(night?.index);
  });

  it('rota secuencialmente de forma determinista entre días consecutivos incluso al cambiar de año', () => {
    expect(getLimaDayNumber('2027-01-01') - getLimaDayNumber('2026-12-31')).toBe(1);

    const day1 = selectFishOfTheDay(LOCAL_DEV_PREVIEW_FISH, new Date('2026-12-31T15:00:00Z'));
    const day2 = selectFishOfTheDay(LOCAL_DEV_PREVIEW_FISH, new Date('2027-01-01T15:00:00Z'));
    const day3 = selectFishOfTheDay(LOCAL_DEV_PREVIEW_FISH, new Date('2027-01-02T15:00:00Z'));

    expect(day1 && day2 && day3).toBeTruthy();
    expect(new Set([day1?.item.id, day2?.item.id, day3?.item.id]).size).toBe(3);
  });

  it('devuelve null cuando el catálogo publicado está vacío', () => {
    expect(selectFishOfTheDay([], new Date('2026-12-06T15:00:00Z'))).toBeNull();
  });
});
