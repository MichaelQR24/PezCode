import { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Droplets,
  Filter,
  HeartHandshake,
  Fish,
  Layers,
  ChevronRight,
  Star,
  Box,
  Wrench,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sprout,
  Utensils,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import WaveSeparator from '@/components/WaveSeparator';
import HeroVolumeCalculator from '@/components/HeroVolumeCalculator';
import FishOfTheDayCard from '@/components/FishOfTheDayCard';
import { getApprovedFishOfTheDayEntries, getPreviewFishOfTheDayEntries } from '@/lib/pecesCatalog';
import { isPreviewEnvironment } from '@/lib/adsenseConfig';
import { getPreviewFishIllustration } from '@/lib/pezIllustrations.server';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Pezcode - Acuariofilia Inteligente y Calculadora de Litraje',
  description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, calculadora interactiva de litraje y rigor científico.',
  alternates: {
    canonical: 'https://pezcode.me/',
  },
  openGraph: {
    title: 'Pezcode - Acuariofilia Inteligente y Calculadora de Litraje',
    description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, calculadora interactiva de litraje y rigor científico.',
    url: 'https://pezcode.me',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pezcode - Acuariofilia Inteligente y Calculadora de Litraje',
    description: 'Información técnica y educativa para el cuidado responsable de peces de agua dulce, calculadora interactiva de litraje y rigor científico.',
  },
};

export default function HomePage() {
  const previewEntries = isPreviewEnvironment()
    ? getPreviewFishOfTheDayEntries().map(entry => ({
        ...entry,
        illustrationUrl: getPreviewFishIllustration(entry.id),
      }))
    : undefined;
  const approvedEntries = getApprovedFishOfTheDayEntries();
  // Activar el fondo únicamente si ambas versiones están presentes en el build estático.
  const hasHeroArtwork = ['pezcode-home-hero-desktop.webp', 'pezcode-home-hero-mobile.webp']
    .every(file => existsSync(join(process.cwd(), 'public', 'images', 'home', file)));
  const hasDailyFish = approvedEntries.length > 0 || Boolean(previewEntries?.length) || process.env.NODE_ENV === 'development';
  return (
    <div className="relative min-h-screen bg-slate-50 font-sans selection:bg-blue-200 overflow-x-hidden">
      <Breadcrumbs />

      {/* =========================================
          SECCIÓN 1: HERO (PORTADA AZUL ORIGINAL)
          ========================================= */}
      <section className={'relative isolate overflow-hidden bg-[#061525] text-white px-3 sm:px-6 pt-7 sm:pt-12 xl:pt-16 pb-16 sm:pb-24' + (hasHeroArtwork ? ' home-hero-artwork' : '')}>
        {/* Fondo de respaldo; se conserva mientras las imágenes no estén disponibles. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(ellipse at 32% 30%, #15536a55, transparent 50%), radial-gradient(ellipse at 95% 80%, #0b537b55, transparent 50%), linear-gradient(120deg, #061525, #09283c 55%, #061525)' }} />
        {hasHeroArtwork && (
          <>
            <picture aria-hidden="true" className="home-hero-picture pointer-events-none" data-testid="home-hero-picture">
              <source media="(max-width: 600px)" srcSet="/images/home/pezcode-home-hero-mobile.webp" width={648} height={864} />
              <img src="/images/home/pezcode-home-hero-desktop.webp" alt="" width={1536} height={864} fetchPriority="high" loading="eager" />
            </picture>
            <div aria-hidden="true" className="home-hero-shade pointer-events-none" data-testid="home-hero-shade" />
          </>
        )}
        <div data-testid="home-hero-layout" className="relative max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-7 xl:gap-12">
          <div className="home-hero-intro min-w-0 max-w-xl mx-auto xl:mx-0 text-center xl:text-left px-2 sm:px-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-white/5 px-3 py-1.5 text-xs sm:text-sm font-medium text-cyan-100">
              <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
              Plataforma de acuariofilia
            </span>
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-none tracking-tight mt-5 mb-4">Pezcode</h1>
            <p className="text-base sm:text-lg xl:text-xl text-slate-200 leading-relaxed max-w-md mx-auto xl:mx-0">
              Información, herramientas y guías para el cuidado responsable de peces y acuarios de agua dulce.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center xl:justify-start gap-3">
              <Link href="/peces" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                Explorar peces <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="#fundamentos-acuario" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-sky-200/35 px-5 py-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">
                <BookOpen size={17} aria-hidden="true" /> Aprende lo esencial
              </Link>
            </div>
          </div>
          <div className="min-w-0 w-full">
            <HeroVolumeCalculator />
          </div>
        </div>
        <WaveSeparator position="bottom" className="absolute bottom-0 left-0" color="#f8fafc" />
      </section>

      {/* =========================================
          CONTENEDOR PRINCIPAL INFERIOR (ETAPA 01.2)
          ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-30 pt-4 sm:pt-6 pb-12 sm:pb-20">

        {/* Franja editorial: cuatro pilares, sin cajas decorativas innecesarias. */}
        <section aria-label="Pilares fundamentales de la acuariofilia" data-testid="home-pillars"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-slate-200 pb-5 sm:pb-7 mb-7 sm:mb-9 gap-y-4 sm:gap-y-5">
          {[
            { title: 'Calidad del agua', text: 'Parámetros, medición y control.', icon: Droplets, color: 'text-sky-600' },
            { title: 'Acuario plantado', text: 'Plantas y equilibrio del ecosistema.', icon: Sprout, color: 'text-emerald-700' },
            { title: 'Bienestar animal', text: 'Cuidados y necesidades de cada especie.', icon: Fish, color: 'text-sky-600' },
            { title: 'Herramientas', text: 'Calcula el volumen de tu acuario.', icon: Wrench, color: 'text-cyan-700' },
          ].map(({ title, text, icon: Icon, color }, index) => (
            <article key={title} className={`min-w-0 flex items-start gap-3 px-2 sm:px-4 lg:px-5 ${index % 2 === 1 ? 'sm:border-l sm:border-slate-200' : ''} ${index === 2 ? 'lg:border-l lg:border-slate-200' : ''}`}>
              <Icon className={`w-8 h-8 shrink-0 mt-0.5 ${color}`} strokeWidth={1.7} aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="text-base font-bold tracking-tight text-slate-900">{title}</h2>
                <p className="text-sm leading-relaxed text-slate-600 mt-1">{text}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Descubrimiento: especie destacada y filtros reales. */}
        <div data-testid="home-discovery" className={`grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-14 ${hasDailyFish ? 'xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]' : ''}`}>
          <FishOfTheDayCard entries={approvedEntries} previewEntries={previewEntries} />
          <section aria-labelledby="home-categories-heading" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-6 h-6 text-sky-700 shrink-0" aria-hidden="true" />
              <h2 id="home-categories-heading" className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Explora por categoría</h2>
            </div>
            <p className="text-sm text-slate-600 mb-4">Encuentra especies según las necesidades de tu acuario.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="home-category-grid">
              {[
                { key: 'principiantes', title: 'Principiantes', text: 'Especies de dificultad fácil.', icon: Star, color: 'text-sky-600' },
                { key: 'comunitarios', title: 'Comunitarios', text: 'Explora especies de grupo comunitario.', icon: Fish, color: 'text-cyan-700' },
                { key: 'acuario-60l', title: 'Acuarios pequeños', text: 'Litraje mínimo orientativo de hasta 60 L.', icon: Box, color: 'text-sky-600' },
                { key: 'cuidados-especificos', title: 'Cuidados específicos', text: 'Especies con necesidades particulares.', icon: HeartHandshake, color: 'text-sky-700' },
              ].map(({ key, title, text, icon: Icon, color }) => (
                <Link key={key} href={`/peces?categoria=${key}`} data-testid={`home-category-${key}`}
                  className="group flex items-center min-w-0 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4 min-h-20 sm:min-h-24 hover:border-sky-300 hover:bg-sky-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600">
                  <Icon className={`w-7 h-7 shrink-0 ${color}`} strokeWidth={1.7} aria-hidden="true" />
                  <div className="min-w-0 grow">
                    <h3 className="font-semibold text-sm sm:text-base text-slate-900">{title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-1">{text}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 group-hover:text-sky-700" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mt-4">El litraje y la categoría son filtros orientativos, no garantizan compatibilidad entre peces. Revisa cada ficha antes de elegir.</p>
          </section>
        </div>

        <section aria-labelledby="intro-acuariofilia" className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
          <h2 id="intro-acuariofilia" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-3">
            Un acuario sano comienza por entender su <span className="text-sky-700">agua y biología</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Conocer el volumen real, estabilizar el ciclo del nitrógeno y respetar las necesidades de cada especie ayuda a prevenir problemas desde el primer montaje.</p>
        </section>

        {/* Contenido educativo de Inicio, sin reactivar rutas retiradas. */}
        <section aria-labelledby="fundamentos-acuario" className="mb-12 sm:mb-16">
          <div className="mb-5">
            <h2 id="fundamentos-acuario" className="scroll-mt-24 flex items-center gap-2 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              <BookOpen className="w-6 h-6 shrink-0 text-sky-700" aria-hidden="true" />
              Guías esenciales de acuariofilia
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">Cuatro fundamentos para cuidar tu acuario desde el primer día.</p>
          </div>
          <div data-testid="home-education-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              { title: 'Ciclado del acuario', artwork: 'home-guia-ciclado.webp', category: 'Arranque seguro', icon: RefreshCw, color: 'text-emerald-700 bg-emerald-50', summary: 'El proceso biológico que prepara el filtro antes de introducir peces.', detail: 'Antes de introducir peces, las colonias de bacterias nitrificantes deben establecerse en el material biológico del filtro. Comprueba que el sistema pueda procesar la carga prevista y que el amoníaco y los nitritos permanezcan en cero.' },
              { title: 'Filtración en etapas', artwork: 'home-guia-filtracion.webp', category: 'Soporte biológico', icon: Filter, color: 'text-sky-700 bg-sky-50', summary: 'Cómo conservar un filtro estable y proteger sus bacterias.', detail: 'Combina filtración mecánica para retener partículas con material poroso para bacterias. Mantén el filtro funcionando las 24 horas. Enjuaga el material biológico cuando sea necesario con agua del acuario, sin usar agua clorada.' },
              { title: 'Alimentación medida', artwork: 'home-guia-alimentacion.webp', category: 'Control orgánico', icon: Utensils, color: 'text-amber-700 bg-amber-50', summary: 'Ajusta la cantidad y el tipo de alimento a cada especie.', detail: 'Ofrece raciones pequeñas y adapta la dieta a cada especie. El exceso de comida se descompone y aumenta los compuestos nitrogenados. Observa el comportamiento y retira los restos cuando corresponda.' },
              { title: 'Cambios de agua', artwork: 'home-guia-mantenimiento.webp', category: 'Rutina de cuidado', icon: CalendarCheck, color: 'text-cyan-700 bg-cyan-50', summary: 'Mantén una rutina de medición y mantenimiento del acuario.', detail: 'Realiza cambios parciales periódicos con agua declorada y de temperatura similar, según las mediciones y necesidades del acuario. Sifona los restos del sustrato y utiliza el volumen real de agua para calcular la dosificación.' },
            ].map(({ title, artwork, category, icon: Icon, color, summary, detail }) => (
              <article key={title} className="min-w-0 flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden">
                {existsSync(join(process.cwd(), 'public', 'images', 'home', artwork)) ? (
                  <img src={'/images/home/' + artwork} alt="" width={960} height={540} loading="lazy" decoding="async" className="block aspect-video w-full object-cover" />
                ) : (
                  <div className={'aspect-video flex items-center justify-center ' + color}>
                    <Icon className="h-11 w-11" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                )}
                <div className="p-4 sm:p-5 flex flex-col grow">
                  <span className="text-xs font-medium text-slate-500">{category}</span>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900 mt-2">{title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2 mb-4 grow">{summary}</p>
                  <details className="group border-t border-slate-200 pt-1">
                    <summary className="flex cursor-pointer list-none [&::-webkit-details-marker]:hidden min-h-11 items-center justify-between gap-2 text-sm font-semibold text-sky-700 rounded-md focus-visible:outline-2 focus-visible:outline-sky-600">
                      Leer explicación <ChevronRight className="w-4 h-4 shrink-0 group-open:rotate-90 motion-safe:transition-transform" aria-hidden="true" />
                    </summary>
                    <p className="text-sm leading-relaxed text-slate-700 pt-2 pb-2">{detail}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-[#0b2537] text-white p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-5 items-center">
            <div>
              <h3 className="text-xl font-bold tracking-tight">El ciclo del nitrógeno</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">Las bacterias del filtro transforman los compuestos nitrogenados. Las plantas y los cambios parciales ayudan a controlar la acumulación de nitratos.</p>
            </div>
            <ol aria-label="Etapas del ciclo del nitrógeno" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { formula: 'NH₃ / NH₄⁺', label: 'Amoníaco y amonio', color: 'text-rose-200' },
                { formula: 'NO₂⁻', label: 'Nitritos', color: 'text-amber-200' },
                { formula: 'NO₃⁻', label: 'Nitratos', color: 'text-emerald-200' },
                { formula: 'Control', label: 'Plantas y cambios', color: 'text-sky-200' },
              ].map(({ formula, label, color }, index) => (
                <li key={formula} className="min-w-0 rounded-xl border border-white/15 bg-white/5 p-3">
                  <span className="block text-xs text-slate-300 mb-2">0{index + 1}</span>
                  <strong className={'block text-sm sm:text-base font-semibold ' + color}>{formula}</strong>
                  <span className="block text-xs text-slate-200 mt-1 leading-relaxed">{label}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. PRESENTACIÓN BREVE DE PEZCODE */}
        <section
          aria-labelledby="sobre-pezcode"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 lg:p-10"
        >

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6 lg:gap-10 items-center">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-3">
                Sobre la plataforma
              </span>
              <h2
                id="sobre-pezcode"
                className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4"
              >
                Pezcode: divulgación acuariófila con criterio técnico
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Pezcode reúne herramientas de cálculo directo y contenido educativo claro para ayudar a acuaristas principiantes y avanzados a tomar decisiones responsables sin ruido ni afirmaciones sin sustento.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/sobre-nosotros"
                  className="inline-flex items-center min-h-11 px-5 py-2.5 bg-slate-900 hover:bg-blue-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  Sobre Nosotros
                </Link>
                <Link
                  href="/seguridad"
                  className="inline-flex items-center min-h-11 px-5 py-2.5 bg-white hover:border-blue-300 border border-slate-200 text-slate-700 hover:text-blue-700 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Seguridad y Calidad
                </Link>
                <Link
                  href="/contacto"
                  className="inline-flex items-center min-h-11 px-5 py-2.5 bg-white hover:border-blue-300 border border-slate-200 text-slate-700 hover:text-blue-700 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Contacto
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-2xl bg-white/85 border border-slate-200/70 p-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Datos Verificados</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Información contrastada con bases ictiológicas y literatura zoológica.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white/85 border border-slate-200/70 p-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Fuentes Científicas</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Referencias técnicas basadas en FishBase y el Baensch Atlas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white/85 border border-slate-200/70 p-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">Ética Acuariófila</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Priorizamos siempre la salud y el bienestar animal sobre la estética.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
