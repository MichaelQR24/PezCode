'use client';

import React, { useState } from 'react';
import { Users, AlertTriangle, CheckCircle2, ShieldAlert, Sparkles, Droplets, Info } from 'lucide-react';

interface SchoolPreset {
  size: number;
  label: string;
  status: 'insufficient' | 'good' | 'optimal' | 'magnificent';
  description: string;
  minLiters: number;
  recommendedLengthCm: number;
}

const SCHOOL_PRESETS: SchoolPreset[] = [
  {
    size: 6,
    label: '6 ejemplares',
    status: 'insufficient',
    description: 'Grupo reducido. En grupos menores a 8-10 individuos, los neones muestran mayor timidez, reducen su actividad exploratoria y pueden perder temporalmente intensidad en su coloración.',
    minLiters: 45,
    recommendedLengthCm: 50,
  },
  {
    size: 10,
    label: '10 ejemplares',
    status: 'good',
    description: 'Cardumen funcional mínimo. Ofrece suficiente cohesión para reducir el estrés individual y permitir dinámicas de nado coordinado.',
    minLiters: 60,
    recommendedLengthCm: 60,
  },
  {
    size: 15,
    label: '15 ejemplares',
    status: 'optimal',
    description: 'Cardumen óptimo y seguro. Mayor dispersión de atenciones, comportamiento natural activo y nado fluido en el estrato medio.',
    minLiters: 80,
    recommendedLengthCm: 70,
  },
  {
    size: 25,
    label: '25 ejemplares',
    status: 'magnificent',
    description: 'Cardumen biotopo amplio. Movimiento coordinado que reproduce las pautas etológicas observadas en cursos amazónicos protegidos.',
    minLiters: 120,
    recommendedLengthCm: 90,
  },
];

export function NeonSchoolSimulator() {
  const [selectedSize, setSelectedSize] = useState<number>(10);
  const [tankLength, setTankLength] = useState<number>(60);

  const currentPreset =
    SCHOOL_PRESETS.find((p) => p.size === selectedSize) || SCHOOL_PRESETS[1];

  const isLengthAdequate = tankLength >= currentPreset.recommendedLengthCm;

  return (
    <section
      id="simulador-cardumen"
      className="my-16 p-6 sm:p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white border border-blue-800/40 shadow-2xl relative overflow-hidden not-prose"
    >
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Cabecera */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 rounded-2xl flex items-center justify-center shadow-inner">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Simulador de Cardumen y Espacio de Nado
            </h2>
            <p className="text-xs sm:text-sm text-cyan-200/80">
              Evalúa el bienestar gregario y la longitud frontal mínima para Paracheirodon innesi
            </p>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-[11px] font-bold text-cyan-300">
          <Sparkles size={12} />
          <span>Biología Etológica</span>
        </div>
      </div>

      {/* Selectores */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10">
        {/* Selector de Tamaño de Cardumen */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
            1. Selecciona el número de Neones Tetras
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SCHOOL_PRESETS.map((preset) => (
              <button
                key={preset.size}
                type="button"
                onClick={() => setSelectedSize(preset.size)}
                className={`py-3 px-2 rounded-2xl text-xs sm:text-sm font-black transition-all flex flex-col items-center justify-center gap-1 border ${
                  selectedSize === preset.size
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-lg shadow-cyan-500/30 scale-102'
                    : 'bg-slate-800/80 text-slate-300 border-white/10 hover:bg-slate-700/80 hover:border-cyan-500/30'
                }`}
              >
                <span className="text-base sm:text-lg">{preset.size}</span>
                <span className="text-[10px] uppercase font-bold tracking-tight opacity-90">peces</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selector de Longitud Frontal del Acuario */}
        <div>
          <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-3">
            2. Longitud frontal del acuario (cm de nado lineal)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[45, 60, 80, 100].map((length) => (
              <button
                key={length}
                type="button"
                onClick={() => setTankLength(length)}
                className={`py-3 px-2 rounded-2xl text-xs sm:text-sm font-black transition-all flex flex-col items-center justify-center gap-1 border ${
                  tankLength === length
                    ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/30 scale-102'
                    : 'bg-slate-800/80 text-slate-300 border-white/10 hover:bg-slate-700/80 hover:border-blue-500/30'
                }`}
              >
                <span className="text-base sm:text-lg">{length} cm</span>
                <span className="text-[10px] uppercase font-bold tracking-tight opacity-80">
                  {length === 45 ? 'Nano' : length === 60 ? 'Mínimo' : length === 80 ? 'Amplio' : 'Óptimo'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Resultados de Diagnóstico */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8 relative z-10">
        {/* Tarjeta Bienestar Social */}
        <div
          className={`p-5 rounded-2xl border transition-colors ${
            currentPreset.status === 'insufficient'
              ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              : 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 font-black text-sm">
            {currentPreset.status === 'insufficient' ? (
              <AlertTriangle size={18} className="text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            )}
            <span>
              {currentPreset.status === 'insufficient'
                ? 'Cardumen Reducido'
                : currentPreset.status === 'good'
                ? 'Cardumen Viable'
                : 'Cardumen Confortable'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{currentPreset.description}</p>
        </div>

        {/* Tarjeta Nado Lineal */}
        <div
          className={`p-5 rounded-2xl border transition-colors ${
            isLengthAdequate
              ? 'bg-blue-950/40 border-blue-500/40 text-blue-200'
              : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 font-black text-sm">
            {isLengthAdequate ? (
              <CheckCircle2 size={18} className="text-blue-400 shrink-0" />
            ) : (
              <ShieldAlert size={18} className="text-amber-400 shrink-0" />
            )}
            <span>
              {isLengthAdequate ? 'Espacio de Nado Apto' : 'Longitud Frontal Ajustada'}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {isLengthAdequate
              ? `Tus ${tankLength} cm de frontal permiten carreras lineales de cardumen sin colisión ni estrés hidrodinámico.`
              : `Para ${selectedSize} neones se aconsejan al menos ${currentPreset.recommendedLengthCm} cm frontales. Con ${tankLength} cm el nado se vuelve circular.`}
          </p>
        </div>

        {/* Tarjeta Litraje y Química */}
        <div className="p-5 rounded-2xl border bg-slate-800/60 border-cyan-500/30 text-slate-200">
          <div className="flex items-center gap-2 mb-2 font-black text-sm text-cyan-300">
            <Droplets size={18} className="shrink-0" />
            <span>Volumen y Química Recomendada</span>
          </div>
          <div className="text-xs space-y-1.5 text-slate-300">
            <p>
              • <strong className="text-white">Volumen mínimo recomendado:</strong> {currentPreset.minLiters} L.
            </p>
            <p>
              • <strong className="text-white">Dureza (GH):</strong> 3–8 dGH (agua blanda a moderada; hasta 10 dGH en líneas comerciales aclimatadas).
            </p>
            <p>
              • <strong className="text-white">pH:</strong> 6.0–7.2 (estable, ligeramente ácido a neutro, con filtración madura).
            </p>
          </div>
        </div>
      </div>

      {/* Nota Biológica */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 flex items-start gap-3 text-xs text-slate-400">
        <Info size={16} className="text-cyan-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-200">Aviso etológico:</strong> El Neón Tetra es un pez de cardumen que depende de la cohesión grupal para sentirse seguro. En acuarios con compañeros excesivamente grandes o activos, una vegetación periférica densa y un grupo de al menos 10-12 congéneres son esenciales para disipar el estrés y fortalecer su sistema inmunitario.
        </p>
      </div>
    </section>
  );
}
