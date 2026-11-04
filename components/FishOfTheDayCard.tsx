// components/FishOfTheDayCard.tsx
'use client';

import { getFishOfTheDay } from '@/app/atlas/fishUtils';
import { useEffect, useState } from 'react';
import { Fish } from '@/app/atlas/fishData';
import Link from 'next/link';
import DynamicFishHero from './DynamicFishHero';

export default function FishOfTheDayCard() {
    const [fish, setFish] = useState<Fish | null>(null);

    useEffect(() => {
        getFishOfTheDay().then(setFish);
    }, []);

    if (!fish) {
        return (
            <div className="glass rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row items-stretch min-h-[600px] mb-20 bg-white/10 animate-pulse border border-white/20">
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center items-start">
                    <div className="w-48 h-6 bg-cyan-500/20 rounded-full mb-5"></div>
                    <div className="w-3/4 h-12 bg-slate-200/40 rounded-2xl mb-4"></div>
                    <div className="w-1/2 h-6 bg-cyan-400/20 rounded-xl mb-6"></div>
                    <div className="w-full h-16 bg-slate-100/30 rounded-xl mb-8"></div>
                    <div className="w-44 h-12 bg-slate-900/30 rounded-2xl"></div>
                </div>
                <div className="w-full md:w-1/2 min-h-[350px] md:min-h-[600px] bg-slate-900/10"></div>
            </div>
        );
    }

    return (
        <div className="glass rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row items-stretch min-h-[600px] mb-20 transition-all hover:shadow-cyan-200/20 group">
            <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center items-start text-left">
                <div className="flex items-center gap-2 text-cyan-600 font-bold mb-5 tracking-wider text-xs md:text-sm uppercase bg-cyan-50 px-3 py-1 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Especie Destacada del Día
                </div>

                <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight group-hover:translate-x-1 transition-transform duration-500">
                    {fish.title} <br />
                    <span className="text-2xl md:text-3xl font-extrabold text-cyan-600/70 block mt-2 tracking-tight italic">
                        {fish.scientific}
                    </span>
                </h2>

                <p className="text-slate-600 mb-8 leading-relaxed text-xl max-w-lg">
                    {fish.popularity}
                </p>

                <Link href={`/atlas/${fish.id}`} className="inline-flex items-center bg-slate-900 text-white px-10 py-5 rounded-[1.5rem] font-bold text-lg hover:bg-cyan-600 transition-all group/btn shadow-2xl hover:scale-105 active:scale-95">
                    Ver Ficha Técnica
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-2 group-hover/btn:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>

                <div className="mt-8 flex flex-wrap gap-4">
                    <span className="px-4 py-2 bg-slate-100 rounded-xl text-slate-500 text-xs font-black uppercase tracking-widest border border-slate-200">{fish.category}</span>
                    <span className={`px-4 py-2 rounded-xl text-white text-xs font-black uppercase tracking-widest ${fish.difficulty === 'Fácil' ? 'bg-emerald-500' : fish.difficulty === 'Intermedio' ? 'bg-blue-500' : 'bg-rose-500'}`}>{fish.difficulty}</span>
                </div>
            </div>

            <div className="w-full md:w-1/2 bg-linear-to-br from-slate-900/5 to-cyan-900/5 flex items-center justify-center relative min-h-[350px] md:min-h-[600px] overflow-hidden rounded-3xl md:rounded-r-3xl border-l border-white/20">
                <DynamicFishHero fish={fish} />

                <div className="absolute top-6 right-6 glass px-6 py-3 rounded-2xl text-slate-800 text-sm font-black shadow-2xl flex items-center gap-3 z-20 backdrop-blur-3xl border-white/40">
                    <div className="w-3 h-3 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                    {fish.params.temp}
                </div>
            </div>
        </div>
    );
}
