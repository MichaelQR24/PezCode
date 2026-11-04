import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Página no encontrada - Pezcode',
  description: 'La página que buscas no existe o ha sido movida.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 text-blue-600 font-black text-2xl mb-6 shadow-inner">
        404
      </div>
      <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
        Página no encontrada
      </h1>
      <p className="text-base md:text-lg text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
        El recurso que buscas no está disponible o ha cambiado de dirección en nuestra enciclopedia técnica.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all"
      >
        <span>Volver a la portada</span>
      </Link>
    </div>
  );
}

