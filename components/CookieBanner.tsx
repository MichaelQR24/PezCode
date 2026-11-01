'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('pezcode-cookie-consent');
        if (!consent) {
            setShowBanner(true);
        }
    }, []);

    const acceptCookies = () => {
        localStorage.setItem('pezcode-cookie-consent', 'accepted');
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-2.5 sm:p-4 animate-in slide-in-from-bottom-full duration-500">
            <div className="max-w-4xl mx-auto bg-slate-900 text-white rounded-xl sm:rounded-2xl shadow-2xl p-3.5 sm:p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-3 sm:gap-6 border border-slate-700">
                <div className="flex-1">
                    <h3 className="text-sm sm:text-lg font-bold mb-1 sm:mb-2 flex items-center gap-2">
                        <span className="text-base sm:text-xl">🍪</span> Tu privacidad importa
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        Para que Pezcode funcione correctamente y podamos ofrecerte contenido personalizado, utilizamos cookies de análisis y servicios de terceros. Al cerrar este aviso o seguir navegando, aceptas su uso. Más información en nuestra{' '}
                        <Link href="/privacidad" className="text-blue-400 hover:underline">Política de Privacidad</Link>.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0 w-full sm:w-auto justify-end">
                    <button
                        onClick={acceptCookies}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 sm:py-3 px-5 sm:px-8 rounded-full transition-all shadow-lg shadow-blue-900/40 text-xs sm:text-sm cursor-pointer touch-manipulation"
                    >
                        Aceptar todo
                    </button>
                </div>
            </div>
        </div>
    );
}
