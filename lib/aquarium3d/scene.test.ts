import { describe, expect, it } from 'vitest';
import { PECES_CATALOG } from '@/lib/pecesCatalog';
import { createCamera, vec } from './camera';
import { FISH_STYLES } from './fishStyles';
import { getWaterColor, getWaterCycle, scaleModelToLiters, type SceneModel } from './sceneModel';

const VIEW = { width: 660, height: 540, top: 84, bottom: 26 };

describe('Cámara del acuario 3D', () => {
  it.each([
    [20, 15, 15], [60, 30, 35], [200, 80, 80], [30, 30, 80], [200, 15, 15],
  ])('%i × %i × %i cm: el acuario cabe en la escena desde cualquier ángulo', (length, width, height) => {
    for (const view of [VIEW, { width: 288, height: 400, top: 84, bottom: 26 }]) {
      for (let yaw = 0; yaw < Math.PI * 2; yaw += 0.3) {
        for (const pitch of [0.08, 0.27, 0.75]) {
          const camera = createCamera({ length, width, height }, yaw, pitch, view);
          for (const x of [-1, 1]) for (const z of [-1, 1]) for (const y of [0, height]) {
            const point = camera.project(vec((x * length) / 2, y, (z * width) / 2));
            expect(point.x).toBeGreaterThanOrEqual(0);
            expect(point.x).toBeLessThanOrEqual(view.width);
            expect(point.y).toBeGreaterThanOrEqual(view.top - 30);
            expect(point.y).toBeLessThanOrEqual(view.height);
          }
        }
      }
    }
  });

  it('dibuja más grande lo que está más cerca y pone arriba lo más alto', () => {
    const camera = createCamera({ length: 60, width: 30, height: 35 }, 0, 0.27, VIEW);
    expect(camera.project(vec(0, 0, 15)).scale).toBeGreaterThan(camera.project(vec(0, 0, -15)).scale);
    expect(camera.project(vec(0, 35, 0)).y).toBeLessThan(camera.project(vec(0, 0, 0)).y);
  });
});

describe('Datos de la escena', () => {
  it('escala el acuario a otros litros sin deformarlo', () => {
    const model: SceneModel = { length: 60, width: 30, height: 35, water: 32, substrate: 5, dimLabels: ['60 cm', '30 cm', '35 cm'] };
    const scaled = scaleModelToLiters(model, 50, 400);
    expect(scaled.length).toBeCloseTo(120, 8);
    expect(scaled.length / scaled.width).toBeCloseTo(2, 8);
    expect(scaled.dimLabels).toBeNull();
  });

  it('el cambio de agua baja hasta la línea y vuelve a llenarse con el nitrato nuevo', () => {
    expect(getWaterCycle(0, 0.35, 40, 28)).toEqual({ level: 1, nitrate: 40 });
    expect(getWaterCycle(0.5, 0.35, 40, 28).level).toBeCloseTo(0.65, 8);
    expect(getWaterCycle(0.95, 0.35, 40, 28)).toEqual({ level: 1, nitrate: 28 });
    expect(getWaterColor(0)).not.toEqual(getWaterColor(80));
  });

  it('todas las especies del catálogo tienen su dibujo', () => {
    for (const fish of PECES_CATALOG) expect(FISH_STYLES[fish.slug], fish.slug).toBeDefined();
  });
});
