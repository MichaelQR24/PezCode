import React from 'react';
import { User, Calendar, ShieldCheck, FileText } from 'lucide-react';

interface ArticleAuthorProps {
    publishDate?: string;
    lastUpdate?: string;
    authorName?: string;
    reviewerName?: string;
    reviewerRole?: string;
    editorialStatus?: string;
}

export default function ArticleAuthor({
    publishDate,
    lastUpdate,
    authorName = 'Michael Q.',
    reviewerName,
    reviewerRole,
    editorialStatus,
}: ArticleAuthorProps) {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": authorName,
        "jobTitle": "Fundador y Desarrollador Principal",
        "description": "Ingeniero de software con más de una década de experiencia práctica en acuariofilia. Fundador de Pezcode, plataforma educativa dedicada al cuidado responsable de ecosistemas acuáticos.",
        "url": "https://pezcode.me/sobre-nosotros",
        "knowsAbout": [
            "Acuariofilia responsable",
            "Química del agua en acuarios",
            "Mantenimiento de ecosistemas de agua dulce",
            "Cuidado de peces tropicales e invertebrados",
            "Desarrollo de software y herramientas de cálculo"
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <div className="border-l-4 border-blue-500 bg-blue-50/50 backdrop-blur-sm p-6 sm:p-8 rounded-r-3xl my-8 sm:my-12 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    {/* Avatar */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl font-black shadow-lg shrink-0">
                        {authorName.charAt(0)}
                    </div>

                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                            <User size={12} />
                            Autor del Artículo
                        </p>
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">{authorName}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
                            Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software
                        </p>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                            Con más de 10 años de experiencia práctica en acuariofilia, Michael combina su formación en ingeniería con la divulgación del cuidado responsable de peces tropicales e invertebrados, respaldando cada recomendación en fuentes científicas reconocidas.
                        </p>

                        {/* Estado Editorial y Revisor */}
                        {(editorialStatus || reviewerName) && (
                            <div className="mb-4 p-3.5 rounded-xl bg-white/80 border border-blue-100 text-xs space-y-1.5">
                                {editorialStatus && (
                                    <div className="flex items-center gap-2 text-slate-700">
                                        <FileText size={13} className="text-blue-600 shrink-0" />
                                        <span className="font-semibold text-slate-900">Estado editorial:</span>
                                        <span className="text-slate-600">{editorialStatus}</span>
                                    </div>
                                )}
                                {reviewerName && (
                                    <div className="flex items-center gap-2 text-slate-700">
                                        <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                                        <span className="font-semibold text-slate-900">Validación técnica:</span>
                                        <span className="text-slate-600">{reviewerName} {reviewerRole ? `(${reviewerRole})` : ''}</span>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Fechas de Publicación y Actualización */}
                        {publishDate && (
                            <div className="flex flex-wrap gap-4 pt-3 border-t border-blue-100">
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Calendar size={13} className="text-blue-500 shrink-0" />
                                    <span className="font-medium">Publicado:</span>
                                    <span className="font-bold text-slate-700">{publishDate}</span>
                                </div>
                                {lastUpdate && (
                                    <div className="flex items-center gap-2 text-xs text-slate-500">
                                        <Calendar size={13} className="text-emerald-500 shrink-0" />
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
