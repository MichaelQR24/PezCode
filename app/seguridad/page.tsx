import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Seguridad y Calidad de la Información | Pezcode',
  description: 'Cómo se prepara la información de Pezcode: fuentes, uso de inteligencia artificial, límites y cómo avisar de un error.',
  alternates: {
    canonical: 'https://pezcode.me/seguridad',
  },
  openGraph: {
    title: 'Seguridad y Calidad de la Información | Pezcode',
    description: 'Cómo se prepara la información de Pezcode: fuentes, uso de inteligencia artificial, límites y cómo avisar de un error.',
    url: 'https://pezcode.me/seguridad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seguridad y Calidad de la Información | Pezcode',
    description: 'Cómo se prepara la información de Pezcode: fuentes, uso de inteligencia artificial, límites y cómo avisar de un error.',
  },
};

const SECTIONS = [
  {
    title: 'De dónde sale la información',
    items: [
      'Las guías, las fichas y el diagnóstico citan sus fuentes para que puedas comprobarlas.',
      'Usamos sobre todo manuales veterinarios, universidades, bases de datos de especies y libros de acuariofilia.',
    ],
  },
  {
    title: 'Uso de inteligencia artificial',
    items: [
      'Las imágenes de peces y de síntomas están creadas con IA y llevan un aviso. No son fotografías.',
      'También usamos IA como ayuda para escribir y revisar textos.',
      'Los relatos de «Detrás del Cristal» son ficción educativa. Sus personajes no existen.',
    ],
  },
  {
    title: 'Límites que debes conocer',
    items: [
      'Pezcode es un proyecto personal. Sus textos no han sido revisados por un veterinario.',
      'El diagnóstico y las calculadoras orientan, pero no sustituyen una consulta profesional.',
      'Cada pez y cada acuario son distintos. Observa a tus peces y mide el agua antes de decidir.',
      'No publicamos dosis en el diagnóstico. Sigue siempre el envase del producto o lo que indique un veterinario.',
    ],
  },
  {
    title: 'Bienestar de los peces',
    items: [
      'Damos medidas mínimas de acuario y avisamos cuando dos peces no deben vivir juntos.',
      'Recomendamos preparar el acuario antes de comprar el primer pez.',
      'No vendemos animales.',
    ],
  },
];

export default function SeguridadCalidad() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Seguridad y calidad</h1>
      <p className="text-slate-700 text-lg leading-relaxed">Así se prepara la información de Pezcode, qué límites tiene y cómo puedes avisarnos de un error.</p>

      <div className="mt-8 space-y-6">
        {SECTIONS.map((section) => (
          <section key={section.title} className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-900">{section.title}</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2 text-slate-700 leading-relaxed">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-slate-900">¿Has visto un error?</h2>
          <p className="mt-3 text-slate-700 leading-relaxed">Escríbenos desde la página de <Link href="/contacto" className="font-bold text-blue-700 underline underline-offset-2">contacto</Link>. Dinos en qué página está y, si puedes, la fuente correcta.</p>
        </section>
      </div>
    </div>
  );
}
