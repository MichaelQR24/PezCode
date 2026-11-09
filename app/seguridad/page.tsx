import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Seguridad, Calidad y Bienestar Animal | Pezcode',
  description: 'Compromiso de Pezcode con el bienestar de peces de agua dulce, rigor científico en parámetros, seguridad técnica y calidad de información.',
  alternates: {
    canonical: 'https://pezcode.me/seguridad',
  },
  openGraph: {
    title: 'Seguridad, Calidad y Bienestar Animal | Pezcode',
    description: 'Compromiso de Pezcode con el bienestar de peces de agua dulce, rigor científico en parámetros, seguridad técnica y calidad de información.',
    url: 'https://pezcode.me/seguridad',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seguridad, Calidad y Bienestar Animal | Pezcode',
    description: 'Compromiso de Pezcode con el bienestar de peces de agua dulce, rigor científico en parámetros, seguridad técnica y calidad de información.',
  },
};

export default function SeguridadCalidad() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Seguridad y Calidad</h1>

      <div className="prose prose-slate max-w-none">
        <p className="text-slate-600 mb-8">
          En Pezcode, nos comprometemos con la seguridad, calidad y bienestar animal en la acuariofilia.
          Nuestro contenido está basado en información científica precisa y prácticas responsables.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <h2 className="text-xl font-bold text-green-800 mb-4">Fuentes Confiables</h2>
            <ul className="text-green-700 space-y-2">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Información basada en fuentes científicas y académicas
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Consulta con expertos en acuariofilia y veterinarios
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Actualización regular de la información
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Revisión por profesionales del sector
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h2 className="text-xl font-bold text-blue-800 mb-4">Bienestar Animal</h2>
            <ul className="text-blue-700 space-y-2">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">✓</span>
                Promoción de prácticas responsables
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">✓</span>
                Cuidado ético y humano de peces
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">✓</span>
                Prevención de sufrimiento animal
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">✓</span>
                Educación para dueños responsables
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 mb-8">
          <h2 className="text-xl font-bold text-amber-800 mb-4">Advertencias Importantes</h2>
          <ul className="text-amber-700 space-y-3">
            <li className="flex items-start">
              <span className="text-amber-500 mr-2 font-bold">•</span>
              <strong>Consulta veterinaria:</strong> Siempre consulte con un veterinario especializado
              antes de tomar decisiones sobre la salud de sus peces
            </li>
            <li className="flex items-start">
              <span className="text-amber-500 mr-2 font-bold">•</span>
              <strong>Observación constante:</strong> Monitoree regularmente el comportamiento
              y apariencia de sus peces
            </li>
            <li className="flex items-start">
              <span className="text-amber-500 mr-2 font-bold">•</span>
              <strong>Condiciones ambientales:</strong> Mantenga parámetros de agua adecuados
              y estables en todo momento
            </li>
            <li className="flex items-start">
              <span className="text-amber-500 mr-2 font-bold">•</span>
              <strong>Compatibilidad:</strong> Investigue la compatibilidad antes de introducir
              nuevas especies al acuario
            </li>
          </ul>
        </div>

        <div className="bg-purple-50 p-6 rounded-xl border border-purple-200 mb-8">
          <h2 className="text-xl font-bold text-purple-800 mb-4">Nuestros Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-purple-600 mb-2">100%</div>
              <p className="text-purple-700">Contenido verificado</p>
            </div>
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-purple-600 mb-2">0%</div>
              <p className="text-purple-700">Consejos dañinos</p>
            </div>
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-purple-600 mb-2">24/7</div>
              <p className="text-purple-700">Compromiso con bienestar</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Política de Calidad</h2>
          <p className="text-slate-600 mb-4">
            En Pezcode, nos aseguramos de que toda la información que proporcionamos cumpla
            con altos estándares de calidad y precisión. Nuestro proceso incluye:
          </p>
          <ul className="text-slate-600 space-y-2">
            <li className="flex items-start">
              <span className="text-slate-400 mr-2">•</span>
              Revisión por expertos en acuariofilia
            </li>
            <li className="flex items-start">
              <span className="text-slate-400 mr-2">•</span>
              Actualización basada en nuevas investigaciones
            </li>
            <li className="flex items-start">
              <span className="text-slate-400 mr-2">•</span>
              Validación de prácticas seguras y éticas
            </li>
            <li className="flex items-start">
              <span className="text-slate-400 mr-2">•</span>
              Retroalimentación de la comunidad de acuaristas
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
