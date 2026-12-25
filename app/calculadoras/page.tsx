import type { Metadata } from 'next';
import CalculatorsExplorer from '@/components/calculators/CalculatorsExplorer';
import { PECES_CATALOG } from '@/lib/pecesCatalog';

const TITLE = 'Calculadora de Litros de Acuario, Calentador y CO2 | Pezcode';
const DESCRIPTION =
  'Calcula los litros reales de tu pecera, la grava, el peso, el calentador, el filtro, el cambio de agua y el CO2. Mira también qué peces caben en tu acuario.';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://pezcode.me/calculadoras',
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://pezcode.me/calculadoras',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/pezcode_banner.png', width: 1200, height: 630, alt: 'Calculadoras de acuario de Pezcode' }],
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
  name: 'Calculadoras de acuario de Pezcode',
  operatingSystem: 'All',
  applicationCategory: 'EducationalApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  description: DESCRIPTION,
  featureList: 'Litros, grava y peso; calentador y filtro; cambio de agua; peces según el litraje; CO2 a partir del pH y el KH.',
  url: 'https://pezcode.me/calculadoras',
};

const SPECIES = PECES_CATALOG.map(({ slug, commonName, minLiters, volumeLabel, tempLabel, behaviors, adultSizeMaxCm, adultSizeLabel }) => ({
  slug, commonName, minLiters, volumeLabel, tempLabel, behaviors, adultSizeMaxCm, adultSizeLabel,
}));

export default function CalculadorasPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-[#020617] text-white text-center pt-10 sm:pt-12 pb-12 sm:pb-14 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">Calculadoras de acuario</h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto">
            Arma tu acuario en 3D y descubre sus litros, los equipos, los cambios de agua y los peces que caben.
          </p>
        </div>
      </section>
      <CalculatorsExplorer species={SPECIES} />
    </div>
  );
}
