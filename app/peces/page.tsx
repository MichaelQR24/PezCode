import type { Metadata } from 'next';
import PecesExplorer from '@/components/PecesExplorer';
import { PECES_CATALOG, PRESERVED_SPECIES_COUNT } from '@/lib/pecesCatalog';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Peces de Agua Dulce — Catálogo y Explorador | Pezcode',
  description:
    'Explora especies de peces de agua dulce por familia, litraje orientativo, temperatura, tamaño adulto y comportamiento en Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/peces',
  },
  openGraph: {
    title: 'Peces de Agua Dulce — Catálogo y Explorador | Pezcode',
    description:
      'Explora especies de peces de agua dulce por familia, litraje orientativo, temperatura, tamaño adulto y comportamiento en Pezcode.',
    url: 'https://pezcode.me/peces',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
};

export default function PecesPage() {
  return <PecesExplorer species={PECES_CATALOG} preservedCount={PRESERVED_SPECIES_COUNT} />;
}
