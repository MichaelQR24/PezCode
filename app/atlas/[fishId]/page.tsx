import { fishDatabase } from '../fishData';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fish, MapPin, ChevronLeft, Thermometer, Info, Layers, Activity, Users, Hammer, GraduationCap } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

// 1. Generación de rutas estáticas
export async function generateStaticParams() {
  return fishDatabase.map((fish) => ({
    fishId: fish.id,
  }));
}

// 2. METADATA
export async function generateMetadata({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;

  const fish = fishDatabase.find((f) => f.id === fishId);
  if (!fish) return { title: 'Pez no encontrado' };

  const title = `${fish.title} - Ficha Técnica | Pezcode`;
  const description = `Guía completa de cuidados para el ${fish.title} (${fish.scientific}). Temperatura, pH, compatibilidad, tamaño del acuario y más información.`;
  const url = `https://www.pezcode.com/atlas/${fishId}`;

  return {
    metadataBase: new URL('https://www.pezcode.com'),
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      url: url,
      siteName: 'Pezcode',
      images: [
        {
          url: `/images/fish/${fishId}.jpg`,
          width: 800,
          height: 600,
          alt: `Imagen del ${fish.title}`,
        },
      ],
      locale: 'es_ES',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
    },
    alternates: {
      canonical: url,
    },
  };
}

import Script from 'next/script';

// 3. COMPONENTE PRINCIPAL
export default async function FishDetailPage({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;

  const fish = fishDatabase.find((f) => f.id === fishId);

  if (!fish) {
    notFound();
  }

  // Generar schema de datos estructurados para el pez
  const fishSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${fish.title} - Ficha Técnica`,
    description: `Guía completa de cuidados para el ${fish.title} (${fish.scientific}). Temperatura, pH, compatibilidad, tamaño del acuario y más información.`,
    author: {
      '@type': 'Organization',
      name: 'Pezcode',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Pezcode',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.pezcode.com/images/iconopezcodeicon.ico',
      },
    },
    datePublished: '2024-01-01',
    dateModified: new Date().toISOString(),
    image: `https://www.pezcode.com/images/fish/${fishId}.jpg`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.pezcode.com/atlas/${fishId}`,
    },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <Breadcrumbs />
      {/* Schema Markup para datos estructurados */}
      <Script
        id="fish-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fishSchema) }}
      />

      <Link
        href="/atlas"
        className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 font-medium transition-colors group"
      >
        <div className="bg-slate-100 group-hover:bg-blue-100 p-2 rounded-lg mr-2 transition-colors">
          <ChevronLeft size={20} />
        </div>
        Volver al Atlas
      </Link>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">

        {/* HEADER: Corregido bg-gradient-to-r por bg-linear-to-r */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 p-8 md:p-12 text-white relative overflow-hidden">
           <div className="absolute -top-5 -right-5 opacity-10 p-4 rotate-12 pointer-events-none">
             <Fish size={250} />
           </div>

           <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{fish.title}</h1>
              <p className="text-xl md:text-2xl font-serif italic text-blue-200 mb-6">{fish.scientific}</p>

              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white/10">
                 <MapPin size={16} className="mr-2" /> {fish.origin}
              </div>
           </div>
        </div>

        <div className="p-8 md:p-12 space-y-10">

           {/* PREGUNTAS FRECUENTES SOBRE EL PEZ */}
           <section>
             <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
               <Info className="mr-2 text-blue-600" /> Preguntas Frecuentes
             </h3>

             <div className="space-y-6">
               <div className="border-l-4 border-blue-500 pl-4 py-2">
                 <h4 className="font-bold text-slate-800">¿Qué tamaño de acuario necesita un {fish.title}?</h4>
                 <p className="text-slate-600 mt-2">{fish.aquarium}</p>
               </div>

               <div className="border-l-4 border-green-500 pl-4 py-2">
                 <h4 className="font-bold text-slate-800">¿Qué temperatura necesita el agua para un {fish.title}?</h4>
                 <p className="text-slate-600 mt-2">El {fish.title} necesita una temperatura de agua entre {fish.params.temp} para mantenerse saludable.</p>
               </div>

               <div className="border-l-4 border-purple-500 pl-4 py-2">
                 <h4 className="font-bold text-slate-800">¿Con qué peces es compatible el {fish.title}?</h4>
                 <p className="text-slate-600 mt-2">{fish.compatibility}</p>
               </div>

               <div className="border-l-4 border-amber-500 pl-4 py-2">
                 <h4 className="font-bold text-slate-800">¿Cuál es el comportamiento típico del {fish.title}?</h4>
                 <p className="text-slate-600 mt-2">{fish.behavior}</p>
               </div>
             </div>
           </section>

           {/* CARACTERÍSTICAS Y CUIDADOS */}
           <section>
             <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
               <Layers className="mr-2 text-indigo-600" /> Características y Cuidados
             </h3>
             <p className="text-slate-600 leading-relaxed text-lg border-l-4 border-indigo-100 pl-4">
                {fish.popularity}
             </p>
           </section>

           {/* PARÁMETROS DEL AGUA */}
           <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
              <h3 className="text-lg font-bold text-blue-900 mb-6 flex items-center">
                <Thermometer className="mr-2" /> Parámetros del Agua Recomendados
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">Temperatura</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{fish.params.temp}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">pH (Acidez)</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{fish.params.ph}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">Dureza (gH)</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{fish.params.gh || '8 - 12 dGH'}</p>
                </div>
              </div>
           </div>

           {/* CONSEJOS DEL EXPERTO */}
           <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                 <GraduationCap size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-lg font-bold text-yellow-400 mb-3 flex items-center">
                    <Hammer className="mr-2 text-yellow-400" size={20} /> Consejo del Experto
                 </h3>
                 <p className="text-slate-300 font-medium italic leading-relaxed text-lg">
                    &quot;{fish.engineerTip}&quot;
                 </p>
              </div>
           </div>

           {/* Disclaimer */}
           <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                 <strong>Advertencia:</strong> La información proporcionada es para fines educativos.
                 No ofrecemos diagnósticos médicos para animales. Consulte con un veterinario especializado
                 para problemas de salud. La información está basada en fuentes científicas confiables y
                 experiencia de acuaristas profesionales.
              </p>
           </div>

        </div>
      </div>
    </div>
  );
}