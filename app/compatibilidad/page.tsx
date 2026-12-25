import type { Metadata } from 'next';
import Link from 'next/link';
import Explanation from '@/components/calculators/Explanation';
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
  varietyNames: varieties.map((variety) => variety.name),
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
            Elige tu pez y descubre con quién puede vivir, con quién no y por qué.
          </p>
        </div>
      </section>

      <CompatibilityExplorer species={SPECIES} />

      <div className="max-w-6xl mx-auto px-4 pb-14">
        <Explanation sources={SOURCES}>
          <h3>Qué significa cada resultado</h3>
          <ul>
            <li><strong>Pueden vivir juntos.</strong> Comparten el agua y las fichas no señalan peleas. Aun así, cada pez es distinto: obsérvalos los primeros días.</li>
            <li><strong>Solo con cuidado.</strong> Hay un riesgo concreto. Léelo y decide si puedes evitarlo con espacio, plantas o un grupo más grande.</li>
            <li><strong>No los juntes.</strong> Uno puede comerse o herir al otro, o necesitan aguas distintas. Más plantas o más litros no lo arreglan.</li>
          </ul>
          <h3>Qué comparamos</h3>
          <p>
            Usamos los datos de nuestras <Link href="/peces">fichas de Peces</Link>: temperatura, pH, dureza del agua, carácter y si uno
            cabe en la boca del otro. Un solo problema grave basta para desaconsejar la mezcla, aunque el resto coincida.
          </p>
          <p>
            El resultado sirve para la especie. Alguna variedad puede pedir un agua algo distinta o nadar más lento: mira también su ficha.
          </p>
          <h3>Por qué pelean peces compatibles</h3>
          <ul>
            <li><strong>Falta espacio.</strong> Comprueba el tuyo en <Link href="/calculadoras?tab=peces">Qué peces caben</Link>.</li>
            <li><strong>El grupo es pequeño.</strong> Tetras, corydoras o barbos se estresan si son pocos.</li>
            <li><strong>No hay donde esconderse.</strong> Las plantas, los troncos y las rocas cortan la vista y calman las persecuciones.</li>
            <li><strong>Hay más de dos especies.</strong> Aquí se comparan de dos en dos. Si vas a juntar tres, prueba cada pareja.</li>
          </ul>
          <p>
            Si un pez se esconde, deja de comer o tiene las aletas rotas, sepáralo y revisa el <Link href="/diagnostico">diagnóstico educativo</Link>.
            Este comparador orienta, pero no sustituye a un veterinario.
          </p>
        </Explanation>
      </div>
    </div>
  );
}
