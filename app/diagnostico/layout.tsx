import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Diagnóstico de Síntomas y Enfermedades de Peces - Pezcode',
  description: 'Herramienta interactiva de diagnóstico visual para identificar enfermedades comunes en peces de agua dulce y sus tratamientos recomendados.',
  alternates: {
    canonical: 'https://pezcode.me/diagnostico',
  },
  openGraph: {
    title: 'Diagnóstico de Síntomas y Enfermedades de Peces - Pezcode',
    description: 'Herramienta interactiva de diagnóstico visual para identificar enfermedades comunes en peces de agua dulce y sus tratamientos recomendados.',
    url: 'https://pezcode.me/diagnostico',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diagnóstico de Síntomas y Enfermedades de Peces - Pezcode',
    description: 'Herramienta interactiva de diagnóstico visual para identificar enfermedades comunes en peces de agua dulce y sus tratamientos recomendados.',
  },
};

export default function DiagnosticoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

