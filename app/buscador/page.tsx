import { Metadata } from 'next';
import BuscadorContent from './BuscadorContent';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Buscador del Atlas - Pezcode',
  description: 'Busca especies de peces, parámetros y fichas técnicas en segundos.',
  alternates: {
    canonical: 'https://pezcode.me/buscador',
  },
  openGraph: {
    title: 'Buscador del Atlas - Pezcode',
    description: 'Busca especies de peces, parámetros y fichas técnicas en segundos.',
    url: 'https://pezcode.me/buscador',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buscador del Atlas - Pezcode',
    description: 'Busca especies de peces, parámetros y fichas técnicas en segundos.',
  },
};

export default function BuscadorPage() {
  return <BuscadorContent />;
}
