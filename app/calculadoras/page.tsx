import { Metadata } from 'next';
import CalculadorasContent from './CalculadorasContent';
import { Calculator } from 'lucide-react';

import WaterBackground from '@/components/WaterBackground';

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
    <div className="relative min-h-screen pb-20 font-sans selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />

      {/* HEADER DE LA SECCIÓN */}
      <div className="pt-24 pb-16 px-4 text-center">
        <div className="inline-block p-5 glass rounded-[2rem] mb-6 shadow-xl animate-float">
          <Calculator size={48} className="text-blue-600" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
          Calculadoras
        </h1>
        <p className="text-xl text-slate-600 max-w-xl mx-auto font-light leading-relaxed">
          Herramientas de precisión para un control <span className="font-bold text-blue-600">profesional</span> de tu ecosistema acuático.
        </p>
      </div>

      {/* CONTENIDO INTERACTIVO */}
      <div className="container mx-auto px-4 relative z-10">
        <CalculadorasContent />
      </div>

    </div>
  );
}
