'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Podrías registrar el error en un servicio de monitoreo aquí
        console.error('Error capturado por boundary:', error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
            <div className="bg-red-50 p-8 rounded-4xl border border-red-100 shadow-xl max-w-md w-full relative overflow-hidden">
                {/* Decoración de fondo */}
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-red-100/50 rounded-full blur-3xl"></div>

                <div className="relative z-10 flex flex-col items-center">
                    <div className="bg-red-500 p-4 rounded-2xl shadow-lg shadow-red-200 mb-6 group transition-transform hover:scale-110">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>

                    <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-4">
                        ¡Oops! Algo salió mal en el acuario
                    </h2>

                    <p className="text-slate-600 font-medium mb-8 leading-relaxed">
                        Hemos encontrado un problema inesperado. No te preocupes, tus peces lógicos están a salvo.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <button
                            onClick={() => reset()}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-red-200 active:scale-95"
                        >
                            Reintentar
                        </button>
                        <Link
                            href="/"
                            className="flex-1 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3 px-6 rounded-xl transition-all active:scale-95"
                        >
                            Ir al Inicio
                        </Link>
                    </div>

                    <p className="mt-8 text-xs text-slate-400 font-mono">
                        ID del Error: {error.digest || 'Internal system error'}
                    </p>
                </div>
            </div>
        </div>
    );
}
