import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PezDetailView from '@/components/PezDetailView';
import { PECES_CATALOG, getPezBySlug } from '@/lib/pecesCatalog';

export function generateStaticParams() {
  return PECES_CATALOG.map((fish) => ({
    slug: fish.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fish = getPezBySlug(slug);

  if (!fish) {
    return {
      title: 'Especie no encontrada | Pezcode',
      robots: { index: false, follow: false },
    };
  }

  return {
    metadataBase: new URL('https://pezcode.me'),
    title: fish.editorialV2.seoTitle,
    description: fish.editorialV2.seoDescription,
    // La ficha histórica de /atlas es la versión principal mientras ambas coexistan.
    alternates: {
      canonical: `https://pezcode.me/atlas/${fish.slug}`,
    },
    openGraph: {
      title: fish.editorialV2.seoTitle,
      description: fish.editorialV2.seoDescription,
      url: `https://pezcode.me/peces/${fish.slug}`,
      siteName: 'Pezcode',
      locale: 'es_ES',
      type: 'article',
    },
  };
}

export default async function PezDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fish = getPezBySlug(slug);

  if (!fish) {
    notFound();
  }

  return <PezDetailView fish={fish} />;
}
