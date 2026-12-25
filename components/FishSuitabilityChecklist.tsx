'use client';

import { useState } from 'react';
import { Check, X, AlertTriangle, Fish } from 'lucide-react';
import type { Fish as FishType } from '@/app/peces/fishData';

interface Props {
    fish: FishType;
}

export default function FishSuitabilityChecklist({ fish }: Props) {
    const [checkedItems, setCheckedItems] = useState({
        aquarium: false,
        temp: false,
        ph: false,
        compatibility: false,
        maintenance: false,
        testKit: false,
        experience: false,
    });

    const allChecked = Object.values(checkedItems).every(Boolean);
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const totalItems = Object.keys(checkedItems).length;

    const score = (checkedCount / totalItems) * 100;

    const getResult = () => {
        if (score === 100) {
            return {
                message: `¡Felicidades! Tienes todo listo para cuidar de un ${fish.title}.`,
                color: 'bg-emerald-100 border-emerald-300 text-emerald-800',
                icon: <Fish className="w-8 h-8 text-emerald-600" />,
                status: 'Aprobado'
            };
        } else if (score >= 70) {
            return {
                message: `Estás cerca, pero te falta cumplir algunos requisitos importantes. Revisa los puntos sin marcar antes de comprar el pez.`,
                color: 'bg-amber-100 border-amber-300 text-amber-800',
                icon: <AlertTriangle className="w-8 h-8 text-amber-600" />,
                status: 'Precaución'
            };
        } else {
            return {
                message: `Por ahora, este pez no es adecuado para tu acuario. Mejor busca una opción más resistente o mejora tus condiciones primero.`,
                color: 'bg-rose-100 border-rose-300 text-rose-800',
                icon: <X className="w-8 h-8 text-rose-600" />,
                status: 'No Recomendado'
            };
        }
    };

    const result = getResult();

    const toggleItem = (key: keyof typeof checkedItems) => {
        setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
    };

    // Convert string "XX litros" to number for checking
    // const minLiters = parseInt(fish.aquarium.match(/\d+/)?.[0] || '0');

    return (
        <div className="bg-white/40 p-6 md:p-8 rounded-[2.5rem] border border-blue-100 shadow-xl backdrop-blur-sm">
            <h3 className="text-2xl font-black text-blue-900 mb-6 flex items-center gap-3">
                <span className="text-3xl">✅</span>
                ¿Es el {fish.title} ideal para mí?
            </h3>

            <p className="text-sm text-blue-700/80 mb-6">
                Marca las casillas honestamente para ver si tu acuario está listo.
            </p>

            <div className="space-y-3 mb-8">
                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.aquarium
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.aquarium ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.aquarium && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.aquarium}
                        onChange={() => toggleItem('aquarium')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Tamaño de Acuario</span>
                        Tengo un acuario de al menos <strong>{fish.aquarium}</strong> ya instalado.
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.temp
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.temp ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.temp && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.temp}
                        onChange={() => toggleItem('temp')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Temperatura</span>
                        Puedo mantener la temperatura estable en <strong>{fish.params.temp}</strong> (con calentador si hace falta).
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.ph
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.ph ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.ph && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.ph}
                        onChange={() => toggleItem('ph')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">pH del Agua</span>
                        Mi agua tiene un pH cercano a <strong>{fish.params.ph}</strong>.
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.compatibility
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.compatibility ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.compatibility && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.compatibility}
                        onChange={() => toggleItem('compatibility')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Compañeros</span>
                        Mis otros peces son <strong>compatibles</strong> con esta especie (pacíficos/agresivos).
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.maintenance
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.maintenance ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.maintenance && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.maintenance}
                        onChange={() => toggleItem('maintenance')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Compromiso</span>
                        Puedo hacer <strong>cambios de agua semanales</strong> del 25%.
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.testKit
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.testKit ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.testKit && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.testKit}
                        onChange={() => toggleItem('testKit')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Herramientas</span>
                        Tengo un <strong>kit de test</strong> para medir nitritos (o planeo comprarlo).
                    </div>
                </label>

                <label className={`flex items-start gap-3 p-4 rounded-xl border transition-all cursor-pointer select-none ${checkedItems.experience
                        ? 'bg-blue-50 border-blue-200 shadow-sm'
                        : 'bg-white/60 border-transparent hover:bg-white/80'
                    }`}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${checkedItems.experience ? 'bg-blue-500 border-blue-500' : 'border-blue-200 bg-white'
                        }`}>
                        {checkedItems.experience && <Check size={16} className="text-white" strokeWidth={3} />}
                    </div>
                    <input
                        type="checkbox"
                        className="hidden"
                        checked={checkedItems.experience}
                        onChange={() => toggleItem('experience')}
                    />
                    <div className="text-sm text-slate-700">
                        <span className="font-bold block text-blue-900 mb-0.5">Experiencia</span>
                        {fish.difficulty === 'Fácil'
                            ? 'Soy principiante o tengo experiencia básica.'
                            : fish.difficulty === 'Intermedio'
                                ? 'Tengo al menos 6 meses de experiencia cuidando peces.'
                                : 'Tengo años de experiencia y sé manejar parámetros difíciles.'
                        }
                    </div>
                </label>
            </div>

            <div className={`p-6 rounded-2xl border-2 transition-all duration-500 flex items-start gap-4 ${result.color}`}>
                <div className="shrink-0 mt-1">
                    {result.icon}
                </div>
                <div>
                    <h4 className="font-black text-lg mb-1">{result.status}</h4>
                    <p className="font-medium opacity-90 leading-relaxed text-sm">
                        {result.message}
                    </p>
                    <div className="w-full bg-black/10 h-2 rounded-full mt-4 overflow-hidden">
                        <div
                            className="h-full bg-current transition-all duration-700 ease-out"
                            style={{ width: `${score}%` }}
                        />
                    </div>
                    <p className="text-xs font-bold mt-2 text-right opacity-70">{Math.round(score)}% Compatible</p>
                </div>
            </div>
        </div>
    );
}
