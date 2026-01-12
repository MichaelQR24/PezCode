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
        <div className="bg-white border border-blue-100 rounded-4xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow text-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <path d="M21.17 8.01L12 12 2.83 8.01M12 22v-6" />
              </svg>
            </div>
            <h3 className="text-xl font-black">Peces Cebra (Danios)</h3>
          </div>
          <p className="text-slate-600 mb-6 text-sm leading-relaxed">Ponen huevos y luego se los comen. El truco es que el huevo caiga donde no lleguen:</p>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Suelo de Canicas</span>
              <p className="text-sm text-slate-600">Llena el fondo de un acuario pequeño con canicas. Los huevos caen entre los huecos y quedan a salvo de los padres.</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Luz de Amanecer</span>
              <p className="text-sm text-slate-600">Pon a la pareja al atardecer; desovarán con la primera luz del sol. Retira a los padres antes del mediodía.</p>
            </div>
          </div>
        </div>

        {/* --- CARD 3: CÍCLIDOS (ROJO) --- */}
        <div className="bg-white border border-red-100 rounded-4xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow text-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <h3 className="text-xl font-black">Cíclidos de Cueva</h3>
          </div>
          <p className="text-slate-600 mb-6 text-sm leading-relaxed">Convictos, Kribensis o Apistogrammas buscan refugios cerrados para cuidar sus puestas:</p>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Macetas de Barro</span>
              <p className="text-sm text-slate-600">Usa macetas de barro pequeñas rotas por la mitad. Son inertes, baratas y les encantan como nido.</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">Coco-Cueva</span>
              <p className="text-sm text-slate-600">Limpia un coco natural, ábrelo y hazle una muesca. Es el refugio más estético y funcional que existe.</p>
            </div>
          </div>
        </div>

        {/* --- CARD 4: ARTEMIA (NARANJA) --- */}
        <div className="bg-white border border-orange-100 rounded-4xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow text-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path d="M12 2v20M5 5l14 14M5 19L19 5" />
              </svg>
            </div>
            <h3 className="text-xl font-black">Alimento Vivo DIY</h3>
          </div>
          <p className="text-slate-600 mb-6 text-sm leading-relaxed">Los alevines crecen 3 veces más rápido con comida viva que con escamas en polvo:</p>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">Eclosionador Casero</span>
              <p className="text-sm text-slate-600">Corta una botella de refresco, ínviertela, llena con agua y sal (25g/litro) y pon un aireador al fondo. En 24h tendrás artemia.</p>
            </div>
            <div className="flex gap-3 items-start">
              <span className="shrink-0 bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">Luz de Atracción</span>
              <p className="text-sm text-slate-600">Usa una linterna para concentrar a las artemias en un punto y succionarlas con una jeringa. ¡Directo a los bebés!</p>
            </div>
          </div>
        </div>

      </div>

      {/* --- KIT DE EMERGENCIA DEL CRIADOR --- */}
      <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 md:p-12 border border-slate-800 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-black mb-6">Kit de Emergencia del Criador</h3>
          <p className="text-slate-400 mb-8 max-w-2xl">Ten estos objetos reciclados siempre a mano. Te salvarán la puesta cuando menos lo esperes:</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { t: 'Jeringas Limpias', d: 'Para alimentar y succionar restos.' },
              { t: 'Tapers de 1L', d: 'Acuarios hospital momentáneos.' },
              { t: 'Manguera Fina', d: 'Para cambios de agua milimétricos.' },
              { t: 'Pinzas de Ropa', d: 'Para sujetar mopas o vegetales.' }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                <p className="font-bold text-emerald-400 text-sm mb-1">{item.t}</p>
                <p className="text-[10px] text-slate-500 leading-tight">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

