import { Metadata } from 'next';
import GlosarioContent from '@/app/glosario/GlosarioContent';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Glosario de Acuariofilia - Términos Técnicos | Pezcode',
    description: 'Diccionario completo de términos técnicos de acuariofilia. Entiende conceptos como pH, GH, Ciclo del Nitrógeno y más.',
    openGraph: {
        title: 'Glosario Técnico de Acuariofilia - Pezcode',
        description: 'Diccionario especializado para amantes de los acuarios.',
        url: 'https://pezcode.me/glosario',
        siteName: 'Pezcode',
        locale: 'es_ES',
        type: 'website',
    },
};

export default function GlosarioPage() {
    return <GlosarioContent />;
}
