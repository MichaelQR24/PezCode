'use client';
// Refresco de archivo para TS


import { useState } from 'react';
import { getSpeciesImageAlt } from '@/lib/imageUtils';
import Link from 'next/link';
import { Fish as FishIcon, MapPin, ArrowRight, Compass, Filter, Sparkles, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import WaterBackground from '@/components/WaterBackground';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getShortTitle } from '@/lib/shortTitle';
import type { SpeciesGroup } from '@/lib/speciesGroups';

interface AtlasClientViewProps {
    groups: SpeciesGroup[];
    categories: string[];
}

export default function AtlasGrid({ groups, categories }: AtlasClientViewProps) {
    const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedSpecies, setSelectedSpecies] = useState<string>('all');
    const [isExpanded, setIsExpanded] = useState<boolean>(false);

    const difficulties = ['Fácil', 'Intermedio', 'Experto'];
    const speciesList = groups.map(({ species }) => species.title).sort((a, b) => a.localeCompare(b, 'es'));

    // Una especie aparece si ella o alguna de sus variedades cumple los filtros.
    const filteredGroups = groups.filter(({ species, varieties }) => {
        const speciesMatch = selectedSpecies === 'all' || species.title === selectedSpecies;
        return speciesMatch && [species, ...varieties].some(fish =>
            (selectedDifficulty === 'all' || fish.difficulty === selectedDifficulty) &&
            (selectedCategory === 'all' || fish.category === selectedCategory)
        );
    });
    const varietyCount = filteredGroups.reduce((total, group) => total + group.varieties.length, 0);

    return (
        <div className="relative min-h-screen py-12 px-4 selection:bg-blue-200 overflow-x-hidden">
            <WaterBackground />
            <div className="max-w-7xl mx-auto">
                <Breadcrumbs />

                {/* Encabezado Principal */}
                <div className="text-center mb-16 pt-16 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -z-10"></div>

                    <div className="inline-flex items-center justify-center p-6 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl mb-8 shadow-2xl animate-float">
                        <Compass size={56} className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-tight">
                        <span className="bg-clip-text text-transparent bg-linear-to-b from-slate-900 via-slate-800 to-slate-500">
                            Atlas de Peces
                        </span>
                    </h1>
                    <p className="text-slate-500 text-xl md:text-2xl font-normal max-w-2xl mx-auto leading-relaxed tracking-tight mb-12">
                        Explora la enciclopedia técnica y <span className="text-blue-600 font-semibold italic">guía de consulta</span> de peces e invertebrados acuáticos para el acuarista moderno.
                    </p>

                    <div className={`glass rounded-[2rem] border-white/60 shadow-2xl max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 overflow-hidden transition-all duration-500`}>
                        {/* Header Compacto / Toggle Accesible */}
                        <div className="flex items-center justify-between p-4 sm:p-6 hover:bg-white/10 transition-colors group">
                            <button
                                type="button"
                                id="catalog-filters-toggle"
                                onClick={() => setIsExpanded(!isExpanded)}
                                aria-expanded={isExpanded}
                                aria-controls="catalog-filters-content"
                                className="flex-1 flex items-center justify-between text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-xl py-1 pr-3 -ml-1 pl-1 cursor-pointer"
                            >
                                <div className="flex items-center gap-4 sm:gap-6">
                                    <div className="flex items-center gap-2.5 sm:gap-3 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">
                                        <Filter size={16} className={`transition-transform duration-500 ${isExpanded ? 'text-cyan-500 scale-110' : 'text-slate-400 group-hover:text-cyan-400'}`} />
                                        Filtrar Catálogo
                                    </div>

                                    {!isExpanded && (selectedDifficulty !== 'all' || selectedCategory !== 'all' || selectedSpecies !== 'all') && (
                                        <div className="hidden sm:flex items-center gap-2 animate-in fade-in zoom-in duration-300">
                                            {selectedDifficulty !== 'all' && (
                                                <span className="px-3 py-1 bg-slate-900 text-white rounded-full text-[9px] font-bold">
                                                    {selectedDifficulty}
                                                </span>
                                            )}
                                            {selectedCategory !== 'all' && (
                                                <span className="px-3 py-1 bg-cyan-600 text-white rounded-full text-[9px] font-bold">
                                                    {selectedCategory}
                                                </span>
                                            )}
                                            {selectedSpecies !== 'all' && (
                                                <span className="px-3 py-1 bg-amber-500 text-white rounded-full text-[9px] font-bold">
                                                    {selectedSpecies}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>

                                <div className={`transition-transform duration-500 text-slate-400 group-hover:text-cyan-400 ${isExpanded ? 'rotate-180 text-cyan-500' : ''}`}>
                                    <ChevronDown size={20} />
                                </div>
                            </button>

                            {(selectedDifficulty !== 'all' || selectedCategory !== 'all' || selectedSpecies !== 'all') && (
                                <button
                                    type="button"
                                    onClick={() => { setSelectedDifficulty('all'); setSelectedCategory('all'); setSelectedSpecies('all'); }}
                                    className="ml-3 flex items-center gap-1.5 text-rose-500 font-bold text-[10px] uppercase tracking-widest hover:bg-rose-50 px-3 py-1.5 rounded-full transition-all border border-rose-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-400 shrink-0"
                                >
                                    <X size={12} /> Limpiar
                                </button>
                            )}
                        </div>

                        {/* Contenido Expandible */}
                        <div
                            id="catalog-filters-content"
                            role="region"
                            aria-label="Opciones de filtrado del catálogo"
                            className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                            <div className="p-6 md:p-8 pt-0 space-y-6 border-t border-slate-100/30">
                                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 pt-6">
                                    <div className="flex items-center gap-4">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 min-w-[80px]">
                                            Dificultad
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                onClick={() => setSelectedDifficulty('all')}
                                                className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedDifficulty === 'all' ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                            >
                                                Todos
                                            </button>
                                            {difficulties.map(diff => (
                                                <button
                                                    key={diff}
                                                    onClick={() => setSelectedDifficulty(diff)}
                                                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedDifficulty === diff
                                                        ? (diff === 'Fácil' ? 'bg-emerald-500 text-white shadow-emerald-200' : diff === 'Intermedio' ? 'bg-blue-500 text-white shadow-blue-200' : 'bg-rose-500 text-white shadow-rose-200') + ' shadow-lg'
                                                        : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                                >
                                                    {diff}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 pt-6 border-t border-slate-100/50">
                                    <div className="flex items-center gap-4 w-full">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 min-w-[80px]">
                                            Especie
                                        </div>
                                        <div className="flex flex-wrap gap-2 grow">
                                            <button
                                                onClick={() => setSelectedSpecies('all')}
                                                className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedSpecies === 'all' ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                            >
                                                Todas
                                            </button>
                                            {speciesList.map(specie => (
                                                <button
                                                    key={specie}
                                                    onClick={() => setSelectedSpecies(specie)}
                                                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedSpecies === specie ? 'bg-amber-500 text-white shadow-amber-200 shadow-lg' : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                                >
                                                    {specie}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 pt-6 border-t border-slate-100/50">
                                    <div className="flex items-center gap-4 w-full">
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 min-w-[80px]">
                                            Categoría
                                        </div>
                                        <div className="flex flex-wrap gap-2 grow">
                                            <button
                                                onClick={() => setSelectedCategory('all')}
                                                className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedCategory === 'all' ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                            >
                                                Todas
                                            </button>
                                            {categories.map(cat => (
                                                <button
                                                    key={cat}
                                                    onClick={() => setSelectedCategory(cat)}
                                                    className={`px-3 py-1.5 rounded-lg font-bold text-[11px] transition-all ${selectedCategory === cat ? 'bg-cyan-600 text-white shadow-cyan-200 shadow-lg' : 'bg-slate-900/5 text-slate-500 hover:bg-white'}`}
                                                >
                                                    {cat}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-center gap-3 text-slate-400 text-xs font-medium">
                            <Sparkles size={14} className="text-amber-400" />
                            <span data-testid="atlas-result-count">
                                <span className="text-slate-900 font-black">{filteredGroups.length}</span> {filteredGroups.length === 1 ? 'especie' : 'especies'} y <span className="text-slate-900 font-black">{varietyCount}</span> {varietyCount === 1 ? 'variedad' : 'variedades'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Grid de Tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredGroups.map(({ species: fish, varieties }, index) => (
                        <div key={fish.id} className="group glass rounded-[2.5rem] shadow-xl overflow-hidden hover:shadow-cyan-400/20 hover:-translate-y-2 transition-all duration-700 flex flex-col border border-white/60 relative animate-in zoom-in-95 duration-500">
                            <div className={`absolute top-6 right-6 z-30 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg backdrop-blur-md border ${fish.difficulty === 'Fácil' ? 'bg-emerald-500/80 text-white border-emerald-400/50' :
                                fish.difficulty === 'Intermedio' ? 'bg-blue-500/80 text-white border-blue-400/50' :
                                    'bg-rose-500/80 text-white border-rose-400/50'
                                }`}>
                                {fish.difficulty}
                            </div>

                            <div className="absolute inset-0 border-2 border-cyan-400/0 group-hover:border-cyan-400/20 rounded-[2.5rem] transition-colors duration-700 pointer-events-none z-20"></div>

                            {fish.image ? (
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={fish.image}
                                        alt={getSpeciesImageAlt(fish.id, fish.title, fish.scientific)}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                                        className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                                        priority={index < 3}
                                        loading={index < 3 ? undefined : 'lazy'}
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                                    <div className="absolute bottom-6 left-8 right-8">
                                        <h2 className="text-3xl font-black text-white drop-shadow-2xl leading-tight mb-1">{fish.title}</h2>
                                        <p className="text-cyan-200/90 italic text-sm font-medium tracking-wide">{fish.scientific}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-linear-to-br from-blue-900 to-slate-950 p-10 relative overflow-hidden h-56 flex flex-col justify-center">
                                    <div className="absolute -right-8 -bottom-8 opacity-10 transform rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                                        <FishIcon size={200} className="text-white" />
                                    </div>
                                    <h2 className="text-4xl font-black text-white relative z-10 leading-tight mb-2">{fish.title}</h2>
                                    <p className="text-cyan-300 italic text-sm relative z-10 font-medium tracking-wide">{fish.scientific}</p>
                                </div>
                            )}

                            <div className="p-10 grow flex flex-col justify-between relative z-10">
                                <div className="space-y-8">
                                    <div>
                                        <div className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">
                                            <MapPin size={12} className="mr-2 text-cyan-500" /> Origen Geográfico
                                        </div>
                                        <p className="text-slate-700 text-lg font-bold leading-snug">{fish.origin}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-3">
                                        <div className="px-5 py-2.5 bg-blue-600/5 border border-blue-600/10 text-blue-700 text-xs font-black rounded-2xl flex items-center gap-2 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-white animate-pulse"></div>
                                            {fish.params.temp}
                                        </div>
                                        <div className="px-5 py-2.5 bg-cyan-600/5 border border-cyan-600/10 text-cyan-700 text-xs font-black rounded-2xl flex items-center gap-2 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-500">
                                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 group-hover:bg-white animate-pulse"></div>
                                            pH {fish.params.ph}
                                        </div>
                                    </div>

                                    {varieties.length > 0 && (
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">
                                                {varieties.length} {varieties.length === 1 ? 'variedad' : 'variedades'}
                                            </p>
                                            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                                                {varieties.map(variety => getShortTitle(variety.title)).join(', ')}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <Link
                                    href={`/atlas/${fish.id}`}
                                    className="flex items-center justify-center bg-slate-950 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.15em] mt-10 group-hover:bg-blue-600 transition-all shadow-2xl hover:scale-[1.02] active:scale-95 duration-300"
                                >
                                    Analizar Especie
                                    <ArrowRight size={18} className="ml-3 group-hover:translate-x-1.5 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Disclaimer */}
                <div className="mt-20 p-8 glass rounded-3xl border-white/50 text-center shadow-lg">
                    <p className="text-sm text-slate-500 italic max-w-2xl mx-auto leading-relaxed">
                        La información proporcionada es para fines educativos basados en estándares de la industria.
                        No ofrecemos diagnósticos médicos y recomendamos siempre la consulta con un facultativo acuático.
                    </p>
                </div>
            </div>
        </div>
    );
}
