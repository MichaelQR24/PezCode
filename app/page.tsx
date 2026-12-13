import { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Droplets,
  Filter,
  HeartHandshake,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sprout,
  Utensils,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import WaterBackground from '@/components/WaterBackground';
import WaveSeparator from '@/components/WaveSeparator';
import HeroVolumeCalculator from '@/components/HeroVolumeCalculator';
import FishOfTheDayCard from '@/components/FishOfTheDayCard';
import { getApprovedFishOfTheDayEntries } from '@/lib/pecesCatalog';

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
  return (
    <div className="relative min-h-screen font-sans selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <Breadcrumbs />

      {/* =========================================
          SECCIÓN 1: HERO (PORTADA AZUL ORIGINAL)
          ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#061525] text-white px-3 sm:px-6 pt-8 sm:pt-12 xl:pt-16 pb-20 sm:pb-24">
        {/* Fondo oceánico sin fotografías provisionales ni dependencias externas. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(ellipse at 32% 30%, #15536a55, transparent 50%), radial-gradient(ellipse at 95% 80%, #0b537b55, transparent 50%), linear-gradient(120deg, #061525, #09283c 55%, #061525)' }} />
        <div data-testid="home-hero-layout" className="relative max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-center gap-7 xl:gap-12">
          <div className="min-w-0 max-w-xl mx-auto xl:mx-0 text-center xl:text-left px-2 sm:px-0">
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
      <main className="max-w-6xl mx-auto px-4 relative z-30 pt-10 md:pt-14 pb-24">

        {/* 1. INTRODUCCIÓN BREVE AL MUNDO DE LA ACUARIOFILIA */}
        <section aria-labelledby="intro-acuariofilia" className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-extrabold uppercase tracking-[0.16em] mb-4">
            Acuariofilia de agua dulce
          </span>
          <h2
            id="intro-acuariofilia"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4"
          >
            Un acuario sano comienza por entender su{' '}
            <span className="text-blue-600">agua y biología</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Cada pecera es un ecosistema cerrado. Conocer su volumen real, estabilizar el ciclo del nitrógeno y respetar las necesidades de cada especie evita la mayoría de los problemas desde el primer montaje.
          </p>
        </section>

        {/* 2. TRES PILARES VISUALES: CALIDAD DEL AGUA, BIENESTAR ANIMAL Y EQUILIBRIO DEL ECOSISTEMA */}
        <section aria-label="Pilares fundamentales de la acuariofilia" className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          <article className="relative overflow-hidden rounded-[2rem] bg-white border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-blue-600 to-cyan-400" aria-hidden="true" />
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
              <Droplets className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
              Calidad del agua
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed flex-1">
              El volumen real de agua determina la estabilidad térmica, la dilución de desechos y la dosificación segura de acondicionadores.
            </p>
            <Link
              href="/#calculadora-litraje"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors"
            >
              <span>Calcular litraje arriba</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </article>

          <article className="relative overflow-hidden rounded-[2rem] bg-white border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:shadow-cyan-500/10 transition-all flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-cyan-500 to-sky-400" aria-hidden="true" />
            <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-6">
              <HeartHandshake className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
              Bienestar animal
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed flex-1">
              Priorizar el espacio de nado, el tamaño de cardumen y la compatibilidad de parámetros reduce el estrés crónico y previene enfermedades.
            </p>
          </article>

          <article className="relative overflow-hidden rounded-[2rem] bg-white border border-slate-200/80 p-8 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 transition-all flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-emerald-500 to-teal-400" aria-hidden="true" />
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <Sprout className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
              Equilibrio del ecosistema
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed flex-1">
              Bacterias nitrificantes, filtración constante, plantas naturales y rutinas regulares trabajan juntas para mantener un entorno estable.
            </p>
          </article>
        </section>

        {/* 3. UBICACIÓN PROTAGONISTA PARA EL FUTURO PEZ DEL DÍA
            (Solo visible como demo diferenciada en desarrollo local; en producción
            permanece oculto sin huecos hasta publicar el catálogo de Peces) */}
        <FishOfTheDayCard entries={getApprovedFishOfTheDayEntries()} />

        {/* 4. FUNDAMENTOS: CICLADO, FILTRACIÓN, ALIMENTACIÓN Y MANTENIMIENTO */}
        <section aria-labelledby="fundamentos-acuario" className="mb-20">
          {/* Bloque visual de contexto + esquema SVG del ciclo biológico */}
          <div className="rounded-[2.5rem] bg-white border border-slate-200/80 shadow-lg overflow-hidden mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center">
              <div className="p-8 sm:p-10 md:p-12">
                <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-3">
                  Bases del cuidado diario
                </span>
                <h2
                  id="fundamentos-acuario"
                  className="scroll-mt-24 text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4"
                >
                  Cuatro pilares prácticos para mantener tu acuario estable
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  La estabilidad de un acuario de agua dulce no depende de productos milagro, sino de respetar el proceso biológico del agua, sostener la filtración y mantener una rutina constante.
                </p>
              </div>

              {/* Ilustración SVG propia: Ciclo del nitrógeno y flujo de filtración */}
              <div className="bg-linear-to-br from-[#0f172a] via-[#172554] to-[#0c4a6e] p-6 sm:p-8 flex flex-col justify-center h-full">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-300 mb-3 text-center">
                  Ciclo biológico del agua en equilibrio
                </p>
                <svg
                  viewBox="0 0 420 108"
                  className="w-full max-w-[420px] mx-auto h-auto"
                  role="img"
                  aria-label="Diagrama del ciclo del nitrógeno: desechos orgánicos a amoníaco, luego nitritos por bacterias y finalmente nitratos controlados con plantas y cambios de agua"
                >
                  {/* Conexiones */}
                  <path d="M98,54 L132,54" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
                  <polygon points="132,54 124,49 124,59" fill="#38bdf8" />
                  <path d="M214,54 L248,54" stroke="#22d3ee" strokeWidth="2.2" strokeLinecap="round" />
                  <polygon points="248,54 240,49 240,59" fill="#22d3ee" />
                  <path d="M330,54 L362,54" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
                  <polygon points="362,54 354,49 354,59" fill="#34d399" />

                  {/* Nodo 1: Amoníaco */}
                  <rect x="14" y="24" width="84" height="60" rx="14" fill="rgba(244,63,94,0.16)" stroke="rgba(251,113,133,0.6)" strokeWidth="1.4" />
                  <text x="56" y="49" textAnchor="middle" fill="#fecdd3" fontSize="11.5" fontWeight="800">NH₃ / NH₄⁺</text>
                  <text x="56" y="67" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="600">Amoníaco</text>

                  {/* Nodo 2: Nitritos */}
                  <rect x="134" y="24" width="80" height="60" rx="14" fill="rgba(245,158,11,0.16)" stroke="rgba(251,191,36,0.6)" strokeWidth="1.4" />
                  <text x="174" y="49" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="800">NO₂⁻</text>
                  <text x="174" y="67" textAnchor="middle" fill="#fcd34d" fontSize="9.5" fontWeight="600">Nitritos</text>

                  {/* Nodo 3: Nitratos */}
                  <rect x="250" y="24" width="80" height="60" rx="14" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.65)" strokeWidth="1.4" />
                  <text x="290" y="49" textAnchor="middle" fill="#a7f3d0" fontSize="11.5" fontWeight="800">NO₃⁻</text>
                  <text x="290" y="67" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="600">Nitratos</text>

                  {/* Nodo 4: Control */}
                  <rect x="364" y="24" width="44" height="60" rx="14" fill="rgba(56,189,248,0.18)" stroke="rgba(125,211,252,0.65)" strokeWidth="1.4" />
                  <text x="386" y="51" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="800">Agua</text>
                  <text x="386" y="65" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">limpia</text>
                </svg>
                <p className="text-center text-xs text-blue-100/80 mt-2 leading-relaxed max-w-md mx-auto">
                  Las bacterias del filtro transforman tóxicos; las plantas y los cambios parciales controlan los nitratos.
                </p>
              </div>
            </div>
          </div>

          {/* 4 bloques editoriales estructurados (2×2 con numeración e iconos profesionales) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-[2rem] bg-white border border-slate-200/80 p-7 sm:p-8 shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <RefreshCw className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-600 block mb-1">
                  01 · Arranque seguro
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">Ciclado del acuario</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Antes de introducir peces, las colonias de bacterias nitrificantes deben establecerse en el material biológico del filtro hasta que amoníaco y nitritos marquen cero en los test.
                </p>
              </div>
            </article>

            <article className="rounded-[2rem] bg-white border border-slate-200/80 p-7 sm:p-8 shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Filter className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600 block mb-1">
                  02 · Soporte biológico
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">Filtración en etapas</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Combina filtración mecánica para retener partículas con abundante material poroso para bacterias. El filtro debe operar las 24 horas y enjuagarse siempre con agua del propio acuario, nunca con agua clorada.
                </p>
              </div>
            </article>

            <article className="rounded-[2rem] bg-white border border-slate-200/80 p-7 sm:p-8 shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Utensils className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-amber-700 block mb-1">
                  03 · Control orgánico
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">Alimentación medida</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Ofrece raciones pequeñas que los peces consuman en pocos minutos y adapta la dieta a cada especie. El exceso de comida se descompone rápidamente y dispara los compuestos nitrogenados.
                </p>
              </div>
            </article>

            <article className="rounded-[2rem] bg-white border border-slate-200/80 p-7 sm:p-8 shadow-sm flex items-start gap-5">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <CalendarCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-cyan-700 block mb-1">
                  04 · Rutina semanal
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">Mantenimiento y cambios de agua</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Realiza cambios parciales periódicos con agua declorada a temperatura similar, sifona los restos del sustrato y utiliza el volumen real de agua calculado para dosificar con precisión.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 5. PRESENTACIÓN BREVE DE PEZCODE */}
        <section
          aria-labelledby="sobre-pezcode"
          className="glass rounded-[2.5rem] p-8 sm:p-12 md:p-14 border-white/70 relative overflow-hidden shadow-xl"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-[0.18em] text-blue-600 mb-3">
                Sobre la plataforma
              </span>
              <h2
                id="sobre-pezcode"
                className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4"
              >
                Pezcode: divulgación acuariófila con criterio técnico
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Pezcode reúne herramientas de cálculo directo y contenido educativo claro para ayudar a acuaristas principiantes y avanzados a tomar decisiones responsables sin ruido ni afirmaciones sin sustento.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/sobre-nosotros"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-blue-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  Sobre Nosotros
                </Link>
                <Link
                  href="/seguridad"
                  className="px-5 py-2.5 bg-white hover:border-blue-300 border border-slate-200 text-slate-700 hover:text-blue-700 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  Seguridad y Calidad
                </Link>
                <Link
                  href="/contacto"
                  className="px-5 py-2.5 bg-white hover:border-blue-300 border border-slate-200 text-slate-700 hover:text-blue-700 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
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

      </main>
    </div>
  );
}
