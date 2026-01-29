// app/aprende/articlesData.ts

export type ArticleId =
  'ciclado' | 'guppys' | 'ich' | 'plantado' | 'filtracion' | 'nutricion' | 'quimica' | 'enfermedades' |
  'nano-acuarios' | 'control-algas' | 'aclimatacion-goteo' | 'gambas-neocaridinas' | 'reproduccion-ciclidos' | 'iluminacion-led' | 'acuario-latino';

export interface Article {
  id: ArticleId;
  title: string;
  tag: string;
  tagColor: string;
  readTime: string;
  excerpt: string;
  content: string; // We'll store HTML/Markdown as string for now
}

export const articlesDatabase: Article[] = [
  // ... (existing articles)
  {
    id: 'ciclado',
    title: 'El Ciclado del Acuario: Guía Definitiva',
    tag: 'Principiante',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '10 min',
    excerpt: 'Antes de meter peces, debes preparar el ecosistema. Aprende sobre el ciclo del nitrógeno y evita el "Síndrome del Acuario Nuevo".',
    content: `
      <p>El error número uno de los principiantes es comprar el acuario, llenarlo de agua y meter los peces el mismo día. Esto casi siempre resulta en peces enfermos o muertos. ¿La solución? El ciclado profesional.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué es el Ciclado Realmente?</h3>
      <p>El ciclado no es simplemente "esperar a que el agua se limpie". Es un proceso biotecnológico natural donde cultivamos billones de bacterias nitrificantes en los poros de nuestro material filtrante. Sin estas bacterias, el amoníaco (producido por la respiración y heces de los peces) quemaría sus branquias en cuestión de horas.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Bioquímica del Ciclo del Nitrógeno</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <p class="font-bold text-blue-900">El proceso se divide en tres fases críticas:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-slate-900">Fase 1: Amoníaco (NH3/NH4+):</strong> Las bacterias heterótrofas descomponen restos orgánicos. El amoníaco es letal a niveles de tan solo 0.25 ppm.</li>
          <li><strong class="text-slate-900">Fase 2: Nitritos (NO2-):</strong> Las bacterias del género <i>Nitrosomonas</i> transforman el amoníaco en nitritos. Los nitritos bloquean la capacidad de la sangre del pez para transportar oxígeno (metahemoglobinemia).</li>
          <li><strong class="text-slate-900">Fase 3: Nitratos (NO3-):</strong> Las bacterias <i>Nitrobacter</i> y <i>Nitrospira</i> convierten el nitrito en nitrato. Este último es mucho menos tóxico y es el alimento principal de las plantas.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Pasos para un Ciclado sin Peces (Fishless Cycle)</h3>
      <p>Este es el método más ético y seguro. Consiste en alimentar a las bacterias antes de traer a los peces:</p>
      <ol class="list-decimal pl-5 space-y-3 marker:font-bold marker:text-blue-600 mt-4">
        <li><strong>Preparación:</strong> Instala el acuario con agua declorada. El cloro mata las bacterias instantáneamente.</li>
        <li><strong>Fuentes de Amoníaco:</strong> Añade un poco de comida para peces cada 48 horas o usa amoníaco puro (sin aditivos) hasta llegar a 2 ppm.</li>
        <li><strong>Temperatura:</strong> Sube el calentador a 27-28°C. El calor acelera el metabolismo de las bacterias nitrificantes.</li>
        <li><strong>Oxigenación:</strong> Mantén el filtro a máxima potencia. Las bacterias consumen grandes cantidades de oxígeno durante la nitrificación.</li>
      </ol>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Mitos vs Realidad</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-red-50 p-4 rounded-xl border border-red-100">
          <p class="font-bold text-red-800 text-xs uppercase mb-1">Mito</p>
          <p class="text-sm text-red-900">"Si el agua está cristalina, el acuario está listo."</p>
        </div>
        <div class="bg-green-50 p-4 rounded-xl border border-green-100">
          <p class="font-bold text-green-800 text-xs uppercase mb-1">Realidad</p>
          <p class="text-sm text-green-900">El amoníaco y los nitritos son invisibles. Solo un test químico puede decirte la verdad.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Mantenimiento de la Colonia a Largo Plazo</h3>
      <p>Una vez completado el ciclado, tu filtro es un órgano vivo. NUNCA laves los canutillos o esponjas con agua del grifo; el cloro causará un "crash" biológico. Usa siempre agua del mismo acuario durante los cambios parciales para enjuagar el material mecánico.</p>
      
      <div class="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mt-8">
        <h4 class="font-bold text-yellow-800 mb-2 italic">⚠️ El Síndrome del Tanque Nuevo</h4>
        <p class="text-yellow-900 text-sm">Ocurre cuando se introducen demasiados peces a la vez. El filtro no tiene suficientes bacterias para procesar el aumento masivo de desechos, provocando picos de amoníaco mortales.</p>
      </div>

      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2 italic">📝 Nota del Desarrollador</h4>
        <p class="text-indigo-800 text-sm leading-relaxed italic">
          "Mi primer acuario fue un desastre. Por no esperar las 4 semanas del ciclado, perdí a mis primeros peces en menos de 48 horas. Ese sentimiento de culpa es lo que me motivó a crear Pezcode: para que nadie más cometa el mismo error por falta de información. Ten paciencia, la biología no tiene atajos."
        </p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Nitrification Processes in Freshwater ecosystems</a></li>
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping - Understanding the Nitrogen Cycle</a></li>
          <li><a href="/glosario">Glosario Pezcode - Términos de Química del Agua</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guppys',
    title: 'Guía de Cría de Guppys (Pecílidos)',
    tag: 'Intermedio',
    tagColor: 'bg-blue-100 text-blue-700',
    readTime: '8 min',
    excerpt: 'La guía definitiva para reproducir tus primeros ovovivíparos con éxito y controlar la población.',
    content: `
      <p>Los Guppys (Poecilia reticulata) son famosos por su facilidad de reproducción. Son ovovivíparos, lo que significa que los huevos eclosionan dentro de la madre y ella 'da a luz' a alevines vivos y nadadores.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Diferenciar Machos y Hembras</h3>
      <p>Es muy sencillo: Los machos son más pequeños, tienen colores muy vivos y poseen el 'gonopodio' (una aleta anal modificada en forma de tubo). Las hembras son más grandes, plateadas o grises y tienen una aleta anal en forma de abanico.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Regla de Oro: 1 Macho por 3 Hembras</h3>
      <p>Los machos tienen un impulso reproductivo constante. Si tienes solo una hembra para un macho, este la acosará hasta estresarla y enfermarla. Mantener una proporción de 1:3 asegura que la atención del macho se divida y las hembras tengan tiempo de descanso.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Parto y los Alevines</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-slate-900">Gestación:</strong> Dura unos 28 días habitualmente, dependiendo de la temperatura del agua.</li>
          <li><strong class="text-slate-900">Señal de parto:</strong> La hembra se verá 'cuadrada' desde una vista superior y el punto grávido (cerca del ano) se pondrá muy oscuro e incluso se podrán ver los ojos de los alevines.</li>
          <li><strong class="text-slate-900">Refugio:</strong> Los padres pueden comerse a sus crías por instinto. Es vital tener plantas naturales densas (como Musgo de Java, Ambulia o Cola de Zorro) para que los alevines se escondan.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Alimentación de los Alevines</h3>
      <p>Los alevines de guppy nacen con un hambre voraz. Puedes alimentarlos con comida comercial para alevines pulverizada, artemia recién eclosionada (el mejor alimento para crecimiento rápido) o incluso yema de huevo cocida diluida en agua en cantidades mínimas.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://seriouslyfish.com" target="_blank">SeriouslyFish.com - Poecilia reticulata profile</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'ich',
    title: 'Enfermedad de Punto Blanco (Ich)',
    tag: 'Urgente',
    tagColor: 'bg-red-100 text-red-700',
    readTime: '8 min',
    excerpt: 'Cómo detectar y curar el Ichthyophthirius multifiliis rápidamente antes de que afecte a todo el tanque.',
    content: `
      <p>El 'Ich' es quizás la enfermedad más común y temida en acuarios tropicales. Es causada por el protozoo <i>Ichthyophthirius multifiliis</i>. Aunque parece una simple afección cutánea, es un parásito altamente complejo que utiliza al pez solo en una fase de su vida.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Ciclo de Vida del Parásito</h3>
      <p>Para combatirlo, debes entender que el medicamento solo funciona en una fase específica:</p>
      <div class="bg-red-50 border border-red-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong>Trofontes:</strong> Los puntos blancos visibles. Aquí el parásito está protegido por la piel del pez; el medicamento no le hace nada.</li>
          <li><strong>Tomontes:</strong> El parásito cae al fondo y se multiplica por miles en un quiste.</li>
          <li><strong>Terontes:</strong> La fase de nado libre. Estos "buscadores" tienen 48 horas para encontrar un pez o morirán. <strong>Aquí es cuando el medicamento es efectivo.</strong></li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tratamiento de Choque: Termoterapia</h3>
      <p>Acelerar el ciclo de vida es la clave. Si tus peces lo toleran, sube la temperatura a 30°C gradualmente. Esto obliga a los parásitos a abandonar al pez mucho más rápido, exponiéndolos al tratamiento o al agotamiento biológico.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Uso de Medicaciones Químicas</h3>
      <p>Si la infección es masiva, la termoterapia sola no bastará. El Verde de Malaquita es el estándar de oro, pero ten cuidado: es tóxico para peces sin escamas (como las Corydoras o Botias) y para invertebrados (caracoles y gambas). Reduce la dosis a la mitad en estos casos o usa medicamentos sin cobre.</p>
      
      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">Consejo Pro: Prevención</h4>
        <p class="text-blue-100 leading-relaxed italic">"El Ich no aparece por arte de magia. Casi siempre entra por una planta nueva o un pez no cuarentenado. Lavar las plantas con una solución ligera de lejía o permanganato de potasio puede salvar tu acuario entero."</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Ichthyophthirius multifiliis Lifecycle</a></li>
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping - Treatments for Ich</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'plantado',
    title: 'Acuario Plantado: Guía para Principiantes',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '15 min',
    excerpt: 'Descubre el mundo del Aquascaping. Todo lo que necesitas saber sobre luz, sustrato nutritivo, CO2 y fertilización.',
    content: `
      <p>Un acuario plantado, o "Nature Aquarium", es un ecosistema donde las plantas son las protagonistas. No solo aportan una estética natural impresionante, sino que actúan como un filtro biológico vivo, consumiendo nitratos y oxigenando el agua. Sin embargo, mantener un jardín subacuático requiere entender la fotosíntesis aplicada.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Ley del Mínimo de Liebig</h3>
      <p>Este concepto de botánica es fundamental: El crecimiento de las plantas no está determinado por el total de recursos disponibles, sino por el recurso más escaso. Si tienes mucha luz pero poco CO2, tus plantas no crecerán y las algas aprovecharán ese exceso de energía.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Triángulo del Equilibrio</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100 my-6">
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">1. Iluminación (Energía)</h4>
          <p class="text-sm">No basta con "luz clara". Necesitas LEDs con espectro completo (Rojo, Azul, Blanco) para activar la clorofila. La intensidad se mide en PAR (Photosynthetically Active Radiation).</p>
        </div>
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">2. Nutrientes (Ladrillos)</h4>
          <p class="text-sm">Las plantas consumen Macronutrientes (NPK: Nitrógeno, Fósforo, Potasio) y Micronutrientes (Hierro, Magnesio). El potasio casi nunca está presente en el agua del grifo y debe abonarse manualmente.</p>
        </div>
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">3. Carbono (Acelerador)</h4>
          <p class="text-sm">El 40% del peso seco de una planta es carbono. En sistemas de alto rendimiento, el CO2 presurizado es la diferencia entre un acuario mediocre y uno de concurso.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Sustratos: ¿Inerte o Nutritivo?</h3>
      <p>Para plantas tapizantes (como la <i>Hemianthus callitrichoides</i>), un sustrato nutritivo tipo "Aquasoil" es obligatorio. Estos sustratos tienen C.E.I. (Capacidad de Intercambio Catiónico), lo que significa que absorben nutrientes del agua y los entregan a las raíces.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Seguridad con el CO2</h3>
      <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg my-6">
        <h4 class="font-bold text-red-900 mb-2 italic">⚠️ Riesgo de Asfixia</h4>
        <p class="text-red-800 text-sm italic">Un exceso de CO2 puede bajar drásticamente el pH y asfixiar a tus peces. Usa siempre un "Drop Checker" (indicador permanente) para monitorear que los niveles se mantengan en los 30 ppm ideales (color verde lima).</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Rutina de Abonado: El Método Estimative Index</h3>
      <p>Desarrollado por Tom Barr, este método consiste en abonar un ligero exceso de nutrientes para asegurar que las plantas nunca tengan carencias, y resetear el sistema con un cambio de agua del 50% cada semana. Es la forma más fiable de evitar algas por deficiencias.</p>
      
      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2 italic">📝 Mi Experiencia</h4>
        <p class="text-indigo-800 text-sm leading-relaxed italic">
          "El 90% de los problemas de algas que he tenido se solucionaron bajando la intensidad de la luz y aumentando los cambios de agua. No te obsesiones con los fertilizantes químicos al principio; las plantas necesitan estabilidad más que comida."
        </p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.tropica.com" target="_blank">Tropica.com - Complete Plant Care & Layouts</a></li>
          <li><a href="https://barrreport.com" target="_blank">The Barr Report - Estimative Index Fertilization</a></li>
          <li><a href="/calculadoras">Pezcode - Calculadora de Fertilizantes NPK</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'filtracion',
    title: 'La Ciencia de la Filtración Acuática',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '12 min',
    excerpt: 'Mecánica, biológica y química. Entiende cómo funciona cada etapa para mantener un agua cristalina y saludable.',
    content: `
      <p>El filtro es el pulmón y el riñón de tu acuario. Sin él, los desechos metabólicos de los peces transformarían el agua en un caldo tóxico en cuestión de horas. Entender la ciencia detrás de la filtración es la clave para la estabilidad a largo plazo.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Orden de los Factores SI Altera el Producto</h3>
      <p>Un error común es colocar los materiales en cualquier orden. Para un rendimiento óptimo, el agua debe fluir siguiendo este esquema técnico:</p>
      
      <div class="space-y-4 my-6">
        <div class="bg-white border-l-4 border-blue-500 p-5 rounded-r-xl shadow-sm">
          <h4 class="font-bold text-blue-900 mb-2">1. Etapa Mecánica (Protección)</h4>
          <p class="text-sm text-slate-600">Usa esponjas de poro grueso y luego perlón. Su función es filtrar físicamente el "ruido" (restos de plantas, comida) para que no obstruyan los poros del material biológico.</p>
        </div>
        <div class="bg-white border-l-4 border-green-500 p-5 rounded-r-xl shadow-sm">
          <h4 class="font-bold text-green-900 mb-2">2. Etapa Biológica (El Corazón Bioquímico)</h4>
          <p class="text-sm text-slate-600">Aquí es donde ocurre la magia. Materiales como piedra pómez tratada o canutillos de alta porosidad (>500 m²/litro) ofrecen superficie para billones de bacterias. Es el tejido vivo del acuario.</p>
        </div>
        <div class="bg-white border-l-4 border-purple-500 p-5 rounded-r-xl shadow-sm">
          <h4 class="font-bold text-purple-900 mb-2">3. Etapa Química (Afinamiento)</h4>
          <p class="text-sm text-slate-600">Carbón activo o resinas. Solo se deben usar cuando sea necesario eliminar taninos, olores o restos de medicamentos tras un tratamiento.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">¿Cuántos Litros por Hora (L/h) necesitas?</h3>
      <p>La capacidad de bombeo es un dato de ingeniería crucial. Para un filtrado eficiente, el volumen total del acuario debería pasar por el filtro entre 5 y 10 veces por cada hora.</p>
      <div class="bg-slate-900 text-slate-100 p-6 rounded-2xl my-6 flex flex-col md:flex-row gap-6 items-center">
        <div class="text-center">
          <p class="text-xs uppercase font-bold text-slate-400">Ejemplo Técnico</p>
          <p class="text-2xl font-black">Acuario 100L = Filtro 500-1000 L/h</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">Sistemas de Filtración: Pros y Contras</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="border border-slate-100 p-5 rounded-2xl bg-slate-50">
          <h4 class="font-bold text-slate-900">Filtros Externos (Canister)</h4>
          <ul class="text-sm text-slate-600 list-disc pl-4 mt-2">
            <li>Máxima capacidad biológica.</li>
            <li>Silenciosos y fuera de la vista.</li>
            <li>Ideales para acuarios de más de 60L.</li>
          </ul>
        </div>
        <div class="border border-slate-100 p-5 rounded-2xl bg-slate-50">
          <h4 class="font-bold text-slate-900">Filtros Internos y Cascada</h4>
          <ul class="text-sm text-slate-600 list-disc pl-4 mt-2">
            <li>Fácil mantenimiento.</li>
            <li>Oxigenan muy bien la superficie.</li>
            <li>Ocupan espacio dentro del tanque.</li>
          </ul>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">Mantenimiento Pro: La Regla de la Limpieza</h3>
      <p>NUNCA limpies el filtro a fondo. La limpieza excesiva mata el ecosistema. Lava las esponjas mecánicas semanalmente, pero el material biológico solo debe enjuagarse brevemente con agua del mismo acuario cada 3 o 4 meses para evitar que el lodo obstruya los poros microscópicos.</p>
      
      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2 italic">📝 Consejo del Autor</h4>
        <p class="text-indigo-800 text-sm leading-relaxed italic">
          "Si tienes el acuario en un dormitorio, te recomiendo invertir un poco más en un filtro externo (Canister). Los filtros de cascada son excelentes oxigenadores, pero el goteo constante puede ser molesto por la noche tras unos meses. Un acuario debe traer paz, no ruido."
        </p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.eheim.com" target="_blank">EHEIM Technology - Guide to aquarium filtration</a></li>
          <li><a href="https://www.fluvalaquatics.com" target="_blank">Fluval Aquatics - Understanding Biological Filtration</a></li>
          <li><a href="/calculadoras">Calculadora Pezcode - Caudal necesario</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'nutricion',
    title: 'Nutrición Acuática: ¿Qué comen tus peces?',
    tag: 'Salud',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '8 min',
    excerpt: 'Más allá de las escamas. Guía completa sobre alimentos vivos, congelados y papillas para potenciar el color.',
    content: `
      <p>Una alimentación deficiente es la causa raíz de la mayoría de las enfermedades en el hobby. Los peces necesitan una dieta variada que imite lo que encontrarían en sus hábitats naturales para mantener su sistema inmune fuerte y sus colores brillantes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Clasificación por Dieta</h3>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong>Herbívoros:</strong> Como los Ancistrus o muchos cíclidos del lago Malawi. Necesitan mucha fibra y materia vegetal (espirulina, calabacín).</li>
        <li><strong>Carnívoros:</strong> Como el Pez Óscar o el Betta. Exigen altos niveles de proteína animal y grasas saludables.</li>
        <li><strong>Omnívoros:</strong> Como los Tetras o Guppys. Requieren un equilibrio de ambos mundos.</li>
      </ul>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Formatos de Alimento</h3>
      <div class="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl my-6">
        <h4 class="font-bold text-amber-900 mb-2">Escamas vs Gránulos</h4>
        <p class="text-sm text-amber-800 leading-relaxed">Las escamas flotan más tiempo pero pierden sus vitaminas rápidamente al contacto con el agua. Los gránulos (pellets) conservan mejor los nutrientes y están disponibles en versiones que flotan, se hunden lentamente o van directo al fondo.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Poder del Alimento Vivo</h3>
      <p>Nada potencia más el instinto y la salud de un pez que el alimento vivo. La Artemia salina, la Daphnia y el Gorgojo del Maní son excelentes fuentes de alimento que inducen el comportamiento de caza y son fundamentales si quieres que tus peces se reproduzcan.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase - Trophic ecology of freshwater fishes</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'quimica',
    title: 'Química del Agua: pH, kH y gH',
    tag: 'Especialista',
    tagColor: 'bg-orange-100 text-orange-700',
    readTime: '15 min',
    excerpt: 'La columna vertebral de la acuariofilia. Entiende cómo los parámetros químicos dictan la salud de tus peces.',
    content: `
      <p>Entender la química del agua es lo que separa a un poseedor de peces de un verdadero acuarista. No se trata solo de que el agua esté clara, sino de que su composición molecular sea la adecuada para la fisiología del pez.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">1. El pH (Potencial de Hidrógeno)</h3>
      <p>Mide la acidez o alcalinidad. La mayoría de los peces amazónicos (Discos, Tetras) prefieren aguas ácidas (pH 6.0 - 6.8), mientras que los cíclidos africanos necesitan aguas alcalinas (pH 8.0+). Un cambio brusco de solo 0.5 en el pH puede causar un shock osmótico fatal.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">2. El kH (Dureza de Carbonatos)</h3>
      <p>Es el "efecto tampón" o buffer. El kH impide que el pH suba o baje bruscamente. Si tienes un kH muy bajo (cercano a 0), tu pH será inestable y propenso a desplomarse, lo cual es extremadamente peligroso.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">3. El gH (Dureza General)</h3>
      <p>Mide la cantidad de sales de Calcio y Magnesio. Es lo que define si el agua es "blanda" o "dura". Los peces utilizan estos minerales para su desarrollo óseo y funciones metabólicas. Los peces vivíparos (Guppys, Mollys) prefieren aguas duras, mientras que los peces de selva tropical prefieren aguas muy blandas.</p>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">Consejo Pro: La Regla de la Estabilidad</h4>
        <p class="text-blue-100 leading-relaxed italic">"Es mejor tener un parámetro ligeramente fuera del rango ideal pero ESTABLE, que intentar perseguir el número perfecto usando químicos que causen oscilaciones constantes."</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Cómo ajustar los parámetros</h3>
      <p>Para bajar el pH/gH, lo más efectivo es usar agua de Ósmosis Inversa o añadir taninos (hojas de almendro, turba). Para subirlos, puedes usar sales específicas para acuarios o rocas calcáreas en la decoración.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.fluvalaquatics.com" target="_blank">Fluval Care - Water Chemistry Basics</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'enfermedades',
    title: 'Guía de Enfermedades y Salud Acuática',
    tag: 'Urgente',
    tagColor: 'bg-rose-100 text-rose-700',
    readTime: '15 min',
    excerpt: 'Identifica y trata podredumbre de aletas, hongos y otras infecciones comunes antes de que sea tarde.',
    content: `
      <p>Mantener un acuario es, en gran medida, gestionar la salud de un ecosistema microscópico. Los peces no pueden decirnos qué les duele, pero sus cambios de comportamiento y signos físicos son indicadores técnicos precisos. Esta guía te ayudará a decodificar esos mensajes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Triángulo de la Enfermedad</h3>
      <p>Para que una enfermedad se manifieste, deben coincidir tres factores: El <strong>Patógeno</strong> (bacteria, hongo o parásito), un <strong>Huésped</strong> susceptible (el pez) y un <strong>Ambiente</strong> estresante. Si mantienes el ambiente perfecto, incluso con patógenos presentes, tus peces no enfermarán.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Diagnóstico por Comportamiento</h3>
      <div class="bg-amber-50 border border-amber-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <p class="font-bold text-amber-900">Señales de alerta temprana:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong>Frotamiento (Flashing):</strong> El pez se golpea contra la decoración. Indica parásitos en la piel como Ich o Costia.</li>
          <li><strong>Boqueo en Superficie:</strong> Falta de oxígeno o intoxicación por nitritos/amoníaco.</li>
          <li><strong>Heces Blancas e Hilosas:</strong> Síntoma clásico de parásitos internos (Hexamita) o mala alimentación.</li>
          <li><strong>Aletas Plegadas:</strong> El pez las mantiene pegadas al cuerpo. Es la señal universal de estrés profundo.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Tratamientos Fundamentales</h3>
      <div class="space-y-4">
        <div class="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-blue-600">La Sal de Acuario (NaCl)</h4>
          <p class="text-sm text-slate-600">Es el medicamento más antiguo y seguro. Ayuda a la osmorregulación del pez, elimina algunos parásitos externos y reduce la toxicidad de los nitritos. (Dosis recomendada: 1g a 3g por litro).</p>
        </div>
        <div class="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-red-600">Acondicionadores de Estrés</h4>
          <p class="text-sm text-slate-600">Productos que contienen Aloe Vera o coloides ayudan a regenerar la mucosa protectora (el 'abrigo') del pez, su primera línea de defensa.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">Protocolo de Cuarentena (La Mejor Medicina)</h3>
      <p>Nunca introduzcas un pez nuevo directamente a tu acuario principal. Un tanque de cuarentena de 20-30 litros, operando durante 3 semanas, te ahorrará miles de euros en tratamientos y evitará el colapso de tu comunidad. Si el pez nuevo sobrevive y come bien tras 21 días, es seguro trasladarlo.</p>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">Consejo Pro: Prevención de Fallo Renal</h4>
        <p class="text-blue-100 leading-relaxed italic">"Si ves a un pez hinchado y con las escamas erizadas (Hidropesía), el daño interno suele ser irreversible. La eutanasia ética es a veces la opción más humana para evitar el contagio al resto de la población."</p>
      </div>
      
      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2 italic">📝 Nota Final sobre Salud</h4>
        <p class="text-indigo-800 text-sm leading-relaxed italic">
          "A veces, el mejor medicamento es una linterna. Muchos parásitos y comportamientos extraños solo son visibles de noche, cuando las luces se apagan y los peces están más tranquilos. Tómate 5 minutos cada noche para observar tu ecosistema en la oscuridad."
        </p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.sera.de" target="_blank">Sera Laboratory - Diagnostic and treatment guide</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Health management in aquaculture</a></li>
          <li><a href="/diagnostico">Pezcode - Herramienta de Diagnóstico Interactivo</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'nano-acuarios',
    title: 'Nano-Acuarios: El Reto de los Pequeños Volúmenes',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '12 min',
    excerpt: 'Mantener un acuario de menos de 30 litros requiere una precisión extrema. Aprende a gestionar la química en espacios reducidos.',
    content: `
      <p>Los nano-acuarios han revolucionado el hobby gracias a su estética minimalista y su capacidad de encajar en cualquier rincón. Sin embargo, biológicamente, son mucho más inestables que un tanque grande. En 20 litros, cualquier error se magnifica diez veces.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Problema de la Inercia Química</h3>
      <p>En un acuario de 200 litros, una pequeña cantidad de amoníaco se diluye. En 10 litros, esa misma cantidad es letal en minutos. Por ello, la regla de oro del nano-acuariofilia es la <strong>estabilidad absoluta</strong>.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Especies Ideales para Nano-Sistemas</h3>
      <p>No todos los peces pueden vivir en un nano. Olvídate de los Goldfish o Escalares. Las mejores opciones son:</p>
      <ul class="list-disc pl-5 space-y-2 my-4">
        <li><strong>Gambas Neocaridinas:</strong> Consumen muy poco oxígeno y generan desechos mínimos.</li>
        <li><strong>Betta Splendens:</strong> Un solo macho vive perfectamente en 20-30 litros si tiene plantas naturales.</li>
        <li><strong>Micro-peces:</strong> Como el <i>Boraras brigittae</i> (Rasbora Mosquito), que apenas mide 2cm.</li>
      </ul>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Mantenimiento Crítico</h3>
      <p>Los cambios de agua deben ser pequeños pero frecuentes (10-15% semanal). Usar agua de ósmosis es altamente recomendado para evitar la acumulación de minerales por evaporación, un fenómeno que puede disparar el gH en pocos días.</p>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.seriouslyfish.com" target="_blank">SeriouslyFish.com - Species Database</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Biological parameters</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'control-algas',
    title: 'Control de Algas: Estrategias Biológicas vs Químicas',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '15 min',
    excerpt: 'Las algas no son el problema, son el síntoma. Aprende a identificar la causa de su aparición y cómo erradicarlas.',
    content: `
      <p>Todo acuarista se enfrenta tarde o temprano a las algas. Aunque son una parte natural de los ecosistemas acuáticos, una explosión de algas indica un desequilibrio entre luz, CO2 y nutrientes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Identificación por Color y Forma</h3>
      <ul class="list-disc pl-5 space-y-4 my-6">
        <li><strong class="text-green-700">Alga Punto Verde:</strong> Pequeños puntos en el cristal. Indica exceso de luz o falta de fosfatos.</li>
        <li><strong class="text-slate-800">Alga Pincel (BBA):</strong> Pelos negros/grises en bordes de hojas. Indica fluctuaciones de CO2 o mala circulación.</li>
        <li><strong class="text-cyan-700">Cianobacteria:</strong> Una capa azul/verde babosa. Es una bacteria, no un alga. Indica falta de nitratos o zonas de agua estancada.</li>
      </ul>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El "Equipo de Limpieza" Biológico</h3>
      <p>Antes de usar químicos, introduce aliados naturales:</p>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong>Zorro Volador (Crossocheilus siamensis):</strong> El mejor para alga pincel.</li>
        <li><strong>Caracoles Neritina:</strong> Máquinas de limpiar cristales y rocas.</li>
        <li><strong>Gambas Amano:</strong> Especialistas en algas filamentosas.</li>
      </ul>

      <div class="bg-indigo-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">Consejo Pro: El Blackout</h4>
        <p class="text-blue-100 leading-relaxed italic">"Si el alga es incontrolable, un apagado total de luces de 3 días (tapando el acuario) puede resetear el sistema sin dañar a los peces."</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.aquasabi.com" target="_blank">Aquasabi - Algae Guide</a></li>
          <li><a href="https://2hraquarist.com" target="_blank">The 2 Hour Aquarist - Dennis Wong</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'aclimatacion-goteo',
    title: 'Aclimatación por Goteo: El Método Profesional',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '6 min',
    excerpt: 'Evita el shock osmótico. Aprende la técnica correcta para introducir peces sensibles como Discos o Gambas.',
    content: `
      <p>La mayoría de las bajas ocurren en las primeras 48 horas tras la compra. El estrés del transporte sumado al cambio brusco de parámetros químicos (pH y dureza) destruye el sistema inmunológico del pez.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Por qué no basta con flotar la bolsa?</h3>
      <p>Flotar la bolsa iguala la temperatura, pero no el químico. Si el pH de tu tienda es 7.5 y el tuyo es 6.5, pasar al pez directamente es como quemar sus branquias con ácido. La aclimatación por goteo permite que el pez ajuste su osmorregulación lentamente.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Paso a Paso del Goteo</h3>
      <ol class="list-decimal pl-5 space-y-4 my-6">
        <li>Vierte el agua de la bolsa (con el pez) en un cubo limpio.</li>
        <li>Usa un tubo de aire de silicona y una llave de paso (o haz un nudo).</li>
        <li>Succiona para crear un sifón desde el acuario principal hacia el cubo.</li>
        <li>Ajusta para que caigan <strong>2 o 3 gotas por segundo</strong>.</li>
        <li>Cuando el volumen del cubo se triplique, retira al pez con una red y pásalo al acuario.</li>
      </ol>

      <div class="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg flex gap-3 mt-8">
        <p class="text-red-800 text-sm font-medium">NUNCA viertas el agua del cubo dentro de tu acuario. Esa agua contiene amoníaco concentrado y posibles patógenos de la tienda.</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping Magazine - Guides</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'gambas-neocaridinas',
    title: 'Cuidado de Gambas: El Mundo de las Neocaridinas',
    tag: 'Especialista',
    tagColor: 'bg-orange-100 text-orange-700',
    readTime: '9 min',
    excerpt: 'Descubre cómo mantener y reproducir gambas Cherry, Sakura y otras variedades de Neocaridina davidi.',
    content: `
      <p>Las gambas Neocaridinas son los invertebrados más populares del hobby. Su pequeño tamaño, colores vibrantes y facilidad de reproducción las hacen ideales para nano-acuarios.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Los Parámetros de Muda</h3>
      <p>A diferencia de los peces, las gambas crecen cambiando su exoesqueleto. Si los minerales (gH y kH) no son los correctos, la gamba puede morir durante el proceso de muda (el anillo blanco de la muerte). Las Neocaridinas prefieren gH entre 6 y 10, y kH entre 3 y 5.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Alimentación y Biofilm</h3>
      <p>Las gambas son pastadoras constantes. Se alimentan principalmente de biofilm (bacterias y algas microscópicas). Introducir hojas secas de Almendro Indio (Catappa) aporta taninos y promueve el crecimiento de este alimento natural.</p>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.shrimpkeeping.com" target="_blank">ShrimpKeeping.com - Parameters and Care</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Neocaridina davidi bio-data</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'reproduccion-ciclidos',
    title: 'Reproducción de Cíclidos: Escalares y Discos',
    tag: 'Experto',
    tagColor: 'bg-purple-100 text-purple-700',
    readTime: '14 min',
    excerpt: 'Guía técnica sobre la formación de parejas, el desove y el cuidado parental en cíclidos sudamericanos.',
    content: `
      <p>Reproducir Escalares (Pterophyllum scalare) o Peces Disco (Symphysodon) es uno de los mayores hitos para cualquier acuarista. Requiere paciencia, agua impecable y una nutrición de alta gama.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Selección de Parejas</h3>
      <p>En Escalares y Discos, no es fácil diferenciar sexos a simple vista. Lo ideal es comprar un grupo de 6 juveniles y dejar que la naturaleza siga su curso. Una vez formada la pareja, defenderán un territorio ferozmente.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Agua para el Desove</h3>
      <p>Para que los huevos eclosionen, el agua debe ser extremadamente blanda (gH < 4) y ligeramente ácida (pH 6.2). Si el agua es muy dura, la cáscara del huevo se calcifica y el alevín no puede salir.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Cuidado de los Alevines</h3>
      <p>Los Discos tienen una característica única: los padres segregan una mucosa en su piel que sirve de alimento inicial para las crías. En Escalares, deberás proveer Artemia recién eclosionada desde el tercer día de nado libre.</p>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.cichlid-forum.com" target="_blank">Cichlid-Forum - Breeding Guides</a></li>
          <li><a href="https://seriouslyfish.com" target="_blank">Seriously Fish - Symphysodon aequifasciatus</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'iluminacion-led',
    title: 'Iluminación LED: Ciencia Detrás del Espectro y PAR',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '11 min',
    excerpt: 'No es solo ver el acuario bonito. Entiende qué luz necesitan realmente tus plantas para realizar la fotosíntesis.',
    content: `
      <p>La iluminación LED ha cambiado las reglas. Ya no hablamos de watios por litro, sino de PAR (Radiación Fotosintéticamente Activa) y lúmenes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué es el PAR?</h3>
      <p>El PAR mide la cantidad de luz que las plantas realmente pueden usar para fotosíntesis. Una luz que se ve muy brillante para el ojo humano puede tener un PAR bajo si no emite en los picos de azul y rojo que la clorofila requiere.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Fotoperiodo y Algas</h3>
      <p>Un acuario equilibrado no debería tener más de 8 horas de luz. Superar las 10 horas es una invitación directa a las algas, independientemente de la potencia de la pantalla.</p>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.tropica.com" target="_blank">Tropica - Aquarium Plants and Light</a></li>
          <li><a href="https://2hraquarist.com" target="_blank">The 2 Hour Aquarist - Lighting Guide</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'acuario-latino',
    title: 'El Acuario Latino: Mejores Especies Autóctonas',
    tag: 'Principiante',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '7 min',
    excerpt: 'Explora las especies de nuestra región ideales para acuarios de bajo mantenimiento.',
    content: `
      <p>Latinoamérica es la cuna de los peces más famosos del mundo: el Neón, el Disco, el Óscar y el Escalar son todos sudamericanos. Sin embargo, hay especies menos conocidas que son perfectas para principiantes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Robustez de los Corydoras</h3>
      <p>Peces de fondo sociales y pacíficos. Ayudan a mantener el sustrato limpio de restos de comida. Necesitan vivir en grupos de al menos 6 individuos y sustrato de arena fina para no dañar sus bigotes (barbillones).</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tetras: El Color del Amazonas</h3>
      <p>Casi todos los Tetras prefieren aguas blandas y ácidas, con mucha vegetación y raíces que aporten taninos. Son el corazón de cualquier acuario de comunidad.</p>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Neotropical Database</a></li>
          <li><a href="https://www.seriouslyfish.com" target="_blank">Seriously Fish - South American Characiforms</a></li>
        </ul>
      </div>
    `
  }
];
