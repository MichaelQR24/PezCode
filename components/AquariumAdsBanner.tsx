'use client';

import React from 'react';
import Link from 'next/link';
import { Store, MapPin, MessageSquare, ArrowRight } from 'lucide-react';

const AquariumAdsBanner = () => {
    return (
        <section className="relative w-full py-16 px-4 overflow-hidden border-t border-slate-200/50 bg-slate-50/50">
            <div className="max-w-6xl mx-auto">
                <div
                    className="glass rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group transition-all duration-700 hover:shadow-blue-500/10 border-white/40"
                >
                    {/* Elementos decorativos de fondo */}
                    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors duration-700" />
                    <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-colors duration-700" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">

                        {/* Contenido Texto */}
                        <div className="flex-1 text-center md:text-left space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 font-bold text-xs uppercase tracking-wider">
                                <Store className="w-4 h-4" />
                                Para Dueños de Acuarios
                            </div>

                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                                ¿Quieres que tu negocio <br />
                                <span className="text-blue-600">destaque</span> aquí?
                            </h2>

                            <p className="text-slate-600 text-lg md:text-xl font-medium max-w-xl">
                                Publicita tu ubicación, productos y servicios ante la mayor comunidad de acuaristas. Convierte PezCode en el escaparate de tu tienda.
                            </p>

                            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-bold text-slate-500">
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/50 border border-slate-200">
                                    <MapPin className="w-4 h-4 text-cyan-500" /> Ubicación GPS
                                </div>
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/50 border border-slate-200">
                                    <Store className="w-4 h-4 text-blue-500" /> Catálogo Pro
                                </div>
                                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/50 border border-slate-200">
                                    <MessageSquare className="w-4 h-4 text-emerald-500" /> Soporte Directo
                                </div>
                            </div>
                        </div>

                        {/* Botón de Acción */}
                        <div className="w-full md:w-auto flex justify-center">
                            <Link
                                href="/contacto"
                                className="group/btn relative inline-flex items-center justify-center bg-slate-900 text-white px-10 py-6 rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-2xl hover:shadow-blue-500/20 active:scale-95 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-3">
                                    Contactar ahora
                                    <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 group-hover/btn:h-full group-hover/btn:opacity-10 transition-all duration-500" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AquariumAdsBanner;
