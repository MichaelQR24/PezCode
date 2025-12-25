import { Metadata } from 'next';
import Script from 'next/script';
import FAQComponent from '@/components/FAQComponent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { CircleHelp } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.me'),
  title: 'Preguntas Frecuentes - Pezcode',
  description: 'Respuestas a las preguntas más comunes sobre acuariofilia, cuidado de peces y mantenimiento de acuarios.',
  openGraph: {
    title: 'Preguntas Frecuentes - Pezcode',
    description: 'Respuestas a las preguntas más comunes sobre acuariofilia, cuidado de peces y mantenimiento de acuarios.',
    url: 'https://www.pezcode.me/faq',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preguntas Frecuentes - Pezcode',
    description: 'Respuestas a las preguntas más comunes sobre acuariofilia, cuidado de peces y mantenimiento de acuarios.',
  },
};

export default function FAQ() {
  const faqs = [
    {
      question: "¿Es seguro seguir los consejos de cuidado de peces de este sitio?",
      answer: "Sí, toda nuestra información está basada en fuentes científicas confiables y verificada por expertos en acuariofilia. Sin embargo, recomendamos consultar con un veterinario especializado en animales exóticos para asuntos de salud específicos."
    },
    {
      question: "¿Los peces de colores brillantes requieren cuidados especiales?",
      answer: "Los peces de colores intensos suelen ser más sensibles a los cambios en la calidad del agua. Es importante mantener parámetros estables y realizar cambios regulares de agua para mantener su coloración y salud."
    },
    {
      question: "¿Cuál es la temperatura ideal para la mayoría de los peces tropicales?",
      answer: "La mayoría de los peces tropicales se mantienen cómodos entre 24-28°C. Sin embargo, cada especie tiene requisitos específicos, por lo que recomendamos verificar las necesidades particulares de cada pez en nuestro Atlas."
    },
    {
      question: "¿Cómo puedo determinar si mis peces están estresados?",
      answer: "Signos comunes de estrés incluyen pérdida de color, apatía, respiración rápida, frotamiento contra objetos, o pérdida de apetito. Si notas estos síntomas, revisa los parámetros del agua y considera consultar con un veterinario."
    },
    {
      question: "¿Qué tan seguido debo cambiar el agua de mi acuario?",
      answer: "Generalmente se recomienda cambiar entre el 20-30% del agua cada semana. La frecuencia puede variar dependiendo del tamaño del acuario, número de peces y tipo de filtración."
    },
    {
      question: "¿Puedo mezclar diferentes especies de peces en un solo acuario?",
      answer: "Sí, pero es crucial investigar la compatibilidad de especies antes de hacerlo. Considera tamaño, temperamento, requisitos de agua y hábitos de nado para asegurar un ambiente armonioso."
    },
    {
      question: "¿Cómo puedo ciclar mi acuario de forma segura?",
      answer: "El ciclo del nitrógeno es crucial para establecer bacterias beneficiosas. Puedes ciclar con o sin peces, pero el método sin peces es más seguro. Monitorea amoníaco, nitritos y nitratos hasta que se estabilicen."
    },
    {
      question: "¿Qué debo hacer si uno de mis peces se enferma?",
      answer: "Aisla al pez enfermo en un acuario de cuarentena si es posible, verifica los parámetros del agua, y consulta con un veterinario especializado. No automediques sin un diagnóstico preciso."
    }
  ];

  // Generar schema para FAQ
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Breadcrumbs />
      {/* Schema Markup para FAQ */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-yellow-100 rounded-full mb-4">
          <CircleHelp size={40} className="text-yellow-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Preguntas Frecuentes</h1>
        <p className="text-slate-600">Respuestas a las preguntas más comunes sobre acuariofilia</p>
      </div>

      <div className="mb-8">
        <p className="text-slate-600 text-lg">
          Encuentra respuestas a las preguntas más comunes sobre acuariofilia y cuidado de peces.
        </p>
      </div>

      <FAQComponent faqs={faqs} />

      <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200">
        <h2 className="text-xl font-bold text-blue-800 mb-4">¿No encontraste tu pregunta?</h2>
        <p className="text-blue-700 mb-4">
          Si tienes una pregunta específica que no está cubierta aquí, puedes explorar más información
          en nuestro Atlas de Peces o ponerte en contacto con nosotros.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/atlas"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Explorar Atlas
          </a>
          <a
            href="/contacto"
            className="px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            Contactar
          </a>
        </div>
      </div>
    </div>
  );
}
