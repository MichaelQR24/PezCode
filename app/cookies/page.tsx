import { Metadata } from 'next';
import CookiePreferencesButton from '@/components/CookiePreferencesButton';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Política de Cookies y Privacidad Web | Pezcode',
  description: 'Información sobre el uso de cookies técnicas y de analítica en Pezcode, configuración del consentimiento y respeto a la privacidad del usuario.',
  alternates: {
    canonical: 'https://pezcode.me/cookies',
  },
  openGraph: {
    title: 'Política de Cookies y Privacidad Web | Pezcode',
    description: 'Información sobre el uso de cookies técnicas y de analítica en Pezcode, configuración del consentimiento y respeto a la privacidad del usuario.',
    url: 'https://pezcode.me/cookies',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Política de Cookies y Privacidad Web | Pezcode',
    description: 'Información sobre el uso de cookies técnicas y de analítica en Pezcode, configuración del consentimiento y respeto a la privacidad del usuario.',
  },
};

export default function PoliticaCookies() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Política de Cookies</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 2 de noviembre de 2026
        </p>

        <p className="mb-6 leading-relaxed">
          En Pezcode estamos comprometidos con la transparencia y el respeto a tu privacidad digital. Esta Política de Cookies explica de manera clara qué son las cookies, cuáles se emplean en nuestro sitio web, para qué finalidades y cómo puedes otorgar, denegar o revocar tu consentimiento en cualquier momento.
        </p>

        <div className="my-8 p-6 bg-blue-50 border border-blue-200 rounded-2xl not-prose">
          <h2 className="text-lg font-bold text-blue-900 mb-2">Panel Interactivo de Consentimiento</h2>
          <p className="text-sm text-blue-800 mb-4 leading-relaxed">
            Puedes comprobar o modificar tus elecciones de cookies de análisis y publicidad sin necesidad de acceder a los ajustes de tu navegador:
          </p>
          <CookiePreferencesButton
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all shadow-md shadow-blue-900/20 cursor-pointer"
            label="Abrir panel de preferencias de cookies"
          />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Principio de Consentimiento Expreso y Modo Avanzado</h2>
        <p className="mb-4 leading-relaxed">
          En Pezcode no asumimos que el mero desplazamiento o la continuidad en la navegación constituyan una autorización tácita. Conforme a las directrices de la Ley N° 29733 y su nuevo Reglamento aprobado mediante el <strong>Decreto Supremo N° 016-2024-JUS</strong> (vigente desde el 31 de marzo de 2025), así como las directivas internacionales de privacidad digital, las cookies no esenciales se mantienen bloqueadas por defecto hasta que el usuario manifieste una elección positiva y explícita.
        </p>
        <p className="mb-6 leading-relaxed">
          Técnicamente, implementamos el <strong>Modo Avanzado de Consentimiento (Google Consent Mode v2)</strong>: antes de que cualquier script externo se ejecute, el navegador establece el estado de almacenamiento analítico y publicitario como denegado (<code className="bg-slate-100 px-1 py-0.5 rounded text-xs">&apos;denied&apos;</code>). En este estado, no se leen ni escriben cookies con fines analíticos o publicitarios personales; únicamente se transmiten pings técnicos sin cookies disociados para modelado agregado. Si el usuario decide aceptar las categorías correspondientes, el estado se actualiza en tiempo real a concedido (<code className="bg-slate-100 px-1 py-0.5 rounded text-xs">&apos;granted&apos;</code>).
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">¿Qué son las cookies?</h2>
        <p className="mb-6 leading-relaxed">
          Una cookie es un pequeño archivo de texto que un sitio web descarga en tu navegador al acceder a determinadas páginas. Permite almacenar y recuperar información técnica para garantizar la estabilidad del servicio, recordar opciones de navegación y, con tu autorización previa, generar estadísticas o presentar anuncios pertinentes.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Categorías de Cookies Utilizadas</h2>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">1. Cookies Técnicas y Esenciales (Obligatorias)</h3>
        <p className="mb-4 leading-relaxed">
          Son indispensables para la navegación y la provisión de las funciones solicitadas por el usuario. Permiten recordar si has aceptado o rechazado las cookies (clave local <code className="bg-slate-100 px-1 py-0.5 rounded text-xs">pezcode-cookie-consent</code>) y mantener la seguridad e integridad del servidor. No recaban datos de identificación personal y no requieren consentimiento previo para su funcionamiento.
        </p>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">2. Cookies de Análisis Estadístico (Opcionales)</h3>
        <p className="mb-4 leading-relaxed">
          Utilizamos <strong>Google Analytics 4 (GA4)</strong> para comprender cómo se utiliza Pezcode, identificar qué calculadoras o fichas técnicas resultan más útiles y resolver posibles errores de carga. GA4 anonimiza las direcciones IP por defecto. Estas cookies solo se activan si seleccionas &quot;Aceptar todo&quot; o habilitas la casilla &quot;Analíticas&quot; en nuestro panel de configuración.
        </p>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">3. Cookies de Publicidad (Opcionales)</h3>
        <p className="mb-4 leading-relaxed">
          Para financiar el desarrollo y mantener el acceso abierto y gratuito a nuestra enciclopedia acuariófila, integramos <strong>Google AdSense</strong>. Si otorgas tu consentimiento, Google y sus proveedores certificados pueden emplear cookies para mostrar anuncios contextuales o personalizados y limitar la frecuencia con la que se repite un mismo anuncio.
        </p>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mb-6">
          <h4 className="font-bold text-slate-800 mb-2">Tráfico procedente del Espacio Económico Europeo (EEE), Reino Unido y Suiza (TCF v2.4):</h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            De acuerdo con la Política de Consentimiento de Usuarios de la UE de Google y las normativas europeas (RGPD / ePrivacy), a partir de marzo de 2026 la difusión de anuncios dirigidos a estas regiones exige la interoperabilidad obligatoria con Plataformas de Gestión del Consentimiento (CMP) certificadas por Google bajo el marco <strong>IAB Europe TCF v2.4</strong> (actualización que rige las especificaciones técnicas y de políticas de IAB Europe, sucediendo a TCF v2.2 y v2.3).
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            <em>Nota sobre interoperabilidad:</em> El banner propio de Pezcode opera gestionando de forma universal las señales técnicas de Google Consent Mode v2. Para usuarios bajo el régimen de la UE/Reino Unido, la plataforma se integra con la CMP nativa y certificada de Google AdSense (sección <em>Privacidad y mensajes</em> / Funding Choices), asegurando que las cadenas de consentimiento TCF v2.4 sean emitidas conforme a las políticas sin duplicar de manera contradictoria las decisiones del visitante.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Gestión y Revocación del Consentimiento</h2>
        <p className="mb-4 leading-relaxed">
          Puedes revocar o modificar tu consentimiento en cualquier momento mediante los siguientes canales:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-700">
          <li>
            <strong>Panel interno de Pezcode:</strong> Haciendo clic en el botón interactivo de esta página o en el enlace permanente &quot;Preferencias de Cookies&quot; situado al pie de todas nuestras páginas.
          </li>
          <li>
            <strong>Configuración de tu navegador:</strong> Puedes configurar tu navegador (Chrome, Firefox, Safari, Edge) para bloquear o eliminar las cookies instaladas. Consulta la sección de ayuda de tu navegador para conocer el procedimiento.
          </li>
          <li>
            <strong>Herramientas de exclusión publicitaria de la industria:</strong>
            <ul className="list-circle pl-6 mt-2 space-y-1">
              <li>Configuración de anuncios de Google: <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">adssettings.google.com</a></li>
              <li>Alianza Europea de Publicidad Digital Interactiva (EDAA): <a href="https://www.youronlinechoices.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">youronlinechoices.com</a></li>
              <li>Network Advertising Initiative (NAI): <a href="https://optout.networkadvertising.org" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">optout.networkadvertising.org</a></li>
            </ul>
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>
        <p className="mb-2">
          Si tienes dudas o inquietudes sobre cómo gestionamos las cookies o la privacidad en Pezcode, puedes escribirnos a:
        </p>
        <p className="mb-6 text-slate-700">
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Sitio web:</strong> https://pezcode.me
        </p>
      </div>
    </div>
  );
}
