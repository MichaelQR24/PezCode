// app/atlas/page.tsx
import Link from 'next/link';
import { fishDatabase } from './fishData'; // Importamos la data
import { MapPin, Fish, ArrowRight, Compass } from 'lucide-react';
import Image from 'next/image';

import { Metadata } from 'next';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Atlas de Peces Tropicales | Pezcode',
  description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
  openGraph: {
    title: 'Atlas de Peces Tropicales | Pezcode',
    description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
    url: 'https://www.pezcode.me/atlas',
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
        <div className="text-center mb-16 pt-12">
          <div className="inline-block p-5 glass rounded-2xl mb-6 shadow-xl animate-float">
            <Compass size={48} className="text-blue-600" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-4">Atlas de Peces</h1>
          <p className="text-slate-600 text-xl font-light">Explora la enciclopedia técnica más completa para el acuarista moderno.</p>
        </div>

        {/* Grid de Tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fishDatabase.map((fish) => (
            <div key={fish.id} className="glass rounded-[2rem] shadow-xl overflow-hidden hover:shadow-cyan-200/20 transition-all duration-500 flex flex-col group border-white/50">

              {/* Header con Imagen o Color */}
              {fish.image ? (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={fish.image}
                    alt={fish.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <h2 className="text-2xl font-black text-white drop-shadow-md">{fish.title}</h2>
                    <p className="text-blue-100 italic text-sm font-serif">{fish.scientific}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-linear-to-br from-blue-600 to-indigo-600 p-8 relative overflow-hidden h-40 flex flex-col justify-center">
                  <div className="absolute -right-5 -bottom-5 opacity-20 transform rotate-12 group-hover:scale-110 transition-transform duration-700">
                    <Fish size={160} className="text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-white relative z-10">{fish.title}</h2>
                  <p className="text-blue-100 italic text-sm relative z-10 font-serif">{fish.scientific}</p>
                </div>
              )}

              {/* Contenido de la Tarjeta */}
              <div className="p-8 grow flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Origen */}
                  <div>
                    <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                      <MapPin size={12} className="mr-1.5 text-blue-500" /> Origen
                    </div>
                    <p className="text-slate-700 text-sm font-medium">{fish.origin}</p>
                  </div>

                  {/* Tags de Parametros */}
                  <div className="flex gap-3">
                    <span className="px-4 py-1.5 glass-dark text-blue-100 text-xs font-bold rounded-xl border border-white/10">
                      {fish.params.temp}
                    </span>
                    <span className="px-4 py-1.5 glass text-slate-700 text-xs font-bold rounded-xl border border-white/20">
                      pH {fish.params.ph}
                    </span>
                  </div>
                </div>

                {/* Botón Ver Ficha */}
                <Link
                  href={`/atlas/${fish.id}`}
                  className="flex items-center justify-center bg-slate-900 text-white py-4 rounded-xl font-bold text-sm mt-8 group-hover:bg-blue-600 transition-all shadow-lg"
                >
                  Ver Ficha Completa <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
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
