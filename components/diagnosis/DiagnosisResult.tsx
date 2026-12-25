import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { WATER_LINK, type Match } from '@/lib/diagnosis';
import ProblemSheet from './ProblemSheet';
import UrgencyTag from './UrgencyTag';

const OTHER_MATCHES = 3;

/** Paso 3: ficha del problema más parecido y otros posibles plegados. */
export default function DiagnosisResult({ matches }: { matches: readonly Match[] }) {
  const [first, ...others] = matches;
  if (!first) return null;
  return (
    <div data-testid="diagnosis-result" className="mt-5">
      <p className="border-l-4 border-[#245fc5] bg-[#eef4ff] px-4 py-3 text-slate-800 leading-relaxed">
        <strong>Antes de dar un medicamento, mide el agua.</strong> El amoniaco y los nitritos causan señales parecidas a las de muchas enfermedades. <Link href={WATER_LINK.href} className="font-bold text-[#1d4fa6] underline underline-offset-2">{WATER_LINK.label}</Link>
      </p>

      <article data-testid="main-match" className="mt-5 bg-white border border-slate-300 rounded-2xl overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 sm:px-6 py-4">
          <div>
            <p className="text-sm text-slate-600">Lo más parecido</p>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">{first.problem.name}</h3>
          </div>
          <UrgencyTag urgency={first.problem.urgency} />
        </header>
        <div className="p-4 sm:p-6"><ProblemSheet problem={first.problem} matched={first.matched} /></div>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="otros" className="mt-8">
          <h3 id="otros" className="text-xl font-black tracking-tight text-slate-900">Otros problemas con señales parecidas</h3>
          <p className="mt-1 text-slate-700">Ábrelos y compara antes de decidir.</p>
          <ul className="mt-3 bg-white border border-slate-300 rounded-2xl divide-y divide-slate-200">
            {others.slice(0, OTHER_MATCHES).map(({ problem, matched }) => (
              <li key={problem.id}>
                <details data-testid="other-match" className="group">
                  <summary className="px-4 sm:px-6 py-3 min-h-14 flex items-center gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex-1 min-w-0 flex flex-wrap items-center justify-between gap-2"><span className="font-bold text-slate-900 text-lg">{problem.name}</span><UrgencyTag urgency={problem.urgency} /></span>
                    <ChevronDown className="w-5 h-5 shrink-0 text-slate-600 group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="px-4 sm:px-6 pt-2 pb-6"><ProblemSheet problem={problem} matched={matched} /></div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
