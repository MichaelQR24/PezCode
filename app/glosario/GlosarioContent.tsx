'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import WaterBackground from '@/components/WaterBackground';
import { Search, Book } from 'lucide-react';

const terminos = [
    {
        t: "Acondicionador",
        d: "Producto químico utilizado para neutralizar el cloro, las cloraminas y los metales pesados del agua del grifo, haciéndola segura para los peces.",
        c: "Mantenimiento"
    },
    {
        t: "Acuario Plantado",
        d: "Un ecosistema acuático donde las plantas vivas son el componente principal, requiriendo un equilibrio entre luz, CO2 y nutrientes.",
        c: "Biotopo"
    },
    {
        t: "Alevín",
        d: "Cría de corta edad de un pez que ya ha absorbido su saco vitelino y ha comenzado a alimentarse por sí mismo.",
        c: "Reproducción"
    },
    {
        t: "Algas",
        d: "Organismos fotosintéticos simples que pueden proliferar en el acuario debido a excesos de luz o nutrientes.",
        c: "Mantenimiento"
    },
    {
        t: "Amoniaco (NH3)",
        d: "Producto de desecho altamente tóxico generado por la descomposición de materia orgánica y la respiración de los peces.",
        c: "Química"
    },
    {
        t: "Anaeróbico",
        d: "Ambiente que carece de oxígeno libre. En el acuario, puede ocurrir en sustratos muy compactos y producir gases tóxicos.",
        c: "Biología"
    },
    {
        t: "Artemia",
        d: "Pequeño crustáceo braquiópodo muy utilizado como alimento vivo para alevines y peces pequeños debido a su alto valor proteico.",
        c: "Nutrición"
    },
    {
        t: "Bacterias Nitrificantes",
        d: "Microorganismos beneficiosos que viven en el filtro y transforman el amoniaco en nitritos y luego en nitratos.",
        c: "Biología"
    },
    {
        t: "Biotopo",
        d: "Representación de un hábitat natural específico en el acuario, replicando las condiciones de agua, flora y fauna de una región geográfica real.",
        c: "Biotopo"
    },
    {
        t: "Cardumen",
        d: "Grupo de peces de la misma especie que nadan juntos por razones sociales y de protección.",
        c: "Comportamiento"
    },
    {
        t: "Ciclado",
        d: "Proceso de establecimiento de la colonia bacteriana en un acuario nuevo antes de introducir los peces. Suele durar de 4 a 6 semanas.",
        c: "Biología"
    },
    {
        t: "Cíclidos",
        d: "Familia diversa de peces (Cichlidae) conocidos por su comportamiento inteligente, territorialidad y cuidados parentales.",
        c: "Especies"
    },
    {
        t: "CO2 (Dióxido de Carbono)",
        d: "Gas esencial para la fotosíntesis de las plantas. En acuarios plantados, suele inyectarse de forma artificial para mejorar el crecimiento.",
        c: "Química"
    },
    {
        t: "Conductividad",
        d: "Medida de la capacidad del agua para conducir electricidad, lo cual indica la cantidad de sales minerales disueltas.",
        c: "Química"
    },
    {
        t: "Cuarentena",
        d: "Periodo de aislamiento de peces nuevos en un tanque separado para observar posibles enfermedades antes de pasarlos al acuario principal.",
        c: "Mantenimiento"
    },
    {
        t: "Deterioro de Aletas",
        d: "Enfermedad bacteriana común, a menudo causada por mala calidad del agua, donde las aletas del pez parecen deshilachadas o quemadas.",
        c: "Salud"
    },
    {
        t: "Dureza General (GH)",
        d: "Medida de la concentración total de iones de calcio y magnesio en el agua. Determina si el agua es 'blanda' o 'dura'.",
        c: "Química"
    },
    {
        t: "Escamas",
        d: "Formato de alimento procesado y deshidratado que flota en la superficie, común para peces comunitarios.",
        c: "Nutrición"
    },
    {
        t: "Estrés",
        d: "Respuesta fisiológica de los peces ante cambios bruscos de temperatura, química o acoso, que debilita su sistema inmune.",
        c: "Salud"
    },
    {
        t: "Filtración Biológica",
        d: "La etapa más importante del filtro, donde las bacterias descomponen los desechos nitrogenados invisibles.",
        c: "Técnico"
    },
    {
        t: "Filtración Mecánica",
        d: "Proceso físico de atrapar partículas sólidas (desechos, restos de plantas) mediante esponjas o perlón.",
        c: "Técnico"
    },
    {
        t: "Fotosíntesis",
        d: "Proceso mediante el cual las plantas producen energía a partir de la luz, consumiendo CO2 y liberando oxígeno.",
        c: "Biología"
    },
    {
        t: "Gonopodio",
        d: "Aleta anal modificada en los machos de especies vivíparas (como guppys) utilizada para la transferencia de esperma.",
        c: "Reproducción"
    },
    {
        t: "Hardscape",
        d: "Elementos no vivos de la decoración de un acuario, como rocas, troncos y sustrato.",
        c: "Biotopo"
    },
    {
        t: "Ich (Punto Blanco)",
        d: "Enfermedad parasitaria causada por el protozoo Ichthyophthirius multifiliis, caracterizada por pequeños puntos blancos en la piel.",
        c: "Salud"
    },
    {
        t: "Infusorios",
        d: "Microorganismos acuáticos diminutos utilizados como primer alimento para alevines muy pequeños.",
        c: "Nutrición"
    },
    {
        t: "Laberinto",
        d: "Órgano respiratorio auxiliar en peces como los Bettas y Gouramis que les permite respirar aire atmosférico.",
        c: "Biología"
    },
    {
        t: "Nitratos (NO3)",
        d: "Producto final del ciclo del nitrógeno. Son menos tóxicos que el amoniaco y se eliminan mediante cambios de agua.",
        c: "Química"
    },
    {
        t: "Nitritos (NO2)",
        d: "Compuesto intermedio tóxico del ciclo del nitrógeno que las bacterias convierten en nitratos.",
        c: "Química"
    },
    {
        t: "Ósmosis Inversa",
        d: "Proceso de purificación que elimina casi todos los minerales e impurezas del agua, produciendo un agua 'pura' y muy blanda.",
        c: "Técnico"
    },
    {
        t: "Ovovivíparo",
        d: "Especies donde los huevos se incuban dentro de la madre y nacen alevines vivos completamente formados.",
        c: "Reproducción"
    },
    {
        t: "pH",
        d: "Escala que mide la acidez o alcalinidad del agua. Un pH de 7.0 es neutro, menor es ácido y mayor es alcalino.",
        c: "Química"
    },
    {
        t: "Sifoneado",
        d: "Proceso de limpieza del sustrato utilizando un tubo para succionar la suciedad acumulada en el fondo del acuario.",
        c: "Mantenimiento"
    },
    {
        t: "Sustrato",
        d: "Material que cubre el fondo del acuario (arena, grava, arcilla nutritiva) donde se anclan las plantas.",
        c: "Técnico"
    },
    {
        t: "Taninos",
        d: "Sustancias orgánicas liberadas por troncos y hojas que tiñen el agua de un color ámbar y acidifican levemente el pH.",
        c: "Química"
    },
    {
        t: "Termostato",
        d: "Aparato que calienta el agua y mantiene una temperatura constante de forma automática.",
        c: "Técnico"
    },
    {
        t: "Vejiga Natatoria",
        d: "Órgano interno lleno de gas que permite a los peces controlar su flotabilidad y equilibrio en el agua.",
        c: "Salud"
    }
];

export default function GlosarioContent() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTerminos = terminos.filter(t =>
        t.t.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.d.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative min-h-screen py-16 px-4 selection:bg-blue-100 overflow-x-hidden">
            <WaterBackground />

            <div className="max-w-5xl mx-auto relative z-10">
                <Breadcrumbs />

                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-5 bg-blue-100 rounded-[2rem] mb-6 shadow-inner">
                        <Book size={48} className="text-blue-600" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
                        Glosario <br className="hidden md:block" />
                        <span className="text-blue-600">Técnico</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Domina el lenguaje de la acuariofilia. Entiende los conceptos químicos y biológicos detrás de un acuario saludable.
                    </p>
                </div>

                {/* BUSCADOR */}
                <div className="max-w-xl mx-auto mb-16 relative">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <Search className="text-slate-400" size={20} />
                    </div>
                    <input
                        type="text"
                        placeholder="Buscar término o definición..."
                        className="w-full pl-14 pr-6 py-5 bg-white border border-slate-100 rounded-3xl shadow-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none text-slate-700"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* LISTADO DE TÉRMINOS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredTerminos.map((termino, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-3xl p-8 border border-slate-50 shadow-lg hover:shadow-blue-200/20 hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">
                                    {termino.t}
                                </h3>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                                    {termino.c}
                                </span>
                            </div>
                            <p className="text-slate-500 leading-relaxed">
                                {termino.d}
                            </p>
                        </div>
                    ))}

                    {filteredTerminos.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-slate-400 text-lg font-medium italic">No se han encontrado términos que coincidan con tu búsqueda.</p>
                        </div>
                    )}
                </div>

                {/* CIERRE */}
                <div className="mt-24 text-center">
                    <p className="text-slate-400 text-sm">¿Falta algún término? Ayúdanos a mejorar contactándonos.</p>
                </div>
            </div>
        </div>
    );
}
