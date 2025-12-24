'use client';

import { useState } from 'react';
import CrianzaSection from './CrianzaSection'; // Importamos el componente nuevo

export default function TrucosContent() {
  const [activeTab, setActiveTab] = useState('errores');

  // DATOS: LISTA DE ERRORES COMUNES
  const erroresComunes = [
    {
      title: "Lavar el filtro con agua del grifo",
      desc: "El cloro del agua corriente mata a todas las bacterias beneficiosas. ¡El filtro siempre se lava con agua sacada del propio acuario!",
      iconColor: "text-slate-400",
      bgColor: "bg-slate-100",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0 2c-3.14 0-9.2 1.68-10 5.4V21h20v-1.6c-.8-3.72-6.86-5.4-10-5.4z" /><circle cx="9" cy="9" r="1.5" /><circle cx="15" cy="9" r="1.5" /><path d="M8 15h8" /></svg>
    },
    {
      title: "Cambiar el 100% del agua",
      desc: "Esto desestabiliza la química del agua y estresa a los peces. Lo correcto es cambiar un 20-30% semanalmente.",
      iconColor: "text-red-500",
      bgColor: "bg-red-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="4.93" y1="4.93" x2="19.07" y2="19.07" /></svg>
    },
    {
      title: "Las 'Betteras' diminutas",
      desc: "Los Bettas sobreviven en vasos, pero sufren. Necesitan mínimo 10-15 litros, calentador y filtro suave.",
      iconColor: "text-blue-500",
      bgColor: "bg-blue-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
    },
    {
      title: "Comprar peces el mismo día",
      desc: "El acuario necesita 'Ciclarse' durante 3-4 semanas antes de meter vida. Si no, los peces morirán intoxicados.",
      iconColor: "text-amber-500",
      bgColor: "bg-amber-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /></svg>
    },
    {
      title: "Sobrealimentación",
      desc: "Los peces siempre piden comida. Dales solo lo que coman en 2 minutos. La comida sobrante se pudre y es tóxica.",
      iconColor: "text-orange-500",
      bgColor: "bg-orange-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 11V5a4 4 0 0 0-8 0v6" /><path d="M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /><path d="M5 13a4 4 0 0 0 0 8h14a4 4 0 0 0 0-8" /></svg>
    },
    {
      title: "Apagar el filtro por la noche",
      desc: "El filtro es el pulmón y riñón del acuario. Debe funcionar 24/7 sin excepción.",
      iconColor: "text-slate-700",
      bgColor: "bg-slate-200",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 10V5c0-1.7 1.3-3 3-3h1a3 3 0 0 1 3 3v5" /><path d="M11 5h1" /><path d="M7 10v9a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-9" /><path d="M10 16h4" /></svg>
    },
    {
      title: "Mezclar Goldfish con Tropicales",
      desc: "Los Goldfish son de agua fría y sucios. Los tropicales necesitan calor. Son incompatibles.",
      iconColor: "text-cyan-500",
      bgColor: "bg-cyan-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18" /><path d="M8 17a4 4 0 0 1 8 0" /><path d="M8 7a4 4 0 1 0 8 0" /><path d="M3 12h18" /></svg>
    },
    {
      title: "Iluminación 24 Horas",
      desc: "Los peces y plantas necesitan ciclos de luz/oscuridad. Dejar la luz encendida siempre causa estrés y una explosión de algas incontrolable.",
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
    },
    {
      title: "Sustrato Cortante",
      desc: "Peces de fondo como Corydoras necesitan arena. La grava volcánica o piedras afiladas actúan como cuchillas en sus barbillones.",
      iconColor: "text-amber-700",
      bgColor: "bg-amber-100",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20" /><path d="M4 20v-4l4-4 4 4 4-4 4 4v4" /></svg>
    },
    {
      title: "Omitir la Cuarentena",
      desc: "Meter un pez nuevo directo al acuario principal es una ruleta rusa. Si viene enfermo, infectará a todos tus peces sanos en horas.",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">

      {/* --- MENÚ DE TABS --- */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">

        {/* Tab 1: Errores (Rojo) */}
        <button
          onClick={() => setActiveTab('errores')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'errores'
              ? 'bg-[#ef4444] text-white shadow-lg shadow-red-200 scale-105'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Errores Comunes
        </button>

        {/* Tab 2: Filtros (Azul) */}
        <button
          onClick={() => setActiveTab('filtros')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'filtros'
              ? 'bg-[#2563eb] text-white shadow-lg shadow-blue-200 scale-105'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          Filtros Caseros
        </button>

        {/* Tab 3: Crianza (Verde) */}
        <button
          onClick={() => setActiveTab('cria')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === 'cria'
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-105'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Crianza con pocos recursos
        </button>
      </div>

      {/* =========================================
          CONTENIDO: ERRORES COMUNES
          ========================================= */}
      {activeTab === 'errores' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-500">
          {erroresComunes.map((error, index) => (
            <div
              key={index}
              className="group bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex items-start gap-6 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#ef4444] rounded-l-2xl"></div>
              <div className={`shrink-0 mt-1 ${error.bgColor} p-3 rounded-xl transition-colors`}>
                <div className={error.iconColor}>
                  {error.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">
                  {error.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {error.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =========================================
          CONTENIDO: FILTROS CASEROS
          ========================================= */}
      {activeTab === 'filtros' && (
        <div className="space-y-10 animate-in fade-in duration-500">

          {/* Filtro de Esponja */}
          <div className="bg-blue-50/60 rounded-4xl border border-blue-100 overflow-hidden flex flex-col md:flex-row p-8 md:p-12 gap-8 md:gap-12 shadow-sm">
            <div className="md:w-1/3 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-blue-200/50 pb-8 md:pb-0 md:pr-8">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-[#1e3a8a] mb-2">Filtro de Esponja</h3>
              <span className="inline-block bg-green-100 text-green-700 font-bold px-3 py-1 rounded-lg text-sm">
                Costo: ~$2 USD
              </span>
            </div>
            <div className="md:w-2/3 text-slate-700">
              <p className="mb-6 leading-relaxed font-medium">
                El rey de la cría. Seguro para alevines (no los succiona) y excelente filtración biológica. Ideal para Guppys y Gambas.
              </p>
              <div className="mb-6">
                <h4 className="font-bold text-slate-900 mb-2">Materiales:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm md:text-base marker:text-blue-500">
                  <li>Una esponja de poro abierto (sin jabón).</li>
                  <li>Tubo de PVC o plástico rígido (2cm diámetro).</li>
                  <li>Bomba de aire (aireador) y manguera fina.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Instrucciones:</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm md:text-base marker:font-bold marker:text-blue-600">
                  <li>Haz un agujero en la esponja para introducir el tubo de PVC hasta la mitad.</li>
                  <li>Introduce la manguera del aireador por dentro del tubo PVC hasta el fondo.</li>
                  <li>Al encender el aire, las burbujas subirán por el tubo, creando succión a través de la esponja. ¡Listo!</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Filtro de Botella */}
          <div className="bg-orange-50/60 rounded-4xl border border-orange-100 overflow-hidden flex flex-col md:flex-row p-8 md:p-12 gap-8 md:gap-12 shadow-sm">
            <div className="md:w-1/3 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-orange-200/50 pb-8 md:pb-0 md:pr-8">
              <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-orange-600 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-[#7c2d12] mb-2">Filtro de Botella</h3>
              <span className="inline-block bg-green-100 text-green-700 font-bold px-3 py-1 rounded-lg text-sm">
                Costo: ~$0 USD
              </span>
            </div>
            <div className="md:w-2/3 text-slate-700">
              <p className="mb-6 leading-relaxed font-medium">
                Un clásico de emergencia o para acuarios hospital. Utiliza el mismo principio que el de esponja pero con capacidad para material biológico.
              </p>
              <div className="mb-6">
                <h4 className="font-bold text-slate-900 mb-2">Materiales:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm md:text-base marker:text-orange-500">
                  <li>Botella de plástico pequeña (500ml) limpia.</li>
                  <li>Material filtrante: Canutillos cerámicos, perlón (guata) o esponja picada.</li>
                  <li>Bomba de aire.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-2">Instrucciones:</h4>
                <ol className="list-decimal list-inside space-y-2 text-sm md:text-base marker:font-bold marker:text-orange-600">
                  <li>Perfora la base y la mitad inferior de la botella con muchos agujeros pequeños.</li>
                  <li>Llena la botella: Primero canutillos (abajo), luego esponja/perlón (arriba).</li>
                  <li>Introduce la manguera de aire por la boca de la botella hasta el fondo.</li>
                  <li>Sumerge la botella. El aire sale por la boca, succionando agua por los agujeros de la base.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          CONTENIDO: CRIANZA (IMPORTADO)
          ========================================= */}
      {activeTab === 'cria' && (
        <CrianzaSection />
      )}

    </div>
  );
}
