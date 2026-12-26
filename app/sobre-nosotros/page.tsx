import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { resolveLocalSpeciesImage } from '@/lib/imageUtils';

export const metadata: Metadata = {
    metadataBase: new URL('https://pezcode.me'),
    title: 'Sobre Nosotros: Quién Está Detrás | Pezcode',
    description: 'Conoce a Michael, creador de Pezcode. Cría peces desde los 12 años y prepara guías, fichas y herramientas gratis para quien empieza con su acuario.',
  alternates: {
    canonical: 'https://pezcode.me/sobre-nosotros',
  },
    openGraph: {
        title: 'Sobre Nosotros: Quién Está Detrás | Pezcode',
        description: 'Conoce a Michael, creador de Pezcode. Cría peces desde los 12 años y prepara guías, fichas y herramientas gratis para quien empieza con su acuario.',
        url: 'https://pezcode.me/sobre-nosotros',
        siteName: 'Pezcode',
        locale: 'es',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Sobre Nosotros: Quién Está Detrás | Pezcode',
        description: 'Conoce a Michael, creador de Pezcode. Cría peces desde los 12 años y prepara guías, fichas y herramientas gratis para quien empieza con su acuario.',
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
    "description": "Quién hace Pezcode, su experiencia con los peces y cómo se prepara la información.",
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
            "jobTitle": "Fundador y desarrollador",
            "knowsAbout": ["Acuariofilia", "Cría de peces de agua dulce", "Desarrollo de Software"]
        },
        "knowsAbout": ["Acuariofilia", "Peces de agua dulce", "Bienestar animal"],
        "areaServed": "Global",
        "inLanguage": "es"
    }
};

/** Peces con los que Michael empezó, en el orden en que él los cuenta. */
const FIRST_FISH: { id: string; name: string; note?: string }[] = [
  { id: 'guppy', name: 'Guppy', note: 'Mis primeros peces' },
  { id: 'goldfish', name: 'Goldfish' },
  { id: 'cory', name: 'Corydora' },
  { id: 'zebra', name: 'Pez cebra' },
  { id: 'ancistrus', name: 'Ancistrus' },
];

const OFFERS = [
  { href: '/peces', title: 'Fichas de peces', text: 'Tamaño, agua, comida y variedades de cada pez.' },
  { href: '/aprende', title: 'Guías', text: 'Cómo empezar y mantener un acuario, paso a paso.' },
  { href: '/compatibilidad', title: 'Compatibilidad', text: 'Qué peces pueden vivir juntos y por qué.' },
  { href: '/calculadoras', title: 'Calculadoras', text: 'Litros, grava, calentador y peces que caben.' },
  { href: '/diagnostico', title: 'Diagnóstico', text: 'Qué puede tener tu pez según lo que ves.' },
];

const METHOD = [
  { title: 'Experiencia propia', text: 'Michael lleva más de una década teniendo y criando peces. Empezó a los 12 años con guppys.' },
  { title: 'Fuentes que puedes revisar', text: 'Los datos se apoyan en manuales veterinarios, universidades y libros de acuariofilia. Las guías y las fichas enlazan sus fuentes.' },
  { title: 'Ayuda de la inteligencia artificial', text: 'Usamos IA para escribir, revisar textos y crear imágenes. Las imágenes hechas con IA llevan un aviso.' },
  { title: 'Límites claros', text: 'No somos veterinarios y no vendemos animales. Si tu pez está enfermo, consulta a un profesional.' },
];

const AUTHORS = [
  { name: "Dr. Herbert R. Axelrod", desc: "Ictiólogo y pionero. Autor del 'Atlas of Freshwater Aquarium Fishes'." },
  { name: "Heiko Bleher", desc: "Explorador conocido por sus viajes a los hábitats del disco." },
  { name: "Takashi Amano", desc: "Creador del 'Nature Aquarium'. Revolucionó el paisajismo y uso de CO2." },
  { name: "Diana Walstad", desc: "Microbióloga. Autora de 'Ecology of the Planted Aquarium'." },
  { name: "Dr. Gerald R. Allen", desc: "Ictiólogo especializado en arrecifes y clasificación taxonómica moderna." },
  { name: "Hans A. Baensch", desc: "Autor del 'Aquarium Atlas'. Estandarizó los parámetros de mantenimiento." }
];

const card = 'bg-white border border-slate-200 rounded-2xl p-6 md:p-8';

export default function SobreNosotrosPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      <Breadcrumbs />

      <div className="max-w-5xl mx-auto px-4 py-10 md:py-14 space-y-8">
        <header className="max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">Sobre Pezcode</h1>
          <p className="mt-4 text-lg md:text-xl text-slate-700 leading-relaxed">
            Pezcode lo hace Michael, un aficionado que cría peces desde los 12 años. Aquí reúne lo que necesita saber quien empieza con su primer acuario.
          </p>
        </header>

        <section className={card} aria-labelledby="historia">
          <h2 id="historia" className="text-2xl md:text-3xl font-bold text-slate-900">Mi historia</h2>
          <div className="mt-4 max-w-3xl space-y-4 text-lg text-slate-700 leading-relaxed">
            <p>Empecé a criar peces a los 12 años. Los primeros fueron guppys.</p>
            <p>Poco a poco pasé a los goldfish, las corydoras, los peces cebra y los ancistrus. Con esos peces empecé, y ya llevo más de una década teniendo y criando peces.</p>
            <p>También estudio ingeniería de sistemas. Por eso Pezcode, además de guías, tiene calculadoras y herramientas interactivas.</p>
            <p>En Pezcode comparto esa afición en español, con palabras sencillas y herramientas gratis.</p>
          </div>
          <p className="mt-4 font-bold text-slate-900">Michael Q., fundador y desarrollador de Pezcode</p>

          <h3 className="mt-8 text-xl font-bold text-slate-900">Los peces con los que empecé</h3>
          <p className="mt-1 text-slate-700">Toca uno para ver cómo se cuida.</p>
          <ul className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {FIRST_FISH.map((fish) => (
              <li key={fish.id} className="last:col-span-2 md:last:col-span-1">
                <Link href={`/peces/${fish.id}`} className="block h-full overflow-hidden rounded-xl border border-slate-200 bg-white hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resolveLocalSpeciesImage(fish.id, 'card') ?? '/pezcode_banner.png'} alt={`${fish.name}, imagen creada con IA`} width={440} height={248} loading="lazy" className="w-full aspect-video object-cover" />
                  <span className="block p-3">
                    <span className="block font-bold text-slate-900">{fish.name}</span>
                    {fish.note && <span className="block text-sm text-slate-600">{fish.note}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-600">Imágenes ilustrativas creadas con IA. No son fotografías de mis peces.</p>
        </section>

        <section className={card} aria-labelledby="metodo">
          <h2 id="metodo" className="text-2xl md:text-3xl font-bold text-slate-900">Cómo se prepara la información</h2>
          <dl className="mt-5 grid md:grid-cols-2 gap-x-10 gap-y-6">
            {METHOD.map((item) => (
              <div key={item.title}>
                <dt className="text-lg font-bold text-slate-900">{item.title}</dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
          <Link href="/seguridad" className="mt-5 inline-flex items-center min-h-11 font-bold text-blue-700 underline underline-offset-2">Ver cómo cuidamos la calidad</Link>
        </section>

        <section className={card} aria-labelledby="ofrece">
          <h2 id="ofrece" className="text-2xl md:text-3xl font-bold text-slate-900">Qué puedes hacer aquí</h2>
          <p className="mt-2 text-slate-700">Todo es gratis y no necesitas registrarte.</p>
          <ul className="mt-4 divide-y divide-slate-200">
            {OFFERS.map((item) => (
              <li key={item.href} className="py-3 sm:flex sm:items-baseline sm:gap-6">
                <Link href={item.href} className="inline-flex items-center min-h-11 sm:w-44 shrink-0 font-bold text-blue-700 underline underline-offset-2">{item.title}</Link>
                <span className="block text-slate-700">{item.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={card} aria-labelledby="autores">
          <h2 id="autores" className="text-2xl md:text-3xl font-bold text-slate-900">Autores para seguir aprendiendo</h2>
          <p className="mt-2 max-w-3xl text-slate-700 leading-relaxed">Sus libros y trabajos son un buen punto de partida. No participan en Pezcode ni lo han revisado.</p>
          <ul className="mt-5 grid md:grid-cols-2 gap-x-10 gap-y-4">
            {AUTHORS.map((author) => (
              <li key={author.name}>
                <span className="font-bold text-slate-900">{author.name}</span>
                <span className="block text-slate-700">{author.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-slate-900 text-white rounded-2xl p-6 md:p-8" aria-labelledby="error">
          <h2 id="error" className="text-2xl font-bold">¿Has visto un error?</h2>
          <p className="mt-2 text-slate-200 leading-relaxed">Corregimos los datos cuando alguien nos avisa. Escríbenos y dinos en qué página está.</p>
          <Link href="/contacto" className="mt-5 inline-flex items-center min-h-12 px-6 rounded-full bg-white text-slate-900 font-bold hover:bg-blue-50">Escribir a Pezcode</Link>
        </section>
      </div>
    </div>
  );
}
