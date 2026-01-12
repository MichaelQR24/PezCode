'use client';

import { useState } from 'react';
import { calculateVolume, calculateGravel, calculateHeaterPower, calculateCO2, calculateBioLoad } from '@/lib/calculatorUtils';
import { GraduationCap, FlaskConical, AlertTriangle, Users, Droplets, Activity, CheckCircle2 } from 'lucide-react';

export default function CalculadorasContent() {
  const [activeTab, setActiveTab] = useState('volumen'); // 'volumen' | 'co2'

  // --- ESTADOS: VOLUMEN ---
  const [largo, setLargo] = useState('');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [resultadoVolumen, setResultadoVolumen] = useState<number | null>(null);
  const [resultadoGrava, setResultadoGrava] = useState<number | null>(null);
  const [resultadoCalentador, setResultadoCalentador] = useState<number | null>(null);

  const [ph, setPh] = useState('');
  const [kh, setKh] = useState('');
  const [resultadoCO2, setResultadoCO2] = useState<number | null>(null);

  // --- ESTADOS: CARGA BIOLÓGICA ---
  const [pecesPequenos, setPecesPequenos] = useState('0');
  const [pecesMedianos, setPecesMedianos] = useState('0');
  const [pecesGrandes, setPecesGrandes] = useState('0');
  const [volumenCarga, setVolumenCarga] = useState('');
  const [resultadoCarga, setResultadoCarga] = useState<number | null>(null);

  // CÁLCULO VOLUMEN
  const calcularVolumen = () => {
    const l = Number(largo);
    const a = Number(ancho);
    const h = Number(alto);

    if (l > 0 && a > 0 && h > 0) {
      const vol = calculateVolume(l, a, h);
      setResultadoVolumen(vol);
      setResultadoGrava(calculateGravel(l, a));
      setResultadoCalentador(calculateHeaterPower(vol));
    }
  };

  const calcularCO2 = () => {
    const phVal = Number(ph);
    const khVal = Number(kh);
    if (phVal > 0 && khVal > 0) {
      setResultadoCO2(calculateCO2(phVal, khVal));
    }
  };

  // CÁLCULO CARGA BIOLÓGICA
  const calcularCarga = () => {
    const vol = Number(volumenCarga) || resultadoVolumen || 0;
    const s = Number(pecesPequenos);
    const m = Number(pecesMedianos);
    const l = Number(pecesGrandes);

    if (vol > 0) {
      setResultadoCarga(calculateBioLoad(s, m, l, vol));
    }
  };

  // --- CONFIGURACIÓN DE ESTILOS DINÁMICOS PARA CO2 ---
  const getCO2Config = (value: number) => {
    if (value < 15) {
      return {
        status: "Bajo (Poco crecimiento)",
        bgCard: "bg-yellow-400",
        bgPill: "bg-yellow-500/20",
        textColor: "text-yellow-900",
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
        bgCard: "bg-[#16a34a]",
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
      <div className="flex flex-wrap justify-center gap-6 mb-16">
        <button
          onClick={() => setActiveTab('volumen')}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'volumen'
            ? 'bg-blue-600 text-white shadow-blue-500/40 scale-105 border-b-4 border-blue-800'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          Cálculo de litros en tu pecera
        </button>

        <button
          onClick={() => setActiveTab('co2')}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'co2'
            ? 'bg-emerald-600 text-white shadow-emerald-500/40 scale-105 border-b-4 border-emerald-800'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          Ecosistema CO2
        </button>

        <button
          onClick={() => {
            setActiveTab('poblacion');
            if (resultadoVolumen) setVolumenCarga(resultadoVolumen.toString());
          }}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'poblacion'
            ? 'bg-blue-900 text-white shadow-blue-500/40 scale-105 border-b-4 border-slate-950'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          <Users size={20} />
          Carga Biológica
        </button>
      </div>

      {/* =========================================
          CALCULADORA 1: VOLUMEN (AZUL)
          ========================================= */}
      {activeTab === 'volumen' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#1e3a8a] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
              Dimensiones del Tanque
            </h2>

            {/* Diagrama SVG */}
            <div className="glass rounded-[2.5rem] p-10 mb-10 flex justify-center items-center h-72 border-white/60 relative overflow-hidden shadow-inner">
              {/* Depth light effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-blue-400/50 to-transparent"></div>

              <svg width="300" height="200" viewBox="0 0 300 200" className="drop-shadow-2xl relative z-10 transition-transform duration-700 hover:scale-110">
                <path d="M100 60 L200 60 L200 140 L100 140 Z" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <path d="M100 60 L140 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <path d="M200 60 L240 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <rect x="80" y="70" width="140" height="90" fill="url(#liquidGradient)" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M80 70 L130 40 L270 40 L220 70 Z" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M220 70 L220 160" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M220 160 L270 130 L270 40" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                <line x1="60" y1="70" x2="60" y2="160" stroke="#1e3a8a" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="35" y="120" fill="#1e3a8a" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Alto</text>
                <line x1="80" y1="180" x2="220" y2="180" stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="135" y="195" fill="#ef4444" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Largo</text>
                <line x1="230" y1="160" x2="280" y2="130" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="250" y="175" fill="#16a34a" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Ancho</text>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#64748b" /></marker>
                  <linearGradient id="liquidGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dbeafe" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {['Largo', 'Ancho', 'Alto'].map((label, i) => (
                <div key={label}>
                  <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${i === 0 ? 'text-red-500' : i === 1 ? 'text-green-600' : 'text-blue-600'}`}>{label} (cm)</label>
                  <div className="relative">
                    <input type="number"
                      value={i === 0 ? largo : i === 1 ? ancho : alto}
                      onChange={(e) => i === 0 ? setLargo(e.target.value) : i === 1 ? setAncho(e.target.value) : setAlto(e.target.value)}
                      className={`w-full border-none rounded-xl py-3 px-4 text-slate-800 font-bold focus:ring-2 outline-none ${i === 0 ? 'bg-red-50 focus:ring-red-200' : i === 1 ? 'bg-green-50 focus:ring-green-200' : 'bg-blue-50 focus:ring-blue-200'}`}
                      placeholder="0" />
                    <span className={`absolute right-4 top-3 text-sm font-bold pointer-events-none ${i === 0 ? 'text-red-300' : i === 1 ? 'text-green-300' : 'text-blue-300'}`}>cm</span>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={calcularVolumen} className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mb-8">
              Calcular Capacidad
            </button>

            {resultadoVolumen !== null && (
              <div className="bg-blue-600 rounded-4xl p-8 text-white relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 mb-12">
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c4.97 0 9-4.03 9-9 0-4.97-9-13-9-13S3 8.03 3 13c0 4.97 4.03 9 9 9z" />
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

            {/* --- SECCIÓN EDUCATIVA VOLUMEN --- */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <GraduationCap className="text-blue-600" size={28} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">Guía: Cómo calcular los litros de una pecera</h2>
              </div>

              <div className="prose prose-blue max-w-none text-slate-600 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center mb-3">
                    <FlaskConical className="mr-2 text-purple-500" size={20} />
                    1. La fórmula del volumen bruto
                  </h3>
                  <p className="leading-relaxed">
                    Para saber cuántos litros tiene tu acuario de forma rápida, debes medir el largo, ancho y alto en centímetros. La fórmula matemática es sencilla:
                    <span className="block bg-slate-100 p-3 rounded-lg font-mono text-center my-2 border border-slate-200">
                      (Largo × Ancho × Alto) ÷ 1000 = Litros Brutos
                    </span>
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">2. ¿Por qué el litraje neto es más importante?</h3>
                  <p className="leading-relaxed">
                    El <strong>volumen bruto</strong> es el espacio total del cristal, pero tus peces no nadan en cristal. El <strong>volumen neto</strong> es el agua real tras descontar:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Grosor del vidrio (generalmente resta 1-2 litros).</li>
                    <li>Sustrato y grava (pueden ocupar hasta el 15% del volumen).</li>
                    <li>Rocas, troncos y filtros.</li>
                  </ul>
                  <p className="mt-2 italic">Nuestra calculadora te ayuda a estimar estas variables automáticamente.</p>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mt-6 shadow-sm">
                  <h3 className="font-bold text-blue-900 mb-4 text-xl">Preguntas Frecuentes (FAQ)</h3>
                  <div className="space-y-4">
                    <details className="group border-b border-blue-200 pb-3">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-blue-800">
                        ¿Cómo calculo el peso total del acuario lleno?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <p className="text-sm mt-2 text-blue-700">Multiplica los litros totales por 1.1 o 1.2 (considerando el peso del vidrio y la grava). Por ejemplo, un acuario de 100L pesará aproximadamente entre 110kg y 125kg.</p>
                    </details>
                    <details className="group border-b border-blue-200 pb-3">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-blue-800">
                        ¿Cuánta grava necesito por litro?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <p className="text-sm mt-2 text-blue-700">Normalmente se recomienda una capa de 3 a 5 cm. Nuestra calculadora estima el peso en kg basándose en el área de la base para que no compres de más.</p>
                    </details>
                    <details className="group">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center text-blue-800">
                        ¿Qué potencia de calentador es ideal?
                        <span className="group-open:rotate-180 transition-transform">▼</span>
                      </summary>
                      <p className="text-sm mt-2 text-blue-700">La regla estándar es 1 vatio (W) por cada litro de agua. Si vives en un lugar muy frío, podrías necesitar 1.5W por litro.</p>
                    </details>
                  </div>
                </div>
              </div>
            </div>
            {/* ------------------------------------------- */}

          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#fefce8] border border-yellow-100 rounded-4xl p-6 h-fit sticky top-24">
              <h3 className="flex items-center gap-2 font-bold text-[#854d0e] mb-2 text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                ¿Sabías qué?
              </h3>
              <p className="text-[#a16207] text-sm leading-relaxed">
                El volumen real de agua suele ser un <strong>10-15% menor</strong> al calculado debido al grosor del vidrio, la decoración, el sustrato y que no llenamos la pecera hasta el borde.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          CALCULADORA 2: NIVEL DE CO2 (DINÁMICA)
          ========================================= */}
      {activeTab === 'co2' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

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
              <div className={`${getCO2Config(resultadoCO2).bgCard} ${getCO2Config(resultadoCO2).textColor} rounded-4xl p-8 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 transition-colors mb-12`}>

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

            {/* --- SECCIÓN EDUCATIVA CO2 --- */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  <GraduationCap className="text-green-600" size={28} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">Entendiendo la Química del CO2</h2>
              </div>

              <div className="prose prose-green max-w-none text-slate-600">
                <h3 className="text-lg font-bold text-slate-800 flex items-center mb-3">
                  <FlaskConical className="mr-2 text-blue-500" size={20} />
                  La relación pH / KH
                </h3>
                <p className="mb-4 leading-relaxed">
                  El CO2 (Dióxido de Carbono) es un ácido débil. Cuando se disuelve en el agua, acidifica el medio, reduciendo el pH.
                  Sin embargo, el KH (Dureza de Carbonatos) actúa como un &quot;tampón&quot; o buffer que resiste estos cambios.
                </p>
                <p className="mb-6 leading-relaxed">
                  Esta calculadora utiliza la relación matemática fija entre estos tres valores. Si conoces dos (pH y KH), puedes calcular matemáticamente el tercero (CO2).
                </p>

                <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">¿Por qué es vital para las plantas?</h3>
                <p className="mb-4 leading-relaxed">
                  El carbono es el &quot;ladrillo&quot; principal con el que las plantas construyen sus tejidos. Sin suficiente CO2, las plantas no pueden realizar la fotosíntesis correctamente, dejando de consumir nutrientes y dando paso a las temidas <strong>algas</strong>.
                </p>

                <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100 mt-6">
                  <h4 className="font-bold text-yellow-900 mb-2 flex items-center gap-2">
                    <AlertTriangle size={20} className="text-yellow-600" />
                    ¡Cuidado con los falsos positivos!
                  </h4>
                  <p className="text-sm text-yellow-800 leading-relaxed">
                    Esta tabla asume que la <strong>única</strong> fuente de acidez en tu acuario es el CO2.
                    Si usas sustratos nutritivos (tipo Amazonia), turba o troncos que bajan el pH, el cálculo mostrará más CO2 del que realmente hay.
                    En esos casos, usa un <strong>Drop Checker</strong> (test permanente de color) para confirmar.
                  </p>
                </div>
              </div>
            </div>
            {/* ----------------------------------------- */}

          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#f0fdf4] border border-green-100 rounded-4xl p-8 h-full sticky top-24">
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

      {/* =========================================
          CALCULADORA 3: CARGA BIOLÓGICA (POP)
          ========================================= */}
      {activeTab === 'poblacion' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-blue-950 mb-2">
              <Users className="text-blue-900" size={24} />
              Calculadora de Población
            </h2>
            <div className="h-px w-full bg-slate-100 my-4"></div>
            <p className="text-slate-500 mb-8 text-sm">Asegura que tus peces tengan el espacio y la calidad de agua necesarios para prosperar.</p>

            <div className="space-y-8">
              {/* Volumen del Tanque */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Droplets size={14} className="text-blue-500" /> Volumen de Agua Real (Litros)
                </label>
                <input
                  type="number"
                  value={volumenCarga}
                  onChange={(e) => setVolumenCarga(e.target.value)}
                  className="w-full bg-blue-50/50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-blue-100 outline-none"
                  placeholder={resultadoVolumen ? `${resultadoVolumen.toFixed(1)} (Calculado)` : "Ej: 100"}
                />
              </div>

              {/* Selección de Peces */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">Peces Pequeños (1-3cm)</label>
                  <input type="number" value={pecesPequenos} onChange={(e) => setPecesPequenos(e.target.value)} className="w-full bg-emerald-50/50 border-none rounded-xl py-3 px-4 text-emerald-900 font-bold focus:ring-2 focus:ring-emerald-100 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Peces Medianos (4-8cm)</label>
                  <input type="number" value={pecesMedianos} onChange={(e) => setPecesMedianos(e.target.value)} className="w-full bg-blue-50/50 border-none rounded-xl py-3 px-4 text-blue-900 font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">Peces Grandes (10cm+)</label>
                  <input type="number" value={pecesGrandes} onChange={(e) => setPecesGrandes(e.target.value)} className="w-full bg-indigo-50/50 border-none rounded-xl py-3 px-4 text-indigo-900 font-bold focus:ring-2 focus:ring-indigo-100 outline-none" />
                </div>
              </div>

              <button onClick={calcularCarga} className="w-full bg-blue-950 hover:bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]">
                Calcular Carga Biológica
              </button>
            </div>

            {/* --- MEDIDOR DE ESTRÉS DINÁMICO --- */}
            {resultadoCarga !== null && (
              <div className="mt-12 bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 shadow-inner">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Carga Biológica del Sistema</h3>
                    <p className={`text-3xl font-black tracking-tighter ${resultadoCarga > 100 ? 'text-rose-600' : resultadoCarga > 80 ? 'text-amber-500' : 'text-emerald-600'}`}>
                      {resultadoCarga.toFixed(1)}% <span className="text-sm font-bold opacity-60">Capacidad</span>
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${resultadoCarga > 100 ? 'bg-rose-100 text-rose-600' : resultadoCarga > 80 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {resultadoCarga > 100 ? '¡Sobrepoblado!' : resultadoCarga > 80 ? 'Aviso de Carga' : 'Sistema Estable'}
                  </div>
                </div>

                {/* Barra de Progreso Stacked */}
                <div className="h-6 w-full bg-white rounded-full overflow-hidden border border-slate-200 p-1 mb-10 shadow-inner">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out shadow-lg ${resultadoCarga > 100 ? 'bg-rose-500 shadow-rose-200' : resultadoCarga > 80 ? 'bg-amber-400 shadow-amber-100' : 'bg-emerald-500 shadow-emerald-100'}`}
                    style={{ width: `${Math.min(resultadoCarga, 100)}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-800 text-sm mb-2">Recomendación Directa</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {resultadoCarga > 100
                        ? "Tu ecosistema está saturado. Necesitas un filtro sobredimensionado, cambios de agua del 50% semanal y, idealmente, mover algunos peces a otro acuario."
                        : resultadoCarga > 80
                          ? "Te acercas al límite de seguridad. No introduzcas más peces y asegúrate de tener una oxigenación excelente."
                          : "Tu acuario tiene una carga saludable. Los peces tienen espacio para nadar y la biología del filtro debería ser estable."}
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-800 text-sm mb-2">Exigencia de Filtrado</h4>
                    <div className="flex gap-2 mt-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className={`h-2 grow rounded-full ${star <= (resultadoCarga / 20) ? (resultadoCarga > 100 ? 'bg-rose-500' : 'bg-blue-600') : 'bg-slate-100'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* --- NUEVA SECCIÓN: DETALLES DEL POR QUÉ --- */}
                <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm">
                  <h4 className="font-black text-slate-900 text-lg mb-6 flex items-center gap-2">
                    <Activity size={20} className="text-blue-500" />
                    Análisis del Ecosistema
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* ¿Por qué NO más peces? */}
                    <div className="space-y-4">
                      <p className="text-xs font-black uppercase tracking-widest text-rose-500">¿Por qué NO añadir más?</p>
                      <ul className="space-y-3">
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-rose-400 shrink-0 mt-0.5" />
                          <span><strong>Estrés de Oxígeno:</strong> A mayor población, menor disponibilidad de O2 disuelto, obligando a los peces a respirar más rápido.</span>
                        </li>
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-rose-400 shrink-0 mt-0.5" />
                          <span><strong>Territorialidad:</strong> Cada pez necesita un &quot;espacio vital&quot;. Sin él, los niveles de cortisol suben, afectando su sistema inmune.</span>
                        </li>
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-rose-400 shrink-0 mt-0.5" />
                          <span><strong>Picos Tóxicos:</strong> Un acuario al límite no tiene margen de error si el filtro falla o te excedes con la comida.</span>
                        </li>
                      </ul>
                    </div>

                    {/* ¿Por qué SÍ más peces? (o por qué mantener salud) */}
                    <div className="space-y-4">
                      <p className="text-xs font-black uppercase tracking-widest text-emerald-600">
                        {resultadoCarga < 80 ? "¿Por qué SÍ podrías añadir?" : "¿Cómo mantener este balance?"}
                      </p>
                      <ul className="space-y-3">
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span><strong>Capacidad Biológica:</strong> {resultadoCarga < 80 ? "Tu colonia bacteriana actual puede digerir más amoníaco gradualmente." : "Tu colonia está en equilibrio perfecto con los desechos actuales."}</span>
                        </li>
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span><strong>Nado Libre:</strong> {resultadoCarga < 80 ? "Hay zonas del tanque sin colonizar que permitirían el flujo de una nueva especie compatible." : "El espacio actual permite comportamientos sociales naturales sin agresión."}</span>
                        </li>
                        <li className="flex gap-3 text-xs text-slate-600 leading-relaxed">
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span><strong>Estabilidad Térmica:</strong> Menos carga acumulada significa que el agua tardará más en verse afectada por cambios químicos bruscos.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#eff6ff] border border-blue-100 rounded-4xl p-8 h-fit sticky top-24">
              <h3 className="flex items-center gap-2 font-bold text-blue-900 mb-6 text-lg">
                <AlertTriangle className="text-blue-800" size={20} />
                Reglas de Oro
              </h3>
              <div className="space-y-6 text-sm">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-blue-200/50">
                  <p className="text-blue-900 font-bold mb-1">Crecimiento Final</p>
                  <p className="text-blue-700 text-xs">Calcula siempre basado en el tamaño ADULTO del pez. Un Óscar bebé mide 4cm, pero llegará a los 30cm.</p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-blue-200/50">
                  <p className="text-blue-900 font-bold mb-1">Carga Biológica</p>
                  <p className="text-blue-700 text-xs">Más peces = más amoníaco. Si pasas del 100%, tu filtro debe mover al menos 8-10 veces el volumen total por hora.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
