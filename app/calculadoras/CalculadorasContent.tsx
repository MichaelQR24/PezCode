'use client';

import { useState } from 'react';
import { calculateVolume, calculateGravel, GRAVEL_DEPTH_CM, calculateHeaterPower, calculateCO2, calculateBioLoad } from '@/lib/calculatorUtils';
import { GraduationCap, FlaskConical, AlertTriangle, Users, Droplets, Activity, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function CalculadorasContent() {
  const [activeTab, setActiveTab] = useState('volumen'); // 'volumen' | 'co2'

  // --- ESTADOS: VOLUMEN ---
  const [largo, setLargo] = useState('');
  const [ancho, setAncho] = useState('');
  const [alto, setAlto] = useState('');
  const [resultadoVolumen, setResultadoVolumen] = useState<number | null>(null);
  const [resultadoGrava, setResultadoGrava] = useState<number | null>(null);
  const [resultadoCalentador, setResultadoCalentador] = useState<number | null>(null);

  const [ph, setPh] = useState('');
  const [kh, setKh] = useState('');
  const [resultadoCO2, setResultadoCO2] = useState<number | null>(null);

  // --- ESTADOS: CARGA BIOLÓGICA ---
  const [pecesPequenos, setPecesPequenos] = useState('0');
  const [pecesMedianos, setPecesMedianos] = useState('0');
  const [pecesGrandes, setPecesGrandes] = useState('0');
  const [volumenCarga, setVolumenCarga] = useState('');
  const [resultadoCarga, setResultadoCarga] = useState<number | null>(null);

  // CÁLCULO VOLUMEN
  const calcularVolumen = () => {
    const l = Number(largo);
    const a = Number(ancho);
    const h = Number(alto);

    if (l > 0 && a > 0 && h > 0) {
      const vol = calculateVolume(l, a, h);
      setResultadoVolumen(vol);
      setResultadoGrava(calculateGravel(l, a));
      setResultadoCalentador(calculateHeaterPower(vol));
    }
  };

  const calcularCO2 = () => {
    const phVal = Number(ph);
    const khVal = Number(kh);
    if (phVal > 0 && khVal > 0) {
      setResultadoCO2(calculateCO2(phVal, khVal));
    }
  };

  // CÁLCULO CARGA BIOLÓGICA
  const calcularCarga = () => {
    const vol = Number(volumenCarga) || resultadoVolumen || 0;
    const s = Number(pecesPequenos);
    const m = Number(pecesMedianos);
    const l = Number(pecesGrandes);

    if (vol > 0) {
      setResultadoCarga(calculateBioLoad(s, m, l, vol));
    }
  };

  // --- CONFIGURACIÓN DE ESTILOS DINÁMICOS PARA CO2 ---
  const getCO2Config = (value: number) => {
    if (value < 15) {
      return {
        status: "Bajo (Poco crecimiento)",
        bgCard: "bg-yellow-400",
        bgPill: "bg-yellow-500/20",
        textColor: "text-yellow-900",
        borderColor: "border-yellow-300",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        )
      };
    } else if (value > 35) {
      return {
        status: "¡Peligroso! (Tóxico)",
        bgCard: "bg-red-600",
        bgPill: "bg-red-800/30",
        textColor: "text-white",
        borderColor: "border-red-400",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
    } else {
      return {
        status: "Óptimo (Ideal)",
        bgCard: "bg-[#16a34a]",
        bgPill: "bg-green-800/20",
        textColor: "text-white",
        borderColor: "border-green-400",
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      };
    }
  };

  return (
    <div className="max-w-5xl mx-auto">

      {/* --- INTRODUCCIÓN EDITORIAL --- */}
      <section className="mb-16 prose prose-slate max-w-none bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
        <h2 className="text-3xl font-black text-slate-900 mb-6">Por qué calcular correctamente el litraje de tu acuario es vital</h2>
        <p className="text-lg leading-relaxed text-slate-600">
          En el mundo de la acuariofilia, el agua no es solo un medio donde viven tus peces; es su soporte vital completo. Calcular correctamente el volumen de tu acuario es el primer paso, y quizás el más crítico, para garantizar un ecosistema saludable. Un error común entre principiantes es subestimar el espacio real disponible, lo que lleva a decisiones en cascada que pueden comprometer la vida de tus mascotas.
        </p>
        <p className="text-lg leading-relaxed text-slate-600">
          Cuando calculamos mal los litros, nos enfrentamos a problemas de <strong>sobrepoblación</strong> y <strong>estrés crónico</strong>. Un pez que no tiene suficiente volumen de nado se vuelve más agresivo y vulnerable a enfermedades, ya que su sistema inmune se debilita bajo condiciones de hacinamiento. Además, un volumen mal calculado implica una filtración insuficiente; si el filtro no es proporcional a la carga biológica real, el amoníaco y los nitritos —tóxicos invisibles— pueden acumularse rápidamente y causar bajas en cuestión de horas.
        </p>
        <p className="text-lg leading-relaxed text-slate-600">
          Además del bienestar animal, la estabilidad química es clave. Cuantos más litros tenga un acuario, más "inercia" tiene ante cambios bruscos. Un pequeño error en la dosis de un medicamento o un cambio de temperatura exterior afectará mucho más rápido a un tanque de 20 litros que a uno de 100. Por eso, entender el volumen neto real es la diferencia entre un acuario que prospera y uno que es una lucha constante contra el desequilibrio.
        </p>
      </section>

      {/* --- TABS --- */}
      <div className="flex flex-wrap justify-center gap-6 mb-16">
        <button
          onClick={() => setActiveTab('volumen')}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'volumen'
            ? 'bg-blue-600 text-white shadow-blue-500/40 scale-105 border-b-4 border-blue-800'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          Cálculo de litros en tu pecera
        </button>

        <button
          onClick={() => setActiveTab('co2')}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'co2'
            ? 'bg-emerald-600 text-white shadow-emerald-500/40 scale-105 border-b-4 border-emerald-800'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          Ecosistema CO2
        </button>

        <button
          onClick={() => {
            setActiveTab('poblacion');
            if (resultadoVolumen) setVolumenCarga(resultadoVolumen.toString());
          }}
          className={`flex items-center gap-4 px-10 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-2xl ${activeTab === 'poblacion'
            ? 'bg-blue-900 text-white shadow-blue-500/40 scale-105 border-b-4 border-slate-950'
            : 'glass text-slate-500 border-white/40 hover:bg-white/60 hover:-translate-y-1'
            }`}
        >
          <Users size={20} />
          Carga Biológica
        </button>
      </div>

      {/* =========================================
          CALCULADORA 1: VOLUMEN (AZUL)
          ========================================= */}
      {activeTab === 'volumen' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#1e3a8a] mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
              Dimensiones del Tanque
            </h2>

            {/* Diagrama SVG */}
            <div className="glass rounded-[2.5rem] p-10 mb-10 flex justify-center items-center h-72 border-white/60 relative overflow-hidden shadow-inner">
              {/* Depth light effect */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-blue-400/50 to-transparent"></div>

              <svg width="300" height="200" viewBox="0 0 300 200" className="drop-shadow-2xl relative z-10 transition-transform duration-700 hover:scale-110">
                <path d="M100 60 L200 60 L200 140 L100 140 Z" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <path d="M100 60 L140 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <path d="M200 60 L240 30" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4" />
                <rect x="80" y="70" width="140" height="90" fill="url(#liquidGradient)" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M80 70 L130 40 L270 40 L220 70 Z" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M220 70 L220 160" stroke="#3b82f6" strokeWidth="2.5" />
                <path d="M220 160 L270 130 L270 40" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                <line x1="60" y1="70" x2="60" y2="160" stroke="#1e3a8a" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="35" y="120" fill="#1e3a8a" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Alto</text>
                <line x1="80" y1="180" x2="220" y2="180" stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="135" y="195" fill="#ef4444" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Largo</text>
                <line x1="230" y1="160" x2="280" y2="130" stroke="#16a34a" strokeWidth="2.5" markerEnd="url(#arrowhead)" />
                <text x="250" y="175" fill="#16a34a" fontSize="11" fontWeight="900" className="uppercase tracking-widest">Ancho</text>
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#64748b" /></marker>
                  <linearGradient id="liquidGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dbeafe" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {['Largo', 'Ancho', 'Alto'].map((label, i) => (
                <div key={label}>
                  <label className={`block text-xs font-bold mb-2 uppercase tracking-wide ${i === 0 ? 'text-red-500' : i === 1 ? 'text-green-600' : 'text-blue-600'}`}>{label} (cm)</label>
                  <div className="relative">
                    <input type="number"
                      value={i === 0 ? largo : i === 1 ? ancho : alto}
                      onChange={(e) => i === 0 ? setLargo(e.target.value) : i === 1 ? setAncho(e.target.value) : setAlto(e.target.value)}
                      className={`w-full border-none rounded-xl py-3 px-4 text-slate-800 font-bold focus:ring-2 outline-none ${i === 0 ? 'bg-red-50 focus:ring-red-200' : i === 1 ? 'bg-green-50 focus:ring-green-200' : 'bg-blue-50 focus:ring-blue-200'}`}
                      placeholder="0" />
                    <span className={`absolute right-4 top-3 text-sm font-bold pointer-events-none ${i === 0 ? 'text-red-300' : i === 1 ? 'text-green-300' : 'text-blue-300'}`}>cm</span>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={calcularVolumen} className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] mb-8">
              Calcular Capacidad
            </button>

            {resultadoVolumen !== null && (
              <div className="bg-blue-600 rounded-4xl p-8 text-white relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 mb-12">
                <svg xmlns="http://www.w3.org/2000/svg" className="absolute -bottom-10 -right-10 w-48 h-48 text-white opacity-10 pointer-events-none" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22c4.97 0 9-4.03 9-9 0-4.97-9-13-9-13S3 8.03 3 13c0 4.97 4.03 9 9 9z" />
                </svg>
                <div className="relative z-10">
                  <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Volumen Total Estimado</h3>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-7xl font-black tracking-tighter">{resultadoVolumen.toFixed(1)}</span>
                    <span className="text-3xl font-bold opacity-90">Litros</span>
                  </div>
                  <div className="h-px w-full bg-blue-400/30 mb-6"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70 mb-1">Grava (capa de {GRAVEL_DEPTH_CM} cm)</span>
                      <span className="text-xl font-bold">{resultadoGrava?.toFixed(1)} kg</span>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                      <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70 mb-1">Calentador</span>
                      <span className="text-xl font-bold">{resultadoCalentador} W</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- SECCIÓN EDUCATIVA VOLUMEN --- */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 p-3 rounded-full">
                  <GraduationCap className="text-blue-600" size={28} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">Guía: Cómo calcular los litros de una pecera</h2>
              </div>

              <div className="prose prose-blue max-w-none text-slate-600 space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center mb-4">
                    <FlaskConical className="mr-2 text-purple-500" size={20} />
                    1. La fórmula del volumen bruto: Por qué funciona
                  </h3>
                  <p className="leading-relaxed">
                    La fórmula matemática estándar para un prisma rectangular (la forma de la mayoría de los acuarios) se basa en multiplicar sus tres dimensiones espaciales. Al hacerlo, obtenemos el volumen en centímetros cúbicos (cm³). Dado que 1.000 cm³ equivalen exactamente a 1 litro de agua, dividimos el resultado final por 1.000 para obtener la capacidad total.
                  </p>
                  <div className="bg-slate-100 p-6 rounded-2xl font-mono text-center my-4 border border-slate-200">
                    <span className="block text-slate-400 text-xs mb-2 uppercase font-sans font-bold tracking-widest">Ecuación fundamental</span>
                    <span className="text-xl md:text-2xl font-black text-blue-700">(Largo × Ancho × Alto) ÷ 1000 = Litros Brutos</span>
                  </div>
                  <p className="text-sm italic text-slate-500">
                    Nota: Esta fórmula te da la capacidad máxima del cristal, pero no el agua real que podrán usar tus peces.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4">2. Volumen Bruto vs. Volumen Neto: La profundidad que importa</h3>
                  <p className="leading-relaxed">
                    Es vital entender que un acuario "de 100 litros" nunca contiene 100 litros de agua. Aquí es donde debemos diferenciar entre el volumen bruto (capacidad del cristal) y el <strong>volumen neto</strong> (agua real disponible).
                  </p>
                  <ul className="list-disc pl-5 space-y-3 mt-4">
                    <li><strong>Grosor del vidrio:</strong> Un cristal de 6mm u 8mm reduce el espacio interno. En un acuario mediano, esto puede restar entre 2 y 4 litros antes de empezar.</li>
                    <li><strong>El sustrato y la decoración:</strong> La grava, las rocas volcánicas o los troncos pesados desplazan agua. Un sustrato generoso para plantas puede ocupar hasta un 15% del volumen total.</li>
                    <li><strong>El margen de seguridad:</strong> Nunca llenamos un acuario hasta el borde absoluto para evitar desbordamientos o que los peces salten. Esos 2-3 cm de margen superior suelen restar otros 5-8 litros en tanques medianos.</li>
                  </ul>
                  <p className="mt-4 bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-900 font-medium">
                    En términos generales, el volumen neto suele ser un <strong>15-20% inferior</strong> al bruto. Si tu cálculo da 100L, planifica tu población para 80L reales.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Errores comunes al calcular los litros de un acuario</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <p className="font-bold text-rose-800 text-sm mb-1 uppercase tracking-tight">Medir el mueble</p>
                      <p className="text-xs text-rose-700 leading-relaxed">No midas el soporte ni el marco decorativo. Mide únicamente el cristal para obtener un dato preciso.</p>
                    </div>
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <p className="font-bold text-rose-800 text-sm mb-1 uppercase tracking-tight">Olvidar el sustrato</p>
                      <p className="text-xs text-rose-700 leading-relaxed">La grava no es agua. Ignorar el volumen que desplaza el sustrato es la causa #1 de sobrepoblación.</p>
                    </div>
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <p className="font-bold text-rose-800 text-sm mb-1 uppercase tracking-tight">Mezclar unidades</p>
                      <p className="text-xs text-rose-700 leading-relaxed">Asegúrate de medir siempre en centímetros. Si usas metros o pulgadas sin convertir, el resultado será astronómicamente incorrecto.</p>
                    </div>
                    <div className="p-4 bg-rose-50 rounded-xl border border-rose-100">
                      <p className="font-bold text-rose-800 text-sm mb-1 uppercase tracking-tight">No restar el "nivel muerto"</p>
                      <p className="text-xs text-rose-700 leading-relaxed">Ese espacio de aire entre la superficie del agua y la tapa debe restarse de la altura total.</p>
                    </div>
                  </div>
                </div>

                {/* --- NUEVA SECCIÓN: INTERPRETACIÓN DE RESULTADOS --- */}
                <div className="mt-12 bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                  <h3 className="text-2xl font-black mb-6 relative z-10">Cómo interpretar el resultado de tu cálculo</h3>
                  <div className="space-y-6 relative z-10">
                    <div className="border-l-4 border-blue-500 pl-6">
                      <h4 className="font-bold text-blue-400 text-lg mb-2">Acuarios Pequeños (Hasta 40 Litros)</h4>
                      <p className="text-sm opacity-80 leading-relaxed">Considerados "Nano acuarios". Son ideales para un solo Betta, una colonia de gambas o pequeños caracoles. Requieren mantenimiento más frecuente debido a que cualquier desequilibrio químico ocurre muy rápido por el poco volumen de dilución.</p>
                    </div>
                    <div className="border-l-4 border-emerald-500 pl-6">
                      <h4 className="font-bold text-emerald-400 text-lg mb-2">Acuarios Medianos (40 a 120 Litros)</h4>
                      <p className="text-sm opacity-80 leading-relaxed">El estándar de oro para principiantes. Permiten comunidades de peces pequeños (Tetras, Guppys, Corydoras) y son mucho más estables. Aquí la relación entre litros y filtración empieza a ser crítica; recomendamos filtros que muevan al menos 5 veces el volumen total por hora.</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-6">
                      <h4 className="font-bold text-purple-400 text-lg mb-2">Acuarios Grandes (Más de 120 Litros)</h4>
                      <p className="text-sm opacity-80 leading-relaxed">Ecosistemas robustos. Permiten especies más grandes o cardúmenes numerosos. El mantenimiento es proporcionalmente menor en relación al tiempo, pero requieren equipos más potentes y una planificación estructural (peso sobre el suelo) muy cuidadosa.</p>
                    </div>
                  </div>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-widest text-blue-300 mb-3">Elección de peces</h5>
                      <p className="text-xs opacity-70 leading-relaxed">El litraje dicta qué especies puedes tener. Un pez disco necesita espacio vertical y litros generosos, mientras que un grupo de Rasboras prefiere longitud de nado. No compres peces por su tamaño actual, sino por el litraje que requerirán de adultos.</p>
                    </div>
                    <div>
                      <h5 className="font-bold text-sm uppercase tracking-widest text-blue-300 mb-3">Mantenimiento y Filtración</h5>
                      <p className="text-xs opacity-70 leading-relaxed">Tu resultado de litros determina el tamaño del calentador (vatios) y la potencia del filtro (L/h). Un mal cálculo aquí resultará en agua fría o, peor aún, en una "sopa de nitratos" por falta de capacidad biológica en el filtro.</p>
                    </div>
                  </div>
                </div>

                {/* --- SECCIÓN: EJEMPLOS PRÁCTICOS --- */}
                <div className="mt-12 overflow-hidden border border-slate-200 rounded-3xl">
                  <div className="bg-slate-50 p-6 border-b border-slate-200">
                    <h3 className="text-lg font-black text-slate-800">Ejemplos prácticos y reales</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="p-8 border-r border-slate-200 hover:bg-slate-50/50 transition-colors">
                      <div className="bg-blue-100 text-blue-700 font-black text-[10px] uppercase tracking-tighter px-2 py-1 rounded inline-block mb-4">Caso 1: Acuario Comunitario Estándar</div>
                      <p className="font-bold text-slate-900 mb-2">Medidas: 60 x 30 x 30 cm</p>
                      <p className="text-sm mb-4"><strong>Resultado:</strong> 54 Litros Brutos.</p>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">Tras restar 5cm de sustrato y el margen superior, quedan aproximadamente <strong>42 litros netos</strong>.</p>
                      <p className="text-xs font-bold text-emerald-700">Peces recomendados: Un cardumen de 8-10 Neones o un grupo de Guppys macho.</p>
                      <div className="mt-4 p-3 bg-amber-50 rounded-lg text-amber-800 text-[10px] flex gap-2">
                        <AlertTriangle size={14} className="shrink-0" />
                        <span>Advertencia: No añadas peces de fondo grandes como Corydoras Pimienta en este espacio sin controlar el nitrato semanalmente.</span>
                      </div>
                    </div>
                    <div className="p-8 hover:bg-slate-50/50 transition-colors">
                      <div className="bg-blue-100 text-blue-700 font-black text-[10px] uppercase tracking-tighter px-2 py-1 rounded inline-block mb-4">Caso 2: Nano Acuario de Paisajismo</div>
                      <p className="font-bold text-slate-900 mb-2">Medidas: 30 x 30 x 30 cm</p>
                      <p className="text-sm mb-4"><strong>Resultado:</strong> 27 Litros Brutos.</p>
                      <p className="text-xs text-slate-500 leading-relaxed mb-4">Tras rocas (Hardscape) y sustrato nutritivo, quedan apenas <strong>18-20 litros netos</strong>.</p>
                      <p className="text-xs font-bold text-emerald-700">Peces recomendados: Ideal para gambas Neocaridina o un solo Betta Splendens.</p>
                      <div className="mt-4 p-3 bg-rose-50 rounded-lg text-rose-800 text-[10px] flex gap-2">
                        <AlertTriangle size={14} className="shrink-0" />
                        <span>Advertencia: Los cambios de agua deben ser exactos; un error de 2 litros en el cambio es ya un 10% del volumen total.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* --- SECCIÓN: AUTORIDAD HUMANA --- */}
                <div className="mt-16 bg-blue-600 rounded-4xl p-10 text-white shadow-2xl shadow-blue-200">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center shrink-0 backdrop-blur-md">
                      <Users size={40} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black mb-4">Recomendación Pezcode</h3>
                      <p className="leading-relaxed opacity-90 text-sm md:text-base">
                        En nuestra experiencia manejando acuarios desde hace más de una década, hemos aprendido que la <strong>estabilidad siempre vence a la estética</strong>. Muchos principiantes eligen acuarios pequeños creyendo que son más fáciles, cuando en realidad es al revés. Si tienes espacio, optar por un acuario de 80-100 litros te dará un margen de seguridad mucho mayor ante errores de alimentación o fallos técnicos. En Pezcode siempre sugerimos "pecar por exceso de litros": tus peces te lo agradecerán con colores más vivos, mayor actividad y una vida mucho más larga.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-8 md:p-12 rounded-[2.5rem] border border-blue-100 mt-16 shadow-sm">
                  <h3 className="font-black text-blue-900 mb-8 text-2xl text-center">Preguntas Frecuentes (FAQ)</h3>
                  <div className="space-y-6">
                    <details className="group bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center p-6 text-blue-800 hover:bg-blue-50/50 transition-colors">
                        ¿Cómo calculo el peso total del acuario lleno para saber si mi mueble aguanta?
                        <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                      </summary>
                      <div className="p-6 pt-0 text-sm text-blue-700 leading-relaxed space-y-4 border-t border-blue-50">
                        <p>
                          Esta es una de las preguntas más críticas por seguridad estructural. Un acuario lleno pesa mucho más de lo que parece. Para una estimación segura, no cuentes solo el agua; debes sumar el peso del vidrio grueso, el sustrato (que es más denso que el agua), las rocas y el propio mueble.
                        </p>
                        <p>
                          Una regla de oro práctica es multiplicar los litros brutos por un factor de <strong>1.2 o 1.3</strong>. Por ejemplo, si tienes un acuario de 100 litros brutos, el peso total sobre el suelo será de aproximadamente 125kg a 130kg. Si planeas montar un acuario de más de 200 litros, asegúrate de que el mueble esté diseñado específicamente para acuarios y comprueba la resistencia del forjado de tu vivienda si es una finca antigua.
                        </p>
                        <p className="font-bold border-l-4 border-blue-300 pl-4">
                          Tip: Coloca siempre una esterilla de neopreno o poliestireno bajo el vidrio para repartir el peso uniformemente y evitar tensiones que rompan el cristal.
                        </p>
                      </div>
                    </details>
                    <details className="group bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center p-6 text-blue-800 hover:bg-blue-50/50 transition-colors">
                        ¿Cuánta grava o sustrato necesito comprar según mis litros?
                        <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                      </summary>
                      <div className="p-6 pt-0 text-sm text-blue-700 leading-relaxed space-y-4 border-t border-blue-50">
                        <p>
                          La cantidad de sustrato no depende de los litros totales, sino de la superficie del fondo (Largo x Ancho) y de la profundidad que desees alcanzar. Para un acuario plantado estándar, lo ideal es una capa de unos 5 cm en la parte frontal, aumentando hacia los 8-10 cm en la parte trasera para crear sensación de profundidad.
                        </p>
                        <p>
                          Nuestra calculadora estima los kg necesarios para una capa uniforme de {GRAVEL_DEPTH_CM} cm, con una densidad media de grava de 1,5 kg por litro. Como recomendación práctica: compra siempre un saco extra. Es mejor que sobre y puedas crear pendientes naturales a que te quedes corto y las raíces de tus plantas no tengan dónde agarrarse. Recuerda lavar bien la grava antes de introducirla si no es un sustrato nutritivo específico ya preparado.
                        </p>
                      </div>
                    </details>
                    <details className="group bg-white rounded-2xl shadow-sm border border-blue-100 overflow-hidden">
                      <summary className="font-bold cursor-pointer list-none flex justify-between items-center p-6 text-blue-800 hover:bg-blue-50/50 transition-colors">
                        ¿Cómo afecta el litraje a la potencia del calentador que debo elegir?
                        <span className="group-open:rotate-180 transition-transform duration-300">▼</span>
                      </summary>
                      <div className="p-6 pt-0 text-sm text-blue-700 leading-relaxed space-y-4 border-t border-blue-50">
                        <p>
                          La potencia del calentador es vital para mantener la temperatura estable. La regla general es <strong>1 vatio (1W) por cada litro de agua real</strong>. Si tu acuario tiene 60 litros netos, un calentador de 50W o 75W será suficiente. Sin embargo, hay un factor externo: la temperatura de la habitación.
                        </p>
                        <p>
                          Si vives en una zona muy fría o mantienes el acuario en un lugar sin calefacción en invierno, te recomendamos subir a 1.5W por litro para que el equipo no esté funcionando las 24 horas forzado. Tener un termómetro de precisión independiente al calentador es la mejor recomendación que podemos darte para verificar que tu cálculo de vatios fue el correcto para tu volumen específico.
                        </p>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            </div>
            {/* ------------------------------------------- */}

          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#fefce8] border border-yellow-100 rounded-4xl p-6 h-fit sticky top-24">
              <h3 className="flex items-center gap-2 font-bold text-[#854d0e] mb-2 text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                ¿Sabías qué?
              </h3>
              <p className="text-[#a16207] text-sm leading-relaxed">
                El volumen real de agua suele ser un <strong>10-15% menor</strong> al calculado debido al grosor del vidrio, la decoración, el sustrato y que no llenamos la pecera hasta el borde.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          CALCULADORA 2: NIVEL DE CO2 (DINÁMICA)
          ========================================= */}
      {/* =========================================
          CALCULADORA 2: NIVEL DE CO2 (DINÁMICA)
          ========================================= */}
      {activeTab === 'co2' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#15803d] mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              Calculadora de CO2
            </h2>
            <div className="h-px w-full bg-slate-100 my-4"></div>

            {/* --- INTRODUCCIÓN EDITORIAL CO2 --- */}
            <section className="mb-10 prose prose-emerald max-w-none">
              <p className="text-slate-600 leading-relaxed italic border-l-4 border-emerald-500 pl-4 py-1">
                "El carbono es el bloque de construcción fundamental de la vida vegetal. Un acuario plantado sin CO2 es como un coche sin combustible: por mucha luz que le des, el motor nunca arrancará con fuerza."
              </p>
              <div className="space-y-4 text-sm text-slate-500 mt-6 leading-relaxed">
                <p>
                  En Pezcode entendemos que el CO2 (Dióxido de Carbono) es el motor silencioso de los acuarios plantados de alta gama. Mientras que los peces liberan una pequeña cantidad de gas al respirar, esta es insuficiente para sostener el crecimiento vigoroso de plantas exigentes o tapizantes como la Cuba o la Montecarlo. Sin el nivel adecuado de carbono, tus plantas más bellas se estancarán, permitiendo que las algas oportunistas tomen el control de tu ecosistema.
                </p>
                <p>
                  Mantener el CO2 en el rango óptimo es un arte de equilibrio. Por un lado, necesitamos suficiente gas para que las plantas realicen la fotosíntesis y produzcan oxígeno. Por otro, un exceso de CO2 puede desplazar el oxígeno disuelto y asfixiar a tus peces en cuestión de horas. Es el parámetro más dinámico y crítico en el <em>aquascaping</em> moderno.
                </p>
                <p>
                  Esta herramienta gratuita utiliza la relación química precisa entre el pH (acidez) y el KH (dureza de carbonatos) para estimar la cantidad de CO2 disuelto en el agua. Es el método estándar utilizado por profesionales en todo el mundo para ajustar sus sistemas presurizados y garantizar un crecimiento explosivo de las plantas sin poner en riesgo la fauna acuática.
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">pH (Acidez)</label>
                <input type="number" step="0.1" value={ph} onChange={(e) => setPh(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-slate-200 outline-none transition-all" placeholder="Ej: 7.0" />
                <p className="text-[10px] text-slate-400 mt-2 px-1">Mide el pH después de al menos 2 horas de inyección.</p>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">KH (Dureza de Carbonatos)</label>
                <input type="number" value={kh} onChange={(e) => setKh(e.target.value)} className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-slate-200 outline-none transition-all" placeholder="Ej: 4" />
                <p className="text-[10px] text-slate-400 mt-2 px-1">El KH suele ser estable, mídelo una vez por semana.</p>
              </div>
            </div>

            <button onClick={calcularCO2} className="w-full bg-[#16a34a] hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition-all active:scale-[0.98] mb-8 uppercase tracking-widest text-xs">
              Calcular Concentración de CO2
            </button>

            {/* --- TARJETA DE RESULTADO DINÁMICA --- */}
            {resultadoCO2 !== null && (
              <div className={`${getCO2Config(resultadoCO2).bgCard} ${getCO2Config(resultadoCO2).textColor} rounded-4xl p-8 relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 transition-colors mb-12`}>
                <div className="absolute -bottom-6 -right-6 opacity-20 transform scale-150 rotate-12">
                  {getCO2Config(resultadoCO2).icon}
                </div>
                <div className="relative z-10">
                  <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Concentración Estimada</h3>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-7xl font-black tracking-tighter">{resultadoCO2.toFixed(1)}</span>
                    <span className="text-3xl font-bold opacity-90">ppm</span>
                  </div>
                  <div className={`inline-flex items-center gap-3 px-6 py-4 rounded-2xl backdrop-blur-md border ${getCO2Config(resultadoCO2).bgPill} ${getCO2Config(resultadoCO2).borderColor}`}>
                    <div className="p-1 bg-white/20 rounded-full">
                      {getCO2Config(resultadoCO2).icon}
                    </div>
                    <span className="font-bold text-xl md:text-2xl tracking-tight">{getCO2Config(resultadoCO2).status}</span>
                  </div>
                </div>
              </div>
            )}

            {/* --- SECCIÓN EDUCATIVA CO2 --- */}
            <div className="mt-12 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-green-100 p-3 rounded-full">
                  <GraduationCap className="text-green-600" size={28} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-900">Guía Maestra: Química del CO2</h2>
              </div>

              <div className="prose prose-green max-w-none text-slate-600 space-y-12">
                <section>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center mb-4">
                    <FlaskConical className="mr-2 text-blue-500" size={20} />
                    ¿Por qué este método funciona?
                  </h3>
                  <p className="leading-relaxed mb-4">
                    Existe una relación física inmutable entre el pH, el KH (alcalinidad) y el CO2 disuelto. Cuando el dióxido de carbono entra en el acuario, una parte se combina con el agua para formar ácido carbónico ($H_2CO_3$), lo que acidifica el agua (baja el pH). Sin embargo, los carbonatos ($KH$) actúan como un amortiguador químico o <em>buffer</em> que &quot;absorbe&quot; parte de esa acidez.
                  </p>
                  <p className="leading-relaxed">
                    Si conocemos cuántos carbonatos hay ($KH$) y cuánto ha bajado el pH, la fórmula matemática de Henderson-Hasselbalch nos permite deducir exactamente cuánto gas hay en el sistema. Es una estimación indirecta pero extremadamente precisa si no hay otros ácidos presentes en el agua.
                  </p>
                </section>

                <section className="bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
                  <h3 className="text-2xl font-black mb-10 text-center">Cómo interpretar tu resultado</h3>
                  <div className="grid grid-cols-1 gap-8">
                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center shrink-0 border border-yellow-500/30">
                        <span className="text-yellow-500 font-black">!</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-yellow-400 text-lg mb-2 text-balance">Rango Bajo (0-15 ppm)</h4>
                        <p className="text-sm opacity-80 leading-relaxed italic mb-3">Acción: Necesitas aumentar la inyección gradualmente.</p>
                        <p className="text-sm opacity-80 leading-relaxed">
                          Este nivel es común en acuarios sin gas o con sistemas de levadura inestables. Tus plantas crecerán lentamente y las especies más exigentes perderán sus hojas inferiores. Es el escenario ideal para que aparezcan <a href="/diagnostico" className="text-emerald-400 underline underline-offset-4 decoration-2">algas pincel o algas punto verde</a>.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center shrink-0 border border-emerald-500/30">
                        <CheckCircle2 className="text-emerald-500" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-400 text-lg mb-2 text-balance">Rango Óptimo (15-30 ppm)</h4>
                        <p className="text-sm opacity-80 leading-relaxed italic mb-3">Acción: Mantén la estabilidad. ¡Felicidades!</p>
                        <p className="text-sm opacity-80 leading-relaxed">
                          El rango profesional. Aquí es donde verás el fenómeno del <a href="/aprende/guia-acuario-plantado" className="text-emerald-400 underline underline-offset-4 decoration-2">pearling</a> (burbujeo de oxígeno puro). La fotosíntesis es tan intensa que las plantas saturan el agua de aire saludable. La clave aquí es la consistencia: que el nivel sea idéntico cada día.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6 items-start">
                      <div className="w-12 h-12 bg-rose-500/20 rounded-full flex items-center justify-center shrink-0 border border-rose-500/30">
                        <AlertTriangle className="text-rose-500" size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-rose-400 text-lg mb-2 text-balance">Rango Alto / Peligroso (&gt;35 ppm)</h4>
                        <p className="text-sm opacity-80 leading-relaxed italic mb-3">Acción: Reduce la burbujas por segundo y aumenta el aireado.</p>
                        <p className="text-sm opacity-80 leading-relaxed">
                          Niveles tóxicos. Tus peces empezarán a boquear en la superficie (asfixia). El CO2 excedente impide que los peces liberen su propio gas interno. Si ves esto, desconecta el solenoide y aumenta el movimiento superficial (<em>O2 exchange</em>) inmediatamente.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-slate-800 mb-6">Escenarios Reales de Ecosistema</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
                      <p className="text-[10px] font-black uppercase tracking-tighter text-emerald-600 mb-2">Caso A: Plantado Low-Tech</p>
                      <p className="text-sm text-slate-700 font-bold mb-2">pH 7.5 | KH 10 | CO2 ~9 ppm</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Acuario típico sin gas. Las plantas de bajo requerimiento (Anubias, Helechos) sobreviven bien, pero la velocidad de crecimiento es baja. Se recomienda usar abono líquido con carbono orgánico para ayudar ligeramente.
                      </p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                      <p className="text-[10px] font-black uppercase tracking-tighter text-blue-600 mb-2">Caso B: Aquascape Pro (High-Tech)</p>
                      <p className="text-sm text-slate-700 font-bold mb-2">pH 6.6 | KH 4 | CO2 ~30 ppm</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Sistema presurizado configurado profesionalmente. Las burbujas por segundo están ajustadas para que el pH caiga 1 unidad antes de que se encienda la luz. Perfecto para tapizar y rojos intensos.
                      </p>
                    </div>
                  </div>
                </section>

                {/* --- SECCIÓN: HUMAN AUTHORITY --- */}
                <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-[2.5rem] p-10 text-white shadow-xl">
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 rotate-3 shadow-lg backdrop-blur-md border border-white/30">
                      <ShieldAlert size={40} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black mb-4">Consejo práctico Pezcode</h3>
                      <p className="leading-relaxed opacity-95 text-sm md:text-base italic">
                        &quot;En nuestras pruebas, hemos aprendido que los números son solo la mitad de la historia. Nunca confíes al 100% en una tabla química: observa a tus peces. Si un pez suele estar en el fondo y de pronto sube a respirar arriba, tu CO2 está alto sin importar lo que diga el test químico. La observación humana siempre será superior a cualquier sensor.&quot;
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 p-8 rounded-4xl border border-amber-100">
                  <h4 className="font-bold text-amber-900 mb-4 flex items-center gap-2 text-xl">
                    <Activity size={24} className="text-amber-600" />
                    ¡Cuidado con los Falsos Positivos!
                  </h4>
                  <p className="text-sm text-amber-800 leading-relaxed mb-4">
                    Esta calculadora asume que el pH solo baja por el CO2. Sin embargo, existen otros &quot;ácidos fantasmas&quot; que pueden engañarte:
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex gap-3 text-xs text-amber-900/70">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1 shrink-0"></div>
                      <span><strong>Sustratos Activos:</strong> Algunos suelos tipo <em>Amazonia</em> bajan el pH de forma natural. Tu cálculo dirá que tienes CO2 alto cuando en realidad tus plantas están muriendo de hambre de carbono.</span>
                    </li>
                    <li className="flex gap-3 text-xs text-amber-900/70">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1 shrink-0"></div>
                      <span><strong>Taninos y Turba:</strong> Si el agua tiene un color ámbar (té) por troncos o turba, el pH será más bajo de lo esperado.</span>
                    </li>
                  </ul>
                  <p className="text-sm text-amber-900 font-bold bg-white/50 p-4 rounded-xl border border-amber-200">
                    Recomendación Pro: Usa siempre un **Drop Checker** (test permanente de color) para verificar visualmente que tu gas está en el rango seguro (color verde lima). Si el Drop Checker dice azul y la calculadora dice 30ppm, confía en el Drop Checker.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#f0fdf4] border border-green-100 rounded-4xl p-8 h-fit sticky top-24">
              <h3 className="flex items-center gap-2 font-bold text-[#14532d] mb-6 text-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" /></svg>
                Referencia Rápida
              </h3>
              <div className="space-y-6">
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-100">
                  <p className="text-emerald-900 font-bold text-xs mb-1">Fotoperiodo</p>
                  <p className="text-slate-500 text-[10px] leading-relaxed">El CO2 debe encenderse 1 hora antes que las luces y apagarse 1 hora antes de que oscurezca.</p>
                </div>
                <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-100">
                  <p className="text-emerald-900 font-bold text-xs mb-1">Mantenimiento</p>
                  <p className="text-slate-500 text-[10px] leading-relaxed">Limpia tu difusor una vez al mes con lejía diluida para que las burbujas sean lo más finas posible.</p>
                </div>
              </div>
              <div className="h-px w-full bg-slate-100 my-6"></div>
              <p className="text-xs text-green-700 leading-relaxed italic">
                &quot;El exceso de burbujas en superficie (oxigenación) ayuda a eliminar el exceso de CO2 acumulado por error.&quot;
              </p>
              <div className="mt-8">
                <a href="/calculadoras?tab=poblacion" className="inline-flex items-center text-xs font-bold text-emerald-700 hover:text-emerald-900 gap-1">
                  Revisa tu carga biológica <span className="text-lg">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          CALCULADORA 3: CARGA BIOLÓGICA (POP)
          ========================================= */}
      {activeTab === 'poblacion' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-4xl shadow-xl p-8 border border-slate-100">
            <h2 className="flex items-center gap-2 text-xl font-bold text-blue-950 mb-2">
              <Users className="text-blue-900" size={24} />
              Calculadora de Carga Biológica
            </h2>
            <div className="h-px w-full bg-slate-100 my-4"></div>

            {/* --- INTRODUCCIÓN EDITORIAL CARGA BIOLÓGICA --- */}
            <section className="mb-10 prose prose-slate max-w-none">
              <p className="text-slate-600 leading-relaxed italic border-l-4 border-blue-500 pl-4 py-1">
                "Un acuario no es solo un objeto decorativo, es un ecosistema cerrado donde el equilibrio entre peces y bacterias define la vida o la muerte. La sobrepoblación es la primera causa de fracaso en la acuariofilia."
              </p>
              <div className="space-y-4 text-sm text-slate-500 mt-6 leading-relaxed">
                <p>
                  En el mundo de la acuariofilia, la "Carga Biológica" es el concepto más crítico y, a menudo, el más ignorado. No se trata simplemente de cuántos peces caben físicamente en un tanque, sino de cuánta contaminación orgánica —en forma de amoníaco y nitritos— puede procesar tu sistema de filtración antes de volverse tóxico. Cada pez es una fuente constante de desechos, y entender este límite es la diferencia entre un acuario vibrante y uno plagado de enfermedades.
                </p>
                <p>
                  La sobrepoblación no solo afecta la química del agua; es la raíz del estrés crónico en los peces. En un ambiente saturado, los niveles de oxígeno disminuyen, los desechos metabólicos se acumulan y el espacio vital se reduce, lo que debilita el sistema inmunológico de tus mascotas. Esto abre la puerta a infecciones oportunistas como el punto blanco (Ich) o la podredumbre de aletas.
                </p>
                <p>
                  En Pezcode promovemos la tenencia responsable. Creemos que la belleza de un acuario reside en el bienestar de sus habitantes. Un tanque con pocos peces sanos y activos siempre será más espectacular que uno lleno de peces estresados y pálidos. Esta herramienta te ayudará a encontrar ese equilibrio ideal, priorizando siempre la calidad de vida animal sobre la cantidad.
                </p>
              </div>
            </section>

            <div className="space-y-8">
              {/* Volumen del Tanque */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Droplets size={14} className="text-blue-500" /> Volumen de Agua Neto (Litros Reales)
                </label>
                <input
                  type="number"
                  value={volumenCarga}
                  onChange={(e) => setVolumenCarga(e.target.value)}
                  className="w-full bg-blue-50/50 border-none rounded-xl py-3 px-4 text-slate-700 font-bold focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  placeholder={resultadoVolumen ? `${resultadoVolumen.toFixed(1)} (Usar este valor)` : "Ej: 80"}
                />
              </div>

              {/* Selección de Peces */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="group">
                  <label className="block text-xs font-bold text-emerald-600 uppercase tracking-widest mb-3">Peces Pequeños (1-3cm)</label>
                  <input type="number" value={pecesPequenos} onChange={(e) => setPecesPequenos(e.target.value)} className="w-full bg-emerald-50/50 border-none rounded-xl py-3 px-4 text-emerald-900 font-bold focus:ring-2 focus:ring-emerald-100 outline-none" />
                  <p className="text-[10px] text-slate-400 mt-2 px-1">Ej: Neones, Borrachitos, Microrasboras.</p>
                </div>
                <div className="group">
                  <label className="block text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Peces Medianos (4-8cm)</label>
                  <input type="number" value={pecesMedianos} onChange={(e) => setPecesMedianos(e.target.value)} className="w-full bg-blue-50/50 border-none rounded-xl py-3 px-4 text-blue-900 font-bold focus:ring-2 focus:ring-blue-100 outline-none" />
                  <p className="text-[10px] text-slate-400 mt-2 px-1">Ej: Guppys, Platys, Corydoras, Monjitas.</p>
                </div>
                <div className="group">
                  <label className="block text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3">Peces Grandes (10cm+)</label>
                  <input type="number" value={pecesGrandes} onChange={(e) => setPecesGrandes(e.target.value)} className="w-full bg-indigo-50/50 border-none rounded-xl py-3 px-4 text-indigo-900 font-bold focus:ring-2 focus:ring-indigo-100 outline-none" />
                  <p className="text-[10px] text-slate-400 mt-2 px-1">Ej: Escalares, Discos, Goldfish, Cíclidos.</p>
                </div>
              </div>

              <button onClick={calcularCarga} className="w-full bg-blue-950 hover:bg-slate-900 text-white font-black py-4 rounded-xl shadow-lg transition-all active:scale-[0.98] uppercase tracking-widest text-xs">
                Analizar Capacidad del Sistema
              </button>
            </div>

            {/* --- MEDIDOR DE ESTRÉS DINÁMICO --- */}
            {resultadoCarga !== null && (
              <div className="mt-12 bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 shadow-inner">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Estado de la Biocarga</h3>
                    <p className={`text-5xl font-black tracking-tighter ${resultadoCarga > 100 ? 'text-rose-600' : resultadoCarga > 80 ? 'text-amber-500' : 'text-emerald-600'}`}>
                      {resultadoCarga.toFixed(0)}% <span className="text-sm font-bold opacity-60">Ocupado</span>
                    </p>
                  </div>
                  <div className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-sm ${resultadoCarga > 100 ? 'bg-rose-100 text-rose-600' : resultadoCarga > 80 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {resultadoCarga > 100 ? '¡CRÍTICO!' : resultadoCarga > 80 ? 'PRECAUCIÓN' : 'SEGURO'}
                  </div>
                </div>

                <div className="h-4 w-full bg-white rounded-full overflow-hidden border border-slate-200 mb-10 shadow-inner relative">
                  <div
                    className={`h-full transition-all duration-1000 ease-out ${resultadoCarga > 100 ? 'bg-rose-500' : resultadoCarga > 80 ? 'bg-amber-400' : 'bg-emerald-500'}`}
                    style={{ width: `${Math.min(resultadoCarga, 100)}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-800 text-sm mb-3">Impacto Químico</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {resultadoCarga > 100
                        ? "Tu ecosistema está saturado. Necesitas cambios de agua del 50% semanal y filtración que mueva 10 veces el volumen total por hora. Considera reducir la población."
                        : resultadoCarga > 80
                          ? "Estás en el límite de seguridad. Evita sobre-alimentar y controla nitritos semanalmente. No añadidas más especies a este tanque."
                          : "Tu acuario tiene una carga ideal. El sistema es estable, el oxígeno es abundante y permite disfrutar de comportamientos naturales."}
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-800 text-sm mb-3">Nivel de Estrés del Sistema</h4>
                    <div className="flex gap-2 mt-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <div key={star} className={`h-2 grow rounded-full transition-all duration-500 ${star <= (resultadoCarga / 20) ? (resultadoCarga > 100 ? 'bg-rose-500' : (resultadoCarga > 80 ? 'bg-amber-400' : 'bg-emerald-500')) : 'bg-slate-100'}`}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- SECCIÓN EDUCATIVA CARGA BIOLÓGICA --- */}
            <div className="mt-16 pt-12 border-t border-slate-100">
              <div className="flex items-center gap-3 mb-10">
                <div className="bg-blue-100 p-3 rounded-full">
                  <GraduationCap className="text-blue-600" size={28} />
                </div>
                <h2 className="text-3xl font-black text-slate-900">Maestría en Biocarga</h2>
              </div>

              <div className="prose prose-slate max-w-none text-slate-600 space-y-12">
                <section>
                  <h3 className="text-xl font-bold text-slate-800 flex items-center mb-4">
                    <Activity className="mr-2 text-blue-500" size={20} />
                    ¿Qué es la carga biológica y cómo afecta tu acuario?
                  </h3>
                  <p className="leading-relaxed">
                    La carga biológica no es una medida de espacio físico, sino de demanda metabólica. Imagina tu acuario como una ciudad: los peces son los habitantes y el filtro es el sistema de alcantarillado. Si la ciudad crece demasiado rápido y el alcantarillado no puede procesar los residuos, estos se acumulan en las calles, provocando enfermedades.
                  </p>
                  <p className="leading-relaxed">
                    En una escala microscópica, tus peces liberan amoníaco a través de sus branquias y excrementos. Las bacterias nitrificantes en tu filtro transforman ese amoníaco tóxico en nitrito (también tóxico) y finalmente en nitrato (menos tóxico). La carga biológica es el balance entre los residuos que entran y la capacidad de las bacterias para "digerirlos". Si hay demasiados residuos, el sistema colapsa en lo que se conoce como un "pico de amoníaco".
                  </p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 font-black capitalize italic">Cómo funciona esta calculadora de carga biológica</h3>
                  <p className="leading-relaxed mb-6">
                    Esta herramienta utiliza un algoritmo basado en la masa biológica estimada. A diferencia de la antigua y peligrosa regla de "1 cm de pez por litro", nosotros agrupamos a los peces por volumen corporal y potencial de desecho metabólico.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                    <div className="bg-slate-100 p-6 rounded-3xl">
                      <p className="font-bold text-slate-900 mb-2">Adultos vs Juveniles</p>
                      <p className="leading-relaxed">
                        **Regla crítica:** Siempre debes calcular según el tamaño adulto de la especie. Un Oscar de 5 cm consume y ensucia 20 veces menos que un Oscar adulto de 30 cm. Si calculas con juveniles, tu acuario será una bomba de tiempo química en pocos meses.
                      </p>
                    </div>
                    <div className="bg-slate-100 p-6 rounded-3xl">
                      <p className="font-bold text-slate-900 mb-2">Limitación del Cálculo</p>
                      <p className="leading-relaxed">
                        No todos los peces ensucian igual. Un pez disco de 15 cm es mucho más exigente con la calidad del agua que un cíclido africano del mismo tamaño. Esta calculadora es una guía estadística robusta, pero especies de alto metabolismo (como Goldfish o Grandes Cíclidos) requieren un margen de seguridad extra.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="bg-blue-950 text-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
                  <h3 className="text-2xl font-black mb-8 text-center">Cómo interpretar el resultado</h3>
                  <div className="space-y-6 text-sm">
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-emerald-500 shrink-0 rounded-full flex items-center justify-center font-bold">1</div>
                      <div>
                        <p className="font-bold text-emerald-400 mb-1">Carga Baja (0 - 50%)</p>
                        <p className="opacity-80">Ideal para principiantes y acuarios plantados. Ofrece una estabilidad química enorme y permite errores menores en el mantenimiento sin consecuencias fatales.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-blue-500 shrink-0 rounded-full flex items-center justify-center font-bold">2</div>
                      <div>
                        <p className="font-bold text-blue-400 mb-1">Carga Media (50 - 80%)</p>
                        <p className="opacity-80">El rango estándar del hobbista avanzado. El acuario luce lleno y vivo, pero requiere un régimen estricto de cambios de agua semanales y un filtro bien mantenido.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-amber-500 shrink-0 rounded-full flex items-center justify-center font-bold">3</div>
                      <div>
                        <p className="font-bold text-amber-400 mb-1">Carga Alta / Límite (80 - 100%)</p>
                        <p className="opacity-80">Zona de riesgo. Cualquier fallo eléctrico que detenga el filtro por unas horas puede causar mortandad masiva por falta de oxígeno y acumulación de tóxicos. No recomendado para acuarios de menos de 100 litros.</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-slate-800 mb-6">Ejemplos Prácticos Reales</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="border border-slate-200 p-6 rounded-3xl shadow-sm">
                      <p className="text-xs font-black text-blue-500 uppercase mb-2">Escenario 1: Comunitario de 60 Litros</p>
                      <p className="text-sm leading-relaxed text-slate-600 italic mb-4">"Tengo 10 Neones y 4 Corydoras."</p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        Este acuario estaría aproximadamente al 60% de capacidad. Es un entorno seguro, fácil de mantener y permite que los peces muestren sus comportamientos sociales naturales.
                      </p>
                    </div>
                    <div className="border border-slate-200 p-6 rounded-3xl shadow-sm bg-slate-50">
                      <p className="text-xs font-black text-indigo-500 uppercase mb-2">Escenario 2: Acuario de 100 Litros con Goldfish</p>
                      <p className="text-sm leading-relaxed text-slate-600 italic mb-4">"Tengo 3 Goldfish de 10cm."</p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        Estarías superando el 100% de la carga biológica recomendada debido al alto metabolismo y tamaño de los Goldfish. Aquí la sugerencia sería un tanque de al menos 150 litros o un filtro externo sobredimensionado.
                      </p>
                    </div>
                  </div>
                </section>

                {/* --- SECCIÓN: HUMAN AUTHORITY --- */}
                <div className="mt-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                  <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                    <div className="w-20 h-20 bg-blue-500 rounded-2xl flex items-center justify-center shrink-0 rotate-3 shadow-lg border border-blue-400/30">
                      <ShieldAlert size={40} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black mb-4">Recomendación Pezcode</h3>
                      <p className="leading-relaxed opacity-90 text-sm italic">
                        "En Pezcode siempre seguimos la filosofía de 'Menos es Más'. Hemos visto cientos de acuarios colapsar por querer meter 'un pez más' a última hora. Nuestra recomendación es operar siempre al 70-75% de la capacidad. Ese margen del 25% es tu seguro de vida cuando te vas de vacaciones o cuando accidentalmente echas demasiada comida."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 p-8 rounded-4xl border border-rose-100">
                  <h4 className="font-bold text-rose-950 mb-4 flex items-center gap-2 text-xl">
                    <Activity size={24} className="text-rose-600" />
                    Advertencias y Buenas Prácticas
                  </h4>
                  <div className="space-y-4 text-sm text-rose-900/80 leading-relaxed">
                    <p>• <strong>No es una regla absoluta:</strong> Esta calculadora es una herramienta de estimación. El comportamiento agresivo de algunas especies o la falta de filtración adecuada pueden invalidar un resultado "seguro".</p>
                    <p>• <strong>Ciclado y Cuarentena:</strong> Nunca añadas muchos peces a la vez, aunque el cálculo diga que hay espacio. Las bacterias necesitan semanas para multiplicarse y procesar la nueva carga biológica.</p>
                    <p>• <strong>Pruebas Periódicas:</strong> Tu mejor confirmación siempre será un test de Nitratos ($NO_3$). Si tus nitratos suben demasiado rápido entre cambios de agua, tu carga biológica es muy alta para tu sistema actual.</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-10">
                  <a href="/aprende/ciclo-del-nitrogeno" className="px-6 py-3 bg-blue-100 text-blue-700 rounded-2xl font-bold text-xs hover:bg-blue-200 transition-colors">Guía de Ciclado</a>
                  <a href="/calculadoras?tab=volumen" className="px-6 py-3 bg-emerald-100 text-emerald-700 rounded-2xl font-bold text-xs hover:bg-emerald-200 transition-colors">Calculadora de Litros</a>
                  <a href="/diagnostico" className="px-6 py-3 bg-slate-100 text-slate-700 rounded-2xl font-bold text-xs hover:bg-slate-200 transition-colors">Diagnóstico Pro</a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#eff6ff] border border-blue-100 rounded-4xl p-8 h-fit sticky top-24">
              <h3 className="flex items-center gap-2 font-bold text-blue-900 mb-6 text-lg">
                <AlertTriangle className="text-blue-800" size={20} />
                Reglas de Oro Explicadas
              </h3>
              <div className="space-y-6 text-sm">
                <div className="p-5 bg-white rounded-3xl shadow-sm border border-blue-200/50">
                  <p className="text-blue-900 font-black mb-2 text-xs uppercase tracking-wider">1. El Tamaño Adulto Importa</p>
                  <p className="text-blue-700/80 text-xs leading-relaxed">Muchos principiantes compran peces pequeños sin saber que crecerán 5 veces su tamaño. Una piraña de 3cm necesita 200 litros cuando sea adulta. Planifica para el futuro, no para el presente.</p>
                </div>
                <div className="p-5 bg-white rounded-3xl shadow-sm border border-blue-200/50">
                  <p className="text-blue-900 font-black mb-2 text-xs uppercase tracking-wider">2. Oxigenación Crucial</p>
                  <p className="text-blue-700/80 text-xs leading-relaxed">A más peces, más demanda de oxígeno. Si tienes una carga alta, asegúrate de que la salida del filtro rompa la superficie del agua para maximizar el intercambio gaseoso.</p>
                </div>
                <div className="p-5 bg-white rounded-3xl shadow-sm border border-blue-200/50">
                  <p className="text-blue-900 font-black mb-2 text-xs uppercase tracking-wider">3. Filtrado Sobredimensionado</p>
                  <p className="text-blue-700/80 text-xs leading-relaxed">Si quieres estar cerca del 100% de la carga, tu filtro debe mover al menos 8 a 10 veces el volumen total del acuario por hora ($L/H$).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
