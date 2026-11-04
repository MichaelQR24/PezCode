import React from 'react';
import Link from 'next/link';
import { ArrowRight, Tag } from 'lucide-react';
import { RelatedVarietyItem } from '../types';

interface RelatedVarietiesNavProps {
  title: string;
  subtitle: string;
  items: RelatedVarietyItem[];
}

export function RelatedVarietiesNav({
  title,
  subtitle,
  items,
}: RelatedVarietiesNavProps) {
  if (!items || items.length === 0) return null;

  return (
    <section
      id="variedades-catalogo"
      className="my-8 sm:my-14 p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-sm not-prose"
      aria-label={title}
    >
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2">
          <Tag size={12} /> Especies y Variedades Relacionadas
        </div>
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
        <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-blue-50/50 hover:border-blue-300 transition-all flex flex-col justify-between min-h-[110px]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm">
                  {item.name}
                </h4>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full shrink-0">
                  {item.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
              <span>Ver ficha técnica</span>
              <ArrowRight size={14} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

