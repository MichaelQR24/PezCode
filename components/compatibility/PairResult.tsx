import { useState } from 'react';
import Link from 'next/link';
import AquariumScene from '@/components/calculators/AquariumScene';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getFishStyle, scaleModelToLiters, type LabeledFishGroup, type SceneEffect, type SceneModel } from '@/lib/aquarium3d/sceneModel';
import { getOwnKindNote, getSharedMinLiters, getSharedWaterText, getWaterComfort, type WaterFactor } from '@/lib/compatibility';
import type { ExplorerFish, Mate } from './explorerTypes';
import FactorNote from './FactorNote';
import FishCard from './FishCard';
import { STATUS_STYLE } from './statusStyle';
import WaterSimulator, { getStartingWater, type WaterValues } from './WaterSimulator';

/** Acuario de 60 × 30 × 35 cm (unos 55 L) que se agranda o se encoge según los litros de la pareja. */
const BASE_LITERS = 55;
const BASE_MODEL: SceneModel = { length: 60, width: 30, height: 35, water: 32, substrate: 4, dimLabels: null };
const SUGGESTED_MATES = 4;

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

interface PairResultProps {
  fish: ExplorerFish;
  mate: Mate;
  mates: readonly Mate[];
  onChangeFish: () => void;
  onChangeMate: () => void;
  onChooseMate: (slug: string) => void;
}

/** Paso 3: respuesta para la pareja, con el motivo y lo que hay que hacer. */
export default function PairResult({ fish, mate, mates, onChangeFish, onChangeMate, onChooseMate }: PairResultProps) {
  const pair = [fish, mate.fish] as const;
  const { details, mainFactor, score } = mate.result;
  const verdict = STATUS_STYLE[score];
  const separated = score === 'error';
  const liters = getSharedMinLiters(fish, mate.fish);
  const [water, setWater] = useState<WaterValues>(() => getStartingWater(pair));
  /** null mientras no se mueva ninguna barra. */
  const [lastFactor, setLastFactor] = useState<WaterFactor | null>(null);
  const moved = lastFactor && { factor: lastFactor, value: water[lastFactor] };
  const effect: SceneEffect = { kind: 'pair', groups: pair.map((item) => toSceneGroup(item, moved)), separated };

  return (
    <div data-testid="compatibility-result" data-status={score}>
      <div className={`rounded-3xl border-2 p-4 sm:p-6 ${verdict.box}`}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 sm:gap-4 max-w-xl mx-auto">
          {[{ item: pair[0], onChange: onChangeFish }, { item: pair[1], onChange: onChangeMate }].flatMap(({ item, onChange }, index) => [
            ...(index === 1 ? [<span key="y" className="self-center text-3xl font-black" aria-hidden="true">+</span>] : []),
            <div key={item.slug} className="min-w-0 text-center">
              <div className="rounded-2xl overflow-hidden border-2 border-white">
                <SpeciesPicture speciesId={item.chosenSlug} speciesName={item.commonName} preset="card" aspectClass="aspect-[16/11]" />
              </div>
              <p className="mt-2 font-black leading-tight">{item.commonName}</p>
              <button type="button" onClick={onChange} aria-label={`Cambiar ${item.commonName}`} className="px-3 min-h-11 text-sm font-bold underline underline-offset-4 cursor-pointer">Cambiar</button>
            </div>,
          ])}
        </div>
        <div className="mt-3 text-center max-w-2xl mx-auto">
          <p className="flex items-center justify-center gap-2.5 text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            <verdict.Icon className={`w-8 h-8 sm:w-10 sm:h-10 shrink-0 ${verdict.iconClass}`} aria-hidden="true" />
            {verdict.verdict}
          </p>
          <p className="mt-2 sm:text-lg leading-relaxed">{score === 'success'
            ? 'Comparten el tipo de agua y no suelen pelear.'
            : details[mainFactor].text}</p>
          {pair.some((item) => item.chosenSlug !== item.slug) && (
            <p data-testid="variety-note" className="mt-2 text-sm leading-relaxed">
              La respuesta es la de su especie: {pair.filter((item) => item.chosenSlug !== item.slug).map((item) => `${item.commonName} es una variedad de ${item.speciesName}`).join(' y ')}.
            </p>
          )}
        </div>
      </div>

      {separated ? (
        <Alternatives fish={fish} mates={mates} onChooseMate={onChooseMate} />
      ) : (
        <NextSteps pair={pair} liters={liters} tips={[details.size.tip, details.behavior.tip]} />
      )}

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 lg:items-start">
        {/* El acuario queda a la vista mientras se mueven las barras del agua. */}
        <div className="z-10 h-[270px] sm:h-[360px] lg:h-[460px] rounded-t-3xl lg:rounded-3xl overflow-hidden text-white bg-[radial-gradient(circle_at_50%_45%,#12508a_0%,#08264a_48%,#03101f_100%)] [@media(min-height:640px)]:sticky top-16 sm:top-[72px] lg:top-20">
          <AquariumScene
            model={scaleModelToLiters(BASE_MODEL, BASE_LITERS, Math.max(20, liters))}
            effect={effect}
            label={`Acuario en 3D con ${fish.commonName} y ${mate.fish.commonName}${separated ? ', separados por un cristal' : ''}.`}
          />
          <p className="absolute bottom-2 inset-x-0 px-4 text-center text-xs text-blue-100/85 pointer-events-none">
            {separated ? 'El cristal rojo los separa.' : 'Arrastra para girarlo.'} Dibujo orientativo.
          </p>
        </div>
        <div className="bg-white border border-[#dce4ef] rounded-b-3xl lg:rounded-3xl p-4 sm:p-6">
          <h3 className="text-xl font-black tracking-tight text-slate-900">Por qué</h3>
          <div className="mt-3 space-y-3">
            <FactorNote title="¿Alguno puede comerse al otro?" detail={{ status: details.size.status, text: details.size.text }} />
            <FactorNote title="¿Pelean o se molestan?" detail={{ status: details.behavior.status, text: details.behavior.text }} />
          </div>
          <h3 className="mt-7 text-xl font-black tracking-tight text-slate-900">¿Les sirve tu agua?</h3>
          <p className="mt-1 mb-4 text-slate-700 leading-relaxed">Mueve la bolita de cada barra y mira cómo está cada pez.</p>
          <WaterSimulator fish={pair} details={details} values={water}
            onChange={(factor, value) => {
              setWater((previous) => ({ ...previous, [factor]: value }));
              setLastFactor(factor);
            }} />
          <p className="mt-6 text-slate-700">
            Aprende a cuidarlos:{' '}
            <Link href={fish.href} className="font-bold text-[#245fc5] underline underline-offset-2">ficha de {fish.commonName}</Link>
            {' '}y{' '}
            <Link href={mate.fish.href} className="font-bold text-[#245fc5] underline underline-offset-2">ficha de {mate.fish.commonName}</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Lista corta de lo que hay que preparar para esta pareja. */
function NextSteps({ pair, liters, tips }: { pair: readonly [ExplorerFish, ExplorerFish]; liters: number; tips: readonly (string | undefined)[] }) {
  const water = getSharedWaterText(pair[0], pair[1]);
  const steps = [
    { title: `Usa un acuario de ${liters} litros o más`, text: 'Es lo mínimo para el que más espacio necesita. Los dos juntos agradecen más.' },
    ...(water ? [{ title: `Pon el agua a ${water}`, text: 'Es el agua que sirve para los dos. Abajo puedes probar otros valores.' }] : []),
    ...pair.map((fish) => ({ title: `Cuántos ${fish.commonName} tener`, text: getOwnKindNote(fish.slug).text })),
    ...tips.filter((tip): tip is string => Boolean(tip)).map((tip) => ({ title: 'Consejo para esta pareja', text: tip })),
  ];
  return (
    <section aria-labelledby="que-hacer" className="mt-6 bg-white border border-[#dce4ef] rounded-3xl p-4 sm:p-6">
      <h3 id="que-hacer" className="text-xl font-black tracking-tight text-slate-900">Qué necesitas para juntarlos</h3>
      <ol data-testid="next-steps" className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-4">
        {steps.map((step, index) => (
          <li key={`${step.title}-${step.text}`} className="flex gap-3">
            <span className="w-8 h-8 rounded-full bg-[#245fc5] text-white font-black flex items-center justify-center shrink-0" aria-hidden="true">{index + 1}</span>
            <p className="text-slate-700 leading-relaxed"><strong className="block text-slate-900">{step.title}</strong>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Si la pareja no funciona, ofrece compañeros que sí. */
function Alternatives({ fish, mates, onChooseMate }: Pick<PairResultProps, 'fish' | 'mates' | 'onChooseMate'>) {
  const good = mates.filter((mate) => mate.result.score === 'success').slice(0, SUGGESTED_MATES);
  return (
    <section aria-labelledby="mejores" className="mt-6 bg-white border border-[#dce4ef] rounded-3xl p-4 sm:p-6">
      <h3 id="mejores" className="text-xl font-black tracking-tight text-slate-900">
        {good.length > 0 ? `Mejor junta a ${fish.commonName} con uno de estos` : `${fish.commonName} no tiene compañeros fáciles`}
      </h3>
      {good.length > 0 ? (
        <ul data-testid="alternatives" className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {good.map(({ fish: item, result }) => (
            <li key={item.slug} className="min-w-0">
              <FishCard slug={item.slug} name={item.commonName} note={result.details[result.mainFactor].short} onChoose={() => onChooseMate(item.slug)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-slate-700 leading-relaxed">Con los de su especie: {getOwnKindNote(fish.slug).text}</p>
      )}
    </section>
  );
}
