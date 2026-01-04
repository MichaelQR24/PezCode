import { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import { articlesDatabase } from './articlesData';

export const metadata: Metadata = {
  metadataBase: new URL('https://pezcode.me'),
  title: 'Biblioteca de Acuariofilia - Aprende | Pezcode',
  description: 'Explora nuestra colección completa de guías técnicas sobre acuariofilia, desde el ciclado hasta la filtración avanzada.',
  openGraph: {
    title: 'Biblioteca de Acuariofilia - Pezcode',
    description: 'Recursos gratuitos y guías técnicas para acuaristas de todos los niveles.',
    url: 'https://pezcode.me/aprende',
    siteName: 'Pezcode',
    locale: 'es_ES',
    type: 'website',
  },
};

export default function AprendePage() {
  return (
    <div className="relative min-h-screen py-16 px-4 selection:bg-pink-100 overflow-x-hidden">
      <WaterBackground />

      <div className="max-w-6xl mx-auto relative z-10">
        <Breadcrumbs />

        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-5 bg-pink-100 rounded-[2rem] mb-6 shadow-inner">
            <BookOpen size={48} className="text-pink-600" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Biblioteca de <br className="hidden md:block" />
            <span className="text-pink-600">Acuariofilia</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Domina el arte de los ecosistemas acuáticos con nuestras guías técnicas desarrolladas por expertos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesDatabase.map((article) => (
            <Link
              key={article.id}
              href={`/aprende/${article.id}`}
              className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl hover:shadow-pink-200/20 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-pink-50 rounded-2xl text-pink-600 group-hover:bg-pink-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  <BookOpen size={28} />
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${article.tagColor}`}>
                  {article.tag}
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight group-hover:text-pink-600 transition-colors">
                {article.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed mb-8 grow font-medium">
                {article.excerpt}
              </p>

              <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                <span className="text-slate-400 text-xs flex items-center gap-1.5 font-bold">
                  <Clock size={14} />
                  {article.readTime}
                </span>
                <span className="text-pink-600 font-black text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                  LEER GUÍA
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* MÁS CONTENIDO PROXIMAMENTE */}
        <div className="mt-20 p-12 rounded-[3.5rem] bg-slate-900 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <BookOpen size={180} className="text-white" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-white mb-4">Estamos expandiendo nuestra biblioteca</h2>
            <p className="text-slate-400 max-w-xl mx-auto mb-0 leading-relaxed">
              Próximamente añadiremos nuevas guías sobre paisajismo acuático avanzado, genética de cíclidos y sistemas de filtración industrial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
