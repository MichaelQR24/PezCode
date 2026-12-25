import type { Metadata } from 'next';
import DiagnosisExplorer from '@/components/diagnosis/DiagnosisExplorer';

const TITLE = '¿Qué le pasa a mi pez? Diagnóstico por síntomas | Pezcode';
const DESCRIPTION =
  'Toca el dibujo que se parece a tu pez: puntos blancos, aletas rotas, nada de lado o boquea. Te decimos qué puede ser y qué hacer primero.';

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

const FIRST_AID = [
  { title: 'Mira que todo funcione', text: 'El filtro debe mover el agua y el termómetro debe marcar lo que pide tu pez.' },
  { title: 'Mide el agua', text: 'Un test de amoniaco y nitritos debe marcar cero. Se vende en tiendas de peces.' },
  { title: 'Cambia un poco de agua', text: 'Una cuarta parte, a la misma temperatura y sin cloro.' },
  { title: 'No mezcles medicinas', text: 'Dar un producto sin saber qué tiene puede empeorarlo.' },
];

const SOURCES = [
  { label: 'Merck Veterinary Manual: enfermedades de los peces', url: 'https://www.merckvetmanual.com/veterinary/all-other-pets/fish/disorders-and-diseases-of-fish' },
  { label: 'Merck Veterinary Manual: peligros del agua para los peces', url: 'https://www.merckvetmanual.com/multimedia/table/common-environmental-hazards-for-fish' },
  { label: 'Universidad de Florida: cuidar la salud de los peces', url: 'https://ask.ifas.ufl.edu/publication/fa004' },
  { label: 'Universidad de Florida: punto blanco', url: 'https://ask.ifas.ufl.edu/publication/FA006' },
  { label: 'Chewy: problemas para flotar', url: 'https://www.chewy.com/education/fish/general/what-is-swim-bladder-disease-and-how-is-it-treated' },
];

export default function DiagnosticoPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <section className="relative overflow-hidden bg-[#020617] text-white text-center pt-10 sm:pt-12 pb-12 sm:pb-14 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">Diagnóstico: ¿qué le pasa a mi pez?</h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto">Toca lo que ves y te decimos qué puede ser y qué hacer primero.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10">
        <DiagnosisExplorer />

        <section aria-labelledby="primeros-auxilios" className="mt-12">
          <h2 id="primeros-auxilios" className="text-2xl font-black tracking-tight text-slate-900">¿No sabes qué tiene? Haz esto primero</h2>
          <ol className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FIRST_AID.map((item, index) => (
              <li key={item.title} className="bg-white border border-[#dce4ef] rounded-2xl p-4">
                <span className="w-8 h-8 rounded-full bg-[#245fc5] text-white font-black flex items-center justify-center" aria-hidden="true">{index + 1}</span>
                <strong className="block mt-3 text-slate-900">{item.title}</strong>
                <p className="mt-1 text-slate-700 leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <p className="mt-8 max-w-3xl text-slate-700 leading-relaxed">Esta página orienta y no sustituye a un veterinario. Si tu pez está grave o hay varios enfermos, consulta a uno cuanto antes.</p>
        <details className="mt-4 max-w-3xl bg-white border border-[#dce4ef] rounded-2xl px-5 text-slate-700">
          <summary className="min-h-12 flex items-center font-bold text-slate-900 cursor-pointer">¿De dónde salen estos datos?</summary>
          <ul className="pb-5 list-disc pl-5 space-y-1.5 text-sm">
            {SOURCES.map((source) => (
              <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-[#245fc5] underline underline-offset-2">{source.label}</a></li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
