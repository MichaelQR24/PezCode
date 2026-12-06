import { Metadata } from 'next';
import BuscadorContent from './BuscadorContent';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Buscador Avanzado del Atlas de Peces | Pezcode',
  description: 'Filtra y encuentra especies de peces e invertebrados por parámetros de pH, temperatura, volumen de acuario y compatibilidad en Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/buscador',
  },
  openGraph: {
    title: 'Buscador Avanzado del Atlas de Peces | Pezcode',
    description: 'Filtra y encuentra especies de peces e invertebrados por parámetros de pH, temperatura, volumen de acuario y compatibilidad en Pezcode.',
    url: 'https://pezcode.me/buscador',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buscador Avanzado del Atlas de Peces | Pezcode',
    description: 'Filtra y encuentra especies de peces e invertebrados por parámetros de pH, temperatura, volumen de acuario y compatibilidad en Pezcode.',
  },
};

export default function BuscadorPage() {
  return <BuscadorContent />;
}
