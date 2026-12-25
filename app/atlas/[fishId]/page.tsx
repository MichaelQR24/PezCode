import { getAllFish, getFishById } from '@/lib/fishService';
import { fishUniqueContent } from '../fishUniqueContent';
import { v2SpeciesMap } from './v2/data';
import { FishDetailV2 } from './v2/components/FishDetailV2';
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
import AiImageNote from '@/components/AiImageNote';
import { getSpeciesImageAlt, getSpeciesImageSrc, getSpeciesShareImageUrl } from '@/lib/imageUtils';
import PezPhotoPlaceholder from '@/components/PezPhotoPlaceholder';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import MoreArticles from '@/components/MoreArticles';
import { AtlasVarietyNav } from '@/components/AtlasVarietyNav';
import { getStoryByFishId } from '../stories';
import { BehindTheGlass } from '@/components/BehindTheGlass';

function ensureCleanSentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function formatFishSeoTitle(fish: { title: string; scientific: string }): string {
  const cleanTitle = fish.title.replace(/\s*\([^)]*\)/g, '').split('/')[0].trim();
  let candidate = `${cleanTitle} (${fish.scientific}) - Cuidados | Pezcode`;
  if (candidate.length <= 65) return candidate;
  const shortSci = fish.scientific.replace(/var\..*$/, '').replace(/\s*\/\s*.*$/, '').trim();
  candidate = `${cleanTitle} (${shortSci}) - Cuidados | Pezcode`;
  if (candidate.length <= 65) return candidate;
  candidate = `${cleanTitle} - Cuidados y Acuario | Pezcode`;
  if (candidate.length <= 65) return candidate;
  return `${cleanTitle} - Cuidados | Pezcode`;
}

function formatFishSeoDescription(fish: { title: string; scientific: string; params: { ph: string; temp: string } }): string {
  const cleanTitle = fish.title.replace(/\s*\([^)]*\)/g, '').split('/')[0].trim();
  const shortSci = fish.scientific.replace(/var\..*$/, '').replace(/\s*\/\s*.*$/, '').trim();
  return `Ficha técnica de ${cleanTitle} (${shortSci}): pH ${fish.params.ph}, temp ${fish.params.temp}, volumen mínimo, alimentación y compatibilidad en Pezcode.`;
}

export async function generateStaticParams() {
  const fishList = await getAllFish();
  return fishList.map((fish) => ({
    fishId: fish.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;
  const rawFish = await getFishById(fishId);

  if (!rawFish) {
    notFound();
  }

  const v2Data = v2SpeciesMap[fishId];
  if (v2Data) {
    return {
      title: v2Data.seoTitle,
      description: v2Data.seoDescription,
      keywords: [rawFish.title, rawFish.scientific, 'cuidados de peces', 'acuariofilia', rawFish.category, 'ficha técnica peces', 'pezcode'],
      alternates: {
        canonical: `https://pezcode.me/atlas/${rawFish.id}`,
      },
      openGraph: {
        title: `${rawFish.title} - Guía Especializada de Cuidados`,
        description: v2Data.seoDescription,
        images: [
          {
            url: getSpeciesShareImageUrl(rawFish.image),
            width: 1200,
            height: 630,
            alt: `Pez ${rawFish.title}`,
          },
        ],
      },
    };
  }

  const fish = rawFish.id === 'ancistrus'
    ? {
      ...rawFish,
      aquarium: rawFish.aquarium.replace(
        /Necesitan troncos de madera natural para la digestión \(celulosa\)\./i,
        'Se recomienda incluir troncos de madera natural como refugio y superficie de pastoreo de biofilm.'
      ),
      feeding: rawFish.feeding.replace(
        /Necesitan celulosa de la madera para digerir, por lo que el tronco en el acuario no es opcional\./i,
        'Aprovechan los troncos de madera natural como refugio y superficie de pastoreo de biofilm y perifiton.'
      ),
      longDescription: rawFish.longDescription.replace(
        /Poseen un sistema digestivo único que requiere celulosa para funcionar correctamente; por ello, la presencia de madera natural \(como troncos de Manglar o Mopani\) no es una opción estética, sino un requisito fisiológico vital\. Sin madera para "raspar", el Ancistrus sufrirá de malnutrición a largo plazo\./i,
        'Utilizan la madera natural (como troncos de Manglar o Mopani) como refugio diurno y como superficie de pastoreo donde raspan biofilm, perifiton y microorganismos asociados al sustrato.'
      ),
    }
    : rawFish;

  if (!fish) return { title: 'Pez no encontrado - Pezcode' };

  return {
    title: formatFishSeoTitle(fish),
    description: formatFishSeoDescription(fish),
    keywords: [fish.title, fish.scientific, 'cuidados de peces', 'acuariofilia', fish.category, 'ficha técnica peces', 'pezcode'],
    alternates: {
      canonical: `https://pezcode.me/atlas/${fish.id}`,
    },
    openGraph: {
      title: `${fish.title} - Ficha Técnica Completa`,
      description: formatFishSeoDescription(fish),
      images: [
        {
          url: getSpeciesShareImageUrl(fish.image),
          width: 1200,
          height: 630,
          alt: fish.category === 'Invertebrados' ? fish.title : `Pez ${fish.title}`,
        },
      ],
    },
  };
}

export default async function FishDetailPage({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params;
  const rawFish = await getFishById(fishId);
  const allFish = await getAllFish();

  if (!rawFish) {
    notFound();
  }

  const fish = rawFish.id === 'ancistrus'
    ? {
      ...rawFish,
      aquarium: rawFish.aquarium.replace(
        /Necesitan troncos de madera natural para la digestión \(celulosa\)\./i,
        'Se recomienda incluir troncos de madera natural como refugio y superficie de pastoreo de biofilm.'
      ),
      feeding: rawFish.feeding.replace(
        /Necesitan celulosa de la madera para digerir, por lo que el tronco en el acuario no es opcional\./i,
        'Aprovechan los troncos de madera natural como refugio y superficie de pastoreo de biofilm y perifiton.'
      ),
      longDescription: rawFish.longDescription.replace(
        /Poseen un sistema digestivo único que requiere celulosa para funcionar correctamente; por ello, la presencia de madera natural \(como troncos de Manglar o Mopani\) no es una opción estética, sino un requisito fisiológico vital\. Sin madera para "raspar", el Ancistrus sufrirá de malnutrición a largo plazo\./i,
        'Utilizan la madera natural (como troncos de Manglar o Mopani) como refugio diurno y como superficie de pastoreo donde raspan biofilm, perifiton y microorganismos asociados al sustrato.'
      ),
    }
    : rawFish;

  const v2Data = v2SpeciesMap[fishId];
  if (v2Data) {
    return <FishDetailV2 fish={fish} v2={v2Data} allFish={allFish} />;
  }

  const isInvertebrate = fish.category === 'Invertebrados';
  const isCorydoras = fish.id === 'cory' || fish.id.startsWith('corydoras-') || fish.scientific.toLowerCase().includes('corydoras');
  const isColdWater = fish.category === 'Agua Fría' || fish.category === 'Goldfish';
  const isCichlid = fish.category === 'Cíclidos' || fish.category === 'Cíclidos Enanos';
  const isKillifish = fish.category === 'Killis' || fish.category === 'Killifish';
  const isLoach = fish.category === 'Lochas';
  const behindStory = getStoryByFishId(fish.id);

  // Schema de Datos Estructurados (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": `${fish.title} - Ficha Técnica y Cuidados`,
    "description": fish.longDescription,
    "url": `https://pezcode.me/atlas/${fish.id}`,
    "about": {
      "@type": "Taxon",
      "name": fish.scientific,
      "alternateName": fish.title,
      "description": fish.longDescription,
      "image": getSpeciesShareImageUrl(fish.image),
      ...(fish.citation?.link ? { "sameAs": fish.citation.link } : {})
    }
  };

  const heroImage = getSpeciesImageSrc(fish.image, 'hero');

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

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <div className="w-full lg:w-1/2 relative mb-4 lg:mb-0">
              <div className="relative w-full aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 lg:h-[400px] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60 bg-gradient-to-br from-slate-900/10 via-blue-950/20 to-slate-900/30">
                {heroImage ? (
                  <>
                    <Image
                      src={heroImage}
                      alt={getSpeciesImageAlt(fish.id, fish.title, fish.scientific)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                      className="object-cover object-center"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent pointer-events-none"></div>
                  </>
                ) : (
                  <PezPhotoPlaceholder speciesName={fish.title} aspectClass="w-full h-full" />
                )}

                {/* Badge de Dificultad integrado sin desbordamiento */}
                <div className={`absolute bottom-3 sm:bottom-4 right-3 sm:right-6 px-4 sm:px-6 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-xl backdrop-blur-xl border border-white/80 font-black text-xs uppercase tracking-widest ${fish.difficulty === 'Fácil' ? 'bg-emerald-500/90 text-white' :
                  fish.difficulty === 'Intermedio' ? 'bg-blue-500/90 text-white' :
                    'bg-rose-500/90 text-white'
                  }`}>
                  {fish.difficulty}
                </div>
              </div>
              <AiImageNote speciesId={fish.id} />
            </div>

            <div className="w-full lg:w-1/2 space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight break-words">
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

        <AtlasVarietyNav currentFishId={fish.id} allFish={allFish} />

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
                  ?? `${fish.title} (${fish.scientific}) destaca en la acuariofilia por sus rasgos morfológicos y de comportamiento particulares. Su mantenimiento exitoso depende de respetar sus parámetros de agua (${fish.params.temp}, pH ${fish.params.ph}) y proporcionar un entorno acorde a sus necesidades biológicas.`
                }
              </p>
            </div>
          </div>
        </div>

        {/* Banner de Enlace a Guía Maestra por Categoría */}
        {(() => {
          const guideMap: Record<string, { id: string; label: string }> = {
            'Tetras':           { id: 'guia-tetras',                 label: 'Guía Maestra de Tetras' },
            'Loricáridos':      { id: 'guia-loricariidos',            label: 'Guía Maestra de Loricáridos' },
            'Vivíparos':        { id: 'guia-viviparios',             label: 'Guía Maestra de Vivíparos' },
            'Cíclidos':         { id: 'guia-ciclidos-sudamericanos', label: 'Guía Maestra de Cíclidos' },
            'Cíclidos Enanos':  { id: 'guia-ciclidos-sudamericanos', label: 'Guía Maestra de Cíclidos' },
            'Invertebrados':    { id: 'gambas-neocaridinas',         label: 'Guía de Gambas Neocaridinas' },
            'Corydoras':    { id: 'guia-corydoras',              label: 'Guía Maestra de Corydoras' },
          };
          const guide = isCorydoras
            ? { id: 'guia-corydoras', label: 'Guía Maestra de Corydoras' }
            : guideMap[fish.category];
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
                    ¿Buscas profundizar en {fish.title}?
                  </p>
                  <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">
                    Lee nuestra {guide.label} →
                  </p>
                </div>
              </Link>
            </div>
          );
        })()}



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
                  {isInvertebrate ? '¿Dudas con tus gambas?' : '¿Tu pez está enfermo?'}
                </h3>
                <p className="text-rose-800 text-sm font-medium mb-6 leading-relaxed">
                  {isInvertebrate ? <>Consulta nuestra guía especializada sobre parámetros, muda y cuidados para <strong>{fish.title}</strong>.</> : <>Si notas comportamientos extraños, manchas o falta de apetito en <strong>{fish.title}</strong>, usa nuestro sistema de diagnóstico avanzado.</>}
                </p>
                <Link
                  href={isInvertebrate ? '/aprende/gambas-neocaridinas' : '/diagnostico'}
                  className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest text-center block hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
                >
                  {isInvertebrate ? 'Ver Guía de Gambas' : 'Iniciar Diagnóstico Pro'}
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
                Para mantener a <strong>{fish.title}</strong> (<i>{fish.scientific}</i>) en condiciones óptimas, es fundamental adecuar el acuario a sus requerimientos biológicos.
                Procedencia registrada: <strong>{ensureCleanSentence(fish.origin)}</strong> Entorno de referencia: {ensureCleanSentence(fish.habitat)}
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
                El bienestar y la coloración de <strong>{fish.title}</strong> dependen de proporcionar un entorno estable y acorde a sus requerimientos.
                {fishUniqueContent[fish.id]?.habitatDetail
                  ? ` ${fishUniqueContent[fish.id].habitatDetail}`
                  : ` Combina un sustrato acorde a sus hábitos, refugios naturales y vegetación compatible con sus parámetros (${fish.params.temp}, pH ${fish.params.ph}).`
                }
              </p>
              <div className="bg-green-50 p-6 rounded-2xl border border-green-100 mb-8 not-prose">
                <h4 className="font-bold text-green-900 mb-3 text-sm uppercase tracking-widest">
                  🌱 Plantas Ideales para {isInvertebrate ? 'Gambarios y Nano Acuarios' : fish.category === 'Laberíntidos' ? 'Acuarios de Agua Blanda' : fish.category === 'Vivíparos' ? 'Acuarios de Agua Dura' : isCichlid ? 'Acuarios con Cíclidos' : fish.category === 'Tetras' ? 'Acuarios Amazónicos' : (isCorydoras || isLoach) ? 'Fondos Arenosos' : fish.category === 'Loricáridos' ? 'Acuarios con Loricáridos' : fish.category === 'Ciprínidos' ? 'Biotopo del Sudeste Asiático' : isColdWater ? 'Acuarios de Agua Fría' : isKillifish ? 'Nano Acuarios Biotopo' : 'este Acuario'}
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
                  </>) : isCichlid ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias barteri</p><p className="text-xs">Hojas firmes sobre roca o madera</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus bleheri</p><p className="text-xs">Raíces firmes difíciles de arrancar</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Atado a madera, invulnerable</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Bolbitis heudelotii</p><p className="text-xs">Helecho epífito de hojas firmes</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Microsorum pteropus</p><p className="text-xs">Sobre roca o madera, robusto</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ceratophyllum</p><p className="text-xs">Flotante libre, añade oxígeno</p></div>
                  </>) : fish.category === 'Tetras' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus tenellus</p><p className="text-xs">Carpeta de fondo amazónica</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ludwigia arcuata</p><p className="text-xs">Tallo rojo, contraste visual</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Alternanthera reineckii</p><p className="text-xs">Color intenso en agua blanda</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Tapiza raíces y decoración</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne wendtii</p><p className="text-xs">Fondo, agua blanda amazónica</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Hojas de Catappa</p><p className="text-xs">Taninos naturales del Amazonas</p></div>
                  </>) : (isCorydoras || isLoach) ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Compatible con arena fina</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Atado a madera, sin sustrato</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Echinodorus bleheri</p><p className="text-xs">Espada amazónica en arena</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Staurogyne repens</p><p className="text-xs">Tapeta densa de fondo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Bacopa compact</p><p className="text-xs">Tallo bajo y fácil</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Tapiza rocas y madera</p></div>
                  </>) : fish.category === 'Loricáridos' ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias barteri</p><p className="text-xs">Hojas firmes para pastoreo de biofilm</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Epífita resistente en troncos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Madera natural</p><p className="text-xs">Refugio y superficie de pastoreo de biofilm</p></div>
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
                  </>) : isColdWater ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias</p><p className="text-xs">Hojas duras, difícil de devorar</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Egeria densa</p><p className="text-xs">Comestible, consume nitratos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Sabor amargo que los repele</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Hornwort</p><p className="text-xs">Resistente al mordisqueo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Frogbit flotante</p><p className="text-xs">Crecimiento rápido, filtra luz</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Vallisneria</p><p className="text-xs">Para variantes más pequeñas</p></div>
                  </>) : isKillifish ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Sustrato de puesta ideal</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Riccia fluitans</p><p className="text-xs">Flotante, puesta de huevos</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Ceratophyllum</p><p className="text-xs">Flotante libre, sombra natural</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Pistia stratiotes</p><p className="text-xs">Raíces como refugio y puesta</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Resistente a pH variable</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne</p><p className="text-xs">Fondo, agua blanda africana</p></div>
                  </>) : isInvertebrate ? (<>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Musgo de Java</p><p className="text-xs">Acumula biofilm y protege crías juveniles</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Anubias nana</p><p className="text-xs">Superficie ideal para pastoreo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Helecho de Java</p><p className="text-xs">Resistente y sin abono agresivo</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Salvinia natans</p><p className="text-xs">Consume nitratos y da refugio</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Cryptocoryne</p><p className="text-xs">Raíz firme y hojas de descanso</p></div>
                    <div className="bg-white/60 p-3 rounded-xl text-center"><p className="font-bold">Hojas de Catappa</p><p className="text-xs">Aportan biofilm y taninos suaves</p></div>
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
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🔧 Protocolo de Mantenimiento para {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {fish.title} presenta un nivel de mantenimiento <strong>{fish.difficulty}</strong>.
                Sus parámetros objetivo son pH {fish.params.ph} y temperatura {fish.params.temp} — la consistencia importa más que la perfección puntual.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-8 not-prose">
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Cambios de agua:</strong> {isInvertebrate ? '10-15% semanal con agua declorada a igual temperatura y dureza para evitar choques osmóticos o mudas prematuras.' : fish.difficulty === 'Experto' ? 'Cambios parciales frecuentes con agua acondicionada a igual temperatura, manteniendo los nitratos en niveles bajos.' : fish.difficulty === 'Intermedio' ? 'Cambios parciales regulares (20-30% semanal) con agua acondicionada a la temperatura del acuario.' : 'Cambios parciales semanales (20-25%) con agua tratada con acondicionador a la misma temperatura del acuario.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Dureza objetivo ({fish.params.gh}):</strong> {isInvertebrate ? 'El aporte mineral (calcio y magnesio) dentro de este rango es indispensable para la formación del nuevo exoesqueleto tras cada muda.' : fish.difficulty === 'Experto' ? 'Mide la conductividad y dureza regularmente. Variaciones bruscas de GH pueden generar estrés osmótico.' : fish.difficulty === 'Intermedio' ? 'Verifica el GH periódicamente con reactivos líquidos. Ajusta con agua de ósmosis o sales minerales según necesidad.' : 'Comprueba el GH periódicamente para confirmar que el agua de red se mantiene dentro del rango recomendado.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Test de parámetros:</strong> Amoniaco y nitritos SIEMPRE en 0 ppm. Prioriza el uso de test de gotas frente a tiras reactivas para obtener lecturas más precisas de pH, KH y nitratos.</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Filtración y sustrato:</strong> {isInvertebrate ? 'Utiliza filtro de esponja o coloca una esponja prefiltro en la entrada del filtro para evitar succionar a las gambitas recién nacidas. Evita medicamentos antiparasitarios o alguicidas con cobre disuelto en el agua.' : (isCorydoras || isLoach) ? 'Se recomienda sustrato de arena fina o grava redondeada suave para proteger sus barbillones sensoriales y zona ventral. Realiza sifonados regulares del fondo.' : fish.category === 'Loricáridos' ? 'Requiere buena oxigenación, filtración eficiente ante su carga orgánica y superficies limpias con refugios o troncos naturales.' : isCichlid && fish.difficulty === 'Experto' ? 'Filtración biológica dimensionada con amplio material poroso. Enjuaga los medios biológicos únicamente con agua extraída del acuario.' : 'Limpia el prefiltro periódicamente y enjuaga el material biológico siempre con agua del propio acuario, nunca con agua clorada del grifo.'}</span>
                  </li>
                  <li className="flex items-start gap-3"><span className="text-emerald-500 font-bold">✓</span>
                    <span><strong>Observación diaria:</strong> {isInvertebrate ? `Ejemplares sanos de ${fish.title} pastorean constantemente sobre plantas y sustrato. La inmovilidad prolongada o una separación persistente del caparazón acompañada de letargia pueden asociarse a dificultades de muda o estrés ambiental, por lo que conviene revisar la estabilidad general del acuario.` : `Ejemplares sanos de ${fish.title} muestran coloración definida, respuesta activa al alimento y nado normal. La inapetencia repentina, las aletas plegadas o el aislamiento requieren revisar parámetros de inmediato.`}</span>
                  </li>
                </ul>
              </div>

              {/* Alimentación Detallada */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🍽️ Nutrición Específica de {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {ensureCleanSentence(fish.feeding)}{' '}
                {isInvertebrate ? `Como crustáceo detritívoro, ${fish.title} se alimenta de manera continua pastoreando biofilm y restos vegetales; ofrece pequeñas porciones específicas y retira cualquier sobrante a las pocas horas para no degradar el agua.` : fish.category === 'Loricáridos' ? `Dentro de los loricáridos, los requerimientos tróficos varían según el género (desde consumidores de biofilm y microalgas como Otocinclus hasta raspadores omnívoros de perifiton como Ancistrus); ofrece obleas de fondo y vegetales acordes a la dieta de ${fish.title}, empleando troncos naturales como refugio y superficie de pastoreo.` : isColdWater ? `Los ciprínidos de agua fría carecen de estómago diferenciado y producen abundante carga orgánica: ofrece porciones moderadas y prioriza alimentos de fácil digestión.` : isCorydoras ? `Como calíctido bentónico, ${fish.title} localiza su alimento en el sustrato mediante sus barbillones sensoriales y requiere comida hundible que llegue al fondo.` : isLoach ? `Como especie bentónica, ${fish.title} explora el sustrato y los refugios del fondo en busca de alimento hundible e invertebrados.` : `Ofrece raciones pequeñas que puedan ser consumidas en pocos minutos para evitar que el alimento sobrante se descomponga y eleve el amoniaco.`}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 not-prose">
                {isInvertebrate ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🍂</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Biofilm y Hojas Botánicas</h4>
                    <p className="text-xs text-amber-800">Hojas de Catappa, morera u ortiga seca proporcionan pastoreo continuo de microorganismos esenciales.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🥬</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Pellets para Gambas y Vegetales</h4>
                    <p className="text-xs text-green-800">Gránulos formulados para gambas (con oligoelementos equilibrados en trazas), espirulina y calabacín o espinaca blanqueada en porciones pequeñas.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦴</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Aporte Mineral para la Muda</h4>
                    <p className="text-xs text-orange-800">Calcio y minerales para el exoesqueleto, junto a trazas mínimas de cobre nutricional en la dieta para su hemocianina (distinto del cobre libre tóxico en medicamentos).</p>
                  </div>
                </>) : fish.category === 'Loricáridos' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🪵</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Madera y Superficies con Biofilm</h4>
                    <p className="text-xs text-amber-800">Los troncos naturales ofrecen refugio diurno y una superficie de pastoreo donde proliferan el biofilm y las microalgas que raspan especies como Ancistrus.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Vegetales Blanqueados y Algas</h4>
                    <p className="text-xs text-green-800">Calabacín, pepino o espinaca escaldada (retirar restos antes de 12-24 h) junto con biofilm y microalgas naturales.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">💊</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Obleas y Pastillas de Fondo</h4>
                    <p className="text-xs text-orange-800">Pastillas hundibles vegetales o mixtas según el gremio trófico de la especie, ofrecidas preferentemente con luz tenue.</p>
                  </div>
                </>) : (isCorydoras || isLoach) ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">💊</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pastillas de fondo (base)</h4>
                    <p className="text-xs text-amber-800">Gránulos o pastillas de hundimiento rápido que lleguen al sustrato sin deshacerse, adaptados al tamaño bucal de la especie.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Alimento congelado o vivo</h4>
                    <p className="text-xs text-orange-800">Artemia, dafnia o larvas descongeladas como complemento proteico regular en raciones que consuman en pocos minutos.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Aporte vegetal</h4>
                    <p className="text-xs text-red-800">Obleas con espirulina o vegetales escaldados ocasionales para diversificar la dieta según las preferencias del género.</p>
                  </div>
                </>) : isColdWater ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🍃</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pellets específicos hundibles</h4>
                    <p className="text-xs text-amber-800">Fórmula rica en fibra y de hundimiento rápido para evitar que traguen aire en la superficie.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🥬</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Vegetales frescos blanqueados</h4>
                    <p className="text-xs text-green-800">Lechuga romana, espinaca o guisantes pelados cocidos sin sal como aporte regular de fibra y variedad digestiva.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Suplemento proteico</h4>
                    <p className="text-xs text-orange-800">Artemia o dafnia descongelada de forma moderada (1-2 veces por semana), ajustando la ración a la temperatura del agua.</p>
                  </div>
                </>) : fish.category === 'Vivíparos' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Escamas y micro-pellets</h4>
                    <p className="text-xs text-amber-800">Escamas finas o micro-gránulos de calidad como base diaria en tomas pequeñas.</p>
                  </div>
                  <div className="bg-green-50 p-5 rounded-2xl border border-green-100 text-center">
                    <p className="text-2xl mb-2">🌿</p>
                    <h4 className="font-bold text-green-900 text-sm mb-1">Spirulina y vegetales</h4>
                    <p className="text-xs text-green-800">Muchos poecílidos aprovechan algas y materia vegetal; complementa con espirulina o vegetales blanqueados varias veces por semana.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Proteína viva o congelada</h4>
                    <p className="text-xs text-orange-800">Artemia o dafnia descongelada 1-2 veces por semana para aportar variedad nutricional a la dieta.</p>
                  </div>
                </>) : isCichlid ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Pellets específicos para cíclidos</h4>
                    <p className="text-xs text-amber-800">Gránulos o pellets de hundimiento lento adaptados al tamaño bucal y al gremio trófico indicado en la ficha.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Proteína viva o congelada</h4>
                    <p className="text-xs text-orange-800">Artemia, dafnia o mysis descongelados para especies omnívoras y carnívoras, evitando excesos en cíclidos herbívoros.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🥦</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Suplemento vegetal</h4>
                    <p className="text-xs text-red-800">Indispensable como base en cíclidos herbívoros (como muchos Mbuna) y como aporte digestivo en especies omnívoras.</p>
                  </div>
                </>) : fish.category === 'Tetras' ? (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🫧</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Micro-pellets de hundimiento lento</h4>
                    <p className="text-xs text-amber-800">Gránulos finos o escamas trituradas acordes al tamaño bucal de la especie para su consumo en la columna media de agua.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦠</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Artemia y alimento congelado</h4>
                    <p className="text-xs text-orange-800">Artemia o dafnia descongelada de pequeño calibre como complemento nutricional variado dentro de su dieta omnívora.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🪱</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Dafnia y micro-presas</h4>
                    <p className="text-xs text-red-800">Micro-presas descongeladas o liofilizadas 1-2 veces por semana para diversificar el aporte nutricional del cardumen.</p>
                  </div>
                </>) : (<>
                  <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 text-center">
                    <p className="text-2xl mb-2">🥣</p>
                    <h4 className="font-bold text-amber-900 text-sm mb-1">Alimento Base Diario</h4>
                    <p className="text-xs text-amber-800">Pellets o escamas de calidad formulados para la categoría trófica de la especie.</p>
                  </div>
                  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 text-center">
                    <p className="text-2xl mb-2">🦐</p>
                    <h4 className="font-bold text-orange-900 text-sm mb-1">Suplemento Congelado o Vivo</h4>
                    <p className="text-xs text-orange-800">Artemia, dafnia o larva de mosquito congelada. 2-3 veces por semana.</p>
                  </div>
                  <div className="bg-red-50 p-5 rounded-2xl border border-red-100 text-center">
                    <p className="text-2xl mb-2">🪱</p>
                    <h4 className="font-bold text-red-900 text-sm mb-1">Aporte Vegetal y Variedad</h4>
                    <p className="text-xs text-red-800">Alimento vivo, vegetales blanqueados o spirulina para variedad nutricional.</p>
                  </div>
                </>)}
              </div>

              {/* Reproducción */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🥚 Reproducción de {fish.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                {fishUniqueContent[fish.id]?.reproductionTip
                  ?? `La reproducción de ${fish.title} en acuario requiere estabilidad en los parámetros del agua (${fish.params.temp}, pH ${fish.params.ph}), acondicionamiento nutricional previo y refugios adecuados para proteger la puesta o las crías.`
                }
              </p>

              {/* Comportamiento Social */}
              <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">🐠 Comportamiento Social y Compatibilidad</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Comportamiento registrado para <strong>{fish.title}</strong>: <strong>{ensureCleanSentence(fish.behavior)}</strong>
                Compatibilidad en acuario: {ensureCleanSentence(fish.compatibility)}
                Observar la conducta diaria de los ejemplares permite detectar a tiempo signos de estrés o incompatibilidad
                como falta de apetito, aislamiento o persecuciones constantes.
              </p>
              <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 mb-4 not-prose">
                <h4 className="font-bold text-indigo-900 mb-3 text-sm uppercase tracking-widest">Pautas y Compañeros de Convivencia</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  {isInvertebrate ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Gambario específico</p><p className="text-xs">Opción segura para proteger crías</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Caracoles pacíficos</p><p className="text-xs">Neritina y Planorbis</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otocinclus</p><p className="text-xs">Herbívoro pacífico con adultos</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Precaución con peces</p><p className="text-xs">Incluso peces pequeños pacíficos pueden depredar crías recién nacidas</p></div>
                    </>
                  ) : isCichlid ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Mismo biotopo</p><p className="text-xs">Coincidencia en pH, GH y T°</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Porte compatible</p><p className="text-xs">Evitar diferencias extremas de talla</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otro estrato de nado</p><p className="text-xs">Cardúmenes o fondo según volumen</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Gestión territorial</p><p className="text-xs">Refugios y barreras visuales</p></div>
                    </>
                  ) : fish.category === 'Tetras' ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Mismo rango de agua</p><p className="text-xs">Igual pH, dureza y temperatura</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otros tetras</p><p className="text-xs">Cardumen mixto</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Rasboras</p><p className="text-xs">Pacíficos</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otocinclus</p><p className="text-xs">Come-algas</p></div>
                    </>
                  ) : fish.category === 'Vivíparos' ? (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Otros vivíparos</p><p className="text-xs">Guppys, Platys</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Mismo rango de agua</p><p className="text-xs">Igual pH, dureza y temperatura</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Neritinas</p><p className="text-xs">Caracoles limpiadores</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Peces de fondo</p><p className="text-xs">Compatibles con pH neutro-alcalino</p></div>
                    </>
                  ) : (
                    <>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Mismo rango de agua</p><p className="text-xs">Igual pH, dureza y temperatura</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Temperamento afín</p><p className="text-xs">Evitar mezclar lentos con hiperactivos</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Zonas de nado</p><p className="text-xs">Repartir superficie, medio y fondo</p></div>
                      <div className="bg-white/60 p-3 rounded-xl text-center text-indigo-800"><p className="font-bold">Talla compatible</p><p className="text-xs">Prevenir depredación o estrés</p></div>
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
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Salud y Prevención en {fish.title}</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              El bienestar de <strong>{fish.title}</strong> depende directamente de la estabilidad química y térmica del acuario.
              {isInvertebrate ? 'Como invertebrado, presenta sensibilidades fisiológicas distintas a las de los peces, especialmente frente a metales pesados, medicamentos antiparasitarios y desequilibrios minerales durante la muda.' : 'Cuando los parámetros se desvían de su rango óptimo o existen factores de estrés, aumenta la susceptibilidad a patógenos oportunistas. Cualquier tratamiento debe ajustarse a la tolerancia térmica y química propia de la especie.'}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">{isInvertebrate ? '🔴 Problemas de Muda (Disecdisis)' : '🔴 Ich (Punto Blanco)'}</h4>
                <p className="text-sm text-rose-800">{isInvertebrate ? `Una línea visible entre cefalotórax y abdomen puede aparecer antes de una muda normal y no es diagnóstico definitivo de un fallo de GH/KH; solo indica disecdisis cuando el ejemplar no logra mudar, proceso multifactorial asociado a choques osmóticos, estrés, edad, nutrición o desequilibrios minerales (${fish.params.gh}).` : `Quistes blancos similares a granos de sal causados por Ichthyophthirius multifiliis. Requiere cuarentena y tratamiento específico respetando el rango térmico de la especie (${fish.params.temp}).`}</p>
                <Link href={isInvertebrate ? '/aprende/gambas-neocaridinas' : '/aprende/ich'} className="text-xs text-rose-600 font-bold hover:underline mt-2 block">{isInvertebrate ? 'Ver guía de gambas →' : 'Ver guía sobre punto blanco →'}</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">{isInvertebrate ? '🟡 Toxicidad por Cobre Disuelto y Fármacos' : '🟡 Podredumbre de Aletas'}</h4>
                <p className="text-sm text-rose-800">{isInvertebrate ? 'Letargia o mortalidad aguda por exposición a medicamentos antiparasitarios para peces o alguicidas con cobre libre disuelto en el agua (distinto del cobre como oligoelemento nutricional en trazas de su dieta).' : 'Aletas deshilachadas con bordes blanquecinos o enrojecidos, asociadas a bacterias oportunistas cuando se acumulan compuestos nitrogenados.'}</p>
                <Link href={isInvertebrate ? '/aprende/quimica' : '/aprende/enfermedades'} className="text-xs text-rose-600 font-bold hover:underline mt-2 block">{isInvertebrate ? 'Revisar química del agua →' : 'Ver guía de enfermedades →'}</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">{isInvertebrate ? '⚪ Epibiontes, Parásitos e Infecciones Bacterianas' : '⚪ Infecciones Fúngicas (Saprolegnia)'}</h4>
                <p className="text-sm text-rose-800">{isInvertebrate ? 'Conviene separar los epibiontes y parásitos eucariotas —como Scutariella japonica (platelminto temnocéfalo) o Vorticella (protozoo ciliado), que forman penachos en el rostro— de las infecciones bacterianas internas (que causan opacidad muscular).' : 'Crecimientos algodonosos blanquecinos sobre heridas previas o mucosa debilitada. Se previene manteniendo el agua limpia y evitando lesiones físicas.'}</p>
                <Link href={isInvertebrate ? '/aprende/filtracion' : '/aprende/enfermedades'} className="text-xs text-rose-600 font-bold hover:underline mt-2 block">{isInvertebrate ? 'Ver guía de filtración →' : 'Ver guía de prevención →'}</Link>
              </div>
              <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100">
                <h4 className="font-bold text-rose-900 mb-2">{isInvertebrate ? '🟤 Estrés Osmótico y Ambiental' : '🟤 Estrés Crónico'}</h4>
                <p className="text-sm text-rose-800">{isInvertebrate ? 'Pérdida de coloración u ocultamiento constante debido a cambios de agua bruscos sin aclimatación por goteo o presencia de peces depredadores.' : 'Coloración pálida, inapetencia o nado errático provocados por parámetros fuera de rango, falta de refugios o compañeros de tanque incompatibles.'}</p>
                <Link href="/aprende/quimica" className="text-xs text-rose-600 font-bold hover:underline mt-2 block">Revisar parámetros →</Link>
              </div>
            </div>
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
              <p className="text-sm text-emerald-800"><strong>💡 Prevención:</strong> Un mantenimiento adecuado —cambios parciales regulares, dieta equilibrada sin sobrealimentar, cuarentena y ausencia de sobrepoblación— ayuda a reducir riesgos sanitarios, aunque no elimina todas las enfermedades. {!isInvertebrate && <Link href="/diagnostico" className="text-emerald-600 font-bold hover:underline">Usar Diagnóstico Pro →</Link>}</p>
            </div>
          </section>
        </div>

        {/* Errores Comunes - Expandido */}
        <div className="mb-16">
          <div className="bg-amber-50 p-8 md:p-10 rounded-[2.5rem] border border-amber-200">
            <h3 className="text-2xl font-black text-amber-900 mb-6 flex items-center gap-3">
              <span className="text-3xl">⚠️</span>
              Los 6 Errores Más Graves al Mantener {fish.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white/60 p-5 rounded-2xl">
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #1 No ciclar el acuario</h4>
                <p className="text-sm text-amber-800">Introducir habitantes sin completar el ciclado biológico provoca picos tóxicos de amoníaco y nitritos. Completa el ciclado antes de poblar el acuario. <Link href="/aprende/ciclado" className="text-amber-600 font-bold hover:underline">Guía de ciclado →</Link></p>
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
                <h4 className="font-bold text-amber-900 mb-2 text-sm">❌ #5 Ignorar las pautas de convivencia</h4>
                <p className="text-sm text-amber-800">Pauta recomendada: {ensureCleanSentence(fish.compatibility)} Ignorar la compatibilidad de temperamento o tamaño genera estrés crónico y agresiones.</p>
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
              Datos Clave y Curiosidades sobre {fish.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>🔬 Ciencia:</strong> {fishUniqueContent[fish.id]?.curiosities?.[0]
                    ?? `La fisiología de ${fish.title} (${fish.scientific}) está estrechamente adaptada a un rango de pH ${fish.params.ph} y dureza ${fish.params.gh}; mantener su estabilidad osmótica previene el agotamiento metabólico.`
                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>🌍 Entorno y Biología:</strong> {fishUniqueContent[fish.id]?.curiosities?.[1]
                    ?? `Procedencia: ${ensureCleanSentence(fish.origin)} Entorno de referencia: ${ensureCleanSentence(fish.habitat)}`
                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>💡 Dato Pro:</strong> {fishUniqueContent[fish.id]?.curiosities?.[2]
                    ?? `${fish.title} requiere atención específica acorde a su nivel de dificultad (${fish.difficulty}) y estabilidad continua en la calidad del agua.`

                  }
                </p>
              </div>
              <div className="bg-white/70 p-5 rounded-2xl border border-violet-100">
                <p className="text-sm text-violet-800 leading-relaxed">
                  <strong>🎯 Consejo de Cuidado:</strong> {fishUniqueContent[fish.id]?.careTip
                    ?? ensureCleanSentence(fish.engineerTip)
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detrás del Cristal - Crónica de Acuariofilia */}
        {behindStory && <BehindTheGlass story={behindStory} />}

        {/* FAQ Expandido - 6 preguntas */}
        <div className="mb-16">
          <section className="glass p-10 md:p-12 rounded-[3rem] border-white/80 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                <HelpCircle size={24} />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Preguntas Frecuentes sobre {fish.title}</h2>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Qué nivel de dificultad presenta {fish.title}?</h4>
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
                <h4 className="font-bold text-slate-900 mb-2">¿Cómo se alimenta a {fish.title} y con qué frecuencia?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {ensureCleanSentence(fish.feeding)} {isInvertebrate ? 'Pastorea biofilm de forma continua; complementa 3 a 4 veces por semana con alimento específico para gambas o vegetales blanqueados,' : 'Ofrece de 1 a 2 tomas diarias en cantidades que se consuman en pocos minutos, alternando alimento seco de calidad'}
                  {isInvertebrate ? 'retirando los restos no consumidos tras unas horas para preservar la calidad del agua.' : 'con alimento congelado o vegetal según los requerimientos tróficos de la especie.'}
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Puede convivir {fish.title} con otras especies?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {ensureCleanSentence(fish.compatibility)} La convivencia depende del volumen del acuario, la disponibilidad de refugios y la coincidencia en parámetros de
                  temperatura ({fish.params.temp}) y pH ({fish.params.ph}). Siempre investiga antes de añadir nuevas especies.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Cuál es su procedencia y qué entorno necesita?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Procedencia: <strong>{ensureCleanSentence(fish.origin)}</strong> Entorno de referencia: {ensureCleanSentence(fish.habitat)}
                  Mantener estables la temperatura ({fish.params.temp}), el pH ({fish.params.ph}) y la dureza ({fish.params.gh}) resulta esencial para su salud a largo plazo.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Cuál es la longevidad de {fish.title} en acuario?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.category === 'Vivíparos'
                    ? `Los poecílidos vivíparos suelen vivir entre 2 y 4 años en acuario con cuidados adecuados, dependiendo de la estabilidad del agua y la línea genética.` : isInvertebrate ? `Las gambas ornamentales como ${fish.title} suelen vivir entre 1 y 2 años en acuario, dependiendo de la temperatura y la estabilidad mineral.`
                    : isCichlid
                      ? `La longevidad en cíclidos varía según el porte: los cíclidos enanos suelen vivir de 3 a 5 años, mientras que las especies medianas y grandes pueden alcanzar entre 8 y más de 10 años.`
                      : fish.category === 'Tetras'
                        ? `Los carácidos y tetras viven habitualmente entre 3 y 6 años en acuarios maduros con parámetros estables.`
                        : fish.category === 'Laberíntidos'
                          ? `Los laberíntidos suelen vivir entre 2 y 5 años según la especie (2-3 años en Betta splendens de selección; 4-6 años en gouramis medianos).`
                          : `Con cuidados adecuados, ${fish.title} puede vivir varios años en acuario; su longevidad depende directamente de la calidad del agua, la nutrición y la ausencia de estrés crónico.`
                  }
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-2">¿Es posible reproducir a {fish.title} en casa?</h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {fish.category === 'Vivíparos'
                    ? (fishUniqueContent[fish.id]?.reproductionTip ?? `En especies vivíparas, la reproducción en acuario es frecuente cuando conviven machos y hembras en agua estable y con abundantes refugios vegetales.`)
                    : fishUniqueContent[fish.id]?.reproductionTip ? fishUniqueContent[fish.id].reproductionTip : fish.difficulty === 'Fácil'
                      ? `Es posible con las condiciones adecuadas. Necesitarás un tanque de cría separado y alimentación de alta calidad previo al desove. No es el pez más difícil de criar, pero requiere preparación.`
                      : `Es posible pero requiere experiencia y condiciones específicas. Investiga los requisitos exactos de tu especie antes de intentarlo – un tanque de cría dedicado es casi obligatorio.`
                  }
                  {fish.category === 'Vivíparos' ? <> Para más información, consulta nuestra <Link href="/aprende/guia-viviparios" className="text-indigo-600 font-bold hover:underline">guía de vivíparos</Link> y el artículo sobre <Link href="/aprende/guppys" className="text-indigo-600 font-bold hover:underline">cría de poecílidos</Link>.</> : isCichlid ? <> Para más información, consulta nuestra <Link href="/aprende/reproduccion-ciclidos" className="text-indigo-600 font-bold hover:underline">guía de reproducción de cíclidos</Link>.</> : isInvertebrate ? <> Para más información, consulta nuestra <Link href="/aprende/gambas-neocaridinas" className="text-indigo-600 font-bold hover:underline">guía de gambas neocaridinas</Link>.</> : isCorydoras ? <> Para más información, consulta nuestra <Link href="/aprende/guia-corydoras" className="text-indigo-600 font-bold hover:underline">guía maestra de Corydoras</Link>.</> : fish.category === 'Loricáridos' ? <> Para más información, consulta nuestra <Link href="/aprende/guia-loricariidos" className="text-indigo-600 font-bold hover:underline">guía de loricáridos</Link>.</> : fish.category === 'Tetras' ? <> Para más información, consulta nuestra <Link href="/aprende/guia-tetras" className="text-indigo-600 font-bold hover:underline">guía maestra de tetras</Link>.</> : null}
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-16">
          <MoreArticles currentFishCategory={fish.category} />
        </div>
      </div>
    </div>
  );
}