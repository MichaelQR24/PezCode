'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { evaluateCompatibility } from '@/lib/compatibility';
import { findFish, type ExplorerFish, type Mate } from './explorerTypes';
import FishStep from './FishStep';
import MateStep from './MateStep';
import PairExamples from './PairExamples';
import PairResult from './PairResult';
import VarietyStep from './VarietyStep';

const STEP_NAMES = ['Tu pez', 'Su compañero', 'Resultado'] as const;

interface Choice {
  /** Especie o variedad. */
  fish: string | null;
  mate: string | null;
  /** Especie ya tocada, a falta de decir su variedad. */
  picking: string | null;
}
const NOTHING: Choice = { fish: null, mate: null, picking: null };

/** Recorrido de tres pasos: tu pez, su compañero y el resultado. Si el pez tiene variedades, se pregunta cuál es. */
export default function CompatibilityExplorer({ species }: { species: readonly ExplorerFish[] }) {
  const [choice, setChoice] = useState<Choice>(NOTHING);
  const topRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  /** Solo se mueve la página cuando el usuario cambia de pantalla, no al abrirla. */
  const shouldMove = useRef(false);

  const fish = findFish(species, choice.fish);
  const mates: Mate[] = fish
    ? species.filter((item) => item.slug !== fish.slug).map((item) => ({ fish: item, result: evaluateCompatibility(fish, item) }))
    : [];
  const chosenMate = findFish(species, choice.mate);
  const mate: Mate | null = fish && chosenMate && chosenMate.slug !== fish.slug
    ? { fish: chosenMate, result: evaluateCompatibility(fish, chosenMate) }
    : null;
  const picking = mate ? null : species.find((item) => item.slug === choice.picking && item.varieties.length > 0) ?? null;
  const step = !fish ? 0 : !mate ? 1 : 2;

  // La página es estática: la pareja de la dirección (?pez=betta&con=cory) se lee en el navegador.
  // Así también funcionan los enlaces compartidos y el botón «Atrás».
  useEffect(() => {
    const readAddress = () => {
      const params = new URLSearchParams(window.location.search);
      setChoice({ fish: params.get('pez'), mate: params.get('con'), picking: params.get('elige') });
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
    const params = [next.fish && `pez=${next.fish}`, next.mate && `con=${next.mate}`, next.picking && `elige=${next.picking}`].filter(Boolean).join('&');
    window.history.pushState(null, '', params ? `/compatibilidad?${params}` : '/compatibilidad');
    shouldMove.current = true;
    setChoice(next);
  };
  const goToFish = () => goTo(NOTHING);
  const goToMate = () => goTo({ ...NOTHING, fish: choice.fish });
  const chooseMate = (slug: string) => goTo({ ...NOTHING, fish: choice.fish, mate: slug });
  const chooseFish = (slug: string) => goTo({ ...NOTHING, fish: slug });
  /** Un pez con variedades pasa antes por la pregunta de cuál es. */
  const askVariety = (slug: string, choose: (slug: string) => void) => {
    if (findFish(species, slug)?.varieties.length) goTo({ ...NOTHING, fish: choice.fish, picking: slug });
    else choose(slug);
  };

  const titles = ['¿Qué pez tienes o quieres?', `Ahora elige el compañero de ${fish?.commonName}`, `¿Pueden vivir juntos ${fish?.commonName} y ${mate?.fish.commonName}?`];
  const helps = ['Toca su foto. Después elegirás a su compañero.', 'Toca una foto y te decimos si pueden vivir juntos.', null];
  const title = picking ? `¿Qué ${picking.commonName} es?` : titles[step];
  const help = picking ? 'Toca la foto que más se parece. Si no estás seguro, toca «No lo sé».' : helps[step];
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

        <h2 ref={titleRef} tabIndex={-1} className="mt-6 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 outline-none">{title}</h2>
        {help && <p className="mt-1 text-slate-700 sm:text-lg">{help}</p>}

        <div className="mt-4">
          {picking ? (
            <VarietyStep fish={picking} onChoose={fish ? chooseMate : chooseFish} onBack={fish ? goToMate : goToFish} />
          ) : !fish ? (
            <FishStep species={species} onChoose={(slug) => askVariety(slug, chooseFish)} />
          ) : !mate ? (
            <MateStep key={fish.chosenSlug} fish={fish} mates={mates} onChoose={(slug) => askVariety(slug, chooseMate)} onChangeFish={goToFish} />
          ) : (
            <>
              <PairResult key={`${fish.chosenSlug}-${mate.fish.chosenSlug}`} fish={fish} mate={mate} mates={mates}
                onChangeFish={goToFish} onChangeMate={goToMate} onChooseMate={chooseMate} />
              <button type="button" onClick={goToFish} className="mt-6 inline-flex items-center gap-2 px-5 min-h-12 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white font-bold cursor-pointer">
                <RotateCcw className="w-4 h-4" aria-hidden="true" /> Probar otros dos peces
              </button>
            </>
          )}
        </div>
      </div>

      {step === 0 && !picking && <PairExamples species={species} onChoose={(first, second) => goTo({ ...NOTHING, fish: first, mate: second })} />}
    </div>
  );
}
