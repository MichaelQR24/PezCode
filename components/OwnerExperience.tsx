import Link from 'next/link';
import { OWNER_EXPERIENCE } from '@/lib/ownerExperience';

export default function OwnerExperience({ speciesId }: { speciesId: string }) {
  const experience = OWNER_EXPERIENCE[speciesId];
  if (!experience) return null;

  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="mb-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 scroll-mt-24">
      <h2 id="experiencia-titulo" className="text-2xl md:text-3xl font-bold text-slate-900">Mi experiencia con este pez</h2>
      <p className="mt-1 text-slate-600">
        Por Michael, creador de Pezcode. <Link href="/sobre-nosotros" className="text-blue-700 underline underline-offset-2">Conoce su historia</Link>
      </p>
      <div className="mt-4 max-w-3xl space-y-3 text-base md:text-lg text-slate-700 leading-relaxed">
        {experience.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className="mt-5 max-w-3xl border-t border-slate-200 pt-4 text-slate-700">
        <strong className="text-slate-900">Nota de la ficha:</strong> {experience.note}{' '}
        <Link href={experience.guide.href} className="font-bold text-blue-700 underline underline-offset-2">{experience.guide.label}</Link>
      </p>
    </section>
  );
}
