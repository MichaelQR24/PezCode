'use client';

import React from 'react';
import { ListOrdered } from 'lucide-react';

interface TOCItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Índice de la guía"
      className="my-8 p-5 bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-3 text-slate-800 font-bold text-sm">
        <ListOrdered size={18} className="text-blue-600" />
        <span>Índice de Contenido Especializado</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(item.id)}
            className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors border border-slate-200/60"
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
