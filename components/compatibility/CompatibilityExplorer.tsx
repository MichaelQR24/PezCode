'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, RotateCcw, Search } from 'lucide-react';
import AquariumScene from '@/components/calculators/AquariumScene';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getFishStyle, scaleModelToLiters, type LabeledFishGroup, type SceneEffect, type SceneModel } from '@/lib/aquarium3d/sceneModel';
import { evaluateCompatibility, getOwnKindNote, getSharedMinLiters, getWaterComfort, type CompatibilityFish, type CompatibilityResult, type CompatibilityStatus, type WaterFactor } from '@/lib/compatibility';
import { normalizeSearchText, type PezCatalogEntry } from '@/lib/pecesFilters';
import FactorNote from './FactorNote';
import { STATUS_ORDER, STATUS_STYLE } from './statusStyle';
import WaterSimulator, { getStartingWater, type WaterValues } from './WaterSimulator';

export type ExplorerFish = CompatibilityFish & Pick<PezCatalogEntry, 'behaviors' | 'adultSizeMaxCm'> & { varietyNames: readonly string[] };

/** Acuario de 60 × 30 × 35 cm (unos 55 L) que se agranda o se encoge según los litros de la pareja. */
const BASE_LITERS = 55;
const BASE_MODEL: SceneModel = { length: 60, width: 30, height: 35, water: 32, substrate: 4, dimLabels: null };

/** La etiqueta del pez cuenta cómo le va con la última barra movida. */
function toSceneGroup(fish: ExplorerFish, moved: { factor: WaterFactor; value: number } | null): LabeledFishGroup {
  const comfort = moved && getWaterComfort(moved.factor, fish, moved.value);
  const discomfort = comfort && !comfort.isComfortable ? comfort : null;
  return {
    slug: fish.slug,
    count: fish.behaviors.includes('cardumen') ? 6 : fish.behaviors.includes('comunitario') ? 3 : 1,
    lengthCm: fish.adultSizeMaxCm ?? getFishStyle(fish.slug).drawCm,
    label: discomfort ? `${fish.commonName}: ${discomfort.short.toLowerCase()}` : fish.commonName,
    isUncomfortable: discomfort !== null,
  };
}

interface Mate { fish: ExplorerFish; result: CompatibilityResult }

const CARD = 'bg-white border border-[#dce4ef] rounded-3xl shadow-[0_4px_18px_rgba(19,40,74,0.05)]';

/** En el móvil los pasos van uno debajo de otro: se avanza al siguiente. */
function showOnMobile(element: HTMLElement | null): void {
  if (window.matchMedia('(max-width: 1023px)').matches) element?.scrollIntoView({ block: 'start' });
}

export default function CompatibilityExplorer({ species }: { species: readonly ExplorerFish[] }) {
  /** Nada elegido al abrir: los dos peces los escoge el usuario. */
  const [fishSlug, setFishSlug] = useState<string | null>(null);
  const [mateSlug, setMateSlug] = useState<string | null>(null);
  const [listStatus, setListStatus] = useState<CompatibilityStatus>('success');
  const [query, setQuery] = useState('');
  /** Agua que marca el usuario; null mientras no mueva ninguna barra. */
  const [chosenWater, setChosenWater] = useState<WaterValues | null>(null);
  const [lastFactor, setLastFactor] = useState<WaterFactor>('temp');
  const pickerRef = useRef<HTMLElement>(null);
  const matesRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  const fish = species.find((item) => item.slug === fishSlug) ?? null;
  const mates: Mate[] = fish
    ? species.filter((item) => item !== fish).map((item) => ({ fish: item, result: evaluateCompatibility(fish, item) }))
    : [];
  const mate = mates.find((item) => item.fish.slug === mateSlug) ?? null;
  const separated = mate?.result.score === 'error';
  const liters = fish && mate ? getSharedMinLiters(fish, mate.fish) : fish?.minLiters ?? BASE_LITERS;
  const water = fish && mate ? chosenWater ?? getStartingWater([fish, mate.fish]) : null;

  const model = scaleModelToLiters(BASE_MODEL, BASE_LITERS, Math.max(20, liters));
  const effect: SceneEffect = {
    kind: 'pair',
    groups: [fish, mate?.fish].flatMap((item) => (item ? [toSceneGroup(item, chosenWater && { factor: lastFactor, value: chosenWater[lastFactor] })] : [])),
    separated,
  };

  const saveAddress = (nextFish: string | null, nextMate: string | null) => {
    const params = [nextFish && `pez=${nextFish}`, nextMate && `con=${nextMate}`].filter(Boolean).join('&');
    window.history.replaceState(window.history.state, '', params ? `/compatibilidad?${params}` : '/compatibilidad');
  };

  /** Abre la primera lista que tenga peces, o la del compañero que pide la dirección. */
  const selectFish = (slug: string, wantedMate: string | null) => {
    const next = species.find((item) => item.slug === slug);
    if (!next) return;
    const others = species.filter((item) => item !== next);
    const wanted = others.find((item) => item.slug === wantedMate);
    const scores = others.map((item) => evaluateCompatibility(next, item).score);
    setFishSlug(slug);
    setMateSlug(wanted?.slug ?? null);
    setChosenWater(null);
    setListStatus(wanted ? evaluateCompatibility(next, wanted).score : STATUS_ORDER.find((status) => scores.includes(status)) ?? 'success');
  };

  // La página es estática: la pareja de la dirección (?pez=betta&con=cory) se lee en el navegador.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('pez');
    if (slug) selectFish(slug, params.get('con'));
    // Solo al abrir la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseFish = (slug: string) => {
    selectFish(slug, null);
    saveAddress(slug, null);
    showOnMobile(matesRef.current);
  };
  const chooseMate = (slug: string) => {
    setMateSlug(slug);
    setChosenWater(null);
    saveAddress(fishSlug, slug);
    showOnMobile(resultRef.current);
  };
  const startAgain = () => {
    setFishSlug(null);
    setMateSlug(null);
    setChosenWater(null);
    setQuery('');
    saveAddress(null, null);
    showOnMobile(pickerRef.current);
  };

  const search = normalizeSearchText(query);
  const found = species.filter((item) => normalizeSearchText([item.commonName, ...item.varietyNames].join(' ')).includes(search));
  const listed = mates.filter((item) => item.result.score === listStatus);
  const sceneLabel = !fish ? 'Acuario en 3D vacío.'
    : !mate ? `Acuario en 3D con ${fish.commonName}.`
      : `Acuario en 3D con ${fish.commonName} y ${mate.fish.commonName}${separated ? ', separados por un cristal' : ''}.`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6 lg:items-start">
      <div className="space-y-6 min-w-0">
        <section ref={pickerRef} aria-labelledby="paso-pez" className={`scroll-mt-20 p-5 sm:p-6 ${CARD}`}>
          <h2 id="paso-pez" className="text-xl font-black tracking-tight text-slate-900">1. Elige tu pez</h2>
          <label className="mt-3 flex items-center gap-2 rounded-xl border border-[#c9d5e6] px-3 min-h-11 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
            <Search className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <span className="sr-only">Buscar un pez</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busca por nombre o variedad"
              className="w-full min-w-0 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500" />
          </label>
          <div role="group" aria-label="Tu pez" data-testid="fish-picker" className={`mt-3 grid grid-cols-3 gap-2 overflow-y-auto p-1 -m-1 ${fish ? 'max-h-[252px]' : 'max-h-[440px]'}`}>
            {found.map((item) => (
              <button key={item.slug} type="button" aria-pressed={item === fish} onClick={() => chooseFish(item.slug)}
                className={`rounded-xl overflow-hidden border-2 text-left cursor-pointer bg-white ${item === fish ? 'border-[#245fc5]' : 'border-[#dce4ef] hover:border-blue-300'}`}>
                <SpeciesPicture speciesId={item.slug} speciesName={item.commonName} preset="card" aspectClass="aspect-[16/10]" />
                <span className="block px-1.5 py-1.5 text-xs font-bold text-slate-800 leading-tight">{item.commonName}</span>
              </button>
            ))}
          </div>
          {found.length === 0 && <p className="mt-3 text-sm text-slate-700">No tenemos ese pez. Prueba con otro nombre.</p>}
          {fish && (
            <div className="mt-4">
              <FactorNote title={`${fish.commonName} con los de su especie`} detail={getOwnKindNote(fish.slug)} />
            </div>
          )}
        </section>

        <section ref={matesRef} aria-labelledby="paso-companero" className={`scroll-mt-20 p-5 sm:p-6 ${CARD}`}>
          <h2 id="paso-companero" className="text-xl font-black tracking-tight text-slate-900">{fish ? `2. Elige un compañero para ${fish.commonName}` : '2. Elige un compañero'}</h2>
          {!fish ? (
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">Primero elige tu pez. Aquí verás con quién se lleva bien y con quién no.</p>
          ) : (<>
          <div role="group" aria-label="Filtrar compañeros" className="mt-3 flex flex-wrap gap-2">
            {STATUS_ORDER.map((status) => {
              const { listLabel, Icon, iconClass, box } = STATUS_STYLE[status];
              return (
                <button key={status} type="button" aria-pressed={listStatus === status} onClick={() => setListStatus(status)}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-11 rounded-full border text-sm cursor-pointer ${listStatus === status ? `${box} font-bold ring-2 ring-current/25` : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'}`}>
                  <Icon className={`w-4 h-4 shrink-0 ${iconClass}`} aria-hidden="true" />
                  {listLabel} ({mates.filter((item) => item.result.score === status).length})
                </button>
              );
            })}
          </div>
          {listed.length === 0 ? (
            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              {listStatus === 'success'
                ? `Ninguna especie del catálogo es un compañero fácil para ${fish.commonName}. Mira las otras listas para saber por qué.`
                : 'No hay ninguna especie en esta lista.'}
            </p>
          ) : (
            <ul data-testid="mate-list" className="mt-4 grid grid-cols-2 gap-2.5 lg:max-h-[640px] lg:overflow-y-auto lg:p-1 lg:-m-1 lg:mt-3">
              {listed.map(({ fish: item, result }) => (
                <li key={item.slug} className="min-w-0">
                  <button type="button" aria-pressed={item === mate?.fish} onClick={() => chooseMate(item.slug)}
                    className={`w-full h-full flex flex-col rounded-xl overflow-hidden border-2 text-left cursor-pointer bg-white ${item === mate?.fish ? 'border-[#245fc5]' : 'border-[#dce4ef] hover:border-blue-300'}`}>
                    <span className="block w-full"><SpeciesPicture speciesId={item.slug} speciesName={item.commonName} preset="card" aspectClass="aspect-[16/10]" /></span>
                    <span className="block px-2.5 py-2">
                      <span className="block text-sm font-bold text-slate-900 leading-tight">{item.commonName}</span>
                      <span className="block mt-1 text-xs text-slate-700 leading-snug">{result.details[result.mainFactor].short}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          </>)}
        </section>
      </div>

      <section ref={resultRef} aria-labelledby="resultado" data-testid="compatibility-result" data-status={mate?.result.score ?? 'vacio'}
        className={`scroll-mt-20 mt-6 lg:mt-0 overflow-clip ${CARD}`}>
        {/* El acuario queda a la vista mientras se mueven las barras del agua. */}
        <div className="z-10 h-[270px] sm:h-[360px] text-white bg-[radial-gradient(circle_at_50%_45%,#12508a_0%,#08264a_48%,#03101f_100%)] [@media(min-height:640px)]:sticky top-16 sm:top-[72px]">
          <AquariumScene model={model} effect={effect} label={sceneLabel} />
          {!fish && (
            <p className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="inline-block rounded-2xl bg-[#020c1b]/85 border border-white/20 px-5 py-3 font-bold">Tu acuario está vacío. Elige tu primer pez.</span>
            </p>
          )}
          <p className="absolute bottom-2 inset-x-0 px-4 text-center text-xs text-blue-100/85 pointer-events-none">
            {separated ? 'El cristal rojo los separa.' : 'Arrastra para girarlo.'} Dibujo orientativo.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          {!fish || !mate || !water ? (
            <div>
              <h2 id="resultado" className="text-2xl font-black tracking-tight text-slate-900">{fish ? `¿Con quién vivirá ${fish.commonName}?` : 'Aquí verás el resultado'}</h2>
              <p className="mt-2 text-slate-700 leading-relaxed">
                {fish ? 'Ahora elige un compañero de la lista y te decimos si pueden vivir juntos.' : 'Elige dos peces y te decimos si pueden vivir juntos, por qué y qué agua necesitan.'}
              </p>
            </div>
          ) : (
            <PairResult fish={fish} mate={mate} liters={liters} water={water}
              onWaterChange={(factor, value) => {
                setChosenWater({ ...water, [factor]: value });
                setLastFactor(factor);
              }} />
          )}
          {fish && (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {mate && (
                <button type="button" onClick={() => matesRef.current?.scrollIntoView({ block: 'start' })}
                  className="lg:hidden inline-flex items-center gap-1.5 px-4 min-h-11 rounded-full border border-[#c9d5e6] text-slate-800 text-sm font-bold cursor-pointer">
                  <ArrowUp className="w-4 h-4" aria-hidden="true" /> Probar otro compañero
                </button>
              )}
              <button type="button" onClick={startAgain} className="inline-flex items-center gap-1.5 px-4 min-h-11 rounded-full border border-[#c9d5e6] text-slate-800 text-sm font-bold cursor-pointer hover:border-blue-300">
                <RotateCcw className="w-4 h-4" aria-hidden="true" /> Empezar de nuevo
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

interface PairResultProps {
  fish: ExplorerFish;
  mate: Mate;
  liters: number;
  water: WaterValues;
  onWaterChange: (factor: WaterFactor, value: number) => void;
}

function PairResult({ fish, mate, liters, water, onWaterChange }: PairResultProps) {
  const { details, mainFactor, score } = mate.result;
  const verdict = STATUS_STYLE[score];
  return (
    <>
      <div aria-live="polite" className={`rounded-2xl border p-4 sm:p-5 ${verdict.box}`}>
        <p className="font-bold">{fish.commonName} y {mate.fish.commonName}</p>
        <h2 id="resultado" className="mt-1 flex items-center gap-2.5 text-2xl sm:text-3xl font-black tracking-tight">
          <verdict.Icon className={`w-7 h-7 sm:w-8 sm:h-8 shrink-0 ${verdict.iconClass}`} aria-hidden="true" />
          {verdict.verdict}
        </h2>
        <p className="mt-2 leading-relaxed">{score === 'success'
          ? 'Comparten el tipo de agua y las fichas no señalan peleas entre ellos.'
          : details[mainFactor].text}</p>
        {score !== 'error' && liters > 0 && (
          <p className="mt-2 text-sm leading-relaxed">
            <strong>Acuario:</strong> desde {liters} litros, que es el mínimo del que más espacio necesita. Los dos grupos juntos piden más.
          </p>
        )}
      </div>

      <h3 className="mt-7 mb-3 text-lg font-black tracking-tight text-slate-900">Cómo se llevan</h3>
      <div className="space-y-3">
        <FactorNote title="¿Alguno puede comerse al otro?" detail={details.size} />
        <FactorNote title="¿Pelean o se molestan?" detail={details.behavior} />
      </div>

      <h3 className="mt-7 text-lg font-black tracking-tight text-slate-900">Prueba tu agua</h3>
      <p className="mt-1 mb-4 text-sm sm:text-base text-slate-700 leading-relaxed">Mueve cada barra como si fuera el agua de tu acuario y mira cómo está cada pez.</p>
      <WaterSimulator fish={[fish, mate.fish]} details={details} values={water} onChange={onWaterChange} />

      <div className="mt-6 flex flex-wrap gap-2.5">
        {[fish, mate.fish].map((item) => (
          <Link key={item.slug} href={`/peces/${item.slug}`} className="inline-flex items-center px-4 min-h-11 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white text-sm font-bold">
            Ficha: {item.commonName}
          </Link>
        ))}
      </div>
    </>
  );
}
