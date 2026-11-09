import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import WaterBackground from '@/components/WaterBackground';
import WaveSeparator from '@/components/WaveSeparator';
import FishOfTheDayCard from '@/components/FishOfTheDayCard';
import { getAllFish } from '@/lib/fishService';
import fishBackupData from '@/scripts/fish-data-backup.json';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Pezcode - Acuariofilia Inteligente, Atlas y Cuidados de Peces',
  description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, parámetros acuáticos y acuarios plantados.',
  alternates: {
    canonical: 'https://pezcode.me/',
  },
  openGraph: {
    title: 'Pezcode - Acuariofilia Inteligente, Atlas y Cuidados de Peces',
    description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, parámetros acuáticos y acuarios plantados.',
    url: 'https://pezcode.me',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pezcode - Acuariofilia Inteligente, Atlas y Cuidados de Peces',
    description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, parámetros acuáticos y acuarios plantados.',
  },
};

export default async function HomePage() {
  const allFish = await getAllFish();
  const backupCount = (fishBackupData as { id?: string }[]).filter((f) => Boolean(f?.id)).length;
  const speciesCount = allFish.length > 0 ? allFish.length : backupCount;
  return (
    <div className="relative min-h-screen font-sans selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <Breadcrumbs />

      {/* =========================================
          SECCIÓN 1: HERO
          ========================================= */}
      <section className="relative w-full pt-16 sm:pt-20 md:pt-20 lg:pt-22 pb-6 sm:pb-8 md:pb-10 px-3 sm:px-4 overflow-hidden flex items-center justify-center">
        {/* Deep Ocean Liquid Background */}
        <div className="absolute inset-0 bg-[#020617] -z-10 overflow-hidden">
          {/* Base Gradient Layer */}
          <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617]"></div>

          {/* Caustics Light Rays Layer */}
          <div className="absolute inset-[-50%] opacity-30 mix-blend-screen pointer-events-none transition-opacity duration-1000"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, white 0%, transparent 2%),
                                radial-gradient(circle at 20% 30%, white 0%, transparent 4%),
                                radial-gradient(circle at 80% 40%, white 0%, transparent 3%),
                                radial-gradient(circle at 40% 70%, white 0%, transparent 5%),
                                radial-gradient(circle at 70% 80%, white 0%, transparent 4%)`,
              filter: 'blur(35px)',
              animation: 'caustics 20s ease-in-out infinite'
            }}>
          </div>

          {/* Depth Clouds */}
          <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px] animate-float opacity-30 pointer-events-none"></div>
          <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-float-slow opacity-20 pointer-events-none"></div>

          {/* Vignette */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_0%,rgba(2,6,23,0.8)_100%]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto py-1 sm:py-2 md:py-3">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl mb-2 sm:mb-3 md:mb-4 shadow-2xl transition-transform hover:scale-105 duration-500">
            <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span className="text-cyan-100/80 font-semibold text-[9px] sm:text-xs md:text-sm tracking-[0.2em] uppercase">
              Plataforma de Divulgación Acuariófila
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-1.5 sm:mb-2 md:mb-3 tracking-tighter leading-none select-none">
            <span className="bg-clip-text text-transparent bg-linear-to-b from-white via-white to-white/40 drop-shadow-[0_20px_50px_rgba(34,211,238,0.2)]">
              Pezcode
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-blue-100/70 max-w-2xl mb-2 sm:mb-3 md:mb-4 leading-snug sm:leading-relaxed font-normal tracking-tight">
            Evoluciona tu pasión. Herramientas y rigor técnico para el cuidado de <span className="text-white font-semibold relative inline-block mx-1">
              especies exóticas
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-500/50 blur-[1px]"></span>
            </span> y ecosistemas plantados.
          </p>

          {/* Tarjeta destacada de invitación al Atlas */}
          <div className="w-full max-w-2xl mx-auto mb-2 sm:mb-3 md:mb-4 p-3 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.07] border border-white/20 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] transition-all hover:border-cyan-400/40 text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-700"></div>
            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[9px] sm:text-xs font-bold tracking-widest uppercase mb-1 sm:mb-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Enciclopedia de Especies
              </span>
              <h2 className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-extrabold text-white tracking-tight mb-1 sm:mb-1.5 text-center">
                ¿Quieres conocer las especies de nuestro Atlas?
              </h2>
              <p className="text-[11px] sm:text-xs md:text-sm text-blue-100/80 max-w-xl mx-auto mb-2 sm:mb-3 leading-normal sm:leading-relaxed text-center">
                Explora nuestras {speciesCount} especies de peces e invertebrados acuáticos, descubre sus características, cuidados, alimentación, parámetros del agua y compatibilidad para aprender a mantener un acuario saludable.
              </p>
              <Link href="/atlas" className="group/btn relative inline-flex items-center justify-center gap-2 sm:gap-3 bg-linear-to-r from-cyan-400 to-blue-500 text-slate-950 font-black min-h-[44px] sm:min-h-[48px] py-2.5 sm:py-3 px-5 sm:px-7 md:px-8 rounded-xl sm:rounded-2xl shadow-[0_12px_30px_-5px_rgba(34,211,238,0.4)] transition-all hover:scale-105 active:scale-95 text-xs sm:text-sm md:text-base">
                <span>Explorar Atlas completo</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-950 transition-transform group-hover/btn:translate-x-1">
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 md:gap-6 w-full justify-center items-center">
            <Link
              href="/compatibilidad"
              className="group relative flex items-center justify-center gap-3 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold py-2 sm:py-3 md:py-3.5 px-5 sm:px-8 rounded-xl sm:rounded-2xl backdrop-blur-xl transition-all shadow-lg hover:border-cyan-400/40 text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z" /></svg>
              <span>Laboratorio de Convivencia</span>
            </Link>

            <Link
              href="/calculadoras"
              className="group relative flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 font-medium py-2 sm:py-3 md:py-3.5 px-5 sm:px-8 rounded-xl sm:rounded-2xl backdrop-blur-xl transition-all shadow-lg text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-300"><rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" /><path d="M12 14h.01" /><path d="M8 14h.01" /><path d="M12 18h.01" /><path d="M8 18h.01" /></svg>
              <span>Calculadoras Técnicas</span>
            </Link>
          </div>
        </div>
        <WaveSeparator position="bottom" className="absolute bottom-0 left-0" color="#f8fafc" />
      </section>

      {/* =========================================
          CONTENEDOR PRINCIPAL
          ========================================= */}
      <main className="max-w-6xl mx-auto px-4 relative z-30 mt-8 md:mt-12">

        <FishOfTheDayCard />

        {/* --- GRID DE FUNCIONALIDADES (GLASS CARDS) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24">

          <Link href="/calculadoras" className="group glass p-12 rounded-[3rem] shadow-xl hover:shadow-blue-500/20 hover:-translate-y-2 transition-all duration-700 border-white/60 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-blue-500/10 rounded-3xl flex items-center justify-center mb-10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6 shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Química Pro</h3>
            <p className="text-slate-500 leading-relaxed font-medium">Calcula parámetros técnicos para mantener el equilibrio <span className="text-blue-600">perfecto</span>.</p>
          </Link>

          <Link href="/aprende" className="group glass p-12 rounded-[3rem] shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 transition-all duration-700 border-white/60 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center mb-10 text-cyan-500 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-500 group-hover:-rotate-6 shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Biblioteca</h3>
            <p className="text-slate-500 leading-relaxed font-medium">Guías técnicas basadas en literatura científica para acompañarte desde los fundamentos hasta el mantenimiento <span className="text-cyan-600 font-bold">avanzado</span>.</p>
          </Link>

          <Link href="/compatibilidad" className="group glass p-12 rounded-[3rem] shadow-xl hover:shadow-emerald-500/20 hover:-translate-y-2 transition-all duration-700 border-white/60 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mb-10 text-emerald-500 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6 shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Convivencia</h3>
            <p className="text-slate-500 leading-relaxed font-medium">Matriz de compatibilidad basada en requerimientos fisicoquímicos y etología para prevenir conflictos en tu <span className="text-emerald-600 font-bold">acuario</span>.</p>
          </Link>

        </div>

        {/* --- SECCIÓN DE CONFIANZA --- */}
        <div className="glass rounded-[4rem] p-12 md:p-24 mb-32 border-white/60 relative overflow-hidden text-center shadow-2xl">
          {/* Background sparkle for depth */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none"></div>

          <div className="relative z-10 mb-20">
            <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">
              <span className="bg-clip-text text-transparent bg-linear-to-r from-slate-900 via-slate-700 to-slate-900">
                Ciencia y Bienestar
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-xl md:text-2xl leading-relaxed tracking-tight">
              En Pezcode, la precisión técnica es <span className="text-blue-600 font-bold uppercase underline decoration-blue-200">innegociable</span>. Estandarizamos el hobby con rigor científico.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 text-emerald-500 group-hover:scale-110 transition-transform shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-slate-800 mb-3 tracking-tight">Datos Verificados</h3>
              <p className="text-slate-500 text-sm">Información contrastada con bases ictiológicas y literatura zoológica.</p>
            </div>

            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 transition-transform shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-slate-800 mb-3 tracking-tight">Fuentes Científicas</h3>
              <p className="text-slate-500 text-sm">Basado en FishBase y el Baensch Atlas.</p>
            </div>

            <div className="flex flex-col items-center group">
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 text-amber-500 group-hover:scale-110 transition-transform shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-slate-800 mb-3 tracking-tight">Ética Acuariófila</h3>
              <p className="text-slate-500 text-sm">Priorizamos la vida animal sobre la estética.</p>
            </div>
          </div>
        </div>

        {/* --- SECCIÓN DE BIBLIOTECA DESTACADA --- */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Conocimiento <span className="text-blue-600">Experto</span></h2>
              <p className="text-slate-500 text-lg font-medium">No somos solo una base de datos. Somos una escuela para acuaristas que buscan la excelencia técnica.</p>
            </div>
            <Link href="/aprende" className="group flex items-center gap-2 text-blue-600 font-black text-sm uppercase tracking-[0.2em] hover:text-blue-800 transition-colors">
              Ver biblioteca completa <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Link href="/aprende/ciclado" className="group relative overflow-hidden rounded-[3rem] bg-white border border-slate-100 p-10 shadow-xl hover:shadow-blue-500/10 transition-all flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-32 shrink-0 bg-emerald-50 rounded-[2rem] flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56" /><path d="M22 10V4h-6" /><path d="M22 4 15 11" /></svg>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2 block">Guía Vital</span>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Ciclado del Acuario</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">Aprende a cultivar billones de bacterias beneficiosas para transformar los desechos tóxicos en agua segura. Un acuario sin ciclar mata peces en días.</p>
                <span className="text-blue-600 font-bold text-xs">Leer más de 1,200 palabras →</span>
              </div>
            </Link>

            <Link href="/aprende/filtracion" className="group relative overflow-hidden rounded-[3rem] bg-white border border-slate-100 p-10 shadow-xl hover:shadow-blue-500/10 transition-all flex flex-col md:flex-row gap-8 items-center">
              <div className="w-32 h-32 shrink-0 bg-blue-50 rounded-[2rem] flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 3.33-2 3.33s2.07-.5 3.33-2c1.26-1.5 3.33-2 3.33-2s-2.07.5-3.33 2Z" /><path d="m9 15 3-3" /><path d="m15 9 3-3" /><path d="M17.8 13.9 18 14l.2.1c1.5 1.3 3.33-2 3.33-2s-3.3-1.83-2-3.33c.1-.1.2-.2.3-.3" /><path d="m15.5 13-1-1" /><path d="m12 9.5-1-1" /><path d="M13.9 17.8 14 18l.1.2c1.3 1.5-2 3.33-2 3.33s-1.83-3.3-3.33-2c-.1-.1-.2-.2-.3-.3" /><path d="M10 6.5C8.33 4.83 6 4 6 4s.83 2.33 2.5 4" /><path d="m5.5 5.5 3 3" /><path d="M16 11c.33 1.67 2.67 2.5 2.67 2.5s-2.17.83-2.67 2.5-2.5 2.67-2.5 2.67-.83-2.17-2.5-2.67-2.67-2.5-2.67-2.5 2.17-.83 2.67-2.5 2.5-2.67 2.5-2.67.83 2.17 2.5 2.67Z" /></svg>
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 mb-2 block">Ingeniería Acuática</span>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Sistemas de Filtración</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">Bio-filtración, mecánica y química. Entiende el orden de las etapas para una transparencia total del agua sin medicamentos.</p>
                <span className="text-blue-600 font-bold text-xs">Aprende la ciencia →</span>
              </div>
            </Link>
          </div>
        </div>

        {/* --- GUÍAS MAESTRAS POR FAMILIA --- */}
        <div className="mb-20">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tighter">Guías Maestras <span className="text-cyan-600">por Familia</span></h2>
            <p className="text-slate-500 font-medium">Domina cada grupo de peces con nuestras guías especializadas. Más de 800 palabras por guía con información que no encontrarás en fichas individuales.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                href: '/aprende/guia-tetras',
                color: 'bg-cyan-50',
                textColor: 'text-cyan-700',
                borderColor: 'border-cyan-100 hover:border-cyan-300',
                tagBg: 'bg-cyan-100 text-cyan-700',
                emoji: '🐟',
                title: 'Guía de Tetras',
                excerpt: 'Por qué los tetras necesitan cardumen, qué parámetros de agua blanda son críticos y cómo conseguir colores increíblemente vibrantes en Neones y Cardenales.',
                time: '14 min'
              },
              {
                href: '/aprende/guia-viviparios',
                color: 'bg-orange-50',
                textColor: 'text-orange-700',
                borderColor: 'border-orange-100 hover:border-orange-300',
                tagBg: 'bg-orange-100 text-orange-700',
                emoji: '🐠',
                title: 'Guía de Vivíparos',
                excerpt: 'Guppy, Molly, Platy y Espada: cómo controlar la reproducción explosiva, distinguir sexos y conseguir los colores más intensos en machos de concurso.',
                time: '12 min'
              },
              {
                href: '/aprende/guia-ciclidos-sudamericanos',
                color: 'bg-purple-50',
                textColor: 'text-purple-700',
                borderColor: 'border-purple-100 hover:border-purple-300',
                tagBg: 'bg-purple-100 text-purple-700',
                emoji: '👑',
                title: 'Guía de Cíclidos',
                excerpt: 'Disco, Escalar, Ramirezi y Oscar: los reyes del acuario. Protocolo de agua para Disco, el error del Escalar con los Neones y el fascinante cuidado parental.',
                time: '16 min'
              },
              {
                href: '/aprende/guia-corydoras',
                color: 'bg-green-50',
                textColor: 'text-green-700',
                borderColor: 'border-green-100 hover:border-green-300',
                tagBg: 'bg-green-100 text-green-700',
                emoji: '🪨',
                title: 'Guía de Corydoras',
                excerpt: 'Por qué la arena fina no es opcional para los Corydoras, cómo funciona su respiración intestinal única, y el truco de la "lluvia fría" para reproductores.',
                time: '10 min'
              },
              {
                href: '/aprende/guia-loricariidos',
                color: 'bg-amber-50',
                textColor: 'text-amber-700',
                borderColor: 'border-amber-100 hover:border-amber-300',
                tagBg: 'bg-amber-100 text-amber-700',
                emoji: '🪵',
                title: 'Guía de Loricáridos',
                excerpt: 'La diferencia crítica entre Ancistrus (8 cm) y Pleco común (60 cm). Por qué la madera es alimento real para estos peces, no decoración.',
                time: '11 min'
              },
              {
                href: '/aprende/ich',
                color: 'bg-red-50',
                textColor: 'text-red-700',
                borderColor: 'border-red-100 hover:border-red-300',
                tagBg: 'bg-red-100 text-red-700',
                emoji: '🔬',
                title: 'Cómo Curar el Ich',
                excerpt: 'La enfermedad más común en acuarios. Comprende el ciclo biológico de Ichthyophthirius multifiliis y aplica los protocolos terapéuticos adecuados según las especies de tu acuario.',
                time: '9 min'
              },
            ].map((article) => (
              <Link key={article.href} href={article.href}
                className={`group bg-white border ${article.borderColor} rounded-[2rem] p-7 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col`}>
                <div className={`w-12 h-12 ${article.color} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {article.emoji}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest mb-2 ${article.textColor}`}>
                  {article.time} de lectura
                </span>
                <h3 className="text-lg font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">
                  {article.excerpt}
                </p>
                <span className={`mt-4 text-xs font-bold ${article.textColor} flex items-center gap-1`}>
                  Leer guía completa
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* --- SECCIÓN DE ENLACES TÉCNICOS --- */}
        <div className="flex flex-wrap justify-center gap-6 mb-32 items-center">
          <Link href="/glosario" className="px-8 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:border-blue-200 hover:text-blue-600 transition-all shadow-sm">
            Glosario Técnico
          </Link>
          <Link href="/sobre-nosotros" className="px-8 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:border-pink-200 hover:text-pink-600 transition-all shadow-sm">
            Sobre Nosotros
          </Link>
          <Link href="/trucos-y-ahorro" className="px-8 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:border-emerald-200 hover:text-emerald-600 transition-all shadow-sm">
            Guía de Ahorro
          </Link>
          <Link href="/aprende" className="px-8 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:border-cyan-200 hover:text-cyan-600 transition-all shadow-sm">
            Todos los Artículos
          </Link>
        </div>

      </main>
    </div>
  );
}
