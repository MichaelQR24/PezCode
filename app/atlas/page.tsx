import { Metadata } from 'next';
import { getAllFish, getFishCategories } from '@/lib/fishService';
import AtlasGrid from '@/app/atlas/AtlasGrid';

export const metadata: Metadata = {
  title: 'Atlas de Peces e Invertebrados - Enciclopedia Técnica de Especies | Pezcode',
  description: 'Explora el catálogo taxonómico de 66 especies de peces e invertebrados acuáticos de agua dulce para el acuarista moderno.',
  alternates: {
    canonical: 'https://pezcode.me/atlas',
  },
  openGraph: {
    title: 'Atlas de Peces e Invertebrados - Enciclopedia Técnica | Pezcode',
    description: 'Explora el catálogo taxonómico de 66 especies de peces e invertebrados acuáticos de agua dulce para el acuarista moderno.',
    url: 'https://pezcode.me/atlas',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas de Peces e Invertebrados - Enciclopedia Técnica | Pezcode',
    description: 'Explora el catálogo taxonómico de 66 especies de peces e invertebrados acuáticos de agua dulce para el acuarista moderno.',
  },
};

export default async function AtlasPage() {
  const initialFish = await getAllFish();
  const categories = await getFishCategories();

  return (
    <AtlasGrid initialFish={initialFish} categories={categories} />
  );
}
