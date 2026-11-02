import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Política de Privacidad - Pezcode',
  description: 'Detalles sobre cómo recopilamos, usamos y protegemos tus datos personales en Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/privacidad',
  },
  openGraph: {
    title: 'Política de Privacidad - Pezcode',
    description: 'Detalles sobre cómo recopilamos, usamos y protegemos tus datos personales en Pezcode.',
    url: 'https://pezcode.me/privacidad',
    siteName: 'Pezcode',
    locale: 'es',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Política de Privacidad - Pezcode',
    description: 'Detalles sobre cómo recopilamos, usamos y protegemos tus datos personales en Pezcode.',
  },
};

export default function PoliticaPrivacidad() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Política de Privacidad</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 28 de enero de 2026
        </p>

        <p className="mb-6">
          En Pezcode, la privacidad de nuestros visitantes es de extrema importancia para nosotros.
          Este documento de política de privacidad describe los tipos de información personal que recibe
          y recopila Pezcode y cómo se utiliza.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Archivos de Log</h2>
        <p className="mb-6">
          Al igual que muchos otros sitios web, Pezcode hace uso de archivos de log.
          La información dentro de los archivos de log incluye direcciones de protocolo de Internet (IP),
          tipo de navegador, proveedor de servicios de Internet (ISP), sello de fecha/hora,
          páginas de referencia/salida y número de clics para analizar tendencias, administrar el sitio,
          rastrear el movimiento del usuario alrededor del sitio y recopilar información demográfica.
          Las direcciones IP y otra información similar no están vinculadas a ninguna información que sea personalmente identificable.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cookies y Web Beacons</h2>
        <p className="mb-4">
          Actualmente, Pezcode es una plataforma exclusivamente informativa y educativa; no utiliza formularios de registro ni de comentarios públicos, y no solicita nombres, apodos ni correos electrónicos directamente en sus páginas.
          Sin embargo, utilizamos cookies para almacenar información sobre las preferencias de los visitantes,
          registrar información específica del usuario sobre qué páginas accede o visita,
          y personalizar el contenido de nuestra página web en función del tipo de navegador de los visitantes
          u otra información que el visitante envía a través de su navegador.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cookie de DoubleClick DART</h2>
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
          <ul className="list-disc pl-6 space-y-2 text-slate-700">
            <li>Google, como proveedor externo, utiliza cookies para servir anuncios en Pezcode.</li>
            <li>El uso de la cookie DART por parte de Google le permite servir anuncios a los usuarios basados en su visita a Pezcode y otros sitios en Internet.</li>
            <li>Los usuarios pueden inhabilitar el uso de la cookie DART visitando la política de privacidad de la red de contenido y anuncios de Google en la siguiente URL: <a href="https://policies.google.com/technologies/ads" className="text-blue-600 hover:underline">https://policies.google.com/technologies/ads</a></li>
          </ul>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Nuestros Socios Publicitarios</h2>
        <p className="mb-4">
          Algunos de nuestros socios publicitarios pueden utilizar cookies y web beacons en nuestro sitio. Nuestros socios publicitarios incluyen:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li><strong>Google AdSense:</strong> Estos servidores de anuncios de terceros o redes de anuncios utilizan tecnología para que los anuncios y enlaces que aparecen en Pezcode se envíen directamente a su navegador. Reciben automáticamente su dirección IP cuando esto ocurre.</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Google Analytics</h2>
        <p className="mb-6">
          Utilizamos Google Analytics para comprender cómo interactúan los visitantes con el sitio.
          Google Analytics recopila información de forma anónima y reporta tendencias del sitio sin identificar a visitantes individuales.
          Puedes obtener más información sobre cómo Google utiliza los datos en <a href="https://policies.google.com/technologies/partner-sites" className="text-blue-600 hover:underline">Cómo utiliza Google la información de sitios web o aplicaciones que utilizan nuestros servicios</a>.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Control de Privacidad</h2>
        <p className="mb-6">
          Usted puede optar por inhabilitar las cookies a través de las opciones de su navegador individual.
          Información más detallada sobre la gestión de cookies con navegadores web específicos se puede encontrar en los sitios web respectivos de los navegadores.
          Asimismo, puede inhabilitar el uso de cookies para la publicidad personalizada visitando <a href="https://www.aboutads.info/choices/" className="text-blue-600 hover:underline">www.aboutads.info</a>.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Consentimiento</h2>
        <p className="mb-6">
          Al utilizar nuestro sitio web, usted acepta nuestra Política de Privacidad y está de acuerdo con sus términos.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>
        <p className="mb-6">
          Si necesita más información o tiene alguna pregunta sobre nuestra política de privacidad, no dude en ponerse en contacto con nosotros por correo electrónico en:
        </p>
        <p className="mb-6">
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Web:</strong> pezcode.me
        </p>
      </div>
    </div>
  );
}
