'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, HeartHandshake, Baby, Scale, Info, Sparkles } from 'lucide-react';

export function GuppyRatioCalculator() {
  const [males, setMales] = useState<number>(1);
  const [females, setFemales] = useState<number>(3);

  const total = males + females;
  const ratio = females > 0 ? (females / (males || 1)).toFixed(1) : '0';

  // Evaluación de Convivencia y Estrés
  let ratioStatus: 'all-males' | 'all-females' | 'critical' | 'acceptable' | 'optimal';
  let ratioMessage: string;

  if (males > 0 && females === 0) {
    ratioStatus = 'all-males';
    ratioMessage = 'Acuario exclusivo de machos: Excelente opción si no deseas reproducción. Disfrutarás de aletas vistosas y nado activo sin estrés de acoso reproductivo ni sobrepoblación.';
  } else if (males === 0 && females > 0) {
    ratioStatus = 'all-females';
    ratioMessage = 'Acuario exclusivo de hembras: Entorno tranquilo y seguro. Advertencia: si provienen de tienda con machos, almacenan esperma y pueden parir varias camadas sucesivas sin macho presente.';
  } else if (males >= females) {
    ratioStatus = 'critical';
    ratioMessage = `Desbalance de cortejo: ${males} macho(s) concentrarán su actividad en solo ${females} hembra(s). La insistencia persistente incrementa el estrés etológico y desgasta energéticamente a las hembras. Se recomienda aumentar el número de hembras o mantener un grupo de un solo sexo.`;
  } else if (females / males < 2) {
    ratioStatus = 'acceptable';
    ratioMessage = 'Ratio justo pero ajustado: Se recomienda al menos 2 a 3 hembras por cada macho para diluir las atenciones reproductivas y evitar persecución focalizada.';
  } else {
    ratioStatus = 'optimal';
    ratioMessage = `Ratio óptimo (${ratio} hembras por macho): Estructura de harén equilibrada. El macho reparte sus cortejos y las hembras disponen de periodos de descanso entre plantas.`;
  }

  // Estimación de Descendencia a 90 Días
  // Promedio de proyección teórica: 25 alevines potenciales por hembra cada 30 días
  const monthlyFryPerFemale = 25;
  const projectedFry90Days = females * monthlyFryPerFemale * 2.5;
  const minLitersCurrent = Math.max(40, total * 4);
  const minLitersColony = Math.max(60, Math.round(total * 4 + projectedFry90Days * 1.5));

  return (
    <section
      id="calculadora-ratio-guppy"
      className="my-16 p-6 sm:p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border border-indigo-800/40 shadow-2xl relative overflow-hidden not-prose"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-pink-500/20 text-pink-300 border border-pink-400/30 rounded-2xl flex items-center justify-center shadow-inner">
            <HeartHandshake size={24} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Calculadora de Ratio Sexual y Población de Guppys
            </h2>
            <p className="text-xs sm:text-sm text-indigo-200/80">
              Previene el acoso continuado a hembras y orienta la planificación demográfica en Poecilia reticulata
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-[11px] font-bold text-pink-300">
          <Sparkles size={12} />
          <span>Control Demográfico</span>
        </div>
      </div>

      {/* Selectores de Población */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 relative z-10">
        {/* Contador Machos */}
        <div className="p-5 rounded-2xl bg-slate-800/80 border border-white/10">
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-black uppercase tracking-wider text-cyan-300">
              Machos reproductores
            </label>
            <span className="text-xs text-slate-400">Aletas caudales vistosas</span>
          </div>
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4, 5].map((num) => (
              <button
                key={`m-${num}`}
                type="button"
                onClick={() => setMales(num)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all border ${
                  males === num
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-md scale-105'
                    : 'bg-slate-700/60 text-slate-300 border-white/5 hover:bg-slate-600'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        {/* Contador Hembras */}
        <div className="p-5 rounded-2xl bg-slate-800/80 border border-white/10">
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-black uppercase tracking-wider text-pink-300">
              Hembras gestantes
            </label>
            <span className="text-xs text-slate-400">Cuerpo robusto y mancha de gravidez</span>
          </div>
          <div className="flex items-center gap-2">
            {[0, 1, 2, 3, 4, 6].map((num) => (
              <button
                key={`f-${num}`}
                type="button"
                onClick={() => setFemales(num)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all border ${
                  females === num
                    ? 'bg-pink-500 text-white border-pink-300 shadow-md scale-105'
                    : 'bg-slate-700/60 text-slate-300 border-white/5 hover:bg-slate-600'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Diagnóstico en Tiempo Real */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8 relative z-10">
        {/* Evaluación de Ratio */}
        <div
          className={`p-5 rounded-2xl border transition-colors ${
            ratioStatus === 'critical'
              ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              : ratioStatus === 'acceptable'
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 font-black text-sm">
            {ratioStatus === 'critical' ? (
              <AlertTriangle size={18} className="text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            )}
            <span>
              {ratioStatus === 'critical'
                ? 'Desbalance Reproductivo Elevado'
                : ratioStatus === 'all-males'
                ? 'Comunidad Masculina Estable'
                : ratioStatus === 'all-females'
                ? 'Comunidad Femenina Pacífica'
                : 'Proporción Saludable'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{ratioMessage}</p>
        </div>

        {/* Proyección de Crías */}
        <div className="p-5 rounded-2xl border bg-slate-800/60 border-indigo-500/30 text-slate-200">
          <div className="flex items-center gap-2 mb-2 font-black text-sm text-indigo-300">
            <Baby size={18} className="shrink-0" />
            <span>Proyección Teórica a 90 Días</span>
          </div>
          {females > 0 && males > 0 ? (
            <div className="text-xs space-y-1.5 text-slate-300">
              <p>
                • <strong className="text-white">Alevines potenciales estimados:</strong> ~{Math.round(projectedFry90Days)} crías.
              </p>
              <p>
                • <strong className="text-white">Frecuencia de parto:</strong> Cada 28–30 días por hembra.
              </p>
              <p className="text-[11px] text-slate-400 italic">
                * Estimación pedagógica en condiciones teóricas óptimas. En acuarios comunitarios la supervivencia efectiva se modera por depredación natural y capacidad de carga.
              </p>
              <p className="text-amber-300/90 text-[11px] font-medium pt-1">
                ⚠️ Planifica con antelación la cesión a tiendas o acuarios secundarios antes de saturar la biofiltración.
              </p>
            </div>
          ) : (
            <p className="text-xs leading-relaxed text-slate-300">
              Al mantener ejemplares de un único sexo no se producirán camadas reproductivas continuas en tu acuario.
            </p>
          )}
        </div>

        {/* Requisitos de Litraje y Mineralización */}
        <div className="p-5 rounded-2xl border bg-slate-800/60 border-cyan-500/30 text-slate-200">
          <div className="flex items-center gap-2 mb-2 font-black text-sm text-cyan-300">
            <Scale size={18} className="shrink-0" />
            <span>Litraje y Calidad Mineral</span>
          </div>
          <div className="text-xs space-y-1.5 text-slate-300">
            <p>
              • <strong className="text-white">Litraje inicial recomendado:</strong> {minLitersCurrent} L (ejemplares actuales).
            </p>
            {females > 0 && males > 0 && (
              <p>
                • <strong className="text-white">Litraje con descendencia:</strong> Al menos {minLitersColony} L.
              </p>
            )}
            <p>
              • <strong className="text-white">Dureza recomendada:</strong> GH 10–25 dGH (agua moderadamente dura a dura para su correcto equilibrio osmótico).
            </p>
          </div>
        </div>
      </div>

      {/* Nota Biológica */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex items-start gap-3 text-xs text-slate-400">
        <Info size={16} className="text-pink-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-200">Fisiología vivípara:</strong> Las hembras de Guppy poseen pliegues ováricos especializados donde almacenan paquetes de esperma (espermatóforos) viables por meses. Aunque retires los machos, una hembra que haya convivido con ellos continuará pariendo hasta 4 o 6 meses después.
        </p>
      </div>
    </section>
  );
}
