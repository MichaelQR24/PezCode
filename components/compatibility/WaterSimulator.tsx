import { useId } from 'react';
import { CircleCheck, CircleX, type LucideIcon } from 'lucide-react';
import SpeciesPicture from '@/components/SpeciesPicture';
import { getOverlap, getWaterComfort, getWaterRange, type CompatibilityDetail, type CompatibilityFish, type Range, type WaterFactor } from '@/lib/compatibility';

interface Scale { factor: WaterFactor; label: string; help: string; unit: string; min: number; max: number; step: number }

const WATER_SCALES: readonly Scale[] = [
  { factor: 'temp', label: 'Temperatura', help: 'Se mide con un termómetro.', unit: ' °C', min: 10, max: 32, step: 0.5 },
  { factor: 'ph', label: 'pH', help: 'Dice si el agua es ácida (menos de 7) o alcalina (más de 7). Se mide con un test de tienda.', unit: '', min: 4, max: 9, step: 0.1 },
  { factor: 'gh', label: 'Dureza (GH)', help: 'Dice cuántos minerales tiene el agua. También se mide con un test.', unit: ' dGH', min: 0, max: 30, step: 0.5 },
];

type FishPair = readonly [CompatibilityFish, CompatibilityFish];
export type WaterValues = Record<WaterFactor, number>;

/** Agua de partida: la que sirve a los dos o, si no existe, la que prefiere el primero. */
export function getStartingWater([first, second]: FishPair): WaterValues {
  const middle = ({ factor, min, max, step }: Scale): number => {
    const range = getOverlap(getWaterRange(factor, first), getWaterRange(factor, second)) ?? getWaterRange(factor, first) ?? { min, max };
    const value = (range.min + range.max) / 2;
    const rounded = Math.round(value / step) * step;
    return Number((rounded < range.min || rounded > range.max ? value : rounded).toFixed(2));
  };
  const [temp, ph, gh] = WATER_SCALES.map(middle);
  return { temp, ph, gh };
}

const GREEN = '#34b37a';
const AMBER = '#f2b93b';
const GREY = '#cbd5e1';

/** Colorea la barra según a cuántos peces les sirve cada tramo. */
function getTrackColors(ranges: readonly (Range | null)[], { min, max }: Scale): string {
  const edges = [min, max, ...ranges.flatMap((range) => (range ? [range.min, range.max] : []))].sort((a, b) => a - b);
  const place = (value: number) => ((value - min) / (max - min)) * 100;
  const stops = edges.slice(1).map((end, index) => {
    const start = edges[index];
    const center = (start + end) / 2;
    const suited = ranges.filter((range) => range && center >= range.min && center <= range.max).length;
    const color = suited === 2 ? GREEN : suited === 1 ? AMBER : GREY;
    return `${color} ${place(start)}% ${place(end)}%`;
  });
  return `linear-gradient(to right, ${stops.join(', ')})`;
}

interface WaterSimulatorProps {
  fish: FishPair;
  details: Record<WaterFactor, CompatibilityDetail>;
  values: WaterValues;
  onChange: (factor: WaterFactor, value: number) => void;
}

/** El usuario mueve el agua y ve cómo está cada pez. */
export default function WaterSimulator({ fish, details, values, onChange }: WaterSimulatorProps) {
  const id = useId();
  const start = getStartingWater(fish);
  return (
    <div className="space-y-4">
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-slate-700" aria-label="Colores de la barra">
        {[[GREEN, 'Bien para los dos'], [AMBER, 'Solo para uno'], [GREY, 'Para ninguno']].map(([color, text]) => (
          <li key={text} className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />{text}
          </li>
        ))}
      </ul>
      {WATER_SCALES.map((scale) => {
        const { factor, label, help, unit, min, max, step } = scale;
        const value = values[factor];
        const ranges = fish.map((item) => getWaterRange(factor, item));
        const shared = getOverlap(ranges[0], ranges[1]);
        const comforts = fish.map((item) => getWaterComfort(factor, item, value));
        const areBothWell = comforts.every((comfort) => comfort.isComfortable);
        return (
          <section key={factor} data-testid={`water-${factor}`} className="rounded-2xl border border-[#dce4ef] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <label htmlFor={`${id}-${factor}`} className="font-black text-slate-900">{label}</label>
                <p className="text-sm text-slate-600">{help}</p>
              </div>
              <output htmlFor={`${id}-${factor}`} className="shrink-0 text-2xl font-black text-slate-900 tabular-nums">{value}{unit && <span className="text-base font-bold">{unit}</span>}</output>
            </div>
            <div className="relative h-11 mt-1">
              <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 h-3.5 rounded-full" style={{ background: getTrackColors(ranges, scale) }} aria-hidden="true">
                {/* Si solo coinciden en un valor, el tramo verde no tendría ancho. */}
                {shared && shared.min === shared.max && (
                  <span className="absolute inset-y-0 w-1.5 -translate-x-1/2" style={{ left: `${((shared.min - min) / (max - min)) * 100}%`, backgroundColor: GREEN }} />
                )}
              </div>
              <input
                id={`${id}-${factor}`}
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(event) => onChange(factor, Number(event.target.value))}
                aria-valuetext={`${value}${unit}. ${fish.map((item, index) => `${item.commonName}: ${comforts[index].short}`).join('. ')}`}
                className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer touch-pan-y rounded-full focus-visible:outline-2 focus-visible:outline-blue-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-[#17335f] [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-[#17335f]"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-2 mt-1">
              {fish.map((item, index) => {
                const { isComfortable, short, text } = comforts[index];
                const Icon: LucideIcon = isComfortable ? CircleCheck : CircleX;
                return (
                  <div key={item.slug} data-comfortable={isComfortable} className={`flex items-center gap-2.5 rounded-xl border p-2 ${isComfortable ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'}`}>
                    <div className="w-16 shrink-0 rounded-lg overflow-hidden" aria-hidden="true">
                      <SpeciesPicture speciesId={item.slug} speciesName={item.commonName} preset="card" aspectClass="aspect-[4/3]" />
                    </div>
                    <p className="min-w-0 text-sm leading-snug">
                      <span className="block text-xs">{item.commonName}</span>
                      <strong className="flex items-center gap-1"><Icon className={`w-4 h-4 shrink-0 ${isComfortable ? 'text-emerald-700' : 'text-rose-700'}`} aria-hidden="true" />{short}</strong>
                      <span className="block text-xs">{text}</span>
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-sm text-slate-800 leading-relaxed">
              {shared ? details[factor].text : `Ningún punto de la barra es verde: ${details[factor].text}`}
              {details[factor].tip && <> <strong>Qué hacer:</strong> {details[factor].tip}</>}
            </p>
            {shared && !areBothWell && (
              <button type="button" onClick={() => onChange(factor, start[factor])} className="mt-2 px-4 min-h-11 rounded-full bg-[#245fc5] hover:bg-[#1d4fa6] text-white text-sm font-bold cursor-pointer">
                Llevar a la zona verde
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
