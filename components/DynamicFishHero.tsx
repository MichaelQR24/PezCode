// components/DynamicFishHero.tsx
'use client';

import { getFishOfTheDay } from '@/app/atlas/fishUtils';
import { useEffect, useState } from 'react';
import { Fish } from '@/app/atlas/fishData';

export default function DynamicFishHero() {
    const [fish, setFish] = useState<Fish | null>(null);

    useEffect(() => {
        setFish(getFishOfTheDay());
    }, []);

    if (!fish) return <div className="w-full h-full animate-pulse bg-slate-200 rounded-[3rem]"></div>;

    // Usamos el ID de imagen de la base de datos
    const fullImageId = fish.image || "v1766627618/pezguppy_kbotgb.png";
    const baseUrl = "https://res.cloudinary.com/duzblxx5e/image/upload";

    // Extraer ID si es una URL completa de cloudinary
    let imageId = fullImageId;
    if (fullImageId.includes('upload/')) {
        imageId = fullImageId.split('upload/')[1];
    }

    const desktopUrl = `${baseUrl}/f_auto,q_auto,w_800/${imageId}`;
    const mobileUrl = `${baseUrl}/f_auto,q_auto,w_450/${imageId}`;
    const blurredBgUrl = `${baseUrl}/e_blur:1000,q_1,f_auto,w_50/${imageId}`;

    return (
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-full flex items-center justify-center p-4">
            {/* Imagen de fondo desenfocada */}
            <div className="absolute inset-0 overflow-hidden">
                <img
                    src={blurredBgUrl}
                    alt=""
                    className="w-full h-full object-cover scale-150 opacity-20 brightness-110 blur-xl"
                    aria-hidden="true"
                />
            </div>

            {/* Imagen principal flotante */}
            <div className="relative z-10 w-full h-full p-4 flex items-center justify-center">
                <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center animate-float">
                    <img
                        src={desktopUrl}
                        srcSet={`${mobileUrl} 450w, ${desktopUrl} 800w`}
                        sizes="(max-width: 768px) 450px, 800px"
                        alt={fish.title}
                        className="w-full h-full object-contain drop-shadow-[0_20px_80px_rgba(34,211,238,0.4)] transition-transform duration-700"
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
            </div>
        </div>
    );
}
