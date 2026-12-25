import Link from 'next/link';
import { formatAmount, type Calculation, type TankInput, type TankResult } from '@/lib/calculatorUtils';
import { LITERS_PER_US_GALLON, convertDimensionValue, type LengthUnit } from '@/lib/volumeCalculator';
import { GLASS_SOURCE } from './calculatorSources';
import { CalculatorCard, Explanation, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';

const UNITS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'cm', label: 'Centímetros' },
  { value: 'in', label: 'Pulgadas' },
];

interface TankPanelProps {
  tank: TankInput;
  result: Calculation<TankResult>;
  onChange: (changes: Partial<TankInput>) => void;
}

export default function TankPanel({ tank, result, onChange }: TankPanelProps) {
  const changeUnit = (unit: LengthUnit) => {
    if (unit === tank.unit) return;
    onChange({
      unit,
      lengthRaw: convertDimensionValue(tank.lengthRaw, tank.unit, unit),
      widthRaw: convertDimensionValue(tank.widthRaw, tank.unit, unit),
      heightRaw: convertDimensionValue(tank.heightRaw, tank.unit, unit),
    });
  };

  return (
    <>
      <CalculatorCard
        title="Litros, grava y peso"
        intro="Cambia las medidas del ejemplo por las de tu acuario. Mide por dentro del vidrio."
        fields={
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Unidad de medida">
              {UNITS.map((unit) => (
                <button
                  key={unit.value}
                  type="button"
                  aria-pressed={tank.unit === unit.value}
                  onClick={() => changeUnit(unit.value)}
                  className={`px-4 min-h-11 rounded-full text-sm border cursor-pointer ${
                    tank.unit === unit.value
                      ? 'bg-[#e8f1ff] border-[#c3d9fa] text-[#2058b9] font-bold'
                      : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {unit.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <NumberField id="tank-largo" label="Largo" unit={tank.unit} value={tank.lengthRaw} onChange={(lengthRaw) => onChange({ lengthRaw })} />
              <NumberField id="tank-ancho" label="Ancho" unit={tank.unit} value={tank.widthRaw} onChange={(widthRaw) => onChange({ widthRaw })} />
              <NumberField id="tank-alto" label="Alto" unit={tank.unit} value={tank.heightRaw} onChange={(heightRaw) => onChange({ heightRaw })} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <NumberField id="tank-grava" label="Capa de grava" unit="cm" value={tank.substrateCmRaw} onChange={(substrateCmRaw) => onChange({ substrateCmRaw })} />
              <NumberField id="tank-borde" label="Sin llenar" unit="cm" hint="Del agua al borde." value={tank.gapCmRaw} onChange={(gapCmRaw) => onChange({ gapCmRaw })} />
              <NumberField id="tank-vidrio" label="Vidrio" unit="mm" hint="Solo para el peso." value={tank.glassMmRaw} onChange={(glassMmRaw) => onChange({ glassMmRaw })} />
            </div>
          </div>
        }
        result={result.ok ? (
          <>
            <MainResult label="Agua real de tu acuario" value={formatAmount(result.value.waterLiters)} unit="litros" testId="tank-water" />
            <ResultList items={[
              { label: 'Capacidad hasta el borde', value: `${formatAmount(result.value.grossLiters)} L (${formatAmount(result.value.grossLiters / LITERS_PER_US_GALLON)} gal US)` },
              { label: 'Grava que necesitas', value: `${formatAmount(result.value.gravelKg)} kg` },
              { label: 'Peso aproximado, ya lleno', value: `${formatAmount(result.value.weightKg, 0)} kg` },
            ]} />
            <ResultNote>Usa los litros de agua real para el calentador, el filtro y los medicamentos. Las otras calculadoras de esta página ya los toman de aquí.</ResultNote>
          </>
        ) : <ResultError>{result.error}</ResultError>}
      />

      <Explanation sources={[GLASS_SOURCE]}>
        <h3>Cómo se calculan los litros de una pecera</h3>
        <Formula>Largo × ancho × alto (en cm) ÷ 1000 = litros de capacidad</Formula>
        <p>
          Esa es la capacidad con el agua hasta el borde. El agua real es menor, porque no llenas hasta arriba y porque la grava
          ocupa sitio. Aquí se resta el espacio sin llenar y el volumen de los granos. El agua que queda entre ellos sí cuenta.
        </p>
        <h3>Un ejemplo</h3>
        <p>
          Un acuario de 60 × 30 × 35 cm tiene 63 litros de capacidad. Con 5 cm de grava y 3 cm sin llenar, quedan unos 52.5
          litros de agua. Lleva 13.5 kg de grava y, con vidrio de 6 mm, pesa unos 78 kg ya lleno.
        </p>
        <h3>Qué no incluye</h3>
        <ul>
          <li><strong>Rocas y troncos:</strong> desplazan agua y suman peso. Si tienes muchos, el agua real será algo menor.</li>
          <li><strong>Tapa, equipos y mueble:</strong> súmalos al peso si vas a comprobar cuánto aguanta un soporte. Para acuarios grandes, consulta con un profesional si el suelo lo resiste.</li>
          <li><strong>Otros sustratos:</strong> la grava seca pesa cerca de 1.5 kg por litro. Los suelos para plantas suelen pesar menos: guíate por los litros que indica la bolsa.</li>
          <li><strong>Acuarios curvos o con esquinas cortadas:</strong> la fórmula es para acuarios rectangulares. Para otras formas, cuenta los litros al llenarlo con un balde de medida conocida.</li>
        </ul>
        <p>Cuando tengas los litros, sigue con la <Link href="/aprende/ciclado">guía del ciclado</Link> antes de comprar peces.</p>
      </Explanation>
    </>
  );
}
