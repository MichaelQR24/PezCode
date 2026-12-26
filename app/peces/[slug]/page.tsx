import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SpeciesFicha from '@/components/SpeciesFicha';
import { getAllFish, getFishById } from '@/lib/fishService';
import { getSpeciesShareImageUrl } from '@/lib/imageUtils';
import { getShortTitle } from '@/lib/shortTitle';
import { SPECIES_GUIDES } from '@/lib/speciesGuides';
import { FishDetailV2 } from './v2/components/FishDetailV2';
import { v2SpeciesMap } from './v2/data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllFish()).map((fish) => ({ slug: fish.id }));
}

/** Primera frase completa del resumen, para que cada página tenga su propia descripción. */
function getDescription(name: string, lead: string, temp: string): string {
  const firstSentence = lead.split(/(?<=\.)\s/)[0];
  const suffix = ` Acuario, agua a ${temp}, comida, compañeros y cría.`;
  return firstSentence.length + suffix.length <= 165 ? `${firstSentence}${suffix}` : `Cuidados de ${name}:${suffix.toLowerCase().replace('°c', '°C')}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const fish = await getFishById(slug);
  if (!fish) notFound();

  const v2 = v2SpeciesMap[slug];
  const name = getShortTitle(fish.title);
  const longTitle = `${name} (${fish.scientific}): Cuidados | Pezcode`;
  const title = v2?.seoTitle ?? (longTitle.length <= 65 ? longTitle : `${name}: Cuidados y Acuario | Pezcode`);
  const description = v2?.seoDescription ?? getDescription(name, SPECIES_GUIDES[slug].lead, fish.params.temp);

  return {
    title,
    description,
    alternates: { canonical: `https://pezcode.me/peces/${fish.id}` },
    openGraph: {
      title,
      description,
      images: [{ url: getSpeciesShareImageUrl(fish.image), width: 1200, height: 630, alt: name }],
    },
  };
}

export default async function FishDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [fish, allFish] = await Promise.all([getFishById(slug), getAllFish()]);
  if (!fish) notFound();

  const v2 = v2SpeciesMap[slug];
  if (v2) return <FishDetailV2 fish={fish} v2={v2} allFish={allFish} />;

  const guide = SPECIES_GUIDES[slug];
  if (!guide) throw new Error(`Falta el texto de "${slug}" en lib/speciesGuides`);
  return <SpeciesFicha fish={fish} guide={guide} allFish={allFish} />;
}
