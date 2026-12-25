import Link from 'next/link';
import { AlertTriangle, ArrowRight, Check, Clock, Eye, type LucideIcon } from 'lucide-react';
import { getSignLabel, WATER_LINK, type Match, type SignId, type Urgency } from '@/lib/diagnosis';
import FishDrawing from './FishDrawing';

const OTHER_MATCHES = 3;

const URGENCY_STYLE: Record<Urgency, { label: string; Icon: LucideIcon; box: string }> = {
  hoy: { label: 'Actúa hoy', Icon: AlertTriangle, box: 'bg-red-50 border-red-300 text-red-900' },
  pronto: { label: 'Actúa en estos días', Icon: Clock, box: 'bg-amber-50 border-amber-300 text-amber-950' },
  observa: { label: 'Obsérvalo con calma', Icon: Eye, box: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
};

function UrgencyTag({ urgency }: { urgency: Urgency }) {
  const { label, Icon, box } = URGENCY_STYLE[urgency];
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-bold ${box}`}><Icon className="w-4 h-4" aria-hidden="true" />{label}</span>;
}

function ProblemBody({ match }: { match: Match }) {
  const { problem, matched } = match;
  return (
    <>
      <p className="mt-2 text-slate-800 sm:text-lg leading-relaxed">{problem.what}</p>
      <ul aria-label="Señales que coinciden" className="mt-3 space-y-1 text-slate-800">
        {matched.map((sign) => <li key={sign} className="flex gap-2"><Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />{getSignLabel(sign)}</li>)}
      </ul>
      <h4 className="mt-5 font-black text-slate-900">Qué hacer</h4>
      <ol className="mt-2 space-y-3">
        {problem.steps.map((step, index) => (
          <li key={step} className="flex gap-3 text-slate-800 leading-relaxed">
            <span className="w-7 h-7 rounded-full bg-[#245fc5] text-white text-sm font-black flex items-center justify-center shrink-0" aria-hidden="true">{index + 1}</span>{step}
          </li>
        ))}
      </ol>
      {problem.avoid && <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-slate-800 leading-relaxed"><strong>Ten en cuenta:</strong> {problem.avoid}</p>}
      <Link href={problem.link.href} className="mt-4 inline-flex items-center gap-1.5 min-h-11 font-bold text-[#245fc5] underline underline-offset-4">{problem.link.label}<ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
    </>
  );
}

/** Paso 3: el problema más parecido, con lo que hay que hacer, y otros posibles plegados. */
export default function DiagnosisResult({ signs, matches }: { signs: readonly SignId[]; matches: readonly Match[] }) {
  const [first, ...others] = matches;
  if (!first) return null;
  return (
    <div data-testid="diagnosis-result" className="mt-4">
      <section className="rounded-3xl border border-sky-300 bg-sky-50 p-4 sm:p-5 text-sky-950 leading-relaxed">
        <h3 className="font-black text-lg">Antes de comprar nada, mira el agua</h3>
        <p className="mt-1">Muchos peces enferman por el agua. Mide amoniaco y nitritos con un test y mira la temperatura. <Link href={WATER_LINK.href} className="font-bold underline underline-offset-2">{WATER_LINK.label}</Link></p>
      </section>

      <article data-testid="main-match" className="mt-4 bg-white border-2 border-[#245fc5] rounded-3xl p-4 sm:p-6 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8 lg:items-start">
        <div>
          <UrgencyTag urgency={first.problem.urgency} />
          <h3 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">{first.problem.name}</h3>
          <ProblemBody match={first} />
        </div>
        <figure className="mt-5 lg:mt-0">
          <div className="rounded-2xl overflow-hidden border border-[#dce4ef]"><FishDrawing signs={signs} label="Dibujo de tu pez con lo que has elegido" /></div>
          <figcaption className="mt-2 text-sm text-slate-600">Dibujo de lo que elegiste. No es una foto real.</figcaption>
        </figure>
      </article>

      {others.length > 0 && (
        <section aria-labelledby="otros" className="mt-6">
          <h3 id="otros" className="text-xl font-black tracking-tight text-slate-900">También podría ser</h3>
          <ul className="mt-3 space-y-3">
            {others.slice(0, OTHER_MATCHES).map((match) => (
              <li key={match.problem.id}>
                <details data-testid="other-match" className="bg-white border border-[#dce4ef] rounded-2xl px-4 sm:px-5">
                  <summary className="py-3 flex flex-wrap items-center justify-between gap-2 cursor-pointer">
                    <span className="font-bold text-slate-900 text-lg">{match.problem.name}</span>
                    <UrgencyTag urgency={match.problem.urgency} />
                  </summary>
                  <div className="pb-5"><ProblemBody match={match} /></div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
