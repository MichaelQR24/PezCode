import type { ReactNode } from 'react';
import type { CalculatorSource } from './calculatorSources';

/** Texto explicativo bajo una herramienta, con sus fuentes. */
export default function Explanation({ children, sources = [] }: { children: ReactNode; sources?: readonly CalculatorSource[] }) {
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
