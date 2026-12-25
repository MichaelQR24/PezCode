import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getSignLabel, type Contagion, type Problem, type SignId } from '@/lib/diagnosis';
import SymptomImage from './SymptomImage';

const CONTAGION_LABEL: Record<Contagion, string> = { si: 'Sí', no: 'No', depende: 'Depende' };
const ROW = 'py-3 sm:grid sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4';
const TERM = 'font-bold text-slate-900';
const TEXT = 'mt-0.5 sm:mt-0 text-slate-700 leading-relaxed';
const HEADING = 'text-lg font-bold text-slate-900';

interface ProblemSheetProps {
  problem: Problem;
  /** Señales elegidas por el usuario que coinciden con este problema. */
  matched?: readonly SignId[];
}

/** Ficha de un problema: qué es, causa, señales, contagio, qué hacer y prevención. */
export default function ProblemSheet({ problem, matched = [] }: ProblemSheetProps) {
  const photo = matched[0] ?? problem.typical[0];
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8 lg:items-start">
      <figure className="lg:order-2 lg:sticky lg:top-24">
        <div className="rounded-xl overflow-hidden border border-slate-200"><SymptomImage sign={photo} size="sheet" /></div>
        <figcaption className="mt-2 text-sm text-slate-600">{getSignLabel(photo)}. Imagen ilustrativa creada con IA.</figcaption>
      </figure>

      <div className="mt-5 lg:mt-0 min-w-0">
        <p className="text-slate-800 sm:text-lg leading-relaxed">{problem.what}</p>
        <dl className="mt-4 border-y border-slate-200 divide-y divide-slate-200">
          <div className={ROW}><dt className={TERM}>Agente o causa</dt><dd className={TEXT}>{problem.agent}</dd></div>
          <div className={ROW}><dt className={TERM}>Por qué aparece</dt><dd className={TEXT}>{problem.cause}</dd></div>
          <div className={ROW}>
            <dt className={TERM}>Señales</dt>
            <dd className={TEXT}>
              <ul className="space-y-1">
                {[...problem.typical, ...problem.possible].map((sign) => {
                  const isMatch = matched.includes(sign);
                  return (
                    <li key={sign} className={`flex gap-2 ${isMatch ? 'font-bold text-slate-900' : ''}`}>
                      {isMatch
                        ? <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-700" aria-label="Lo has elegido:" />
                        : <span className="w-5 shrink-0 text-center text-slate-500" aria-hidden="true">•</span>}
                      <span>{getSignLabel(sign)}{problem.possible.includes(sign) && <span className="font-normal text-slate-600"> (no siempre)</span>}</span>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
          <div className={ROW}><dt className={TERM}>¿Se contagia?</dt><dd className={TEXT}><strong className="text-slate-900">{CONTAGION_LABEL[problem.contagion.level]}.</strong> {problem.contagion.text}</dd></div>
        </dl>

        <h4 className={`mt-6 ${HEADING}`}>Qué hacer</h4>
        <ol className="mt-3 space-y-3">
          {problem.steps.map((step, index) => (
            <li key={step} className="flex gap-3 text-slate-800 leading-relaxed">
              <span className="w-7 h-7 rounded-full bg-[#245fc5] text-white text-sm font-bold flex items-center justify-center shrink-0" aria-hidden="true">{index + 1}</span>{step}
            </li>
          ))}
        </ol>
        {problem.avoid && <p className="mt-4 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-slate-800 leading-relaxed"><strong>Ten en cuenta:</strong> {problem.avoid}</p>}

        <h4 className={`mt-6 ${HEADING}`}>Cómo prevenirlo</h4>
        <ul className="mt-2 list-disc pl-5 space-y-1.5 text-slate-700 leading-relaxed">
          {problem.prevention.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <Link href={problem.link.href} className="mt-4 inline-flex items-center gap-1.5 min-h-11 font-bold text-[#245fc5] underline underline-offset-4">{problem.link.label}<ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
