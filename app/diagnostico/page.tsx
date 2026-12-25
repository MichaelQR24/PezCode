import type { Metadata } from 'next';
import Link from 'next/link';
import DiagnosisExplorer from '@/components/diagnosis/DiagnosisExplorer';
import DiseaseGuide from '@/components/diagnosis/DiseaseGuide';
import { PROBLEMS, WATER_LINK } from '@/lib/diagnosis';

const TITLE = 'Diagnóstico de enfermedades en peces de acuario | Pezcode';
const DESCRIPTION =
  `Identifica qué le pasa a tu pez por sus señales. ${PROBLEMS.length} fichas con causa, contagio, primeros pasos y prevención, con fuentes veterinarias.`;

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://pezcode.me/diagnostico' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://pezcode.me/diagnostico',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/pezcode_banner.png', width: 1200, height: 630, alt: 'Diagnóstico por síntomas de Pezcode' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: ['/pezcode_banner.png'] },
};

const SECTIONS = [
  { href: '#sintomas', label: 'Identificar por señales' },
  { href: '#agua', label: 'Revisar el agua' },
  { href: '#enfermedades', label: 'Guía de enfermedades' },
  { href: '#veterinario', label: 'Cuándo ir al veterinario' },
];

const WATER_CHECKS = [
  { name: 'Amoniaco', value: '0 ppm', why: 'Quema las branquias. Si marca más de cero, cambia parte del agua ese mismo día.' },
  { name: 'Nitritos', value: '0 ppm', why: 'Impiden que la sangre lleve oxígeno. Actúa igual que con el amoniaco.' },
  { name: 'Nitratos', value: 'Menos de 20 ppm', why: 'Son menos tóxicos, pero debilitan al pez si se acumulan. Bajan con cambios de agua.' },
  { name: 'Temperatura', value: 'La que pide su ficha', why: 'El frío baja las defensas y el calor deja menos oxígeno en el agua.' },
];

const VET_REASONS = [
  'El pez no puede respirar bien, no se mantiene derecho o lleva días sin comer.',
  'Tiene las escamas levantadas, llagas que crecen o pelusa en la boca.',
  'Hay varios peces enfermos o han muerto dos o más en pocos días.',
  'El agua está bien y el pez no mejora en dos o tres días.',
];

const VET_INFO = [
  'Fotos o un vídeo corto del pez.',
  'Los resultados del test de agua y la temperatura.',
  'Los litros del acuario y qué peces viven en él.',
  'Qué peces, plantas o productos has añadido hace poco.',
];

const SOURCES = [
  { label: 'Merck Veterinary Manual: enfermedades de los peces', url: 'https://www.merckvetmanual.com/veterinary/all-other-pets/fish/disorders-and-diseases-of-fish' },
  { label: 'Merck Veterinary Manual: enfermedades por parásitos', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/parasitic-diseases-of-fish' },
  { label: 'Merck Veterinary Manual: enfermedades por bacterias', url: 'https://www.merckvetmanual.com/exotic-and-laboratory-animals/aquarium-fish/bacterial-diseases-of-fish' },
  { label: 'Merck Veterinary Manual: peligros del agua para los peces', url: 'https://www.merckvetmanual.com/multimedia/table/common-environmental-hazards-for-fish' },
  { label: 'Universidad de Florida: cuidar la salud de los peces', url: 'https://ask.ifas.ufl.edu/publication/fa004' },
  { label: 'Universidad de Florida: punto blanco', url: 'https://ask.ifas.ufl.edu/publication/FA006' },
  { label: 'Chewy: problemas para flotar', url: 'https://www.chewy.com/education/fish/general/what-is-swim-bladder-disease-and-how-is-it-treated' },
  { label: 'Chewy: podredumbre de las aletas', url: 'https://www.chewy.com/education/fish/health-and-wellness/fin-rot-in-fish' },
  { label: 'Wikipedia: erosión de la cabeza y la línea lateral', url: 'https://en.wikipedia.org/wiki/Head_and_lateral_line_erosion' },
];

const H2 = 'text-2xl sm:text-3xl font-black tracking-tight text-slate-900';
const LIST = 'mt-3 list-disc pl-5 space-y-2 text-slate-700 leading-relaxed';

export default function DiagnosticoPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <header className="bg-[#0b1f3f] text-white py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="max-w-3xl text-3xl sm:text-5xl font-black tracking-tight leading-tight">Diagnóstico de enfermedades en peces de acuario</h1>
          <p className="mt-3 max-w-2xl sm:text-lg text-blue-100 leading-relaxed">Compara tu pez con las imágenes y consulta la causa, el contagio, los primeros pasos y la prevención de {PROBLEMS.length} problemas frecuentes.</p>
          <nav aria-label="Secciones de la página" className="mt-5">
            <ul className="flex flex-wrap gap-2">
              {SECTIONS.map((section) => (
                <li key={section.href}><a href={section.href} className="inline-flex items-center min-h-11 px-4 rounded-lg border border-blue-300/50 text-sm sm:text-base font-bold hover:bg-white/10">{section.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <section id="sintomas" aria-label="Identificar por señales" className="scroll-mt-20"><DiagnosisExplorer /></section>

        <section id="agua" aria-labelledby="titulo-agua" className="mt-16 scroll-mt-20">
          <h2 id="titulo-agua" className={H2}>Revisa el agua antes de tratar</h2>
          <p className="mt-2 max-w-3xl text-slate-700 sm:text-lg leading-relaxed">El agua en mal estado es una de las causas más frecuentes de enfermedad. Se mide con un test de los que venden en tiendas de peces.</p>
          <dl className="mt-4 bg-white border border-slate-300 rounded-2xl divide-y divide-slate-200">
            {WATER_CHECKS.map((check) => (
              <div key={check.name} className="px-4 sm:px-6 py-4 md:grid md:grid-cols-[160px_200px_minmax(0,1fr)] md:gap-4">
                <dt className="font-bold text-slate-900">{check.name}</dt>
                <dd className="font-bold text-[#1d4fa6]">{check.value}</dd>
                <dd className="mt-1 md:mt-0 text-slate-700 leading-relaxed">{check.why}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3"><Link href={WATER_LINK.href} className="inline-flex items-center min-h-11 font-bold text-[#245fc5] underline underline-offset-4">{WATER_LINK.label}</Link></p>
        </section>

        <section id="enfermedades" aria-labelledby="titulo-enfermedades" className="mt-14 scroll-mt-20">
          <h2 id="titulo-enfermedades" className={H2}>Guía de enfermedades y problemas</h2>
          <p className="mt-2 max-w-3xl text-slate-700 sm:text-lg leading-relaxed">Abre una ficha para ver su causa, sus señales, si se contagia, qué hacer y cómo prevenirla.</p>
          <DiseaseGuide />
        </section>

        <section id="veterinario" aria-labelledby="titulo-veterinario" className="mt-16 scroll-mt-20">
          <h2 id="titulo-veterinario" className={H2}>Cuándo ir al veterinario</h2>
          <p className="mt-2 max-w-3xl text-slate-700 sm:text-lg leading-relaxed">Esta página orienta y no sustituye a un veterinario. Muchas enfermedades solo se confirman con un microscopio o un análisis.</p>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-300 rounded-2xl p-5"><h3 className="text-lg font-bold text-slate-900">Consulta cuanto antes si</h3><ul className={LIST}>{VET_REASONS.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="bg-white border border-slate-300 rounded-2xl p-5"><h3 className="text-lg font-bold text-slate-900">Qué información llevar</h3><ul className={LIST}>{VET_INFO.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>

        <section aria-labelledby="titulo-fuentes" className="mt-14 border-t border-slate-300 pt-6">
          <h2 id="titulo-fuentes" className="text-xl font-bold text-slate-900">Fuentes consultadas</h2>
          <ul className="mt-3 grid md:grid-cols-2 gap-x-8 gap-y-2 text-slate-700">
            {SOURCES.map((source) => (
              <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-[#245fc5] underline underline-offset-2">{source.label}</a></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
