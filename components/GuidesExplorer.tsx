'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import GuideCard from '@/components/GuideCard';
import { GUIDE_TOPICS, type GuideTopic } from '@/app/aprende/guideTopics';
import type { GuideSummary } from '@/lib/guides';
import { normalizeSearchText } from '@/lib/pecesFilters';

export default function GuidesExplorer({ guides }: { guides: readonly GuideSummary[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<GuideTopic | ''>('');

  const results = useMemo(() => {
    const words = normalizeSearchText(query).split(/\s+/).filter(Boolean);
    return guides.filter((guide) => {
      if (topic && guide.topic !== topic) return false;
      const text = normalizeSearchText(`${guide.title} ${guide.excerpt} ${guide.topic} ${guide.level}`);
      return words.every((word) => text.includes(word));
    });
  }, [guides, query, topic]);
  const visibleTopics = GUIDE_TOPICS.filter((name) => results.some((guide) => guide.topic === name));

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      <section className="relative overflow-hidden bg-[#020617] text-white text-center pt-10 sm:pt-12 pb-12 sm:pb-14 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617] pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">Guías de acuariofilia</h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto mb-6">
            Aprende a montar tu acuario, cuidar a tus peces y resolver los problemas más comunes.
          </p>
          <label className="max-w-xl mx-auto bg-white text-slate-900 flex items-center gap-3 px-4 rounded-2xl shadow-[0_14px_40px_rgba(0,0,0,0.35)] focus-within:ring-2 focus-within:ring-cyan-400">
            <Search className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
            <input
              id="guides-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca una guía..."
              aria-label="Buscar guías"
              className="w-full min-w-0 py-3.5 bg-transparent text-sm sm:text-base outline-none placeholder:text-slate-500"
            />
          </label>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">
        <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filtrar por tema">
          {(['', ...GUIDE_TOPICS] as const).map((name) => (
            <button
              key={name || 'todas'}
              type="button"
              aria-pressed={topic === name}
              onClick={() => setTopic(name)}
              className={`px-3.5 min-h-11 rounded-full text-sm border transition-colors cursor-pointer ${
                topic === name
                  ? 'bg-[#e8f1ff] border-[#c3d9fa] text-[#2058b9] font-bold'
                  : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'
              }`}
            >
              {name || 'Todas'}
            </button>
          ))}
        </div>
        <p data-testid="guides-result-count" role="status" className="text-sm font-bold text-slate-600 mb-6">
          {results.length} {results.length === 1 ? 'guía' : 'guías'}
        </p>

        {results.length === 0 ? (
          <div className="bg-white border border-[#dce4ef] rounded-2xl p-8 text-center">
            <p className="font-bold text-slate-900">No hay guías con esa búsqueda.</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setTopic(''); }}
              className="mt-3 min-h-11 px-4 rounded-xl bg-[#edf4ff] text-[#245fc5] text-sm font-bold cursor-pointer"
            >
              Ver todas las guías
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {visibleTopics.map((name) => (
              <section key={name} aria-label={name}>
                <h2 className="text-2xl font-black tracking-tight mb-4">{name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.filter((guide) => guide.topic === name).map((guide) => <GuideCard key={guide.id} guide={guide} />)}
                </div>
              </section>
            ))}
          </div>
        )}
        <p className="mt-8 text-sm text-slate-600">Las imágenes son ilustrativas. Las de peces y gambas están creadas con IA.</p>
      </div>
    </div>
  );
}
