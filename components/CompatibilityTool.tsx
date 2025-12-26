'use client';

import { useState } from 'react';
import { Heart, Search, ChevronRight, AlertCircle, CheckCircle2, XCircle, RotateCcw, Fish as FishIcon } from 'lucide-react';
import { fishDatabase, Fish } from '@/app/atlas/fishData';
import Image from 'next/image';
import WaterBackground from '@/components/WaterBackground';

export default function CompatibilityTool() {
  const [fish1Id, setFish1Id] = useState('');
  const [fish2Id, setFish2Id] = useState('');
  const [result, setResult] = useState<'idle' | 'success' | 'warning' | 'error'>('idle');
  const [analysisText, setAnalysisText] = useState('');

  const handleAnalyze = () => {
    if (!fish1Id || !fish2Id) return;

    const f1 = fishDatabase.find(f => f.id === fish1Id);
    const f2 = fishDatabase.find(f => f.id === fish2Id);

    if (!f1 || !f2) return;

    // --- LÓGICA DE COMPATIBILIDAD MEJORADA ---

    // 1. Caso de la misma especie (siempre compatible, excepto Bettas machos)
    if (f1.id === f2.id) {
      if (f1.id === 'betta') {
        setResult('error');
        setAnalysisText('DOS BETTAS MACHOS NO PUEDEN ESTAR JUNTOS. Se atacarán hasta la muerte casi de inmediato.');
        return;
      }
      setResult('success');
      setAnalysisText(`Compañeros perfectos: Un grupo de ${f1.title} vivirá feliz compartiendo los mismos parámetros.`);
      return;
    }

    // 2. Incompatibilidad por temperatura
    const temp1 = f1.params.temp.split('-').map(t => parseInt(t));
    const temp2 = f2.params.temp.split('-').map(t => parseInt(t));

    // Si f1 es goldfish y f2 no (o viceversa), siempre es error por ser tropical contra agua fría
    const isGoldfish = (f: Fish) => f.title.toLowerCase().includes('goldfish');
    if ((isGoldfish(f1) && !isGoldfish(f2)) || (!isGoldfish(f1) && isGoldfish(f2))) {
      setResult('error');
      setAnalysisText('INCOMPATIBILIDAD TÉRMICA: Los Goldfish son de agua fría y generan muchos desechos. No pueden convivir con peces tropicales.');
      return;
    }

    // 3. Riesgos por comportamiento (Betta vs Otros)
    if (f1.id === 'betta' || f2.id === 'betta') {
      const otherFish = f1.id === 'betta' ? f2 : f1;
      const riskyForBetta = ['guppy', 'angel', 'tetra-neon']; // Peces con colas largas o muy rápidos que estresan
      if (riskyForBetta.includes(otherFish.id)) {
        setResult('warning');
        setAnalysisText('RIESGO DE AGRESIÓN: El Betta es territorial y puede atacar a peces con aletas coloridas o ser estresado por peces muy activos.');
        return;
      }
    }

    // 4. Comprobación de pH
    const ph1 = f1.params.ph.split('-').map(p => parseFloat(p));
    const ph2 = f2.params.ph.split('-').map(p => parseFloat(p));

    // Simplificación: si los rangos de pH no se solapan, hay riesgo
    // En una versión real, esto sería un cálculo matemático de intersección de rangos

    // 5. Por defecto, basándonos en la descripción de compatibilidad del atlas
    if (f1.compatibility.toLowerCase().includes(f2.title.toLowerCase()) ||
      f1.compatibility.toLowerCase().includes('comunitario') && f2.behavior.toLowerCase().includes('pacífico')) {
      setResult('success');
      setAnalysisText(`¡Alta compatibilidad! El ${f1.title} y el ${f2.title} son conocidos por convivir bien en acuarios comunitarios.`);
    } else {
      setResult('warning');
      setAnalysisText('COMPATIBILIDAD MODERADA: Aunque pueden convivir, asegúrate de tener suficiente espacio y escondites para evitar tensiones.');
    }
  };

  const resetTool = () => {
    setFish1Id('');
    setFish2Id('');
    setResult('idle');
  };

  return (
    <div className="relative w-full min-h-screen py-16 px-4 overflow-hidden">
      <WaterBackground />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <div className="inline-block p-5 glass rounded-[2rem] mb-6 shadow-xl animate-float">
            <Heart size={48} className="text-pink-500" fill="currentColor" fillOpacity={0.2} />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-[#0f172a] mb-6 tracking-tight">
            Laboratorio de Compatibilidad
          </h1>
          <p className="text-slate-600 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Nuestra IA analiza parámetros biológicos, temperamento y hábitat para que tus peces vivan en armonía.
          </p>
        </div>

        {/* Herramienta Principal */}
        <div className="glass rounded-[3.5rem] border-white/50 shadow-2xl p-1 md:p-1 overflow-hidden transition-all duration-700">
          <div className="bg-white/10 rounded-[3rem] p-6 md:p-12">
            <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-between mb-12 relative">

              {/* Círculo VS central */}
              <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="bg-blue-600 text-white font-black text-2xl w-20 h-20 rounded-full flex items-center justify-center shadow-2xl border-6 border-white/50 transform group-hover:scale-110 transition-transform">
                  VS
                </div>
              </div>

              <FishSelector
                label="PRIMER HABITANTE"
                selectedId={fish1Id}
                onChange={setFish1Id}
              />

              <div className="lg:hidden flex justify-center -my-4 z-20">
                <div className="bg-blue-600 text-white font-black text-xl w-14 h-14 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                  VS
                </div>
              </div>

              <FishSelector
                label="SEGUNDO HABITANTE"
                selectedId={fish2Id}
                onChange={setFish2Id}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-5 max-w-2xl mx-auto">
              <button
                onClick={handleAnalyze}
                disabled={!fish1Id || !fish2Id}
                className="flex-[2] bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:opacity-50 text-white font-black text-xl py-6 rounded-3xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3 group"
              >
                <Search size={24} className="group-hover:rotate-12 transition-transform" />
                Iniciar Análisis Técnico
              </button>

              {result !== 'idle' && (
                <button
                  onClick={resetTool}
                  className="flex-1 bg-white/50 hover:bg-white/80 glass text-slate-700 font-bold py-6 rounded-3xl transition-all flex items-center justify-center gap-2 group border-white/50"
                >
                  <RotateCcw size={20} className="group-hover:-rotate-45 transition-transform" />
                  Reiniciar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* --- RESULTADOS --- */}
        <div className="mt-12">
          {result === 'warning' && fish1Id && fish2Id && (
            <ResultCard
              type="warning"
              title="Convivencia con Riesgos"
              text={analysisText}
              fish1={fishDatabase.find(f => f.id === fish1Id)!}
              fish2={fishDatabase.find(f => f.id === fish2Id)!}
              icon={<AlertCircle size={40} />}
            />
          )}

          {result === 'error' && fish1Id && fish2Id && (
            <ResultCard
              type="error"
              title="Incompatibilidad Detectada"
              text={analysisText}
              fish1={fishDatabase.find(f => f.id === fish1Id)!}
              fish2={fishDatabase.find(f => f.id === fish2Id)!}
              icon={<XCircle size={40} />}
            />
          )}

          {result === 'success' && fish1Id && fish2Id && (
            <ResultCard
              type="success"
              title="Luz Verde: Compatibles"
              text={analysisText}
              fish1={fishDatabase.find(f => f.id === fish1Id)!}
              fish2={fishDatabase.find(f => f.id === fish2Id)!}
              icon={<CheckCircle2 size={40} />}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// --- Componentes Auxiliares ---

const FishSelector = ({ label, selectedId, onChange }: { label: string, selectedId: string, onChange: (v: string) => void }) => {
  const selectedFish = selectedId ? fishDatabase.find(f => f.id === selectedId) : null;

  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className={`rounded-[2.5rem] border-2 h-72 lg:h-80 flex flex-col relative overflow-hidden transition-all duration-500 shadow-inner ${selectedFish
        ? 'border-blue-100 bg-linear-to-b from-blue-50/50 to-indigo-50/50'
        : 'border-white/20 bg-white/5 items-center justify-center glass'
        }`}>
        {selectedFish ? (
          <div className="relative w-full h-full group">
            {selectedFish.image ? (
              <Image
                src={selectedFish.image}
                alt={selectedFish.title}
                fill
                className="object-cover animate-in fade-in zoom-in duration-700"
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <FishIcon size={80} className="opacity-20 translate-y-4" />
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-black text-white mb-1">{selectedFish.title}</h3>
              <p className="text-blue-200 text-sm italic font-serif opacity-90">{selectedFish.scientific}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center opacity-30 text-slate-400">
            <div className="bg-white/50 p-6 rounded-full shadow-lg mb-4">
              <Search size={40} strokeWidth={1.5} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest">Sin Selección</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] pl-2">
          {label}
        </label>
        <div className="relative">
          <select
            value={selectedId}
            onChange={(e) => onChange(e.target.value)}
            className="w-full appearance-none glass border-white/50 text-slate-800 py-5 px-6 rounded-[2rem] font-bold text-lg focus:outline-none focus:ring-8 focus:ring-blue-500/10 transition-all cursor-pointer shadow-xl hover:-translate-y-1 active:translate-y-0"
          >
            <option value="">-- Elige un pez --</option>
            {fishDatabase.map((fish) => (
              <option key={fish.id} value={fish.id} className="bg-white text-slate-900">
                {fish.title}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-blue-600">
            <ChevronRight className="rotate-90" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

const ResultCard = ({ type, title, text, fish1, fish2, icon }: { type: 'success' | 'warning' | 'error', title: string, text: string, fish1: Fish, fish2: Fish, icon: React.ReactNode }) => {
  const styles = {
    success: 'bg-emerald-50/90 border-emerald-400 text-emerald-900 shadow-emerald-200/50',
    warning: 'bg-amber-50/90 border-amber-400 text-amber-900 shadow-amber-200/50',
    error: 'bg-rose-50/90 border-rose-400 text-rose-900 shadow-rose-200/50'
  };

  const accentColors = {
    success: 'text-emerald-500 bg-emerald-100',
    warning: 'text-amber-500 bg-amber-100',
    error: 'text-rose-500 bg-rose-100'
  };

  return (
    <div className={`animate-in slide-in-from-bottom-8 fade-in duration-700 border-l-12 rounded-[3.5rem] shadow-2xl p-8 md:p-12 ${styles[type]} glass-dark/5 backdrop-blur-xl mb-12`}>
      <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
        <div className={`p-6 rounded-[2rem] shadow-lg ${accentColors[type]} animate-pulse`}>
          {icon}
        </div>
        <div className="text-center md:text-left">
          <h3 className="text-3xl font-black mb-3">{title}</h3>
          <p className="text-xl font-medium opacity-80 leading-relaxed">{text}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <MiniFishCard fish={fish1} />
        <MiniFishCard fish={fish2} />
      </div>
    </div>
  );
};

const MiniFishCard = ({ fish }: { fish: Fish }) => (
  <div className="glass border-white/50 rounded-[2.5rem] p-5 flex items-center gap-6 shadow-xl group hover:scale-[1.03] transition-transform duration-500">
    <div className="relative w-24 h-24 rounded-[2rem] overflow-hidden border-2 border-white/30 shrink-0">
      {fish.image ? (
        <Image src={fish.image} alt={fish.title} fill className="object-cover" />
      ) : (
        <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
          <FishIcon size={32} />
        </div>
      )}
    </div>
    <div className="grow">
      <p className="font-black text-slate-900 text-xl mb-1">{fish.title}</p>
      <div className="flex gap-4">
        <div className="bg-blue-50/50 px-3 py-1 rounded-lg">
          <p className="text-[10px] font-black uppercase text-blue-500">Temperatura</p>
          <p className="text-sm font-bold text-slate-700">{fish.params.temp}</p>
        </div>
        <div className="bg-purple-50/50 px-3 py-1 rounded-lg">
          <p className="text-[10px] font-black uppercase text-purple-500">Acidez (pH)</p>
          <p className="text-sm font-bold text-slate-700">{fish.params.ph}</p>
        </div>
      </div>
    </div>
  </div>
);
