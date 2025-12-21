import { Metadata } from 'next';
import TrucosContent from './TrucosContent';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.com'),
  title: 'Trucos y Ahorro - Pezcode',
  description: 'Guía práctica para construir tus filtros y evitar errores costosos.',
  openGraph: {
    title: 'Trucos y Ahorro - Pezcode',
    description: 'Guía práctica para construir tus filtros y evitar errores costosos.',
    url: 'https://www.pezcode.com/trucos-y-ahorro',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trucos y Ahorro - Pezcode',
    description: 'Guía práctica para construir tus filtros y evitar errores costosos.',
  },
};

export default function TrucosYAhorroPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">
      
      {/* HEADER (ESTÁTICO) */}
      <div className="bg-white border-b border-slate-100 pt-16 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="bg-purple-100 p-4 rounded-full mb-6 inline-flex shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-600 transform -rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 12.5l-8 8a2.119 2.119 0 0 1-3-3l8-8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 16l6-6" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 8l6-6" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 7l8 8" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 11l-8-8" />
            </svg>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Guía Práctica y Ahorro
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed">
            Aprende a evitar desastres y a construir tu propio equipo sin gastar una fortuna.
          </p>
        </div>
      </div>

      {/* COMPONENTE INTERACTIVO (CLIENT SIDE) */}
      <TrucosContent />

    </div>
  );
}