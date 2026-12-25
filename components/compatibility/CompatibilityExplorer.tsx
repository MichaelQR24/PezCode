'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { evaluateCompatibility } from '@/lib/compatibility';
import type { ExplorerFish, Mate } from './explorerTypes';
import FishStep from './FishStep';
import MateStep from './MateStep';
import PairExamples from './PairExamples';
import PairResult from './PairResult';

const STEP_NAMES = ['Tu pez', 'Su compañero', 'Resultado'] as const;

interface Choice { fish: string | null; mate: string | null }
const NOTHING: Choice = { fish: null, mate: null };

/** Recorrido de tres pantallas: tu pez, su compañero y el resultado. Solo se muestra una cada vez. */
export default function CompatibilityExplorer({ species }: { species: readonly ExplorerFish[] }) {
  const [choice, setChoice] = useState<Choice>(NOTHING);
  const topRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  /** Solo se mueve la página cuando el usuario cambia de pantalla, no al abrirla. */
  const shouldMove = useRef(false);

  const fish = species.find((item) => item.slug === choice.fish) ?? null;
  const mates: Mate[] = fish
    ? species.filter((item) => item !== fish).map((item) => ({ fish: item, result: evaluateCompatibility(fish, item) }))
    : [];
  const mate = mates.find((item) => item.fish.slug === choice.mate) ?? null;
  const step = !fish ? 0 : !mate ? 1 : 2;

  // La página es estática: la pareja de la dirección (?pez=betta&con=cory) se lee en el navegador.
  // Así también funcionan los enlaces compartidos y el botón «Atrás».
  useEffect(() => {
    const readAddress = () => {
      const params = new URLSearchParams(window.location.search);
      setChoice({ fish: params.get('pez'), mate: params.get('con') });
    };
    readAddress();
    window.addEventListener('popstate', readAddress);
    return () => window.removeEventListener('popstate', readAddress);
  }, []);

  useEffect(() => {
    if (!shouldMove.current) return;
    shouldMove.current = false;
    topRef.current?.scrollIntoView({ block: 'start' });
    titleRef.current?.focus({ preventScroll: true });
  }, [choice]);

  const goTo = (next: Choice) => {
    const params = [next.fish && `pez=${next.fish}`, next.mate && `con=${next.mate}`].filter(Boolean).join('&');
    window.history.pushState(null, '', params ? `/compatibilidad?${params}` : '/compatibilidad');
    shouldMove.current = true;
    setChoice(next);
  };
  const goToFish = () => goTo(NOTHING);
  const goToMate = () => goTo({ fish: choice.fish, mate: null });
  const chooseMate = (slug: string) => goTo({ fish: choice.fish, mate: slug });

  const titles = ['¿Qué pez tienes o quieres?', `Ahora elige el compañero de ${fish?.commonName}`, `¿Pueden vivir juntos ${fish?.commonName} y ${mate?.fish.commonName}?`];
  const helps = ['Toca su foto. Después elegirás a su compañero.', 'Toca una foto y te decimos si pueden vivir juntos.', null];
  const goToStep = [goToFish, goToMate];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10">
      <div ref={topRef} className="scroll-mt-20" data-testid="compatibility-steps" data-step={step + 1}>
        <ol aria-label="Pasos" className="grid grid-cols-3 gap-2 max-w-2xl">
          {STEP_NAMES.map((name, index) => {
            const isDone = index < step;
            const content = (
              <>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0 ${isDone ? 'bg-emerald-700 text-white' : index === step ? 'bg-[#245fc5] text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {isDone ? <Check className="w-5 h-5" aria-hidden="true" /> : index + 1}
                </span>
                <span className="leading-tight">{name}</span>
              </>
            );
            const className = `w-full h-full flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 text-center sm:text-left text-sm sm:text-base pt-2.5 border-t-4 ${isDone ? 'border-emerald-700 text-slate-800' : index === step ? 'border-[#245fc5] text-slate-900 font-bold' : 'border-slate-200 text-slate-600'}`;
            return (
              <li key={name} aria-current={index === step ? 'step' : undefined}>
                {isDone
                  ? <button type="button" onClick={goToStep[index]} aria-label={`Volver al paso ${index + 1}: ${name}`} className={`${className} cursor-pointer hover:underline`}>{content}</button>
                  : <div className={className}>{content}</div>}
              </li>
            );
          })}
        </ol>

        <h2 ref={titleRef} tabIndex={-1} className="mt-6 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 outline-none">{titles[step]}</h2>
        {helps[step] && <p className="mt-1 text-slate-700 sm:text-lg">{helps[step]}</p>}

        <div className="mt-4">
          {!fish ? (
            <FishStep species={species} onChoose={(slug) => goTo({ fish: slug, mate: null })} />
          ) : !mate ? (
            <MateStep key={fish.slug} fish={fish} mates={mates} onChoose={chooseMate} onChangeFish={goToFish} />
          ) : (
            <>
              <PairResult key={`${fish.slug}-${mate.fish.slug}`} fish={fish} mate={mate} mates={mates}
                onChangeFish={goToFish} onChangeMate={goToMate} onChooseMate={chooseMate} />
              <button type="button" onClick={goToFish} className="mt-6 inline-flex items-center gap-2 px-5 min-h-12 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white font-bold cursor-pointer">
                <RotateCcw className="w-4 h-4" aria-hidden="true" /> Probar otros dos peces
              </button>
            </>
          )}
        </div>
      </div>

      {step === 0 && <PairExamples species={species} onChoose={(first, second) => goTo({ fish: first, mate: second })} />}
    </div>
  );
}
