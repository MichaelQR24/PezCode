'use client';

import React, { useState } from 'react';
import { Layers, AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, Users, Droplets, Info } from 'lucide-react';

interface SubstrateOption {
  id: string;
  name: string;
  granulometry: string;
  safety: 'optimal' | 'moderate' | 'dangerous';
  barbelRisk: string;
  foragingCapability: string;
}

const SUBSTRATE_OPTIONS: SubstrateOption[] = [
  {
    id: 'silica-sand',
    name: 'Arena Fina de Sílice',
    granulometry: '0.2 – 0.8 mm (grano redondo inerte)',
    safety: 'optimal',
    barbelRisk: 'Riesgo mínimo de abrasión. Permite a las Corydoras enterrar el hocico y tamizar el sedimento sin desgaste dérmico.',
    foragingCapability: 'Óptima. Tamizan la arena a través de las branquias reteniendo micropartículas y expulsando los granos limpios.',
  },
  {
    id: 'round-gravel',
    name: 'Grava Rodada Fina',
    granulometry: '1.0 – 2.5 mm (canto pulido sin aristas)',
    safety: 'moderate',
    barbelRisk: 'Bajo a moderado. Aunque las superficies redondeadas evitan cortes directos, dificulta el tamizado profundo.',
    foragingCapability: 'Limitada. Buscan alimento en los intersticios superficiales pero no pueden tamizar el sustrato.',
  },
  {
    id: 'aquasoil',
    name: 'Sustrato Arcilloso Nutritivo',
    granulometry: '1.5 – 3.0 mm (gránulos horneados blandos)',
    safety: 'moderate',
    barbelRisk: 'Bajo mecánicamente por su consistencia blanda, pero requiere sifonado cuidadoso para evitar zonas anóxicas con carga orgánica.',
    foragingCapability: 'Moderada. Se aconseja destinar una "playa" frontal de arena de sílice sin plantas para su forrajeo.',
  },
  {
    id: 'volcanic-gravel',
    name: 'Grava Volcánica o Cuarzo Partido',
    granulometry: '2.0 – 5.0 mm (bordes irregulares y cortantes)',
    safety: 'dangerous',
    barbelRisk: 'Riesgo elevado de abrasión mecánica. Las aristas afiladas lesionan los barbillones, facilitando infecciones bacterianas secundarias en fondos con materia orgánica.',
    foragingCapability: 'Inviable. Los peces rehúyen el fondo o sufren erosión continuada de sus apéndices sensoriales.',
  },
];

export function CorydorasSubstrateGuide() {
  const [selectedSubstrate, setSelectedSubstrate] = useState<string>('silica-sand');
  const [groupSize, setGroupSize] = useState<number>(6);

  const substrate =
    SUBSTRATE_OPTIONS.find((s) => s.id === selectedSubstrate) || SUBSTRATE_OPTIONS[0];

  const isGroupOptimal = groupSize >= 6;

  return (
    <section
      id="guia-sustrato-corydoras"
      className="my-16 p-6 sm:p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 text-white border border-amber-800/40 shadow-2xl relative overflow-hidden not-prose"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded-2xl flex items-center justify-center shadow-inner">
            <Layers size={24} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Evaluador de Sustrato y Seguridad de Barbillones
            </h2>
            <p className="text-xs sm:text-sm text-amber-200/80">
              Protege el órgano sensorial táctil de las Corydoras y valida el tamaño de grupo
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-amber-950/80 border border-amber-700/50 text-[11px] font-bold text-amber-300">
          <Sparkles size={12} />
          <span>Morfología Bentónica</span>
        </div>
      </div>

      {/* Selector de Sustrato */}
      <div className="mb-8 relative z-10">
        <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
          1. Elige el tipo de sustrato instalado en tu fondo
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SUBSTRATE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedSubstrate(opt.id)}
              className={`p-4 rounded-2xl text-left transition-all border flex flex-col justify-between gap-2 ${
                selectedSubstrate === opt.id
                  ? opt.safety === 'dangerous'
                    ? 'bg-rose-950/80 border-rose-400 text-rose-100 shadow-lg shadow-rose-950/50 scale-102'
                    : opt.safety === 'moderate'
                    ? 'bg-amber-950/80 border-amber-400 text-amber-100 shadow-lg shadow-amber-950/50 scale-102'
                    : 'bg-emerald-950/80 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-950/50 scale-102'
                  : 'bg-slate-800/80 text-slate-300 border-white/10 hover:bg-slate-700/80'
              }`}
            >
              <div>
                <span className="text-sm font-black block">{opt.name}</span>
                <span className="text-[11px] opacity-80 block mt-0.5">{opt.granulometry}</span>
              </div>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md inline-block self-start ${
                  opt.safety === 'dangerous'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : opt.safety === 'moderate'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {opt.safety === 'dangerous'
                  ? 'Riesgo Elevado'
                  : opt.safety === 'moderate'
                  ? 'Precaución'
                  : 'Recomendado / Seguro'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Selector de Tamaño de Grupo */}
      <div className="mb-8 relative z-10">
        <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
          2. Número de Corydoras de la misma especie
        </label>
        <div className="flex flex-wrap gap-2">
          {[2, 4, 6, 8, 12].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setGroupSize(num)}
              className={`py-2.5 px-5 rounded-xl text-sm font-black transition-all border ${
                groupSize === num
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md scale-105'
                  : 'bg-slate-800/80 text-slate-300 border-white/10 hover:bg-slate-700'
              }`}
            >
              {num} ejemplares
            </button>
          ))}
        </div>
      </div>

      {/* Diagnóstico en Tiempo Real */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8 relative z-10">
        {/* Seguridad de Barbillones */}
        <div
          className={`p-5 rounded-2xl border transition-colors ${
            substrate.safety === 'dangerous'
              ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              : substrate.safety === 'moderate'
              ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 font-black text-sm">
            {substrate.safety === 'dangerous' ? (
              <AlertTriangle size={18} className="text-rose-400 shrink-0" />
            ) : substrate.safety === 'moderate' ? (
              <ShieldAlert size={18} className="text-amber-400 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            )}
            <span>Seguridad de Barbillones</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300 mb-2">{substrate.barbelRisk}</p>
          <p className="text-[11px] text-slate-400 italic">{substrate.foragingCapability}</p>
        </div>

        {/* Bienestar Social del Cardumen */}
        <div
          className={`p-5 rounded-2xl border transition-colors ${
            isGroupOptimal
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 font-black text-sm">
            <Users size={18} className={isGroupOptimal ? 'text-emerald-400' : 'text-rose-400'} />
            <span>
              {isGroupOptimal ? 'Estructura Social Conforme' : 'Grupo Biológicamente Insuficiente'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {isGroupOptimal
              ? `Un grupo de ${groupSize} Corydoras de la misma especie ofrece seguridad colectiva. Nadarán en cardumen activo y explorarán el sustrato sin timidez.`
              : `Mantener solo ${groupSize} ejemplares provoca estrés crónico por aislamiento. Las Corydoras no se sienten seguras y permanecen inmóviles o escondidas.`}
          </p>
        </div>

        {/* Respiración y Sensibilidad a la Sal */}
        <div className="p-5 rounded-2xl border bg-slate-800/60 border-amber-500/30 text-slate-200">
          <div className="flex items-center gap-2 mb-2 font-black text-sm text-amber-300">
            <Droplets size={18} className="shrink-0" />
            <span>Fisiología y Cuidados Críticos</span>
          </div>
          <div className="text-xs space-y-1.5 text-slate-300">
            <p>
              • <strong className="text-white">Osmorregulación y Sal:</strong> Evitar la adición rutinaria de sal en el agua de mantenimiento, ya que compromete su equilibrio osmótico. Tratamientos terapéuticos solo breves y controlados.
            </p>
            <p>
              • <strong className="text-white">Respiración Aérea:</strong> Suben a la superficie en ráfagas rápidas para tragar aire por vía intestinal. Deja siempre espacio libre bajo la tapa.
            </p>
            <p>
              • <strong className="text-white">Oxígeno Disuelto:</strong> Exigen agua bien oxigenada con buena agitación superficial para mantener activo el fondo.
            </p>
          </div>
        </div>
      </div>

      {/* Nota Biológica */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex items-start gap-3 text-xs text-slate-400">
        <Info size={16} className="text-amber-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-200">Mito del «pez basurero»:</strong> Las Corydoras NO comen excrementos de otros peces ni restos en descomposición. Son bentívoras insectívoras/omnívoras que requieren pastillas de fondo ricas en proteína animal administradas específicamente para ellas tras apagarse la luz del acuario.
        </p>
      </div>
    </section>
  );
}
