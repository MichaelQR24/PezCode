import { Metadata } from 'next';
import FAQComponent from '@/components/FAQComponent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { CircleHelp } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Preguntas Frecuentes de Acuariofilia | Pezcode',
  description: 'Respuestas claras a preguntas frecuentes sobre ciclado, compatibilidad, filtración, parámetros químicos y cuidado responsable en acuarios.',
  alternates: {
    canonical: 'https://pezcode.me/faq',
  },
  openGraph: {
    title: 'Preguntas Frecuentes de Acuariofilia | Pezcode',
    description: 'Respuestas claras a preguntas frecuentes sobre ciclado, compatibilidad, filtración, parámetros químicos y cuidado responsable en acuarios.',
    url: 'https://pezcode.me/faq',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preguntas Frecuentes de Acuariofilia | Pezcode',
    description: 'Respuestas claras a preguntas frecuentes sobre ciclado, compatibilidad, filtración, parámetros químicos y cuidado responsable en acuarios.',
  },
};

export default function FAQ() {
  const faqs = [
    {
      question: "¿Es seguro seguir los consejos de cuidado de peces de este sitio?",
      answer: "Absolutamente. En Pezcode, nos comprometemos con la veracidad y el rigor técnico. Toda nuestra base de datos, incluyendo el catálogo de peces y las guías de mantenimiento, se construye a partir de fuentes científicas confiables y la experiencia de expertos en acuarismo. Nuestro objetivo es filtrar los mitos comunes que circulan en internet para ofrecerte solo prácticas probadas.\n\nNo obstante, en Pezcode siempre guardamos una postura de responsabilidad: cada pez es un ser vivo único. Aunque nuestras recomendaciones son generales para cada especie, recomendamos encarecidamente la observación diaria de tus ejemplares. Para problemas de salud específicos o síntomas agudos, siempre sugerimos consultar con un veterinario especializado en animales exóticos, ya que la medicina de peces requiere diagnósticos presenciales."
    },
    {
      question: "¿Los peces de colores brillantes requieren cuidados especiales?",
      answer: "La coloración vibrante en los peces suele ser un indicador primario de su estado de salud general. En Pezcode hemos observado que los peces con colores intensos, como los Discos o ciertos tetras, suelen ser más sensibles a las fluctuaciones químicas. Un agua con altos niveles de nitratos o un pH inestable puede provocar que el pez pierda su brillo o incluso cambie a tonos más oscuros como mecanismo de defensa por estrés.\n\nPara mantener ese esplendor, recomendamos no solo mantener parámetros perfectos mediante nuestras herramientas de diagnóstico, sino también proporcionar una dieta variada y específica. El uso de alimentos ricos en carotenoides y el mantenimiento de un ambiente con poco estrés son claves. Si notas una pérdida de color, es la primera señal de advertencia que te da tu acuario para que revises la calidad del agua."
    },
    {
      question: "¿Cuál es la temperatura ideal para la mayoría de los peces tropicales?",
      answer: "Aunque el rango general que solemos recomendar en Pezcode es de 24°C a 28°C, es fundamental entender que pequeñas variaciones pueden tener grandes efectos en el metabolismo de los peces. La temperatura no es solo un número; afecta la cantidad de oxígeno disuelto en el agua y la velocidad a la que el sistema inmunológico del pez responde ante patógenos.\n\nEn nuestro catálogo de Peces, podrás encontrar el rango térmico exacto para cada especie. Por ejemplo, mientras que un Betta se siente cómodo a 26°C, un Goldfish prefiere aguas mucho más frías. Mantener una temperatura constante es incluso más importante que el valor exacto, ya que los cambios bruscos debilitan las defensas de los peces. Te sugerimos usar calentadores de calidad y termómetros de precisión para evitar sorpresas desagradables."
    },
    {
      question: "¿Cómo puedo determinar si mis peces están estresados?",
      answer: "El estrés es el 'asesino silencioso' en los acuarios domésticos. En Pezcode recomendamos prestar atención a comportamientos anómalos como el 'natación nerviosa' contra los cristales, la apatía total en el fondo, o la respiración excesivamente rápida (boqueo en la superficie). Signos físicos como las aletas contraídas o el frotamiento compulsivo contra rocas y plantas también son indicativos de irritación o estrés ambiental.\n\nSi detectas estos síntomas, el primer paso que sugerimos siempre es una revisión completa de los parámetros del agua (amoníaco, nitritos). Muchas veces, el estrés es causado por una mala compatibilidad entre especies. Puedes usar nuestro buscador de compatibilidad para asegurar que no hay hostigamiento en el tanque. Recuerda que un pez estresado es vulnerable a enfermedades que, de otro modo, su cuerpo podría combatir naturalmente."
    },
    {
      question: "¿Qué tan seguido debo cambiar el agua de mi acuario?",
      answer: "Esta es una de las preguntas más vitales en Pezcode. Como regla general, recomendamos un cambio parcial del 20% al 30% del volumen total cada semana. Sin embargo, esto no es una ley universal; la frecuencia real depende de la 'carga biológica' (cuántos peces tienes y cuánto ensucian) y de la eficiencia de tu filtración. Un acuario densamente plantado puede requerir cambios menos frecuentes que uno de iniciación con decoración artificial.\n\nEl objetivo del cambio de agua no es solo limpiar la suciedad visible, sino diluir los nitratos y reponer minerales esenciales que los peces y plantas consumen. En Pezcode desaconsejamos los cambios del 100%, ya que destruyen la colonia bacteriana beneficiosa y causan un choque osmótico peligroso. Siempre usa un acondicionador para eliminar el cloro y asegúrate de que el agua nueva esté a la misma temperatura que la del tanque."
    },
    {
      question: "¿Puedo mezclar diferentes especies de peces en un solo acuario?",
      answer: "Es posible y muy gratificante, pero requiere una planificación meticulosa que en Pezcode llamamos 'diseño de comunidad'. No basta con que los peces sean hermosos; deben compartir requisitos similares de agua (pH y dureza) y niveles de actividad. Mezclar un pez agresivo y territorial con especies lentas o de aletas largas es una receta para el desastre.\n\nAntes de añadir un nuevo integrante, te invitamos a consultar nuestro catálogo de Peces. Es crucial considerar las diferentes zonas de nado: algunos peces ocupan el fondo, otros la zona media y otros la superficie. Un acuario equilibrado aprovecha todas estas zonas sin sobrepoblar ninguna. La clave de una comunidad exitosa es el espacio; a mayor volumen de agua, más fácil será disipar las tensiones territoriales entre las especies."
    },
    {
      question: "¿Cómo puedo ciclar mi acuario de forma segura?",
      answer: "El ciclado es la fase más crítica para cualquier acuarista. En Pezcode defendemos el 'ciclado sin peces' como el método más ético y seguro. Este proceso consiste en fomentar el crecimiento de bacterias beneficiosas (Nitrosomonas y Nitrospira) que transforman el amoníaco tóxico en nitritos y luego en nitratos inofensivos. Es un proceso de paciencia que suele durar entre 3 y 6 semanas.\n\nDurante este tiempo, recomendamos monitorear los niveles diariamente. Introducir peces antes de que este ciclo biológico se complete resultará casi siempre en enfermedades o bajas debidas al 'síndrome del acuario nuevo'. Puedes acelerar el proceso usando materiales filtrantes de un acuario ya establecido o productos comerciales de bacterias vivas, pero nunca comprometas la seguridad de los seres vivos por las prisas de ver el acuario terminado."
    },
    {
      question: "¿Qué debo hacer si uno de mis peces se enferma?",
      answer: "La rapidez en la acción es fundamental. En Pezcode recomendamos, como primera medida, intentar aislar al ejemplar en un 'acuario hospital' o de cuarentena. Esto evita la propagación de posibles contagios al resto de la comunidad y permite medicar (si es estrictamente necesario) sin afectar el equilibrio biológico del tanque principal. Verifica inmediatamente los parámetros químicos, ya que el 90% de las enfermedades en peces tienen su origen en una mala calidad del agua.\n\nNo recomendamos la automedicación a ciegas con antibióticos o fungicidas genéricos, ya que esto puede crear resistencias bacterianas. En lugar de eso, sugerimos revisar nuestra sección de diagnóstico para identificar síntomas comunes y aplicar buenas prácticas de higiene acuática. Si la situación no mejora en 24-48 horas, busca ayuda profesional. Un diagnóstico temprano basado en la observación cercana es la mejor herramienta de supervivencia para tu pez."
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="text-center mb-12">
        <div className="inline-block p-4 bg-yellow-100 rounded-full mb-4">
          <CircleHelp size={40} className="text-yellow-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Centro de Ayuda y Preguntas Frecuentes</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Tu recurso educativo de confianza para una acuariofilia responsable, ética y basada en la ciencia.
        </p>
      </div>

      <article className="prose prose-slate max-w-none mb-16 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Bienvenidos al Centro de Educación de Pezcode</h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          En Pezcode, entendemos que la acuariofilia es mucho más que un simple pasatiempo decorativo; es la responsabilidad de mantener un ecosistema vivo y equilibrado en la comodidad de nuestro hogar. Nuestra misión es democratizar el conocimiento técnico y científico para que cada acuarista, desde el principiante que instala su primer tanque de 20 litros hasta el experto en paisajismo acuático, tenga las herramientas necesarias para asegurar el bienestar de sus ejemplares.
        </p>

        <p className="text-slate-700 leading-relaxed mb-6">
          Este centro de ayuda ha sido diseñado para ser tu primer punto de referencia ante cualquier duda. Aquí no solo encontrarás respuestas rápidas, sino explicaciones profundas que te ayudarán a entender el <em>porqué</em> detrás de cada recomendación. Creemos firmemente que un acuarista informado es el mejor aliado para la conservación de las especies y el éxito de esta maravillosa afición.
        </p>

        <h3 className="text-xl font-semibold text-slate-800 mb-3">Cómo navegar y utilizar nuestras herramientas</h3>
        <p className="text-slate-700 leading-relaxed mb-6">
          Para ofrecerte una experiencia completa, hemos desarrollado un ecosistema de herramientas digitales interactivas que puedes consultar en cualquier momento:
        </p>
        <ul className="list-disc pl-6 space-y-4 text-slate-700 mb-8">
          <li>
            <strong><a href="/peces" className="text-blue-600 hover:underline">Catálogo de Peces</a>:</strong> Nuestra base de datos exhaustiva donde detallamos los parámetros específicos (pH, temperatura, dureza) y el temperamento de cientos de especies. Es la guía definitiva antes de adquirir cualquier ejemplar.
          </li>
          <li>
            <strong><a href="/calculadoras" className="text-blue-600 hover:underline">Calculadoras Especializadas</a>:</strong> Herramientas matemáticas de precisión para determinar el volumen real de tu acuario, el grosor del vidrio necesario o los requerimientos lumínicos (PAR/Lúmenes) para tus plantas.
          </li>
          <li>
            <strong><a href="/diagnostico" className="text-blue-600 hover:underline">Sistema de Diagnóstico</a>:</strong> Una guía interactiva para identificar posibles síntomas de enfermedades o desequilibrios en el agua, ofreciendo recomendaciones de buenas prácticas y prevención.
          </li>
        </ul>

        <p className="text-slate-700 leading-relaxed mb-6">
          Entendemos que el flujo de información en internet puede ser abrumador y, en ocasiones, contradictorio. Por ello, en Pezcode filtramos la información a través de la experiencia práctica y el rigor biológico. Nuestro compromiso es acompañarte en cada etapa, ayudándote a prevenir los errores comunes —como el síndrome del acuario nuevo o la sobrepoblación— que a menudo frustran a quienes se inician en este mundo.
        </p>

        <p className="text-slate-700 leading-relaxed">
          Recuerda que cada acuario es un mundo único. Aunque nuestras guías proporcionan un marco sólido, la observación diaria y el cariño por tus peces son irremplazables. Te invitamos a explorar estas preguntas frecuentes, preparadas con el cuidado y la profundidad que tu pasión merece.
        </p>
      </article>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Preguntas Frecuentes Detalladas</h2>
        <p className="text-slate-600 text-lg">
          Respuestas exhaustivas para ayudarte a mantener un acuario saludable y vibrante.
        </p>
      </div>

      <FAQComponent faqs={faqs} />

      <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200">
        <h2 className="text-xl font-bold text-blue-800 mb-4">¿No encontraste tu pregunta?</h2>
        <p className="text-blue-700 mb-4">
          Si tienes una pregunta específica que no está cubierta aquí, puedes explorar más información
          en nuestro catálogo de Peces o ponerte en contacto con nosotros.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/peces"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Explorar peces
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
