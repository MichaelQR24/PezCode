'use client';

import React from 'react';
import { Info } from 'lucide-react';

interface AdContainerProps {
    slot?: string;
    format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
    className?: string;
}

/**
 * AdContainer Component
 * Manages Google AdSense slots and provides a premium placeholder for development.
 */
export default function AdContainer({ slot, format = 'auto', className = "" }: AdContainerProps) {
    // In production, this would render the AdSense <ins> tag
    const isDev = process.env.NODE_ENV === 'development';

    return (
        <div className={`w-full my-8 ${className}`}>
            {isDev ? (
                <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 text-center transition-all hover:border-blue-200 hover:bg-blue-50/30">
                    <div className="flex flex-col items-center justify-center space-y-3">
                        <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                            <Info size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider">Espacio Publicitario</p>
                            <p className="text-xs text-slate-500 mt-1">Este bloque se activará tras la aprobación de Google AdSense</p>
                        </div>
                        <div className="flex space-x-2">
                            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                                Slot: {slot || 'General'}
                            </span>
                            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                                Format: {format}
                            </span>
                        </div>
                    </div>

                    {/* Subtle background decoration */}
                    <div className="absolute top-0 right-0 -mr-4 -mt-4 h-16 w-16 rounded-full bg-blue-400/5 blur-xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-4 -mb-4 h-16 w-16 rounded-full bg-blue-400/5 blur-xl"></div>
                </div>
            ) : (
                <ins
                    className="adsbygoogle"
                    style={{ display: 'block' }}
                    data-ad-client="ca-pub-3749149522926362"
                    data-ad-slot={slot}
                    data-ad-format={format}
                    data-full-width-responsive="true"
                ></ins>
            )}
        </div>
    );
}
