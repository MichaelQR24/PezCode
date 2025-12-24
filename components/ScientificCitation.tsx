"use client";

import React from "react";
import { ShieldCheck, ExternalLink, BookOpen } from "lucide-react";

interface ScientificCitationProps {
    author: string;
    work: string;
    link: string;
    label: string;
}

export function ScientificCitation({ author, work, link, label }: ScientificCitationProps) {
    return (
        <div className="my-8 overflow-hidden rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50/50 to-white p-6 shadow-sm ring-1 ring-blue-900/5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200">
                    <ShieldCheck className="h-6 w-6 text-white" />
                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
                            {label}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-blue-300" />
                        <span className="text-xs font-medium text-slate-500">
                            Validación Científica E-E-A-T
                        </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 leading-tight">
                        Consultado por {author}
                    </h4>

                    <p className="text-sm leading-relaxed text-slate-600 italic">
                        "Basado en los estándares taxonómicos y de mantenimiento descritos en la obra de referencia: <span className="font-semibold text-slate-800 not-italic">{work}</span>."
                    </p>

                    <div className="pt-2">
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 hover:underline"
                        >
                            Ver perfil del autor e investigación
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
