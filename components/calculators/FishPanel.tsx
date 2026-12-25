import Link from 'next/link';
import SpeciesPicture from '@/components/SpeciesPicture';
import { formatAmount } from '@/lib/calculatorUtils';
import type { PezCatalogEntry } from '@/lib/pecesFilters';
import { CalculatorCard, Explanation, MainResult, ResultError, ResultNote } from './CalculatorUI';
import type { LitersProps } from './LitersField';
import LitersField from './LitersField';

export type CalculatorFish = Pick<PezCatalogEntry, 'slug' | 'commonName' | 'minLiters' | 'volumeLabel' | 'tempLabel'>;

interface FishPanelProps extends LitersProps {
  species: readonly CalculatorFish[];
  /** Las fotos solo se cargan cuando la pestaña está abierta. */
  showList: boolean;
}

export default function FishPanel({ species, showList, ...props }: FishPanelProps) {
  const { liters } = props;
  const fitting = liters === null ? [] : species
    .filter((fish) => fish.minLiters !== null && fish.minLiters <= liters)
    .sort((a, b) => (b.minLiters ?? 0) - (a.minLiters ?? 0) || a.commonName.localeCompare(b.commonName, 'es'));
  const next = liters === null ? undefined : species
    .filter((fish) => fish.minLiters !== null && fish.minLiters > liters)
    .sort((a, b) => (a.minLiters ?? 0) - (b.minLiters ?? 0))[0];

  return (
    <>
      <CalculatorCard
        title="Qué peces caben"
        intro="Compara tus litros con el mínimo que indica la ficha de cada especie."
        fields={<LitersField id="peces-litros" {...props} />}
        result={liters === null ? <ResultError>Escribe los litros de agua de tu acuario.</ResultError> : (
          <>
            <MainResult label={`Especies para ${formatAmount(liters)} litros`} value={String(fitting.length)} unit={`de ${species.length}`} testId="fish-count" />
            <ResultNote>
              {next
                ? `La siguiente es ${next.commonName}, que necesita al menos ${formatAmount(next.minLiters ?? 0)} litros.`
                : 'Tu acuario alcanza el mínimo de todas las especies del catálogo.'}
            </ResultNote>
          </>
        )}
      />

      {showList && fitting.length > 0 && (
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
