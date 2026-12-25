import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ShieldCheck, Target, Heart, Users, BookOpen, Quote } from 'lucide-react';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Sobre Nosotros - Misión y Divulgación Científica | Pezcode',
    description: 'Conoce la misión de Pezcode: educación acuariófila rigurosa, bienestar animal, fichas técnicas y herramientas para aficionados responsables.',
  alternates: {
    canonical: 'https://pezcode.me/sobre-nosotros',
  },
    openGraph: {
        title: 'Sobre Nosotros - Misión y Divulgación Científica | Pezcode',
        description: 'Conoce la misión de Pezcode: educación acuariófila rigurosa, bienestar animal, fichas técnicas y herramientas para aficionados responsables.',
        url: 'https://pezcode.me/sobre-nosotros',
        siteName: 'Pezcode',
        locale: 'es',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sobre Nosotros - Misión y Divulgación Científica | Pezcode',
        description: 'Conoce la misión de Pezcode: educación acuariófila rigurosa, bienestar animal, fichas técnicas y herramientas para aficionados responsables.',
    },
    other: {
        'article:author': 'Michael Q.',
        'author': 'Michael Q.',
    }
};

// Schema markup AboutPage para E-E-A-T
const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Sobre Pezcode",
    "description": "Conoce la misión, equipo y valores de Pezcode, plataforma de divulgación acuariófila en español.",
    "mainEntity": {
        "@type": "Organization",
        "name": "Pezcode",
        "url": "https://pezcode.me",
        "logo": "https://pezcode.me/images/iconopezcodeicon.ico",
        "description": "Plataforma educativa de acuariofilia con herramientas y contenido con fuentes para acuaristas de todos los niveles.",
        "foundingDate": "2025",
        "founder": {
            "@type": "Person",
            "name": "Michael Q.",
            "jobTitle": "Fundador & Desarrollador Principal",
            "alumniOf": "Ingeniería de Software",
            "knowsAbout": ["Acuariofilia", "Ictiólogía", "Química del Agua", "Ecosistemas Acuáticos", "Desarrollo de Software"]
        },
        "knowsAbout": ["Acuariofilia", "Ictiólogía", "Química del Agua", "Ecosistemas Acuáticos"],
        "areaServed": "Global",
        "inLanguage": "es"
    }
};

export default function SobreNosotrosPage() {
    return (
        <div className="bg-slate-50 min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
            />

            <Breadcrumbs />

            {/* Hero Section */}
            <div className="bg-gradient-to-br from-[#1a237e] to-[#2563eb] text-white py-20 px-4 text-center">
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
                                Aquí encontrarás fichas de peces, guías, calculadoras, un comparador de compatibilidad y un diagnóstico por síntomas. Todo es gratis y está pensado para quien empieza.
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
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Cómo se hace</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Michael dirige el proyecto y prepara el contenido con ayuda de herramientas de inteligencia artificial. Las imágenes creadas con IA llevan un aviso.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Fuentes</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Consultamos manuales veterinarios, universidades y libros de acuariofilia. Cada guía y cada ficha enlaza las suyas.
                        </p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                        <h3 className="font-bold text-xl text-slate-900 mb-4 tracking-tight">Transparencia</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            No vendemos animales. No somos veterinarios: si tu pez está enfermo, consulta a un profesional.
                        </p>
                    </div>
                </div>

                {/* Nuestras Fuentes de Autoridad */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-slate-100 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                        <BookOpen className="text-blue-600" size={32} />
                        Autores de referencia
                    </h2>
                    <p className="text-slate-600 leading-relaxed mb-10 text-lg">
                        Estos autores han ayudado a dar a conocer la acuariofilia y sus libros son un buen punto de partida. No participan en Pezcode ni lo han revisado.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { name: "Dr. Herbert R. Axelrod", desc: "Ictiólogo y pionero. Autor del 'Atlas of Freshwater Aquarium Fishes'.", expert: "El neón cardenal lleva su nombre." },
                            { name: "Heiko Bleher", desc: "Explorador conocido por sus viajes a los hábitats del disco.", expert: "Investigación en hábitats salvajes." },
                            { name: "Takashi Amano", desc: "Creador del 'Nature Aquarium'. Revolucionó el paisajismo y uso de CO2.", expert: "Estándares de aquascaping." },
                            { name: "Diana Walstad", desc: "Microbióloga. Autora de 'Ecology of the Planted Aquarium'.", expert: "Procesos biológicos naturales." },
                            { name: "Dr. Gerald R. Allen", desc: "Ictiólogo especializado en arrecifes y clasificación taxonómica moderna.", expert: "Referencia en peces marinos." },
                            { name: "Hans A. Baensch", desc: "Autor del 'Aquarium Atlas'. Estandarizó los parámetros de mantenimiento.", expert: "Referencia técnica global." }
                        ].map((source, i) => (
                            <div key={i} className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-blue-50/50 transition-colors group">
                                <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Quote size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900">{source.name}</h4>
                                    <p className="text-slate-500 text-sm mb-1">{source.desc}</p>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">{source.expert}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Fundador - Personalización para E-E-A-T */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-12 border border-slate-100 flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-48 h-48 rounded-[3rem] bg-gradient-to-br from-blue-600 to-indigo-700 shrink-0 shadow-2xl flex items-center justify-center text-white text-6xl font-black">
                        M
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Michael Q.</h2>
                        <h3 className="text-blue-600 font-bold mb-6 tracking-wide uppercase text-sm">Fundador y desarrollador</h3>
                        <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                            Pezcode no es una empresa multinacional, sino el proyecto personal de un estudiante de ingeniería que, tras perder a sus primeros peces por falta de información clara, decidió que nadie más debería pasar por eso. Michael combina su pasión por el código con más de una década de aciertos y errores en el mundo de los acuarios. Pezcode es el lugar donde la precisión del software se encuentra con la belleza y la fragilidad de la vida acuática. No solo queremos darte datos, queremos que disfrutes de este hobby tanto como nosotros.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium bg-slate-50 px-4 py-2 rounded-xl">
                                <Users size={18} className="text-blue-600" />
                                Divulgador de Información
                            </div>
                            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium bg-slate-50 px-4 py-2 rounded-xl">
                                <BookOpen size={18} className="text-blue-600" />
                                Curador de Contenido Técnico
                            </div>
                        </div>
                    </div>
                </div>

                {/* Calidad Section */}
                <div className="bg-slate-900 rounded-3xl p-10 md:p-16 text-center text-white overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="40" fill="white" fillOpacity="0.1" /></svg>
                    </div>
                    <h2 className="text-3xl font-bold mb-6 relative z-10">¿Has visto un error?</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto mb-8 text-lg relative z-10 leading-relaxed">
                        Corregimos los datos cuando alguien nos avisa. Escríbenos y dinos en qué página está.
                    </p>
                    <div className="flex justify-center gap-4 relative z-10 flex-wrap">
                        <Link href="/contacto" className="inline-flex items-center min-h-12 px-6 rounded-full bg-white text-slate-900 font-bold hover:bg-blue-50">Escribir a Pezcode</Link>
                        <Link href="/seguridad" className="inline-flex items-center min-h-12 px-6 rounded-full border border-slate-500 font-bold hover:bg-white/10">Cómo cuidamos la calidad</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
