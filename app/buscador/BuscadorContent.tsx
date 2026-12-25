'use client';

import { useState, useEffect } from 'react';
import { Fish } from '../atlas/fishData';
import { getAllFish } from '@/lib/fishService';
import Link from 'next/link';
import { Search, Fish as FishIcon, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { getSpeciesImageAlt, getSpeciesImageSrc } from '@/lib/imageUtils';
import { normalizeSearchText } from '@/lib/pecesCatalog';
import WaterBackground from '@/components/WaterBackground';

export default function BuscadorContent() {
    const [fishList, setFishList] = useState<Fish[]>([]);
    const [query, setQuery] = useState('');

    useEffect(() => {
        getAllFish().then((list) =>
            setFishList(list.map((fish) => ({ ...fish, image: getSpeciesImageSrc(fish.image, 'thumbnail') ?? undefined })))
        );
    }, []);

    const normalizedQuery = normalizeSearchText(query);
    const filteredFish = fishList.filter(fish =>
        [fish.title, fish.scientific, fish.origin, fish.popularity]
            .some((field) => normalizeSearchText(field).includes(normalizedQuery))
    );

    return (
        <div className="relative min-h-screen py-16 px-4 selection:bg-blue-200 overflow-x-hidden">
            <WaterBackground />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16 pt-8">
                    <div className="inline-block p-5 glass rounded-[2rem] mb-6 shadow-xl animate-float">
                        <Search size={48} className="text-blue-600" />
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">Buscar en el Atlas</h1>
                    <p className="text-xl text-slate-600 font-light max-w-xl mx-auto leading-relaxed">
                        Accede a la base de datos técnica de especies y parámetros con solo una palabra.
                    </p>
                </div>

                <div className="mb-16">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-6 pointer-events-none">
                            <Search className="h-7 w-7 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Nombre, origen o características..."
                            className="w-full pl-16 pr-6 py-6 glass border-white/50 rounded-[2.5rem] shadow-2xl focus:ring-8 focus:ring-blue-500/10 transition-all outline-none text-xl font-medium placeholder:text-slate-400"
                            autoFocus
                        />
                    </div>
                </div>

                {query && (
                    <div className="mb-8 flex justify-between items-center px-4">
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                            {filteredFish.length} resultado{filteredFish.length !== 1 ? 's' : ''} encontrados
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-6">
                    {filteredFish.map((fish, index) => (
                        <Link
                            key={fish.id}
                            href={`/atlas/${fish.id}`}
                            className="group flex items-center p-4 glass rounded-[2.5rem] border-white/50 hover:shadow-cyan-200/20 hover:scale-[1.01] transition-all duration-500 shadow-xl overflow-hidden"
                        >
                            <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-3xl overflow-hidden border border-white/50 shadow-inner shrink-0 scale-95 group-hover:scale-100 transition-transform duration-500">
                                {fish.image ? (
                                    <Image
                                        src={fish.image}
                                        alt={getSpeciesImageAlt(fish.id, fish.title)}
                                        fill
                                        sizes="(max-width: 640px) 112px, 128px"
                                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        priority={index < 3}
                                        loading={index < 3 ? undefined : 'lazy'}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                                        <FishIcon size={48} className="opacity-40" />
                                    </div>
                                )}
                            </div>

                            <div className="ml-6 grow py-2">
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{fish.title}</h2>
                                    <span className="hidden sm:inline-block text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 glass-dark/5 px-3 py-1.5 rounded-xl border border-blue-100/20">{fish.origin}</span>
                                </div>
                                <p className="text-base text-slate-500 italic mb-2 font-serif">{fish.scientific}</p>
                                <p className="text-slate-600 text-sm line-clamp-1 font-medium leading-relaxed opacity-80">{fish.popularity}</p>
                            </div>

                            <div className="ml-4 mr-4 p-3 glass rounded-full opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                                <ChevronRight size={24} className="text-blue-600" />
                            </div>
                        </Link>
                    ))}

                    {query && filteredFish.length === 0 && (
                        <div className="text-center py-24 glass rounded-[3rem] border-white/50 shadow-xl">
                            <div className="bg-slate-100/50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="text-slate-300" size={48} />
                            </div>
                            <p className="text-slate-800 text-2xl font-black">Sin Hallazgos</p>
                            <p className="text-slate-400 mt-2 max-w-xs mx-auto font-medium">Prueba con términos como "Amazonas", "Betta" o "Tropical".</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
