import { Metadata } from 'next';
import LearnSystem from '@/components/LearnSystem';
import WaterBackground from '@/components/WaterBackground';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Aprende Acuariofilia - Pezcode',
  description: 'Biblioteca de recursos educativos sobre cuidado de peces, enfermedades y mantenimiento.',
  openGraph: {
    title: 'Aprende Acuariofilia - Pezcode',
    description: 'Biblioteca de recursos educativos sobre cuidado de peces, enfermedades y mantenimiento.',
    url: 'https://www.pezcode.me/aprende',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aprende Acuariofilia - Pezcode',
    description: 'Biblioteca de recursos educativos sobre cuidado de peces, enfermedades y mantenimiento.',
  },
};

export default function AprendePage() {
  return (
    <div className="relative min-h-screen py-12 px-4 selection:bg-blue-200 overflow-x-hidden">
      <WaterBackground />
      <div className="container mx-auto relative z-10">
        <LearnSystem />
      </div>
    </div>
  );
}
