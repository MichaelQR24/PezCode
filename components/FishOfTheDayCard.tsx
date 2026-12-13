'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Camera, Droplets, Ruler, Thermometer } from 'lucide-react';
import PezPhotoPlaceholder from '@/components/PezPhotoPlaceholder';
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
  entries?: readonly FishOfTheDayEntry[];
  previewEntries?: readonly FishOfTheDayEntry[];
  isLocalDevelopment?: boolean;
}

export default function FishOfTheDayCard({
  entries = EMPTY_ENTRIES,
  previewEntries = EMPTY_ENTRIES,
  isLocalDevelopment = process.env.NODE_ENV === 'development',
}: FishOfTheDayCardProps) {
  const hasPublishedEntries = entries.length > 0;
  const isPreview = !hasPublishedEntries && previewEntries.length > 0;
  const isDemo = !hasPublishedEntries && !isPreview && isLocalDevelopment;
  const source = hasPublishedEntries ? entries : isPreview ? previewEntries : isDemo ? LOCAL_DEV_PREVIEW_FISH : EMPTY_ENTRIES;
  const shouldCompute = source.length > 0;
  const [limaDateKey, setLimaDateKey] = useState<string | null>(null);

  useEffect(() => {
    if (!shouldCompute) return;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const syncDateAndSchedule = () => {
      const now = new Date();
      const todayKey = getLimaDateKey(now);
      setLimaDateKey(prev => prev === todayKey ? prev : todayKey);
      timerId = setTimeout(syncDateAndSchedule, getMsUntilNextLimaMidnight(now));
    };
    syncDateAndSchedule();
    return () => { if (timerId !== undefined) clearTimeout(timerId); };
  }, [shouldCompute]);

  const selection = useMemo<FishOfTheDaySelection<FishOfTheDayEntry> | null>(() => {
    if (!limaDateKey || !source.length) return null;
    const index = ((getLimaDayNumber(limaDateKey) % source.length) + source.length) % source.length;
    return { item: source[index], dateKey: limaDateKey, index };
  }, [source, limaDateKey]);

  if (!shouldCompute) return null;

  if (!selection) {
    return (
      <section aria-label="Pez del día" aria-busy="true" className="min-w-0 rounded-2xl bg-[#0b2537] border border-sky-900/20 p-4 sm:p-5 text-white">
        <div className="flex gap-2 items-center"><CalendarDays className="w-6 h-6 text-sky-300" aria-hidden="true" /><h2 className="text-xl font-bold">Pez del día</h2></div>
        <p className="text-xs text-slate-300 mt-3 mb-3">Preparando la especie destacada…</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start" aria-hidden="true">
          <div className="aspect-video rounded-xl bg-white/5" />
          <div className="space-y-3 min-h-[210px]">
            <div className="h-7 w-2/3 rounded bg-white/10" />
            <div className="h-4 w-1/2 rounded bg-white/5" />
            <div className="h-4 w-full rounded bg-white/5" />
            <div className="h-4 w-5/6 rounded bg-white/5" />
            <div className="h-8 w-3/4 rounded bg-white/5" />
            <div className="h-11 w-1/2 rounded-lg bg-white/10" />
          </div>
        </div>
      </section>
    );
  }

  const { item: fish, dateKey } = selection;
  return (
    <section aria-labelledby="fish-of-the-day-heading"
      data-testid={isDemo ? 'fish-of-the-day-dev-demo' : isPreview ? 'fish-of-the-day-preview' : 'fish-of-the-day-card'}
      className="min-w-0 rounded-2xl bg-[#0b2537] border border-sky-900/20 p-4 sm:p-5 text-white">
      <div className="flex items-center gap-2 mb-3">
        <CalendarDays className="w-6 h-6 text-sky-300 shrink-0" aria-hidden="true" />
        <h2 id="fish-of-the-day-heading" className="text-xl sm:text-2xl font-bold tracking-tight">Pez del día</h2>
      </div>
      {isDemo && <p className="text-xs text-amber-200 mb-3">Vista previa de desarrollo local · Rotación America/Lima: {dateKey}</p>}
      {isPreview && <p className="text-xs text-sky-200 mb-3">{fish.illustrationUrl ? 'Ilustración de referencia · aprobación final pendiente.' : 'Vista previa editorial · Fotografías y aprobación final pendientes.'}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div className="min-w-0">
          <div className="relative overflow-hidden rounded-xl bg-slate-800">
            {isPreview && fish.illustrationUrl ? (
              <img src={fish.illustrationUrl} alt={`Ilustración de referencia: ${fish.commonName}`}
                width={960} height={540} loading="lazy" decoding="async" className="block w-full aspect-video object-cover" />
            ) : fish.photoUrl && !isDemo && !isPreview ? (
              <img src={fish.photoUrl} alt={fish.photoAlt || `${fish.commonName} (${fish.scientificName})`}
                width={800} height={500} loading="lazy" className="w-full aspect-[16/10] object-cover" />
            ) : (
              <PezPhotoPlaceholder speciesName={fish.commonName} label="Fotografía pendiente" />
            )}
          </div>
          {fish.photoUrl && fish.photoCredit && !isDemo && !isPreview && (
            <p className="flex items-start gap-1.5 mt-2 text-xs text-slate-300 break-words">
              <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> {fish.photoCredit.author} · {fish.photoCredit.license}
            </p>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight">{fish.commonName}</h3>
          <p className="italic text-sm text-sky-100 mt-1">{fish.scientificName}</p>
          <p className="text-sm text-slate-200 leading-relaxed mt-3">{fish.shortDescription}</p>
          <dl className="flex flex-wrap gap-x-3 gap-y-2 my-4 text-xs leading-relaxed">
            <div className="flex gap-1.5 items-start"><dt><Thermometer className="w-4 h-4 text-sky-300" aria-hidden="true" /><span className="sr-only">Temperatura</span></dt><dd>{fish.temperature}</dd></div>
            <div className="flex gap-1.5 items-start min-w-0"><dt><Droplets className="w-4 h-4 text-sky-300" aria-hidden="true" /><span className="sr-only">Parámetros del agua</span></dt><dd>{fish.waterParameters}</dd></div>
            <div className="flex gap-1.5 items-start"><dt><Ruler className="w-4 h-4 text-sky-300" aria-hidden="true" /><span className="sr-only">Tamaño adulto</span></dt><dd>{fish.adultSize}</dd></div>
          </dl>
          {fish.href && !isDemo ? (
            <Link href={fish.href} className="inline-flex w-full sm:w-auto min-h-11 items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
              Ver ficha completa <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          ) : (
            <p className="text-xs text-slate-300">El enlace a la ficha se habilitará al publicar el catálogo.</p>
          )}
        </div>
      </div>
    </section>
  );
}
