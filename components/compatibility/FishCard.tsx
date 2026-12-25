import SpeciesPicture from '@/components/SpeciesPicture';

interface FishCardProps {
  slug: string;
  name: string;
  /** Motivo corto debajo del nombre. */
  note?: string;
  /** Avisa de que después se podrá elegir la variedad. */
  varietyCount?: number;
  onChoose: () => void;
}

/** Foto grande que se toca para elegir un pez. */
export default function FishCard({ slug, name, note, varietyCount = 0, onChoose }: FishCardProps) {
  return (
    <button type="button" onClick={onChoose}
      className="w-full h-full flex flex-col rounded-2xl overflow-hidden border-2 border-[#dce4ef] hover:border-[#245fc5] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
      <span className="block w-full"><SpeciesPicture speciesId={slug} speciesName={name} preset="card" aspectClass="aspect-[16/11]" /></span>
      <span className="block px-3 py-2.5">
        <span className="block font-bold text-slate-900 leading-tight">{name}</span>
        {note && <span className="block mt-1 text-sm text-slate-700 leading-snug">{note}</span>}
        {varietyCount > 0 && <span className="block mt-1 text-sm font-semibold text-[#1d4fa6]">{varietyCount} {varietyCount === 1 ? 'variedad' : 'variedades'}</span>}
      </span>
    </button>
  );
}
