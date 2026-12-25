// components/DynamicFishHero.tsx
'use client';

import { getFishOfTheDay } from '@/app/peces/fishUtils';
import { useEffect, useState } from 'react';
import { Fish } from '@/app/peces/fishData';
import Image from 'next/image';
import { getOptimizedCloudinaryUrl } from '@/lib/imageUtils';

interface DynamicFishHeroProps {
    fish?: Fish | null;
}

export default function DynamicFishHero({ fish: propFish }: DynamicFishHeroProps) {
    const [fish, setFish] = useState<Fish | null>(propFish || null);

    useEffect(() => {
        if (!propFish) {
            getFishOfTheDay().then(setFish);
        } else {
            setFish(propFish);
        }
    }, [propFish]);

    if (!fish) return <div className="w-full h-full animate-pulse bg-slate-200 rounded-[3rem]"></div>;

    const fallbackUrl = "https://res.cloudinary.com/duzblxx5e/image/upload/v1766627618/pezguppy_kbotgb.png";
    const heroImageUrl = getOptimizedCloudinaryUrl(fish.image || fallbackUrl, 'hero');

    return (
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-full flex items-center justify-center p-4">
            {/* Halo ambiental generado por CSS puro (cero transferencias de red a Cloudinary) */}
            <div
                className="absolute inset-0 bg-gradient-to-tr from-cyan-400/25 via-blue-500/15 to-indigo-500/20 blur-3xl rounded-full scale-110 pointer-events-none"
                aria-hidden="true"
            />

            {/* Imagen principal flotante */}
            <div className="relative z-10 w-full h-full p-4 flex items-center justify-center">
                <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center animate-float">
                    <Image
                        src={heroImageUrl}
                        alt={`Especie destacada: ${fish.title} (${fish.scientific})`}
                        fill
                        sizes="(max-width: 640px) 90vw, 450px"
                        className="object-contain drop-shadow-[0_20px_80px_rgba(34,211,238,0.4)] transition-transform duration-700"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
