import { fishDatabase, type Fish as FishType } from '../fishData';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fish, MapPin, ChevronLeft, Thermometer, Info, Layers, Activity, Users, Hammer, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ScientificCitation } from '@/components/ScientificCitation';
import WaterBackground from '@/components/WaterBackground';
import { articlesDatabase } from '@/app/aprende/articlesData';
import { applyInterlinking } from '@/lib/interlinking';
import AdContainer from '@/components/AdContainer';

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
  const url = `https://pezcode.me/atlas/${fishId}`;

  return {
    metadataBase: new URL('https://pezcode.me'),
    title: title,
    description: description,
    openGraph: {
      title: title,
      description: description,
      url: url,
      siteName: 'Pezcode',
      images: [
        {
          url: fish.image || `https://pezcode.me/images/fish/${fishId}.jpg`,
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
    return null;
  }

  const f: FishType = fish; // Explicitly typed local constant

  // Generar schema de datos estructurados para el pez
  const fishSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${f.title} - Ficha Técnica`,
    description: `Guía completa de cuidados para el ${f.title} (${f.scientific}). Temperatura, pH, compatibilidad, tamaño del acuario y más información.`,
    author: {
      '@type': 'Person',
      name: 'Michael Q.',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Pezcode',
      logo: {
        '@type': 'ImageObject',
        url: 'https://pezcode.me/images/iconopezcodeicon.ico',
      },
    },
    datePublished: '2024-01-01',
    dateModified: new Date().toISOString(),
    image: fish.image || `https://pezcode.me/images/fish/${fishId}.jpg`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://pezcode.me/atlas/${fishId}`,
    },
    ...(f.citation && {
      reviewedBy: {
        '@type': 'Person',
        name: f.citation.author,
        sameAs: f.citation.link,
      }
    })
  };

  return (
    <div className="relative min-h-screen py-8 selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <div className="max-w-4xl mx-auto px-4 animate-fade-in relative z-10">
        <Breadcrumbs />
        {/* Schema Markup para datos estructurados */}
        <Script
          id="fish-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(fishSchema) }}
        />

        <Link
          href="/atlas"
          className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-8 font-bold transition-all group glass px-4 py-2 rounded-xl"
        >
          <ChevronLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Volver al Atlas
        </Link>

        <div className="glass rounded-[3rem] overflow-hidden shadow-2xl border-white/50 backdrop-blur-2xl">

          {/* HEADER: Dinámico sin fondo azul cuando hay imagen */}
          <div className={`p-10 md:p-16 text-white relative overflow-hidden ${f.image ? 'bg-slate-900' : 'bg-linear-to-br from-[#0f172a] via-[#1e3a8a] to-[#2563eb]'}`}>
            {f.image ? (
              <div className="absolute inset-0">
                <Image
                  src={f.image}
                  alt={`${f.title} (${f.scientific}) - Ficha técnica completa`}
                  fill
                  className="object-cover opacity-70"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/80 to-transparent"></div>
              </div>
            ) : (
              <div className="absolute -top-5 -right-5 opacity-10 p-4 rotate-12 pointer-events-none">
                <Fish size={250} />
              </div>
            )}

            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{f.title}</h1>
              <p className="text-xl md:text-2xl font-serif italic text-blue-200 mb-6">{f.scientific}</p>

              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white/10">
                <MapPin size={16} className="mr-2" /> {f.origin}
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
                  <h4 className="font-bold text-slate-800">¿Qué tamaño de acuario necesita un {f.title}?</h4>
                  <p className="text-slate-600 mt-2">{f.aquarium}</p>
                </div>

                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <h4 className="font-bold text-slate-800">¿Qué temperatura necesita el agua para un {f.title}?</h4>
                  <p className="text-slate-600 mt-2">El {f.title} necesita una temperatura de agua entre {f.params.temp} para mantenerse saludable.</p>
                </div>

                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <h4 className="font-bold text-slate-800">¿Con qué peces es compatible el {f.title}?</h4>
                  <p className="text-slate-600 mt-2">{f.compatibility}</p>
                </div>

                <div className="border-l-4 border-amber-500 pl-4 py-2">
                  <h4 className="font-bold text-slate-800">¿Cuál es el comportamiento típico del {f.title}?</h4>
                  <p className="text-slate-600 mt-2">{f.behavior}</p>
                </div>
              </div>
            </section>

            {/* CITA CIENTÍFICA E-E-A-T */}
            {f.citation && (
              <ScientificCitation
                author={f.citation.author}
                work={f.citation.work}
                link={f.citation.link}
                label={f.citation.label}
              />
            )}

            {/* CARACTERÍSTICAS Y CUIDADOS */}
            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Layers className="mr-2 text-indigo-600" /> Descripción y Cuidados
              </h3>
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg border-l-4 border-indigo-100 pl-4">
                <p className="font-bold">{applyInterlinking(f.popularity)}</p>
                <div className="prose prose-slate max-w-none">
                  {applyInterlinking(f.longDescription)}
                </div>
              </div>
            </section>

            {/* HÁBITAT NATURAL */}
            <section className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <MapPin className="mr-2 text-red-500" /> Hábitat Natural
              </h3>
              <div className="text-slate-600 leading-relaxed italic">
                {applyInterlinking(f.habitat)}
              </div>
            </section>

            {/* GUÍA DE ALIMENTACIÓN */}
            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <Info className="mr-2 text-green-600" /> Guía de Alimentación
              </h3>
              <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100">
                <div className="text-slate-700 leading-relaxed">
                  {applyInterlinking(f.feeding)}
                </div>
              </div>
            </section>

            {/* PARÁMETROS DEL AGUA */}
            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
              <h3 className="text-lg font-bold text-blue-900 mb-6 flex items-center">
                <Thermometer className="mr-2" /> Parámetros del Agua Recomendados
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">Temperatura</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{f.params.temp}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">pH (Acidez)</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{f.params.ph}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-blue-700 font-medium">Dureza (gH)</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{f.params.gh || '8 - 12 dGH'}</p>
                </div>
              </div>
            </div>

            {/* Ad Space between content */}
            <AdContainer slot="fish-detail-mid" format="horizontal" />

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
                  &quot;{f.engineerTip}&quot;
                </p>
              </div>
            </div>


            {/* SECCIÓN DE ARTÍCULOS RELACIONADOS (Fase 2) */}
            <section className="pt-10 border-t border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <GraduationCap className="text-blue-600" size={28} />
                  Aprende más sobre su entorno
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articlesDatabase
                  .filter(art => {
                    // Lógica de recomendación simple basada en categorías y parámetros
                    const isViviparo = f.category === 'Vivíparos' && art.id === 'guppys';
                    const isEnfermedad = art.id === 'ich'; // Siempre útil
                    const isQuimica = (f.params.ph.includes('<') || f.params.ph.includes('6')) && art.id === 'quimica';
                    const isCiclado = art.id === 'ciclado'; // Fundamental para todos
                    const isFiltracion = art.id === 'filtracion';

                    // Retornar una selección relevante (máximo 2 por ahora para no saturar)
                    return isViviparo || isQuimica || isCiclado;
                  })
                  .slice(0, 2)
                  .map(article => (
                    <Link
                      key={article.id}
                      href={`/aprende/${article.id}`}
                      className="group bg-white border border-slate-100 rounded-[2rem] p-6 shadow-lg hover:shadow-blue-200/20 transition-all hover:-translate-y-1"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full ${article.tagColor}`}>
                          {article.tag}
                        </span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">{article.readTime} lectura</span>
                      </div>
                      <h4 className="text-lg font-black text-slate-800 group-hover:text-blue-600 transition-colors mb-2">
                        {article.title}
                      </h4>
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </Link>
                  ))}
              </div>
            </section>

            {/* Disclaimer */}
            <div className="mt-12 p-6 bg-amber-50/50 border border-amber-100 rounded-3xl">
              <p className="text-xs text-amber-800 leading-relaxed">
                <strong>Nota de Autoridad:</strong> Esta ficha técnica ha sido redactada bajo estándares de
                acuarismo profesional. La información sobre {f.scientific} proviene de bases de datos
                biológicas y manuales de mantenimiento técnico. <br className="hidden md:block" />
                <strong>Advertencia:</strong> No ofrecemos diagnósticos veterinarios. Consulte a un experto
                ante cualquier síntoma persistente.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}