'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Droplets,
  Info,
  Ruler,
  Search,
  SlidersHorizontal,
  Thermometer,
  X,
} from 'lucide-react';
import WaveSeparator from '@/components/WaveSeparator';
import SpeciesPicture from '@/components/SpeciesPicture';
import {
  INITIAL_PECES_FILTERS,
  PECES_GROUPS,
  filterAndSortPeces,
  getHomeCategoryFilters,
  getMatchingVarieties,
  type PecesBehaviorFilter,
  type PecesCareGroup,
  type PecesFilterState,
  type PecesSizeCategory,
  type PecesSortOption,
  type PezCatalogEntry,
} from '@/lib/pecesFilters';
import type { FishDifficultyLevel } from '@/lib/fishOfTheDay';
import { clearTransferredVolume, readTransferredVolume } from '@/lib/volumeTransfer';

interface PecesExplorerProps {
  species: readonly PezCatalogEntry[];
}

type PecesChip = Pick<PecesFilterState, 'group' | 'onlyWithVarieties'> & { label: string };

const CHIPS: readonly PecesChip[] = [
  { label: 'Todos', group: '', onlyWithVarieties: false },
  { label: 'Con variedades', group: '', onlyWithVarieties: true },
  ...PECES_GROUPS.map((group) => ({ label: group, group, onlyWithVarieties: false })),
];

function countVarieties(species: readonly PezCatalogEntry[]): number {
  return species.reduce((total, fish) => total + fish.varieties.length, 0);
}

function pluralize(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

function getCardAction(fish: PezCatalogEntry, query: string): string {
  const matches = getMatchingVarieties(fish, query);
  if (matches.length > 0 && matches.length < fish.varieties.length) {
    return `Incluye ${matches.map((variety) => variety.name).join(', ')}`;
  }
  if (fish.varieties.length === 0) return 'Ver ficha';
  return fish.varieties.length === 1 ? 'Ver su variedad' : `Ver sus ${fish.varieties.length} variedades`;
}

export default function PecesExplorer({ species }: PecesExplorerProps) {
  const [filters, setFilters] = useState<PecesFilterState>(INITIAL_PECES_FILTERS);
  const [showFilters, setShowFilters] = useState(false);
  const [transferredFromHome, setTransferredFromHome] = useState<string | null>(null);

  // Hidratación segura: leer volumen transferido desde Inicio (?litros=... o sessionStorage) solo en cliente
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const queryParam = params.get('q');
    if (queryParam !== null) {
      setFilters((prev) => ({ ...prev, query: queryParam.trim().slice(0, 100) }));
      clearTransferredVolume();
      return;
    }
    const categoryFilters = getHomeCategoryFilters(params.get('categoria'));
    if (categoryFilters) {
      setFilters({ ...INITIAL_PECES_FILTERS, ...categoryFilters });
      clearTransferredVolume();
      return;
    }
    const litrosParam = params.get('litros');
    if (litrosParam) {
      const parsed = Number(litrosParam.replace(',', '.'));
      if (Number.isFinite(parsed) && parsed > 0) {
        const clean = String(Number(parsed.toFixed(1)));
        setFilters((prev) => ({ ...prev, volumeLitersRaw: clean }));
        setTransferredFromHome(clean);
        return;
      }
    }

    const stored = readTransferredVolume();
    if (stored) {
      const clean = String(stored.liters);
      setFilters((prev) => ({ ...prev, volumeLitersRaw: clean }));
      setTransferredFromHome(clean);
    }
  }, []);

  const filteredSpecies = useMemo(() => filterAndSortPeces(species, filters), [species, filters]);

  const hasActiveFilters =
    Boolean(filters.query.trim()) ||
    Boolean(filters.group) ||
    filters.onlyWithVarieties ||
    Boolean(filters.careGroup) ||
    Boolean(filters.volumeLitersRaw.trim()) ||
    Boolean(filters.temperatureCRaw.trim()) ||
    Boolean(filters.sizeCategory) ||
    Boolean(filters.behavior) ||
    Boolean(filters.difficulty) ||
    filters.sort !== 'default';

  const handleReset = () => {
    setFilters(INITIAL_PECES_FILTERS);
    setTransferredFromHome(null);
    clearTransferredVolume();
  };

  const handleVolumeChange = (next: string) => {
    setFilters((prev) => ({ ...prev, volumeLitersRaw: next }));
    if (transferredFromHome && next !== transferredFromHome) {
      setTransferredFromHome(null);
    }
    if (!next.trim()) {
      clearTransferredVolume();
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#101e38]">
      {/* HERO AZUL OSCURO COHERENTE CON INICIO */}
      <section className="relative overflow-hidden bg-[#020617] text-white text-center pt-10 sm:pt-12 pb-16 sm:pb-20 px-4">
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/40 via-blue-950/60 to-[#020617] pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            backgroundImage:
              'radial-gradient(circle at 14% 26%, rgba(166,223,255,0.16) 0 4px, transparent 5px), radial-gradient(circle at 86% 64%, rgba(166,223,255,0.12) 0 7px, transparent 8px), radial-gradient(circle at 80% 18%, rgba(166,223,255,0.14) 0 5px, transparent 6px), radial-gradient(circle at 24% 76%, rgba(166,223,255,0.14) 0 6px, transparent 7px)',
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-cyan-300/25 text-cyan-200 text-[11px] font-bold uppercase tracking-[0.16em] mb-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
            Enciclopedia de especies
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
            Descubre el mundo de los peces
          </h1>
          <p className="text-sm sm:text-base text-blue-100/80 max-w-xl mx-auto mb-6">
            Elige un pez para ver su ficha general, sus cuidados y todas sus variedades.
          </p>

          {/* Buscador instantáneo del prototipo */}
          <label className="max-w-xl mx-auto bg-white text-slate-900 flex items-center gap-3 px-4 rounded-2xl shadow-[0_14px_40px_rgba(0,0,0,0.35)] border border-white/80 focus-within:ring-2 focus-within:ring-cyan-400">
            <Search className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
            <input
              id="peces-search"
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
              placeholder="Busca un pez o una variedad..."
              aria-label="Buscar peces y variedades por nombre común o científico"
              className="w-full min-w-0 py-3.5 bg-transparent text-sm sm:text-base outline-none placeholder:text-slate-400"
            />
            {filters.query && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, query: '' }))}
                aria-label="Limpiar búsqueda"
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </label>
        </div>

        <WaveSeparator position="bottom" className="absolute bottom-0 left-0" color="#f8fafc" />
      </section>

      {/* CONTENIDO PRINCIPAL DEL EXPLORADOR */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-7 py-7 sm:py-10">
        {/* Aviso discreto de etapa y origen de las imágenes */}
        <div className="rounded-xl bg-[#eef3f9] border border-[#dce6f2] text-slate-600 text-xs px-4 py-2.5 mb-6 flex flex-wrap items-center justify-between gap-2">
          <span>
            Las imágenes de los peces son ilustrativas y están creadas con IA. No son fotografías.
          </span>
          <Link href="/#calculadora-litraje" className="text-blue-700 font-bold hover:underline">
            Calcular litraje en Inicio →
          </Link>
        </div>

        {/* Alerta de volumen transferido desde Inicio */}
        {transferredFromHome && (
          <div
            data-testid="transferred-volume-banner"
            className="rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs sm:text-sm px-4 py-3 mb-6 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
              <span>
                Filtro aplicado con el <strong>volumen estimado de agua</strong> transferido desde Inicio:{' '}
                <strong>{transferredFromHome} L</strong>. Puedes ajustarlo o quitarlo en cualquier momento.
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleVolumeChange('')}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 underline cursor-pointer"
            >
              Quitar filtro de volumen
            </button>
          </div>
        )}

        {/* Encabezado de sección + contador */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Explorar peces
            </h2>
            <p className="text-sm text-slate-500">
              Toca un pez para ver su ficha general y sus variedades.
            </p>
          </div>
          <span
            id="peces-count"
            data-testid="peces-result-count"
            aria-live="polite"
            className="text-sm font-semibold text-slate-500"
          >
            {pluralize(filteredSpecies.length, 'pez', 'peces')} y {pluralize(countVarieties(filteredSpecies), 'variedad', 'variedades')}
          </span>
        </div>

        {/* LAYOUT 2 COLUMNAS DEL PROTOTIPO */}
        <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-6 items-start">
          {/* BARRA LATERAL DE FILTROS */}
          <aside
            aria-label="Filtros del catálogo de peces"
            className="bg-white border border-[#dce4ef] rounded-2xl px-5 py-2 lg:py-5 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between lg:pb-3 lg:mb-4 lg:border-b border-slate-100">
              <span className="hidden lg:inline-flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" aria-hidden="true" />
                Filtros
              </span>
              <button
                type="button"
                id="peces-filters-toggle"
                aria-expanded={showFilters}
                aria-controls="peces-filters"
                onClick={() => setShowFilters((prev) => !prev)}
                className="lg:hidden inline-flex items-center gap-2 min-h-11 font-extrabold text-sm text-slate-900 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-blue-600" aria-hidden="true" />
                {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasActiveFilters}
                className="text-xs font-bold text-blue-600 hover:text-blue-800 disabled:text-slate-300 cursor-pointer disabled:cursor-default"
              >
                Limpiar
              </button>
            </div>

            <div id="peces-filters" className={showFilters ? 'pt-3 pb-3 lg:p-0' : 'hidden lg:block'}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                <div>
                  <label htmlFor="filter-care" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Tipo de cuidado
                  </label>
                  <select
                    id="filter-care"
                    value={filters.careGroup}
                    onChange={(e) => setFilters((prev) => ({ ...prev, careGroup: e.target.value as '' | PecesCareGroup }))}
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  >
                    <option value="">Cualquiera</option>
                    <option value="Comunitarios">Comunitarios</option>
                    <option value="Cuidados específicos">Cuidados específicos</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-volume" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Litraje orientativo (L)
                  </label>
                  <input
                    id="filter-volume"
                    type="number"
                    min="1"
                    step="any"
                    value={filters.volumeLitersRaw}
                    onChange={(e) => handleVolumeChange(e.target.value)}
                    placeholder="Ej. 60"
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="filter-temp" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Temperatura (°C)
                  </label>
                  <input
                    id="filter-temp"
                    type="number"
                    step="0.5"
                    value={filters.temperatureCRaw}
                    onChange={(e) => setFilters((prev) => ({ ...prev, temperatureCRaw: e.target.value }))}
                    placeholder="Ej. 25"
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="filter-size" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Tamaño adulto
                  </label>
                  <select
                    id="filter-size"
                    value={filters.sizeCategory}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        sizeCategory: e.target.value as '' | PecesSizeCategory,
                      }))
                    }
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  >
                    <option value="">Cualquiera</option>
                    <option value="pequeno">Pequeño (≤ 5 cm)</option>
                    <option value="mediano">Mediano (5–15 cm)</option>
                    <option value="grande">Grande (más de 15 cm)</option>
                  </select>
                  {filters.sizeCategory && (
                    <p className="mt-1.5 text-xs text-slate-600">Solo aparecen los peces cuya ficha indica el tamaño.</p>
                  )}
                </div>

                <div>
                  <label htmlFor="filter-behavior" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Comportamiento
                  </label>
                  <select
                    id="filter-behavior"
                    value={filters.behavior}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        behavior: e.target.value as '' | PecesBehaviorFilter,
                      }))
                    }
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  >
                    <option value="">Cualquiera</option>
                    <option value="comunitario">Comunitario</option>
                    <option value="cardumen">Cardumen</option>
                    <option value="fondo">De fondo</option>
                    <option value="territorial">Territorial / activo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-difficulty" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Dificultad
                  </label>
                  <select
                    id="filter-difficulty"
                    value={filters.difficulty}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        difficulty: e.target.value as '' | FishDifficultyLevel,
                      }))
                    }
                    className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                  >
                    <option value="">Cualquiera</option>
                    <option value="Fácil">Fácil</option>
                    <option value="Intermedio">Intermedio</option>
                    <option value="Experto">Experto</option>
                  </select>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed mt-4 pt-3 border-t border-slate-100">
                Los filtros son orientativos: una coincidencia no garantiza compatibilidad ni bienestar animal por sí sola.
              </p>
            </div>
          </aside>

          {/* COLUMNA DE RESULTADOS */}
          <section aria-label="Resultados de especies">
            {/* Barra superior: chips + orden */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por grupo de peces">
                {CHIPS.map(({ label, group, onlyWithVarieties }) => {
                  const active = filters.group === group && filters.onlyWithVarieties === onlyWithVarieties;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, group, onlyWithVarieties }))}
                      aria-pressed={active}
                      className={`px-3.5 min-h-10 rounded-full text-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#e8f1ff] border-[#c3d9fa] text-[#2058b9] font-bold'
                          : 'bg-white border-[#dce4ef] text-slate-700 hover:border-blue-300'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <select
                id="peces-sort"
                aria-label="Ordenar especies"
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sort: e.target.value as PecesSortOption }))
                }
                className="bg-white border border-[#dce4ef] rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-cyan-500"
              >
                <option value="default">Más conocidos</option>
                <option value="az">Nombre A–Z</option>
                <option value="za">Nombre Z–A</option>
                <option value="volume-asc">Menor litraje orientativo</option>
              </select>
            </div>

            {/* Grid de tarjetas */}
            {filteredSpecies.length === 0 ? (
              <div
                data-testid="peces-empty-state"
                className="bg-white border border-dashed border-[#dce4ef] rounded-2xl p-10 text-center"
              >
                <p className="text-slate-600 text-sm mb-4">
                  No hay coincidencias con los filtros actuales. Prueba otros valores o limpia los filtros.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredSpecies.map((fish, idx) => (
                  <Link
                    key={fish.slug}
                    href={`/peces/${fish.slug}`}
                    data-testid={`pez-card-${fish.slug}`}
                    className="bg-white border border-[#dce4ef] hover:border-[#9bbce9] rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(19,40,74,0.04)] hover:-translate-y-0.5 transition-all flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <SpeciesPicture
                      speciesId={fish.slug}
                      speciesName={fish.commonName}
                      preset="card"
                      aspectClass="aspect-[16/10]"
                      variant={(idx % 3) as 0 | 1 | 2}
                    />

                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">{fish.commonName}</h3>
                      <p className="text-sm italic text-slate-600">{fish.scientificName}</p>

                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-600 my-3">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                          {fish.volumeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Thermometer className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                          {fish.tempLabel}
                        </span>
                        {fish.adultSizeLabel && (
                          <span className="inline-flex items-center gap-1">
                            <Ruler className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            {fish.adultSizeLabel}
                          </span>
                        )}
                      </div>

                      <span className="mt-auto flex items-center justify-between gap-2 w-full rounded-xl bg-[#edf4ff] text-[#245fc5] text-sm font-bold px-3.5 py-2.5">
                        <span>{getCardAction(fish, filters.query)}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Nota de bienestar animal del prototipo */}
            <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                El litraje es solamente uno de los factores necesarios para evaluar la idoneidad de una especie. También importan las dimensiones del acuario, el comportamiento social, el tamaño del grupo, los parámetros químicos del agua y la convivencia real.
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
