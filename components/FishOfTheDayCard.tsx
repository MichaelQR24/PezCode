'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  Droplets,
  Gauge,
  Ruler,
  Sparkles,
  Thermometer,
} from 'lucide-react';
import {
  LOCAL_DEV_PREVIEW_FISH,
  getLimaDateKey,
  getLimaDayNumber,
  getMsUntilNextLimaMidnight,
  type FishOfTheDayEntry,
  type FishOfTheDaySelection,
} from '@/lib/fishOfTheDay';

const EMPTY_ENTRIES: readonly FishOfTheDayEntry[] = [];

interface FishOfTheDayCardProps {
  /** Catálogo publicado y aprobado de especies (vacío hasta activar la etapa Peces). */
  entries?: readonly FishOfTheDayEntry[];
  /** Solo en desarrollo local se muestra la demostración estructural diferenciada. */
  isLocalDevelopment?: boolean;
}

export default function FishOfTheDayCard({
  entries = EMPTY_ENTRIES,
  isLocalDevelopment = process.env.NODE_ENV === 'development',
}: FishOfTheDayCardProps) {
  const hasPublishedEntries = entries.length > 0;
  const shouldRenderDemo = !hasPublishedEntries && isLocalDevelopment;
  const shouldCompute = hasPublishedEntries || shouldRenderDemo;

  // Estado mínimo: solo la fecha America/Lima resuelta en cliente tras el montaje
  // para evitar hydration mismatch y actualizaciones redundantes.
  const [limaDateKey, setLimaDateKey] = useState<string | null>(null);

  useEffect(() => {
    if (!shouldCompute) return;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const syncDateAndSchedule = () => {
      const now = new Date();
      const todayKey = getLimaDateKey(now);
      setLimaDateKey((prev) => (prev === todayKey ? prev : todayKey));
      timerId = setTimeout(syncDateAndSchedule, getMsUntilNextLimaMidnight(now));
    };

    syncDateAndSchedule();

    return () => {
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, [shouldCompute]);

  const selection = useMemo<FishOfTheDaySelection<FishOfTheDayEntry> | null>(() => {
    if (!shouldCompute || !limaDateKey) return null;
    const source = hasPublishedEntries ? entries : LOCAL_DEV_PREVIEW_FISH;
    if (source.length === 0) return null;
    const dayNumber = getLimaDayNumber(limaDateKey);
    const index = ((dayNumber % source.length) + source.length) % source.length;
    return {
      item: source[index],
      dateKey: limaDateKey,
      index,
    };
  }, [entries, hasPublishedEntries, limaDateKey, shouldCompute]);

  // En producción/exportación sin especies publicadas, no renderizar recuadros vacíos ni ficticios.
  if (!hasPublishedEntries && !shouldRenderDemo) {
    return null;
  }

  // Esqueleto estable hasta resolver fecha cliente (solo cuando hay contenido real o demo local).
  if (!selection) {
    return (
      <section
        aria-label="Pez del día"
        className="mb-20 rounded-[2.25rem] border border-slate-200/80 bg-white/80 p-8 md:p-12 shadow-lg min-h-[340px]"
      >
        <div className="h-5 w-44 rounded-full bg-slate-200/70 mb-5" />
        <div className="h-9 w-72 rounded-xl bg-slate-200/70 mb-4" />
        <div className="h-4 w-full max-w-xl rounded-lg bg-slate-100 mb-2" />
        <div className="h-4 w-2/3 max-w-lg rounded-lg bg-slate-100" />
      </section>
    );
  }

  const { item: fish, dateKey } = selection;
  const isDemo = !hasPublishedEntries;

  return (
    <section
      aria-labelledby="fish-of-the-day-heading"
      data-testid={isDemo ? 'fish-of-the-day-dev-demo' : 'fish-of-the-day-card'}
      className={`relative overflow-hidden rounded-[2.25rem] mb-20 shadow-xl border transition-all ${
        isDemo
          ? 'bg-linear-to-br from-slate-50 via-white to-cyan-50/40 border-dashed border-cyan-300/90'
          : 'glass bg-white/85 border-white/70'
      }`}
    >
      {/* Franja explícita de demostración exclusivamente visible en desarrollo local */}
      {isDemo && (
        <div className="bg-amber-50 border-b border-amber-200/80 px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-amber-900">
          <span>
            Vista previa de desarrollo local — Estructura preparada para el futuro Pez del día (oculta en producción hasta publicar Peces)
          </span>
          <span className="font-mono text-[11px] text-amber-800">
            Rotación America/Lima: {dateKey}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-stretch">
        {/* Columna izquierda: información ictiológica y parámetros */}
        <div className="p-7 sm:p-10 md:p-12 flex flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/70 text-cyan-700 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Pez del día
            </span>
            {fish.difficulty && (
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
                  fish.difficulty === 'Fácil'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : fish.difficulty === 'Intermedio'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                <Gauge className="w-3 h-3 inline mr-1 -mt-0.5" aria-hidden="true" />
                {fish.difficulty}
              </span>
            )}
          </div>

          <h2
            id="fish-of-the-day-heading"
            className="text-3xl sm:text-4xl md:text-[42px] font-black text-slate-900 tracking-tight leading-tight"
          >
            {fish.commonName}
          </h2>
          <p className="text-lg sm:text-xl font-bold italic text-cyan-700/85 mt-1 mb-4">
            {fish.scientificName}
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mb-6">
            {fish.shortDescription}
          </p>

          {/* Ficha rápida de parámetros */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3">
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                <Thermometer className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                Temperatura
              </dt>
              <dd className="text-sm font-extrabold text-slate-900">{fish.temperature}</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3">
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                <Droplets className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                Parámetros
              </dt>
              <dd className="text-sm font-extrabold text-slate-900">{fish.waterParameters}</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3">
              <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                <Ruler className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                Tamaño adulto
              </dt>
              <dd className="text-sm font-extrabold text-slate-900">{fish.adultSize}</dd>
            </div>
          </dl>

          {/* Enlace a futura ficha de Peces solo cuando la ruta esté activa */}
          {fish.href && !isDemo ? (
            <div>
              <Link
                href={fish.href}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition-all"
              >
                <span>Ver ficha en Peces</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <p className="text-xs font-medium text-slate-500">
              El enlace a la ficha técnica se habilitará cuando se publique la sección Peces.
            </p>
          )}
        </div>

        {/* Columna derecha: fotografía real verificada (o ilustración SVG en modo demo local) */}
        <div className="relative bg-linear-to-br from-[#0f172a] via-[#172554] to-[#0e7490] min-h-[260px] lg:min-h-full flex flex-col items-center justify-center p-8 text-center">
          {fish.photoUrl && !isDemo ? (
            <img
              src={fish.photoUrl}
              alt={fish.photoAlt || `${fish.commonName} (${fish.scientificName})`}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center max-w-xs">
              <svg
                viewBox="0 0 220 120"
                className="w-48 h-28 text-cyan-200/85 mb-3"
                role="img"
                aria-label="Espacio reservado para fotografía real verificada de la especie"
              >
                <defs>
                  <linearGradient id="fish-silhouette-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                <path
                  d="M42,60 C72,26 128,24 166,54 L196,34 L188,60 L196,86 L166,66 C128,96 72,94 42,60 Z"
                  fill="url(#fish-silhouette-grad)"
                  stroke="#a5f3fc"
                  strokeWidth="2"
                />
                <circle cx="72" cy="54" r="4" fill="#0f172a" />
                <circle cx="73.5" cy="52.5" r="1.4" fill="#ffffff" />
                <path d="M104,36 C116,18 134,18 142,36" fill="none" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
                <path d="M108,84 C118,96 132,96 140,84" fill="none" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-200">
                Fotografía real verificada
              </span>
              <span className="text-[11px] text-blue-100/70 mt-1">
                Se conectará en la etapa Peces desde Supabase Storage / WebP locales
              </span>
            </div>
          )}

          {fish.photoCredit && (
            <div className="relative z-10 mt-auto pt-6 w-full flex items-center justify-center lg:justify-end">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] text-slate-200">
                <Camera className="w-3 h-3 text-cyan-300 shrink-0" aria-hidden="true" />
                <span>
                  {fish.photoCredit.author} · {fish.photoCredit.license}
                </span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
