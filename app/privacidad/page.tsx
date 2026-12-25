import { Metadata } from 'next';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Política de Privacidad y Protección de Datos | Pezcode',
  description: 'Detalles sobre protección de datos personales, recopilación responsable y garantías de privacidad para usuarios de la plataforma Pezcode.',
  alternates: {
    canonical: 'https://pezcode.me/privacidad',
  },
  openGraph: {
    title: 'Política de Privacidad y Protección de Datos | Pezcode',
    description: 'Detalles sobre protección de datos personales, recopilación responsable y garantías de privacidad para usuarios de la plataforma Pezcode.',
    url: 'https://pezcode.me/privacidad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Política de Privacidad y Protección de Datos | Pezcode',
    description: 'Detalles sobre protección de datos personales, recopilación responsable y garantías de privacidad para usuarios de la plataforma Pezcode.',
  },
};

export default function PoliticaPrivacidad() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Política de Privacidad</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 2 de noviembre de 2026
        </p>

        <p className="mb-6 leading-relaxed">
          En Pezcode (<a href="https://pezcode.me" className="text-blue-600 hover:underline">pezcode.me</a>), la protección de los datos personales y la privacidad de nuestros usuarios constituyen un compromiso fundamental. Esta Política de Privacidad describe qué información técnica recibimos, con qué propósitos legítimos se utiliza y qué mecanismos tienes a tu disposición para ejercer tus derechos de autodeterminación informativa.
        </p>

        <div className="my-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl not-prose">
          <h2 className="text-lg font-bold text-blue-900 mb-2">Control de Privacidad y Cookies</h2>
          <p className="text-sm text-blue-800 mb-4 leading-relaxed">
            Puedes configurar o revocar tus preferencias sobre cookies analíticas y publicitarias en cualquier momento:
          </p>
          <CookiePreferencesButton
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all shadow-md shadow-blue-900/20 cursor-pointer"
            label="Gestionar preferencias de privacidad"
          />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">1. Naturaleza del Sitio y Datos Recopilados</h2>
        <p className="mb-4 leading-relaxed">
          Pezcode es una plataforma educativa y divulgativa de acceso libre. No disponemos de registros de usuario obligatorios, perfiles privados, foros abiertos ni pasarelas de pago. En consecuencia, <strong>no solicitamos ni almacenamos contraseñas, documentos de identidad ni información financiera</strong>.
        </p>
        <p className="mb-6 leading-relaxed">
          Los únicos datos que pueden procesarse corresponden a:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-700">
          <li><strong>Datos de navegación técnica y registros de servidor:</strong> Direcciones IP anonimizadas, tipo de navegador, sistema operativo, páginas de referencia y tiempos de acceso, utilizados para la seguridad del servidor y la prevención de ataques informáticos.</li>
          <li><strong>Métricas de uso agregadas (Google Analytics 4):</strong> Si el usuario lo autoriza, estadísticas disociadas de visita sin identificar individualmente a ninguna persona.</li>
          <li><strong>Comunicaciones directas:</strong> Si decides escribirnos un correo electrónico a nuestro buzón de contacto, utilizaremos tu dirección exclusivamente para responder a tu consulta.</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">2. Publicidad Digital y Google AdSense</h2>
        <p className="mb-4 leading-relaxed">
          Pezcode se asocia con <strong>Google AdSense</strong> para mostrar anuncios que permiten sostener el mantenimiento técnico de la plataforma.
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-700">
          <li>Google y sus redes asociadas utilizan cookies y tecnologías identificadoras para publicar anuncios basados en visitas previas a este u otros sitios web.</li>
          <li>El usuario puede desactivar la personalización de anuncios accediendo directamente a la <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Configuración de Anuncios de Google</a> o a través de <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">www.aboutads.info</a>.</li>
          <li>Para más información sobre cómo Google procesa la información de sitios asociados, consulta <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Cómo utiliza Google la información de sitios web o aplicaciones que utilizan sus servicios</a>.</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">3. Marco Legal y Derechos del Usuario</h2>
        <p className="mb-4 leading-relaxed">
          Reconocemos y respetamos los derechos de los usuarios conforme a la normativa de protección de datos aplicable:
        </p>
        <div className="space-y-4 mb-6">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-1">Normativa Peruana (Ley N° 29733 y D.S. N° 016-2024-JUS):</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              En cumplimiento de los principios de transparencia y minimización de datos conforme a la Ley N° 29733 (Ley de Protección de Datos Personales) y su nuevo Reglamento aprobado mediante <strong>Decreto Supremo N° 016-2024-JUS</strong> (publicado el 30 de diciembre de 2024 y con entrada en vigor el 31 de marzo de 2025, que derogó el antiguo D.S. 003-2013-JUS), los usuarios pueden ejercer en cualquier momento sus derechos de <strong>Acceso, Rectificación, Cancelación y Oposición (ARCO)</strong> enviando una comunicación formal a nuestro correo electrónico de contacto. Esta declaración refleja nuestras buenas prácticas técnicas de privacidad y compromiso de transparencia, sin perjuicio de auditorías legales formales especializadas.
            </p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-1">Usuarios del Espacio Económico Europeo (EEE), Reino Unido y Suiza (RGPD / UK GDPR y TCF v2.4):</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Los usuarios tienen derecho a acceder a sus datos, solicitar su rectificación o supresión, limitar u oponerse a su tratamiento y retirar su consentimiento en cualquier momento sin efectos retroactivos. Conforme a las políticas de Google exigibles a partir de marzo de 2026, la entrega de publicidad para estas jurisdicciones requiere una Plataforma de Gestión del Consentimiento (CMP) certificada por Google que implemente el marco <strong>IAB Europe TCF v2.4</strong> (sucesor de TCF v2.2 y v2.3), configurable directamente desde la consola de Google AdSense (sección Privacidad y Mensajes).
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">4. Seguridad de la Información</h2>
        <p className="mb-6 leading-relaxed">
          Adoptamos medidas técnicas y organizativas para salvaguardar la integridad de nuestros sistemas, incluyendo cifrado HTTPS (TLS) en todas las conexiones y políticas de solo lectura en las bases de datos públicas.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">5. Contacto</h2>
        <p className="mb-2">
          Para formular preguntas, sugerencias o ejercer cualquiera de tus derechos de privacidad, puedes comunicarte directamente con nuestro equipo:
        </p>
        <p className="mb-6 text-slate-700">
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Sitio web:</strong> https://pezcode.me
        </p>
      </div>
    </div>
  );
}
