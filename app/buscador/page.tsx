'use client';

import { useState } from 'react';
import { fishDatabase } from '../atlas/fishData';
import Link from 'next/link';
import { Search, Fish } from 'lucide-react';

export default function Buscador() {
  const [query, setQuery] = useState('');
  
  const filteredFish = fishDatabase.filter(fish => 
    fish.title.toLowerCase().includes(query.toLowerCase()) ||
    fish.scientific.toLowerCase().includes(query.toLowerCase()) ||
    fish.origin.toLowerCase().includes(query.toLowerCase()) ||
    fish.popularity.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Buscar en el Atlas</h1>
      
      <div className="mb-8">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar peces, información, compatibilidad..."
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {query && (
        <div className="mb-6">
          <p className="text-slate-600">
            {filteredFish.length} resultado{filteredFish.length !== 1 ? 's' : ''} para "{query}"
          </p>
        </div>
      )}

      <div className="space-y-4">
        {filteredFish.map((fish) => (
          <Link 
            key={fish.id} 
            href={`/atlas/${fish.id}`}
            className="block p-4 bg-white rounded-xl border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center">
              <div className="mr-4 text-blue-500">
                <Fish size={24} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{fish.title}</h2>
                <p className="text-sm text-slate-500 italic">{fish.scientific}</p>
                <p className="text-sm text-slate-600 mt-1 line-clamp-1">{fish.popularity}</p>
              </div>
            </div>
          </Link>
        ))}

        {query && filteredFish.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No se encontraron resultados para "{query}"</p>
            <p className="text-slate-400 mt-2">Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}