import { getAllFish, getFishById } from '@/lib/fishService';
import { fishUniqueContent } from '../fishUniqueContent';
import ExperienceForm from '@/components/ExperienceForm';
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

  if (!fish) return { title: 'Pez no encontrado - Pezcode' };

  return {
    title: `${fish.title} (${fish.scientific}) - Guía de Cuidados y Ficha Técnica | Pezcode`,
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

        {/* Hook Banner - Dato Curioso */}
        <div className="mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-6 md:p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -right-8 -top-8 opacity-10">
              <Sparkles size={140} />
            </div>
            <div className="relative z-10">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-200 mb-2">🎣 ¿Sabías que...?</p>
              <p className="text-lg md:text-xl font-bold leading-relaxed">
                {fishUniqueContent[fish.id]?.hook
                  ?? `El ${fish.title} (${fish.scientific}) es una especie fascinante originaria de ${fish.origin}. En su hábitat natural, estos peces han evolucionado durante millones de años para adaptarse perfectamente a las condiciones específicas de su ecosistema, desarrollando comportamientos y características que los hacen únicos en el mundo de la acuariofilia.`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Banner de Enlace a Guía Maestra por Categoría */}
        {(() => {
          const guideMap: Record<string, { id: string; label: string }> = {
            'Tetra':        { id: 'guia-tetras',                 label: 'Guía Maestra de Tetras' },
            'Loricárido':   { id: 'guia-loricariidos',            label: 'Guía Maestra de Loricáridos' },
            'Vivíparo':     { id: 'guia-viviparios',             label: 'Guía Maestra de Vivíparos' },
            'Cíclido':      { id: 'guia-ciclidos-sudamericanos', label: 'Guía Maestra de Cíclidos' },
            'Corydoras':    { id: 'guia-corydoras',              label: 'Guía Maestra de Corydoras' },
          };
          const guide = guideMap[fish.category];
          if (!guide) return null;
          return (
            <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Link href={`/aprende/${guide.id}`}
                className="flex items-center gap-4 bg-white border-2 border-blue-100 hover:border-blue-400 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all group">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                  <BookOpen size={22} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-0.5">
                    ¿Eres nuevo con el {fish.title}?
                  </p>
                  <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">
                    Lee nuestra {guide.label} →
                  </p>
                </div>
              </Link>
            </div>
          );
        })()}

        {/* Slot de Anuncio AdSense */}
        <div className="mb-8">
          <ins
            className="adsbygoogle"
            style={{ display: 'block', textAlign: 'center' }}
            data-ad-client="ca-pub-3749149522926362"
            data-ad-slot="auto"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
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
              <div className="mt-8 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <p className="text-sm text-blue-800 leading-relaxed">
                  <strong>Nombre científico:</strong> <em>{fish.scientific}</em> · <strong>Origen:</strong> {fish.origin} · <strong>Dificultad:</strong> {fish.difficulty} · <strong>Categoría:</strong> {fish.category}
                </p>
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

        {/* SECCIÓN: Guía de Cuidados Expandida */}
        <div className="mb-16 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          <section className="glass p-10 md:p-14 rounded-[3rem] border-white/80 shadow-2xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                <BookOpen size={24} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">Guía Completa de Cuidados</h2>
            </div>

            <div className="prose prose-slate prose-lg max-w-none">
              {/* Config del Acuario */}
              <h3 className="text-2xl font-bold text-slate-900 mt-0 mb-4">🏠 Configuración Ideal del Acuario</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Para mantener un <strong>{fish.title}</strong> (<i>{fish.scientific}</i>) en condiciones óptimas, es fundamental replicar su
                hábitat natural lo más fielmente posible. Esta especie proviene de <strong>{fish.origin}</strong>, donde habita en {fish.habitat.toLowerCase()}.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 not-prose">
                <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-blue-900 mb-2 text-sm uppercase tracking-widest">Parámetros del Agua</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>🌡️ Temperatura: <strong>{fish.params.temp}</strong></li>
                    <li>💧 pH: <strong>{fish.params.ph}</strong></li>
                    <li>🔬 Dureza (GH): <strong>{fish.params.gh}</strong></li>
                  </ul>
                </div>
                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
                  <h4 className="font-bold text-emerald-900 mb-2 text-sm uppercase tracking-widest">Acuario Recomendado</h4>
                  <p className="text-sm text-emerald-800">{fish.aquarium}</p>
                  <p className="text-xs text-emerald-600 mt-2">
                    Nivel de dificultad: <strong>{fish.difficulty}</strong>
                  </p>
                </div>
              </div>

              {/* Biotopo */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🌿 Cómo Replicar su Hábitat Natural</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                El secreto para tener un <strong>{fish.title}</strong> saludable y con colores vibrantes es simular las condiciones de {fish.origin}.
                {fishUniqueContent[fish.id]?.habitatDetail
                  ? ` ${fishUniqueContent[fish.id].habitatDetail}`
                  : ' Investiga las condiciones específicas de su biotopo natural. En general, combina sustrato adecuado (arena para peces de fondo, grava para otros), decoración natural (rocas, madera, hojas secas) y plantas vivas que ayuden a mantener la calidad del agua.'
                }
              </p>
              <div className="bg-green-50 p-6 rounded-2xl border border-green-100 mb-8 not-prose">
                <h4 className="font-bold text-green-900 mb-3 text-sm uppercase tracking-widest">
                  🌱 Plantas Ideales para {fish.category === 'Laberíntidos' ? 'Acuarios de Agua Blanda' : fish.category === 'Vivíparos' ? 'Acuarios de Agua Dura' : fish.category === 'Cíclidos' ? 'Acuarios con Cíclidos' : fish.category === 'Tetras' ? 'Acuarios Amazónicos' : fish.category === 'Corydoras' ? 'Fondos Arenosos' : fish.category === 'Loricáridos' ? 'Acuarios con Loricáridos' : fish.category === 'Ciprínidos' ? 'Biotopo del Sudeste Asiático' : fish.category === 'Goldfish' ? 'Acuarios de Agua Fría' : fish.category === 'Killifish' ? 'Nano Acuarios Biotopo' : 'este Acuario'}
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-green-800">
                  {fish.category === 'Laberíntidos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne</p><p className="text-xs">Prospera en agua ácida blanda</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Sin CO₂, resistente y lowtech</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Salvinia natans</p><p className="text-xs">Flotante, filtra luz intensa</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Pistia stratiotes</p><p className="text-xs">Flotante, raíces como refugio</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Atado a madera, sin sustrato</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Tapiza madera y esconde alevines</p></div>
                  </>) : fish.category === 'Vivíparos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Vallisneria</p><p className="text-xs">Prospera en agua dura y alcalina</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Egeria densa</p><p className="text-xs">Crecimiento rápido, consume nitratos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Bacopa monnieri</p><p className="text-xs">Resistente al pH alcalino</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Sagittaria subulata</p><p className="text-xs">Tapiza fondos, alevines se refugian</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cabomba caroliniana</p><p className="text-xs">Refugio denso para crías</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ceratophyllum</p><p className="text-xs">Flotante libre, sin raíces</p></div>
                  </>) : fish.category === 'Cíclidos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias barteri</p><p className="text-xs">Hojas resistentes a excavaciones</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus bleheri</p><p className="text-xs">Raíces firmes difíciles de arrancar</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Atado a madera, invulnerable</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Bolbitis heudelotii</p><p className="text-xs">Acuática resistente a mordisqueos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Microsorum pteropus</p><p className="text-xs">Sobre roca o madera, robusto</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ceratophyllum</p><p className="text-xs">Flotante libre, añade oxígeno</p></div>
                  </>) : fish.category === 'Tetras' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus tenellus</p><p className="text-xs">Carpeta de fondo amazónica</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ludwigia arcuata</p><p className="text-xs">Tallo rojo, contraste visual</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Alternanthera reineckii</p><p className="text-xs">Color intenso en agua blanda</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Tapiza raíces y decoración</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne wendtii</p><p className="text-xs">Fondo, agua blanda amazónica</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Hojas de Catappa</p><p className="text-xs">Taninos naturales del Amazonas</p></div>
                  </>) : fish.category === 'Corydoras' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Compatible con arena fina</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Atado a madera, sin sustrato</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus bleheri</p><p className="text-xs">Espada amazónica en arena</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Staurogyne repens</p><p className="text-xs">Tapeta densa de fondo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Bacopa compact</p><p className="text-xs">Tallo bajo y fácil</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Tapiza rocas y madera</p></div>
                  </>) : fish.category === 'Loricáridos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias barteri</p><p className="text-xs">Resistente a la raspa constante</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Hojas duras, no la comen</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Madera de Mopani</p><p className="text-xs">Fuente de lignina esencial</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Proporciona biofilm y algas</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus</p><p className="text-xs">Hojas anchas para descanso</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Vallisneria</p><p className="text-xs">Fondo, no la consumen</p></div>
                  </>) : fish.category === 'Ciprínidos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne balansae</p><p className="text-xs">Asiática, agua neutra-ácida</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Rotala indica</p><p className="text-xs">Tallo del sudeste asiático</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Oriundo de Asia, versatil</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Microsorum nativo de Asia</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Limnophila sessiflora</p><p className="text-xs">Tallo asiático vistoso</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Nymphaea lotus</p><p className="text-xs">Nenúfar tigre asiático</p></div>
                  </>) : fish.category === 'Goldfish' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias</p><p className="text-xs">Hojas duras, difícil de devorar</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Egeria densa</p><p className="text-xs">Comestible, consume nitratos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Sabor amargo que los repele</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Hornwort</p><p className="text-xs">Resistente al mordisqueo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Frogbit flotante</p><p className="text-xs">Crecimiento rápido, filtra luz</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Vallisneria</p><p className="text-xs">Para variantes más pequeñas</p></div>
                  </>) : fish.category === 'Killifish' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Sustrato de puesta ideal</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Riccia fluitans</p><p className="text-xs">Flotante, puesta de huevos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ceratophyllum</p><p className="text-xs">Flotante libre, sombra natural</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Pistia stratiotes</p><p className="text-xs">Raíces como refugio y puesta</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Resistente a pH variable</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne</p><p className="text-xs">Fondo, agua blanda africana</p></div>
                  </>) : (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias</p><p className="text-xs">Fácil, baja luz</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Resistente, sin sustrato</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Vallisneria</p><p className="text-xs">Fondo, fácil propagación</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Refugio para alevines</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne</p><p className="text-xs">Media, raíz fuerte</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Salvinia</p><p className="text-xs">Flotante, sombra natural</p></div>
                  </>)}
                </div>
              </div>

              {/* Mantenimiento */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🔧 Protocolo de Mantenimiento para el {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                El {fish.title} tiene dificultad <strong>{fish.difficulty}</strong>, lo que determina la intensidad del mantenimiento requerido.
                Sus parámetros objetivo son pH {fish.params.ph} y temperatura {fish.params.temp} — la consistencia importa más que la perfección puntual.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 not-prose">
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Cambios de agua:</strong> {fish.difficulty === 'Experto' ? '30-50% cada 2-3 días — los nitratos deben mantenerse bajo 10 ppm para esta especie sensible.' : fish.difficulty === 'Intermedio' ? '25-30% dos veces por semana con agua acondicionada a la temperatura exacta del acuario.' : '20-25% semanal con agua tratada con acondicionador a la misma temperatura del acuario.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Dureza objetivo ({fish.params.gh}):</strong> {fish.difficulty === 'Experto' ? 'Mide la conductividad con un TDS-metro regularmente. Variaciones bruscas de GH pueden estresar esta especie exigente.' : fish.difficulty === 'Intermedio' ? 'Verifica el GH cada dos semanas con reactivos líquidos. Ajusta con agua osmotizada o mineralizante según necesidad.' : 'Comprueba el GH mensualmente. La mayoría de aguas del grifo son adecuadas con un simple acondicionador.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Test de parámetros:</strong> Amoniaco y nitritos SIEMPRE en 0 ppm. {fish.difficulty === 'Experto' ? 'Test cada 2 días con reactivos líquidos — las tiras comerciales tienen un margen de error inaceptable para esta especie.' : 'Usa el API Master Kit semanalmente. Las tiras de pH tienen hasta un 30% de error.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Filtración y sustrato:</strong> {fish.category === 'Corydoras' || fish.category === 'Loricáridos' ? 'Arena fina es obligatoria para proteger los barbillones y el vientre. Aplica sifón suave durante cada cambio — estos peces revuelven el fondo constantemente.' : fish.category === 'Cíclidos' && fish.difficulty === 'Experto' ? 'Filtración biológica masiva (2-3× el volumen/hora). Nunca cambies los medios biológicos — solo enjuágalos con agua del acuario.' : 'Limpia el prefiltro mensualmente. Enjuaga los medios biológicos con agua del acuario, nunca con agua del grifo (mata las bacterias nitrificantes).'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Observación diaria:</strong> Un {fish.title} sano muestra colores vivos, apetito inmediato y natación activa. Inapetencia repentina, opacidad de color o nado errático son señales de alerta que requieren test de parámetros inmediato.</span>
                  </li>
                </ul>
              </div>

              {/* Alimentación Detallada */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🍽️ Nutrición Específica del {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {fish.feeding}{' '}
                {fish.category === 'Loricáridos' ? `Como loricárido, el ${fish.title} raspa algas y biofilm constantemente — subestimar esta necesidad causa deficiencias nutricionales graves.` : fish.category === 'Goldfish' ? `Los Goldfish producen desechos excepcionales por su metabolismo rápido: no sobrealimentes jamás. Máximo lo que consuman en 2 minutos.` : fish.category === 'Corydoras' ? `El ${fish.title} busca alimento en el fondo y necesita que la comida llegue abajo. Aliméntalo al apagar la luz cuando es más activo.` : `La regla de oro: alimenta 2-3 veces al día en porciones que consuman en 2-3 minutos. El sobrealimento es la causa #1 de amoniaco elevado.`}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 not-prose">
                {fish.category === 'Loricáridos' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🪵</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Madera (siempre disponible)</h4>
                    <p className="text-xs text-amber-800">Un trozo de madera de mopani o catappa en el acuario permanentemente. Raspa lignina y celulosa del biofilm.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Vegetales blanqueados (3×/semana)</h4>
                    <p className="text-xs text-green-800">Calabacín o pepino 30 segundos en microondas, enfriar y sumergir. Retirar a las 24 h.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">💊</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Pastillas de fondo (al anochecer)</h4>
                    <p className="text-xs text-orange-800">Hikari Algae Wafers o Spirulina. Administrar al apagar la luz — activo nocturno y evita competencia de día.</p>
                  </div>
                </>) : fish.category === 'Corydoras' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">💊</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pastillas de fondo (60%)</h4>
                    <p className="text-xs text-amber-800">Hikari Sinking Wafers o Catfish Pellets. Administrar al apagar la luz para máxima ingesta.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Artemia congelada (30%)</h4>
                    <p className="text-xs text-orange-800">Proteína premium 3-4 veces por semana. Aliméntala antes de apagar la luz para que compita activamente.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Verduras (10%)</h4>
                    <p className="text-xs text-red-800">Calabacín o espinaca blanqueada una vez por semana. Alimento fibroso preventivo.</p>
                  </div>
                </>) : fish.category === 'Goldfish' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🍃</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pellets de Goldfish (50%)</h4>
                    <p className="text-xs text-amber-800">Fórmula baja en proteína (30-35%) y alta en fibra. Nunca uses escamas tropicales — causan problemas digestivos.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🥬</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Vegetales frescos (35%)</h4>
                    <p className="text-xs text-green-800">Lechuga romana, espinaca, guisantes pelados sin sal. La fibra previene estreñimiento y vejiga natatoria.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Proteína (15%)</h4>
                    <p className="text-xs text-orange-800">Artemia o gusano de sangre congelado 1-2× semana máximo. El exceso de proteína daña los riñones.</p>
                  </div>
                </>) : fish.category === 'Vivíparos' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Escamas y pellets (60%)</h4>
                    <p className="text-xs text-amber-800">Tetra Pro Color o Hikari Micro Pellets. Proteína 38-42%. Base diaria que cubre necesidades completas.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🌿</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Spirulina y vegetales (25%)</h4>
                    <p className="text-xs text-green-800">Los vivíparos son omnívoros con marcada preferencia vegetal. Pastillas de spirulina o lechuga blanqueada 3× semana.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Proteína viva/congelada (15%)</h4>
                    <p className="text-xs text-orange-800">Artemia o dafnia 2-3× semana. Estimula la reproducción activa y potencia los colores.</p>
                  </div>
                </>) : fish.category === 'Cíclidos' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pellets de cíclido (65%)</h4>
                    <p className="text-xs text-amber-800">Proteína 40-45%: Northfin Cichlid o Hikari Cichlid Bio-Gold. Adapta el tamaño del pellet al pez.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Proteína viva/congelada (30%)</h4>
                    <p className="text-xs text-orange-800">Artemia, gusano de sangre, calamar picado. Los cíclidos exigen proteína de calidad para colores y salud máximos.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Suplemento vegetal (5%)</h4>
                    <p className="text-xs text-red-800">Spirulina para cíclidos africanos (Mbuna). Los sudamericanos prefieren dieta carnívora con mínimo vegetal.</p>
                  </div>
                </>) : fish.category === 'Tetras' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🫧</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Micro pellets (65%)</h4>
                    <p className="text-xs text-amber-800">Tamaño máximo 0.5mm. Tetra Micro Crisps o JBL MicroPellets. Los tetras tienen bocas pequeñas — las escamas grandes no las tragan.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦠</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Artemia nauplii (25%)</h4>
                    <p className="text-xs text-orange-800">Artemia recién eclosionada o congelada micro-sized. Máxima intensidad de color e inmunidad.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🪱</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Dafnia y micro-gusanos (10%)</h4>
                    <p className="text-xs text-red-800">Dafnia congelada o micro-gusanos 2× semana. Estimula el comportamiento de caza natural del cardumen.</p>
                  </div>
                </>) : (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Base Diaria (70%)</h4>
                    <p className="text-xs text-amber-800">Pellets o escamas de calidad premium. Busca proteína &gt;40% en la etiqueta.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Suplemento (25%)</h4>
                    <p className="text-xs text-orange-800">Artemia, dafnia o larva de mosquito congelada. 2-3 veces por semana.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🪱</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Especial (5%)</h4>
                    <p className="text-xs text-red-800">Alimento vivo, vegetales blanqueados o spirulina para variedad nutricional.</p>
                  </div>
                </>)}
              </div>

              {/* Reproducción */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🥚 Reproducción del {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {fishUniqueContent[fish.id]?.reproductionTip
                  ?? `La reproducción del ${fish.title} en cautividad requiere condiciones específicas según la especie. En general, necesitarás un tanque de cría separado con parámetros de agua optimizados, buena alimentación con alimento vivo previo al desove, y mucha paciencia. Investiga los requisitos específicos de tu especie para maximizar las posibilidades de éxito.`
                }
              </p>

              {/* Comportamiento Social */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🐠 Comportamiento Social y Compatibilidad</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                El <strong>{fish.title}</strong> tiene un comportamiento <strong>{fish.behavior.toLowerCase()}</strong>.
                En cuanto a compatibilidad: {fish.compatibility.toLowerCase()}.
                Observar el comportamiento de tus peces es la herramienta más importante para detectar problemas
                de salud tempranamente – un pez que cambia sus hábitos (deja de comer, se aísla o nada erráticamente) envía una señal de alerta.
              </p>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 mb-4 not-prose">
                <h4 className="font-bold text-indigo-900 mb-3 text-sm uppercase tracking-widest">Mejores Compañeros de Tanque</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  {fish.category === 'Cíclidos' ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otros cíclidos</p><p className="text-xs">De tamaño similar</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Plecostomus</p><p className="text-xs">Limpiador de fondo</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Peces gato</p><p className="text-xs">Synodontis spp.</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Loricáridos</p><p className="text-xs">Resistentes</p></div>
                    </>
                  ) : fish.category === 'Tetras' ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Corydoras</p><p className="text-xs">Fondo pacífico</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otros tetras</p><p className="text-xs">Cardumen mixto</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Rasboras</p><p className="text-xs">Pacíficos</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otocinclus</p><p className="text-xs">Come-algas</p></div>
                    </>
                  ) : fish.category === 'Vivíparos' ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otros vivíparos</p><p className="text-xs">Guppys, Platys</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Corydoras</p><p className="text-xs">Fondo pacífico</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Neritinas</p><p className="text-xs">Caracoles limpiadores</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Tetras pacíficos</p><p className="text-xs">Neones, Cardenales</p></div>
                    </>
                  ) : (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Corydoras</p><p className="text-xs">Fondo pacífico</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Caracoles</p><p className="text-xs">Neritinas</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Rasboras</p><p className="text-xs">Pequeños y pacíficos</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otocinclus</p><p className="text-xs">Come-algas tímido</p></div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SECCIÓN: Enfermedades Comunes */}
        <div className="mb-16">
          <section className="glass p-10 md:p-12 rounded-[3rem] border-white/80 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                <Activity size={24} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Enfermedades Comunes del {fish.title}</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Como todas las especies de acuario, el <strong>{fish.title}</strong> es susceptible a ciertas enfermedades, especialmente cuando
              los parámetros del agua no son los óptimos o el pez está estresado. La prevención siempre es mejor que el tratamiento.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">🔴 Ich (Punto Blanco)</h4>
                <p className="text-sm text-rose-800">Puntos blancos como granos de sal. Causado por Ichthyophthirius. Se trata con termoterapia (30°C) + medicamento específico.</p>
                <Link href="/aprende/ich" className="text-xs text-rose-600 font-bold hover:underline mt-2 block">Ver tratamiento completo →</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">🟡 Podredumbre de Aletas</h4>
                <p className="text-sm text-rose-800">Aletas deshilachadas con bordes blancos/rojos. Causado por bacterias oportunistas por mala calidad del agua.</p>
                <Link href="/aprende/enfermedades" className="text-xs text-rose-600 font-bold hover:underline mt-2 block">Ver guía de enfermedades →</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">⚪ Hongo (Saprolegnia)</h4>
                <p className="text-sm text-rose-800">Parches blancos algodonosos sobre heridas. Se previene manteniendo agua limpia y evitando lesiones en los peces.</p>
                <Link href="/aprende/enfermedades" className="text-xs text-rose-600 font-bold hover:underline mt-2 block">Ver tratamiento →</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">🟤 Estrés Crónico</h4>
                <p className="text-sm text-rose-800">Colores pálidos, inapetencia, nado errático. Causado por parámetros incorrectos, hacinamiento o compañeros agresivos.</p>
                <Link href="/aprende/quimica" className="text-xs text-rose-600 font-bold hover:underline mt-2 block">Revisar parámetros →</Link>
              </div>
            </div>
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
              <p className="text-sm text-emerald-800"><strong>💡 Prevención:</strong> El 90% de las enfermedades se previene con: agua limpia (cambios semanales del 25%), buena alimentación variada, y evitar el estrés (no sobrepoblar, compañeros compatibles, escondites adecuados). <Link href="/diagnostico" className="text-emerald-600 font-bold hover:underline">Usar Diagnóstico Pro →</Link></p>
            </div>
          </section>
        </div>

        {/* Errores Comunes - Expandido */}
        <div className="mb-16">
          <div className="bg-amber-50 p-8 md:p-10 rounded-[2.5rem] border border-amber-200">
            <h3 className="text-2xl font-black text-amber-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">⚠️</span>
              Los 6 Errores Más Graves al Cuidar un {fish.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #1 No ciclar el acuario</h4>
                <p className="text-sm text-amber-800">Agregar peces sin ciclar causa el 60% de las muertes en principiantes. Se necesitan 4-6 semanas de ciclado. <Link href="/aprende/ciclado" className="text-amber-600 font-bold hover:underline">Guía de ciclado →</Link></p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #2 Parámetros incorrectos</h4>
                <p className="text-sm text-amber-800">Requiere pH de {fish.params.ph} y {fish.params.temp}. Fuera de rango = estrés crónico = enfermedades. <Link href="/aprende/quimica" className="text-amber-600 font-bold hover:underline">Química del agua →</Link></p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #3 Acuario muy pequeño</h4>
                <p className="text-sm text-amber-800">Mínimo: {fish.aquarium}. Un acuario pequeño causa hacinamiento, peleas y amoníaco letal.</p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #4 Sobrealimentación</h4>
                <p className="text-sm text-amber-800">La comida no consumida genera amoníaco en horas. Máximo: lo que coman en 2-3 minutos. <Link href="/aprende/nutricion" className="text-amber-600 font-bold hover:underline">Guía de nutrición →</Link></p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #5 Compañeros incorrectos</h4>
                <p className="text-sm text-amber-800">{fish.compatibility}. Mezclar peces incompatibles causa estrés, peleas y muertes graduales.</p>
              </div>
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #6 No hacer cambios de agua</h4>
                <p className="text-sm text-amber-800">Los nitratos se acumulan invisiblemente. Cambios del 25% semanales son OBLIGATORIOS, no opcionales. <Link href="/aprende/filtracion" className="text-amber-600 font-bold hover:underline">Guía de filtración →</Link></p>
              </div>
            </div>
          </div>
        </div>

        {/* NUEVA: Curiosidades / Fun Facts */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-violet-50 to-indigo-50 p-8 md:p-10 rounded-[2.5rem] border border-violet-200">
            <h3 className="text-2xl font-black text-violet-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">🧠</span>
              Curiosidades Increíbles sobre el {fish.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>🔬 Ciencia:</strong> {fishUniqueContent[fish.id]?.curiosities?.[0]
                    ?? `La mayoría de peces ornamentales pueden percibir colores que los humanos no vemos, incluyendo luz ultravioleta. Esto les permite reconocer patrones en otros peces que son invisibles para nosotros.`
                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>🌍 En la Naturaleza:</strong> {fishUniqueContent[fish.id]?.curiosities?.[1]
                    ?? `El ${fish.title} habita en ${fish.habitat.toLowerCase()}. Los ecosistemas acuáticos de ${fish.origin} son algunos de los más biodiversos del mundo, con miles de especies aún sin describir científicamente.`
                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>💡 Dato Pro:</strong> {fishUniqueContent[fish.id]?.curiosities?.[2]
                    ?? (fishUniqueContent[fish.id]?.careTip
                      ?? `El ${fish.title} requiere atención específica según su nivel de dificultad (${fish.difficulty}). Un mantenimiento constante y parámetros estables son la clave del éxito con esta especie.`)
                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>📊 En Acuariofilia:</strong> La categoría <strong>{fish.category}</strong> es una de las más populares del hobby a nivel mundial.
                  Se estima que hay más de 300 millones de peces ornamentales en acuarios domésticos en todo el mundo, y los {fish.category.toLowerCase()} representan
                  una proporción significativa. El hobby de la acuariofilia mueve más de 15 mil millones de dólares anuales globalmente.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Expandido - 6 preguntas */}
        <div className="mb-16">
          <section className="glass p-10 md:p-12 rounded-[3rem] border-white/80 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                <HelpCircle size={24} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Preguntas Frecuentes sobre el {fish.title}</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Qué tan difícil es cuidar un {fish.title}?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  El nivel de dificultad es &quot;<strong>{fish.difficulty}</strong>&quot;.
                  {fish.difficulty === 'Fácil'
                    ? ' Ideal para principiantes por su resistencia y adaptabilidad. Tolera variaciones moderadas de parámetros y suele tener temperamento pacífico. Es una excelente especie para aprender los fundamentos del hobby.'
                    : fish.difficulty === 'Intermedio'
                      ? ' Requiere conocimientos básicos de química del agua y mantenimiento constante. No es la mejor opción para un primer acuario, pero es alcanzable con algo de experiencia y dedicación.'
                      : ' Requiere experiencia avanzada, parámetros de agua muy específicos y un acuario maduro. Solo recomendada para acuaristas que ya han mantenido exitosamente otras especies durante al menos un año.'}
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Qué come un {fish.title} y cuántas veces al día?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.feeding} Alimenta 2-3 veces al día en porciones que se consuman en 2-3 minutos. Varía la dieta entre escamas/pellets de calidad (base),
                  alimento congelado (artemia, dafnia), y ocasionalmente alimento vivo. Un día de ayuno a la semana es beneficioso para su sistema digestivo.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Es compatible el {fish.title} con otros peces?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.compatibility} La compatibilidad depende del tamaño del acuario, la cantidad de escondites y si los compañeros comparten requisitos similares de
                  temperatura ({fish.params.temp}) y pH ({fish.params.ph}). Siempre investiga antes de añadir nuevas especies.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿De dónde es originario y cómo es su hábitat?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Originario de <strong>{fish.origin}</strong>. En su hábitat natural vive en {fish.habitat.toLowerCase()}.
                  Replicar estas condiciones – temperatura, pH, dureza, decoración – es clave para mantener peces saludables, con colores vivos y comportamiento natural.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Cuánto vive un {fish.title} en cautividad?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.category === 'Vivíparos'
                    ? `La mayoría de vivíparos como el ${fish.title} viven entre 2 y 4 años en cautividad con buen cuidado. Algunos ejemplares excepcionales alcanzan los 5 años. La calidad del agua y la genética son los principales factores.`
                    : fish.category === 'Cíclidos'
                      ? `Los cíclidos como el ${fish.title} pueden vivir entre 5 y 15 años dependiendo de la especie. Los cíclidos enanos suelen vivir 3-5 años, mientras que los grandes (Oscars, Escalares) pueden superar los 10 años fácilmente.`
                      : fish.category === 'Tetras'
                        ? `Los tetras como el ${fish.title} viven típicamente entre 3 y 8 años en cautividad. Un cardumen bien mantenido con parámetros estables y buena alimentación puede alcanzar la parte alta de este rango.`
                        : fish.category === 'Laberíntidos'
                          ? `Los laberíntidos como el ${fish.title} viven entre 2 y 5 años. Los Bettas suelen vivir 2-3 años, mientras que los Gouramis más grandes pueden alcanzar los 5-8 años con cuidados óptimos.`
                          : `Con cuidados óptimos, el ${fish.title} puede vivir varios años en cautividad. La longevidad depende de la calidad del agua, la alimentación, el estrés ambiental y la genética del ejemplar.`
                  }
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Puedo reproducir el {fish.title} en casa?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.category === 'Vivíparos'
                    ? `¡Sí, es una de las especies más fáciles de reproducir! De hecho, el desafío suele ser controlar la sobrepoblación. Si tienes machos y hembras juntos, las crías son casi inevitables.`
                    : fish.difficulty === 'Fácil'
                      ? `Es posible con las condiciones adecuadas. Necesitarás un tanque de cría separado y alimentación de alta calidad previo al desove. No es el pez más difícil de criar, pero requiere preparación.`
                      : `Es posible pero requiere experiencia y condiciones específicas. Investiga los requisitos exactos de tu especie antes de intentarlo – un tanque de cría dedicado es casi obligatorio.`
                  }
                  {' '}Para más información, consulta nuestra <Link href="/aprende/guppys" className="text-indigo-600 font-bold hover:underline">guía de reproducción</Link>.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sección de experiencias de la comunidad */}
        <div className="mt-16 border-t border-slate-200 pt-16">
          <ExperienceForm fishTitle={fish.title} fishId={fish.id} />
        </div>

        <div className="mt-8 border-t border-slate-200 pt-16">
          <MoreArticles currentFishCategory={fish.category} />
        </div>
      </div>
    </div>
  );
}