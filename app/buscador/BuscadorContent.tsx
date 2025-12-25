'use client';

import { useState } from 'react';
import { fishDatabase } from '../atlas/fishData';
import Link from 'next/link';
import { Search, Fish } from 'lucide-react';

export default function BuscadorContent() {
    const [query, setQuery] = useState('');

    const filteredFish = fishDatabase.filter(fish =>
        fish.title.toLowerCase().includes(query.toLowerCase()) ||
        fish.scientific.toLowerCase().includes(query.toLowerCase()) ||
        fish.origin.toLowerCase().includes(query.toLowerCase()) ||
        fish.popularity.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 min-h-[60vh]">
            <div className="text-center mb-12">
                <div className="inline-block p-4 bg-cyan-100 rounded-full mb-4">
                    <Search size={40} className="text-cyan-600" />
                </div>
                <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Buscar en el Atlas</h1>
                <p className="text-slate-500 text-lg">Encuentra información detallada sobre cualquier especie.</p>
            </div>

            <div className="mb-12">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <Search className="h-6 w-6 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar por nombre, origen o características..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-lg"
                        autoFocus
                    />
                </div>
            </div>

            {query && (
                <div className="mb-8 flex justify-between items-center border-b border-slate-100 pb-4">
                    <p className="text-slate-600 font-medium">
                        {filteredFish.length} resultado{filteredFish.length !== 1 ? 's' : ''} para <span className="text-blue-600">"{query}"</span>
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 gap-4">
                {filteredFish.map((fish) => (
                    <Link
                        key={fish.id}
                        href={`/atlas/${fish.id}`}
                        className="group flex items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                    >
                        <div className="mr-6 bg-blue-50 p-4 rounded-xl group-hover:bg-blue-600 transition-colors">
                            <Fish size={32} className="text-blue-600 group-hover:text-white transition-colors" />
                        </div>
                        <div className="grow">
                            <div className="flex justify-between items-start mb-1">
                                <h2 className="text-xl font-bold text-slate-900">{fish.title}</h2>
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-50 px-2 py-1 rounded-md">{fish.origin}</span>
                            </div>
                            <p className="text-sm text-slate-500 italic mb-2">{fish.scientific}</p>
                            <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">{fish.popularity}</p>
                        </div>
                        <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </div>
                    </Link>
                ))}

                {query && filteredFish.length === 0 && (
                    <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                        <div className="bg-slate-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="text-slate-400" size={32} />
                        </div>
                        <p className="text-slate-500 text-xl font-bold">No encontramos lo que buscas</p>
                        <p className="text-slate-400 mt-2 max-w-xs mx-auto">Prueba con términos más generales como "tropical", "sudamérica" o nombres comunes.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
