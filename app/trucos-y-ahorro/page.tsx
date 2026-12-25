import { Metadata } from 'next';
import TrucosContent from './TrucosContent';
import { Lightbulb } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Trucos de Ahorro y Bricolaje en Acuariofilia | Pezcode',
  description: 'Guía práctica de optimización de costos en acuarios: filtración casera eficiente, mantenimiento preventivo y cómo evitar errores costosos.',
  alternates: {
    canonical: 'https://pezcode.me/trucos-y-ahorro',
  },
  openGraph: {
    title: 'Trucos de Ahorro y Bricolaje en Acuariofilia | Pezcode',
    description: 'Guía práctica de optimización de costos en acuarios: filtración casera eficiente, mantenimiento preventivo y cómo evitar errores costosos.',
    url: 'https://pezcode.me/trucos-y-ahorro',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trucos de Ahorro y Bricolaje en Acuariofilia | Pezcode',
    description: 'Guía práctica de optimización de costos en acuarios: filtración casera eficiente, mantenimiento preventivo y cómo evitar errores costosos.',
  },
};

export default function TrucosYAhorroPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">

      {/* HEADER (ESTÁTICO) */}
      <div className="bg-white border-b border-slate-100 pt-16 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="bg-red-100 p-4 rounded-full mb-6 inline-flex shadow-inner">
            <Lightbulb size={32} className="text-red-600 transform -rotate-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Guía Práctica y Ahorro
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed">
            Aprende a evitar desastres y a construir tu propio equipo sin gastar una fortuna.
          </p>
        </div>
      </div>

      {/* COMPONENTE INTERACTIVO (CLIENT SIDE) */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-sm text-slate-500 leading-relaxed text-center italic">
          La sección de Trucos y Ahorro es un espacio educativo diseñado para acuaristas que buscan optimizar su mantenimiento mediante el conocimiento y la innovación. Aquí encontrarás soluciones desde la corrección de errores comunes hasta guías DIY y crianza responsable, todo bajo un enfoque ético que prioriza la ciencia y el bienestar animal en cada paso.
        </p>
      </div>

      <TrucosContent />

      {/* NOTA DE RESPONSABILIDAD DISCRETA */}
      <footer className="max-w-4xl mx-auto px-4 mt-8 text-center">
        <p className="text-[10px] md:text-xs text-slate-400 leading-relaxed">
          Nota de responsabilidad: Las técnicas y consejos compartidos en esta guía son de carácter orientativo.
          Cada acuario es un ecosistema único con variables propias, por lo que recomendamos actuar con prudencia,
          observación constante y poner siempre la integridad y el bienestar de tus peces por encima de cualquier otra consideración.
        </p>
      </footer>
    </div>
  );
}
