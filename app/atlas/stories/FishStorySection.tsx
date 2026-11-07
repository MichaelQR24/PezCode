import { BookOpen, Lightbulb } from 'lucide-react';
import { fishStories } from './data';

interface FishStorySectionProps {
  fishId: string;
}

/** Contenido literario ficticio, separado de la ficha taxonómica. */
export function FishStorySection({ fishId }: FishStorySectionProps) {
  const story = fishStories[fishId];
  if (!story) return null;

  return (
    <section
      id="detras-del-cristal"
      aria-labelledby="detras-del-cristal-titulo"
      className="my-10 scroll-mt-24 overflow-hidden rounded-3xl border border-indigo-200 bg-white/95 shadow-lg"
    >
      <div className="border-b border-indigo-100 bg-gradient-to-r from-slate-900 to-indigo-900 p-6 text-white sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">
          <BookOpen aria-hidden="true" size={18} />
          <span>Detrás del cristal</span>
        </div>
        <h2 id="detras-del-cristal-titulo" className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
          {story.title}
        </h2>
        <p className="mt-2 text-sm text-indigo-100">Un relato para descubrir otra forma de mirar el acuario.</p>
      </div>

      <div className="space-y-5 px-5 py-7 text-base leading-8 text-slate-800 sm:px-8">
        {story.paras.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="mx-5 mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:mx-8 sm:p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-emerald-950">
          <Lightbulb aria-hidden="true" size={20} />
          Lo que queda detrás de la historia
        </h3>
        <p className="mt-3 text-sm leading-7 text-emerald-950">{story.lesson}</p>
      </div>

      <p className="mx-5 mb-7 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-600 sm:mx-8">
        {story.disclosure}
      </p>
    </section>
  );
}
