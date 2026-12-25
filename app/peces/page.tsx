import type { Metadata } from 'next';
import PecesExplorer from '@/components/PecesExplorer';
import { PECES_CATALOG } from '@/lib/pecesCatalog';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Peces de Agua Dulce: Especies y Variedades | Pezcode',
  description:
    'Catálogo de 35 peces e invertebrados de agua dulce y sus 48 variedades: parámetros de agua, litraje, compatibilidad y cuidados en Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/peces',
  },
  openGraph: {
    title: 'Peces de Agua Dulce: Especies y Variedades | Pezcode',
    description:
      'Catálogo de 35 peces e invertebrados de agua dulce y sus 48 variedades: parámetros de agua, litraje, compatibilidad y cuidados en Pezcode.',
    url: 'https://pezcode.me/peces',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
};

export default function PecesPage() {
  return <PecesExplorer species={PECES_CATALOG} />;
}
