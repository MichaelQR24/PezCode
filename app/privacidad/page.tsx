import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pezcode.com'),
  title: 'Política de Privacidad - Pezcode',
  description: 'Detalles sobre cómo recopilamos, usamos y protegemos tus datos personales en Pezcode.',
  openGraph: {
    title: 'Política de Privacidad - Pezcode',
    description: 'Detalles sobre cómo recopilamos, usamos y protegemos tus datos personales en Pezcode.',
    url: 'https://www.pezcode.com/privacidad',
    siteName: 'Pezcode',
    locale: 'es_ES',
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
          <strong>Última actualización:</strong> 21 de diciembre de 2025
        </p>

        <p className="mb-6">
          En Pezcode, nos comprometemos a proteger tu privacidad y a manejar responsablemente 
          cualquier información personal que recopilemos a través de nuestro sitio web. 
          Esta Política de Privacidad explica cómo recopilamos, usamos y protegemos tu información.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Información que Recopilamos</h2>
        
        <p className="mb-4">
          No recopilamos información personal directamente a través de nuestro sitio web. 
          Sin embargo, es posible que recopilemos información indirectamente a través de:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Herramientas de análisis web como Google Analytics</li>
          <li>Cookies y tecnologías similares</li>
          <li>Proveedores de anuncios como Google AdSense</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cookies y Tecnologías Similares</h2>
        
        <p className="mb-4">
          Utilizamos cookies y tecnologías similares para mejorar la experiencia del usuario 
          y personalizar el contenido. Las cookies que utilizamos incluyen:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Cookies esenciales para el funcionamiento del sitio</li>
          <li>Cookies de análisis para entender cómo usan el sitio los usuarios</li>
          <li>Cookies de publicidad para mostrar anuncios relevantes</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Uso de la Información</h2>
        
        <p className="mb-4">
          La información que recopilamos se utiliza para:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Mejorar la funcionalidad y contenido del sitio</li>
          <li>Entender cómo los usuarios interactúan con nuestro contenido</li>
          <li>Personalizar la experiencia del usuario</li>
          <li>Mostrar anuncios relevantes (si se implementa publicidad)</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Terceros y Servicios</h2>
        
        <p className="mb-4">
          Podemos utilizar servicios de terceros que recopilan información para analizar 
          el tráfico del sitio. Estos servicios incluyen:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Google Analytics</li>
          <li>Google AdSense</li>
          <li>Proveedores de hosting y servicios de terceros</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Compartir Información</h2>
        
        <p className="mb-6">
          No vendemos, comercializamos ni alquilamos información personal de usuarios 
          a terceros. La información que compartimos se limita a proveedores de servicios 
          que nos ayudan a operar nuestro sitio, llevar a cabo nuestros servicios, o 
          servir a nuestros usuarios, siempre bajo acuerdos de confidencialidad.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Seguridad de la Información</h2>
        
        <p className="mb-6">
          Implementamos medidas de seguridad adecuadas para proteger contra el acceso 
          no autorizado, alteración, divulgación o destrucción de la información personal.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Derechos del Usuario</h2>
        
        <p className="mb-4">
          Tienes derecho a:
        </p>

        <ul className="list-disc pl-6 mb-6 space-y-2">
          <li>Solicitar acceso a la información personal que tenemos sobre ti</li>
          <li>Solicitar la corrección de información inexacta</li>
          <li>Solicitar la eliminación de tu información personal</li>
          <li>Objetar al procesamiento de tu información personal</li>
          <li>Retirar tu consentimiento en cualquier momento</li>
        </ul>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Cambios a Esta Política</h2>
        
        <p className="mb-6">
          Podemos actualizar esta Política de Privacidad periódicamente. Los cambios 
          entrarán en vigencia inmediatamente después de su publicación en el sitio. 
          Te recomendamos revisar esta política regularmente para mantenerse informado.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Contacto</h2>
        
        <p className="mb-6">
          Si tienes preguntas sobre esta Política de Privacidad, puedes contactarnos en:
        </p>

        <p className="mb-6">
          <strong>Email:</strong> privacy@pezcode.com<br />
          <strong>Web:</strong> pezcode.com
        </p>
      </div>
    </div>
  );
}