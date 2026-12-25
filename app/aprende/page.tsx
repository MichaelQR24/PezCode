import type { Metadata } from 'next';
import GuidesExplorer from '@/components/GuidesExplorer';
import { GUIDE_SUMMARIES } from '@/lib/guides';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Guías de Acuariofilia: Montaje, Cuidados y Salud | Pezcode',
  description: '20 guías para montar y mantener tu acuario: ciclado, filtración, química del agua, enfermedades, plantas y cuidados de cada grupo de peces.',
  alternates: {
    canonical: 'https://pezcode.me/aprende',
  },
  openGraph: {
    title: 'Guías de Acuariofilia: Montaje, Cuidados y Salud | Pezcode',
    description: '20 guías para montar y mantener tu acuario: ciclado, filtración, química del agua, enfermedades, plantas y cuidados de cada grupo de peces.',
    url: 'https://pezcode.me/aprende',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guías de Acuariofilia: Montaje, Cuidados y Salud | Pezcode',
    description: '20 guías para montar y mantener tu acuario: ciclado, filtración, química del agua, enfermedades, plantas y cuidados de cada grupo de peces.',
  },
};

export default function AprendePage() {
  return <GuidesExplorer guides={GUIDE_SUMMARIES} />;
}
