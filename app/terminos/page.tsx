import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Términos de Servicio y Condiciones de Uso | Pezcode',
  description: 'Condiciones de uso de Pezcode: términos del servicio, responsabilidad informativa, uso de calculadoras y herramientas de acuariofilia.',
  alternates: {
    canonical: 'https://pezcode.me/terminos',
  },
  openGraph: {
    title: 'Términos de Servicio y Condiciones de Uso | Pezcode',
    description: 'Condiciones de uso de Pezcode: términos del servicio, responsabilidad informativa, uso de calculadoras y herramientas de acuariofilia.',
    url: 'https://pezcode.me/terminos',
    siteName: 'Pezcode',
    locale: 'es',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Términos de Servicio y Condiciones de Uso | Pezcode',
    description: 'Condiciones de uso de Pezcode: términos del servicio, responsabilidad informativa, uso de calculadoras y herramientas de acuariofilia.',
  },
};

export default function TerminosServicio() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Términos de Servicio</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 2 de noviembre de 2026
        </p>

        <p className="mb-6">
          Bienvenido a Pezcode. Al acceder y usar este sitio web, aceptas cumplir con
          estos Términos de Servicio. Si no estás de acuerdo con estos términos, no
          debes usar este sitio.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Uso del Sitio</h2>

        <p className="mb-4">
          Al usar Pezcode, aceptas:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Utilizar el sitio únicamente con fines legales y personales</li>
          <li>No intentar interferir con el funcionamiento del sitio</li>
          <li>No utilizar sistemas automatizados, bots o scripts para extraer datos del sitio sin autorización</li>
          <li>No usar el sitio ni sus herramientas con fines ilegales o inapropiados</li>
          <li>Respetar la propiedad intelectual de terceros</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contenido del Sitio</h2>

        <p className="mb-4">
          Todo el contenido disponible en Pezcode, incluyendo textos, imágenes, gráficos,
          y datos, es propiedad de Pezcode o de terceros proveedores y está protegido por
          leyes de derechos de autor y propiedad intelectual.
        </p>

        <p className="mb-6">
          El contenido proporcionado en este sitio es para fines educativos solamente.
          No garantizamos la exactitud, completitud o actualidad de la información.
          Siempre debes consultar con un experto antes de tomar decisiones importantes
          sobre el cuidado de animales.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Uso de la Información</h2>

        <p className="mb-6">
          La información proporcionada en Pezcode es para fines educativos. No ofrecemos
          diagnósticos médicos ni recomendaciones profesionales. La información sobre el
          cuidado de peces es solo una guía general que debe adaptarse a las circunstancias
          específicas. Siempre consulta con un veterinario especializado en animales
          exóticos o un experto en acuariofilia antes de realizar cambios importantes
          en el cuidado de tus peces.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Limitación de Responsabilidad</h2>

        <p className="mb-4">
          Pezcode no será responsable de:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Consecuencias negativas del uso de la información en este sitio</li>
          <li>Daños directos, indirectos o accidentales relacionados con el uso del sitio</li>
          <li>Problemas con tu equipo o red al usar el sitio</li>
          <li>Errores en la información proporcionada</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Propiedad Intelectual</h2>

        <p className="mb-6">
          Todo el contenido, diseño y funcionalidades de Pezcode están protegidos por
          derechos de autor, marcas registradas y otras leyes de propiedad intelectual.
          No puedes reproducir, distribuir, mostrar o usar cualquier parte de este sitio
          sin el permiso expreso por escrito de Pezcode.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Enlaces a Terceros</h2>

        <p className="mb-6">
          Pezcode puede contener enlaces a sitios web de terceros. No somos responsables
          del contenido, precisión o opiniones expresadas en esos sitios. El uso de
          cualquier sitio enlazado es bajo tu propio riesgo.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Modificaciones del Servicio</h2>

        <p className="mb-6">
          Pezcode se reserva el derecho de modificar, suspender o interrumpir el sitio
          o cualquier parte del mismo en cualquier momento, con o sin previo aviso.
          No seremos responsables ante ti o terceros por ninguna modificación, suspensión
          o interrupción del sitio.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Resolución de Disputas</h2>

        <p className="mb-6">
          Cualquier disputa relacionada con el uso de Pezcode será resuelta mediante
          arbitraje vinculante y se regirá por la legislación aplicable vigente, sin
          perjuicio de los derechos que puedan corresponder al consumidor según su jurisdicción.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cambios a los Términos</h2>

        <p className="mb-6">
          Podemos actualizar estos Términos de Servicio periódicamente. Los cambios
          entrarán en vigencia inmediatamente después de su publicación en el sitio.
          Tu uso continuo del sitio después de los cambios constituye aceptación de
          estos términos modificados.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>

        <p className="mb-6">
          Si tienes preguntas sobre estos Términos de Servicio, puedes contactarnos en:
        </p>

        <p>
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Web:</strong> pezcode.me
        </p>
      </div>
    </div>
  );
}
