import { Metadata } from 'next';
import CalculadorasContent from './CalculadorasContent';
import { Calculator } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Calculadoras de Acuario - Pezcode',
  description: 'Herramientas precisas para calcular el volumen de tu tanque y niveles de CO2.',
  openGraph: {
    title: 'Calculadoras de Acuario - Pezcode',
    description: 'Herramientas precisas para calcular el volumen de tu tanque y niveles de CO2.',
    url: 'https://www.pezcode.me/calculadoras',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadoras de Acuario - Pezcode',
    description: 'Herramientas precisas para calcular el volumen de tu tanque y niveles de CO2.',
  },
};

export default function CalculadorasPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans">

      {/* HEADER DE LA SECCIÓN */}
      <div className="pt-16 pb-12 px-4 text-center">
        <div className="inline-block p-4 bg-green-100 rounded-full mb-4">
          <Calculator size={40} className="text-green-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
          Calculadoras de Acuario
        </h1>
        <p className="text-lg text-slate-500 max-w-xl mx-auto">
          Herramientas precisas para el cuidado de tu ecosistema.
        </p>
      </div>

      {/* CONTENIDO INTERACTIVO */}
      <div className="container mx-auto px-4">
        <CalculadorasContent />
      </div>

    </div>
  );
}
