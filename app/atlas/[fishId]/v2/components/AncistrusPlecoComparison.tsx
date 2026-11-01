'use client';

import React, { useState } from 'react';
import { Scale, CheckCircle2, XCircle, Info } from 'lucide-react';

interface ComparisonFeature {
  title: string;
  ancistrus: string;
  pleco: string;
  impactNote: string;
}

const COMPARISON_FEATURES: ComparisonFeature[] = [
  {
    title: 'Tamaño Adulto Máximo',
    ancistrus: '10 – 15 cm (estable y manejable)',
    pleco: '40 – 55 cm (gigante fluvial)',
    impactNote: 'El Ancistrus se mantiene en una talla perfecta para acuarios domésticos medios.',
  },
  {
    title: 'Acuario Mínimo Requerido',
    ancistrus: 'Mínimo 80 a 100 Litros',
    pleco: 'Mínimo 450 a 600 Litros de adulto',
    impactNote: 'Un Pleco común en 80L sufre enanismo forzado y atrofia orgánica severa.',
  },
  {
    title: 'Tentáculos en el Morro',
    ancistrus: 'Presentes y ramificados en machos maduros',
    pleco: 'Totalmente ausentes; cabeza lisa y plana',
    impactNote: 'Los tentáculos rostrales son exclusivos de Ancistrus (odontodos carnosos).',
  },
  {
    title: 'Radios de la Aleta Dorsal',
    ancistrus: '7 a 8 radios ramificados (1 espina + 7-8 radios)',
    pleco: '11 a 14 radios en Pterygoplichthys (pleco vela)',
    impactNote: 'Diferencia alevines de 4 cm en tienda frente al género Pterygoplichthys (pleco vela).',
  },
  {
    title: 'Carga Orgánica y Desechos',
    ancistrus: 'Moderada, asumible por filtros estándar',
    pleco: 'Masiva (cordones fecales continuos)',
    impactNote: 'Los plecos gigantes colapsan rápidamente los filtros de acuarios medianos.',
  },
  {
    title: 'Función Real de la Madera',
    ancistrus: 'Refugio diurno y pastoreo de biofilm/perifiton',
    pleco: 'Refugio y aporte mecánico de fibra',
    impactNote: 'Ninguno digiere la madera como alimento calórico principal (no son xilófagos estrictos).',
  },
];

export function AncistrusPlecoComparison() {
  const [activeTab, setActiveTab] = useState<'comparador' | 'ancistrus' | 'pleco'>('comparador');

  return (
    <section
      id="comparativa-ancistrus-pleco"
      className="my-8 sm:my-12 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-linear-to-br from-emerald-50/80 via-teal-50/50 to-white border border-emerald-200 shadow-md not-prose scroll-mt-24 sm:scroll-mt-28"
      aria-label="Comparativa Visual: Ancistrus frente a Pleco Común"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-emerald-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider">
            <Scale size={13} /> Módulo de Identificación Comparativa
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Tabla Comparativa: Ancistrus sp. frente al Pleco Común
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Evita el error más perjudicial de compra en tiendas aprendiendo a diferenciar estas dos especies desde jóvenes.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:flex sm:flex-row gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('comparador')}
            className={`px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all border min-h-[44px] text-center flex items-center justify-center touch-manipulation cursor-pointer ${
              activeTab === 'comparador'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
            }`}
          >
            Vista Paralela
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ancistrus')}
            className={`px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all border min-h-[44px] text-center flex items-center justify-center touch-manipulation cursor-pointer ${
              activeTab === 'ancistrus'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
            }`}
          >
            Ficha Ancistrus
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('pleco')}
            className={`px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all border min-h-[44px] text-center flex items-center justify-center touch-manipulation cursor-pointer ${
              activeTab === 'pleco'
                ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-rose-50'
            }`}
          >
            Alerta Pleco
          </button>
        </div>
      </div>

      {activeTab === 'comparador' && (
        <div className="overflow-x-auto -mx-1 sm:mx-0 rounded-xl border border-emerald-200/60 bg-white/60">
          <table className="w-full min-w-[480px] sm:min-w-[540px] text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-emerald-200 bg-white/60">
                <th className="p-3 font-black text-slate-900 uppercase tracking-wider">Criterio Biológico</th>
                <th className="p-3 font-black text-emerald-700 uppercase tracking-wider bg-emerald-50/60">
                  Ancistrus sp. (Recomendado)
                </th>
                <th className="p-3 font-black text-rose-700 uppercase tracking-wider bg-rose-50/60">
                  Pleco Común (Pterygoplichthys)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100">
              {COMPARISON_FEATURES.map((feat, idx) => (
                <tr key={idx} className="hover:bg-white/50 transition-colors">
                  <td className="p-3 font-bold text-slate-800">
                    {feat.title}
                    <p className="text-[10px] font-normal text-slate-500 mt-0.5">{feat.impactNote}</p>
                  </td>
                  <td className="p-3 font-semibold text-emerald-900 bg-emerald-50/30">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                      {feat.ancistrus}
                    </span>
                  </td>
                  <td className="p-3 font-semibold text-rose-900 bg-rose-50/30">
                    <span className="inline-flex items-center gap-1.5">
                      <XCircle size={14} className="text-rose-600 shrink-0" />
                      {feat.pleco}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'ancistrus' && (
        <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-xs text-xs space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <CheckCircle2 size={18} />
            <h4>Por qué el Ancistrus sí es adecuado para tu acuario</h4>
          </div>
          <p className="text-slate-600 leading-relaxed">
            El Ancistrus alcanza como máximo 12 a 15 cm. En un acuario de 80 a 100 litros con plantas, sustrato fino y un tronco de madera natural, vivirá pacíficamente durante más de 8 a 10 años. Pastoreará activamente el biofilm microscópico de los cristales y la madera sin desenterrar las plantas ni colapsar los filtros.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2 text-slate-700">
            <div className="bg-emerald-50 p-2.5 rounded-xl font-bold">Talla: 10-15 cm</div>
            <div className="bg-emerald-50 p-2.5 rounded-xl font-bold">Litros: 80L+</div>
            <div className="bg-emerald-50 p-2.5 rounded-xl font-bold">Plantado: Seguro</div>
            <div className="bg-emerald-50 p-2.5 rounded-xl font-bold">Longevidad: 8-12 años</div>
          </div>
        </div>
      )}

      {activeTab === 'pleco' && (
        <div className="bg-white p-6 rounded-2xl border border-rose-200 shadow-xs text-xs space-y-3">
          <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
            <XCircle size={18} />
            <h4>Por qué el Pleco Común (Pterygoplichthys) no cabe en acuarios estándar</h4>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Vendido a menudo como «limpiador pequeño», el Pleco común supera el medio metro de adulto. A partir de los 20 cm desarraiga plantas, golpea la decoración con la fuerza de su aleta caudal y genera cordones continuos de excrementos que elevan exponencialmente el amoniaco y los fosfatos. Solo es apto para instalaciones de más de 500 litros o estanques exteriores en climas templados.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2 text-slate-700">
            <div className="bg-rose-50 p-2.5 rounded-xl font-bold text-rose-800">Talla: 45-55 cm</div>
            <div className="bg-rose-50 p-2.5 rounded-xl font-bold text-rose-800">Litros: 500L+</div>
            <div className="bg-rose-50 p-2.5 rounded-xl font-bold text-rose-800">Plantado: Devastador</div>
            <div className="bg-rose-50 p-2.5 rounded-xl font-bold text-rose-800">Bioload: Extremo</div>
          </div>
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-emerald-100 flex items-center gap-2 text-[11px] text-slate-600">
        <Info size={14} className="text-emerald-600 shrink-0" />
        <span>
          <strong>Dato morfológico:</strong> En ejemplares juveniles menores de 5 cm, revisa la aleta dorsal: 7-8 radios ramificados en Ancistrus frente a 11 o más radios en Pterygoplichthys (pleco vela común). Ten en cuenta que Hypostomus también posee 7-8 radios ramificados pero carece de tentáculos y alcanza 30-40 cm.
        </span>
      </div>
    </section>
  );
}
