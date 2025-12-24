'use client';

import { useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { ScientificCitation } from './ScientificCitation';

// Definición de tipos para los artículos
type ArticleId = 'ciclado' | 'guppys' | 'ich' | 'plantado' | 'filtracion' | 'nutricion';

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
  {
    id: 'plantado',
    title: 'Acuario Plantado: Guía para Principiantes',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '12 min',
    excerpt: 'Descubre el mundo del Aquascaping. Todo lo que necesitas saber sobre luz, sustrato nutritivo, CO2 y fertilización.',
  },
  {
    id: 'filtracion',
    title: 'La Ciencia de la Filtración Acuática',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '10 min',
    excerpt: 'Mecánica, biológica y química. Entiende cómo funciona cada etapa para mantener un agua cristalina y saludable.',
  },
  {
    id: 'nutricion',
    title: 'Nutrición Acuática: ¿Qué comen tus peces?',
    tag: 'Salud',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '8 min',
    excerpt: 'Más allá de las escamas. Guía completa sobre alimentos vivos, congelados y papillas para potenciar el color.',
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
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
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
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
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
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
        Volver a Guías
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* COLUMNA PRINCIPAL (CONTENIDO) */}
        <div className="lg:col-span-2 space-y-8">

          {/* Schema dinámico para el artículo */}
          <Script id={`article-schema-${activeArticle}`} type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": currentData.title,
              "description": currentData.excerpt,
              "author": {
                "@type": "Person",
                "name": "Michael Querevalu Ramos",
                "url": "https://www.pezcode.me/sobre-nosotros"
              },
              "publisher": {
                "@type": "Organization",
                "name": "PezCode",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://www.pezcode.me/images/iconopezcodeicon.ico"
                }
              },
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `https://www.pezcode.me/aprende#${activeArticle}`
              }
            })}
          </Script>

          {/* Encabezado del Artículo */}
          <div className="border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${currentData.tagColor}`}>
                {currentData.tag}
              </span>
              <span className="text-slate-400 text-sm flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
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
            {activeArticle === 'plantado' && <ContentPlantado />}
            {activeArticle === 'filtracion' && <ContentFiltracion />}
            {activeArticle === 'nutricion' && <ContentNutricion />}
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

    <ScientificCitation
      author="Thomas R. Reich"
      work="The Nitrogen Cycle in Aquariums"
      link="https://www.thesprucepets.com/nitrogen-cycle-understanding-1378338"
      label="Experto Acuícola"
    />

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

    <ScientificCitation
      author="Hans A. Baensch"
      work="Aquarium Atlas Vol. 1"
      link="https://en.wikipedia.org/wiki/Hans_A._Baensch"
      label="Autoridad Taxonómica"
    />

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

    <ScientificCitation
      author="Dr. Erik Johnson"
      work="Koi Health & Disease"
      link="https://www.youtube.com/@DrErikJohnson"
      label="Veterinario Especialista"
    />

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

const ContentPlantado = () => (
  <div className="space-y-6 text-slate-600 leading-relaxed">
    <p>Un acuario plantado, o &quot;Aquascape&quot;, es un ecosistema vivo donde las plantas son las protagonistas. No solo aportan belleza estética, sino que actúan como un filtro biológico natural supremo, consumiendo nitratos y produciendo oxígeno.</p>

    <h3 className="text-xl font-bold text-slate-800">El Triángulo del Éxito</h3>
    <p>Para que las plantas prosperen, debes equilibrar tres elementos fundamentales: Luz, Nutrientes (Abono) y Carbono (CO2). Si uno falta, las plantas no crecen; si uno sobra, aparecen las algas.</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
      <div>
        <h4 className="font-bold text-indigo-900 mb-2 underline">1. Iluminación</h4>
        <p className="text-sm">Necesitas LEDs de espectro completo. Se recomienda entre 30 y 50 lúmenes por litro para plantas de requerimiento medio.</p>
      </div>
      <div>
        <h4 className="font-bold text-indigo-900 mb-2 underline">2. Sustrato</h4>
        <p className="text-sm">Un sustrato nutritivo es vital para las raíces. Evita las gravas inertes si quieres plantas exigentes como &quot;tapizantes&quot;.</p>
      </div>
      <div>
        <h4 className="font-bold text-indigo-900 mb-2 underline">3. CO2</h4>
        <p className="text-sm">El carbono acelera el crecimiento. En acuarios &quot;High Tech&quot;, el CO2 presurizado es una herramienta obligatoria.</p>
      </div>
    </div>

    <ScientificCitation
      author="Takashi Amano"
      work="Nature Aquarium World"
      link="https://en.wikipedia.org/wiki/Takashi_Amano"
      label="Padre del Aquascaping Moderno"
    />

    <h3 className="text-xl font-bold text-slate-800">Mantenimiento y Poda</h3>
    <p>A diferencia de un acuario solo con peces, aquí la poda es regular. Cortar las plantas estimula el crecimiento lateral y evita que las partes inferiores mueran por falta de luz. Recuerda que un exceso de plantas puede requerir fertilización líquida con Potasio, Hierro y Micronutrientes.</p>
  </div>
);

const ContentFiltracion = () => (
  <div className="space-y-6 text-slate-600 leading-relaxed">
    <p>El filtro es el corazón del acuario. Su función principal no es &quot;limpiar la suciedad visible&quot;, sino procesar los desechos químicos invisibles pero letales que producen los seres vivos.</p>

    <h3 className="text-xl font-bold text-slate-800">Las 3 Etapas de la Filtración</h3>
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
        <h4 className="font-bold text-blue-600">Etapa 1: Mecánica</h4>
        <p className="text-sm text-slate-600">Esponjas y perlón que atrapan las partículas sólidas y restos de comida. Se deben lavar con frecuencia para evitar que se pudran dentro del filtro.</p>
      </div>
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
        <h4 className="font-bold text-green-600">Etapa 2: Biológica (LA MÁS IMPORTANTE)</h4>
        <p className="text-sm text-slate-600">Canutillos o piedras de lava donde viven las bacterias. Estas bacterias transforman el Amoniaco en Nitritos y luego en Nitratos. Nunca los limpies con agua del grifo.</p>
      </div>
      <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
        <h4 className="font-bold text-purple-600">Etapa 3: Química</h4>
        <p className="text-sm text-slate-600">Carbón activo o resinas que eliminan medicamentos, olores o colorantes. No es obligatorio mantenerlo 24/7, solo cuando sea necesario.</p>
      </div>
    </div>

    <ScientificCitation
      author="Diana Walstad"
      work="Ecology of the Planted Aquarium"
      link="https://en.wikipedia.org/wiki/Diana_Walstad"
      label="Experta en Ecología Acuática"
    />

    <h3 className="text-xl font-bold text-slate-800">Mantenimiento del Filtro</h3>
    <p>La regla de oro: El filtro NUNCA se apaga. Si se detiene por más de un par de horas, la falta de oxígeno matará a tu colonia bacteriana biológica, reiniciando el ciclo y poniendo en peligro a tus peces.</p>
  </div>
);

const ContentNutricion = () => (
  <div className="space-y-6 text-slate-600 leading-relaxed">
    <p>La mayoría de los problemas de salud en los peces comienzan con una mala alimentación. Una dieta monótona basada solo en escamas comerciales debilita el sistema inmunológico y apaga los colores naturales del animal.</p>

    <h3 className="text-xl font-bold text-slate-800">Tipos de Alimento</h3>
    <ul className="list-disc pl-5 space-y-3">
      <li><strong className="text-slate-900">Alimento Seco:</strong> Escamas, gránulos y sticks. Son la base, pero fíjate que la proteína de pescado sea el primer ingrediente, no los cereales.</li>
      <li><strong className="text-slate-900">Alimento Vivo/Congelado:</strong> Artemia, Daphnia, Larva Roja. Son &quot;bombas proteicas&quot; esenciales para la reproducción y el brillo de las escamas.</li>
      <li><strong className="text-slate-900">Alimento Vegetal:</strong> Calabacín, pepino y espinaca hervida son vitales para herbívoros como los Ancistrus o para evitar el estreñimiento en Goldfish.</li>
    </ul>

    <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl">
      <h4 className="font-bold text-amber-900 mb-2">La Regla de los 2 Minutos</h4>
      <p className="text-sm text-amber-800">Dales solo lo que puedan consumir en 2 minutos. Si sobra comida en el fondo, la estás desperdiciando y estás contaminando el agua rápidamente.</p>
    </div>

    <ScientificCitation
      author="Gerald Bassleer"
      work="The New Illustrated Guide to Fish Diseases"
      link="https://en.wikipedia.org/wiki/Gerald_Bassleer"
      label="Especialista en Ictiopatología"
    />

    <h3 className="text-xl font-bold text-slate-800">Suplementos y Color</h3>
    <p>Para peces naranjas o rojos (como Discos o Goldfish), busca alimentos con astaxantina o carotenos naturales. Estos pigmentos se fijan en las células de la piel del pez, dándoles un aspecto vibrante de forma saludable.</p>
  </div>
);
