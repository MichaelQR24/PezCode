import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Avisos Legales y Propiedad Intelectual | Pezcode',
  description: 'Avisos legales de Pezcode: derechos de autor, propiedad intelectual, condiciones de uso y divulgación técnica responsable de contenidos.',
  alternates: {
    canonical: 'https://pezcode.me/avisos',
  },
  openGraph: {
    title: 'Avisos Legales y Propiedad Intelectual | Pezcode',
    description: 'Avisos legales de Pezcode: derechos de autor, propiedad intelectual, condiciones de uso y divulgación técnica responsable de contenidos.',
    url: 'https://pezcode.me/avisos',
    siteName: 'Pezcode',
    locale: 'es',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avisos Legales y Propiedad Intelectual | Pezcode',
    description: 'Avisos legales de Pezcode: derechos de autor, propiedad intelectual, condiciones de uso y divulgación técnica responsable de contenidos.',
  },
};

export default function AvisosLegales() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Avisos Legales</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 2 de noviembre de 2026
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Derechos de Autor</h2>

        <p className="mb-6">
          Todo el contenido presente en Pezcode, incluyendo textos, imágenes, gráficos,
          logotipos, diseños, software y otros materiales, está protegido por leyes de
          derechos de autor y otros derechos de propiedad intelectual. El contenido
          está sujeto a los derechos de autor de Pezcode o de terceros proveedores de contenido.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Uso del Contenido</h2>

        <p className="mb-4">
          El contenido de este sitio web se proporciona únicamente con fines informativos
          y educativos. Queda prohibido:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Reproducir, distribuir, mostrar o usar el contenido con fines comerciales sin autorización</li>
          <li>Copiar, descargar o redistribuir contenido de manera no autorizada</li>
          <li>Modificar, adaptar o crear trabajos derivados del contenido sin permiso</li>
          <li>Usar el contenido para fines ilegales o contrarios a la moral y las buenas costumbres</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Marcas Registradas</h2>

        <p className="mb-6">
          Los nombres comerciales, marcas registradas y logotipos que aparecen en este
          sitio web son propiedad de Pezcode o de terceros. No se otorga ningún derecho
          o licencia sobre estas marcas registradas mediante el uso de este sitio.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Propiedad Intelectual</h2>

        <p className="mb-6">
          Pezcode es titular de todos los derechos de propiedad intelectual sobre
          este sitio web y su contenido, salvo que se indique lo contrario. El código
          fuente del sitio, la estructura y la organización también están protegidos
          por leyes de propiedad intelectual.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contenido de Terceros</h2>

        <p className="mb-6">
          Parte del contenido en este sitio puede ser propiedad de terceros proveedores.
          El uso de este contenido se realiza bajo licencia o con el permiso expreso
          de sus propietarios. Todo el contenido de terceros está claramente identificado
          como tal.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Exención de Responsabilidad</h2>

        <p className="mb-6">
          La información proporcionada en este sitio web se ofrece "tal cual" y sin
          garantías de ningún tipo, expresas o implícitas. Pezcode no garantiza la
          exactitud, integridad, actualidad, idoneidad o fiabilidad del contenido.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contenido Educativo</h2>

        <p className="mb-6">
          La información sobre cuidado de peces y acuariofilia es proporcionada con
          fines educativos únicamente. No ofrecemos diagnósticos médicos ni
          recomendaciones profesionales. Siempre debes consultar con un veterinario
          especializado en animales exóticos antes de tomar decisiones importantes
          sobre el cuidado de tus peces.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Enlaces a Terceros</h2>

        <p className="mb-6">
          Pezcode puede contener enlaces a sitios web de terceros. No somos responsables
          del contenido, precisión, opiniones, prácticas de privacidad o cualquier otro
          aspecto de dichos sitios. El acceso y uso de sitios web de terceros es bajo
          tu propio riesgo.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Limitación de Responsabilidad</h2>

        <p className="mb-6">
          En la máxima medida permitida por la ley, Pezcode no será responsable de
          ningún daño directo, indirecto, incidental, especial, consecuente o punitivo
          que surja del uso o la imposibilidad de usar este sitio web o cualquier
          contenido del mismo.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Modificaciones del Sitio</h2>

        <p className="mb-6">
          Pezcode se reserva el derecho de modificar, suspender, interrumpir o descontinuar
          cualquier aspecto de este sitio web, incluyendo el contenido y la disponibilidad
          de la información, en cualquier momento y sin previo aviso.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Responsable del Sitio</h2>

        <p className="mb-6">
          El presente sitio web es operado por Pezcode. Para cualquier consulta legal,
          puedes contactarnos a través del correo electrónico indicado en la sección de contacto.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Ley Aplicable</h2>

        <p className="mb-6">
          Estos avisos legales se regirán e interpretarán de acuerdo con las leyes
          del país donde esté establecida la operación del sitio. Cualquier disputa
          relacionada con este sitio se sujetará a la jurisdicción de los tribunales
          competentes.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Actualizaciones</h2>

        <p className="mb-6">
          Pezcode puede actualizar estos avisos legales periódicamente. Los cambios
          entrarán en vigor inmediatamente después de su publicación en el sitio.
          Se considera que aceptas los términos actualizados si continúas usando el sitio.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>

        <p>
          Si tienes preguntas sobre estos avisos legales, puedes contactarnos en:
        </p>

        <p className="mt-2">
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Web:</strong> pezcode.me
        </p>
      </div>
    </div>
  );
}
