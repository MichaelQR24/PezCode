'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { findMatches, getSignLabel, parseSigns, SIGNS, ZONES, type SignId, type ZoneId } from '@/lib/diagnosis';
import DiagnosisResult from './DiagnosisResult';
import FishDrawing from './FishDrawing';

const STEP_NAMES = ['Dónde', 'Qué ves', 'Qué hacer'] as const;

interface Progress { zone: ZoneId | null; signs: readonly SignId[]; isDone: boolean }
const START: Progress = { zone: null, signs: [], isDone: false };

const CARD = 'w-full h-full flex flex-col rounded-2xl overflow-hidden border-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';

function getAddress({ zone, signs, isDone }: Progress): string {
  const params = [zone && `parte=${zone}`, signs.length > 0 && `senales=${signs.join(',')}`, isDone && 'ver=si'].filter(Boolean).join('&');
  return params ? `/diagnostico?${params}` : '/diagnostico';
}

/** Recorrido de tres pantallas: en qué parte del pez, qué se ve y qué hacer. */
export default function DiagnosisExplorer() {
  const [progress, setProgress] = useState<Progress>(START);
  const topRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  /** Solo se mueve la página cuando el usuario cambia de pantalla. */
  const shouldMove = useRef(false);
  const { signs } = progress;
  const zone = ZONES.find((item) => item.id === progress.zone) ?? null;
  const step = progress.isDone && signs.length > 0 ? 2 : zone ? 1 : 0;

  // La página es estática: lo elegido se lee de la dirección en el navegador, también con el botón «Atrás».
  useEffect(() => {
    const readAddress = () => {
      const params = new URLSearchParams(window.location.search);
      setProgress({
        zone: ZONES.find((item) => item.id === params.get('parte'))?.id ?? null,
        signs: parseSigns(params.get('senales')),
        isDone: params.get('ver') === 'si',
      });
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
  }, [progress]);

  const goTo = (next: Progress) => {
    window.history.pushState(null, '', getAddress(next));
    shouldMove.current = true;
    setProgress(next);
  };
  const toggleSign = (id: SignId) => {
    const next = { ...progress, signs: signs.includes(id) ? signs.filter((sign) => sign !== id) : [...signs, id] };
    window.history.replaceState(null, '', getAddress(next));
    setProgress(next);
  };
  const goToZones = () => goTo({ zone: null, signs, isDone: false });
  const goToSigns = () => goTo({ zone: progress.zone ?? SIGNS.find((sign) => sign.id === signs[0])?.zone ?? null, signs, isDone: false });
  const goToResult = () => goTo({ ...progress, isDone: true });
  const goToStep = [goToZones, goToSigns];

  const titles = ['¿Dónde ves algo raro?', `${zone?.label ?? ''}, ¿qué ves?`, 'Esto es lo que más se parece'];
  const helps = [
    signs.length > 0 ? 'Toca otra parte del pez o mira ya el resultado.' : 'Toca el dibujo que más se parece a lo que le pasa a tu pez.',
    'Toca todo lo que veas. Puedes elegir más de uno.',
    'Es una orientación: varios problemas se parecen. Empieza por el primero.',
  ];

  return (
    <div ref={topRef} className="scroll-mt-20" data-testid="diagnosis-steps" data-step={step + 1}>
      <ol aria-label="Pasos" className="grid grid-cols-3 gap-2 max-w-2xl">
        {STEP_NAMES.map((name, index) => {
          const isPast = index < step;
          const content = (
            <>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black shrink-0 ${isPast ? 'bg-emerald-700 text-white' : index === step ? 'bg-[#245fc5] text-white' : 'bg-slate-200 text-slate-700'}`}>
                {isPast ? <Check className="w-5 h-5" aria-hidden="true" /> : index + 1}
              </span>
              <span className="leading-tight">{name}</span>
            </>
          );
          const className = `w-full h-full flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2.5 text-center sm:text-left text-sm sm:text-base pt-2.5 border-t-4 ${isPast ? 'border-emerald-700 text-slate-800' : index === step ? 'border-[#245fc5] text-slate-900 font-bold' : 'border-slate-200 text-slate-600'}`;
          return (
            <li key={name} aria-current={index === step ? 'step' : undefined}>
              {isPast
                ? <button type="button" onClick={goToStep[index]} aria-label={`Volver al paso ${index + 1}: ${name}`} className={`${className} cursor-pointer hover:underline`}>{content}</button>
                : <div className={className}>{content}</div>}
            </li>
          );
        })}
      </ol>

      <h2 ref={titleRef} tabIndex={-1} className="mt-6 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 outline-none">{titles[step]}</h2>
      <p className="mt-1 text-slate-700 sm:text-lg">{helps[step]}</p>

      {step === 0 && (
        <ul data-testid="zone-picker" className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-3">
          {ZONES.map((item) => (
            <li key={item.id} className="min-w-0">
              <button type="button" onClick={() => goTo({ zone: item.id, signs, isDone: false })} className={`${CARD} border-[#dce4ef] hover:border-[#245fc5] bg-white`}>
                <FishDrawing signs={[item.preview]} />
                <span className="block px-3 py-2.5">
                  <span className="block font-bold text-slate-900 leading-tight">{item.label}</span>
                  <span className="block mt-1 text-sm text-slate-700 leading-snug">{item.help}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {step === 1 && zone && (
        <ul data-testid="sign-picker" className="mt-4 grid grid-cols-2 lg:grid-cols-3 gap-3">
          {SIGNS.filter((sign) => sign.zone === zone.id).map((sign) => {
            const isChosen = signs.includes(sign.id);
            return (
              <li key={sign.id} className="min-w-0">
                <button type="button" aria-pressed={isChosen} onClick={() => toggleSign(sign.id)} className={`${CARD} relative ${isChosen ? 'border-[#245fc5] bg-[#eef4ff] ring-2 ring-[#245fc5]' : 'border-[#dce4ef] bg-white hover:border-[#9bbce9]'}`}>
                  <FishDrawing signs={[sign.id]} />
                  {isChosen && <span className="absolute top-2 right-2 w-9 h-9 rounded-full bg-[#245fc5] text-white flex items-center justify-center"><Check className="w-6 h-6" aria-hidden="true" /></span>}
                  <span className="block px-3 py-2.5 font-bold text-slate-900 leading-tight">{sign.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {step < 2 && (signs.length > 0 ? (
        <section aria-label="Lo que has elegido" data-testid="chosen-signs" className="mt-6 grid sm:grid-cols-[220px_minmax(0,1fr)] gap-4 sm:gap-6 items-center rounded-3xl border-2 border-[#245fc5] bg-[#eef4ff] p-4">
          <div className="rounded-2xl overflow-hidden max-w-[260px] sm:max-w-none"><FishDrawing signs={signs} label="Dibujo de tu pez con lo que has elegido" /></div>
          <div>
            <h3 className="text-xl font-black text-slate-900">Así está tu pez</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {signs.map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => toggleSign(id)} aria-label={`Quitar: ${getSignLabel(id)}`} className="flex items-center gap-1.5 text-left text-sm rounded-full bg-white border border-[#9bbce9] text-slate-900 pl-3 pr-2 min-h-11 cursor-pointer hover:border-[#245fc5]">
                    {getSignLabel(id)}<X className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            {step === 1 && <button type="button" onClick={goToZones} className="mt-4 px-5 min-h-12 rounded-full border border-[#9bbce9] bg-white text-[#1d4fa6] font-bold cursor-pointer hover:border-[#245fc5]">Veo algo más en otra parte</button>}
          </div>
        </section>
      ) : step === 1 && (
        <button type="button" onClick={goToZones} className="mt-5 px-5 min-h-12 rounded-full border border-[#9bbce9] bg-white text-[#1d4fa6] font-bold cursor-pointer hover:border-[#245fc5]">No veo nada de esto, volver</button>
      ))}

      {/* El botón queda a la vista mientras se eligen dibujos, para no tener que buscarlo. */}
      {step < 2 && signs.length > 0 && (
        <button type="button" onClick={goToResult} className="sticky bottom-3 z-20 mt-4 w-full sm:w-auto px-8 min-h-14 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white text-lg font-bold shadow-lg cursor-pointer">Ver qué puede ser</button>
      )}

      {step === 2 && (
        <>
          <DiagnosisResult signs={signs} matches={findMatches(signs)} />
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={goToZones} className="px-5 min-h-12 rounded-full border border-[#9bbce9] bg-white text-[#1d4fa6] font-bold cursor-pointer hover:border-[#245fc5]">Añadir otra señal</button>
            <button type="button" onClick={() => goTo(START)} className="inline-flex items-center gap-2 px-5 min-h-12 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white font-bold cursor-pointer">
              <RotateCcw className="w-4 h-4" aria-hidden="true" /> Empezar con otro pez
            </button>
          </div>
        </>
      )}
    </div>
  );
}
