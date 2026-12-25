import { useState } from 'react';
import Link from 'next/link';
import SpeciesPicture from '@/components/SpeciesPicture';
import { formatAmount } from '@/lib/calculatorUtils';
import type { PezCatalogEntry } from '@/lib/pecesFilters';
import { getFishStyle, type SceneEffect } from '@/lib/aquarium3d/sceneModel';
import AquariumScene from './AquariumScene';
import { CalculatorCard, MainResult, ResultError, ResultNote } from './CalculatorUI';
import Explanation from './Explanation';
import type { PanelProps } from './LitersField';
import LitersField from './LitersField';

export type CalculatorFish = Pick<PezCatalogEntry, 'slug' | 'commonName' | 'minLiters' | 'volumeLabel' | 'tempLabel' | 'behaviors' | 'adultSizeMaxCm' | 'adultSizeLabel'>;

interface FishPanelProps extends PanelProps {
  species: readonly CalculatorFish[];
}

export default function FishPanel({ species, ...props }: FishPanelProps) {
  const { liters } = props;
  const fitting = liters === null ? [] : species
    .filter((fish) => fish.minLiters !== null && fish.minLiters <= liters)
    .sort((a, b) => (b.minLiters ?? 0) - (a.minLiters ?? 0) || a.commonName.localeCompare(b.commonName, 'es'));
  const next = liters === null ? undefined : species
    .filter((fish) => fish.minLiters !== null && fish.minLiters > liters)
    .sort((a, b) => (a.minLiters ?? 0) - (b.minLiters ?? 0))[0];

  const [chosenSlug, setChosenSlug] = useState<string | null>(null);
  // Si la especie elegida deja de caber, se vuelve al Betta o a la primera de la lista.
  const chosen = fitting.find((fish) => fish.slug === chosenSlug) ?? fitting.find((fish) => fish.slug === 'betta') ?? fitting[0];
  const effect: SceneEffect = chosen ? {
    kind: 'fish',
    slug: chosen.slug,
    count: chosen.behaviors.includes('cardumen') ? 8 : chosen.behaviors.includes('comunitario') ? 5 : 1,
    lengthCm: chosen.adultSizeMaxCm ?? getFishStyle(chosen.slug).drawCm,
  } : { kind: 'tank' };

  return (
    <>
      <CalculatorCard
        title="Qué peces caben"
        intro="Compara tus litros con el mínimo que indica la ficha de cada especie."
        fields={
          <div className="space-y-4">
            <LitersField id="peces-litros" {...props} />
            {props.model && chosen && (
              <div>
                <p className="text-sm font-bold text-slate-800 mb-2">Toca un pez para verlo en el acuario</p>
                <div role="group" aria-label="Pez que se muestra en el acuario" className="grid grid-cols-3 gap-2 max-h-[300px] overflow-y-auto p-1 -m-1">
                  {fitting.map((fish) => (
                    <button
                      key={fish.slug}
                      type="button"
                      aria-pressed={chosen.slug === fish.slug}
                      onClick={() => setChosenSlug(fish.slug)}
                      className={`rounded-xl overflow-hidden border-2 text-left cursor-pointer bg-white ${chosen.slug === fish.slug ? 'border-[#245fc5]' : 'border-[#dce4ef] hover:border-blue-300'}`}
                    >
                      <SpeciesPicture speciesId={fish.slug} speciesName={fish.commonName} preset="card" aspectClass="aspect-[16/10]" />
                      <span className="block px-1.5 py-1.5 text-xs font-bold text-slate-800 leading-tight">{fish.commonName}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        }
        scene={props.model && <AquariumScene model={props.model} effect={effect} label={chosen ? `Acuario en 3D con ${chosen.commonName}.` : 'Acuario en 3D.'} />}
        main={liters === null
          ? <ResultError>Escribe los litros de agua de tu acuario.</ResultError>
          : <MainResult label="Especies que caben" value={String(fitting.length)} unit={`de ${species.length}`} testId="fish-count" />}
        details={liters !== null && (
          <ResultNote>
            {chosen && (chosen.adultSizeLabel
              ? `${chosen.commonName}: de adulto mide ${chosen.adultSizeLabel}, y así de grande se ve en el acuario. `
              : `${chosen.commonName}: el tamaño del dibujo es orientativo. `)}
            {next
              ? `Con más litros, la siguiente especie es ${next.commonName}, desde ${formatAmount(next.minLiters ?? 0)} L.`
              : 'Tu acuario alcanza el mínimo de todas las especies del catálogo.'}
            {' '}Los dibujos y la cantidad de peces son orientativos.
          </ResultNote>
        )}
      />

      {props.model && fitting.length > 0 && (
        <ul data-testid="fish-list" className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {fitting.map((fish) => (
            <li key={fish.slug} className="min-w-0">
              <Link href={`/peces/${fish.slug}`} className="block h-full bg-white border border-[#dce4ef] hover:border-[#9bbce9] rounded-2xl overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <SpeciesPicture speciesId={fish.slug} speciesName={fish.commonName} preset="card" aspectClass="aspect-[16/10]" />
                <span className="block px-3 py-2.5">
                  <span className="block font-bold text-slate-900 leading-snug">{fish.commonName}</span>
                  <span className="block mt-0.5 text-xs text-slate-600">{fish.volumeLabel} · {fish.tempLabel}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Explanation>
        <h3>Cómo usar esta lista</h3>
        <ul>
          <li><strong>Son opciones, no una suma.</strong> Que quepan diez especies por separado no significa que quepan juntas.</li>
          <li><strong>El mínimo es por especie.</strong> La ficha indica también cuántos ejemplares debe tener el grupo.</li>
          <li><strong>Piensa en el tamaño adulto.</strong> Muchos peces se venden cuando todavía son crías.</li>
          <li><strong>Comprueba que puedan convivir.</strong> Usa el <Link href="/compatibilidad">comparador de compatibilidad</Link> antes de mezclar especies.</li>
        </ul>
        <h3>Por qué no damos un porcentaje de ocupación</h3>
        <p>
          Contar «litros por pez» parece exacto, pero no lo es. La cantidad de peces que aguanta un acuario depende del filtro, de
          la comida, de las plantas y de los cambios de agua. Añade pocos peces cada vez y mide el agua durante las semanas
          siguientes: el amoníaco y el nitrito deben seguir en 0.
        </p>
      </Explanation>
    </>
  );
}
