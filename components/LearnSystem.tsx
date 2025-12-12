'use client';

import { useState } from 'react';
import Link from 'next/link';

// Definición de tipos para los artículos
type ArticleId = 'ciclado' | 'guppys' | 'ich';

interface Article {
  id: ArticleId;
  title: string;
  tag: string;
  tagColor: string; // clases de tailwind
  readTime: string;
  excerpt: string;
}

const articlesList: Article[] = [
  {
    id: 'ciclado',
    title: 'El Ciclado del Acuario: Guía Definitiva',
    tag: 'Principiante',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '5 min',
    excerpt: 'Antes de meter peces, debes preparar el ecosistema. Aprende sobre el ciclo del nitrógeno y evita el "Síndrome del Acuario Nuevo".',
  },
  {
    id: 'guppys',
    title: 'Guía de Cría de Guppys (Pecílidos)',
    tag: 'Intermedio',
    tagColor: 'bg-blue-100 text-blue-700',
    readTime: '8 min',
    excerpt: 'La guía definitiva para reproducir tus primeros ovovivíparos con éxito y controlar la población.',
  },
  {
    id: 'ich',
    title: 'Enfermedad de Punto Blanco (Ich)',
    tag: 'Urgente',
    tagColor: 'bg-red-100 text-red-700',
    readTime: '3 min',
    excerpt: 'Cómo detectar y curar el Ichthyophthirius multifiliis rápidamente antes de que afecte a todo el tanque.',
  },
];

export default function LearnSystem() {
  const [activeArticle, setActiveArticle] = useState<ArticleId | null>(null);

  // --- VISTA DE LISTA (BIBLIOTECA) ---
  if (!activeArticle) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-[#1e3a8a] mb-4">
            Biblioteca de Acuariofilia
          </h1>
          <p className="text-slate-500 text-lg">
            Conocimiento experto para todos los niveles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articlesList.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    {/* Icono de libro */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${article.tagColor}`}>
                  {article.tag}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight">
                {article.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6 grow">
                {article.excerpt}
              </p>

              <button 
                onClick={() => setActiveArticle(article.id)}
                className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all mt-auto"
              >
                Leer artículo completo 
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- VISTA DE ARTÍCULO DETALLADO ---
  const currentData = articlesList.find(a => a.id === activeArticle)!;

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      {/* Botón Volver */}
      <button 
        onClick={() => setActiveArticle(null)}
        className="text-slate-500 hover:text-blue-600 font-medium mb-8 flex items-center gap-2 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Volver a Guías
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* COLUMNA PRINCIPAL (CONTENIDO) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Encabezado del Artículo */}
          <div className="border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${currentData.tagColor}`}>
                  {currentData.tag}
                </span>
                <span className="text-slate-400 text-sm flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    {currentData.readTime}
                </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-[#0f172a] leading-tight">
              {currentData.title}
            </h1>
          </div>

          {/* Renderizado Condicional del Contenido HTML */}
          <div className="prose prose-blue max-w-none text-slate-600">
            {activeArticle === 'ciclado' && <ContentCiclado />}
            {activeArticle === 'guppys' && <ContentGuppys />}
            {activeArticle === 'ich' && <ContentIch />}
          </div>

          {/* CAJA CTA (LLAMADA A LA ACCIÓN) */}
          <div className="bg-[#0f172a] rounded-2xl p-8 text-center mt-12 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-2">¿Tienes dudas sobre tu acuario?</h3>
            <p className="text-slate-300 mb-6 text-sm">Usa nuestras herramientas gratuitas para verificar tus litros y compatibilidad.</p>
            <Link href="/calculadoras" className="inline-block bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg shadow-blue-900/50">
                Ir a Calculadoras
            </Link>
          </div>

        </div>

        {/* COLUMNA LATERAL (SIDEBAR) */}
        <div className="space-y-6">
          <div className="sticky top-24 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
             <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="text-yellow-400">★</span> Artículos Destacados
             </h4>
             <div className="space-y-4">
                {articlesList.filter(a => a.id !== activeArticle).map(article => (
                    <div 
                        key={article.id} 
                        onClick={() => setActiveArticle(article.id)}
                        className="group cursor-pointer p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                    >
                        <h5 className="font-bold text-slate-700 text-sm group-hover:text-blue-600 transition-colors mb-1">
                            {article.title}
                        </h5>
                        <p className="text-xs text-slate-400">{article.readTime}</p>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SUBCOMPONENTES DE CONTENIDO (Corregidos con &apos; y &quot;) ---

const ContentCiclado = () => (
    <div className="space-y-6">
        <p>El error número uno de los principiantes es comprar el acuario, llenarlo de agua y meter los peces el mismo día. Esto casi siempre resulta en peces enfermos o muertos. ¿La solución? El ciclado.</p>
        
        <h3 className="text-xl font-bold text-slate-800">¿Qué es el Ciclado?</h3>
        <p>El ciclado es el proceso de crear una colonia de bacterias beneficiosas en tu filtro. Estas bacterias son responsables de transformar los desechos tóxicos de los peces en sustancias menos nocivas.</p>

        <h3 className="text-xl font-bold text-slate-800">El Ciclo del Nitrógeno Simplificado</h3>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3">
            <ul className="list-disc pl-4 space-y-2 text-slate-700">
                <li><strong className="text-slate-900">1. Amoniaco (NH3/NH4):</strong> Producido por heces y comida sobrante. Altamente tóxico.</li>
                <li><strong className="text-slate-900">2. Nitritos (NO2):</strong> Las bacterias &apos;Nitrosomonas&apos; comen amoniaco y lo convierten en Nitritos. Aún muy tóxicos.</li>
                <li><strong className="text-slate-900">3. Nitratos (NO3):</strong> Las bacterias &apos;Nitrobacter&apos; comen nitritos y los convierten en Nitratos. Estos son mucho menos tóxicos y se eliminan con cambios de agua y plantas.</li>
            </ul>
        </div>

        <h3 className="text-xl font-bold text-slate-800">Pasos para Ciclar tu Acuario</h3>
        <ol className="list-decimal pl-5 space-y-2 marker:font-bold marker:text-blue-600">
            <li>Monta el acuario con filtro, calentador y decoración.</li>
            <li>Llénalo de agua (usa anticloro) y enciende el filtro.</li>
            <li>Añade unas escamas de comida cada 2 días (esto alimentará a las primeras bacterias).</li>
            <li>Espera de 3 a 5 semanas.</li>
            <li>Cuando los tests de agua marquen Amoniaco 0 y Nitritos 0, ¡está listo!</li>
        </ol>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg flex gap-3">
            <span className="text-yellow-600 text-xl">ⓘ</span>
            <p className="text-yellow-800 text-sm italic font-medium">¡Paciencia! Un acuario bien ciclado es un acuario sano para siempre.</p>
        </div>
    </div>
);

const ContentGuppys = () => (
    <div className="space-y-6">
        <p>Los Guppys (Poecilia reticulata) son famosos por su facilidad de reproducción. Son ovovivíparos, lo que significa que los huevos eclosionan dentro de la madre y ella &apos;da a luz&apos; a alevines vivos y nadadores.</p>

        <h3 className="text-xl font-bold text-slate-800">Diferenciar Machos y Hembras</h3>
        <p>Es muy sencillo: Los machos son más pequeños, tienen colores muy vivos y poseen el &apos;gonopodio&apos; (una aleta anal modificada en forma de tubo). Las hembras son más grandes, plateadas o grises (aunque ahora hay de colores) y tienen una aleta anal en forma de abanico.</p>

        <h3 className="text-xl font-bold text-slate-800">La Regla de Oro: 1 Macho por 3 Hembras</h3>
        <p>Los machos tienen un impulso reproductivo constante. Si tienes solo una hembra para un macho, este la acosará hasta estresarla y enfermarla. Mantener una proporción de 1:3 asegura que la atención del macho se divida.</p>

        <h3 className="text-xl font-bold text-slate-800">El Parto y los Alevines</h3>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3">
            <ul className="list-disc pl-4 space-y-2 text-slate-700">
                <li><strong className="text-slate-900">Gestación:</strong> Dura unos 28 días.</li>
                <li><strong className="text-slate-900">Señal de parto:</strong> La hembra se verá &apos;cuadrada&apos; y el punto grávido (cerca del ano) se pondrá muy oscuro.</li>
                <li><strong className="text-slate-900">Refugio:</strong> Los padres pueden comerse a sus crías. Es vital tener plantas naturales densas (como Musgo de Java o Cola de Zorro) para que los alevines se escondan.</li>
            </ul>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg flex gap-3">
             <span className="text-yellow-600 text-xl">ⓘ</span>
             <p className="text-yellow-800 text-sm italic font-medium">Nota Importante: Una sola hembra puede guardar esperma para 3 o 4 partos consecutivos sin necesidad de volver a aparearse.</p>
        </div>
    </div>
);

const ContentIch = () => (
    <div className="space-y-6">
        <p>El &apos;Ich&apos; es quizás la enfermedad más común en acuarios tropicales. Es un parásito protozoo que se manifiesta como pequeños puntos blancos (como granos de sal o azúcar) en el cuerpo y aletas del pez.</p>

        <h3 className="text-xl font-bold text-slate-800">¿Por qué aparece?</h3>
        <p>Generalmente por estrés térmico (cambios bruscos de temperatura) o por introducir peces nuevos sin cuarentena. El estrés baja las defensas del pez, permitiendo que el parásito ataque.</p>

        <h3 className="text-xl font-bold text-slate-800">Tratamiento Efectivo (Termoterapia)</h3>
        <p>Si tienes peces tropicales resistentes (no aplica para peces de agua fría como Goldfish), la termoterapia es muy efectiva:</p>
        
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3">
            <ul className="list-disc pl-4 space-y-2 text-slate-700">
                <li>Sube la temperatura gradualmente (1 grado cada hora) hasta llegar a 30°C.</li>
                <li>Mantén la temperatura alta durante 10 días.</li>
                <li>El calor acelera el ciclo de vida del parásito y evita que se reproduzca.</li>
                <li>Aumenta la oxigenación (el agua caliente tiene menos oxígeno).</li>
            </ul>
        </div>

        <h3 className="text-xl font-bold text-slate-800">Uso de Medicamentos</h3>
        <p>Si la termoterapia no funciona o el caso es grave, usa medicamentos comerciales con Verde de Malaquita. RECUERDA: Debes retirar el carbón activo de tu filtro, ya que este absorberá el medicamento y lo inutilizará.</p>
    </div>
);