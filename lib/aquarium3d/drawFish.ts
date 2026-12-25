import { vec, type Camera, type Vec3 } from './camera';
import type { FishStyle } from './fishStyles';

export interface FishPose {
  position: Vec3;
  /** Dirección horizontal en la que nada (rad). */
  heading: number;
  lengthCm: number;
  /** Fase del coletazo. */
  swim: number;
}

const SLICES = 16;

/** Mitad de la altura del cuerpo a lo largo del pez: 0 es la boca y 1, el inicio de la cola. */
function bodyProfile(t: number): number {
  return Math.max(0.16 * t, Math.pow(Math.sin(Math.PI * Math.pow(Math.min(t, 0.999), 0.72)), 0.75));
}

function fillPolygon(ctx: CanvasRenderingContext2D, camera: Camera, points: readonly Vec3[], color: string): void {
  ctx.beginPath();
  points.forEach((point, index) => {
    const { x, y } = camera.project(point);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/** Dibuja el pez como una fila de rodajas en 3D, para que gire y mueva la cola con volumen. */
export function drawFish(ctx: CanvasRenderingContext2D, camera: Camera, style: FishStyle, pose: FishPose): void {
  const { position, heading, lengthCm, swim } = pose;
  const forward = vec(Math.cos(heading), 0, Math.sin(heading));
  const side = vec(-forward.z, 0, forward.x);
  const bodyLength = lengthCm * 0.76;
  const halfHeight = (lengthCm * style.deep) / 2;
  const wave = style.shape === 'alargado' ? 0.1 : style.shape === 'gamba' ? 0 : 0.045;

  const at = (t: number, up = 0, lateral = 0): Vec3 => {
    const bend = Math.sin(swim - t * (style.shape === 'alargado' ? 6 : 2.6)) * lengthCm * wave * t * t + lateral;
    const along = (0.45 - t) * bodyLength;
    const arch = style.shape === 'gamba' ? Math.sin(Math.PI * Math.min(t, 1)) * lengthCm * 0.07 : 0;
    return vec(
      position.x + forward.x * along + side.x * bend,
      position.y + up + arch,
      position.z + forward.z * along + side.z * bend,
    );
  };

  const fin = lengthCm * 0.13 * style.fins;
  if (style.shape === 'gamba') {
    ctx.strokeStyle = style.body;
    ctx.lineWidth = Math.max(0.6, camera.project(position).scale * 0.05);
    ctx.beginPath();
    for (const spread of [-0.14, 0.14]) {
      const root = camera.project(at(0.05));
      const tip = camera.project(at(-0.55, lengthCm * 0.1, lengthCm * spread));
      ctx.moveTo(root.x, root.y);
      ctx.quadraticCurveTo((root.x + tip.x) / 2, Math.min(root.y, tip.y) - 2, tip.x, tip.y);
    }
    for (const t of [0.35, 0.45, 0.55]) {
      const root = camera.project(at(t));
      const foot = camera.project(at(t + 0.05, -halfHeight * 1.7));
      ctx.moveTo(root.x, root.y);
      ctx.lineTo(foot.x, foot.y);
    }
    ctx.stroke();
  }

  // Aletas detrás del cuerpo: cola, dorsal y anal.
  ctx.globalAlpha = 0.88;
  const tailReach = 1 + (0.2 + 0.1 * style.fins) * (style.shape === 'alargado' ? 0.5 : 1);
  fillPolygon(ctx, camera, [
    at(0.96, halfHeight * 0.2), at(tailReach, fin * 1.25), at(tailReach - 0.07, 0), at(tailReach, -fin * 1.25), at(0.96, -halfHeight * 0.2),
  ], style.fin);
  if (style.shape === 'pez') {
    fillPolygon(ctx, camera, [at(0.3, halfHeight * 0.9), at(0.55, halfHeight * 0.8 + fin), at(0.82, halfHeight * 0.45 + fin * 0.7), at(0.78, halfHeight * 0.4)], style.fin);
    fillPolygon(ctx, camera, [at(0.45, -halfHeight * 0.9), at(0.7, -halfHeight * 0.6 - fin), at(0.86, -halfHeight * 0.3 - fin * 0.6), at(0.8, -halfHeight * 0.3)], style.fin);
  }
  ctx.globalAlpha = 1;

  const slices = Array.from({ length: SLICES }, (_, index) => {
    const t = (index + 0.5) / SLICES;
    return { t, point: camera.project(at(t)), radius: halfHeight * bodyProfile(t) };
  }).sort((a, b) => b.point.depth - a.point.depth);
  const spread = Math.hypot(
    camera.project(at(0)).x - camera.project(at(1)).x,
    camera.project(at(0)).y - camera.project(at(1)).y,
  ) / SLICES;

  for (const { t, point, radius } of slices) {
    const ry = Math.max(0.6, radius * point.scale);
    const rx = Math.max(0.6, spread * 0.75 + ry * 0.24);
    const gradient = ctx.createLinearGradient(0, point.y - ry, 0, point.y + ry);
    const isBar = style.bars !== undefined && ((t > 0.16 && t < 0.24) || (t > 0.42 && t < 0.5) || (t > 0.72 && t < 0.8));
    gradient.addColorStop(0, isBar ? style.bars ?? style.back : style.back);
    gradient.addColorStop(0.45, isBar ? style.bars ?? style.body : style.body);
    gradient.addColorStop(1, isBar ? style.bars ?? style.belly : style.belly);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.ellipse(point.x, point.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    if (style.line && t > 0.14) {
      ctx.fillStyle = style.line;
      ctx.beginPath();
      ctx.ellipse(point.x, point.y - ry * 0.18, rx, Math.max(0.5, ry * 0.2), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ojo del lado que mira a la cámara.
  const toCamera = side.x * (camera.position.x - position.x) + side.z * (camera.position.z - position.z);
  const eye = camera.project(at(0.13, halfHeight * 0.18, Math.sign(toCamera) * halfHeight * 0.3));
  const eyeRadius = Math.max(0.8, Math.min(halfHeight * 0.24, lengthCm * 0.035) * eye.scale);
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(eye.x, eye.y, eyeRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0b1220';
  ctx.beginPath();
  ctx.arc(eye.x, eye.y, eyeRadius * 0.62, 0, Math.PI * 2);
  ctx.fill();
}
