import GuideCard from '@/components/GuideCard';
import { getGuidesForSpecies } from '@/lib/guides';

/** Guías relacionadas con una especie, para el final de su ficha. */
export default function MoreArticles({ speciesId }: { speciesId: string }) {
  return (
    <section aria-labelledby="guias-relacionadas">
      <h2 id="guias-relacionadas" className="text-2xl font-black text-slate-900 tracking-tight mb-5">
        Guías para cuidarlo mejor
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {getGuidesForSpecies(speciesId).map((guide) => <GuideCard key={guide.id} guide={guide} />)}
      </div>
    </section>
  );
}
