import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Política de Cookies - Pezcode',
  description: 'Información sobre cómo utilizamos las cookies y tecnologías similares en nuestro sitio web.',
  alternates: {
    canonical: 'https://pezcode.me/cookies',
  },
  openGraph: {
    title: 'Política de Cookies - Pezcode',
    description: 'Información sobre cómo utilizamos las cookies y tecnologías similares en nuestro sitio web.',
    url: 'https://pezcode.me/cookies',
    siteName: 'Pezcode',
    locale: 'es',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Política de Cookies - Pezcode',
    description: 'Información sobre cómo utilizamos las cookies y tecnologías similares en nuestro sitio web.',
  },
};

export default function PoliticaCookies() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Política de Cookies</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-6">
          <strong>Última actualización:</strong> 28 de enero de 2026
        </p>

        <p className="mb-6">
          En Pezcode, utilizamos cookies y tecnologías similares para mejorar tu
          experiencia en nuestro sitio web y proporcionarte contenido relevante.
          Esta Política de Cookies explica qué cookies utilizamos y cómo puedes
          gestionarlas. Al continuar navegando por este sitio, se entiende que
          aceptas el uso de cookies conforme a esta Política, salvo que configures
          tu navegador para rechazarlas.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">¿Qué son las cookies?</h2>

        <p className="mb-6">
          Una cookie es un pequeño archivo de texto que un sitio web coloca en tu
          navegador o disco duro. Las cookies son esenciales para facilitar la
          navegación y permitir que ciertas funciones del sitio web funcionen
          correctamente.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Tipos de cookies que utilizamos</h2>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">Cookies esenciales</h3>
        <p className="mb-4">
          Estas cookies son necesarias para que nuestro sitio web funcione correctamente.
          Permiten funciones básicas como la navegación y el acceso a áreas seguras del sitio.
          No puedes deshabilitar estas cookies en nuestro sitio web.
        </p>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">Cookies de análisis</h3>
        <p className="mb-4">
          Utilizamos herramientas de análisis como Google Analytics para comprender
          cómo los visitantes interactúan con nuestro sitio web. Estas cookies recopilan
          información como las páginas que visitas, el tiempo que pasas en el sitio
          y los enlaces en los que haces clic.
        </p>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">Cookies de publicidad</h3>
        <p className="mb-4">
          Si implementamos anuncios en nuestro sitio web, es posible que utilicemos
          cookies de terceros para mostrar anuncios relevantes para ti. Estas cookies
          también pueden utilizarse para limitar el número de veces que ves un anuncio
          y ayudar a medir la efectividad de las campañas publicitarias.
        </p>

        <h3 className="text-xl font-bold text-slate-700 mt-6 mb-3">Cookies de redes sociales</h3>
        <p className="mb-6">
          Nuestro sitio puede incluir botones de redes sociales que te permiten compartir
          contenido. Estas redes sociales pueden colocar cookies en tu dispositivo
          cuando las utilizas o visitas.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cookies de terceros</h2>

        <p className="mb-4">
          Además de nuestras cookies propias, utilizamos servicios de terceros que
          también colocan cookies en nuestro sitio web. Estos incluyen:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>
            <strong>Google Analytics</strong>: Para analizar el tráfico y mejorar la
            experiencia del usuario
          </li>
          <li>
            <strong>Google AdSense</strong>: Para mostrar anuncios relevantes
          </li>
          <li>
            <strong>Redes sociales</strong>: Para compartir contenido y funcionalidades
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cómo gestionar las cookies</h2>

        <p className="mb-4">
          Puedes controlar y gestionar las cookies de varias maneras:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>
            <strong>Configuración del navegador</strong>: La mayoría de los navegadores
            te permiten aceptar o rechazar cookies, o indicarte cuándo se está enviando
            una cookie.
          </li>
          <li>
            <strong>Herramientas de terceros</strong>: Puedes optar por no participar
            en servicios de análisis como Google Analytics.
          </li>
          <li>
            <strong>Configuración de publicidad</strong>: Puedes gestionar tus preferencias
            de publicidad en sitios como youradchoices.com o www.youronlinechoices.com
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Actualización de preferencias</h2>

        <p className="mb-6">
          Puedes revocar tu consentimiento para el uso de cookies en cualquier momento
          modificando la configuración de tu navegador. Ten en cuenta que deshabilitar
          ciertas cookies puede afectar la funcionalidad de nuestro sitio web.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Duración de las cookies</h2>

        <p className="mb-6">
          Las cookies que utilizamos pueden ser de sesión (se eliminan cuando cierras
          tu navegador) o persistentes (permanecen en tu dispositivo durante un período
          de tiempo determinado). La duración específica de cada cookie varía según
          su propósito.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cambios a esta Política</h2>

        <p className="mb-6">
          Podemos actualizar esta Política de Cookies periódicamente para reflejar
          cambios en las tecnologías que utilizamos o por razones legales o regulatorias.
          Te notificaremos cualquier cambio significativo en esta política.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>

        <p>
          Si tienes preguntas sobre esta Política de Cookies, puedes contactarnos en:
        </p>

        <p className="mt-2">
          <strong>Email:</strong> pezcodeall@gmail.com<br />
          <strong>Web:</strong> pezcode.me
        </p>
      </div>
    </div>
  );
}
