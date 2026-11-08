'use client';

import { useState, useEffect } from 'react';
import { Heart, Search, ChevronRight, AlertCircle, CheckCircle2, XCircle, RotateCcw, Fish as FishIcon, Thermometer, Droplets, Info, Swords, Maximize2 } from 'lucide-react';
import { Fish } from '@/app/atlas/fishData';
import { getAllFish } from '@/lib/fishService';
import Image from 'next/image';
import { getOptimizedCloudinaryUrl } from '@/lib/imageUtils';
import WaterBackground from '@/components/WaterBackground';

type AnalysisResult = {
  score: 'success' | 'warning' | 'error';
  title: string;
  summary: string;
  details: {
    temp: { status: 'success' | 'warning' | 'error'; text: string };
    ph: { status: 'success' | 'warning' | 'error'; text: string };
    behavior: { status: 'success' | 'warning' | 'error'; text: string };
    size: { status: 'success' | 'warning' | 'error'; text: string };
  };
};

export default function CompatibilityTool() {
  const [fishList, setFishList] = useState<Fish[]>([]);
  const [fish1Id, setFish1Id] = useState('');
  const [fish2Id, setFish2Id] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    getAllFish().then(setFishList);
  }, []);

  const getRange = (rangeStr: string) => {
    const parts = rangeStr.split('-').map(p => parseFloat(p.replace(',', '.')));
    return { min: parts[0], max: parts[1] };
  };

  const getOverlap = (r1: { min: number, max: number }, r2: { min: number, max: number }) => {
    const min = Math.max(r1.min, r2.min);
    const max = Math.min(r1.max, r2.max);
    return max >= min ? { min, max } : null;
  };

  const calculateCompatibility = () => {
    if (!fish1Id || !fish2Id) return;
    const f1 = fishList.find(f => f.id === fish1Id);
    const f2 = fishList.find(f => f.id === fish2Id);
    if (!f1 || !f2) return;

    const temp1 = getRange(f1.params.temp);
    const temp2 = getRange(f2.params.temp);
    const ph1 = getRange(f1.params.ph);
    const ph2 = getRange(f2.params.ph);

    const tempOverlap = getOverlap(temp1, temp2);
    const phOverlap = getOverlap(ph1, ph2);

    const details: AnalysisResult['details'] = {
      temp: { status: 'success', text: '' },
      ph: { status: 'success', text: '' },
      behavior: { status: 'success', text: '' },
      size: { status: 'success', text: '' },
    };

    if (!tempOverlap) {
      details.temp = { status: 'error', text: `Incompatible: ${f1.title} (${f1.params.temp}°C) vs ${f2.title} (${f2.params.temp}°C). No hay solapamiento térmico.` };
    } else if ((tempOverlap.max - tempOverlap.min) < 2) {
      details.temp = { status: 'warning', text: 'Riesgo: El margen de temperatura común es muy estrecho. Difícil de estabilizar.' };
    } else {
      details.temp = { status: 'success', text: `Óptimo: Rango compartido de ${tempOverlap.min}-${tempOverlap.max}°C.` };
    }

    if (!phOverlap) {
      details.ph = { status: 'error', text: `Incompatible: ${f1.title} prefiere pH ${f1.params.ph}, mientras que ${f2.title} requiere ${f2.params.ph}.` };
    } else if ((phOverlap.max - phOverlap.min) < 0.5) {
      details.ph = { status: 'warning', text: 'Riesgo: Los requisitos de acidez son muy distintos. Requiere monitoreo constante y aclimatación precisa.' };
    } else {
      details.ph = { status: 'success', text: `Óptimo: Ambos toleran un pH en torno a ${((phOverlap.min + phOverlap.max) / 2).toFixed(1)}.` };
    }

    if (f1.id === f2.id && f1.id === 'betta') {
      details.behavior = { status: 'error', text: 'CRÍTICO: Los Bettas machos pelearán hasta la muerte. Prohibido tener más de uno.' };
    } else if (f1.behavior.toLowerCase().includes('agresivo') || f2.behavior.toLowerCase().includes('agresivo') || f1.behavior.toLowerCase().includes('territorial') || f2.behavior.toLowerCase().includes('territorial')) {
      details.behavior = { status: 'warning', text: 'Alerta: Al menos una especie es territorial. Necesitarás muchos escondites y plantas.' };
    } else {
      details.behavior = { status: 'success', text: 'Pacíficos: Ambas especies tienen un temperamento compatible para comunitarios.' };
    }

    const isBig = (f: Fish) => f.behavior.toLowerCase().includes('grande') || f.title.toLowerCase().includes('escalar') || f.title.toLowerCase().includes('disco');
    const isSmall = (f: Fish) => f.title.toLowerCase().includes('neon') || f.title.toLowerCase().includes('guppy') || f.title.toLowerCase().includes('cebra');

    if (isBig(f1) && isSmall(f2) || isBig(f2) && isSmall(f1)) {
      details.size = { status: 'warning', text: 'Riesgo de Depredación: El pez más grande podría ver al más pequeño como comida si cabe en su boca.' };
    } else {
      details.size = { status: 'success', text: 'Equilibrados: Los tamaños adultos de ambos no representan un peligro mutuo activo.' };
    }

    let finalScore: AnalysisResult['score'] = 'success';
    if (Object.values(details).some(d => d.status === 'error')) finalScore = 'error';
    else if (Object.values(details).some(d => d.status === 'warning')) finalScore = 'warning';

    const scores = {
      success: { title: '¡Compatibilidad Total!', summary: 'Estas especies pueden prosperar juntas siempre que el acuario tenga el tamaño adecuado.' },
      warning: { title: 'Convivencia con Riesgos', summary: 'Se requiere experiencia y un acuario bien estructurado para mantener el equilibrio.' },
      error: { title: 'Incompatibilidad Letal', summary: 'No se recomienda bajo ninguna circunstancia mantener estas especies en el mismo tanque.' }
    };

    setAnalysis({
      score: finalScore,
      title: scores[finalScore].title,
      summary: scores[finalScore].summary,
      details
    });
  };

  const resetTool = () => {
    setFish1Id('');
    setFish2Id('');
    setAnalysis(null);
  };

  return (
    <div className="relative w-full min-h-screen py-16 px-4 overflow-hidden">
      <WaterBackground />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block p-5 glass rounded-[2rem] mb-6 shadow-xl animate-float">
            <Heart size={48} className="text-pink-500" fill="currentColor" fillOpacity={0.2} />
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-[#0f172a] mb-6 tracking-tight">
            Laboratorio de Compatibilidad
          </h1>
          <p className="text-slate-600 text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Análisis de parámetros de compatibilidad para apoyar el bienestar de tu acuario.
          </p>
        </div>

        <div className="glass rounded-[3.5rem] border-white/50 shadow-2xl p-1 md:p-1 overflow-hidden transition-all duration-700">
          <div className="bg-white/10 rounded-[3rem] p-6 md:p-12">
            <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-between mb-12 relative">
              <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div className="bg-blue-600 text-white font-black text-2xl w-20 h-20 rounded-full flex items-center justify-center shadow-2xl border-6 border-white/50 transform group-hover:scale-110 transition-transform">
                  VS
                </div>
              </div>

              <FishSelector
                label="PRIMER HABITANTE"
                selectedId={fish1Id}
                onChange={setFish1Id}
                fishList={fishList}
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
                fishList={fishList}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-5 max-w-2xl mx-auto">
              <button
                onClick={calculateCompatibility}
                disabled={!fish1Id || !fish2Id}
                className="flex-[2] bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:opacity-50 text-white font-black text-xl py-6 rounded-3xl transition-all shadow-xl shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-3 group"
              >
                <Search size={24} className="group-hover:rotate-12 transition-transform" />
                Iniciar Análisis Técnico
              </button>

              {analysis && (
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

        {analysis && (
          <div className="mt-12 animate-in slide-in-from-bottom-8 duration-700">
            <DetailedResultCard analysis={analysis} fish1Id={fish1Id} fish2Id={fish2Id} fishList={fishList} />
          </div>
        )}
      </div>
    </div>
  );
}

const FishSelector = ({ label, selectedId, onChange, fishList }: { label: string, selectedId: string, onChange: (v: string) => void, fishList: Fish[] }) => {
  const selectedFish = selectedId ? fishList.find(f => f.id === selectedId) : null;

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
                src={getOptimizedCloudinaryUrl(selectedFish.image, 'heroMobile')}
                alt={selectedFish.title}
                fill
                sizes="(max-width: 640px) 100vw, 400px"
                className="object-cover animate-in fade-in zoom-in duration-700"
                priority
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <FishIcon size={80} className="opacity-20 translate-y-4" />
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-black mb-1 leading-tight">{selectedFish.title}</h3>
              <p className="text-blue-200 text-sm italic opacity-90">{selectedFish.scientific}</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center opacity-30 text-slate-400">
            <div className="bg-white/50 p-6 rounded-full shadow-lg mb-4">
              <Search size={40} strokeWidth={1.5} />
            </div>
            <span className="font-black text-sm uppercase tracking-widest">Escoger Pez</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] pl-2">{label}</label>
        <div className="relative">
          <select
            value={selectedId}
            onChange={(e) => onChange(e.target.value)}
            className="w-full appearance-none glass border-white/50 text-slate-800 py-5 px-6 rounded-[2rem] font-bold text-lg focus:outline-none cursor-pointer shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all"
          >
            <option value="">-- Elige un pez --</option>
            {fishList.map((fish) => (
              <option key={fish.id} value={fish.id}>{fish.title}</option>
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

const DetailedResultCard = ({ analysis, fish1Id, fish2Id, fishList }: { analysis: AnalysisResult, fish1Id: string, fish2Id: string, fishList: Fish[] }) => {
  const fish1 = fishList.find(f => f.id === fish1Id)!;
  const fish2 = fishList.find(f => f.id === fish2Id)!;

  const scoreIcons = {
    success: <CheckCircle2 size={48} className="text-emerald-600" />,
    warning: <AlertCircle size={48} className="text-amber-600" />,
    error: <XCircle size={48} className="text-rose-600" />
  };

  const statusColors = {
    success: 'bg-emerald-50 text-emerald-900 border-emerald-200/60',
    warning: 'bg-amber-50 text-amber-900 border-amber-200/60',
    error: 'bg-rose-50 text-rose-900 border-rose-200/60'
  };

  const statusIcons = {
    success: <CheckCircle2 size={18} className="text-emerald-600" />,
    warning: <AlertCircle size={18} className="text-amber-600" />,
    error: <XCircle size={18} className="text-rose-600" />
  };

  const scoreBackgrounds = {
    success: 'bg-emerald-50/80 backdrop-blur-xl border-emerald-200 shadow-emerald-200/40',
    warning: 'bg-amber-50/80 backdrop-blur-xl border-amber-200 shadow-amber-200/40',
    error: 'bg-rose-50/80 backdrop-blur-xl border-rose-200 shadow-rose-200/40'
  };

  return (
    <div className={`rounded-[3.5rem] border-4 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 md:p-12 transition-all duration-700 animate-in fade-in zoom-in-95 ${scoreBackgrounds[analysis.score]}`}>
      <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
        <div className={`p-8 rounded-[2.5rem] bg-white shadow-xl shadow-slate-200/50 animate-pulse`}>
          {scoreIcons[analysis.score]}
        </div>
        <div className="text-center md:text-left">
          <h2 className={`text-4xl font-black mb-3 ${analysis.score === 'success' ? 'text-emerald-600' : analysis.score === 'warning' ? 'text-amber-600' : 'text-rose-600'}`}>
            {analysis.title}
          </h2>
          <p className="text-xl text-slate-600 font-semibold leading-relaxed max-w-2xl">{analysis.summary}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          <AnalysisRow icon={<Thermometer className="text-blue-500" />} label="Temperatura" data={analysis.details.temp} colors={statusColors} statusIcon={statusIcons} />
          <AnalysisRow icon={<Droplets className="text-cyan-500" />} label="Acidez (pH)" data={analysis.details.ph} colors={statusColors} statusIcon={statusIcons} />
          <AnalysisRow icon={<Swords className="text-indigo-500" />} label="Temperamento" data={analysis.details.behavior} colors={statusColors} statusIcon={statusIcons} />
          <AnalysisRow icon={<Maximize2 className="text-emerald-500" />} label="Dimensiones" data={analysis.details.size} colors={statusColors} statusIcon={statusIcons} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="p-7 rounded-[2.5rem] bg-blue-50/30 border border-blue-100/50 space-y-4 shadow-inner">
            <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest flex items-center gap-2">
              <Info size={14} /> Recomendación del Laboratorio
            </h4>
            <p className="text-slate-700 text-sm font-medium leading-relaxed italic">
              {analysis.score === 'success' ?
                `Puedes introducir al ${fish2.title} con total tranquilidad. El ${fish1.title} no se sentirá amenazado ni estresado por su presencia.` :
                analysis.score === 'warning' ?
                  `Vigila especialmente al ${fish1.behavior.toLowerCase().includes('agresivo') ? fish1.title : fish2.title}. Asegúrate de que ambos tengan sus propios territorios y escondites.` :
                  `Atención: Esta combinación causará niveles de estrés extremos o peleas directas. Es fundamental optar por otra variedad compatible.`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <MiniComparisonCard fish={fish1} />
            <MiniComparisonCard fish={fish2} />
          </div>
        </div>
      </div>
    </div >
  );
};

const AnalysisRow = ({ icon, label, data, colors, statusIcon }: any) => (
  <div className={`p-6 rounded-3xl border -translate-y-0.5 hover:translate-y-0 transition-all shadow-sm hover:shadow-md ${colors[data.status]}`}>
    <div className="flex items-center gap-5">
      <div className="bg-white/80 p-3 rounded-2xl shadow-sm">{icon}</div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
          {statusIcon[data.status]}
        </div>
        <p className="text-sm font-bold leading-snug">{data.text}</p>
      </div>
    </div>
  </div>
);

const MiniComparisonCard = ({ fish }: { fish: Fish }) => (
  <div className="p-4 rounded-3xl bg-white border border-slate-100 flex items-center gap-3 shadow-sm hover:shadow-md transition-all group">
    <div className="relative w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-inner">
      {fish.image && (
        <Image
          src={getOptimizedCloudinaryUrl(fish.image, 'mini')}
          alt={fish.title}
          fill
          sizes="56px"
          loading="lazy"
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      )}
    </div>
    <div className="min-w-0">
      <p className="text-xs font-black text-slate-900 truncate">{fish.title}</p>
      <p className="text-[10px] text-slate-400 italic font-medium truncate">{fish.scientific}</p>
    </div>
  </div>
);
