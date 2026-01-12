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
    },
    {
      title: "Limpieza Profunda del Sustrato",
      desc: "Vaciar todo y lavar la grava con jabón o agua hirviendo destruye el ecosistema. El fondo solo se 'sifonea' superficialmente.",
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 10" /><circle cx="12" cy="12" r="10" /></svg>
    },
    {
      title: "Medicar 'por si acaso'",
      desc: "Echar químicos sin un diagnóstico claro estresa a los peces y crea bacterias resistentes. El mejor medicamento es agua limpia.",
      iconColor: "text-pink-600",
      bgColor: "bg-pink-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 15h14.4M4.8 9h14.4M8 2v13M16 2v13M12 2v20" /></svg>
    },
    {
      title: "Manos Sucias en el Agua",
      desc: "Restos de jabón, perfume o cremas son veneno puro. Siempre lávate y enjuágate muy bien solo con agua antes de tocar el acuario.",
      iconColor: "text-blue-400",
      bgColor: "bg-blue-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M6 18V11" /><path d="M18 11a2 2 0 0 1 2 2v3a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-3" /></svg>
    },
    {
      title: "Sol Directo",
      desc: "Poner el acuario frente a una ventana causa picos de temperatura peligrosos y una invasión de algas verdes imposible de controlar.",
      iconColor: "text-rose-500",
      bgColor: "bg-rose-50",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg>
    },
    {
      title: "Adornos Peligrosos",
      desc: "Piedras calizas que alteran el pH, vidrios cortantes o metales que se oxidan. Si no es 'aquarium safe', no va para adentro.",
      iconColor: "text-amber-900",
      bgColor: "bg-amber-100",
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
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
          CONTENIDO: FILTROS CASEROS (MEJORADO)
          ========================================= */}
      {activeTab === 'filtros' && (
        <div className="space-y-16 animate-in fade-in duration-500">

          {/* Introducción y Tabla Comparativa */}
          <section className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl">
            <div className="max-w-3xl mb-12">
              <h2 className="text-3xl font-black text-slate-900 mb-4">Guía de Filtración DIY</h2>
              <p className="text-slate-600 leading-relaxed">
                Fabricar tu propio filtro no solo ahorra dinero, sino que te permite personalizar la filtración según las necesidades exactas de tu acuario. Aquí comparamos los métodos más efectivos:
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-100">
                    <th className="py-4 px-4 text-slate-400 uppercase text-[10px] font-black tracking-widest">Tipo de Filtro</th>
                    <th className="py-4 px-4 text-slate-400 uppercase text-[10px] font-black tracking-widest">Capacidad Biológica</th>
                    <th className="py-4 px-4 text-slate-400 uppercase text-[10px] font-black tracking-widest">Flujo de Agua</th>
                    <th className="py-4 px-4 text-slate-400 uppercase text-[10px] font-black tracking-widest">Dificultad DIY</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 font-medium">
                  <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-blue-600">Esponja</td>
                    <td className="py-4 px-4">⭐⭐⭐⭐⭐</td>
                    <td className="py-4 px-4 text-sm">Lento (Suave)</td>
                    <td className="py-4 px-4 text-xs font-black text-green-500 uppercase">Muy Fácil</td>
                  </tr>
                  <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-orange-600">Botella Interno</td>
                    <td className="py-4 px-4">⭐⭐⭐</td>
                    <td className="py-4 px-4 text-sm">Medio</td>
                    <td className="py-4 px-4 text-xs font-black text-green-500 uppercase">Fácil</td>
                  </tr>
                  <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-indigo-600">Filtro de Techo</td>
                    <td className="py-4 px-4">⭐⭐⭐⭐</td>
                    <td className="py-4 px-4 text-sm">Alto (Cascada)</td>
                    <td className="py-4 px-4 text-xs font-black text-amber-500 uppercase">Intermedio</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-bold text-cyan-600">Esquina</td>
                    <td className="py-4 px-4">⭐⭐</td>
                    <td className="py-4 px-4 text-sm">Bajo</td>
                    <td className="py-4 px-4 text-xs font-black text-green-500 uppercase">Fácil</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 1. Filtro de Esponja */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-lg overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
              <div className="p-8 bg-linear-to-br from-blue-500 to-blue-600 text-white">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-3 py-1 rounded-full">Biological King</span>
                </div>
                <h3 className="text-3xl font-black mb-2">Filtro de Esponja</h3>
                <p className="text-blue-100 text-sm font-medium">El estándar de oro para acuarios de cría y gambas.</p>
              </div>
              <div className="p-8 md:p-10 space-y-8">
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Materiales
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Esponja de poro abierto', 'Tubo PVC (2cm)', 'Bomba de aire', 'Manguera de aire'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Instrucciones
                  </h4>
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">1</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Perfora el centro de la esponja e inserta el tubo PVC (que debe tener pequeños agujeros en la parte que queda dentro).</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">2</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Introduce la manguera de aire hasta el fondo del tubo PVC.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">3</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Al encender el aire, las burbujas suben creando el efecto Venturi que succiona agua por la esponja.</p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* 2. Filtro de Techo (DIY Over-the-Top) */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-lg overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
              <div className="p-8 bg-linear-to-br from-indigo-500 to-indigo-600 text-white">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-3 py-1 rounded-full">High Power</span>
                </div>
                <h3 className="text-3xl font-black mb-2">Filtro de Techo</h3>
                <p className="text-indigo-100 text-sm font-medium">Máxima oxigenación y capacidad de filtración mecánica.</p>
              </div>
              <div className="p-8 md:p-10 space-y-8">
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Materiales
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Canaleta o tapper largo', 'Bomba de agua sumergible', 'Perlón y canutillos', 'Tubería de retorno'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full"></span> Instrucciones
                  </h4>
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">1</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Coloca el recipiente sobre el acuario. Haz un agujero de salida en un extremo.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">2</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Crea capas: abajo material biológico, arriba perlón/guata para la basura.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">3</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Conecta la bomba de agua para que suba el agua al recipiente. El retorno cae por gravedad.</p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* 3. Filtro de Botella mejorado */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-lg overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
              <div className="p-8 bg-linear-to-br from-orange-500 to-orange-600 text-white">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-3 py-1 rounded-full">Emergency Pro</span>
                </div>
                <h3 className="text-3xl font-black mb-2">Filtro de Botella</h3>
                <p className="text-orange-100 text-sm font-medium">El salvavidas para acuarios hospital o emergencias.</p>
              </div>
              <div className="p-8 md:p-10 space-y-8">
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span> Materiales
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Botella PET vacía', 'Material poroso', 'Perlón/Guata', 'Manguera y aireador'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span> Instrucciones
                  </h4>
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">1</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Corta la parte superior de la botella e inviértela (cuello hacia abajo) o haz agujeros en la base.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">2</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Rellena con materiales en orden (perlón arriba, biológico abajo).</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">3</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Introduce el flujo de aire al fondo. El agua entrará por abajo y saldrá limpia por arriba.</p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>

            {/* 4. Filtro de Esquina (Corner Filter) */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-lg overflow-hidden flex flex-col group hover:shadow-2xl transition-all duration-500">
              <div className="p-8 bg-linear-to-br from-cyan-500 to-cyan-600 text-white">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-3 py-1 rounded-full">Compact Stealth</span>
                </div>
                <h3 className="text-3xl font-black mb-2">Filtro de Esquina</h3>
                <p className="text-cyan-100 text-sm font-medium">Discreto y eficiente para betteras o acuarios pequeños.</p>
              </div>
              <div className="p-8 md:p-10 space-y-8">
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full"></span> Materiales
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {['Recipiente triangular', 'Esponja a medida', 'Grava volcánica', 'Difusor de aire'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600 font-medium">
                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 font-black text-slate-900 uppercase text-xs tracking-widest mb-4">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full"></span> Instrucciones
                  </h4>
                  <ol className="space-y-4">
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">1</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Usa un envase que encaje en el rincón del acuario. Agujerea la tapa.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">2</span>
                      <p className="text-sm text-slate-600 leading-relaxed">Pon el difusor en la base y cubre con grava y luego esponja.</p>
                    </li>
                    <li className="flex gap-4">
                      <span className="shrink-0 w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">3</span>
                      <p className="text-sm text-slate-600 leading-relaxed">El aire crea una corriente ascendente que limpia el agua de la esquina.</p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Sección de Seguridad y Materiales */}
          <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.268 17c-.77 1.333.192 3 1.732 3z" /></svg>
                  Seguridad y Toxicidad
                </div>
                <h3 className="text-4xl font-black mb-6 leading-tight">Cuidado con lo que metes al agua</h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  No todos los plásticos o esponjas son aptos. Algunos liberan químicos que envenenarán a tus peces en pocos días.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-bold text-red-400 mb-1">Evitar</h5>
                    <p className="text-xs text-slate-500">Esponjas de cocina con antifúngicos o jabón.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <h5 className="font-bold text-red-400 mb-1">Prohibido</h5>
                    <p className="text-xs text-slate-500">Pegamentos con solventes no cianoacrilatos.</p>
                  </div>
                </div>
              </div>
              <div className="md:w-1/2 p-8 bg-white/5 rounded-[2rem] border border-white/10">
                <h4 className="font-bold text-xl mb-6">Lista de Materiales Seguros:</h4>
                <ul className="space-y-4">
                  {[
                    { t: 'PVC Grado Alimentario', d: 'Tubos grises o blancos estándar.' },
                    { t: 'Cianoacrilato (Super Glue)', d: 'Seguro una vez seco (solo en gel).' },
                    { t: 'Botellas PET (1 y 2)', d: 'Refrescos y agua mineral son seguros.' },
                    { t: 'Esponjas de Poliuterano', d: 'Sin colorantes ni aditivos químicos.' },
                    { t: 'Relleno de Cojín (Perlón)', d: '100% poliéster sin tratar.' }
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="w-6 h-6 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <div>
                        <p className="font-bold text-sm">{item.t}</p>
                        <p className="text-xs text-slate-500 leading-relaxed">{item.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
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
