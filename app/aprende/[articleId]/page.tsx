import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronDown, Clock } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import GuideCard from '@/components/GuideCard';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getAllFish } from '@/lib/fishService';
import { getGuideImage, getReadingMinutes, getRelatedGuides, prepareGuideContent, type GuideSection } from '@/lib/guides';
import { getShortTitle } from '@/lib/shortTitle';
import { articlesDatabase } from '../articlesData';
import { GUIDE_CONFIG } from '../guideConfig';

const SITE_URL = 'https://pezcode.me';
const AUTHOR = { name: 'Michael Q.', url: `${SITE_URL}/sobre-nosotros` };

interface ArticlePageProps {
  params: Promise<{ articleId: string }>;
}

function getArticle(articleId: string) {
  return articlesDatabase.find((article) => article.id === articleId);
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
}

export function generateStaticParams() {
  return articlesDatabase.map((article) => ({ articleId: article.id }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = getArticle((await params).articleId);
  if (!article) return { title: 'Guía no encontrada' };

  return {
    title: `${article.title} | Pezcode`,
    description: article.excerpt,
    alternates: { canonical: `${SITE_URL}/aprende/${article.id}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishDateISO,
      modifiedTime: article.lastModifiedISO,
      authors: [AUTHOR.name],
      images: [`${SITE_URL}${getGuideImage(article.id, 'hero').src}`],
    },
  };
}

function SectionList({ sections }: { sections: readonly GuideSection[] }) {
  return (
    <ol className="space-y-1">
      {sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className="block py-1.5 text-sm leading-snug text-slate-700 hover:text-blue-700 hover:underline">
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).articleId);
  if (!article) notFound();

  const { topic, level, tool, sources, fishIds } = GUIDE_CONFIG[article.id];
  const image = getGuideImage(article.id, 'hero');
  const { html, sections } = prepareGuideContent(article.content);
  const allFish = await getAllFish();
  const relatedFish = fishIds.flatMap((id) => allFish.find((fish) => fish.id === id) ?? []);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${image.src}`,
    author: { '@type': 'Person', ...AUTHOR },
    publisher: {
      '@type': 'Organization',
      name: 'Pezcode',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/iconopezcode.svg` },
    },
    datePublished: article.publishDateISO,
    dateModified: article.lastModifiedISO,
    citation: sources.map((source) => source.url),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/aprende/${article.id}` },
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38] px-4 py-8 sm:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-6xl mx-auto">
        <Breadcrumbs />
        <Link href="/aprende" className="inline-flex items-center gap-2 min-h-11 mb-4 text-blue-700 font-bold hover:text-blue-900">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Volver a Guías
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17rem] gap-x-10 gap-y-8">
          <article className="min-w-0">
            <header>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 mb-3">
                <span className="font-bold text-blue-800">{topic}</span>
                <span>Nivel {level.toLowerCase()}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {getReadingMinutes(article.content)} min de lectura
                </span>
              </p>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">{article.title}</h1>
              <p className="mt-4 text-lg text-slate-700 leading-relaxed">{article.excerpt}</p>
              <p className="mt-3 text-sm text-slate-600">
                Por <Link href="/sobre-nosotros" className="font-bold text-slate-800 underline underline-offset-2">{AUTHOR.name}</Link>
                {' · '}Actualizada el <time dateTime={article.lastModifiedISO}>{formatDate(article.lastModifiedISO)}</time>
              </p>
            </header>

            <figure className="my-6">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
                <Image src={image.src} alt="" fill priority sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-slate-600">
                {image.isSpecies ? 'Imagen ilustrativa creada con IA. No es una fotografía del animal.' : 'Imagen ilustrativa.'}
              </figcaption>
            </figure>

            <details data-testid="guide-toc-mobile" className="group lg:hidden mb-8 bg-white border border-[#dce4ef] rounded-2xl px-4 py-1">
              <summary className="min-h-11 flex items-center justify-between gap-2 font-bold cursor-pointer">
                En esta guía ({sections.length} secciones)
                <ChevronDown className="w-5 h-5 shrink-0 text-slate-600 group-open:rotate-180 transition-transform" aria-hidden="true" />
              </summary>
              <nav aria-label="Índice de la guía" className="pb-3"><SectionList sections={sections} /></nav>
            </details>

            <div className="guide-content" dangerouslySetInnerHTML={{ __html: html }} />

            {topic === 'Salud' && (
              <p className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-4 text-amber-950">
                Esta guía es educativa y no sustituye a un veterinario. Sigue siempre el prospecto del medicamento.
              </p>
            )}

            <section aria-labelledby="fuentes" data-testid="guide-sources" className="mt-10 pt-6 border-t border-slate-200">
              <h2 id="fuentes" className="text-lg font-black mb-3">Fuentes consultadas</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                {sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2 break-words">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto bg-white border border-[#dce4ef] rounded-2xl p-5">
              <h2 className="font-black mb-2">En esta guía</h2>
              <nav aria-label="Índice de la guía"><SectionList sections={sections} /></nav>
              <Link href={tool.href} className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#edf4ff] text-[#245fc5] text-sm font-bold px-3.5 py-3">
                {tool.label}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        <Link href={tool.href} className="lg:hidden mt-8 flex items-center justify-between gap-2 rounded-xl bg-[#edf4ff] text-[#245fc5] font-bold px-4 py-3.5">
          {tool.label}
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>

        <section aria-labelledby="peces-de-la-guia" data-testid="guide-fish" className="mt-12">
          <h2 id="peces-de-la-guia" className="text-2xl font-black tracking-tight mb-4">Fichas relacionadas</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {relatedFish.map((fish) => (
              <Link key={fish.id} href={`/peces/${fish.id}`} className="bg-white border border-[#dce4ef] hover:border-[#9bbce9] rounded-2xl overflow-hidden">
                <SpeciesPicture speciesId={fish.id} speciesName={getShortTitle(fish.title)} preset="card" aspectClass="aspect-[16/10]" />
                <span className="block p-3 font-bold">{getShortTitle(fish.title)}</span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="seguir-leyendo" data-testid="guide-related" className="mt-12">
          <h2 id="seguir-leyendo" className="text-2xl font-black tracking-tight mb-4">Sigue leyendo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {getRelatedGuides(article.id).map((guide) => <GuideCard key={guide.id} guide={guide} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
