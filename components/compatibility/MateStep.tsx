import { useState } from 'react';
import { Check } from 'lucide-react';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getOwnKindNote, type CompatibilityStatus } from '@/lib/compatibility';
import type { ExplorerFish, Mate } from './explorerTypes';
import FactorNote from './FactorNote';
import FishCard from './FishCard';
import { STATUS_ORDER, STATUS_STYLE } from './statusStyle';

interface MateStepProps {
  fish: ExplorerFish;
  mates: readonly Mate[];
  onChoose: (slug: string) => void;
  onChangeFish: () => void;
}

/** Paso 2: confirma el pez elegido y pide su compañero. */
export default function MateStep({ fish, mates, onChoose, onChangeFish }: MateStepProps) {
  const countOf = (status: CompatibilityStatus) => mates.filter((mate) => mate.result.score === status).length;
  const [status, setStatus] = useState<CompatibilityStatus>(() => STATUS_ORDER.find((item) => countOf(item) > 0) ?? 'success');
  const listed = mates.filter((mate) => mate.result.score === status);
  return (
    <>
      <div data-testid="chosen-fish" className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border-2 border-[#245fc5] bg-[#eef4ff] p-3">
        <div className="w-24 sm:w-28 rounded-xl overflow-hidden shrink-0">
          <SpeciesPicture speciesId={fish.chosenSlug} speciesName={fish.commonName} preset="card" aspectClass="aspect-[16/11]" />
        </div>
        <p className="flex-1 min-w-0 text-slate-800">
          <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-800"><Check className="w-4 h-4" aria-hidden="true" />Elegiste</span>
          <span className="block text-xl font-black text-slate-900 leading-tight">{fish.commonName}</span>
        </p>
        <button type="button" onClick={onChangeFish} className="px-4 min-h-11 rounded-full border border-[#9bbce9] bg-white text-[#1d4fa6] text-sm font-bold cursor-pointer hover:border-[#245fc5]">
          Cambiar pez
        </button>
      </div>

      <div role="group" aria-label="Filtrar compañeros" className="mt-5 grid sm:grid-cols-3 gap-2">
        {STATUS_ORDER.map((item) => {
          const { listLabel, Icon, iconClass, box } = STATUS_STYLE[item];
          return (
            <button key={item} type="button" aria-pressed={status === item} onClick={() => setStatus(item)}
              className={`flex items-center gap-2 px-4 min-h-12 rounded-xl border-2 text-left cursor-pointer ${status === item ? `${box} font-bold !border-current` : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'}`}>
              <Icon className={`w-5 h-5 shrink-0 ${iconClass}`} aria-hidden="true" />
              {listLabel} ({countOf(item)})
            </button>
          );
        })}
      </div>

      {listed.length === 0 ? (
        <p className="mt-5 text-slate-800 leading-relaxed">
          {status === 'success' ? `${fish.commonName} no tiene compañeros fáciles. Toca las otras listas para ver el motivo de cada pez.` : 'No hay ningún pez en esta lista.'}
        </p>
      ) : (
        <ul data-testid="mate-list" className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {listed.map(({ fish: item, result }) => (
            <li key={item.slug} className="min-w-0">
              <FishCard slug={item.slug} name={item.commonName} note={result.details[result.mainFactor].short} varietyCount={item.varieties.length} onChoose={() => onChoose(item.slug)} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 max-w-2xl">
        <FactorNote title={`¿Y con otro ${fish.speciesName}${fish.varieties.length > 0 ? ' de cualquier variedad' : ''}?`} detail={getOwnKindNote(fish.slug)} />
        {fish.varieties.length > 0 && (
          <ul aria-label={`Variedades de ${fish.speciesName}`} className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
            {fish.varieties.map((variety) => (
              <li key={variety.slug} className="min-w-0 text-sm text-slate-800 leading-tight">
                <span className="block rounded-lg overflow-hidden mb-1"><SpeciesPicture speciesId={variety.slug} speciesName={variety.name} preset="card" aspectClass="aspect-[16/11]" /></span>
                {variety.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
