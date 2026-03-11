import { articlesDatabase, type ArticleId } from '../articlesData';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, ArrowLeft, Clock, Star, Fish as FishIcon, ChevronRight } from 'lucide-react';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleAuthor from '@/components/ArticleAuthor';
import { getFishByCategory } from '@/lib/fishService';

// Mapa de ID de artículo → categoría de peces del atlas
const ARTICLE_FISH_CATEGORY: Partial<Record<ArticleId, string>> = {
  'guia-tetras':                 'Tetras',
  'guia-viviparios':             'Vivíparos',
  'guia-ciclidos-sudamericanos': 'Cíclidos',
  'guia-corydoras':              'Siluriformes',
  'guia-loricariidos':            'Loricáridos',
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
        title: `${article.title} - Aprende | Pezcode`,
        description: article.excerpt,
        openGraph: {
            title: article.title,
            description: article.excerpt,
            type: 'article',
        }
    };
}

export default async function ArticlePage({ params }: { params: Promise<{ articleId: string }> }) {
    const { articleId } = await params;
    const article = articlesDatabase.find((a) => a.id === articleId);

    if (!article) {
        notFound();
    }

    // Si el artículo es una guía maestra, cargar los peces de esa categoría
    const fishCategory = ARTICLE_FISH_CATEGORY[articleId as ArticleId];
    const relatedFish = fishCategory ? await getFishByCategory(fishCategory) : [];

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        image: 'https://pezcode.me/pezcode_banner.png',
        author: {
            '@type': 'Person',
            name: 'Michael Q.',
            url: 'https://pezcode.me/sobre-nosotros'
        },
        publisher: {
            '@type': 'Organization',
            name: 'Pezcode',
            logo: {
                '@type': 'ImageObject',
                url: 'https://pezcode.me/images/iconopezcodeicon.ico'
            }
        },
        datePublished: '2025-01-01',
        dateModified: '2025-12-21',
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

                            {/* NUEVO: Byline de Autor para E-E-A-T */}
                            <ArticleAuthor
                                publishDate="15 de enero, 2026"
                                lastUpdate="28 de enero, 2026"
                            />

                            <div
                                className="prose prose-slate prose-pink max-w-none text-slate-600 leading-relaxed mb-12"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />


                            {/* AVISO LEGAL */}
                            <p className="text-[10px] text-slate-400 mt-8 italic text-center">
                                Aviso: La información proporcionada es para fines educativos. Siempre consulta con un especialista calificado para casos de salud específicos de tus ejemplares.
                            </p>

                            {/* SLOT DE ANUNCIO ADSENSE */}
                            <div className="my-8">
                                <ins
                                    className="adsbygoogle"
                                    style={{ display: 'block', textAlign: 'center' }}
                                    data-ad-client="ca-pub-3749149522926362"
                                    data-ad-slot="auto"
                                    data-ad-format="auto"
                                    data-full-width-responsive="true"
                                />
                            </div>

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

                            {/* Bloque: Fichas del Atlas (solo en guías maestras) */}
                            {relatedFish.length > 0 && (
                                <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white shadow-xl">
                                    <h4 className="font-black text-slate-900 mb-4 flex items-center gap-2 text-base">
                                        <FishIcon size={18} className="text-blue-500" />
                                        Fichas del Atlas
                                    </h4>
                                    <div className="space-y-2">
                                        {relatedFish.map(fish => (
                                            <Link
                                                key={fish.id}
                                                href={`/atlas/${fish.id}`}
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
                                    <Link href="/atlas" className="mt-4 flex items-center justify-center w-full py-3 rounded-2xl bg-blue-50 text-blue-600 font-bold hover:bg-blue-100 transition-all text-sm border border-blue-100">
                                        Ver todo el Atlas →
                                    </Link>
                                </div>
                            )}

                            {/* Bloque: Artículos relacionados */}
                            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-xl">
                                <h4 className="font-black text-slate-900 mb-6 flex items-center gap-2 text-lg">
                                    <Star size={20} className="text-yellow-400 fill-yellow-400" />
                                    Relacionados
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
