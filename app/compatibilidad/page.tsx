import type { Metadata } from 'next';
import Link from 'next/link';
import CompatibilityExplorer from '@/components/compatibility/CompatibilityExplorer';
import { PECES_CATALOG } from '@/lib/pecesCatalog';

const TITLE = 'Compatibilidad de Peces de Acuario: Quién Vive con Quién | Pezcode';
const DESCRIPTION =
  'Elige tu pez y mira qué especies pueden vivir con él, cuáles no y por qué: temperatura, pH, dureza, carácter y riesgo de que uno se coma al otro.';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://pezcode.me/compatibilidad',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://pezcode.me/compatibilidad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/pezcode_banner.png', width: 1200, height: 630, alt: 'Compatibilidad de peces de Pezcode' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/pezcode_banner.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Compatibilidad de peces de Pezcode',
  operatingSystem: 'All',
  applicationCategory: 'EducationalApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description: DESCRIPTION,
  url: 'https://pezcode.me/compatibilidad',
};

const SPECIES = PECES_CATALOG.map(({ slug, commonName, tempMinC, tempMaxC, phLabel, ghLabel, minLiters, behaviors, adultSizeMaxCm, varieties }) => ({
  slug, commonName, tempMinC, tempMaxC, phLabel, ghLabel, minLiters, behaviors, adultSizeMaxCm,
  varieties, chosenSlug: slug, speciesName: commonName, href: `/peces/${slug}`,
}));

const SOURCES = [
  { label: 'RSPCA: tener varios peces juntos', url: 'https://rspca.org.uk/adviceandwelfare/pets/fish/company' },
  { label: 'OATA: cuidados y compañeros del Betta', url: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-siamese-fighting-fish-bettas/' },
  { label: 'Tropical Fish Hobbyist: Ramirezi', url: 'https://www.tfhmagazine.com/articles/freshwater/mikrogeophagus-ramirezi' },
  { label: 'Merck Veterinary Manual: antes de elegir tus peces', url: 'https://merckvetmanual.com/all-other-pets/fish/special-considerations-for-fish' },
];

export default function CompatibilidadPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-[#020617] text-white text-center pt-10 sm:pt-12 pb-12 sm:pb-14 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">Compatibilidad de peces</h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto">
            Elige dos peces y te decimos si pueden vivir en el mismo acuario.
          </p>
        </div>
      </section>

      <CompatibilityExplorer species={SPECIES} />

      <div className="max-w-6xl mx-auto px-4 pb-14">
        <details className="max-w-3xl bg-white border border-[#dce4ef] rounded-2xl px-5 text-slate-700">
          <summary className="min-h-12 flex items-center font-bold text-slate-900 cursor-pointer">¿De dónde salen estos datos?</summary>
          <div className="pb-5 leading-relaxed">
            <p>
              De nuestras <Link href="/peces" className="font-bold text-[#245fc5] underline underline-offset-2">fichas de Peces</Link> y de
              estas páginas. El resultado orienta y no sustituye a un veterinario. Cada variedad usa los datos de su especie; alguna puede pedir algo distinto: mira su ficha.
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm">
              {SOURCES.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-[#245fc5] underline underline-offset-2">{source.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </div>
  );
}
