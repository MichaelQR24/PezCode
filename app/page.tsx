import { Metadata } from 'next';
import Link from 'next/link';
import GoogleAd from '@/components/GoogleAd';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.com'),
  title: 'Inicio - Pezcode',
  description: 'La comunidad #1 de Acuariofilia. Herramientas inteligentes para tu acuario.',
  openGraph: {
    title: 'Inicio - Pezcode',
    description: 'La comunidad #1 de Acuariofilia. Herramientas inteligentes para tu acuario.',
    url: 'https://www.pezcode.com',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inicio - Pezcode',
    description: 'La comunidad #1 de Acuariofilia. Herramientas inteligentes para tu acuario.',
  },
};

export default function HomePage() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans selection:bg-blue-200">
      <Breadcrumbs />

      {/* =========================================
          SECCIÓN 1: HERO (FONDO AZUL)
          ========================================= */}
      {/* pb-80: Aumentamos el espacio abajo para separar más la tarjeta del div azul */}
      <div className="relative w-full bg-linear-to-br from-[#1a237e] via-[#1e3a8a] to-[#2563eb] rounded-b-[3rem] md:rounded-b-[5rem] shadow-2xl overflow-hidden pb-80 pt-24 px-4 z-0">

        {/* CORRECCIÓN: Usamos w-125 y h-125 en lugar de [500px] */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1e40af]/30 border border-blue-300/20 backdrop-blur-md mb-8 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-blue-100 font-medium text-sm tracking-wide">
              La comunidad #1 de Acuariofilia
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-xl">
            Pezcode
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mb-10 leading-relaxed font-light opacity-90">
            Cría, cuida y mantén tu acuario como un profesional con nuestras herramientas inteligentes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
            <Link href="/compatibilidad" className="flex items-center gap-2 bg-white text-[#1e3a8a] hover:bg-gray-50 font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z"/></svg>
              Descubre tu Pez Ideal
            </Link>

            <Link href="/calculadoras" className="flex items-center gap-2 bg-[#1e40af]/30 text-white hover:bg-[#1e40af]/40 border border-blue-300/30 font-semibold py-4 px-8 rounded-full backdrop-blur-sm transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>
              Calculadoras
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================
          CONTENEDOR PRINCIPAL
          ========================================= */}
      <div className="max-w-6xl mx-auto px-4 relative z-20 mt-10">

        {/* --- TARJETA PEZ DEL DÍA --- */}
        {/* CORRECCIÓN: Usamos min-h-120 en lugar de [480px] */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row items-stretch min-h-120 mb-16 transition-transform hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">

          <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center items-start text-left">
            <div className="flex items-center gap-2 text-orange-500 font-bold mb-5 tracking-wider text-xs md:text-sm uppercase">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Pez del día
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-[1.1]">
              El Pez Betta <br/>
              <span className="text-2xl md:text-3xl font-bold text-slate-500 block mt-2">(Luchador de Siam)</span>
            </h2>

            <p className="text-slate-500 mb-8 leading-relaxed text-lg font-medium">
              Conocido por sus colores vibrantes y aletas fluidas. Es uno de los peces más populares pero también el más incomprendido.
              <br/><span className="text-sm mt-2 block text-slate-400 font-normal">¿Sabías que no deben vivir en &quot;betteras&quot; diminutas?</span>
            </p>

            <Link href="/aprende/pez-betta" className="inline-flex items-center text-blue-600 font-bold text-lg hover:text-blue-700 transition-colors group">
              Ir a la biblioteca
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            <p className="text-xs text-slate-400 mt-4 italic">
              La información proporcionada es para fines educativos. No ofrecemos diagnósticos médicos para animales.
              Consulte con un veterinario especializado para problemas de salud.
            </p>
          </div>

          {/* CORRECCIÓN: Usamos min-h-87.5 en lugar de [350px] */}
          <div className="w-full md:w-1/2 bg-[#ef4444] p-12 flex items-center justify-center relative min-h-87.5 md:min-h-auto overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-black opacity-10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl"></div>

             <svg xmlns="http://www.w3.org/2000/svg" className="text-white w-48 h-48 md:w-56 md:h-56 drop-shadow-lg transform hover:scale-105 transition-transform duration-500 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-label="Ilustración del pez Betta">
                <title>Ilustración del pez Betta</title>
                <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" stroke="white" strokeWidth="2" />
                <path d="M18 13v.5" fill="white" stroke="none" />
                <path d="M18 12v.5" stroke="white" strokeWidth="3" strokeLinecap="round"/>
                <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" stroke="white" strokeWidth="2"/>
                <path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" stroke="white" strokeWidth="2" fill="white" fillOpacity="0.2"/>
             </svg>

             <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 z-10">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
               Temp: 24-30°C
             </div>
          </div>
        </div>

        {/* --- GRID DE 3 TARJETAS --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">

          <Link href="/calculadoras" className="group bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Química del Agua</h3>
            <p className="text-slate-500 leading-relaxed text-sm">Calcula parámetros exactos y mantén el equilibrio perfecto.</p>
          </Link>

          <Link href="/aprende" className="group bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Aprende</h3>
            <p className="text-slate-500 leading-relaxed text-sm">Consejos expertos y guías detalladas para acuaristas.</p>
          </Link>

          <Link href="/compatibilidad" className="group bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Compatibilidad</h3>
            <p className="text-slate-500 leading-relaxed text-sm">Evita peleas en tu tanque analizando especies.</p>
          </Link>

        </div>

        {/* --- SECCIÓN DE CONFIANZA --- */}
        {/* CORRECCIÓN: bg-linear-to-r en lugar de bg-gradient-to-r */}
        <div className="bg-linear-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 md:p-12 mb-16 border border-blue-100">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Información Confiable y Segura</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Todo nuestro contenido está basado en fuentes científicas y verificado por expertos en acuariofilia.
              Tu confianza y la seguridad de los animales son nuestra prioridad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Información Segura</h3>
              <p className="text-slate-600 text-sm">Todo consejo es seguro y verificado por expertos</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Fuentes Confiables</h3>
              <p className="text-slate-600 text-sm">Basado en literatura científica y expertos</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Bienestar Animal</h3>
              <p className="text-slate-600 text-sm">Promovemos prácticas éticas y responsables</p>
            </div>
          </div>
        </div>

        {/* Anuncio de Google AdSense */}
        <div className="max-w-4xl mx-auto px-4 mb-16">
          <GoogleAd
            slot="7828394562" // Este es un ID de ejemplo, debes reemplazarlo con un ID real de tu cuenta de AdSense
            format="auto"
            responsive={true}
            className="rounded-xl overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
}