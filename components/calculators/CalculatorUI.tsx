import { useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react';
import { Info, Lock, TriangleAlert } from 'lucide-react';
import type { FieldGuide, FieldNote } from '@/lib/calculatorFields';
import { parseDimensionInput } from '@/lib/volumeCalculator';
import type { CalculatorSource } from './calculatorSources';

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  /** Límites de la barra y explicación del valor actual. */
  guide: FieldGuide;
  /** Color de la medida en la escena 3D. */
  color?: string;
}

const NOTE_STYLE: Record<FieldNote['tone'], { box: string; Icon: typeof Info }> = {
  dato: { box: 'bg-[#f3f7fd] text-slate-700', Icon: Info },
  aviso: { box: 'bg-amber-50 text-amber-950 border border-amber-300', Icon: TriangleAlert },
  limite: { box: 'bg-[#fff1ec] text-[#7a2413] border border-[#f3a48d]', Icon: Lock },
};

function getNoteTitle(note: FieldNote): string | null {
  if (note.tone === 'aviso') return 'Ten en cuenta';
  if (note.tone === 'dato') return null;
  return note.edge === 'min' ? 'Llegaste al mínimo' : 'Llegaste al máximo';
}

function FieldNoteBox({ id, note }: { id: string; note: FieldNote }) {
  const { box, Icon } = NOTE_STYLE[note.tone];
  const title = getNoteTitle(note);
  return (
    <p id={id} data-tone={note.tone} className={`flex gap-2 rounded-xl px-3 py-2 text-[13px] leading-snug ${box}`}>
      <Icon className="w-4 h-4 mt-px shrink-0" aria-hidden="true" />
      <span>{title && <strong>{title}. </strong>}{note.text}</span>
    </p>
  );
}

/** Campo numérico con barra deslizante y su explicación: acepta punto o coma decimal. */
export function NumberField({ id, label, value, onChange, unit, guide: { slider, note }, color }: NumberFieldProps) {
  const parsed = parseDimensionInput(value) ?? slider.min;
  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-bold text-slate-800">
          {color && <span className="w-3 h-3 rounded-full border border-slate-400/50 shrink-0" style={{ backgroundColor: color }} aria-hidden="true" />}
          {label}
        </label>
        <div className="flex items-center gap-1.5 w-28 shrink-0 rounded-xl border border-[#c9d5e6] bg-white px-2.5 min-h-11 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onFocus={(event) => event.target.select()}
            aria-describedby={`${id}-nota`}
            className="w-full min-w-0 bg-transparent text-base font-bold text-slate-900 tabular-nums outline-none"
          />
          {unit && <span className="text-sm text-slate-600 shrink-0">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label}: barra`}
        aria-describedby={`${id}-nota`}
        min={slider.min}
        max={slider.max}
        step={slider.step}
        value={Math.min(slider.max, Math.max(slider.min, parsed))}
        onChange={(event) => onChange(event.target.value)}
        className={`block w-full h-11 cursor-pointer touch-pan-y rounded-full -outline-offset-8 focus-visible:outline-2 focus-visible:outline-[#7fb0f5] ${note.tone === 'limite' ? 'accent-[#c2410c]' : 'accent-[#245fc5]'}`}
      />
      <div className="-mt-2 mb-2 flex justify-between text-xs text-slate-600 tabular-nums" aria-hidden="true">
        <span className={note.edge === 'min' ? 'font-bold text-[#7a2413]' : undefined}>{slider.min}{unit && ` ${unit}`}</span>
        <span className={note.edge === 'max' ? 'font-bold text-[#7a2413]' : undefined}>{slider.max}{unit && ` ${unit}`}</span>
      </div>
      <FieldNoteBox id={`${id}-nota`} note={note} />
    </div>
  );
}

interface CalculatorCardProps {
  title: string;
  intro: string;
  fields: ReactNode;
  /** Escena 3D; se omite mientras la pestaña está cerrada. */
  scene: ReactNode;
  /** Resultado principal, escrito sobre la escena. */
  main: ReactNode;
  details?: ReactNode;
}

/** Tarjeta de una calculadora: datos a un lado, acuario 3D al otro y detalles debajo. */
export function CalculatorCard({ title, intro, fields, scene, main, details }: CalculatorCardProps) {
  /** En el móvil la escena acompaña a las barras. Al escribir se suelta, para no tapar el campo con el teclado abierto. */
  const [isPinned, setIsPinned] = useState(true);
  const handleFocus = (event: FocusEvent<HTMLElement>) => {
    if (event.target.matches('input[type="text"]')) setIsPinned(false);
  };
  // Vuelve al soltar una barra y no al salir del campo: así nunca aparece encima de lo que se está tocando.
  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    if (event.target instanceof HTMLInputElement && event.target.type === 'range') setIsPinned(true);
  };

  return (
    <section className="bg-white border border-[#dce4ef] rounded-3xl overflow-clip shadow-[0_4px_18px_rgba(19,40,74,0.05)]">
      <div onFocus={handleFocus} onPointerUp={handlePointerUp} className="lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr]">
        <div className="p-5 sm:px-7 sm:pt-7 lg:pb-3">
          <h2 className="text-2xl font-black tracking-tight text-slate-900">{title}</h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">{intro}</p>
        </div>
        <div className={`z-10 h-[330px] sm:h-[440px] lg:h-auto lg:col-start-2 lg:row-span-2 lg:row-start-1 text-white bg-[radial-gradient(circle_at_50%_45%,#12508a_0%,#08264a_48%,#03101f_100%)] ${isPinned ? 'max-lg:[@media(min-height:640px)]:sticky top-16 sm:top-[72px]' : ''}`}>
          <div className="relative h-full lg:h-[600px] lg:max-h-[calc(100vh-88px)] lg:sticky lg:top-20">
            {scene}
            <div aria-live="polite" className="absolute left-4 sm:left-6 top-4 max-w-[calc(100%-11.5rem)] pointer-events-none">{main}</div>
            <p className="absolute bottom-2.5 inset-x-0 px-4 text-center text-xs text-blue-100/85 pointer-events-none">Arrastra para girarlo. La lata mide 12 cm.</p>
          </div>
        </div>
        <div className="p-5 sm:px-7 sm:pb-7 lg:pt-3 min-w-0">{fields}</div>
      </div>
      {details && <div className="bg-[#071a33] text-white px-5 sm:px-7 py-5">{details}</div>}
    </section>
  );
}

export function MainResult({ label, value, unit, testId }: { label: string; value: string; unit: string; testId?: string }) {
  return (
    <div>
      <p className="text-sm text-blue-100">{label}</p>
      <p data-testid={testId} className="mt-0.5 text-3xl sm:text-5xl font-black tracking-tight leading-none tabular-nums">
        {value} <span className="text-lg sm:text-2xl font-bold text-cyan-200">{unit}</span>
      </p>
    </div>
  );
}

export function ResultList({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <dl className="grid sm:auto-cols-fr sm:grid-flow-col divide-y sm:divide-y-0 sm:divide-x divide-white/15">
      {items.map((item) => (
        <div key={item.label} className="flex sm:block items-baseline justify-between gap-4 py-2.5 sm:py-0 sm:px-5 sm:first:pl-0">
          <dt className="text-sm text-blue-100/85">{item.label}</dt>
          <dd className="sm:mt-1 sm:text-xl font-bold text-right sm:text-left tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultNote({ children }: { children: ReactNode }) {
  return <p className="mt-4 first:mt-0 text-sm text-blue-100/90 leading-relaxed">{children}</p>;
}

/** Aviso cuando faltan datos o no son válidos. */
export function ResultError({ children }: { children: ReactNode }) {
  return <p role="alert" className="rounded-xl border border-amber-300/60 bg-[#2b2208]/90 px-3 py-2 text-sm text-amber-100 leading-relaxed">{children}</p>;
}

export function Explanation({ children, sources = [] }: { children: ReactNode; sources?: readonly CalculatorSource[] }) {
  return (
    <div className="mt-8 max-w-3xl text-slate-700 leading-relaxed [&_h3]:text-xl [&_h3]:font-black [&_h3]:tracking-tight [&_h3]:text-slate-900 [&_h3]:mt-8 [&_h3]:mb-2.5 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:mb-3 [&_a]:text-[#245fc5] [&_a]:font-bold [&_a]:underline [&_a]:underline-offset-2">
      {children}
      {sources.length > 0 && (
        <>
          <h3>Fuentes consultadas</h3>
          <ul className="text-sm">
            {sources.map((source) => (
              <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function Formula({ children }: { children: ReactNode }) {
  return <p className="rounded-xl bg-[#edf4ff] border border-[#cfe0fa] px-4 py-3 font-bold text-slate-900">{children}</p>;
}
