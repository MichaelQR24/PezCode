// app/atlas/layout.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Atlas de Peces Tropicales | Pezcode',
    description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
    openGraph: {
        title: 'Atlas de Peces Tropicales | Pezcode',
        description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
        url: 'https://pezcode.me/atlas',
        siteName: 'Pezcode',
        locale: 'es_ES',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Atlas de Peces Tropicales | Pezcode',
        description: 'Fichas técnicas detalladas para el acuarista moderno. Parámetros, compatibilidad y cuidados.',
    },
};

export default function AtlasLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
