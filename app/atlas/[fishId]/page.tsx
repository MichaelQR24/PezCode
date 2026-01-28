import { getAllFish, getFishById } from '@/lib/fishService';
import {
  Thermometer,
  Droplet,
  Waves,
  Navigation,
  Users,
  ArrowLeft,
  Activity,
  UtensilsCrossed,
  Map,
  Sparkles,
  ExternalLink,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Info
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import MoreArticles from '@/components/MoreArticles';

export async function generateStaticParams() {
  const fishList = await getAllFish();
  return fishList.map((fish) => ({
    fishId: fish.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;
  const fish = await getFishById(fishId);

  if (!fish) return { title: 'Pez no encontrado - PezCode' };

  return {
    title: `${fish.title} (${fish.scientific}) - Guía de Cuidados y Ficha Técnica | PezCode`,
    description: `Descubre todo lo necesario para cuidar el ${fish.title}. Parámetros técnicos: pH ${fish.params.ph}, Temp ${fish.params.temp}. Guía experta sobre alimentación, comportamiento y compatibilidad.`,
    keywords: [fish.title, fish.scientific, 'cuidados de peces', 'acuariofilia', fish.category, 'ficha técnica peces', 'pezcode'],
    alternates: {
      canonical: `https://pezcode.me/atlas/${fish.id}`,
    },
    openGraph: {
      title: `${fish.title} - Ficha Técnica Completa`,
      description: fish.longDescription.substring(0, 160),
      images: [
        {
          url: fish.image || "https://pezcode.me/pezcode_banner.png",
          width: 1200,
          height: 630,
          alt: `Pez ${fish.title}`,
        },
      ],
    },
  };
}

export default async function FishDetailPage({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;
  const fish = await getFishById(fishId);

  if (!fish) {
    notFound();
  }

  // Schema de Datos Estructurados (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BiologicalEntity",
    "name": fish.title,
    "scientificName": fish.scientific,
    "description": fish.longDescription,
    "image": fish.image || "https://pezcode.me/pezcode_banner.png",
    "origin": fish.origin,
    "diet": fish.feeding,
    "waterParameters": {
      "ph": fish.params.ph,
      "temperature": fish.params.temp,
      "hardness": fish.params.gh
    }
  };

  return (
    <div className="relative min-h-screen py-20 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <WaterBackground />

      <div className="max-w-6xl mx-auto">
        <Breadcrumbs />

        {/* Encabezado */}
        <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <Link
            href="/atlas"
            className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-colors gap-2 mb-8 group"
          >
            <div className="p-2 bg-blue-50 rounded-xl group-hover:-translate-x-1 transition-transform">
              <ArrowLeft size={18} />
            </div>
            Volver al Atlas
          </Link>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2 relative">
              {fish.image ? (
                <div className="relative h-[400px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60">
                  <Image
                    src={fish.image}
                    alt={fish.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent"></div>
                </div>
              ) : (
                <div className="h-[400px] w-full rounded-[2.5rem] bg-linear-to-br from-blue-600 to-slate-900 flex items-center justify-center shadow-2xl border-4 border-white/60">
                  <Activity size={120} className="text-white/20" />
                </div>
              )}

              {/* Badge de Dificultad */}
              <div className={`absolute -bottom-4 -right-4 px-8 py-4 rounded-3xl shadow-2xl backdrop-blur-xl border-4 border-white font-black text-sm uppercase tracking-widest ${fish.difficulty === 'Fácil' ? 'bg-emerald-500/90 text-white' :
                fish.difficulty === 'Intermedio' ? 'bg-blue-500/90 text-white' :
                  'bg-rose-500/90 text-white'
                }`}>
                {fish.difficulty}
              </div>
            </div>

            <div className="lg:w-1/2 space-y-6">
              <h1 className="text-6xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none">
                {fish.title}
              </h1>
              <p className="text-2xl text-blue-600 font-medium italic mb-4">{fish.scientific}</p>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="glass px-6 py-4 rounded-2xl border-white/60 flex items-center gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                    <Map size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Procedencia</p>
                    <p className="text-lg font-bold text-slate-800">{fish.origin}</p>
                  </div>
                </div>

                <div className="glass px-6 py-4 rounded-2xl border-white/60 flex items-center gap-4">
                  <div className="p-3 bg-cyan-100 rounded-xl text-cyan-600">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Popularidad</p>
                    <p className="text-lg font-bold text-slate-800">{fish.popularity}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid de Parámetros */}
        <div className="flex flex-col gap-6 mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-[2rem] border-white/60 hover:shadow-xl transition-all group flex flex-col items-center text-center">
              <Thermometer size={32} className="text-rose-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Temperatura</h3>
              <p className="text-3xl font-black text-slate-900">{fish.params.temp}</p>
            </div>
            <div className="glass p-8 rounded-[2rem] border-white/60 hover:shadow-xl transition-all group flex flex-col items-center text-center">
              <Droplet size={32} className="text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Nivel de pH</h3>
              <p className="text-3xl font-black text-slate-900">{fish.params.ph}</p>
            </div>
            <div className="glass p-8 rounded-[2rem] border-white/60 hover:shadow-xl transition-all group flex flex-col items-center text-center">
              <Waves size={32} className="text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Dureza (GH)</h3>
              <p className="text-3xl font-black text-slate-900">{fish.params.gh}</p>
            </div>
          </div>

          <div className="glass p-8 md:p-10 rounded-[2.5rem] border-white/60 hover:shadow-xl transition-all group relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="p-6 bg-indigo-50 rounded-3xl text-indigo-600 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <Navigation size={40} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Requerimientos del Acuario</h3>
                <p className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                  {fish.aquarium}
                </p>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 p-20 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-700">
              <Navigation size={200} />
            </div>
          </div>
        </div>

        {/* Contenido Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mb-16">
          <div className="lg:col-span-2 space-y-12">
            <section className="glass p-10 md:p-12 rounded-[3rem] border-white/80 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <BookOpen size={120} />
              </div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <Info size={24} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Descripción General</h2>
              </div>
              <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed font-medium">
                {fish.longDescription.split('\n').map((paragraph, idx) => (
                  <p key={idx} className="mb-6 last:mb-0">{paragraph}</p>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="glass p-10 rounded-[2.5rem] border-white/60">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-600">
                    <Navigation size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Hábitat Natural</h3>
                </div>
                <p className="text-slate-600 font-medium leading-relaxed">{fish.habitat}</p>
              </section>

              <section className="glass p-10 rounded-[2.5rem] border-white/60">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                    <UtensilsCrossed size={20} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Alimentación</h3>
                </div>
                <p className="text-slate-600 font-medium leading-relaxed">{fish.feeding}</p>
              </section>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 text-white/10 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                <Lightbulb size={120} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <HelpCircle size={20} className="text-white" />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-wider">Consejo Pro</h3>
                </div>
                <p className="text-blue-100 leading-relaxed font-medium text-lg italic tracking-tight">
                  &quot;{fish.engineerTip}&quot;
                </p>
              </div>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border-white/60">
              <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <Users size={24} className="text-indigo-500" />
                Comportamiento
              </h3>
              <div className="space-y-4">
                <div className="p-6 bg-white/40 rounded-2xl border border-white/20">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Social</p>
                  <p className="text-slate-700 font-bold">{fish.behavior}</p>
                </div>
                <div className="p-6 bg-white/40 rounded-2xl border border-white/20">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Compatibilidad</p>
                  <p className="text-slate-700 font-bold">{fish.compatibility}</p>
                </div>
              </div>
            </div>

            {fish.citation && (
              <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 mb-8">
                <h4 className="text-sm font-black text-blue-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <BookOpen size={16} /> Referencia Técnica
                </h4>
                <p className="text-blue-800 text-sm font-medium mb-4 italic">
                  &quot;{fish.citation.work}&quot; por {fish.citation.author}
                </p>
                <Link
                  href={fish.citation.link}
                  target="_blank"
                  className="inline-flex items-center text-xs font-black text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest gap-2"
                >
                  {fish.citation.label} <ExternalLink size={12} />
                </Link>
              </div>
            )}

            <div className="bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100 relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-xl font-black text-rose-900 mb-4 flex items-center gap-3">
                  <Activity size={24} className="text-rose-600 animate-pulse" />
                  ¿Tu pez está enfermo?
                </h3>
                <p className="text-rose-800 text-sm font-medium mb-6 leading-relaxed">
                  Si notas comportamientos extraños, manchas o falta de apetito en tu <strong>{fish.title}</strong>, usa nuestro sistema de diagnóstico avanzado.
                </p>
                <Link
                  href="/diagnostico"
                  className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest text-center block hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
                >
                  Iniciar Diagnóstico Pro
                </Link>
              </div>
            </div>
          </aside>
        </div>



        <div className="mt-16 border-t border-slate-200 pt-16">
          <MoreArticles currentFishCategory={fish.category} />
        </div>
      </div>
    </div>
  );
}