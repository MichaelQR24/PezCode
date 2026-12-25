import type { ReactNode } from 'react';
import type { CalculatorSource } from './calculatorSources';

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  hint?: string;
}

/** Campo numérico: acepta punto o coma decimal y abre el teclado de números en el móvil. */
export function NumberField({ id, label, value, onChange, unit, hint }: NumberFieldProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-sm font-bold text-slate-800 mb-1.5">{label}</label>
      <div className="flex items-center gap-1 sm:gap-2 rounded-xl border border-[#c9d5e6] bg-white px-2 sm:px-3 min-h-12 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="w-full min-w-0 bg-transparent text-base sm:text-lg font-bold text-slate-900 tabular-nums outline-none"
        />
        {unit && <span className="text-sm text-slate-600 shrink-0">{unit}</span>}
      </div>
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-600 leading-relaxed">{hint}</p>}
    </div>
  );
}

/** Tarjeta de una calculadora: datos a un lado y resultado al otro. */
export function CalculatorCard({ title, intro, fields, result }: { title: string; intro: string; fields: ReactNode; result: ReactNode }) {
  return (
    <section className="bg-white border border-[#dce4ef] rounded-3xl overflow-hidden shadow-[0_4px_18px_rgba(19,40,74,0.05)] grid lg:grid-cols-2">
      <div className="p-5 sm:p-7">
        <h2 className="text-2xl font-black tracking-tight text-slate-900">{title}</h2>
        <p className="mt-1.5 mb-5 text-sm sm:text-base text-slate-600 leading-relaxed">{intro}</p>
        {fields}
      </div>
      <div aria-live="polite" className="bg-[#071a33] text-white p-5 sm:p-7 flex flex-col justify-center">{result}</div>
    </section>
  );
}

export function MainResult({ label, value, unit, testId }: { label: string; value: string; unit: string; testId?: string }) {
  return (
    <div>
      <p className="text-sm text-blue-100/85">{label}</p>
      <p data-testid={testId} className="mt-1 text-5xl font-black tracking-tight tabular-nums break-words">
        {value} <span className="text-2xl font-bold text-cyan-200">{unit}</span>
      </p>
    </div>
  );
}

export function ResultList({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <dl className="mt-5 divide-y divide-white/15 border-t border-white/15">
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-sm text-blue-100/85">{item.label}</dt>
          <dd className="font-bold text-right tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultNote({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-sm text-blue-100/90 leading-relaxed">{children}</p>;
}

/** Aviso cuando faltan datos o no son válidos. */
export function ResultError({ children }: { children: ReactNode }) {
  return <p role="alert" className="rounded-xl border border-amber-300/50 bg-amber-300/10 px-4 py-3 text-amber-100 leading-relaxed">{children}</p>;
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
