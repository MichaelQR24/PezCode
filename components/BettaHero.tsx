'use client';

export default function BettaHero() {
    // Usamos el ID de imagen oficial de la base de datos (fishData.ts)
    const bettaImgUrl = "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706766/pezbetta_blvsvx.png";
    const blurredBgUrl = "https://res.cloudinary.com/duzblxx5e/image/upload/e_blur:1000,q_1,w_10/v1766706766/pezbetta_blvsvx.png";

    return (
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-full flex items-center justify-center p-4">
            {/* Imagen de fondo desenfocada (Placeholder/Efecto) */}
            <div className="absolute inset-0 overflow-hidden">
                <img
                    src={blurredBgUrl}
                    alt=""
                    className="w-full h-full object-cover scale-150 opacity-20 brightness-110 blur-xl"
                />
            </div>

            {/* Imagen principal flotante */}
            <div className="relative z-10 w-full h-full p-4 flex items-center justify-center">
                <div className="relative w-full max-w-[450px] aspect-square flex items-center justify-center animate-float">
                    <img
                        src={bettaImgUrl}
                        alt="Pez Betta Profesional"
                        className="w-full h-full object-contain drop-shadow-[0_20px_80px_rgba(34,211,238,0.4)] transition-transform duration-700"
                        loading="eager"
                    />
                </div>
            </div>
        </div>
    );
}
