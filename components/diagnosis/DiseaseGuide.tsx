import { ChevronDown } from 'lucide-react';
import { PROBLEM_KINDS, PROBLEMS, type Problem } from '@/lib/diagnosis';
import ProblemSheet from './ProblemSheet';
import SymptomImage from './SymptomImage';
import UrgencyTag from './UrgencyTag';

function DiseaseRow({ problem }: { problem: Problem }) {
  return (
    <li>
      <details className="group" data-testid="disease">
        <summary className="px-3 sm:px-5 py-3 flex items-center gap-3 sm:gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-slate-50">
          <span className="w-24 sm:w-32 shrink-0 rounded-lg overflow-hidden"><SymptomImage sign={problem.typical[0]} /></span>
          <span className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <span className="min-w-0">
              <strong className="block text-slate-900 sm:text-lg leading-tight">{problem.name}</strong>
              <span className="block mt-0.5 text-sm text-slate-600 leading-snug">{problem.agent}</span>
            </span>
            <span className="shrink-0"><UrgencyTag urgency={problem.urgency} /></span>
          </span>
          <ChevronDown className="w-5 h-5 shrink-0 text-slate-600 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <div className="px-3 sm:px-5 pt-3 pb-6"><ProblemSheet problem={problem} /></div>
      </details>
    </li>
  );
}

/** Todas las fichas agrupadas por causa, visibles también sin JavaScript. */
export default function DiseaseGuide() {
  return (
    <div className="mt-6 space-y-8">
      {PROBLEM_KINDS.map((kind) => (
        <section key={kind.id} aria-labelledby={`grupo-${kind.id}`}>
          <h3 id={`grupo-${kind.id}`} className="text-xl font-bold text-slate-900">{kind.label}</h3>
          <p className="mt-1 text-slate-700">{kind.help}</p>
          <ul className="mt-3 bg-white border border-slate-300 rounded-2xl divide-y divide-slate-200 overflow-clip">
            {PROBLEMS.filter((problem) => problem.kind === kind.id).map((problem) => <DiseaseRow key={problem.id} problem={problem} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
