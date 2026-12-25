import SpeciesPicture from '@/components/SpeciesPicture';
import { evaluateCompatibility } from '@/lib/compatibility';
import type { ExplorerFish } from './explorerTypes';
import { STATUS_STYLE } from './statusStyle';

const EXAMPLES: readonly (readonly [string, string])[] = [
  ['betta', 'guppy'], ['betta', 'cory'], ['goldfish', 'neon-tetra'], ['guppy', 'platy'], ['escalar', 'neon-tetra'], ['neon-tetra', 'cory'],
];

interface PairExamplesProps { species: readonly ExplorerFish[]; onChoose: (fish: string, mate: string) => void }

/** Parejas de ejemplo con su respuesta; al tocarlas se abre la explicación. */
export default function PairExamples({ species, onChoose }: PairExamplesProps) {
  const pairs = EXAMPLES.flatMap(([first, second]) => {
    const a = species.find((fish) => fish.slug === first);
    const b = species.find((fish) => fish.slug === second);
    return a && b ? [{ a, b, result: evaluateCompatibility(a, b) }] : [];
  });
  return (
    <section aria-labelledby="ejemplos" className="mt-12">
      <h2 id="ejemplos" className="text-2xl font-black tracking-tight text-slate-900">¿Sin ideas? Mira estas parejas</h2>
      <p className="mt-1 text-slate-700">Toca una para ver por qué sí o por qué no.</p>
      <ul data-testid="pair-examples" className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {pairs.map(({ a, b, result }) => {
          const { Icon, iconClass, box, verdict } = STATUS_STYLE[result.score];
          return (
            <li key={`${a.slug}-${b.slug}`}>
              <button type="button" onClick={() => onChoose(a.slug, b.slug)}
                className="w-full h-full rounded-2xl overflow-hidden border-2 border-[#dce4ef] hover:border-[#245fc5] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <span className="grid grid-cols-2 gap-0.5">
                  {[a, b].map((fish) => <SpeciesPicture key={fish.slug} speciesId={fish.slug} speciesName={fish.commonName} preset="card" aspectClass="aspect-[4/3]" />)}
                </span>
                <span className="block px-3 pt-2.5 font-bold text-slate-900">{a.commonName} y {b.commonName}</span>
                <span className={`m-3 mt-2 flex items-start gap-2 rounded-xl border px-3 py-2 text-sm leading-snug ${box}`}>
                  <Icon className={`w-5 h-5 shrink-0 ${iconClass}`} aria-hidden="true" />
                  <span><strong className="block">{verdict}</strong>{result.details[result.mainFactor].short}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
