import { getGhRange, getOverlap, getPhRange, getTempRange, type CompatibilityDetail, type CompatibilityFactor, type CompatibilityFish, type Range } from '@/lib/compatibility';
import FactorNote from './FactorNote';

const SCALES = [
  { factor: 'temp', label: 'Temperatura', unit: ' °C', axis: { min: 10, max: 32 }, read: getTempRange },
  { factor: 'ph', label: 'pH', unit: '', axis: { min: 4, max: 9 }, read: getPhRange },
  { factor: 'gh', label: 'Dureza del agua', unit: ' dGH', axis: { min: 0, max: 30 }, read: getGhRange },
] as const;

interface WaterRangesProps {
  fish: readonly [CompatibilityFish, CompatibilityFish];
  details: Record<CompatibilityFactor, CompatibilityDetail>;
}

/** Lo que pide cada pez en la misma escala: la franja verde es el agua que sirve para los dos. */
export default function WaterRanges({ fish, details }: WaterRangesProps) {
  return (
    <div className="space-y-6">
      {SCALES.map(({ factor, label, unit, axis, read }) => {
        const ranges = [read(fish[0]), read(fish[1])] as const;
        const shared = getOverlap(ranges[0], ranges[1]);
        const place = (range: Range) => {
          const size = axis.max - axis.min;
          return { left: `${((range.min - axis.min) / size) * 100}%`, width: `${((range.max - range.min) / size) * 100}%` };
        };
        return (
          <div key={factor}>
            <h4 className="font-bold text-slate-900">{label}</h4>
            <div className="relative mt-2 mb-3 space-y-2">
              {shared && <div className="absolute -inset-y-1 rounded-md bg-emerald-200/80 border-x-2 border-emerald-600 min-w-1" style={place(shared)} aria-hidden="true" />}
              {fish.map((item, index) => {
                const range = ranges[index];
                return (
                  <div key={item.slug} className="relative">
                    <p className="flex justify-between gap-3 text-xs text-slate-700">
                      <span className="font-bold">{item.commonName}</span>
                      <span className="tabular-nums">{range ? `${range.min} a ${range.max}${unit}` : 'Sin dato'}</span>
                    </p>
                    <div className="relative mt-1 h-2.5 rounded-full bg-slate-300/50" aria-hidden="true">
                      {range && <span className={`absolute inset-y-0 rounded-full ${index === 0 ? 'bg-[#245fc5]' : 'bg-[#c2570c]'}`} style={place(range)} />}
                    </div>
                  </div>
                );
              })}
            </div>
            <FactorNote detail={details[factor]} />
          </div>
        );
      })}
    </div>
  );
}
