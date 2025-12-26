import { Metadata } from 'next';
import CompatibilityTool from '@/components/CompatibilityTool';
import WaterBackground from '@/components/WaterBackground';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Laboratorio de Compatibilidad - Pezcode',
  description: 'Herramienta interactiva para verificar la compatibilidad entre diferentes especies de peces de acuario.',
  openGraph: {
    title: 'Laboratorio de Compatibilidad - Pezcode',
    description: 'Herramienta interactiva para verificar la compatibilidad entre diferentes especies de peces de acuario.',
    url: 'https://www.pezcode.me/compatibilidad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Laboratorio de Compatibilidad - Pezcode',
    description: 'Herramienta interactiva para verificar la compatibilidad entre diferentes especies de peces de acuario.',
  },
};

export default function CompatibilidadPage() {
  return (
    <div className="relative min-h-screen py-12 px-4 selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <div className="container mx-auto relative z-10">
        <CompatibilityTool />

        {/* Sección extra para SEO debajo de la herramienta */}
        <div className="max-w-4xl mx-auto mt-16 text-slate-600 glass p-8 rounded-3xl border-white/50 backdrop-blur-xl">
          <h2 className="text-2xl font-black text-slate-800 mb-4">¿Cómo funciona el laboratorio?</h2>
          <p className="text-lg leading-relaxed">
            Nuestro algoritmo analiza parámetros de agua (pH, temperatura), comportamiento (agresividad, territorialidad) y tamaño para determinar si tus peces pueden vivir juntos en armonía.
          </p>
        </div>
      </div>
    </div>
  );
}
