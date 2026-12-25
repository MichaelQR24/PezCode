import React from 'react';
import { AtlasVarietyNav } from '@/components/AtlasVarietyNav';
import AiImageNote from '@/components/AiImageNote';
import { getSpeciesImageAlt, getSpeciesImageSrc, getSpeciesShareImageUrl } from '@/lib/imageUtils';
import Link from 'next/link';
import Image from 'next/image';
import {
  Thermometer,
  Droplet,
  Waves,
  Navigation,
  ArrowLeft,
  Activity,

  HelpCircle,
  ShieldCheck,
  ExternalLink,
  Map,
  Sparkles,
  Info,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import MoreArticles from '@/components/MoreArticles';
import type { Fish } from '@/app/atlas/fishData';
import type { SpeciesEditorialV2 } from '../types';
import { TableOfContents } from './TableOfContents';
import { BettaSetupChecklist } from './BettaSetupChecklist';
import { BarboCompatibilityModule } from './BarboCompatibilityModule';
import { AncistrusPlecoComparison } from './AncistrusPlecoComparison';
import { NeonSchoolSimulator } from './NeonSchoolSimulator';
import { GuppyRatioCalculator } from './GuppyRatioCalculator';
import { CorydorasSubstrateGuide } from './CorydorasSubstrateGuide';
import { RelatedVarietiesNav } from './RelatedVarietiesNav';
import { getStoryByFishId } from '@/app/atlas/stories';
import { BehindTheGlass } from '@/components/BehindTheGlass';

interface FishDetailV2Props {
  fish: Fish;
  v2: SpeciesEditorialV2;
  allFish: Fish[];
}

export function FishDetailV2({ fish, v2, allFish }: FishDetailV2Props) {
  const heroImage = getSpeciesImageSrc(fish.image, 'hero');
  const behindStory = getStoryByFishId(fish.id);
  // Schema JSON-LD con tipos oficiales de Schema.org: WebPage + Taxon + FAQPage
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `https://pezcode.me/atlas/${fish.id}#webpage`,
        url: `https://pezcode.me/atlas/${fish.id}`,
        name: v2.seoTitle,
        description: v2.seoDescription,
        inLanguage: 'es',
        about: {
          '@type': 'Taxon',
          name: fish.scientific,
          alternateName: fish.title,
          description: v2.seoDescription,
          image: getSpeciesShareImageUrl(fish.image),
          sameAs: v2.citation.link,
          taxonRank: fish.id === 'ancistrus' ? 'genus' : 'species',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: v2.specificFAQs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const tocItems = [
    { id: 'parametros-verificados', label: 'Parámetros Base' },
    ...v2.sections.map((sec) => ({
      id: sec.id,
      label: sec.title.replace(/^\d+\.\s*/, ''),
    })),
    {
      id:
        v2.interactiveType === 'betta-checklist'
          ? 'checklist-montaje-betta'
          : v2.interactiveType === 'barbo-compatibility'
          ? 'analizador-cardumen-barbo'
          : 'comparativa-ancistrus-pleco',
      label: 'Herramienta Interactiva',
    },
    ...(v2.varietiesSection
      ? [{ id: 'variedades-catalogo', label: 'Variedades del Catálogo' }]
      : []),
    ...(behindStory
      ? [{ id: 'detras-del-cristal', label: 'Detrás del Cristal' }]
      : []),
    { id: 'preguntas-frecuentes', label: 'Preguntas Frecuentes' },
    { id: 'referencias-cientificas', label: 'Fuentes Consultadas' },
  ];

  return (
    <div className="relative min-h-screen py-20 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <WaterBackground />

      <div className="max-w-6xl mx-auto">
        <Breadcrumbs />

        {/* Encabezado Principal */}
        <div className="mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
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
            <div className="w-full lg:w-1/2 lg:flex-1 min-w-0 relative mb-4 lg:mb-0">
              <div className="relative w-full aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 lg:h-[420px] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/60 bg-gradient-to-br from-slate-900/10 via-blue-950/20 to-slate-900/30">
                {heroImage ? (
                  <>
                    <Image
                      src={heroImage}
                      alt={getSpeciesImageAlt(fish.id, fish.title, fish.scientific)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent pointer-events-none"></div>
                  </>
                ) : (
                  <div role="img" aria-label={`${fish.title} — Imagen pendiente`} className="w-full h-full bg-gradient-to-br from-blue-600 to-slate-900 flex flex-col items-center justify-center p-6 text-center text-white/80">
                    <Activity size={80} className="text-white/30 mb-3 animate-pulse" />
                    <p className="text-xs font-bold uppercase tracking-wider text-white/60">Imagen pendiente</p>
                  </div>
                )}

                {/* Badges de Dificultad y Guía Especializada integrados sin desbordamiento */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-6 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl backdrop-blur-xl border border-white/80 bg-blue-600 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-1.5 max-w-[55%]">
                  <Sparkles size={13} className="shrink-0" />
                  <span className="truncate">Guía especializada</span>
                </div>

                <div
                  className={`absolute bottom-3 sm:bottom-4 right-3 sm:right-6 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl backdrop-blur-xl border border-white/80 font-black text-[10px] sm:text-xs uppercase tracking-widest ${
                    fish.difficulty === 'Fácil'
                      ? 'bg-emerald-500/95 text-white'
                      : fish.difficulty === 'Intermedio'
                      ? 'bg-blue-500/95 text-white'
                      : 'bg-rose-500/95 text-white'
                  }`}
                >
                  {fish.difficulty}
                </div>
              </div>
              <AiImageNote speciesId={fish.id} />
            </div>

            <div className="w-full lg:w-1/2 lg:flex-1 min-w-0 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                <span>{v2.heroBadge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight break-words">
                {fish.title}
              </h1>
              <p className="text-2xl text-blue-600 font-medium italic">
                {fish.scientific}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="glass px-5 py-3 rounded-2xl border-white/60 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 rounded-xl text-blue-600 shrink-0">
                    <Map size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Procedencia
                    </p>
                    <p className="text-sm font-bold text-slate-800">{fish.origin}</p>
                  </div>
                </div>

                <div className="glass px-5 py-3 rounded-2xl border-white/60 flex items-center gap-3">
                  <div className="p-2.5 bg-cyan-100 rounded-xl text-cyan-600 shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Categoría
                    </p>
                    <p className="text-sm font-bold text-slate-800">{fish.category}</p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500 italic pt-1">
                <strong>Intención de consulta:</strong> {v2.searchIntentTarget}
              </p>
            </div>
          </div>
        </div>

        <AtlasVarietyNav currentFishId={fish.id} allFish={allFish} />

        {/* Resumen Inicial / Lead */}
        <section className="mb-10 p-6 md:p-8 rounded-3xl bg-linear-to-r from-blue-900 to-indigo-900 text-white shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/10 rounded-2xl shrink-0 mt-1">
              <Info size={24} className="text-blue-200" />
            </div>
            <div>
              <h2 className="text-lg font-black uppercase tracking-wider text-blue-200 mb-2">
                Resumen de Cuidado Esencial
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-blue-50 font-medium">
                {v2.leadSummary}
              </p>
            </div>
          </div>
        </section>

        {/* Parámetros Verificados en Grid */}
        <section id="parametros-verificados" className="mb-12">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-4">
            Parámetros Biológicos y de Mantenimiento
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass p-5 rounded-2xl border-white/60 flex items-center gap-4">
              <div className="p-3 bg-rose-100 rounded-xl text-rose-600 shrink-0">
                <Thermometer size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Temperatura
                </p>
                <p className="text-sm font-black text-slate-900">
                  {v2.verifiedParams.temp}
                </p>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border-white/60 flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl text-blue-600 shrink-0">
                <Droplet size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Nivel de pH
                </p>
                <p className="text-sm font-black text-slate-900">
                  {v2.verifiedParams.ph}
                </p>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border-white/60 flex items-center gap-4">
              <div className="p-3 bg-cyan-100 rounded-xl text-cyan-600 shrink-0">
                <Waves size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Dureza Mineral (GH)
                </p>
                <p className="text-sm font-black text-slate-900">
                  {v2.verifiedParams.gh}
                </p>
              </div>
            </div>

            <div className="glass p-5 rounded-2xl border-white/60 flex items-center gap-4">
              <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600 shrink-0">
                <Navigation size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Acuario Mínimo
                </p>
                <p className="text-sm font-black text-slate-900">
                  {v2.verifiedParams.minAquarium}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Talla Adulta
              </p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">
                {v2.verifiedParams.adultSize}
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Gremio Nutricional
              </p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">
                {v2.verifiedParams.dietCategory}
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Comportamiento Social
              </p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">
                {v2.verifiedParams.socialBehavior}
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Estrato de Nado
              </p>
              <p className="text-xs font-bold text-slate-800 mt-0.5">
                {v2.verifiedParams.swimmingZone}
              </p>
            </div>
          </div>
        </section>

        {/* Tabla de Contenido / Índice */}
        <TableOfContents items={tocItems} />



        {/* Secciones Editoriales Differentiated */}
        <div className="space-y-12">
          {v2.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] bg-white border border-slate-200 shadow-sm scroll-mt-24"
            >
              {section.badge && (
                <span className="inline-block px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                  {section.badge}
                </span>
              )}
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-6">
                {section.title}
              </h2>

              <div className="space-y-4 text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {section.bulletPoints && section.bulletPoints.length > 0 && (
                <div className="mt-6 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
                    Puntos Clave del Protocolo
                  </h3>
                  <ul className="space-y-2 text-xs md:text-sm text-slate-700">
                    {section.bulletPoints.map((point, ptIdx) => (
                      <li key={ptIdx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          size={16}
                          className="text-emerald-500 shrink-0 mt-0.5"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {section.callout && (
                <div
                  className={`mt-6 p-5 rounded-2xl border text-xs md:text-sm leading-relaxed ${
                    section.callout.tone === 'alert'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : section.callout.tone === 'warning'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : section.callout.tone === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-blue-50 border-blue-200 text-blue-900'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold mb-1">
                    {section.callout.tone === 'alert' ? (
                      <AlertTriangle size={16} className="text-rose-600" />
                    ) : (
                      <Info size={16} className="text-blue-600" />
                    )}
                    <span>{section.callout.title}</span>
                  </div>
                  <p>{section.callout.content}</p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Módulo Interactivo Específico por Especie */}
        {v2.interactiveType === 'betta-checklist' && <BettaSetupChecklist />}
        {v2.interactiveType === 'barbo-compatibility' && (
          <BarboCompatibilityModule />
        )}
        {v2.interactiveType === 'ancistrus-comparison' && (
          <AncistrusPlecoComparison />
        )}
        {v2.interactiveType === 'neon-school-simulator' && (
          <NeonSchoolSimulator />
        )}
        {v2.interactiveType === 'guppy-ratio-calculator' && (
          <GuppyRatioCalculator />
        )}
        {v2.interactiveType === 'corydoras-substrate-guide' && (
          <CorydorasSubstrateGuide />
        )}

        {/* Variedades del Catálogo */}
        {v2.varietiesSection && (
          <RelatedVarietiesNav
            title={v2.varietiesSection.title}
            subtitle={v2.varietiesSection.subtitle}
            items={v2.varietiesSection.items}
          />
        )}

        {/* Detrás del Cristal */}
        {behindStory && <BehindTheGlass story={behindStory} />}

        {/* Preguntas Frecuentes Específicas */}
        <section
          id="preguntas-frecuentes"
          className="my-16 p-8 md:p-12 rounded-[2.5rem] bg-white border border-slate-200 shadow-sm scroll-mt-24 not-prose"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <HelpCircle size={24} />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Preguntas Frecuentes sobre {fish.title}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Respuestas biológicas contrastadas para dudas habituales
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {v2.specificFAQs.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <h3 className="font-bold text-slate-900 mb-2 text-base">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
                {faq.relatedGuide && (
                  <div className="mt-3 pt-3 border-t border-slate-200">
                    <Link
                      href={faq.relatedGuide.href}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline inline-flex items-center gap-1"
                    >
                      {faq.relatedGuide.label} →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Referencias Científicas y Fuentes Verificadas */}
        <section
          id="referencias-cientificas"
          className="my-8 sm:my-12 p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-blue-50/70 border border-blue-200 shadow-sm scroll-mt-24 not-prose"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-md shrink-0">
                <ShieldCheck size={28} />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-blue-700">
                    {v2.citation.label}
                  </span>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs font-semibold text-slate-600">
                    {v2.citation.databaseName}
                  </span>
                </div>
                <h3 className="text-lg font-black text-slate-900">
                  {v2.citation.author ? `${v2.citation.author} — ` : ''}{v2.citation.work}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  &quot;{v2.citation.verifiedNotes}&quot;
                </p>
              </div>
            </div>

            <div className="w-full sm:w-auto shrink-0 pt-2 sm:pt-0">
              <Link
                href={v2.citation.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 bg-white text-blue-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-blue-200 shadow-xs hover:bg-blue-600 hover:text-white transition-all min-h-[44px]"
              >
                <span>Consultar Registro Oficial</span>
                <ExternalLink size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Artículos Relacionados */}
        <div className="mt-14 border-t border-slate-200 pt-16">
          <MoreArticles currentFishCategory={fish.category} />
        </div>
      </div>
    </div>
  );
}
