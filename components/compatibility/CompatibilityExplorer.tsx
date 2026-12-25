'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Search } from 'lucide-react';
import AquariumScene from '@/components/calculators/AquariumScene';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getFishStyle, scaleModelToLiters, type FishGroup, type SceneEffect, type SceneModel } from '@/lib/aquarium3d/sceneModel';
import { evaluateCompatibility, getOwnKindNote, getSharedMinLiters, type CompatibilityFish, type CompatibilityResult, type CompatibilityStatus } from '@/lib/compatibility';
import { normalizeSearchText, type PezCatalogEntry } from '@/lib/pecesFilters';
import FactorNote from './FactorNote';
import { STATUS_ORDER, STATUS_STYLE } from './statusStyle';
import WaterRanges from './WaterRanges';

export type ExplorerFish = CompatibilityFish & Pick<PezCatalogEntry, 'behaviors' | 'adultSizeMaxCm'> & { varietyNames: readonly string[] };

const START = { fish: 'guppy', mate: 'platy' };
/** Acuario de 60 × 30 × 35 cm (unos 55 L) que se agranda o se encoge según los litros de la pareja. */
const BASE_LITERS = 55;
const BASE_MODEL: SceneModel = { length: 60, width: 30, height: 35, water: 32, substrate: 4, dimLabels: null };

function toSceneGroup(fish: ExplorerFish): FishGroup {
  return {
    slug: fish.slug,
    count: fish.behaviors.includes('cardumen') ? 6 : fish.behaviors.includes('comunitario') ? 3 : 1,
    lengthCm: fish.adultSizeMaxCm ?? getFishStyle(fish.slug).drawCm,
  };
}

interface Mate { fish: ExplorerFish; result: CompatibilityResult }

export default function CompatibilityExplorer({ species }: { species: readonly ExplorerFish[] }) {
  const [fishSlug, setFishSlug] = useState(START.fish);
  const [mateSlug, setMateSlug] = useState(START.mate);
  const [listStatus, setListStatus] = useState<CompatibilityStatus>('success');
  const [query, setQuery] = useState('');
  const resultRef = useRef<HTMLElement>(null);
  const matesRef = useRef<HTMLElement>(null);

  const findFish = (slug: string | null) => species.find((item) => item.slug === slug);
  const fish = findFish(fishSlug) ?? species[0];
  const mates: Mate[] = species
    .filter((item) => item.slug !== fish.slug)
    .map((item) => ({ fish: item, result: evaluateCompatibility(fish, item) }));
  const mate = mates.find((item) => item.fish.slug === mateSlug) ?? mates[0];
  const { details, mainFactor, score } = mate.result;
  const separated = score === 'error';
  const liters = getSharedMinLiters(fish, mate.fish);
  const ownKind = getOwnKindNote(fish.slug);

  const model = scaleModelToLiters(BASE_MODEL, BASE_LITERS, Math.max(20, liters));
  const effect: SceneEffect = { kind: 'pair', groups: [toSceneGroup(fish), toSceneGroup(mate.fish)], separated };

  const saveAddress = (nextFish: string, nextMate: string) => {
    window.history.replaceState(window.history.state, '', `/compatibilidad?pez=${nextFish}&con=${nextMate}`);
  };

  /** Al cambiar de pez se propone el primer compañero que se lleva mejor con él, salvo que la dirección pida otro. */
  const chooseFish = (slug: string, wantedMate: string | null = null) => {
    const next = findFish(slug);
    if (!next) return;
    const others = species.filter((item) => item.slug !== slug);
    const kept = others.find((item) => item.slug === wantedMate);
    const best = STATUS_ORDER.map((status) => others.find((item) => evaluateCompatibility(next, item).score === status)).find(Boolean);
    const nextMate = kept ?? best ?? others[0];
    setFishSlug(slug);
    setMateSlug(nextMate.slug);
    setListStatus(evaluateCompatibility(next, nextMate).score);
    return nextMate.slug;
  };

  // La página es estática: la pareja de la dirección (?pez=betta&con=cory) se lee en el navegador.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('pez');
    if (slug) chooseFish(slug, params.get('con'));
    // Solo al abrir la página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chooseMate = (slug: string) => {
    setMateSlug(slug);
    saveAddress(fish.slug, slug);
    // En el móvil el resultado está debajo de la lista.
    if (window.matchMedia('(max-width: 1023px)').matches) resultRef.current?.scrollIntoView({ block: 'start' });
  };

  const search = normalizeSearchText(query);
  const found = species.filter((item) => normalizeSearchText([item.commonName, ...item.varietyNames].join(' ')).includes(search));
  const listed = mates.filter((item) => item.result.score === listStatus);
  const verdict = STATUS_STYLE[score];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-6 lg:items-start">
      <div className="space-y-6 min-w-0">
        <section aria-labelledby="paso-pez" className="bg-white border border-[#dce4ef] rounded-3xl p-5 sm:p-6 shadow-[0_4px_18px_rgba(19,40,74,0.05)]">
          <h2 id="paso-pez" className="text-xl font-black tracking-tight text-slate-900">1. Elige tu pez</h2>
          <label className="mt-3 flex items-center gap-2 rounded-xl border border-[#c9d5e6] px-3 min-h-11 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
            <Search className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <span className="sr-only">Buscar un pez</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busca por nombre o variedad"
              className="w-full min-w-0 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500" />
          </label>
          <div role="group" aria-label="Tu pez" data-testid="fish-picker" className="mt-3 grid grid-cols-3 gap-2 max-h-[252px] overflow-y-auto p-1 -m-1">
            {found.map((item) => (
              <button key={item.slug} type="button" aria-pressed={item.slug === fish.slug}
                onClick={() => {
                  const nextMate = chooseFish(item.slug);
                  if (nextMate) saveAddress(item.slug, nextMate);
                }}
                className={`rounded-xl overflow-hidden border-2 text-left cursor-pointer bg-white ${item.slug === fish.slug ? 'border-[#245fc5]' : 'border-[#dce4ef] hover:border-blue-300'}`}>
                <SpeciesPicture speciesId={item.slug} speciesName={item.commonName} preset="card" aspectClass="aspect-[16/10]" />
                <span className="block px-1.5 py-1.5 text-xs font-bold text-slate-800 leading-tight">{item.commonName}</span>
              </button>
            ))}
          </div>
          {found.length === 0 && <p className="mt-3 text-sm text-slate-700">No tenemos ese pez. Prueba con otro nombre.</p>}
          <div className="mt-4">
            <FactorNote title={`${fish.commonName} con los de su especie`} detail={{ ...ownKind, short: '' }} />
          </div>
        </section>

        <section ref={matesRef} aria-labelledby="paso-companero" className="scroll-mt-20 bg-white border border-[#dce4ef] rounded-3xl p-5 sm:p-6 shadow-[0_4px_18px_rgba(19,40,74,0.05)]">
          <h2 id="paso-companero" className="text-xl font-black tracking-tight text-slate-900">2. Toca un compañero para {fish.commonName}</h2>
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
                  <button type="button" aria-pressed={item.slug === mate.fish.slug} onClick={() => chooseMate(item.slug)}
                    className={`w-full h-full flex flex-col rounded-xl overflow-hidden border-2 text-left cursor-pointer bg-white ${item.slug === mate.fish.slug ? 'border-[#245fc5]' : 'border-[#dce4ef] hover:border-blue-300'}`}>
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
        </section>
      </div>

      <section ref={resultRef} aria-labelledby="resultado" data-testid="compatibility-result" data-status={score}
        className="scroll-mt-20 mt-6 lg:mt-0 bg-white border border-[#dce4ef] rounded-3xl overflow-clip shadow-[0_4px_18px_rgba(19,40,74,0.05)]">
        <div className="relative h-[340px] sm:h-[420px] text-white bg-[radial-gradient(circle_at_50%_45%,#12508a_0%,#08264a_48%,#03101f_100%)]">
          <AquariumScene model={model} effect={effect}
            label={`Acuario en 3D con ${fish.commonName} y ${mate.fish.commonName}${separated ? ', separados por un cristal' : ''}.`} />
          <p className="absolute left-4 sm:left-6 top-4 max-w-[calc(100%-11.5rem)] text-sm sm:text-base font-bold leading-snug pointer-events-none">
            {fish.commonName} <span className="font-normal text-blue-100">y</span> {mate.fish.commonName}
          </p>
          <p className="absolute bottom-2.5 inset-x-0 px-4 text-center text-xs text-blue-100/85 pointer-events-none">
            {separated ? 'El cristal rojo los separa. ' : ''}Arrastra para girarlo.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <div aria-live="polite" className={`rounded-2xl border p-4 sm:p-5 ${verdict.box}`}>
            <h2 id="resultado" className="flex items-center gap-2.5 text-2xl sm:text-3xl font-black tracking-tight">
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

          <h3 className="mt-7 text-lg font-black tracking-tight text-slate-900">El agua que necesitan</h3>
          <p className="mt-1 mb-4 text-sm text-slate-600">La franja verde es el agua que sirve para los dos.</p>
          <WaterRanges fish={[fish, mate.fish]} details={details} />

          <div className="mt-7 flex flex-wrap gap-2.5">
            {[fish, mate.fish].map((item) => (
              <Link key={item.slug} href={`/peces/${item.slug}`} className="inline-flex items-center px-4 min-h-11 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white text-sm font-bold">
                Ficha: {item.commonName}
              </Link>
            ))}
            <button type="button" onClick={() => matesRef.current?.scrollIntoView({ block: 'start' })}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 min-h-11 rounded-full border border-[#c9d5e6] text-slate-800 text-sm font-bold cursor-pointer">
              <ArrowUp className="w-4 h-4" aria-hidden="true" /> Probar otro compañero
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
