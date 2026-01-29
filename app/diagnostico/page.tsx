'use client';

import { useState } from 'react';
import {
    Stethoscope,
    Activity,
    Eye,
    ShieldAlert,
    ChevronRight,
    RefreshCcw,
    BookOpen,
    Info,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import WaterBackground from '@/components/WaterBackground';

type Step = 'area' | 'symptoms' | 'result';

interface Condition {
    id: string;
    name: string;
    symptoms: string[];
    treatmentLink: string;
    explanation: string;
    severity: 'Aviso' | 'Urgente' | 'Crítico';
}

const CONDITIONS: Condition[] = [
    {
        id: 'ich',
        name: 'Punto Blanco (Ich)',
        symptoms: ['puntos_blancos', 'frotarse_objetos'],
        treatmentLink: '/aprende/ich',
        explanation: 'Parásito común que suele manifestarse como puntos blancos similares a granos de sal. Existen métodos ampliamente documentados para su control.',
        severity: 'Urgente'
    },
    {
        id: 'podredumbre',
        name: 'Podredumbre de Aletas',
        symptoms: ['aletas_deshilachadas', 'bordes_rojos_blancos'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Infección bacteriana causada por mala calidad del agua. Las aletas parecen estarse deshaciendo.',
        severity: 'Urgente'
    },
    {
        id: 'nitritos',
        name: 'Intoxicación por Nitritos/Amoníaco',
        symptoms: ['boqueo_superficie', 'letargo', 'branquias_rojas'],
        treatmentLink: '/aprende/quimica',
        explanation: 'No es una enfermedad, sino una alteración grave de la calidad del agua. En la literatura acuarista se describen cambios de agua amplios como una de las medidas más comunes para reducir la toxicidad.',
        severity: 'Crítico'
    },
    {
        id: 'hongos',
        name: 'Hongos (Saprolegnia)',
        symptoms: ['algodón_blanco', 'heridas_abiertas'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Crecimientos que parecen algodón o pelusa sobre la piel o heridas.',
        severity: 'Aviso'
    },
    {
        id: 'vejiga',
        name: 'Problema de Vejiga Natatoria',
        symptoms: ['nado_errático', 'flotar_panza_arriba', 'dificultad_sumergirse'],
        treatmentLink: '/aprende/nutricion',
        explanation: 'El pez no controla su flotabilidad. Común por mala alimentación (aire al comer).',
        severity: 'Aviso'
    },
    {
        id: 'hidropesia',
        name: 'Hidropesía (Dropsy)',
        symptoms: ['vientre_hinchado', 'escamas_erizadas'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Fallo renal o metabólico. El pez se hincha y las escamas se levantan como un piña. Es muy grave.',
        severity: 'Crítico'
    },
    {
        id: 'hexamita',
        name: 'Hexamita (Agujero en la cabeza)',
        symptoms: ['agujeros_cabeza', 'heces_blancas_hilos'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Parásitos internos comunes en cíclidos. Aparecen erosiones sensoriales en la cabeza.',
        severity: 'Urgente'
    },
    {
        id: 'tuberculosis',
        name: 'Tuberculosis de Peces',
        symptoms: ['delgadez_extrema', 'encorvamiento_columna'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Enfermedad bacteriana crónica. El pez pierde masa muscular y se deforma. Requiere cuarentena estricta.',
        severity: 'Crítico'
    },
    {
        id: 'terciopelo',
        name: 'Terciopelo (Odinium)',
        symptoms: ['polvo_dorado_cuerpo', 'frotarse_objetos'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Parásito similar al Ich pero más fino, parece un polvo dorado o amarillento sobre la piel.',
        severity: 'Urgente'
    },
    {
        id: 'columnaris',
        name: 'Columnaris (Boca de Algodón)',
        symptoms: ['pelusa_boca', 'manchas_blancas_silla_montar'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Bacteria agresiva que ataca la boca o el lomo (mancha en silla de montar). Actúa rápido.',
        severity: 'Crítico'
    },
    {
        id: 'parasitos_branquiales',
        name: 'Parásitos Branquiales',
        symptoms: ['respiracion_unilateral', 'branquias_separadas'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Dactylogyrus o Gyrodactylus atacando las agallas. El pez respira con dificultad por un solo lado.',
        severity: 'Urgente'
    },
    {
        id: 'linfocitosis',
        name: 'Linfocitosis (Virus)',
        symptoms: ['verrugas_coliflor'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Virus que causa crecimientos tipo verruga. No suele ser mortal pero es muy contagioso entre especies.',
        severity: 'Aviso'
    },
    {
        id: 'costia',
        name: 'Costia (Enturbiamiento)',
        symptoms: ['capa_grisacea_piel'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Parásito que causa una capa de mucosidad grisácea o azulada sobre el pez.',
        severity: 'Urgente'
    },
    {
        id: 'lernaea',
        name: 'Gusano Ancla (Lernaea)',
        symptoms: ['hilos_blancos_clavados'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Crustáceos parásitos visibles a simple vista como pequeños hilos clavados en el cuerpo.',
        severity: 'Urgente'
    },
    {
        id: 'argulus',
        name: 'Piojo del Pez (Argulus)',
        symptoms: ['discos_planos_piel'],
        treatmentLink: '/aprende/enfermedades',
        explanation: 'Parásito plano y circular visible moviéndose sobre la piel del pez.',
        severity: 'Urgente'
    }
];

const AREAS = [
    { id: 'cuerpo', label: 'Cuerpo y Escamas', icon: ShieldAlert, color: 'text-blue-600' },
    { id: 'aletas', label: 'Aletas y Cola', icon: Activity, color: 'text-emerald-600' },
    { id: 'cabeza_boca', label: 'Cabeza y Boca', icon: Eye, color: 'text-amber-600' },
    { id: 'comportamiento', label: 'Comportamiento / Nado', icon: RefreshCcw, color: 'text-indigo-600' },
    { id: 'branquias', label: 'Respiración / Branquias', icon: Activity, color: 'text-rose-600' },
];

const SYMPTOMS_BY_AREA: Record<string, { id: string, label: string }[]> = {
    cuerpo: [
        { id: 'puntos_blancos', label: 'Pequeños puntos blancos (como sal)' },
        { id: 'algodón_blanco', label: 'Manchas blancas tipo algodón' },
        { id: 'polvo_dorado_cuerpo', label: 'Capa de polvo fino dorado/amarillo' },
        { id: 'heridas_abiertas', label: 'Llagas o heridas abiertas' },
        { id: 'escamas_erizadas', label: 'Escamas levantadas (como piña)' },
        { id: 'vientre_hinchado', label: 'Vientre muy hinchado/distendido' },
        { id: 'delgadez_extrema', label: 'Pez extremadamente delgado' },
        { id: 'verrugas_coliflor', label: 'Bultos o verrugas tipo coliflor' },
        { id: 'capa_grisacea_piel', label: 'Capa opaca o grisácea sobre la piel' },
        { id: 'hilos_blancos_clavados', label: 'Hilos blancos clavados en el pez' },
        { id: 'discos_planos_piel', label: 'Discos planos visibles en la piel' },
        { id: 'manchas_blancas_silla_montar', label: 'Mancha blanca en el lomo' },
        { id: 'frotarse_objetos', label: 'Se frota contra rocas o plantas' },
    ],
    aletas: [
        { id: 'aletas_deshilachadas', label: 'Aletas rotas o deshilachadas' },
        { id: 'bordes_rojos_blancos', label: 'Bordes rojos o blancos en aletas' },
    ],
    cabeza_boca: [
        { id: 'pelusa_boca', label: 'Pelusa o algodón en la boca' },
        { id: 'agujeros_cabeza', label: 'Pequeños hoyos o agujeros en la cabeza' },
    ],
    comportamiento: [
        { id: 'nado_errático', label: 'Nada de lado o dando vueltas' },
        { id: 'flotar_panza_arriba', label: 'Se queda flotando boca arriba' },
        { id: 'letargo', label: 'No se mueve, está en el fondo' },
        { id: 'dificultad_sumergirse', label: 'Quiere bajar pero vuelve a flotar' },
        { id: 'heces_blancas_hilos', label: 'Heces blancas, largas e hilosas' },
        { id: 'encorvamiento_columna', label: 'Columna vertebral doblada/torcida' },
    ],
    branquias: [
        { id: 'boqueo_superficie', label: 'Boquea mucho en la superficie' },
        { id: 'branquias_rojas', label: 'Branquias muy rojas o inflamadas' },
        { id: 'respiracion_unilateral', label: 'Respira solo por una branquia' },
        { id: 'branquias_separadas', label: 'Branquias muy abiertas/separadas' },
    ],
};

export default function DiagnosticoPage() {
    const [step, setStep] = useState<Step>('area');
    const [selectedArea, setSelectedArea] = useState<string | null>(null);
    const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
    const [diagnosis, setDiagnosis] = useState<Condition[]>([]);

    const handleAreaSelect = (areaId: string) => {
        setSelectedArea(areaId);
        setStep('symptoms');
    };

    const toggleSymptom = (id: string) => {
        setSelectedSymptoms(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const performDiagnosis = () => {
        const results = CONDITIONS.filter(condition =>
            condition.symptoms.some(s => selectedSymptoms.includes(s))
        );
        setDiagnosis(results);
        setStep('result');
    };

    const reset = () => {
        setStep('area');
        setSelectedArea(null);
        setSelectedSymptoms([]);
        setDiagnosis([]);
    };

    return (
        <div className="relative min-h-screen pb-20 font-sans selection:bg-blue-200 overflow-x-hidden">
            <WaterBackground />

            <div className="pt-24 pb-16 px-4 text-center">
                <div className="inline-block p-5 glass rounded-[2rem] mb-6 shadow-xl animate-float">
                    <Stethoscope size={48} className="text-blue-600" />
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-4 tracking-tight">
                    Diagnóstico <span className="text-blue-600">Educativo</span>
                </h1>
                <p className="text-sm font-bold text-blue-600/80 uppercase tracking-widest mb-6">
                    Sistema orientativo basado en síntomas comunes (uso educativo, no clínico)
                </p>
                <p className="text-xl text-slate-600 max-w-xl mx-auto font-light leading-relaxed">
                    Aprende a identificar posibles desequilibrios en tu acuario mediante la observación técnica de síntomas comunes. Esta herramienta de apoyo educativo no sustituye la evaluación de un profesional.
                </p>
            </div>

            <div className="container mx-auto px-4 relative z-10 max-w-4xl">
                <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 min-h-[500px] flex flex-col">

                    {/* Progress Header */}
                    <div className="bg-slate-50 border-b border-slate-100 p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 'area' ? 'bg-blue-600 text-white' : 'bg-emerald-100 text-emerald-600'}`}>
                                {step === 'area' ? '1' : <CheckCircle2 size={16} />}
                            </span>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 'symptoms' ? 'bg-blue-600 text-white' : step === 'result' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
                                {step === 'result' ? <CheckCircle2 size={16} /> : '2'}
                            </span>
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step === 'result' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}`}>
                                3
                            </span>
                        </div>
                        {step !== 'area' && (
                            <button
                                onClick={reset}
                                className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors uppercase tracking-widest"
                            >
                                <RefreshCcw size={14} /> Empezar de nuevo
                            </button>
                        )}
                    </div>

                    <div className="p-10 flex-grow">
                        {/* STEP 1: AREA SELECT */}
                        {step === 'area' && (
                            <div>
                                <h2 className="text-3xl font-black text-slate-800 mb-8">¿Dónde notas el problema?</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {AREAS.map(area => (
                                        <button
                                            key={area.id}
                                            onClick={() => handleAreaSelect(area.id)}
                                            className="group flex items-center gap-6 p-6 rounded-3xl border-2 border-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all text-left"
                                        >
                                            <div className={`p-4 rounded-2xl bg-white shadow-md group-hover:scale-110 transition-transform ${area.color}`}>
                                                <area.icon size={28} />
                                            </div>
                                            <div>
                                                <span className="block font-black text-slate-800 text-lg">{area.label}</span>
                                                <span className="text-slate-400 text-sm italic">Ver síntomas comunes</span>
                                            </div>
                                            <ChevronRight className="ml-auto text-slate-300 group-hover:text-blue-500" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: SYMPTOMS SELECT */}
                        {step === 'symptoms' && selectedArea && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h2 className="text-3xl font-black text-slate-800 mb-4 tracking-tight">Selecciona lo que ves</h2>
                                <p className="text-slate-500 mb-10">Puedes marcar más de una opción.</p>

                                <div className="space-y-3 mb-10">
                                    {SYMPTOMS_BY_AREA[selectedArea].map(symptom => (
                                        <button
                                            key={symptom.id}
                                            onClick={() => toggleSymptom(symptom.id)}
                                            className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left font-bold ${selectedSymptoms.includes(symptom.id)
                                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                                                : 'bg-white border-slate-100 text-slate-700 hover:border-blue-200'
                                                }`}
                                        >
                                            <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 ${selectedSymptoms.includes(symptom.id) ? 'bg-white border-white text-blue-600' : 'border-slate-200'
                                                }`}>
                                                {selectedSymptoms.includes(symptom.id) && <CheckCircle2 size={16} />}
                                            </div>
                                            {symptom.label}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    disabled={selectedSymptoms.length === 0}
                                    onClick={performDiagnosis}
                                    className="w-full bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all active:scale-[0.98] uppercase tracking-[0.2em] text-sm"
                                >
                                    Analizar Síntomas (orientativo)
                                </button>
                            </div>
                        )}

                        {/* STEP 3: RESULTS */}
                        {step === 'result' && (
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <span className="bg-emerald-100 text-emerald-600 p-2 rounded-lg">
                                        <Activity size={24} />
                                    </span>
                                    <h2 className="text-3xl font-black text-slate-800 tracking-tight">Posibles Coincidencias Educativas</h2>
                                </div>

                                {diagnosis.length > 0 ? (
                                    <div className="space-y-6">
                                        {diagnosis.map(res => (
                                            <div key={res.id} className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div>
                                                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3 inline-block ${res.severity === 'Crítico' ? 'bg-rose-100 text-rose-600' :
                                                            res.severity === 'Urgente' ? 'bg-amber-100 text-amber-600' :
                                                                'bg-blue-100 text-blue-600'
                                                            }`}>
                                                            Nivel: {res.severity}
                                                        </span>
                                                        <h3 className="text-2xl font-black text-slate-900">{res.name}</h3>
                                                    </div>
                                                    <AlertCircle size={32} className={res.severity === 'Crítico' ? 'text-rose-500' : 'text-amber-500'} />
                                                </div>
                                                <p className="text-slate-600 leading-relaxed mb-8">{res.explanation}</p>

                                                <div className="flex flex-wrap gap-4">
                                                    <Link
                                                        href={res.treatmentLink}
                                                        className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all"
                                                    >
                                                        <BookOpen size={18} /> Ver guía educativa
                                                    </Link>
                                                    <button
                                                        onClick={reset}
                                                        className="bg-white border border-slate-200 text-slate-600 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
                                                    >
                                                        Volver a empezar
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="bg-blue-50 border border-blue-100 rounded-[2rem] p-10 text-center">
                                        <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center shadow-md mx-auto mb-6">
                                            <Stethoscope size={40} className="text-blue-500" />
                                        </div>
                                        <h3 className="text-2xl font-black text-blue-900 mb-4">No hay resultados concluyentes</h3>
                                        <p className="text-blue-700 mb-8 max-w-md mx-auto">
                                            Los síntomas seleccionados no coinciden con las enfermedades más comunes en nuestra base de datos actual.
                                        </p>
                                        <button
                                            onClick={reset}
                                            className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all"
                                        >
                                            Intentar con otros síntomas
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer Warning */}
                    <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                            <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md shrink-0">
                                <Info className="text-blue-400" size={32} />
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                <strong className="text-white block mb-1">Descargo de Responsabilidad Educativo:</strong>
                                Esta herramienta tiene fines puramente informativos y orientativos. No diagnostica, prescribe ni sustituye el criterio clínico de un veterinario especializado en animales exóticos. La observación diaria y el bienestar de los seres vivos deben primar siempre sobre cualquier recomendación automatizada.
                            </p>
                        </div>
                        {/* Abstract background element */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
