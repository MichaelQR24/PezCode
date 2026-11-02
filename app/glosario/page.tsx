import { Metadata } from 'next';
import GlosarioContent from '@/app/glosario/GlosarioContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Book } from 'lucide-react';
import WaterBackground from '@/components/WaterBackground';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Glosario de Acuariofilia - Términos Técnicos | Pezcode',
    description: 'Diccionario completo de términos técnicos de acuariofilia. Entiende conceptos como pH, GH, Ciclo del Nitrógeno, bacterias nitrificantes y más de 30 términos esenciales.',
  alternates: {
    canonical: 'https://pezcode.me/glosario',
  },
    openGraph: {
        title: 'Glosario Técnico de Acuariofilia - Pezcode',
        description: 'Diccionario especializado para amantes de los acuarios con definiciones científicas y técnicas.',
        url: 'https://pezcode.me/glosario',
        siteName: 'Pezcode',
        locale: 'es_ES',
        type: 'website',
    },
};

// Schema FAQPage para validación de AdSense
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
        {
            "@type": "Question",
            "name": "¿Qué es el ciclado del acuario?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "El ciclado es el proceso de establecimiento de la colonia bacteriana en un acuario nuevo antes de introducir los peces. Durante 4-6 semanas, las bacterias nitrificantes colonizan el filtro y transforman el amoniaco tóxico en nitritos y finalmente en nitratos menos peligrosos."
            }
        },
        {
            "@type": "Question",
            "name": "¿Qué significa pH en acuariofilia?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "El pH mide la acidez o alcalinidad del agua en una escala de 0 a 14. Un pH de 7.0 es neutro, valores menores son ácidos (ideales para tetras y discos) y valores mayores son alcalinos (preferidos por cíclidos africanos)."
            }
        },
        {
            "@type": "Question",
            "name": "¿Qué es la dureza general (GH) del agua?",
            "acceptedAnswer": {
                "@type": "Answer",
                "text": "La dureza general (GH) mide la concentración total de iones de calcio y magnesio en el agua. Determina si el agua es 'blanda' (ideal para tetras y discos) o 'dura' (necesaria para guppys y mollys)."
            }
        }
    ]
};

export default function GlosarioPage() {
    return (
        <div className="relative min-h-screen py-16 px-4 selection:bg-blue-100 overflow-x-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <WaterBackground />

            <div className="max-w-5xl mx-auto relative z-10">
                <Breadcrumbs />

                {/* Hero Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-5 bg-blue-100 rounded-[2rem] mb-6 shadow-inner">
                        <Book size={48} className="text-blue-600" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
                        Glosario <br className="hidden md:block" />
                        <span className="text-blue-600">Técnico</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12">
                        Domina el lenguaje de la acuariofilia. Entiende los conceptos químicos y biológicos detrás de un acuario saludable.
                    </p>
                </div>

                {/* NUEVO: Texto Introductorio Extenso para AdSense */}
                <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-slate-100 mb-16">
                    <h2 className="text-3xl font-black text-slate-900 mb-8">¿Por qué necesitas un glosario de acuariofilia?</h2>

                    <div className="prose prose-lg prose-slate max-w-none">
                        <p className="text-slate-600 leading-relaxed mb-6">
                            La acuariofilia moderna es una disciplina técnica que va mucho más allá de "echar agua y peces en una pecera". Para mantener un ecosistema acuático saludable y próspero, es esencial comprender conceptos especializados de <strong>química del agua</strong>, <strong>biología microbiana</strong>, <strong>nutrición animal</strong> y <strong>sistemas de filtración</strong>. Este glosario ha sido creado específicamente para que tanto principiantes como acuaristas avanzados puedan consultar de forma rápida y precisa los términos más importantes del hobby.
                        </p>

                        <p className="text-slate-600 leading +-relaxed mb-6">
                            Cada definición está basada en <strong>fuentes científicas verificadas</strong> como FishBase.org, el Baensch Aquarium Atlas, los trabajos de la Dra. Diana Walstad sobre ecología de acuarios plantados, y la literatura técnica de investigadores como el Dr. Herbert R. Axelrod y Hans A. Baensch. No son opiniones personales, sino explicaciones técnicas respaldadas por décadas de investigación en ictiólogía (ciencia de los peces) y acuariofilia científica.
                        </p>

                        <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">Categorías principales del glosario</h3>

                        <p className="text-slate-600 leading-relaxed mb-4">
                            Nuestro diccionario técnico cubre <strong>más de 30 términos fundamentales</strong> organizados en las siguientes categorías:
                        </p>

                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            <li className="flex items-start gap-3 bg-blue-50 p-4 rounded-2xl">
                                <span className="text-blue-600 font-black text-xl">•</span>
                                <div>
                                    <strong className="text-blue-900">Química del Agua:</strong>
                                    <span className="text-slate-600"> pH, GH, KH, amoniaco, nitritos, nitratos, conductividad, taninos.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 bg-green-50 p-4 rounded-2xl">
                                <span className="text-green-600 font-black text-xl">•</span>
                                <div>
                                    <strong className="text-green-900">Biología Acuática:</strong>
                                    <span className="text-slate-600"> Ciclado, bacterias nitrificantes, fotosíntesis, laberinto, vejiga natatoria.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 bg-purple-50 p-4 rounded-2xl">
                                <span className="text-purple-600 font-black text-xl">•</span>
                                <div>
                                    <strong className="text-purple-900">Equipamiento Técnico:</strong>
                                    <span className="text-slate-600"> Filtración biológica/mecánica, termostato, ósmosis inversa, hardscape.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 bg-orange-50 p-4 rounded-2xl">
                                <span className="text-orange-600 font-black text-xl">•</span>
                                <div>
                                    <strong className="text-orange-900">Salud y Mantenimiento:</strong>
                                    <span className="text-slate-600"> Cuarentena, deterioro de aletas, ich (punto blanco), estrés, sifoneado.</span>
                                </div>
                            </li>
                        </ul>

                        <h3 className="text-2xl font-bold text-slate-900 mt-10 mb-4">¿Cómo usar este glosario?</h3>

                        <p className="text-slate-600 leading-relaxed mb-6">
                            Utiliza el <strong>buscador inteligente</strong> para encontrar rápidamente cualquier término que encuentres en nuestros artículos, en foros de acuariofilia o en instrucciones de productos. Por ejemplo, si lees que "debes esperar a que se complete el ciclado antes de agregar peces", busca <em>"ciclado"</em> y descubrirás exactamente qué significa ese proceso crítico de 4-6 semanas y por qué omitirlo causa la muerte de tus peces.
                        </p>

                        <p className="text-slate-600 leading-relaxed mb-6">
                            Este diccionario técnico <strong>se actualiza constantemente</strong> para reflejar los últimos estándares de la industria, nuevas técnicas de acuariofilia científica y hallazgos en biología acuática. Si crees que falta algún término importante o que alguna definición podría mejorarse, no dudes en <a href="/contacto" className="text-blue-600 font-bold hover:underline">contactarnos</a>. La comunidad de Pezcode crece gracias a acuaristas como tú que buscan precisión técnica y responsabilidad con la vida acuática.
                        </p>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-2xl mt-8">
                            <h4 className="font-bold text-blue-900 mb-2">💡 Consejo del Experto</h4>
                            <p className="text-blue-800 text-sm leading-relaxed">
                                Si acabas de empezar en la acuariofilia, los <strong>5 términos más importantes</strong> que  debes dominar son: <strong>Ciclado</strong>, <strong>Amoniaco</strong>, <strong>pH</strong>, <strong>Dureza (GH)</strong> y <strong>Bacterias Nitrificantes</strong>. Comprender estos conceptos puede marcar la diferencia entre un acuario próspero y un desastre.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Componente interactivo client-side */}
                <GlosarioContent />
            </div>
        </div>
    );
}
