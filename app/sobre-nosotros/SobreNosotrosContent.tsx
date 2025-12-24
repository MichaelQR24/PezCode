'use client';

import Breadcrumbs from '@/components/Breadcrumbs';
import { ShieldCheck, Target, Heart, Users } from 'lucide-react';

export default function SobreNosotrosContent() {
    return (
        <div className="bg-slate-50 min-h-screen">
            <Breadcrumbs />

            {/* Hero Section */}
            <div className="bg-linear-to-br from-[#1a237e] to-[#2563eb] text-white py-20 px-4 text-center">
                <h1 className="text-4xl md:text-6xl font-black mb-6 animate-in fade-in slide-in-from-top-4 duration-700">Sobre Pezcode</h1>
                <p className="text-xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
                    Educación, tecnología y compromiso con la vida acuática. Nuestra misión es transformar la acuariofilia en una práctica responsable y exitosa.
                </p>
            </div>

            <div className="max-w-5xl mx-auto px-4 -mt-10 pb-20">
                {/* Nuestra Misión */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-slate-100 relative z-10 animate-in zoom-in-95 duration-500 delay-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                <Target className="text-blue-600" size={32} />
                                Nuestra Misión
                            </h2>
                            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                                Pezcode nació con el objetivo de llenar el vacío de información técnica y científica accesible para los acuaristas de habla hispana. Creemos que un acuarista informado es la mejor garantía para el bienestar de los animales.
                            </p>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                Utilizamos herramientas inteligentes y bases de datos actualizadas para que tanto principiantes como expertos puedan mantener sus ecosistemas en equilibrio perfecto.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-6 rounded-2xl text-center shadow-sm hover:scale-105 transition-transform">
                                <ShieldCheck className="mx-auto mb-2 text-blue-600" size={40} />
                                <h3 className="font-bold text-slate-800">Precisión</h3>
                            </div>
                            <div className="bg-green-50 p-6 rounded-2xl text-center shadow-sm hover:scale-105 transition-transform">
                                <Heart className="mx-auto mb-2 text-green-600" size={40} />
                                <h3 className="font-bold text-slate-800">Bienestar</h3>
                            </div>
                            <div className="bg-purple-50 p-6 rounded-2xl text-center shadow-sm hover:scale-105 transition-transform">
                                <Users className="mx-auto mb-2 text-purple-600" size={40} />
                                <h3 className="font-bold text-slate-800">Comunidad</h3>
                            </div>
                            <div className="bg-orange-50 p-6 rounded-2xl text-center shadow-sm hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-2 text-orange-600" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                                <h3 className="font-bold text-slate-800">Educación</h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* E-E-A-T Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Experiencia</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Nuestro contenido es redactado por entusiastas y profesionales con años de experiencia en ingeniería acuícola y biología marina.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Autoridad</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Nos basamos en literatura científica actualizada y fuentes de confianza para proporcionar parámetros y consejos de cuidados.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Confianza</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            La transparencia es nuestro pilar. No vendemos animales, educamos sobre cómo cuidarlos de la mejor manera posible.
                        </p>
                    </div>
                </div>

                {/* Calidad Section */}
                <div className="bg-slate-900 rounded-3xl p-10 md:p-16 text-center text-white overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="40" fill="white" fillOpacity="0.1" /></svg>
                    </div>
                    <h2 className="text-3xl font-bold mb-6 relative z-10">Compromiso con la Precisión</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-8 text-lg relative z-10 leading-relaxed">
                        Cada calculadora y ficha técnica en Pezcode pasa por un proceso de verificación técnica para asegurar que los cálculos y recomendaciones sean seguros para tus acuarios.
                    </p>
                    <div className="flex justify-center gap-4 relative z-10">
                        <div className="px-6 py-2 border border-slate-700 rounded-full text-sm font-medium">Contenido Verificado</div>
                        <div className="px-6 py-2 border border-slate-700 rounded-full text-sm font-medium">Fuentes Científicas</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
