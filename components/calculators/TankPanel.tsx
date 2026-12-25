import Link from 'next/link';
import { formatAmount, type Calculation, type TankInput, type TankResult } from '@/lib/calculatorUtils';
import type { SceneEffect, SceneModel } from '@/lib/aquarium3d/sceneModel';
import { DIM_COLORS } from '@/lib/aquarium3d/drawScene';
import { LITERS_PER_US_GALLON, convertDimensionValue, type LengthUnit } from '@/lib/volumeCalculator';
import AquariumScene from './AquariumScene';
import { GLASS_SOURCE } from './calculatorSources';
import { CalculatorCard, Explanation, Formula, MainResult, NumberField, ResultError, ResultList, ResultNote } from './CalculatorUI';

const TANK_EFFECT: SceneEffect = { kind: 'tank' };

const UNITS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'cm', label: 'Centímetros' },
  { value: 'in', label: 'Pulgadas' },
];

/** Tamaños corrientes para empezar sin medir (cm). */
const PRESETS: readonly { label: string; size: readonly [number, number, number] }[] = [
  { label: 'Nano', size: [30, 30, 30] },
  { label: 'Pequeño', size: [60, 30, 35] },
  { label: 'Mediano', size: [80, 35, 45] },
  { label: 'Grande', size: [120, 45, 55] },
];

interface TankPanelProps {
  model: SceneModel | null;
  tank: TankInput;
  result: Calculation<TankResult>;
  onChange: (changes: Partial<TankInput>) => void;
}

export default function TankPanel({ model, tank, result, onChange }: TankPanelProps) {
  const changeUnit = (unit: LengthUnit) => {
    if (unit === tank.unit) return;
    onChange({
      unit,
      lengthRaw: convertDimensionValue(tank.lengthRaw, tank.unit, unit),
      widthRaw: convertDimensionValue(tank.widthRaw, tank.unit, unit),
      heightRaw: convertDimensionValue(tank.heightRaw, tank.unit, unit),
    });
  };

  const choosePreset = ([length, width, height]: readonly [number, number, number]) => onChange({
    lengthRaw: convertDimensionValue(String(length), 'cm', tank.unit),
    widthRaw: convertDimensionValue(String(width), 'cm', tank.unit),
    heightRaw: convertDimensionValue(String(height), 'cm', tank.unit),
  });
  const isPreset = (size: readonly number[]) => result.ok
    && [result.value.lengthCm, result.value.widthCm, result.value.heightCm].every((value, index) => Math.abs(value - size[index]) < 0.1);
  const inCm = tank.unit === 'cm';
  const chipClass = (active: boolean) => `px-3.5 min-h-11 rounded-full text-sm border cursor-pointer ${
    active ? 'bg-[#e8f1ff] border-[#c3d9fa] text-[#2058b9] font-bold' : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'
  }`;

  return (
    <>
      <CalculatorCard
        title="Arma tu acuario"
        intro="Elige un tamaño o mueve las barras: el acuario cambia contigo. Mide por dentro del vidrio."
        fields={
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Tamaños de ejemplo">
              {PRESETS.map((preset) => (
                <button key={preset.label} type="button" aria-pressed={isPreset(preset.size)} onClick={() => choosePreset(preset.size)} className={chipClass(isPreset(preset.size))}>
                  {preset.label}
                </button>
              ))}
            </div>
            <NumberField id="tank-largo" label="Largo" unit={tank.unit} color={DIM_COLORS.length} slider={inCm ? { min: 20, max: 200, step: 1 } : { min: 8, max: 80, step: 0.5 }} value={tank.lengthRaw} onChange={(lengthRaw) => onChange({ lengthRaw })} />
            <NumberField id="tank-ancho" label="Ancho" unit={tank.unit} color={DIM_COLORS.width} slider={inCm ? { min: 15, max: 80, step: 1 } : { min: 6, max: 32, step: 0.5 }} value={tank.widthRaw} onChange={(widthRaw) => onChange({ widthRaw })} />
            <NumberField id="tank-alto" label="Alto" unit={tank.unit} color={DIM_COLORS.height} slider={inCm ? { min: 15, max: 80, step: 1 } : { min: 6, max: 32, step: 0.5 }} value={tank.heightRaw} onChange={(heightRaw) => onChange({ heightRaw })} />
            <NumberField id="tank-grava" label="Capa de grava" unit="cm" slider={{ min: 0, max: 15, step: 0.5 }} value={tank.substrateCmRaw} onChange={(substrateCmRaw) => onChange({ substrateCmRaw })} />
            <details className="rounded-xl border border-[#dce4ef] px-4">
              <summary className="min-h-11 flex items-center font-bold text-sm text-slate-800 cursor-pointer">Más opciones</summary>
              <div className="space-y-3 pb-4">
                <NumberField id="tank-borde" label="Espacio sin llenar" unit="cm" slider={{ min: 0, max: 15, step: 0.5 }} hint="Del agua al borde." value={tank.gapCmRaw} onChange={(gapCmRaw) => onChange({ gapCmRaw })} />
                <NumberField id="tank-vidrio" label="Grosor del vidrio" unit="mm" slider={{ min: 3, max: 19, step: 1 }} hint="Solo cambia el peso." value={tank.glassMmRaw} onChange={(glassMmRaw) => onChange({ glassMmRaw })} />
                <div className="flex flex-wrap gap-2" role="group" aria-label="Unidad de medida">
                  {UNITS.map((unit) => (
                    <button key={unit.value} type="button" aria-pressed={tank.unit === unit.value} onClick={() => changeUnit(unit.value)} className={chipClass(tank.unit === unit.value)}>
                      {unit.label}
                    </button>
                  ))}
                </div>
              </div>
            </details>
          </div>
        }
        scene={model && <AquariumScene model={model} effect={TANK_EFFECT} label="Acuario en 3D con las medidas, la grava y el agua que elegiste." />}
        main={result.ok
          ? <MainResult label="Agua real" value={formatAmount(result.value.waterLiters)} unit="litros" testId="tank-water" />
          : <ResultError>{result.error}</ResultError>}
        details={result.ok && (
          <>
            <ResultList items={[
              { label: 'Capacidad hasta el borde', value: `${formatAmount(result.value.grossLiters)} L` },
              { label: 'En galones US', value: formatAmount(result.value.grossLiters / LITERS_PER_US_GALLON) },
              { label: 'Grava que necesitas', value: `${formatAmount(result.value.gravelKg)} kg` },
              { label: 'Peso aproximado, ya lleno', value: `${formatAmount(result.value.weightKg, 0)} kg` },
            ]} />
            <ResultNote>Usa los litros de agua real para los equipos y los medicamentos. Las otras calculadoras ya los toman de aquí.</ResultNote>
          </>
        )}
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
