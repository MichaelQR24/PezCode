'use client';

import Image from 'next/image';

export default function BettaHero() {
    // Usamos URLs directas de Cloudinary para evitar conflictos con el cargador global de Next.js
    // pero manteniendo la optimización de peso.
    const bettaBaseUrl = "https://res.cloudinary.com/duzblxx5e/image/upload";
    const bettaImgId = "v1735161352/pezbetta_lbekg6.png";
    const optimizedSrc = `${bettaBaseUrl}/f_auto,q_auto,w_800/${bettaImgId}`;
    const backgroundSrc = `${bettaBaseUrl}/f_auto,q_auto,w_400,e_blur:1000/${bettaImgId}`;

    return (
        <div className="relative w-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center p-4">
            {/* Imagen de fondo desenfocada */}
            <div className="absolute inset-0 opacity-20">
                <Image
                    src={backgroundSrc}
                    alt="Fondo Betta"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover scale-125 opacity-20 brightness-110"
                    unoptimized
                />
            </div>

            {/* Imagen principal flotante */}
            <div className="relative z-10 w-full h-full p-6 md:p-12 flex items-center justify-center">
                <div className="relative w-full aspect-square max-w-[500px] animate-float">
                    <Image
                        src={optimizedSrc}
                        alt="Pez Betta Profesional"
                        fill
                        sizes="(max-width: 768px) 300px, 500px"
                        className="object-contain drop-shadow-[0_20px_80px_rgba(34,211,238,0.4)] transition-transform duration-700"
                        priority
                        unoptimized
                    />
                </div>
            </div>
        </div>
    );
}
