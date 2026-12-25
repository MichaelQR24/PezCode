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
  filterAndSortPeces,
  getPecesFamilies,
  getHomeCategoryFilters,
  type PecesBehaviorFilter,
  type PecesCareGroup,
  type PecesFilterState,
  type PecesSizeCategory,
  type PecesSortOption,
  type PezCatalogEntry,
} from '@/lib/pecesCatalog';
import type { FishDifficultyLevel } from '@/lib/fishOfTheDay';
import { clearTransferredVolume, readTransferredVolume } from '@/lib/volumeTransfer';

interface PecesExplorerProps {
  species: readonly PezCatalogEntry[];
  preservedCount: number;
}

const CARE_CHIPS: readonly { label: string; value: '' | PecesCareGroup }[] = [
  { label: 'Todos', value: '' },
  { label: 'Comunitarios', value: 'Comunitarios' },
  { label: 'Cuidados específicos', value: 'Cuidados específicos' },
];

export default function PecesExplorer({ species, preservedCount }: PecesExplorerProps) {
  const [filters, setFilters] = useState<PecesFilterState>(INITIAL_PECES_FILTERS);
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

  const families = useMemo(() => getPecesFamilies(species), [species]);
  const filteredSpecies = useMemo(() => filterAndSortPeces(species, filters), [species, filters]);

  const hasActiveFilters =
    Boolean(filters.query.trim()) ||
    Boolean(filters.family) ||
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
            Explora especies de agua dulce y conoce sus parámetros, comportamiento y necesidades para un acuario saludable.
          </p>

          {/* Buscador instantáneo del prototipo */}
          <label className="max-w-xl mx-auto bg-white text-slate-900 flex items-center gap-3 px-4 rounded-2xl shadow-[0_14px_40px_rgba(0,0,0,0.35)] border border-white/80 focus-within:ring-2 focus-within:ring-cyan-400">
            <Search className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
            <input
              id="peces-search"
              type="search"
              value={filters.query}
              onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
              placeholder="Busca un pez por su nombre común o científico..."
              aria-label="Buscar peces por nombre común o científico"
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
            Catálogo en construcción progresiva: <strong>{species.length} especies de referencia</strong> activas. Las {preservedCount} fichas completas están en el <Link href="/atlas" className="text-blue-700 font-bold hover:underline">Atlas de especies</Link>. Las imágenes son ilustrativas y están creadas con IA.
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
              Filtra por familia, litraje orientativo, temperatura, tamaño, comportamiento o dificultad.
            </p>
          </div>
          <span
            id="peces-count"
            data-testid="peces-result-count"
            aria-live="polite"
            className="text-sm font-semibold text-slate-500"
          >
            {filteredSpecies.length} de {species.length} especies
          </span>
        </div>

        {/* LAYOUT 2 COLUMNAS DEL PROTOTIPO */}
        <div className="grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-6 items-start">
          {/* BARRA LATERAL DE FILTROS */}
          <aside
            aria-label="Filtros del catálogo de peces"
            className="bg-white border border-[#dce4ef] rounded-2xl p-5 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-2 font-extrabold text-sm text-slate-900">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" aria-hidden="true" />
                Filtros
              </span>
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasActiveFilters}
                className="text-xs font-bold text-blue-600 hover:text-blue-800 disabled:text-slate-300 cursor-pointer disabled:cursor-default"
              >
                Limpiar
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div>
                <label htmlFor="filter-family" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Familia o grupo
                </label>
                <select
                  id="filter-family"
                  value={filters.family}
                  onChange={(e) => setFilters((prev) => ({ ...prev, family: e.target.value }))}
                  className="w-full rounded-lg border border-[#dce4ef] bg-[#f9fbfd] px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-500"
                >
                  <option value="">Todas</option>
                  {families.map((fam) => (
                    <option key={fam} value={fam}>
                      {fam}
                    </option>
                  ))}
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
                  <option value="mediano">Mediano (6–15 cm)</option>
                </select>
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
                  Dificultad respaldada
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
                </select>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed mt-4 pt-3 border-t border-slate-100">
              Los filtros son orientativos: una coincidencia no garantiza compatibilidad ni bienestar animal por sí sola.
            </p>
          </aside>

          {/* COLUMNA DE RESULTADOS */}
          <section aria-label="Resultados de especies">
            {/* Barra superior: chips + orden */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tipo de cuidado">
                {CARE_CHIPS.map((chip) => {
                  const active = filters.careGroup === chip.value;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => setFilters((prev) => ({ ...prev, careGroup: chip.value }))}
                      aria-pressed={active}
                      className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#e8f1ff] border-[#c3d9fa] text-[#2058b9] font-bold'
                          : 'bg-white border-[#dce4ef] text-slate-600 hover:border-blue-300'
                      }`}
                    >
                      {chip.label}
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
                <option value="default">Orden original</option>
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
                <p className="mt-4 text-sm">
                  <Link href="/atlas" className="inline-flex items-center min-h-11 font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900">
                    Buscar en el Atlas completo
                  </Link>
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredSpecies.map((fish, idx) => (
                  <article
                    key={fish.slug}
                    data-testid={`pez-card-${fish.slug}`}
                    className="bg-white border border-[#dce4ef] hover:border-[#9bbce9] rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(19,40,74,0.04)] hover:-translate-y-0.5 transition-all flex flex-col"
                  >
                    <SpeciesPicture
                      speciesId={fish.slug}
                      speciesName={fish.commonName}
                      preset="card"
                      aspectClass="aspect-[16/10]"
                      variant={(idx % 3) as 0 | 1 | 2}
                    />

                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#52749a]">
                          {fish.family}
                        </span>
                        {fish.taxonomicScope !== 'especie' && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {fish.taxonomicScope === 'genero' ? 'Género' : 'Grupo'}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1">
                        {fish.commonName}
                      </h3>
                      <p className="text-xs italic text-slate-500">{fish.scientificName}</p>

                      <p className="text-xs text-slate-600 leading-relaxed my-3 flex-1">
                        {fish.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-slate-600 border-t border-slate-100 pt-3 mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Droplets className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                          {fish.volumeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Thermometer className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                          {fish.tempLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Ruler className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                          {fish.adultSizeLabel}
                        </span>
                      </div>

                      <Link
                        href={`/peces/${fish.slug}`}
                        className="flex items-center justify-between w-full rounded-xl bg-[#edf4ff] hover:bg-[#dceaff] text-[#245fc5] text-xs font-extrabold px-3.5 py-2.5 transition-colors"
                      >
                        <span>Conocer especie</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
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
