'use client';

import { useState } from 'react';

// 1. Base de datos (Simulada)
type FishData = {
  id: string;
  name: string;
  scientific: string;
  temp: string;
  ph: string;
  behavior: 'aggressive' | 'peaceful' | 'schooling';
};

const fishDatabase: Record<string, FishData> = {
  betta: { id: 'betta', name: 'Betta Splendens', scientific: 'Betta splendens', temp: '24-30°C', ph: '6.5-7.5', behavior: 'aggressive' },
  guppy: { id: 'guppy', name: 'Guppy', scientific: 'Poecilia reticulata', temp: '22-28°C', ph: '7.0-8.0', behavior: 'peaceful' },
  goldfish: { id: 'goldfish', name: 'Goldfish (Pez Dorado)', scientific: 'Carassius auratus', temp: '10-24°C', ph: '7.0-8.4', behavior: 'peaceful' },
  zebra: { id: 'zebra', name: 'Pez Cebra', scientific: 'Danio rerio', temp: '18-24°C', ph: '6.5-7.5', behavior: 'schooling' },
  molly: { id: 'molly', name: 'Molly', scientific: 'Poecilia sphenops', temp: '24-28°C', ph: '7.5-8.5', behavior: 'peaceful' },
  angel: { id: 'angel', name: 'Pez Ángel (Escalar)', scientific: 'Pterophyllum scalare', temp: '24-30°C', ph: '6.0-7.4', behavior: 'aggressive' },
  tetra: { id: 'tetra', name: 'Tetra Neón', scientific: 'Paracheirodon innesi', temp: '20-26°C', ph: '6.0-7.0', behavior: 'schooling' },
  sword: { id: 'sword', name: 'Cola de Espada', scientific: 'Xiphophorus hellerii', temp: '22-28°C', ph: '7.0-8.0', behavior: 'peaceful' },
};

export default function CompatibilityTool() {
  const [fish1Id, setFish1Id] = useState('');
  const [fish2Id, setFish2Id] = useState('');
  // Agregamos 'error' a los estados posibles
  const [result, setResult] = useState<'idle' | 'success' | 'warning' | 'error'>('idle');
  const [analysisText, setAnalysisText] = useState('');

  const handleAnalyze = () => {
    if (!fish1Id || !fish2Id) return;

    const f1 = fishDatabase[fish1Id];
    const f2 = fishDatabase[fish2Id];

    // --- LÓGICA DE COMPATIBILIDAD ---

    // 1. CASO ROJO (ERROR): Goldfish vs Tropicales
    // Los Goldfish son de agua fría. Si se mezclan con cualquier tropical (casi todos los demás de la lista), es incompatible.
    if ((f1.id === 'goldfish' && f2.id !== 'goldfish') || (f2.id === 'goldfish' && f1.id !== 'goldfish')) {
        setResult('error');
        setAnalysisText('Los Goldfish son de agua fría y ensucian mucho, no se recomiendan con peces tropicales.');
        return;
    }

    // 2. CASO AMARILLO (RIESGO): Betta vs Peces vistosos/lentos
    // El Betta ataca a peces de colas largas (Guppy, Angel) o colores brillantes.
    if (
        (f1.id === 'betta' && (f2.id === 'guppy' || f2.id === 'angel' || f2.id === 'betta')) || 
        (f2.id === 'betta' && (f1.id === 'guppy' || f1.id === 'angel' || f1.id === 'betta'))
    ) {
      setResult('warning');
      setAnalysisText('El Betta Splendens es territorial. Puede atacar a peces de aletas largas o colores brillantes por confundirlos con rivales.');
      return;
    }

    // 3. CASO VERDE (ÉXITO): El resto se asume compatible para esta demo
    setResult('success');
    setAnalysisText('¡Excelentes noticias! Ambas especies comparten parámetros de agua y temperamento similares.');
  };

  const resetTool = () => {
    setFish1Id('');
    setFish2Id('');
    setResult('idle');
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Encabezado */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] mb-3">
          Laboratorio de Compatibilidad
        </h1>
        <p className="text-slate-500 text-lg">
          Selecciona visualmente tus peces y verifica si pueden convivir.
        </p>
      </div>

      {/* Selectores (Igual que antes) */}
      <div className="bg-white rounded-4xl shadow-xl shadow-slate-200/60 p-6 md:p-10 border border-slate-100 relative mb-8">
        <div className="flex flex-col md:flex-row gap-6 items-stretch justify-between mb-8 relative">
          
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="bg-[#2563eb] text-white font-black text-xl italic w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-white transform rotate-[-10deg]">
              VS
            </div>
          </div>

          <FishSelector 
            label="PRIMER HABITANTE" 
            selectedId={fish1Id} 
            onChange={setFish1Id} 
          />

          <div className="md:hidden flex justify-center -my-3 z-10">
             <div className="bg-[#2563eb] text-white font-black text-lg italic w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
              VS
            </div>
          </div>

          <FishSelector 
            label="SEGUNDO HABITANTE" 
            selectedId={fish2Id} 
            onChange={setFish2Id} 
          />
        </div>

        <div className="flex gap-4">
            <button
            onClick={handleAnalyze}
            disabled={!fish1Id || !fish2Id}
            className="flex-1 bg-[#4f46e5] hover:bg-[#4338ca] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-lg py-4 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.99]"
            >
            Analizar Convivencia
            </button>
            {result !== 'idle' && (
                <button onClick={resetTool} className="px-5 py-4 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/><path d="M3 3v9h9"/></svg>
                </button>
            )}
        </div>
      </div>

      {/* --- RESULTADOS --- */}

      {/* CASO 1: RIESGO (Amarillo) */}
      {result === 'warning' && fish1Id && fish2Id && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-500">
            <div className="bg-[#fffbeb] border-l-8 border-[#f59e0b] rounded-r-xl shadow-lg p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                    <div className="text-[#f59e0b] mt-1 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[#92400e] mb-2">Convivencia con Riesgos</h3>
                        <p className="text-[#b45309]">{analysisText}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <MiniFishCard fish={fishDatabase[fish1Id]} />
                    <MiniFishCard fish={fishDatabase[fish2Id]} />
                </div>
            </div>
        </div>
      )}

      {/* CASO 2: NO COMPATIBLES (Rojo) */}
      {result === 'error' && fish1Id && fish2Id && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-500">
            {/* Fondo rojizo muy suave, borde rojo intenso */}
            <div className="bg-[#fef2f2] border-l-8 border-[#ef4444] rounded-r-xl shadow-lg p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                    {/* Icono X Rojo */}
                    <div className="text-[#ef4444] mt-1 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 6 6 18"/><path d="m6 6 18 18"/>
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[#991b1b] mb-2">No Compatibles</h3>
                        <p className="text-[#b91c1c]">{analysisText}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <MiniFishCard fish={fishDatabase[fish1Id]} />
                    <MiniFishCard fish={fishDatabase[fish2Id]} />
                </div>
            </div>
        </div>
      )}

      {/* CASO 3: ÉXITO (Verde) */}
      {result === 'success' && fish1Id && fish2Id && (
        <div className="animate-in slide-in-from-top-4 fade-in duration-500">
            <div className="bg-[#f0fdf4] border-l-8 border-[#22c55e] rounded-r-xl shadow-lg p-6 md:p-8">
                <div className="flex items-start gap-4 mb-6">
                    <div className="text-[#22c55e] mt-1 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[#166534] mb-2">Luz Verde: Compatibles</h3>
                        <p className="text-[#15803d]">{analysisText}</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <MiniFishCard fish={fishDatabase[fish1Id]} />
                    <MiniFishCard fish={fishDatabase[fish2Id]} />
                </div>
            </div>
        </div>
      )}
    </div>
  );
}

// --- Componentes Auxiliares ---

const FishSelector = ({ label, selectedId, onChange }: { label: string, selectedId: string, onChange: (v: string) => void }) => {
    const selectedFish = selectedId ? fishDatabase[selectedId] : null;

    return (
      <div className="flex-1 flex flex-col gap-4">
        <div className={`rounded-2xl border-2 h-56 flex flex-col relative overflow-hidden transition-all duration-300 ${
            selectedFish 
            ? 'border-blue-200 bg-linear-to-b from-blue-50 to-slate-100' 
            : 'border-slate-100 bg-slate-50 items-center justify-center'
        }`}>
          {selectedFish ? (
              <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in p-4 z-10">
                  <div className="text-blue-500 mb-2">
                     <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 5c0 3-4 5-4 5s4 2 4 5a9 9 0 0 0 9-5 9 9 0 0 0-9-5z"/><path d="M19 15c0 3-4 2-6 2"/><path d="M19 5c0-3-4-2-6-2"/><path d="M5 10a5 5 0 0 0-5 5"/></svg>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-slate-800">{selectedFish.name}</h3>
                    <p className="text-sm text-slate-500 italic font-serif">{selectedFish.scientific}</p>
                  </div>
                  <div className="absolute bottom-0 w-full h-24 bg-linear-to-t from-black/10 to-transparent pointer-events-none"></div>
              </div>
          ) : (
              <div className="flex flex-col items-center opacity-40">
                  <div className="bg-white p-4 rounded-full shadow-sm mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  </div>
                  <span className="font-medium text-slate-500">Sin seleccionar</span>
              </div>
          )}
        </div>
  
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
            {label}
          </label>
          <div className="relative">
            <select
              value={selectedId}
              onChange={(e) => onChange(e.target.value)}
              className="w-full appearance-none bg-white border border-slate-200 text-slate-700 py-3.5 px-4 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer shadow-sm hover:border-blue-300"
            >
              <option value="">-- Seleccionar Especie --</option>
              {Object.values(fishDatabase).map((fish) => (
                <option key={fish.id} value={fish.id}>
                  {fish.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>
      </div>
    );
};

const MiniFishCard = ({ fish }: { fish: FishData }) => (
    <div className="bg-white rounded-lg p-3 border border-slate-100 flex items-center gap-3 shadow-sm">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M2 12h20"/></svg>
        </div>
        <div>
            <p className="font-bold text-slate-700 text-sm">{fish.name}</p>
            <p className="text-xs text-slate-500">Temp: {fish.temp}</p>
        </div>
    </div>
);