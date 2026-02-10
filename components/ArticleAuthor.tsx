import { User, Calendar } from 'lucide-react';

interface ArticleAuthorProps {
    publishDate?: string;
    lastUpdate?: string;
}

export default function ArticleAuthor({ publishDate, lastUpdate }: ArticleAuthorProps) {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Michael Q.",
        "jobTitle": "Fundador y Desarrollador Principal",
        "description": "Ingeniero de software con más de una década de experiencia en acuariofilia. Fundador de Pezcode, plataforma educativa dedicada a la acuariofilia responsable.",
        "url": "https://pezcode.me/sobre-nosotros",
        "knowsAbout": [
            "Acuariofilia",
            "Química del agua",
            "Mantenimiento de ecosistemas acuáticos",
            "Cuidado de peces tropicales"
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <div className="border-l-4 border-blue-500 bg-blue-50/50 backdrop-blur-sm p-8 rounded-r-3xl my-12 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start gap-6">
                    {/* Avatar */}
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-lg shrink-0">
                        M
                    </div>

                    <div className="flex-1">
                        <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                            <User size={12} />
                            Autor del Artículo
                        </p>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">Michael Q.</h3>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                            Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software
                        </p>
                        <p className="text-sm text-slate-500 leading-relaxed mb-4">
                            Con más de 10 años de experiencia en acuariofilia, Michael combina su pasión por el código con el cuidado responsable de ecosistemas acuáticos. Su objetivo es hacer que la información técnica sea accesible para todos los acuaristas.
                        </p>

                        {/* Fechas */}
                        {publishDate && (
                            <div className="flex flex-wrap gap-4 pt-4 border-t border-blue-100">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Calendar size={14} className="text-blue-500" />
                                    <span className="font-medium">Publicado:</span>
                                    <span className="font-bold text-slate-700">{publishDate}</span>
                                </div>
                                {lastUpdate && (
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Calendar size={14} className="text-emerald-500" />
                                        <span className="font-medium">Actualizado:</span>
                                        <span className="font-bold text-slate-700">{lastUpdate}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
