'use client';

import React, { useState } from 'react';
import { Users, CheckCircle, XCircle } from 'lucide-react';

interface CompanionOption {
  id: string;
  name: string;
  category: string;
  finType: 'larga' | 'corta' | 'fondo';
  speed: 'lenta' | 'alta' | 'bentonica';
  notes: string;
}

const COMPANIONS: CompanionOption[] = [
  {
    id: 'velo',
    name: 'Bettas, Escalares o Guppys',
    category: 'Peces de velo largo y natación pausada',
    finType: 'larga',
    speed: 'lenta',
    notes: 'Incompatibles siempre. Su nado pausado y aletas flotantes activan el reflejo predador y curioso del barbo.',
  },
  {
    id: 'rapidos',
    name: 'Cebritas (Danio rerio) o Rasboras',
    category: 'Peces rápidos de columna media',
    finType: 'corta',
    speed: 'alta',
    notes: 'Muy compatibles en acuarios de 100L+. Su velocidad iguala o supera a los barbos y carecen de aletas llamativas.',
  },
  {
    id: 'fondo',
    name: 'Ancistrus o Corydoras robustas',
    category: 'Habitantes de fondo acorazados',
    finType: 'fondo',
    speed: 'bentonica',
    notes: 'Compatibles. Ocupan el estrato bentónico y sus placas óseas o hábitos de fondo disuaden cualquier interacción.',
  },
];

export function BarboCompatibilityModule() {
  const [shoalSize, setShoalSize] = useState<number>(10);
  const [selectedCompanionId, setSelectedCompanionId] = useState<string>('velo');

  const selectedCompanion = COMPANIONS.find((c) => c.id === selectedCompanionId)!;

  const isShoalAdequate = shoalSize >= 8;
  const isCompanionSafe = selectedCompanion.finType !== 'larga';

  return (
    <section
      id="analizador-cardumen-barbo"
      className="my-8 sm:my-12 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-linear-to-br from-amber-50/80 via-orange-50/50 to-white border border-amber-200 shadow-md not-prose scroll-mt-24 sm:scroll-mt-28"
      aria-label="Simulador de Cardumen y Convivencia para Barbo Tigre"
    >
      <div className="mb-6 pb-6 border-b border-amber-100 space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-wider">
          <Users size={13} /> Simulador de Dinámica de Cardumen
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Calculador de Agresividad y Matriz de Convivencia
        </h3>
        <p className="text-xs sm:text-sm text-slate-600">
          Comprueba cómo el número de individuos regula la jerarquía del Barbo Tigre y cómo reacciona ante diferentes compañeros de tanque.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Paso 1: Selecciona el tamaño de tu grupo de Barbos
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[3, 6, 10, 14].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setShoalSize(size)}
                className={`py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm transition-all border min-h-[44px] touch-manipulation cursor-pointer flex items-center justify-center ${
                  shoalSize === size
                    ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {size} peces
              </button>
            ))}
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-white border border-amber-100 text-xs">
            <p className="font-bold text-slate-800 mb-1">
              Dinámica interna con {shoalSize} ejemplares:
            </p>
            <p className="text-slate-600 leading-relaxed">
              {shoalSize <= 3
                ? '⚠️ RIESGO ALTO: Grupo insuficiente. Sin congéneres suficientes para canalizar la jerarquía, suelen redirigir el acoso hacia compañeros del acuario.'
                : shoalSize === 6
                ? '🟡 GRUPO LÍMITE: Nivel mínimo. Puede funcionar en tanques amplios, pero cualquier factor de estrés puede detonar fricciones o picoteo de aletas.'
                : shoalSize === 10
                ? '🟢 CARDUMEN RECOMENDADO: Jerarquía interna activa. Las interacciones se reparten entre los barbos, mejorando la convivencia comunitaria.'
                : '⭐ CARDUMEN ROBUSTO: Comportamiento gregario coordinado. Dinámica de cardumen amplia que minimiza el hostigamiento externo.'}
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
            Paso 2: Evalúa un tipo de compañero de tanque
          </label>
          <div className="space-y-2">
            {COMPANIONS.map((comp) => (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedCompanionId(comp.id)}
                className={`w-full p-3 sm:p-3.5 rounded-xl text-left transition-all border flex items-center justify-between min-h-[48px] touch-manipulation cursor-pointer ${
                  selectedCompanionId === comp.id
                    ? 'bg-white border-amber-500 shadow-xs ring-1 ring-amber-500'
                    : 'bg-white/70 border-slate-200 hover:bg-white'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-slate-900">{comp.name}</p>
                  <p className="text-[11px] text-slate-500">{comp.category}</p>
                </div>
                <span className="text-xs font-bold">
                  {comp.finType === 'larga' ? '❌' : '✓'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`p-5 rounded-2xl border flex items-start gap-4 transition-colors ${
          !isShoalAdequate || !isCompanionSafe
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}
      >
        <div className="mt-0.5 shrink-0">
          {!isShoalAdequate || !isCompanionSafe ? (
            <XCircle size={22} className="text-rose-600" />
          ) : (
            <CheckCircle size={22} className="text-emerald-600" />
          )}
        </div>
        <div className="text-xs leading-relaxed">
          <p className="font-bold text-sm mb-1">
            Evaluación Contextual de Convivencia ({shoalSize} Barbos + {selectedCompanion.name}):
          </p>
          <p>
            {selectedCompanion.finType === 'larga'
              ? `Incompatibilidad alta: independientemente de mantener ${shoalSize} barbos, las aletas llamativas o el nado pausado despiertan conductas de mordisqueo que ponen en peligro su salud.`
              : !isShoalAdequate
              ? `Riesgo moderado a alto: con solo ${shoalSize} barbos, la dispersión jerárquica es reducida y pueden ocurrir persecuciones insistentes incluso con especies veloces o bentónicas.`
              : `Compatibilidad favorable sujeta a condiciones: con un grupo de ${shoalSize} barbos las interacciones se concentran dentro del cardumen, favoreciendo la convivencia con ${selectedCompanion.name}. Recuerda asegurar volumen suficiente (mínimo 80-100 L) y líneas visuales cortadas por plantas.`}
          </p>
          <p className="mt-1 text-slate-600 italic">{selectedCompanion.notes}</p>
          <p className="mt-2 text-[10px] text-amber-800 bg-amber-100/60 p-2 rounded-lg font-medium">
            Nota de prudencia acuarística: En biología no existen certezas absolutas del 100%. Las dimensiones del acuario, la disposición de refugios y el temperamento de cada ejemplar influyen de manera directa.
          </p>
        </div>
      </div>
    </section>
  );
}
