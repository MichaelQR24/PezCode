import { Metadata } from 'next';
import { getAllFish, getFishCategories } from '@/lib/fishService';
import { getSpeciesImageSrc } from '@/lib/imageUtils';
import { groupBySpecies } from '@/lib/speciesGroups';
import AtlasGrid from '@/app/atlas/AtlasGrid';

export const metadata: Metadata = {
  title: 'Atlas de Peces e Invertebrados - Fichas y Cuidados | Pezcode',
  description: 'Catálogo de 35 especies de agua dulce y 31 variedades: parámetros de agua, biotopos y fichas técnicas para el cuidado responsable en Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/atlas',
  },
  openGraph: {
    title: 'Atlas de Peces e Invertebrados - Fichas y Cuidados | Pezcode',
    description: 'Catálogo de 35 especies de agua dulce y 31 variedades: parámetros de agua, biotopos y fichas técnicas para el cuidado responsable en Pezcode.',
    url: 'https://pezcode.me/atlas',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas de Peces e Invertebrados - Fichas y Cuidados | Pezcode',
    description: 'Catálogo de 35 especies de agua dulce y 31 variedades: parámetros de agua, biotopos y fichas técnicas para el cuidado responsable en Pezcode.',
  },
};

export default async function AtlasPage() {
  const groups = groupBySpecies((await getAllFish()).map((fish) => ({
    ...fish,
    image: getSpeciesImageSrc(fish.image, 'card') ?? undefined,
  })));
  const categories = await getFishCategories();

  return (
    <AtlasGrid groups={groups} categories={categories} />
  );
}
