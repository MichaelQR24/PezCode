'use client';

import { useState } from 'react';

export default function CalculadorasContent() {
  const [activeTab, setActiveTab] = useState('volumen'); // 'volumen' | 'co2'
  
  // --- ESTADOS: VOLUMEN ---
  const [largo, setLargo] = useState('');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [resultadoVolumen, setResultadoVolumen] = useState<number | null>(null);
  const [resultadoGrava, setResultadoGrava] = useState<number | null>(null);
  const [resultadoCalentador, setResultadoCalentador] = useState<number | null>(null);

  // --- ESTADOS: CO2 ---
  const [ph, setPh] = useState('');
  const [kh, setKh] = useState('');
  const [resultadoCO2, setResultadoCO2] = useState<number | null>(null);

  // CÁLCULO VOLUMEN
  const calcularVolumen = () => {
    const l = Number(largo);
    const a = Number(ancho);
    const h = Number(alto);

    if (l > 0 && a > 0 && h > 0) {
        const vol = (l * a * h) / 1000;
        setResultadoVolumen(vol);
        setResultadoGrava((l * a) / 500); 
        const watts = Math.ceil(vol); 
        setResultadoCalentador(watts < 5 ? 5 : watts);
    }
  };

  // CÁLCULO CO2
  const calcularCO2 = () => {
    if (ph && kh) {
        // Fórmula: CO2 = 3 * KH * 10^(7-pH)
        const val = 3 * Number(kh) * Math.pow(10, 7 - Number(ph));
        setResultadoCO2(val);
    }
  };

  // --- CONFIGURACIÓN DE ESTILOS DINÁMICOS PARA CO2 ---
  const getCO2Config = (value: number) => {
    if (value < 15) {
      return {
        status: "Bajo (Poco crecimiento)",
        bgCard: "bg-yellow-400", // Fondo Tarjeta
        bgPill: "bg-yellow-500/20", // Fondo Pill interno
        textColor: "text-yellow-900", // Texto oscuro para contraste en amarillo
        borderColor: "border-yellow-300",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        )
      };
    } else if (value > 35) {
      return {
        status: "¡Peligroso! (Tóxico)",
        bgCard: "bg-red-600",
        bgPill: "bg-red-800/30",
        textColor: "text-white",
        borderColor: "border-red-400",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
    } else {
      return {
        status: "Óptimo (Ideal)",
        bgCard: "bg-[#16a34a]", // Verde Esmeralda
        bgPill: "bg-green-800/20",
        textColor: "text-white",
        borderColor: "border-green-400",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* --- TABS --- */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveTab('volumen')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
            activeTab === 'volumen'
              ? 'bg-[#2563eb] text-white shadow-lg shadow-blue-200 scale-105'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          Volumen del Tanque
        </button>

        <button
          onClick={() => setActiveTab('co2')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
            activeTab === 'co2'
              ? 'bg-[#16a34a] text-white shadow-lg shadow-green-200 scale-105'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          Nivel de CO2
        </button>
      </div>

      {/* =========================================
          CALCULADORA 1: VOLUMEN (AZUL)
          ========================================= */}
      {activeTab === 'volumen' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#1e3a8a] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
              Dimensiones del Tanque
            </h2>

            {/* Diagrama SVG */}
            <div className="bg-slate-50 rounded-2xl p-8 mb-8 flex justify-center items-center h-64 border border-slate-100">
               <svg width="300" height="200" viewBox="0 0 300 200" className="drop-shadow-sm">
                  <path d="M100 60 L200 60 L200 140 L100 140 Z" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4"/>
                  <path d="M100 60 L140 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4"/>
                  <path d="M200 60 L240 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4"/>
                  <rect x="80" y="70" width="140" height="90" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" fillOpacity="0.5"/>
                  <path d="M80 70 L130 40 L270 40 L220 70 Z" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2"/>
                  <path d="M220 70 L220 160" stroke="#3b82f6" strokeWidth="2"/>
                  <path d="M220 160 L270 130 L270 40" stroke="#3b82f6" strokeWidth="2" fill="none"/>
                  <line x1="60" y1="70" x2="60" y2="160" stroke="#1e3a8a" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                  <text x="35" y="120" fill="#1e3a8a" fontSize="12" fontWeight="bold">Alto</text>
                  <line x1="80" y1="180" x2="220" y2="180" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                  <text x="135" y="195" fill="#ef4444" fontSize="12" fontWeight="bold">Largo</text>
                  <line x1="230" y1="160" x2="280" y2="130" stroke="#16a34a" strokeWidth="2" markerEnd="url(#arrowhead)"/>
                  <text x="250" y="175" fill="#16a34a" fontSize="12" fontWeight="bold">Ancho</text>
                  <defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#64748b" /></marker></defs>
               </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {['Largo', 'Ancho', 'Alto'].map((label, i) => (
                <div key={label}>
                  <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${i===0 ? 'text-red-500' : i===1 ? 'text-green-600' : 'text-blue-600'}`}>{label} (cm)</label>
                  <div className="relative">
                    <input type="number" 
                      value={i===0 ? largo : i===1 ? ancho : alto}
                      onChange={(e) => i===0 ? setLargo(e.target.value) : i===1 ? setAncho(e.target.value) : setAlto(e.target.value)}
                      className={`w-full border-none rounded-xl py-3 px-4 text-slate-800 font-bold focus:ring-2 outline-none ${i===0 ? 'bg-red-50 focus:ring-red-200' : i===1 ? 'bg-green-50 focus:ring-green-200' : 'bg-blue-50 focus:ring-blue-200'}`} 
                      placeholder="0" />
                    <span className={`absolute right-4 top-3 text-sm font-bold pointer-events-none ${i===0 ? 'text-red-300' : i===1 ? 'text-green-300' : 'text-blue-300'}`}>cm</span>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={calcularVolumen} className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mb-8">
              Calcular Capacidad
            </button>
            
            {resultadoVolumen !== null && (
               <div className="bg-blue-600 rounded-4xl p-8 text-white relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                 <svg xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12 22c4.97 0 9-4.03 9-9 0-4.97-9-13-9-13S3 8.03 3 13c0 4.97 4.03 9 9 9z"/>
                 </svg>
                 <div className="relative z-10">
                   <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Volumen Total Estimado</h3>
                   <div className="flex items-baseline gap-2 mb-8">
                     <span className="text-7xl font-black tracking-tighter">{resultadoVolumen.toFixed(1)}</span>
                     <span className="text-3xl font-bold opacity-90">Litros</span>
                   </div>
                   <div className="h-px w-full bg-blue-400/30 mb-6"></div>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                       <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70 mb-1">Grava Necesaria</span>
                       <span className="text-xl font-bold">{resultadoGrava?.toFixed(1)} kg</span>
                     </div>
                     <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                       <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70 mb-1">Calentador</span>
                       <span className="text-xl font-bold">{resultadoCalentador} W</span>
                     </div>
                   </div>
                 </div>
               </div>
            )}
          </div>
          
          <div className="lg:col-span-1">
             <div className="bg-[#fefce8] border border-yellow-100 rounded-4xl p-6 h-fit">
               <h3 className="flex items-center gap-2 font-bold text-[#854d0e] mb-2 text-lg">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 ¿Sabías qué?
               </h3>
               <p className="text-[#a16207] text-sm">El volumen real de agua suele ser un 10-15% menor al calculado debido al grosor del vidrio, la decoración, el sustrato y que no llenamos la pecera hasta el borde.</p>
             </div>
          </div>
        </div>
      )}

      {/* =========================================
          CALCULADORA 2: NIVEL DE CO2 (DINÁMICA)
          ========================================= */}
      {activeTab === 'co2' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          
          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#15803d] mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              Calculadora de CO2
            </h2>
            <div className="h-px w-full bg-slate-100 my-4"></div>
            
            <p className="text-slate-500 mb-8 text-sm">Determina si tus plantas tienen suficiente CO2 y si es seguro para tus peces.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">pH (Acidez)</label>
                <input type="number" step="0.1" value={ph} onChange={(e) => setPh(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-slate-200 outline-none" placeholder="Ej: 7.0" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">KH (Dureza)</label>
                <input type="number" value={kh} onChange={(e) => setKh(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-slate-200 outline-none" placeholder="Ej: 4" />
              </div>
            </div>

            <button onClick={calcularCO2} className="w-full bg-[#16a34a] hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all active:scale-[0.98] mb-8">
              Calcular CO2
            </button>
             
            {/* --- TARJETA DE RESULTADO DINÁMICA --- */}
            {resultadoCO2 !== null && (
               <div className={`${getCO2Config(resultadoCO2).bgCard} ${getCO2Config(resultadoCO2).textColor} rounded-4xl p-8 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 transition-colors`}>
                 
                 {/* Icono de fondo decorativo */}
                 <div className="absolute -bottom-6 -right-6 opacity-20 transform scale-150 rotate-12">
                   {getCO2Config(resultadoCO2).icon}
                 </div>

                 <div className="relative z-10">
                   <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Concentración Estimada</h3>
                   
                   <div className="flex items-baseline gap-2 mb-6">
                     <span className="text-7xl font-black tracking-tighter">{resultadoCO2.toFixed(1)}</span>
                     <span className="text-3xl font-bold opacity-90">ppm</span>
                   </div>

                   {/* Pill Gigante de Estado */}
                   <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl backdrop-blur-md border ${getCO2Config(resultadoCO2).bgPill} ${getCO2Config(resultadoCO2).borderColor}`}>
                      <div className="p-1 bg-white/20 rounded-full">
                          {getCO2Config(resultadoCO2).icon}
                      </div>
                      <span className="font-bold text-xl md:text-2xl tracking-tight">
                        {getCO2Config(resultadoCO2).status}
                      </span>
                   </div>
                 </div>
               </div>
            )}
          </div>

          <div className="lg:col-span-1">
             <div className="bg-[#f0fdf4] border border-green-100 rounded-4xl p-8 h-full">
               <h3 className="flex items-center gap-2 font-bold text-[#14532d] mb-6 text-lg">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" /></svg>
                 Tabla de Referencia
               </h3>
               
               <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <span className="w-3 h-3 bg-yellow-400 rounded-full mt-1.5 shrink-0 shadow-sm"></span>
                    <div>
                      <span className="block font-bold text-[#14532d] text-sm">0 - 15 ppm:</span>
                      <p className="text-[#166534] text-xs leading-relaxed">Insuficiente para plantas exigentes.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <span className="w-3 h-3 bg-green-500 rounded-full mt-1.5 shrink-0 shadow-sm"></span>
                    <div>
                      <span className="block font-bold text-[#14532d] text-sm">15 - 30 ppm:</span>
                      <p className="text-[#166534] text-xs leading-relaxed">Ideal para acuarios plantados.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <span className="w-3 h-3 bg-red-500 rounded-full mt-1.5 shrink-0 shadow-sm"></span>
                    <div>
                      <span className="block font-bold text-[#14532d] text-sm">&gt; 35 ppm:</span>
                      <p className="text-[#166534] text-xs leading-relaxed">Peligroso para los peces (asfixia).</p>
                    </div>
                  </div>
               </div>
             </div>
          </div>
        </div>
      )}

    </div>
  );
}