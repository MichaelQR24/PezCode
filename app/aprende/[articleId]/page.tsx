import { articlesDatabase, type ArticleId } from '../articlesData';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Star, Fish as FishIcon, ChevronRight, Wrench } from 'lucide-react';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleAuthor from '@/components/ArticleAuthor';
import { getAllFish, getFishByCategory } from '@/lib/fishService';
import type { Fish } from '@/app/peces/fishData';

// Mapa semántico: Artículos → Categorías, Especies destacadas y Herramientas recomendadas
interface RelatedConfig {
  category?: string;
  specificFishIds?: string[];
  toolHref?: string;
  toolLabel?: string;
  toolBadge?: string;
}

const ARTICLE_RELATED_CONFIG: Partial<Record<ArticleId, RelatedConfig>> = {
  'ciclado': {
    specificFishIds: ['cebrita', 'guppy', 'neocaridina-azul'],
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Litraje y Volumen Neto',
    toolBadge: 'Herramienta de Ciclado'
  },
  'guppys': {
    category: 'Vivíparos',
    specificFishIds: ['guppy', 'guppy-endler'],
    toolHref: '/compatibilidad',
    toolLabel: 'Simulador de Compatibilidad para Guppys',
    toolBadge: 'Herramienta Social'
  },
  'ich': {
    specificFishIds: ['ancistrus', 'corydoras-panda', 'betta'],
    toolHref: '/diagnostico',
    toolLabel: 'Diagnóstico Clínico de Síntomas Acuáticos',
    toolBadge: 'Salud Acuática'
  },
  'plantado': {
    specificFishIds: ['otocinclus', 'cherry', 'neon-tetra'],
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Sustrato Nutritivo e Inerte',
    toolBadge: 'Aquascaping'
  },
  'filtracion': {
    category: 'Loricáridos',
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Caudal y Capacidad de Filtración',
    toolBadge: 'Ingeniería Hidráulica'
  },
  'nutricion': {
    specificFishIds: ['betta', 'disco', 'ancistrus'],
    toolHref: '/peces',
    toolLabel: 'Consultar Dietas Especializadas en Peces',
    toolBadge: 'Catálogo de Peces'
  },
  'quimica': {
    specificFishIds: ['cardenal', 'ramirezi', 'molly'],
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Parámetros y Dureza (GH/KH)',
    toolBadge: 'Química del Agua'
  },
  'enfermedades': {
    specificFishIds: ['betta', 'disco', 'escalar'],
    toolHref: '/diagnostico',
    toolLabel: 'Sistema de Diagnóstico Clínico Asistido',
    toolBadge: 'Salud y Prevención'
  },
  'nano-acuarios': {
    specificFishIds: ['rasbora-mosquito', 'cherry', 'killi-payaso'],
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Capacidad para Nano Acuarios',
    toolBadge: 'Bajo Volumen'
  },
  'control-algas': {
    specificFishIds: ['otocinclus', 'caracol-cebra', 'cherry'],
    toolHref: '/compatibilidad',
    toolLabel: 'Compatibilidad de Especies Limpiadoras',
    toolBadge: 'Equilibrio Biológico'
  },
  'aclimatacion-goteo': {
    specificFishIds: ['cherry', 'ramirezi', 'disco'],
    toolHref: '/peces',
    toolLabel: 'Fichas de Especies Sensibles a la Dureza',
    toolBadge: 'Catálogo de Peces'
  },
  'gambas-neocaridinas': {
    category: 'Invertebrados',
    specificFishIds: ['cherry', 'neocaridina-azul', 'caridina-japonica'],
    toolHref: '/compatibilidad',
    toolLabel: 'Compatibilidad de Invertebrados y Peces',
    toolBadge: 'Simulador de Convivencia'
  },
  'reproduccion-ciclidos': {
    category: 'Cíclidos',
    specificFishIds: ['ramirezi', 'apistogramma-cacatuoides', 'escalar'],
    toolHref: '/compatibilidad',
    toolLabel: 'Territorialidad y Espacio de Freza',
    toolBadge: 'Comportamiento Cíclido'
  },
  'iluminacion-led': {
    specificFishIds: ['otocinclus', 'cherry'],
    toolHref: '/calculadoras',
    toolLabel: 'Herramientas de Sustrato e Iluminación',
    toolBadge: 'Acuarios Plantados'
  },
  'acuario-latino': {
    category: 'Cíclidos',
    specificFishIds: ['corydoras-panda', 'apistogramma-cacatuoides', 'borrachito'],
    toolHref: '/peces',
    toolLabel: 'Explorar Especies de la Cuenca Amazónica',
    toolBadge: 'Biotopo Sudamericano'
  },
  'guia-tetras': {
    category: 'Tetras',
    toolHref: '/compatibilidad',
    toolLabel: 'Simulador de Cardumen para Carácidos',
    toolBadge: 'Compatibilidad'
  },
  'guia-viviparios': {
    category: 'Vivíparos',
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Población y Litraje Neto',
    toolBadge: 'Control Poblacional'
  },
  'guia-ciclidos-sudamericanos': {
    category: 'Cíclidos',
    toolHref: '/compatibilidad',
    toolLabel: 'Simulador de Jerarquías y Territorio',
    toolBadge: 'Cíclidos Tropicales'
  },
  'guia-corydoras': {
    category: 'Siluriformes',
    toolHref: '/calculadoras',
    toolLabel: 'Calculadora de Sustrato Fino de Fondo',
    toolBadge: 'Protección de Barbillones'
  },
  'guia-loricariidos': {
    category: 'Loricáridos',
    toolHref: '/compatibilidad',
    toolLabel: 'Compatibilidad de Especies de Fondo',
    toolBadge: 'Loricáridos y Plecos'
  },
};

export async function generateStaticParams() {
    return articlesDatabase.map((article) => ({
        articleId: article.id,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ articleId: string }> }) {
    const { articleId } = await params;
    const article = articlesDatabase.find((a) => a.id === articleId);

    if (!article) return { title: 'Artículo no encontrado' };

    return {
        title: `${article.title} | Pezcode`,
        description: article.excerpt,
        alternates: {
            canonical: `https://pezcode.me/aprende/${article.id}`,
        },
        openGraph: {
            title: article.title,
            description: article.excerpt,
            type: 'article',
            publishedTime: article.publishDateISO,
            modifiedTime: article.lastModifiedISO || article.publishDateISO,
            authors: [article.author?.name || 'Michael Q.'],
        }
    };
}

export default async function ArticlePage({ params }: { params: Promise<{ articleId: string }> }) {
    const { articleId } = await params;
    const article = articlesDatabase.find((a) => a.id === articleId);

    if (!article) {
        notFound();
    }

    // Cargar peces relacionados contextualmente
    const relConfig = ARTICLE_RELATED_CONFIG[articleId as ArticleId];
    let relatedFish: Fish[] = [];
    if (relConfig?.category) {
        relatedFish = await getFishByCategory(relConfig.category);
    } else if (relConfig?.specificFishIds && relConfig.specificFishIds.length > 0) {
        const all = await getAllFish();
        relatedFish = all.filter(f => relConfig.specificFishIds?.includes(f.id));
    }

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: 'https://pezcode.me/pezcode_banner.png',
        author: {
            '@type': 'Person',
            name: article.author?.name || 'Michael Q.',
            url: article.author?.url || 'https://pezcode.me/sobre-nosotros'
        },
        publisher: {
            '@type': 'Organization',
            name: 'Pezcode',
            logo: {
                '@type': 'ImageObject',
                url: 'https://pezcode.me/images/iconopezcode.svg'
            }
        },
        ...(article.publishDateISO ? { datePublished: article.publishDateISO } : {}),
        ...(article.lastModifiedISO ? { dateModified: article.lastModifiedISO } : {}),
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://pezcode.me/aprende/${article.id}`
        }
    };

    return (
        <div className="relative min-h-screen py-12 px-4 selection:bg-pink-100 overflow-x-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <WaterBackground />

            <div className="max-w-6xl mx-auto relative z-10">
                <Breadcrumbs />

                <Link
                    href="/aprende"
                    className="inline-flex items-center text-slate-500 hover:text-pink-600 font-medium mb-8 transition-colors group"
                >
                    <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                    Volver a la Biblioteca
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* COLUMNA PRINCIPAL */}
                    <div className="lg:col-span-2 space-y-8">

                        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-slate-100">
                            <div className="flex items-center gap-4 mb-6">
                                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${article.tagColor}`}>
                                    {article.tag}
                                </span>
                                <span className="text-slate-400 text-sm flex items-center gap-1 font-medium">
                                    <Clock size={14} />
                                    {article.readTime} de lectura
                                </span>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-8">
                                {article.title}
                            </h1>

                            {/* Byline de Autor y Revisión E-E-A-T */}
                            <ArticleAuthor
                                publishDate={article.publishDate}
                                lastUpdate={article.lastModified}
                                authorName={article.author?.name}
                                reviewerName={article.reviewer?.name}
                                reviewerRole={article.reviewer?.role}
                                editorialStatus={article.editorialStatus}
                            />

                            <div
                                className="prose prose-slate prose-pink max-w-none text-slate-600 leading-relaxed mb-12"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />

                            {/* AVISO LEGAL */}
                            <p className="text-[10px] text-slate-400 mt-8 italic text-center">
                                Aviso: La información proporcionada es para fines educativos. Siempre consulta con un especialista calificado para casos de salud específicos de tus ejemplares.
                            </p>

                            <div className="bg-slate-900 rounded-3xl p-8 text-center mt-12 shadow-2xl">
                                <h3 className="text-xl font-bold text-white mb-2">¿Te ha sido útil esta guía?</h3>
                                <p className="text-slate-400 mb-6 text-sm">Explora nuestras herramientas inteligentes para aplicar lo aprendido.</p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Link href="/calculadoras" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-blue-900/40">
                                        Calculadoras
                                    </Link>
                                    <Link href="/compatibilidad" className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-2xl transition-all backdrop-blur-md">
                                        Compatibilidad
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR */}
                    <div className="space-y-6">
                        <div className="sticky top-24 space-y-6">

                            {/* Herramienta Contextual Recomendada */}
                            {relConfig?.toolHref && (
                                <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 rounded-[2.5rem] border border-blue-800/40 shadow-xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 text-blue-400/10 group-hover:text-blue-400/20 transition-colors">
                                        <Wrench size={72} />
                                    </div>
                                    <div className="relative z-10">
                                        <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-800/50 inline-block mb-3">
                                            {relConfig.toolBadge || 'Herramienta Recomendada'}
                                        </span>
                                        <h4 className="font-black text-base text-white mb-2 leading-snug">
                                            {relConfig.toolLabel}
                                        </h4>
                                        <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                                            Aplica los conceptos técnicos de este artículo directamente en nuestros simuladores interactivos.
                                        </p>
                                        <Link
                                            href={relConfig.toolHref}
                                            className="inline-flex items-center text-xs font-bold bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-4 py-2.5 rounded-xl transition-all shadow-md shadow-cyan-950/40 gap-1.5"
                                        >
                                            Abrir herramienta <ChevronRight size={14} />
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {/* Bloque: Fichas de Peces Relacionadas */}
                            {relatedFish.length > 0 && (
                                <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white shadow-xl">
                                    <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2 text-base">
                                        <FishIcon size={18} className="text-blue-500" />
                                        Fichas de Peces Relacionadas
                                    </h4>
                                    <div className="space-y-2">
                                        {relatedFish.slice(0, 6).map(fish => (
                                            <Link
                                                key={fish.id}
                                                href={`/peces/${fish.id}`}
                                                className="group flex items-center justify-between p-3 rounded-2xl hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
                                            >
                                                <div>
                                                    <h5 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors text-sm leading-tight">
                                                        {fish.title}
                                                    </h5>
                                                    <p className="text-[10px] text-slate-400 italic">{fish.scientific}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                                                        fish.difficulty === 'Fácil' ? 'bg-emerald-100 text-emerald-700' :
                                                        fish.difficulty === 'Intermedio' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-rose-100 text-rose-700'
                                                    }`}>
                                                        {fish.difficulty}
                                                    </span>
                                                    <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-400 transition-colors" />
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                    <Link href="/peces" className="mt-4 flex items-center justify-center w-full py-3 rounded-2xl bg-blue-50 text-blue-600 font-bold hover:bg-blue-100 transition-all text-sm border border-blue-100">
                                        Ver todos los peces →
                                    </Link>
                                </div>
                            )}

                            {/* Bloque: Artículos relacionados */}
                            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-xl">
                                <h4 className="font-black text-slate-900 mb-6 flex items-center gap-2 text-lg">
                                    <Star size={20} className="text-yellow-400 fill-yellow-400" />
                                    Otras Guías Relacionadas
                                </h4>
                                <div className="space-y-4">
                                    {articlesDatabase.filter(a => a.id !== articleId).slice(0, 4).map(a => (
                                        <Link
                                            key={a.id}
                                            href={`/aprende/${a.id}`}
                                            className="group block p-4 rounded-2xl hover:bg-pink-50 transition-all border border-transparent hover:border-pink-100"
                                        >
                                            <h5 className="font-bold text-slate-700 group-hover:text-pink-600 transition-colors mb-1 leading-snug">
                                                {a.title}
                                            </h5>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{a.tag}</span>
                                                <span className="text-[10px] text-slate-300">•</span>
                                                <span className="text-[10px] text-slate-400">{a.readTime}</span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>

                                <Link href="/aprende" className="mt-8 flex items-center justify-center w-full py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-all text-sm">
                                    Ver todas las guías
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
