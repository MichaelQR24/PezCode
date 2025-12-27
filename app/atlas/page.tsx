// app/atlas/page.tsx
import Link from 'next/link';
import { fishDatabase } from './fishData'; // Importamos la data
import { MapPin, Fish, ArrowRight, Compass } from 'lucide-react';
import Image from 'next/image';

import { Metadata } from 'next';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Atlas de Peces Tropicales | Pezcode',
  description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
  openGraph: {
    title: 'Atlas de Peces Tropicales | Pezcode',
    description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
    url: 'https://pezcode.me/atlas',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas de Peces Tropicales | Pezcode',
    description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
  },
};

export default function AtlasPage() {
  return (
    <div className="relative min-h-screen py-12 px-4 selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <div className="max-w-7xl mx-auto">
        <Breadcrumbs />
        {/* Encabezado Principal */}
        <div className="text-center mb-24 pt-16 relative">
          {/* Decorative ambient light behind header */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>

          <div className="inline-flex items-center justify-center p-6 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl mb-8 shadow-2xl animate-float">
            <Compass size={56} className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-tight">
            <span className="bg-clip-text text-transparent bg-linear-to-b from-slate-900 via-slate-800 to-slate-500">
              Atlas de Peces
            </span>
          </h1>
          <p className="text-slate-500 text-xl md:text-2xl font-normal max-w-2xl mx-auto leading-relaxed tracking-tight">
            Explora la enciclopedia técnica más <span className="text-blue-600 font-semibold italic">completa</span> para el acuarista moderno.
          </p>
        </div>

        {/* Grid de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fishDatabase.map((fish) => (
            <div key={fish.id} className="group glass rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-cyan-400/20 hover:-translate-y-2 transition-all duration-700 flex flex-col border border-white/60 relative">

              {/* Animated Border Glow on Hover */}
              <div className="absolute inset-0 border-2 border-cyan-400/0 group-hover:border-cyan-400/20 rounded-[2.5rem] transition-colors duration-700 pointer-events-none z-20"></div>

              {/* Header con Imagen */}
              {fish.image ? (
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={fish.image}
                    alt={fish.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-8 right-8">
                    <h2 className="text-3xl font-black text-white drop-shadow-2xl leading-tight mb-1">{fish.title}</h2>
                    <p className="text-cyan-200/90 italic text-sm font-medium tracking-wide">{fish.scientific}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-linear-to-br from-blue-900 to-slate-950 p-10 relative overflow-hidden h-56 flex flex-col justify-center">
                  <div className="absolute -right-8 -bottom-8 opacity-10 transform rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                    <Fish size={200} className="text-white" />
                  </div>
                  <h2 className="text-4xl font-black text-white relative z-10 leading-tight mb-2">{fish.title}</h2>
                  <p className="text-cyan-300 italic text-sm relative z-10 font-medium tracking-wide">{fish.scientific}</p>
                </div>
              )}

              {/* Contenido de la Tarjeta */}
              <div className="p-10 grow flex flex-col justify-between relative z-10">
                <div className="space-y-8">
                  {/* Origen */}
                  <div>
                    <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">
                      <MapPin size={12} className="mr-2 text-cyan-500" /> Origen Geográfico
                    </div>
                    <p className="text-slate-700 text-lg font-bold leading-snug">{fish.origin}</p>
                  </div>

                  {/* Tags de Parametros Premium */}
                  <div className="flex flex-wrap gap-3">
                    <div className="px-5 py-2.5 bg-blue-600/5 border border-blue-600/10 text-blue-700 text-xs font-black rounded-2xl flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-white animate-pulse"></div>
                      {fish.params.temp}
                    </div>
                    <div className="px-5 py-2.5 bg-cyan-600/5 border border-cyan-600/10 text-cyan-700 text-xs font-black rounded-2xl flex items-center gap-2 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:bg-white animate-pulse"></div>
                      pH {fish.params.ph}
                    </div>
                  </div>
                </div>

                {/* Botón Ver Ficha Moderno */}
                <Link
                  href={`/atlas/${fish.id}`}
                  className="flex items-center justify-center bg-slate-950 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.15em] mt-10 group-hover:bg-blue-600 transition-all shadow-2xl hover:scale-[1.02] active:scale-95 duration-300"
                >
                  Analizar Especie
                  <ArrowRight size={18} className="ml-3 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-20 p-8 glass rounded-3xl border-white/50 text-center shadow-lg">
          <p className="text-sm text-slate-500 italic max-w-2xl mx-auto leading-relaxed">
            La información proporcionada es para fines educativos basados en estándares de la industria.
            No ofrecemos diagnósticos médicos y recomendamos siempre la consulta con un facultativo acuático.
          </p>
        </div>
      </div>
    </div>
  );
}
