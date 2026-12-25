/** Cámara en perspectiva que gira alrededor del acuario. Medidas en centímetros, con el eje Y hacia arriba. */
export interface Vec3 { x: number; y: number; z: number }
/** Punto en pantalla: `scale` son los píxeles por centímetro a esa distancia y `depth` lo lejos que está. */
export interface ScreenPoint { x: number; y: number; scale: number; depth: number }
export interface TankDims { length: number; width: number; height: number }
/** `top` y `bottom` son las franjas que ocupan el resultado y la ayuda (px). */
export interface Viewport {
  width: number;
  height: number;
  top: number;
  bottom: number;
  /** Aprovecha todo el espacio, sin mostrar más pequeños los acuarios pequeños. */
  fill?: boolean;
}

export interface Camera {
  position: Vec3;
  project: (point: Vec3) => ScreenPoint;
}

export const vec = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;

/** Espacio alrededor del acuario para la lata y las medidas (cm relativos al tamaño). */
const MARGIN = 0.16;

export function createCamera(dims: TankDims, yaw: number, pitch: number, view: Viewport): Camera {
  const target = vec(0, dims.height / 2, 0);
  const radius = (Math.hypot(dims.length, dims.width) / 2) * (1 + MARGIN);
  const distance = 3.4 * Math.hypot(radius, dims.height / 2);
  const direction = vec(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
  const right = vec(Math.cos(yaw), 0, -Math.sin(yaw));
  const up = vec(-Math.sin(yaw) * Math.sin(pitch), Math.cos(pitch), -Math.cos(yaw) * Math.sin(pitch));

  const usableHeight = view.height - view.top - view.bottom;
  // El radio no depende del giro, así el acuario no cambia de tamaño al girarlo.
  const fit = Math.min(
    (view.width * 0.96) / (2 * radius),
    (usableHeight * 0.88) / (dims.height * Math.cos(pitch) + 2 * radius * Math.sin(pitch)),
  );
  // Un acuario pequeño se ve más pequeño, aunque no a escala real para que no desaparezca.
  const relative = view.fill ? 1 : Math.min(1, Math.max(0.66, Math.pow(Math.cbrt(dims.length * dims.width * dims.height) / 58, 0.28)));
  const focal = fit * relative * distance;
  const centerX = view.width / 2;
  const centerY = view.top + usableHeight * 0.5;

  return {
    position: vec(target.x + direction.x * distance, target.y + direction.y * distance, target.z + direction.z * distance),
    project: (point) => {
      const relativePoint = vec(point.x - target.x, point.y - target.y, point.z - target.z);
      const depth = Math.max(distance * 0.1, distance - dot(relativePoint, direction));
      const scale = focal / depth;
      return { x: centerX + dot(relativePoint, right) * scale, y: centerY - dot(relativePoint, up) * scale, scale, depth };
    },
  };
}
