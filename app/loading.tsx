import React from 'react';

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
            <div className="relative w-24 h-24 mb-6">
                {/* Spinner animado - Capa exterior */}
                <div className="absolute inset-0 border-4 border-blue-100 rounded-full animate-pulse"></div>
                {/* Spinner animado - Capa giratoria */}
                <div className="absolute inset-0 border-t-4 border-blue-600 rounded-full animate-spin"></div>
                {/* Icono central (decorativo) */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-8 h-8 text-blue-600 animate-bounce"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                </div>
            </div>

            <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-2">
                Preparando tu ecosistema...
            </h2>
            <p className="text-slate-500 font-medium animate-pulse">
                Estamos analizando los datos del acuario.
            </p>

            {/* Skeletons decorativos para dar feedback visual de estructura */}
            <div className="mt-12 w-full max-w-md space-y-4">
                <div className="h-4 bg-slate-100 rounded-full w-3/4 mx-auto animate-pulse"></div>
                <div className="h-4 bg-slate-50 rounded-full w-1/2 mx-auto animate-pulse"></div>
            </div>
        </div>
    );
}
