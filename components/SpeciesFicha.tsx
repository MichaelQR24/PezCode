import Link from 'next/link';
import { ArrowLeft, Check, X } from 'lucide-react';
import type { Fish } from '@/app/peces/fishData';
import AiImageNote from '@/components/AiImageNote';
import Breadcrumbs from '@/components/Breadcrumbs';
import MoreArticles from '@/components/MoreArticles';
import OwnerExperience from '@/components/OwnerExperience';
import SpeciesPicture from '@/components/SpeciesPicture';
import { VarietyNav } from '@/components/VarietyNav';
import { getSpeciesShareImageUrl } from '@/lib/imageUtils';
import { getShortTitle } from '@/lib/shortTitle';
import type { SpeciesGuide } from '@/lib/speciesGuides';

const CARD = 'bg-white border border-slate-200 rounded-2xl p-5 sm:p-8';
const HEADING = 'text-2xl md:text-3xl font-bold text-slate-900 leading-tight';

function buildStructuredData(fish: Fish, guide: SpeciesGuide, name: string) {
  const url = `https://pezcode.me/peces/${fish.id}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: `${name}: cuidados`,
        description: guide.lead,
        inLanguage: 'es',
        about: {
          '@type': 'Taxon',
          name: fish.scientific,
          alternateName: name,
          image: getSpeciesShareImageUrl(fish.image),
        },
        citation: guide.sources.map((source) => source.href),
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };
}

/** Ficha de una especie: los datos vienen del catálogo y el texto, de `lib/speciesGuides`. */
export default function SpeciesFicha({ fish, guide, allFish }: { fish: Fish; guide: SpeciesGuide; allFish: Fish[] }) {
  const name = getShortTitle(fish.title);
  const facts = [
    { label: 'Tamaño adulto', value: guide.adultSize },
    { label: 'Acuario', value: fish.aquarium },
    { label: 'Temperatura', value: fish.params.temp },
    { label: 'pH', value: fish.params.ph },
    { label: 'Dureza (GH)', value: fish.params.gh },
    { label: 'Compañía', value: guide.group },
    { label: 'Comida', value: guide.diet },
    { label: 'Origen', value: fish.origin },
    { label: 'Dificultad', value: fish.difficulty },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData(fish, guide, name)) }} />
      <div className="max-w-6xl mx-auto px-4 pt-20 pb-16">
        <Breadcrumbs />
        <Link href="/peces" className="mt-4 inline-flex items-center gap-2 min-h-11 font-bold text-blue-700 hover:underline">
          <ArrowLeft size={18} aria-hidden="true" /> Volver a Peces
        </Link>

        <header className="mt-2 grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          <div className="min-w-0">
            <SpeciesPicture speciesId={fish.id} speciesName={fish.title} preset="hero" aspectClass="aspect-video rounded-2xl" priority />
            <AiImageNote speciesId={fish.id} />
          </div>
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight break-words">{fish.title}</h1>
            <p className="mt-1 text-xl text-blue-700 italic">{fish.scientific}</p>
            <p className="mt-4 text-lg text-slate-700 leading-relaxed">{guide.lead}</p>
          </div>
        </header>

        <section className={`${CARD} mt-8`} aria-labelledby="datos">
          <h2 id="datos" className={HEADING}>Datos básicos</h2>
          <dl className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {facts.map((fact) => (
              <div key={fact.label} className="py-3 border-t border-slate-200">
                <dt className="text-sm text-slate-600">{fact.label}</dt>
                <dd className="font-bold text-slate-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${CARD} my-8`} aria-labelledby="para-ti">
          <h2 id="para-ti" className={HEADING}>¿Es un pez para ti?</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-6 md:gap-10">
            <div>
              <h3 className="font-bold text-emerald-800">Sí, si…</h3>
              <ul className="mt-2 space-y-2 text-slate-700">
                {guide.fits.map((item) => <li key={item} className="flex gap-2"><Check size={20} className="shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />{item}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-rose-800">Mejor otro, si…</h3>
              <ul className="mt-2 space-y-2 text-slate-700">
                {guide.avoid.map((item) => <li key={item} className="flex gap-2"><X size={20} className="shrink-0 mt-0.5 text-rose-700" aria-hidden="true" />{item}</li>)}
              </ul>
            </div>
          </div>
          <Link href={`/compatibilidad?pez=${fish.id}`} className="mt-6 inline-flex items-center min-h-12 px-5 rounded-full bg-blue-700 text-white font-bold hover:bg-blue-800">
            Ver con qué peces puede vivir
          </Link>
        </section>

        <VarietyNav species={fish} allFish={allFish} />
        <OwnerExperience speciesId={fish.id} />

        <article className={`${CARD} space-y-9`} aria-label={`Cuidados de ${name}`}>
          {guide.sections.map((section) => (
            <section key={section.title} className="max-w-3xl">
              <h2 className={HEADING}>{section.title}</h2>
              {section.text.map((paragraph) => <p key={paragraph} className="mt-3 text-base md:text-lg text-slate-700 leading-relaxed">{paragraph}</p>)}
            </section>
          ))}
        </article>

        <section className={`${CARD} mt-8`} aria-labelledby="preguntas">
          <h2 id="preguntas" className={HEADING}>Preguntas sobre {name}</h2>
          <dl className="mt-2 max-w-3xl divide-y divide-slate-200">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="py-4">
                <dt className="font-bold text-lg text-slate-900">{faq.question}</dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${CARD} my-8`} aria-labelledby="fuentes">
          <h2 id="fuentes" className="text-xl font-bold text-slate-900">Fuentes</h2>
          <ul className="mt-3 space-y-2">
            {guide.sources.map((source) => (
              <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline underline-offset-2 break-words">{source.label}</a></li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">
            Esta ficha no la ha revisado un veterinario. Si ves un error, <Link href="/contacto" className="underline">escríbenos</Link>.
          </p>
        </section>

        <MoreArticles speciesId={fish.id} />
      </div>
    </div>
  );
}
