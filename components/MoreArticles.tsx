// Refresco de archivo para TS
import Link from 'next/link';
import { articlesDatabase } from '@/app/aprende/articlesData';
import { BookOpen, ArrowRight } from 'lucide-react';

interface RelatedArticlesProps {
    currentFishCategory: string;
}

export default function MoreArticles({ currentFishCategory }: RelatedArticlesProps) {
    // Filtrar artículos que coincidan con la categoría o artículos generales
    // Usamos 'tag' en lugar de 'category' y 'excerpt' en lugar de 'summary' según articlesData.ts
    const related = articlesDatabase
        .filter(art =>
            art.tag.toLowerCase().includes(currentFishCategory.toLowerCase()) ||
            art.tag === 'Principiante' ||
            art.tag === 'Técnico'
        )
        .slice(0, 2);

    if (related.length === 0) return null;

    return (
        <div className="space-y-8">
            <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                <BookOpen className="text-blue-600" size={28} />
                Aprende más sobre su entorno
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((article) => (
                    <Link
                        key={article.id}
                        href={`/aprende/${article.id}`}
                        className="group glass p-8 rounded-[2rem] border-white/60 hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                        <div>
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg mb-4 inline-block ${article.tagColor}`}>
                                {article.tag}
                            </span>
                            <h4 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                                {article.title}
                            </h4>
                            <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">
                                {article.excerpt}
                            </p>
                        </div>
                        <div className="mt-6 flex items-center text-blue-600 font-bold text-xs uppercase tracking-widest gap-2">
                            Leer guía técnica <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
