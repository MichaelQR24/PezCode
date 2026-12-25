import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Contacto y Consultas de Acuariofilia | Pezcode',
  description: 'Ponte en contacto con el equipo de Pezcode para consultas sobre acuariofilia, fichas técnicas, herramientas o propuestas de colaboración.',
  alternates: {
    canonical: 'https://pezcode.me/contacto',
  },
  openGraph: {
    title: 'Contacto y Consultas de Acuariofilia | Pezcode',
    description: 'Ponte en contacto con el equipo de Pezcode para consultas sobre acuariofilia, fichas técnicas, herramientas o propuestas de colaboración.',
    url: 'https://pezcode.me/contacto',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contacto y Consultas de Acuariofilia | Pezcode',
    description: 'Ponte en contacto con el equipo de Pezcode para consultas sobre acuariofilia, fichas técnicas, herramientas o propuestas de colaboración.',
  },
};

export default function Contacto() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Breadcrumbs />
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Contacto</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-8">
          ¿Tienes alguna pregunta sobre nuestro contenido, necesitas información adicional
          o deseas colaborar con nosotros? Estamos aquí para ayudarte.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Información General</h2>
            <p className="text-slate-600 mb-2">
              <strong>Email:</strong> pezcodeall@gmail.com
            </p>
            <p className="text-slate-600">
              Para preguntas generales sobre nuestro contenido, sugerencias sobre qué te gustaría que agreguemos y solicitudes de más contenido y recursos educativos.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Asuntos Comerciales</h2>
            <p className="text-slate-600 mb-2">
              <strong>Email:</strong> pezcodeall@gmail.com
            </p>
            <p className="text-slate-600">
              ¿Quieres que tu negocio aparezca en nuestra página para publicitarlo, mostrando tus productos y tu ubicación?
              <br />
              <strong>Contáctame para más información.</strong>
            </p>

          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200 mb-8">
          <h2 className="text-xl font-bold text-blue-800 mb-4">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-slate-800">¿La información es precisa y actualizada?</h3>
              <p className="text-slate-600 mt-1">
                Sí, nuestra información se fundamenta en bases de datos zoológicas reconocidas,
                literatura científica y estándares técnicos de acuariofilia responsable,
                con un proceso de revisión y actualización permanente.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-slate-800">¿Ofrecen asesoría personalizada?</h3>
              <p className="text-slate-600 mt-1">
                Nuestro sitio proporciona información educativa general.
                Para asuntos específicos de salud animal, recomendamos
                consultar con un veterinario especializado.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 p-6 rounded-xl border border-amber-200">
          <h2 className="text-xl font-bold text-amber-800 mb-4">Advertencia Importante</h2>
          <p className="text-amber-700">
            La información proporcionada en este sitio es para fines educativos únicamente.
            No ofrecemos diagnósticos médicos ni recomendaciones profesionales.
            Siempre consulte con un veterinario especializado antes de tomar decisiones
            importantes sobre el cuidado de sus peces.
          </p>
        </div>
      </div>
    </div>
  );
}
