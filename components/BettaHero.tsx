'use client';

import Image from 'next/image';
import { getOptimizedCloudinaryUrl } from '@/lib/imageUtils';

export default function BettaHero() {
    const baseId = "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706766/pezbetta_blvsvx.png";
    const heroUrl = getOptimizedCloudinaryUrl(baseId, 'hero');

    return (
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-full flex items-center justify-center p-4">
            {/* Halo ambiental generado por CSS puro */}
            <div
                className="absolute inset-0 bg-gradient-to-tr from-cyan-400/25 via-blue-500/15 to-indigo-500/20 blur-3xl rounded-full scale-110 pointer-events-none"
                aria-hidden="true"
            />

            {/* Imagen principal flotante */}
            <div className="relative z-10 w-full h-full p-4 flex items-center justify-center">
                <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center animate-float">
                    <Image
                        src={heroUrl}
                        alt="Pez Betta Profesional"
                        fill
                        sizes="(max-width: 768px) 450px, 800px"
                        className="object-contain drop-shadow-[0_20px_80px_rgba(34,211,238,0.4)] transition-transform duration-700"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
