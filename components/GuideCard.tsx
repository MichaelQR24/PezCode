import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { GuideSummary } from '@/lib/guides';

const LEVEL_COLOR: Record<GuideSummary['level'], string> = {
  Principiante: 'bg-emerald-50 text-emerald-800',
  Intermedio: 'bg-blue-50 text-blue-800',
  Avanzado: 'bg-amber-50 text-amber-900',
};

/** Tarjeta de una guía: toda la tarjeta es el enlace. */
export default function GuideCard({ guide, headingLevel: Heading = 'h3' }: { guide: GuideSummary; headingLevel?: 'h3' | 'h4' }) {
  return (
    <Link
      href={`/aprende/${guide.id}`}
      data-testid={`guide-card-${guide.id}`}
      className="group bg-white border border-[#dce4ef] hover:border-[#9bbce9] rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(19,40,74,0.04)] hover:-translate-y-0.5 transition-all flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <Image src={guide.image.src} alt="" fill sizes="(max-width: 640px) 100vw, 420px" className="object-cover" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs mb-2.5">
          <span className={`px-2.5 py-1 rounded-full font-bold ${LEVEL_COLOR[guide.level]}`}>{guide.level}</span>
          <span className="inline-flex items-center gap-1 text-slate-600">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.minutes} min
          </span>
        </div>
        <Heading className="text-lg font-black text-slate-900 tracking-tight leading-snug">{guide.title}</Heading>
        <p className="mt-1.5 mb-4 text-sm text-slate-600 leading-relaxed">{guide.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#245fc5]">
          Leer guía
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
