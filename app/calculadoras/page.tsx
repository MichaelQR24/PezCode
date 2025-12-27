import { Metadata } from 'next';
import CalculadorasContent from './CalculadorasContent';
import { Calculator } from 'lucide-react';

import WaterBackground from '@/components/WaterBackground';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Calculadora de Litraje para Acuarios | Cálculo de Litros Exacto',
  description: 'Calcula los litros reales de tu pecera con nuestra herramienta de precisión. Obtén el volumen neto, grava necesaria y potencia del calentador para tu acuario.',
  keywords: ['calculadora de litraje', 'calculo de litros pecera', 'volumen acuario', 'calculadora co2 acuario', 'pezcode'],
  openGraph: {
    title: 'Calculadora de Litraje para Acuarios | PezCode',
    description: 'Herramienta profesional para calcular el volumen de agua, sustrato y requerimientos técnicos de tu acuario.',
    url: 'https://www.pezcode.me/calculadoras',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
    images: [
      {
        url: 'https://www.pezcode.me/calculadora_litraje_og_image.png',
        width: 1200,
        height: 630,
        alt: 'Calculadora de Litraje PezCode',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Calculadora de Litraje para Acuarios | PezCode',
    description: 'Herramienta profesional para calcular el volumen de agua y CO2 de tu acuario.',
    images: ['https://www.pezcode.me/calculadora_litraje_og_image.png'],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Calculadora de Litraje PezCode",
  "operatingSystem": "All",
  "applicationCategory": "EducationalApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "description": "Calculadora precisa para determinar el volumen de agua en acuarios, cantidad de sustrato y potencia de calefacción necesaria.",
  "featureList": "Cálculo de volumen bruto, cálculo de volumen neto, cálculo de sustrato, cálculo de potencia de calentador.",
  "url": "https://www.pezcode.me/calculadoras"
};

export default function CalculadorasPage() {
  return (
    <div className="relative min-h-screen pb-20 font-sans selection:bg-blue-200 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
