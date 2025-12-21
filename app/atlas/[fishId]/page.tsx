import { fishDatabase } from '../fishData';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fish, MapPin, ChevronLeft, Thermometer, Info, Layers, Activity, Users, Hammer, GraduationCap } from 'lucide-react';

// 1. Generación de rutas estáticas (Se mantiene igual)
export async function generateStaticParams() {
  return fishDatabase.map((fish) => ({
    fishId: fish.id,
  }));
}

// 2. CORRECCIÓN EN METADATA: params ahora es Promise
export async function generateMetadata({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params; // <--- AWAIT AQUÍ
  
  const fish = fishDatabase.find((f) => f.id === fishId);
  if (!fish) return { title: 'Pez no encontrado' };
  
  return {
    title: `${fish.title} - Ficha Técnica | Pezcode`,
    description: `Guía de cuidados para el ${fish.title} (${fish.scientific}).`,
  };
}

// 3. CORRECCIÓN EN EL COMPONENTE: params ahora es Promise y la función es async
export default async function FishDetailPage({ params }: { params: Promise<{ fishId: string }> }) {
  const { fishId } = await params; // <--- AWAIT AQUÍ
  
  const fish = fishDatabase.find((f) => f.id === fishId);

  if (!fish) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <Link 
        href="/atlas"
        className="inline-flex items-center text-slate-500 hover:text-blue-600 mb-6 font-medium transition-colors group"
      >
        <div className="bg-slate-100 group-hover:bg-blue-100 p-2 rounded-lg mr-2 transition-colors">
          <ChevronLeft size={20} />
        </div>
        Volver al Atlas
      </Link>

      <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-12 text-white relative overflow-hidden">
           <div className="absolute -top-5 -right-5 opacity-10 p-4 rotate-12 pointer-events-none">
             <Fish size={250} />
           </div>
           
           <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{fish.title}</h1>
              <p className="text-xl md:text-2xl font-serif italic text-blue-200 mb-6">{fish.scientific}</p>
              
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white/10">
                 <MapPin size={16} className="mr-2" /> {fish.origin}
              </div>
           </div>
        </div>

        <div className="p-8 md:p-12 space-y-10">
           
           {/* DESCRIPCIÓN */}
           <section>
             <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
               <Info className="mr-2 text-blue-600" /> Descripción
             </h3>
             <p className="text-slate-600 leading-relaxed text-lg border-l-4 border-blue-100 pl-4">
                {fish.popularity}
             </p>
           </section>

           {/* GRID DE INFORMACIÓN */}
           <div className="grid md:grid-cols-2 gap-8">
              
              {/* Parámetros */}
              <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 h-fit">
                 <h3 className="text-lg font-bold text-blue-900 mb-6 flex items-center">
                   <Thermometer className="mr-2" /> Parámetros del Agua
                 </h3>
                 <ul className="space-y-4">
                   <li className="flex justify-between items-center border-b border-blue-100 pb-3 last:border-0">
                      <span className="text-blue-700 font-medium">Temperatura</span>
                      <span className="font-mono font-bold text-slate-700">{fish.params.temp}</span>
                   </li>
                   <li className="flex justify-between items-center border-b border-blue-100 pb-3 last:border-0">
                      <span className="text-blue-700 font-medium">pH (Acidez)</span>
                      <span className="font-mono font-bold text-slate-700">{fish.params.ph}</span>
                   </li>
                   <li className="flex justify-between items-center border-b border-blue-100 pb-3 last:border-0">
                      <span className="text-blue-700 font-medium">Dureza (gH)</span>
                      <span className="font-mono font-bold text-slate-700">{fish.params.gh || '8 - 12 dGH'}</span>
                   </li>
                 </ul>
              </div>

              {/* Detalles Técnicos */}
              <div className="space-y-8">
                 <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center">
                      <Layers className="mr-2 text-indigo-600" size={20} /> Acuario Ideal
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{fish.aquarium}</p>
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center">
                      <Activity className="mr-2 text-green-600" size={20} /> Comportamiento
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{fish.behavior}</p>
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center">
                      <Users className="mr-2 text-pink-600" size={20} /> Compatibilidad
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{fish.compatibility}</p>
                 </div>
              </div>
           </div>

           {/* NOTA DEL INGENIERO */}
           <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl shadow-lg border border-slate-700 relative overflow-hidden mt-8">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                 <GraduationCap size={120} />
              </div>
              <div className="relative z-10">
                 <h3 className="text-lg font-bold text-white mb-3 flex items-center">
                    <Hammer className="mr-2 text-yellow-400" size={20} /> Nota del Ingeniero
                 </h3>
                 <p className="text-slate-300 font-medium italic leading-relaxed">
                    &quot;{fish.engineerTip}&quot;
                 </p>
              </div>
           </div>

           {/* Disclaimer */}
           <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                 <strong>Advertencia:</strong> La información proporcionada es para fines educativos.
                 No ofrecemos diagnósticos médicos para animales. Consulte con un veterinario especializado
                 para problemas de salud. La información está basada en fuentes científicas confiables y
                 experiencia de acuaristas profesionales.
              </p>
           </div>

        </div>
      </div>
    </div>
  );
}