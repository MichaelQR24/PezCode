export default function CrianzaSection() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* --- HEADER VERDE: FILOSOFÍA --- */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-5 items-start shadow-sm">
        <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600 shrink-0">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
             <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
        </div>
        <div>
          <h3 className="text-xl font-black text-emerald-800 mb-2">Filosofía Low-Cost</h3>
          <p className="text-emerald-700 leading-relaxed font-medium">
            No necesitas parideras de plástico (estresan a la madre) ni acuarios de alta tecnología. La naturaleza es sabia: solo necesitas escondites.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* --- CARD 1: GUPPYS (AMARILLO) --- */}
        <div className="bg-white border border-yellow-100 rounded-4xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
              {/* Icono Bebé/Cara Feliz */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-800">Guppys, Mollys y Platys</h3>
          </div>
          
          <p className="text-slate-600 mb-6 text-sm leading-relaxed">
            Son ovovivíparos (nacen vivos). El problema es que los padres se los comen. Soluciones baratas:
          </p>

          <div className="space-y-4">
            {/* Truco 1 */}
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded">Truco 1</span>
              <p className="text-sm text-slate-600"><strong className="text-slate-800">Mopa de Desove (Lana):</strong> Haz un manojo con lana acrílica verde (sintética, no natural para que no se pudra). Flota como una planta y los alevines se esconden entre los hilos.</p>
            </div>
            {/* Truco 2 */}
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded">Truco 2</span>
              <p className="text-sm text-slate-600"><strong className="text-slate-800">Plantas Flotantes:</strong> La lenteja de agua o la cola de zorro crecen como plaga y son el mejor refugio gratis.</p>
            </div>
            {/* Truco 3 */}
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded">Truco 3</span>
              <p className="text-sm text-slate-600"><strong className="text-slate-800">Yema de Huevo:</strong> Para alimentarlos, cuece un huevo, coge una migaja microscópica de yema, disuélvela en agua y dásela con jeringa. ¡Proteína pura!</p>
            </div>
          </div>
        </div>

        {/* --- CARD 2: PECES CEBRA (AZUL) --- */}
        <div className="bg-white border border-blue-100 rounded-4xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              {/* Icono Huevos/Peces */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <circle cx="12" cy="12" r="10" />
                 <circle cx="12" cy="12" r="4" />
                 <path d="M21.17 8.01L12 12 2.83 8.01M12 22v-6" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-800">Peces Cebra (Danios)</h3>
          </div>

          <p className="text-slate-600 mb-6 text-sm leading-relaxed">
            Son ovíparos (ponen huevos). Esparcen los huevos mientras nadan y luego se los comen del suelo.
          </p>

          <div className="space-y-4">
            {/* El Secreto */}
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">El Secreto</span>
              <p className="text-sm text-slate-600"><strong className="text-slate-800">Suelo de Canicas:</strong> Llena el fondo de un recipiente pequeño con canicas de vidrio. Los huevos caerán en los huecos entre las canicas donde los padres no pueden alcanzarlos.</p>
            </div>
            {/* Pasos */}
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Pasos</span>
              <p className="text-sm text-slate-600">Pon a la pareja al atardecer sobre las canicas. Al amanecer, con la primera luz, desovarán. Retira a los padres inmediatamente.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
