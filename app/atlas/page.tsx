// app/atlas/page.tsx
import Link from 'next/link';
import { fishDatabase } from './fishData'; // Importamos la data
import { MapPin, Fish, ArrowRight, Compass } from 'lucide-react';
import Image from 'next/image';

import { Metadata } from 'next';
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
    <div className="max-w-7xl mx-auto px-4 py-12">
      <Breadcrumbs />
      {/* Encabezado Principal */}
      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-orange-100 rounded-full mb-4">
          <Compass size={40} className="text-orange-600" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900">Atlas de Peces</h1>
        <p className="text-slate-600 mt-2 text-lg">Fichas técnicas detalladas para el acuarista moderno.</p>
      </div>

      {/* Grid de Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fishDatabase.map((fish) => (
          <div key={fish.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">

            {/* Header con Imagen o Color */}
            {fish.image ? (
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={fish.image}
                  alt={fish.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-4 left-6">
                  <h2 className="text-xl font-bold text-white">{fish.title}</h2>
                  <p className="text-blue-100 italic text-xs font-serif">{fish.scientific}</p>
                </div>
              </div>
            ) : (
              <div className="bg-[#1e73e8] p-6 relative overflow-hidden h-32 flex flex-col justify-center">
                <div className="absolute -right-5 -bottom-5 opacity-20 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
                  <Fish size={140} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white relative z-10">{fish.title}</h2>
                <p className="text-blue-100 italic text-sm relative z-10 font-serif">{fish.scientific}</p>
              </div>
            )}

            {/* Contenido de la Tarjeta */}
            {/* CORRECCIÓN TAILWIND: grow en lugar de flex-grow */}
            <div className="p-6 grow flex flex-col justify-between">
              <div className="space-y-4">
                {/* Origen */}
                <div>
                  <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    <MapPin size={12} className="mr-1" /> Origen
                  </div>
                  <p className="text-slate-600 text-sm line-clamp-1">{fish.origin}</p>
                </div>

                {/* Tags de Parametros */}
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">
                    {fish.params.temp}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">
                    pH {fish.params.ph}
                  </span>
                </div>
              </div>

              {/* Botón Ver Ficha */}
              <Link
                href={`/atlas/${fish.id}`}
                className="flex items-center text-blue-600 font-bold text-sm mt-6 group-hover:translate-x-2 transition-transform"
              >
                Ver Ficha Completa <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-12 p-6 bg-slate-50 rounded-xl border border-slate-200">
        <p className="text-sm text-slate-600 italic text-center">
          La información proporcionada es para fines educativos. No ofrecemos diagnósticos médicos para animales.
          Consulte con un veterinario especializado para problemas de salud.
        </p>
      </div>
    </div>
  );
}
