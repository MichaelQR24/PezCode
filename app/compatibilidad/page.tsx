import { Metadata } from 'next';
import CompatibilityTool from '@/components/CompatibilityTool';
import WaterBackground from '@/components/WaterBackground';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Laboratorio de Compatibilidad - Pezcode',
  description: 'Análisis educativo e interactivo para evaluar la compatibilidad entre especies de peces de acuario y prevenir problemas de convivencia.',
  alternates: {
    canonical: 'https://pezcode.me/compatibilidad',
  },
  openGraph: {
    title: 'Laboratorio de Compatibilidad - Pezcode',
    description: 'Análisis educativo e interactivo para evaluar la compatibilidad entre especies de peces de acuario y prevenir problemas de convivencia.',
    url: 'https://pezcode.me/compatibilidad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laboratorio de Compatibilidad - Pezcode',
    description: 'Análisis educativo e interactivo para evaluar la compatibilidad entre especies de peces de acuario y prevenir problemas de convivencia.',
  },
};

export default function CompatibilidadPage() {
  return (
    <div className="relative min-h-screen py-12 px-4 selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <div className="container mx-auto relative z-10">
        {/* INTRODUCCIÓN EDITORIAL EDUCATIVA */}
        <article className="max-w-4xl mx-auto mb-16">
          <h1 className="sr-only">
            Laboratorio de Compatibilidad entre Peces de Acuario
          </h1>
          <div className="bg-white/80 backdrop-blur-2xl p-8 md:p-14 rounded-[3.5rem] border border-blue-100 shadow-[0_32px_64px_-16px_rgba(59,130,246,0.1)]">
            <div className="flex flex-col items-center text-center mb-10">
              <span className="text-blue-600 font-black text-xs uppercase tracking-[0.3em] mb-4">Metodología Pezcode</span>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">
                La Ciencia Detrás de la <span className="text-blue-600">Convivencia Acuática</span>
              </h2>
              <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
            </div>

            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                En Pezcode, entendemos que un acuario no es solo un conjunto de peces hermosos, sino un ecosistema biológico complejo donde cada habitante interactúa con su entorno y con sus compañeros. La compatibilidad no es una cuestión estética; es el pilar fundamental que garantiza la ausencia de estrés y el bienestar a largo plazo de tus ejemplares.
              </p>
              <p>
                Muchos problemas comunes en acuarios domésticos —peleas constantes, peces que se esconden o mueren sin causa aparente— no se deben a enfermedades, sino a combinaciones incompatibles que generan estrés continuo.
              </p>
              <p>
                Nuestro enfoque para este laboratorio interactivo se basa en el análisis cruzado de cuatro factores críticos que todo acuarista responsable debe considerar:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 mb-10">
              <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 hover:bg-white transition-colors">
                <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Parámetros del Agua
                </h4>
                <p className="text-slate-600 text-sm">Analizamos el pH y temperatura para evitar fallos osmorreguladores por mezclar especies de biotopos opuestos.</p>
              </div>
              <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 hover:bg-white transition-colors">
                <h4 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                  Comportamiento Ético
                </h4>
                <p className="text-slate-600 text-sm">Evaluamos la territorialidad y hábitos sociales para mitigar el hostigamiento y el estrés crónico.</p>
              </div>
              <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100 hover:bg-white transition-colors">
                <h4 className="text-emerald-900 font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  Zonas y Tamaño
                </h4>
                <p className="text-slate-600 text-sm">Consideramos el aprovechamiento del espacio y el tamaño adulto para prevenir la depredación natural.</p>
              </div>
              <div className="bg-cyan-50/50 p-6 rounded-3xl border border-cyan-100 hover:bg-white transition-colors">
                <h4 className="text-cyan-900 font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                  Ritmo Metabólico
                </h4>
                <p className="text-slate-600 text-sm">Aseguramos que la competencia por el alimento sea equitativa entre especies tímidas y voraces.</p>
              </div>
            </div>

            <div className="p-6 bg-slate-900 rounded-3xl text-slate-300 text-base italic border border-slate-800 shadow-xl">
              "Te recomendamos consultar nuestro <a href="/atlas" className="text-blue-400 font-bold hover:text-blue-300 underline decoration-blue-500/30">Atlas de Peces</a> para profundizar en cada ficha técnica, o utilizar nuestras <a href="/calculadoras" className="text-blue-400 font-bold hover:text-blue-300 underline decoration-blue-500/30">Calculadoras</a> para verificar el volumen de tu tanque."
            </div>
          </div>
        </article>

        <CompatibilityTool />

        <p className="text-center text-sm text-slate-500 mt-8">
          Este análisis está diseñado como apoyo educativo. Para una planificación completa, combina esta herramienta con el estudio individual de cada especie.
        </p>

        {/* SECCIÓN EDUCATIVA POST-LABORATORIO */}
        <section className="max-w-4xl mx-auto mt-24 mb-16">
          <div className="bg-white p-8 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-2xl">
            <h2 className="text-3xl font-black text-slate-900 mb-10 text-center">
              Guía de Interpretación de Resultados
            </h2>

            <div className="space-y-10">
              <div className="group">
                <h3 className="text-xl font-bold text-emerald-700 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  Resultado: Compatible
                </h3>
                <p className="text-slate-600 leading-relaxed pl-5 border-l-2 border-emerald-100 group-hover:border-emerald-300 transition-colors">
                  Significa que ambas especies comparten requisitos de agua similares y sus temperamentos no chocan habitualmente. Sin embargo, recuerda que la compatibilidad biológica es el mínimo; el éxito real depende de que el acuario tenga el litraje adecuado para ambos.
                </p>
              </div>

              <div className="group">
                <h3 className="text-xl font-bold text-amber-700 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                  Resultado: Compatible con Precauciones
                </h3>
                <p className="text-slate-600 leading-relaxed pl-5 border-l-2 border-amber-100 group-hover:border-amber-300 transition-colors">
                  Este es un análisis de riesgo. Estas especies pueden convivir si el acuarista tiene experiencia. Requiere un acuario con abundante vegetación, escondites que rompan la línea de visión y, posiblemente, introducir al habitante más pacífico antes que al territorial para evitar rivalidades.
                </p>
              </div>

              <div className="group">
                <h3 className="text-xl font-bold text-rose-700 mb-3 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                  Resultado: No Compatible / Riesgo Letal
                </h3>
                <p className="text-slate-600 leading-relaxed pl-5 border-l-2 border-rose-100 group-hover:border-rose-300 transition-colors">
                  En Pezcode desaconsejamos estas mezclas. Ya sea por parámetros incompatibles que acidificarán o alcalinizarán la sangre del pez lentamente, o por una agresión física inevitable, esta combinación resultará en la pérdida de ejemplares o en un acuario en constante estado de estrés.
                </p>
              </div>
            </div>

            <p className="mt-12 text-slate-500 text-sm leading-relaxed border-t border-slate-200 pt-8">
              A veces, la compatibilidad se ve afectada por el 'Síndrome del Acuario Pequeño'. Incluso dos peces compatibles pelearán si no tienen espacio suficiente. Si notas síntomas anómalos, consulta nuestro sistema de <a href="/diagnostico" className="text-blue-600 font-bold hover:underline">Diagnóstico</a> para descartar que el problema sea ambiental.
            </p>
          </div>
        </section>

        {/* NOTA DE RESPONSABILIDAD DISCRETA */}
        <footer className="max-w-4xl mx-auto mb-12 text-center">
          <p className="text-[10px] md:text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-[0.15em]">
            Nota de responsabilidad: Esta herramienta es puramente orientativa y se basa en comportamientos generales. Cada pez es un individuo y cada acuario un ecosistema único. La observación constante, el estudio previo y el bienestar de los seres vivos deben primar siempre sobre cualquier recomendación automatizada.
          </p>
        </footer>
      </div>
    </div>
  );
}
