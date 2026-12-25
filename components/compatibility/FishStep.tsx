import { useState } from 'react';
import { Search } from 'lucide-react';
import { normalizeSearchText } from '@/lib/pecesFilters';
import type { ExplorerFish } from './explorerTypes';
import FishCard from './FishCard';

interface FishStepProps { species: readonly ExplorerFish[]; onChoose: (slug: string) => void }

/** Paso 1: el usuario toca su primer pez. */
export default function FishStep({ species, onChoose }: FishStepProps) {
  const [query, setQuery] = useState('');
  const search = normalizeSearchText(query);
  const found = species.filter((fish) => normalizeSearchText([fish.commonName, ...fish.varieties.map((variety) => variety.name)].join(' ')).includes(search));
  return (
    <>
      <label className="flex items-center gap-2 max-w-md rounded-xl border border-[#c9d5e6] bg-white px-3 min-h-12 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
        <Search className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
        <span className="sr-only">Buscar un pez</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Escribe el nombre de tu pez"
          className="w-full min-w-0 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-500" />
      </label>
      {found.length === 0 && <p className="mt-4 text-slate-700">No tenemos ese pez. Prueba con otro nombre.</p>}
      <ul data-testid="fish-picker" className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {found.map((fish) => (
          <li key={fish.slug} className="min-w-0"><FishCard slug={fish.slug} name={fish.commonName} varietyCount={fish.varieties.length} onChoose={() => onChoose(fish.slug)} /></li>
        ))}
      </ul>
    </>
  );
}
