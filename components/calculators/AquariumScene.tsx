'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { drawScene } from '@/lib/aquarium3d/drawScene';
import type { SceneEffect, SceneModel } from '@/lib/aquarium3d/sceneModel';

const START_YAW = 0.5;
const START_PITCH = 0.27;
/** Franja superior reservada al resultado, que se escribe encima de la escena (px). */
const RESULT_SPACE = 84;
/** Franja superior cuando solo están los botones (px). */
const BUTTON_SPACE = 48;
/** Franja inferior con la ayuda para girarlo (px). */
const HELP_SPACE = 26;
const SMOOTHED = ['length', 'width', 'height', 'water', 'substrate'] as const;

interface AquariumSceneProps {
  model: SceneModel;
  effect: SceneEffect;
  /** Descripción para lectores de pantalla. */
  label: string;
}

/** Acuario en 3D sobre canvas: sigue los datos con suavidad y se gira arrastrando. */
export default function AquariumScene({ model, effect, label }: AquariumSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ model, effect });
  const view = useRef({ yaw: START_YAW, pitch: START_PITCH, touched: false });
  const requestDraw = useRef<() => void>(() => {});
  const drag = useRef<{ x: number; y: number } | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    latest.current = { model, effect };
    requestDraw.current();
  }, [model, effect]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shown = { ...latest.current.model };
    let shownYaw = view.current.yaw;
    let shownPitch = view.current.pitch;
    let time = 0;
    let previous = 0;
    let frame = 0;
    let visible = true;

    const render = (now: number) => {
      frame = 0;
      const delta = previous ? Math.min(0.05, (now - previous) / 1000) : 0;
      previous = now;
      time += delta;
      const target = latest.current;
      // Sin animación, los cambios se aplican de golpe.
      const follow = still ? 1 : 1 - Math.exp(-delta * 7);
      for (const key of SMOOTHED) shown[key] += (target.model[key] - shown[key]) * follow;
      const sway = still || view.current.touched ? 0 : Math.sin(time * 0.4) * 0.22;
      shownYaw += (view.current.yaw + sway - shownYaw) * follow;
      shownPitch += (view.current.pitch - shownPitch) * follow;

      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      if (width > 0 && height > 0) {
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        drawScene(ctx, {
          model: { ...shown, dimLabels: target.model.dimLabels },
          effect: target.effect,
          yaw: shownYaw,
          pitch: shownPitch,
          time: still ? 1.6 : time + 1.6,
          view: target.effect.kind === 'pair'
            ? { width, height, top: BUTTON_SPACE, bottom: HELP_SPACE, fill: true }
            : { width, height, top: RESULT_SPACE, bottom: HELP_SPACE },
        });
      }
      if (!still && visible) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    requestDraw.current = schedule;
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      previous = 0;
      if (visible) schedule();
    });
    const resize = new ResizeObserver(schedule);
    intersection.observe(canvas);
    resize.observe(canvas);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      requestDraw.current = () => {};
    };
  }, [paused]);

  const rotate = (yaw: number, pitch: number) => {
    view.current = {
      yaw: view.current.yaw + yaw,
      pitch: Math.min(0.75, Math.max(0.08, view.current.pitch + pitch)),
      touched: true,
    };
    requestDraw.current();
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drag.current) return;
    rotate((drag.current.x - event.clientX) * 0.009, (event.clientY - drag.current.y) * 0.006);
    drag.current = { x: event.clientX, y: event.clientY };
  };
  const endDrag = () => { drag.current = null; };

  const buttonClass = 'w-11 h-11 rounded-full bg-[#020c1b]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#0b2a52] cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-300';

  return (
    <div className="absolute inset-0">
      <canvas
        ref={canvasRef}
        data-testid="aquarium-3d"
        role="img"
        aria-label={label}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="block w-full h-full cursor-grab active:cursor-grabbing touch-pan-y"
      />
      <div className="absolute right-3 top-3 flex gap-1.5">
        <button type="button" onClick={() => rotate(0.5, 0)} aria-label="Girar el acuario a la izquierda" className={buttonClass}>
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => rotate(-0.5, 0)} aria-label="Girar el acuario a la derecha" className={buttonClass}>
          <RotateCw className="w-4 h-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Reanudar la animación' : 'Pausar la animación'} className={buttonClass}>
          {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
