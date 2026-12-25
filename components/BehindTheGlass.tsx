'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import type { BehindTheGlassStory } from '@/app/peces/stories/types';

interface BehindTheGlassProps {
  story: BehindTheGlassStory;
}

export function BehindTheGlass({ story }: BehindTheGlassProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const paragraphs = story.story
    .split('\n\n')
    .map(p => p.trim())
    .filter(Boolean);

  const initialParagraphs = paragraphs.slice(0, 2);
  const remainingParagraphs = paragraphs.slice(2);

  return (
    <section
      id="detras-del-cristal"
      aria-label={`Detrás del Cristal: ${story.title}`}
      className="my-12 sm:my-16 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white shadow-2xl border border-slate-800/80 overflow-hidden not-prose"
    >
      {/* Cabecera Editorial */}
      <div className="relative p-6 sm:p-10 md:p-12 border-b border-slate-800/60 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} className="shrink-0" />
            <span>Detrás del Cristal · Colección Editorial</span>
          </div>
          <span className="text-xs font-medium text-slate-400">
            {story.fishTitle} ({story.scientificName})
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-3">
          {story.title}
        </h2>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
            <Sparkles size={13} className="text-amber-400" />
            {story.character}
          </span>
          <span>·</span>
          <span className="text-amber-300 font-semibold">Relato de ficción educativa</span>
        </div>
      </div>

      {/* Cuerpo del Relato */}
      <div className="p-6 sm:p-10 md:p-12">
        <article className="prose prose-invert max-w-none text-slate-200 text-base sm:text-lg leading-relaxed font-serif space-y-4">
          {initialParagraphs.map((paragraph, idx) => (
            <p key={`p-init-${idx}`} className={idx === 0 ? 'first-letter:text-4xl sm:first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:text-blue-400 first-letter:font-sans' : ''}>
              {paragraph}
            </p>
          ))}

          {remainingParagraphs.length > 0 && (
            <div
              id="story-extended-text"
              className={isExpanded ? 'space-y-4' : 'hidden'}
              aria-hidden={!isExpanded}
            >
              {remainingParagraphs.map((paragraph, idx) => (
                <p key={`p-rem-${idx}`}>
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </article>

        {remainingParagraphs.length > 0 && (
          <div className="mt-6 flex flex-col items-center">
            {!isExpanded && (
              <div className="h-12 w-full bg-gradient-to-t from-slate-950 to-transparent -mt-12 pointer-events-none mb-3"></div>
            )}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
              aria-controls="story-extended-text"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-blue-500/20 active:scale-95 cursor-pointer"
            >
              <span>{isExpanded ? 'Contraer historia' : 'Leer historia completa'}</span>
              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}

        {/* Disclaimer editorial y de transparencia */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-start gap-3 text-xs text-slate-400 bg-slate-900/40 p-4 rounded-xl border border-slate-800/40">
          <AlertCircle size={16} className="text-blue-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-sans">
            <strong>Transparencia editorial:</strong> {story.disclaimer}
          </p>
        </div>

        {/* Lo que queda detrás de la historia */}
        <div className="mt-10 rounded-2xl bg-slate-900/90 border border-slate-700/60 p-6 sm:p-8 font-sans">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">
                Lo que queda detrás de la historia
              </h3>
              <p className="text-xs text-slate-400">
                Síntesis biológica y lecciones técnicas aplicadas
              </p>
            </div>
          </div>

          {/* Contexto Biológico */}
          <div className="mb-6 bg-slate-950/60 p-4 sm:p-5 rounded-xl border border-slate-800/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
              Situación biológica real
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {story.behindTheStory.biologicalContext}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {/* Señales Observables */}
            <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-slate-800/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 flex items-center gap-1.5">
                <HelpCircle size={14} />
                Señales observables
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {story.behindTheStory.observableSignals.map((signal, sIdx) => (
                  <li key={`sig-${sIdx}`} className="flex items-start gap-2">
                    <span className="text-blue-400 font-bold shrink-0">·</span>
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Factores de Control */}
            <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-slate-800/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                Factores del acuario a verificar
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {story.behindTheStory.checklistFactors.map((factor, fIdx) => (
                  <li key={`fac-${fIdx}`} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold shrink-0">✔</span>
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Acciones Razonables */}
            <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-slate-800/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3 flex items-center gap-1.5">
                <Sparkles size={14} />
                Pautas de actuación razonables
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {story.behindTheStory.reasonableActions.map((action, aIdx) => (
                  <li key={`act-${aIdx}`} className="flex items-start gap-2">
                    <span className="text-teal-400 font-bold shrink-0">→</span>
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Errores a Evitar */}
            <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-slate-800/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3 flex items-center gap-1.5">
                <XCircle size={14} />
                Errores que empeoran el cuadro
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {story.behindTheStory.errorsToAvoid.map((err, eIdx) => (
                  <li key={`err-${eIdx}`} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold shrink-0">✕</span>
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nota Veterinaria */}
          {story.behindTheStory.veterinaryNote && (
            <div className="bg-purple-950/40 border border-purple-800/50 p-4 rounded-xl flex items-start gap-3">
              <Stethoscope size={18} className="text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-1">
                  Cuándo derivar a atención especializada
                </h5>
                <p className="text-xs text-purple-200/90 leading-relaxed">
                  {story.behindTheStory.veterinaryNote}
                </p>
              </div>
            </div>
          )}

          {/* Fuentes y Referencias */}
          {story.sources && story.sources.length > 0 && (
            <div className="mt-6 pt-5 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <span className="font-semibold text-slate-400">Fuentes consultadas:</span>
              <div className="flex flex-wrap items-center gap-3">
                {story.sources.map((src, idx) => (
                  <span key={`src-${idx}`} className="inline-flex items-center gap-1">
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 hover:underline inline-flex items-center gap-1 font-medium"
                      >
                        {src.name}
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <span className="text-slate-300">{src.name}</span>
                    )}
                    {idx < story.sources.length - 1 && <span className="text-slate-600 ml-2">·</span>}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

