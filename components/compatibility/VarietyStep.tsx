import type { ExplorerFish } from './explorerTypes';
import FishCard from './FishCard';

interface VarietyStepProps { fish: ExplorerFish; onChoose: (slug: string) => void; onBack: () => void }

/** Pregunta cuál de las variedades es. La primera opción sirve para quien no lo sabe. */
export default function VarietyStep({ fish, onChoose, onBack }: VarietyStepProps) {
  return (
    <>
      <ul data-testid="variety-picker" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        <li className="min-w-0">
          <FishCard slug={fish.slug} name="No lo sé" note={`Seguir con ${fish.speciesName}, sin variedad.`} onChoose={() => onChoose(fish.slug)} />
        </li>
        {fish.varieties.map((variety) => (
          <li key={variety.slug} className="min-w-0">
            <FishCard slug={variety.slug} name={variety.name} note={variety.trait} onChoose={() => onChoose(variety.slug)} />
          </li>
        ))}
      </ul>
      <button type="button" onClick={onBack} className="mt-5 px-4 min-h-11 rounded-full border border-[#9bbce9] bg-white text-[#1d4fa6] text-sm font-bold cursor-pointer hover:border-[#245fc5]">
        Elegir otro pez
      </button>
    </>
  );
}
