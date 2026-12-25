import { createCamera, vec, type Camera, type ScreenPoint, type Vec3, type Viewport } from './camera';
import { drawFish } from './drawFish';
import { FISH_STYLES, type FishStyle } from './fishStyles';
import { getFishStyle, getWaterColor, getWaterCycle, type Rgb, type SceneEffect, type SceneModel } from './sceneModel';

export interface SceneFrame {
  model: SceneModel;
  effect: SceneEffect;
  yaw: number;
  pitch: number;
  /** Segundos de animación. */
  time: number;
  view: Viewport;
}

/** Colores de cada medida; los campos del formulario usan los mismos. */
export const DIM_COLORS = { length: '#22d3ee', width: '#fbbf24', height: '#f9a8d4' } as const;
/** Alto de una lata de bebida común, que sirve para comparar el tamaño (cm). */
const CAN = { height: 12, radius: 3.3 };
const CHANGE_CYCLE_SECONDS = 8;

type Ctx = CanvasRenderingContext2D;
interface DepthItem { depth: number; side: 0 | 1; draw: () => void }

/** Número fijo entre 0 y 1 para cada índice: la decoración no salta entre fotogramas. */
function noise(seed: number): number {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

const rgba = (color: Rgb, alpha: number): string => `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;

function tracePolygon(ctx: Ctx, points: readonly ScreenPoint[]): void {
  ctx.beginPath();
  points.forEach(({ x, y }, index) => (index === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
}

function line(ctx: Ctx, from: ScreenPoint, to: ScreenPoint): void {
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}

function drawPill(ctx: Ctx, text: string, x: number, y: number, color: string, view: Viewport): void {
  ctx.font = '700 13px system-ui, sans-serif';
  const width = ctx.measureText(text).width + 16;
  const left = Math.min(view.width - width - 4, Math.max(4, x - width / 2));
  const top = Math.min(view.height - 28, Math.max(4, y - 12));
  ctx.fillStyle = 'rgba(2, 12, 27, 0.86)';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.roundRect(left, top, width, 24, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, left + width / 2, top + 12.5);
}

/** Las cuatro paredes: sus dos esquinas y si dan la cara a la cámara. */
function getWalls(model: SceneModel, camera: Camera) {
  const x = model.length / 2;
  const z = model.width / 2;
  return [
    { corners: [vec(-x, 0, z), vec(x, 0, z)], isFront: camera.position.z > z, shade: 1 },
    { corners: [vec(x, 0, -z), vec(-x, 0, -z)], isFront: camera.position.z < -z, shade: 1 },
    { corners: [vec(x, 0, z), vec(x, 0, -z)], isFront: camera.position.x > x, shade: 0.72 },
    { corners: [vec(-x, 0, -z), vec(-x, 0, z)], isFront: camera.position.x < -x, shade: 0.72 },
  ] as const;
}

function wallPolygon(camera: Camera, corners: readonly [Vec3, Vec3], bottom: number, top: number): ScreenPoint[] {
  const [a, b] = corners;
  return [vec(a.x, bottom, a.z), vec(b.x, bottom, b.z), vec(b.x, top, b.z), vec(a.x, top, a.z)].map(camera.project);
}

function fillWall(ctx: Ctx, polygon: readonly ScreenPoint[], top: string, bottom: string): void {
  const ys = polygon.map((point) => point.y);
  const gradient = ctx.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys));
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  tracePolygon(ctx, polygon);
  ctx.fillStyle = gradient;
  ctx.fill();
}

function drawShadow(ctx: Ctx, camera: Camera, model: SceneModel): void {
  for (const [grow, alpha] of [[1.16, 0.16], [1.09, 0.2], [1.03, 0.3]] as const) {
    const x = (model.length / 2) * grow;
    const z = (model.width / 2) * grow;
    tracePolygon(ctx, [vec(-x, 0, z), vec(x, 0, z), vec(x, 0, -z), vec(-x, 0, -z)].map(camera.project));
    ctx.fillStyle = `rgba(0, 4, 14, ${alpha})`;
    ctx.fill();
  }
}

function drawCan(ctx: Ctx, camera: Camera, model: SceneModel): void {
  const x = -model.length / 2 - CAN.radius * 2.2;
  const z = model.width / 2 - CAN.radius;
  const bottom = camera.project(vec(x, 0, z));
  const top = camera.project(vec(x, CAN.height, z));
  const radius = CAN.radius * bottom.scale;
  const flat = radius * 0.3;
  const gradient = ctx.createLinearGradient(bottom.x - radius, 0, bottom.x + radius, 0);
  gradient.addColorStop(0, '#9f1239');
  gradient.addColorStop(0.35, '#fb7185');
  gradient.addColorStop(1, '#881337');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(bottom.x, bottom.y, radius, flat, 0, 0, Math.PI);
  ctx.lineTo(top.x - radius, top.y);
  ctx.ellipse(top.x, top.y, radius, flat, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#dbe3ec';
  ctx.beginPath();
  ctx.ellipse(top.x, top.y, radius, flat, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawSubstrate(ctx: Ctx, camera: Camera, model: SceneModel): void {
  const { length, width, substrate } = model;
  if (substrate <= 0.05) return;
  for (const wall of getWalls(model, camera)) {
    if (!wall.isFront) continue;
    fillWall(ctx, wallPolygon(camera, wall.corners, 0, substrate), wall.shade === 1 ? '#c9a878' : '#a98b62', '#6f5637');
  }
  const x = length / 2;
  const z = width / 2;
  const surface = [vec(-x, substrate, z), vec(x, substrate, z), vec(x, substrate, -z), vec(-x, substrate, -z)].map(camera.project);
  tracePolygon(ctx, surface);
  ctx.fillStyle = '#d8ba8b';
  ctx.fill();
  const grains = ['#f3dfb9', '#b08d5f', '#8d6d45', '#e2c596'];
  for (let i = 0; i < 260; i += 1) {
    const point = camera.project(vec((noise(i) - 0.5) * length * 0.98, substrate, (noise(i + 500) - 0.5) * width * 0.98));
    ctx.fillStyle = grains[i % grains.length];
    ctx.beginPath();
    ctx.ellipse(point.x, point.y, 1.6 + noise(i + 900) * 1.4, 1 + noise(i + 900) * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const wall of getWalls(model, camera)) {
    if (!wall.isFront) continue;
    const [a, b] = wall.corners;
    for (let i = 0; i < 90; i += 1) {
      const t = noise(i + 40);
      const point = camera.project(vec(a.x + (b.x - a.x) * t, noise(i + 77) * substrate, a.z + (b.z - a.z) * t));
      ctx.fillStyle = grains[(i + 1) % grains.length];
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 1.1 + noise(i + 300), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawStone(ctx: Ctx, camera: Camera, center: Vec3, radius: number): void {
  const point = camera.project(center);
  const size = radius * point.scale;
  const gradient = ctx.createRadialGradient(point.x - size * 0.35, point.y - size * 0.45, size * 0.1, point.x, point.y, size * 1.2);
  gradient.addColorStop(0, '#a8b3bd');
  gradient.addColorStop(0.6, '#5c6873');
  gradient.addColorStop(1, '#2c353d');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.ellipse(point.x, point.y, size * 1.15, size * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlant(ctx: Ctx, camera: Camera, base: Vec3, height: number, seed: number, time: number, colors: readonly [string, string]): void {
  for (let blade = 0; blade < 9; blade += 1) {
    const angle = noise(seed + blade) * Math.PI * 2;
    const reach = height * (0.12 + noise(seed + blade + 20) * 0.3);
    const tall = height * (0.55 + noise(seed + blade + 40) * 0.45);
    const sway = Math.sin(time * 0.9 + seed + blade) * height * 0.04;
    const root = camera.project(base);
    const middle = camera.project(vec(base.x + Math.cos(angle) * reach * 0.3, base.y + tall * 0.55, base.z + Math.sin(angle) * reach * 0.3));
    const tip = camera.project(vec(base.x + Math.cos(angle) * reach + sway, base.y + tall, base.z + Math.sin(angle) * reach));
    const half = Math.max(1, height * 0.035 * root.scale);
    ctx.fillStyle = colors[blade % 2];
    ctx.beginPath();
    ctx.moveTo(root.x - half * 0.4, root.y);
    ctx.quadraticCurveTo(middle.x - half, middle.y, tip.x, tip.y);
    ctx.quadraticCurveTo(middle.x + half, middle.y, root.x + half * 0.4, root.y);
    ctx.fill();
  }
}

function drawBubbles(ctx: Ctx, camera: Camera, origin: Vec3, surface: number, count: number, time: number, size: number): void {
  const rise = surface - origin.y;
  if (rise <= 0) return;
  for (let i = 0; i < count; i += 1) {
    const progress = (time * (0.16 + noise(i + 8) * 0.12) + noise(i)) % 1;
    const drift = Math.sin(progress * 9 + i) * size * 1.6;
    const point = camera.project(vec(origin.x + drift, origin.y + rise * progress, origin.z + Math.cos(i * 2.1) * size * 1.4));
    ctx.strokeStyle = 'rgba(224, 247, 255, 0.85)';
    ctx.fillStyle = 'rgba(190, 235, 255, 0.28)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(point.x, point.y, Math.max(1, size * (0.5 + noise(i + 30) * 0.7) * point.scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

/** Trayectoria cerrada de un pez, siempre dentro del agua. */
function getFishPath(index: number, model: SceneModel, water: number, lengthCm: number, zone: string, time: number) {
  const speed = (0.2 + noise(index + 3) * 0.12) * (zone === 'fondo' ? 0.55 : 1);
  const phase = time * speed + (index === 0 ? 1.3 : noise(index + 11) * Math.PI * 2); // el primero empieza de lado y al frente
  const roomX = Math.max(0, model.length / 2 - lengthCm * 0.62) * (0.7 + noise(index + 5) * 0.3);
  const roomZ = Math.max(0, model.width / 2 - lengthCm * 0.4) * (0.45 + noise(index + 7) * 0.5);
  const floor = model.substrate + lengthCm * 0.22;
  const room = Math.max(0, water - lengthCm * 0.32 - floor);
  const [low, high] = zone === 'fondo' ? [0, 0.05] : zone === 'superficie' ? [0.72, 1] : [0.22, 0.8];
  const y = floor + room * (low + (high - low) * noise(index + 13)) + Math.sin(phase * 1.7) * room * 0.03;
  const direction = index % 2 === 0 ? 1 : -1;
  return {
    position: vec(Math.cos(phase * direction) * roomX, Math.min(y, floor + room), Math.sin(phase * direction) * roomZ),
    heading: Math.atan2(Math.cos(phase * direction) * roomZ * direction, -Math.sin(phase * direction) * roomX * direction),
  };
}

interface PlacedGroup {
  style: FishStyle;
  count: number;
  lengthCm: number;
  /** Parte del acuario que ocupa. */
  half: -1 | 0 | 1;
  tag?: { text: string; color: string };
}

/** Las parejas se dibujan ampliadas para que se distingan, conservando la proporción entre los dos peces. */
function getPairZoom(groups: readonly { lengthCm: number }[], model: SceneModel): number {
  const longest = Math.max(1, ...groups.map((group) => group.lengthCm));
  return Math.min(1.8, Math.max(1, (model.length * 0.3) / longest));
}

function getFishGroups(effect: SceneEffect, model: SceneModel): PlacedGroup[] {
  if (effect.kind === 'fish') {
    return [{ style: getFishStyle(effect.slug), count: effect.count, lengthCm: effect.lengthCm, half: 0 }];
  }
  if (effect.kind === 'pair') {
    const zoom = getPairZoom(effect.groups, model);
    return effect.groups.map((group, index) => ({
      style: getFishStyle(group.slug),
      count: group.count,
      lengthCm: group.lengthCm * zoom,
      tag: { text: group.label, color: group.isUncomfortable ? '#fda4af' : index === 0 ? '#93c5fd' : '#fdba74' },
      half: !effect.separated ? 0 : index === 0 ? -1 : 1,
    }));
  }
  const style = FISH_STYLES.platy;
  // Con mucho CO2 los peces suben a respirar.
  const zone = effect.kind === 'co2' && effect.level === 'alto' ? 'superficie' : style.zone;
  return [{ style: { ...style, zone }, count: 5, lengthCm: Math.min(6, model.length * 0.12, model.height * 0.25), half: 0 }];
}

/** Cristal que separa a dos especies que no pueden vivir juntas. */
function drawDivider(ctx: Ctx, camera: Camera, model: SceneModel): void {
  const z = model.width / 2;
  tracePolygon(ctx, [
    vec(0, model.substrate, -z), vec(0, model.substrate, z), vec(0, model.height, z), vec(0, model.height, -z),
  ].map(camera.project));
  ctx.fillStyle = 'rgba(251, 113, 133, 0.2)';
  ctx.strokeStyle = 'rgba(254, 178, 188, 0.95)';
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}

function drawHeater(ctx: Ctx, camera: Camera, model: SceneModel, heat: number, time: number): void {
  const x = model.length * 0.36;
  const z = -model.width * 0.34;
  const bottom = camera.project(vec(x, model.substrate + model.height * 0.1, z));
  const top = camera.project(vec(x, Math.max(model.substrate + model.height * 0.4, model.water * 0.86), z));
  const radius = Math.max(3, model.height * 0.03 * bottom.scale);
  const pulse = 0.75 + Math.sin(time * 2.4) * 0.25;
  const glow = ctx.createRadialGradient(bottom.x, (bottom.y + top.y) / 2, 0, bottom.x, (bottom.y + top.y) / 2, radius * (5 + heat * 7));
  glow.addColorStop(0, `rgba(255, 120, 40, ${(0.25 + heat * 0.5) * pulse})`);
  glow.addColorStop(1, 'rgba(255, 120, 40, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(bottom.x - radius * 12, top.y - radius * 8, radius * 24, bottom.y - top.y + radius * 16);
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(226, 240, 250, 0.9)';
  ctx.lineWidth = radius * 2;
  line(ctx, bottom, top);
  ctx.strokeStyle = heat > 0 ? '#ff7a2f' : '#64748b';
  ctx.lineWidth = radius * 0.9;
  line(ctx, bottom, { ...top, y: top.y + (bottom.y - top.y) * 0.3 });
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = radius * 2.1;
  line(ctx, { ...top, y: top.y + radius }, top);
  ctx.lineCap = 'butt';
}

function drawFilter(ctx: Ctx, camera: Camera, model: SceneModel, flow: number, time: number): void {
  const x = -model.length * 0.4;
  const z = -model.width * 0.3;
  const size = Math.min(model.length, model.width) * 0.16;
  const bottom = Math.max(model.substrate, model.water * 0.55);
  const top = model.water * 0.97;
  const corners = [vec(x - size, 0, z + size), vec(x + size, 0, z + size)] as const;
  fillWall(ctx, wallPolygon(camera, corners, bottom, top), '#94a3b8', '#334155');
  const sideCorners = [vec(x + size, 0, z + size), vec(x + size, 0, z - size)] as const;
  if (camera.position.x > x + size) fillWall(ctx, wallPolygon(camera, sideCorners, bottom, top), '#64748b', '#1e293b');
  // Corriente que sale del filtro: más larga y rápida cuanto mayor es el caudal.
  ctx.lineCap = 'round';
  const reach = model.length * (0.3 + flow * 0.45);
  for (let i = 0; i < 16; i += 1) {
    const progress = (time * (0.25 + flow * 0.5) + noise(i + 60)) % 1;
    const y = top - model.height * (0.03 + noise(i + 70) * 0.12) - progress * model.height * 0.06;
    const depth = z + (noise(i + 80) - 0.5) * size * 2 + progress * model.width * 0.25;
    const start = x + size + reach * progress;
    ctx.strokeStyle = `rgba(207, 250, 254, ${0.75 * (1 - progress)})`;
    ctx.lineWidth = 1.8;
    line(ctx, camera.project(vec(start, y, depth)), camera.project(vec(start + reach * 0.1, y, depth)));
  }
  ctx.lineCap = 'butt';
}

/** Indicador permanente de CO2 pegado al vidrio: azul, verde o amarillo. */
function drawDropChecker(ctx: Ctx, camera: Camera, model: SceneModel, water: number, level: string): void {
  const color = level === 'bajo' ? '#3b82f6' : level === 'objetivo' ? '#84cc16' : '#facc15';
  const point = camera.project(vec(-model.length * 0.3, model.substrate + (water - model.substrate) * 0.72, model.width * 0.42));
  const radius = Math.max(6, model.height * 0.055 * point.scale);
  ctx.fillStyle = 'rgba(240, 249, 255, 0.35)';
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.95)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius * 0.8, 0, Math.PI);
  ctx.fill();
}

function drawSurface(ctx: Ctx, camera: Camera, model: SceneModel, water: number, color: Rgb, time: number): void {
  const x = model.length / 2;
  const z = model.width / 2;
  const steps = 14;
  const wave = (px: number, pz: number) => water
    + (Math.sin(px * 0.22 + time * 1.6) + Math.sin(pz * 0.31 - time * 1.2)) * Math.min(0.14, model.height * 0.0025);
  const edge: ScreenPoint[] = [];
  const pushEdge = (from: Vec3, to: Vec3) => {
    for (let i = 0; i < steps; i += 1) {
      const px = from.x + ((to.x - from.x) * i) / steps;
      const pz = from.z + ((to.z - from.z) * i) / steps;
      edge.push(camera.project(vec(px, wave(px, pz), pz)));
    }
  };
  pushEdge(vec(-x, 0, z), vec(x, 0, z));
  pushEdge(vec(x, 0, z), vec(x, 0, -z));
  pushEdge(vec(x, 0, -z), vec(-x, 0, -z));
  pushEdge(vec(-x, 0, -z), vec(-x, 0, z));
  const ys = edge.map((point) => point.y);
  const gradient = ctx.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys) + 1);
  gradient.addColorStop(0, rgba(color, 0.45));
  gradient.addColorStop(1, 'rgba(214, 246, 255, 0.5)');
  tracePolygon(ctx, edge);
  ctx.fillStyle = gradient;
  ctx.fill();
  ctx.strokeStyle = 'rgba(224, 250, 255, 0.95)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Destellos que se mueven con el agua.
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 9; i += 1) {
    const px = (noise(i + 210) - 0.5) * model.length * 0.8 + Math.sin(time * 0.5 + i) * model.length * 0.03;
    const pz = (noise(i + 230) - 0.5) * model.width * 0.8;
    line(ctx, camera.project(vec(px, wave(px, pz), pz)), camera.project(vec(px + model.length * 0.08, wave(px, pz), pz)));
  }
}

function drawLight(ctx: Ctx, camera: Camera, model: SceneModel, water: number, time: number): void {
  for (let i = 0; i < 4; i += 1) {
    const x = (-0.36 + i * 0.24) * model.length + Math.sin(time * 0.3 + i * 2) * model.length * 0.03;
    const spread = model.length * 0.05;
    const polygon = [
      vec(x - spread, water, 0), vec(x + spread, water, 0),
      vec(x + spread * 2.6, model.substrate, 0), vec(x - spread * 1.4, model.substrate, 0),
    ].map(camera.project);
    fillWall(ctx, polygon, `rgba(224, 250, 255, ${0.13 + Math.sin(time * 0.7 + i) * 0.04})`, 'rgba(224, 250, 255, 0)');
  }
}

function drawGlass(ctx: Ctx, camera: Camera, model: SceneModel, front: boolean): void {
  for (const wall of getWalls(model, camera)) {
    if (wall.isFront !== front) continue;
    const polygon = wallPolygon(camera, wall.corners, 0, model.height);
    if (front) {
      // Reflejo diagonal sobre el vidrio.
      const [a, b] = wall.corners;
      const at = (t: number, y: number) => camera.project(vec(a.x + (b.x - a.x) * t, y * model.height, a.z + (b.z - a.z) * t));
      tracePolygon(ctx, [at(0.08, 1), at(0.24, 1), at(0.12, 0.35), at(0, 0.35), at(0, 0.7)]);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.fill();
    }
    tracePolygon(ctx, polygon);
    ctx.strokeStyle = front ? 'rgba(226, 244, 255, 0.92)' : 'rgba(186, 230, 253, 0.38)';
    ctx.lineWidth = front ? 1.8 : 1;
    ctx.stroke();
  }
}

function drawDimensions(ctx: Ctx, camera: Camera, model: SceneModel, view: Viewport): void {
  if (!model.dimLabels) return;
  const x = model.length / 2;
  const z = model.width / 2;
  const gap = Math.max(model.length, model.width) * 0.05;
  const frontZ = camera.position.z >= 0 ? 1 : -1;
  const sideX = camera.position.x >= 0 ? 1 : -1;
  const edges = [
    { from: vec(-x, 0, (z + gap) * frontZ), to: vec(x, 0, (z + gap) * frontZ), color: DIM_COLORS.length, text: model.dimLabels[0], offset: [0, 15] },
    { from: vec((x + gap) * sideX, 0, -z), to: vec((x + gap) * sideX, 0, z), color: DIM_COLORS.width, text: model.dimLabels[1], offset: [0, 15] },
    { from: vec((x + gap) * sideX, 0, -z * frontZ), to: vec((x + gap) * sideX, model.height, -z * frontZ), color: DIM_COLORS.height, text: model.dimLabels[2], offset: [0, 0] },
  ] as const;
  for (const edge of edges) {
    const from = camera.project(edge.from);
    const to = camera.project(edge.to);
    ctx.strokeStyle = edge.color;
    ctx.lineWidth = 2.5;
    line(ctx, from, to);
    ctx.fillStyle = edge.color;
    for (const end of [from, to]) {
      ctx.beginPath();
      ctx.arc(end.x, end.y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (const edge of edges) {
    const from = camera.project(edge.from);
    const to = camera.project(edge.to);
    drawPill(ctx, edge.text, (from.x + to.x) / 2 + edge.offset[0], (from.y + to.y) / 2 + edge.offset[1], edge.color, view);
  }
}

/** Dibuja un fotograma completo, de atrás hacia delante. */
export function drawScene(ctx: Ctx, { model, effect, yaw, pitch, time, view }: SceneFrame): void {
  ctx.clearRect(0, 0, view.width, view.height);
  const camera = createCamera(model, yaw, pitch, view);
  const cycle = effect.kind === 'change'
    ? getWaterCycle((time / CHANGE_CYCLE_SECONDS) % 1, effect.fraction, effect.before, effect.after)
    : { level: 1, nitrate: 0 };
  const water = model.substrate + (model.water - model.substrate) * cycle.level;
  const color = getWaterColor(cycle.nitrate);
  const walls = getWalls(model, camera);

  drawShadow(ctx, camera, model);
  const canIsBehind = camera.position.x > -model.length / 2;
  const hasCan = effect.kind !== 'pair'; // con los peces ampliados, la lata engañaría
  if (hasCan && canIsBehind) drawCan(ctx, camera, model);
  drawGlass(ctx, camera, model, false);
  for (const wall of walls) {
    if (!wall.isFront) fillWall(ctx, wallPolygon(camera, wall.corners, 0, water), rgba(color, 0.42), 'rgba(4, 44, 92, 0.78)');
  }
  drawSubstrate(ctx, camera, model);

  const items: DepthItem[] = [];
  const hasDivider = effect.kind === 'pair' && effect.separated;
  // Con el cristal en medio, primero se pinta el lado más lejano a la cámara.
  const add = (point: Vec3, draw: () => void) => items.push({
    depth: camera.project(point).depth,
    side: hasDivider && point.x * camera.position.x > 0 ? 1 : 0,
    draw,
  });
  const depthCm = model.water - model.substrate;
  const healthy = effect.kind !== 'co2' || effect.level !== 'bajo';
  const greens = healthy ? ['#1f9d55', '#4cc76a'] as const : ['#7c9a45', '#a3b65c'] as const;
  const plantSpots = [[-0.3, -0.26, 0.78], [-0.12, -0.34, 0.5], [0.2, -0.3, 0.62], [0.4, 0.05, 0.36], [-0.42, 0.1, 0.4]] as const;
  plantSpots.forEach(([px, pz, tall], index) => {
    const base = vec(px * model.length, model.substrate, pz * model.width);
    const height = depthCm * tall * (healthy ? 1 : 0.72);
    add(base, () => drawPlant(ctx, camera, base, height, index * 17, time, greens));
  });
  const stone = Math.min(model.length, model.width, model.height) * 0.11;
  [[0.12, 0.12, 1], [0.24, 0.02, 0.7], [-0.2, 0.2, 0.6]].forEach(([px, pz, scale]) => {
    const center = vec(px * model.length, model.substrate + stone * scale * 0.4, pz * model.width);
    add(center, () => drawStone(ctx, camera, center, stone * scale));
  });

  const tags: { text: string; color: string; point: Vec3 }[] = [];
  let fishIndex = 0;
  for (const { style, count, lengthCm, half, tag } of getFishGroups(effect, model)) {
    const room = half === 0 ? model : { ...model, length: model.length / 2 };
    for (let i = 0; i < count; i += 1) {
      const path = getFishPath(fishIndex, room, water, lengthCm, style.zone, time);
      const position = vec(path.position.x + (half * model.length) / 4, path.position.y, path.position.z);
      if (tag && i === 0) tags.push({ ...tag, point: vec(position.x, position.y + lengthCm * (style.deep / 2 + 0.22), position.z) });
      const swim = time * 7 + fishIndex * 1.7;
      add(position, () => drawFish(ctx, camera, style, { position, heading: path.heading, lengthCm, swim }));
      fishIndex += 1;
    }
  }

  if (effect.kind === 'equipment') {
    if (effect.heaterLabel) add(vec(model.length * 0.36, 0, -model.width * 0.34), () => drawHeater(ctx, camera, model, effect.heat, time));
    add(vec(-model.length * 0.4, 0, -model.width * 0.3), () => drawFilter(ctx, camera, model, effect.flow, time));
  }
  const bubbleSize = Math.min(model.height, model.length) * 0.012;
  const bubbleCount = effect.kind === 'co2' ? Math.round(Math.min(60, 4 + effect.ppm * 1.1)) : 9;
  const bubbleOrigin = vec(model.length * 0.32, model.substrate, model.width * 0.18);
  add(bubbleOrigin, () => drawBubbles(ctx, camera, bubbleOrigin, water, bubbleCount, time, bubbleSize));

  items.sort((a, b) => a.side - b.side || b.depth - a.depth);
  const nearSide = items.findIndex((item) => item.side === 1);
  items.forEach((item, index) => {
    if (index === nearSide) drawDivider(ctx, camera, model);
    item.draw();
  });
  if (effect.kind === 'co2') drawDropChecker(ctx, camera, model, water, effect.level);
  drawLight(ctx, camera, model, water, time);
  for (const wall of walls) {
    if (wall.isFront) fillWall(ctx, wallPolygon(camera, wall.corners, model.substrate, water), rgba(color, 0.1 + (1 - wall.shade) * 0.3), rgba(color, 0.26));
  }
  drawSurface(ctx, camera, model, water, color, time);
  drawGlass(ctx, camera, model, true);
  if (hasCan && !canIsBehind) drawCan(ctx, camera, model);

  if (effect.kind === 'change' && effect.fraction > 0) {
    const cut = model.substrate + depthCm * (1 - effect.fraction);
    const x = model.length / 2;
    const z = model.width / 2;
    tracePolygon(ctx, [vec(-x, cut, z), vec(x, cut, z), vec(x, cut, -z), vec(-x, cut, -z)].map(camera.project));
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    const mark = camera.project(vec(0, cut, camera.position.z >= 0 ? z : -z));
    drawPill(ctx, effect.label, mark.x, mark.y, '#fde047', view);
  }
  if (effect.kind === 'equipment') {
    if (effect.heaterLabel) {
      const mark = camera.project(vec(model.length * 0.36, model.height * 1.06, -model.width * 0.34));
      drawPill(ctx, effect.heaterLabel, mark.x, mark.y, '#fdba74', view);
    }
    const mark = camera.project(vec(-model.length * 0.4, model.height * 1.06, -model.width * 0.3));
    drawPill(ctx, effect.flowLabel, mark.x, mark.y, '#a5f3fc', view);
  }
  for (const { text, color, point } of tags) {
    const { x, y } = camera.project(point);
    drawPill(ctx, text, x, y - 10, color, view);
  }
  drawDimensions(ctx, camera, model, view);
}
