import { Metadata } from 'next';
import CompatibilityTool from '@/components/CompatibilityTool'; // Asegúrate que la ruta sea correcta

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.com'),
  title: 'Laboratorio de Compatibilidad - Pezcode',
  description: 'Herramienta interactiva para verificar la compatibilidad entre diferentes especies de peces de acuario.',
  openGraph: {
    title: 'Laboratorio de Compatibilidad - Pezcode',
    description: 'Herramienta interactiva para verificar la compatibilidad entre diferentes especies de peces de acuario.',
    url: 'https://www.pezcode.com/compatibilidad',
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
    <div className="min-h-screen bg-[#fafbfc]"> {/* Fondo gris muy muy claro para que resalte la tarjeta */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <CompatibilityTool />
        
        {/* Sección extra para SEO debajo de la herramienta */}
        <div className="max-w-4xl mx-auto mt-16 text-slate-600 space-y-4">
          <h2 className="text-xl font-bold text-slate-800">¿Cómo funciona el laboratorio?</h2>
          <p>
            Nuestro algoritmo analiza parámetros de agua (pH, temperatura), comportamiento (agresividad, territorialidad) y tamaño para determinar si tus peces pueden vivir juntos en armonía.
          </p>
        </div>
      </div>
    </div>
  );
}