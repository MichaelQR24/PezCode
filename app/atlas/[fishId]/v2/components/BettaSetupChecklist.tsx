'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, AlertCircle, Sparkles } from 'lucide-react';

interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  critical: boolean;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'volumen',
    title: 'Volumen mínimo de 20 Litros reales',
    description: 'Espacio suficiente para diluir desechos y permitir nado horizontal sin estrés por confinamiento.',
    critical: true,
  },
  {
    id: 'calentador',
    title: 'Termocalentador sumergible a 25–27°C',
    description: 'Imprescindible para mantener su metabolismo e inmunidad activos; el agua fría paraliza su digestión.',
    critical: true,
  },
  {
    id: 'filtro-suave',
    title: 'Filtro con corriente atenuada (esponja o deflector)',
    description: 'Permite filtración biológica sin corrientes que agoten o desgarren las aletas ornamentales.',
    critical: true,
  },
  {
    id: 'tapa',
    title: 'Tapa ajustada con ventilación superior',
    description: 'Evita saltos fatales y mantiene el aire sobre el agua cálido y húmedo para el órgano laberinto.',
    critical: true,
  },
  {
    id: 'plantas',
    title: 'Plantas naturales de hoja ancha o flotantes',
    description: 'Anubias o musgos cerca de la superficie para reposo entre bocanadas de aire; sin bordes filosos.',
    critical: false,
  },
  {
    id: 'ciclado',
    title: 'Acuario ciclado (amoniaco y nitritos en 0 ppm)',
    description: 'Ciclado previo completado antes de introducir al Betta para evitar quemaduras branquiales.',
    critical: true,
  },
];

export function BettaSetupChecklist() {
  const [checkedIds, setCheckedIds] = useState<string[]>([
    'volumen',
    'calentador',
    'filtro-suave',
  ]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progress = Math.round((checkedIds.length / CHECKLIST_ITEMS.length) * 100);

  return (
    <section
      id="checklist-montaje-betta"
      className="my-8 sm:my-12 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-linear-to-br from-indigo-50/80 via-blue-50/60 to-white border border-indigo-100 shadow-md not-prose scroll-mt-24 sm:scroll-mt-28"
      aria-label="Lista de Comprobación del Montaje para Betta"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-indigo-100">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs uppercase tracking-wider">
            <Sparkles size={13} /> Guía Interactiva de Preparación
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Comprobador de Preparación del Hábitat para Betta
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Marca los elementos que ya tienes preparados para evaluar si tu acuario cumple los requisitos de bienestar.
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0 bg-white/70 sm:bg-transparent p-3 sm:p-0 rounded-xl sm:rounded-none border border-indigo-100/60 sm:border-0">
          <div className="text-2xl sm:text-3xl font-black text-indigo-600">{progress}%</div>
          <p className="text-xs font-semibold text-slate-500">
            {checkedIds.length} de {CHECKLIST_ITEMS.length} comprobados
          </p>
        </div>
      </div>

      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden mb-6">
        <div
          className={`h-full transition-all duration-500 ${
            progress === 100
              ? 'bg-emerald-500'
              : progress >= 60
              ? 'bg-indigo-500'
              : 'bg-amber-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`flex items-start gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl text-left transition-all border min-h-[48px] touch-manipulation cursor-pointer ${
                isChecked
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/40 border-slate-200/80 hover:bg-white/80'
              }`}
            >
              <div className="mt-0.5 shrink-0 text-indigo-600">
                {isChecked ? (
                  <CheckCircle2 size={20} className="text-emerald-500" />
                ) : (
                  <Circle size={20} className="text-slate-400" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4
                    className={`font-bold text-sm ${
                      isChecked ? 'text-slate-900' : 'text-slate-600'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      item.critical
                        ? 'text-rose-700 bg-rose-50 border border-rose-200'
                        : 'text-indigo-700 bg-indigo-50 border border-indigo-200'
                    }`}
                  >
                    {item.critical ? 'Requisito Crítico' : 'Recomendación'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-indigo-100 flex items-start gap-3 text-xs">
        <AlertCircle size={18} className="text-indigo-600 shrink-0 mt-0.5" />
        <p className="text-slate-600">
          <strong>Veredicto de preparación:</strong>{' '}
          {progress === 100
            ? 'Tu configuración cubre los elementos básicos recomendados para el hábitat de Betta splendens. Recuerda que la estabilidad físico-química del agua y el mantenimiento periódico siguen siendo necesarios para su bienestar continuo.'
            : progress >= 60
            ? 'Buen avance, pero aún faltan aspectos clave. Asegúrate de solventar todos los requisitos críticos antes de alojar a tu pez.'
            : 'Tu acuario aún no está listo. Introducir un Betta en estas condiciones implicaría alto riesgo de estrés térmico, problemas osmóticos o intoxicación por compuestos nitrogenados.'}
        </p>
      </div>
    </section>
  );
}
