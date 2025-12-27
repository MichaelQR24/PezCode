import { Metadata } from 'next';
import SobreNosotrosContent from './SobreNosotrosContent';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Sobre Nosotros - Pezcode',
    description: 'Conoce la misión de Pezcode: transformar la acuariofilia a través de la educación y la tecnología.',
    openGraph: {
        title: 'Sobre Nosotros - Pezcode',
        description: 'Conoce la misión de Pezcode: transformar la acuariofilia a través de la educación y la tecnología.',
        url: 'https://pezcode.me/sobre-nosotros',
        siteName: 'Pezcode',
        locale: 'es_ES',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sobre Nosotros - Pezcode',
        description: 'Conoce la misión de Pezcode: transformar la acuariofilia a través de la educación y la tecnología.',
    },
};

export default function SobreNosotrosPage() {
    return <SobreNosotrosContent />;
}
