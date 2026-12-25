// app/aprende/articlesData.ts

export type ArticleId =
  'ciclado' | 'guppys' | 'ich' | 'plantado' | 'filtracion' | 'nutricion' | 'quimica' | 'enfermedades' |
  'nano-acuarios' | 'control-algas' | 'aclimatacion-goteo' | 'gambas-neocaridinas' | 'reproduccion-ciclidos' | 'iluminacion-led' | 'acuario-latino' |
  'guia-tetras' | 'guia-viviparios' | 'guia-ciclidos-sudamericanos' | 'guia-corydoras' | 'guia-loricariidos';

export interface ArticleAuthorInfo {
  name: string;
  role: string;
  url: string;
}

export interface ArticleReviewInfo {
  name: string;
  role: string;
  date?: string;
}

export interface Article {
  id: ArticleId;
  title: string;
  tag: string;
  tagColor: string;
  readTime: string;
  excerpt: string;
  content: string;
  publishDate?: string;
  publishDateISO?: string;
  lastModified?: string;
  lastModifiedISO?: string;
  author?: ArticleAuthorInfo;
  reviewer?: ArticleReviewInfo;
  editorialStatus?: string;
}

export const articlesDatabase: Article[] = [
  // ... (existing articles)
  {
    id: 'ciclado',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión técnica de ciclado sin peces y bioquímica del nitrógeno',
    title: 'El Ciclado del Acuario: Guía Definitiva',
    tag: 'Principiante',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '10 min',
    excerpt: 'Antes de meter peces, debes preparar el ecosistema. Aprende sobre el ciclo del nitrógeno, bacterias nitrificantes y evita el síndrome nuevo.',
    content: `
      <p>El error número uno de los principiantes es comprar el acuario, llenarlo de agua y meter los peces el mismo día. Esto casi siempre resulta en peces enfermos o muertos. ¿La solución? El ciclado profesional.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué es el Ciclado Realmente?</h3>
      <p>El ciclado no es simplemente "esperar a que el agua se limpie". Es un proceso biotecnológico natural donde cultivamos billones de bacterias nitrificantes en los poros de nuestro material filtrante. Sin estas bacterias, el amoníaco (producido por la respiración y heces de los peces) quemaría sus branquias en cuestión de horas.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Bioquímica del Ciclo del Nitrógeno</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <p class="font-bold text-blue-900">El proceso se divide en tres fases críticas:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-slate-900">Fase 1: Amoníaco (NH3/NH4+):</strong> Las bacterias heterótrofas descomponen restos orgánicos. El amoníaco es letal a niveles de tan solo 0.25 ppm. El amoníaco libre (NH3) es mucho más tóxico que el amonio (NH4+), y la proporción entre ambos depende directamente del pH del agua: a pH superiores a 7.0, el porcentaje de NH3 libre aumenta drásticamente.</li>
          <li><strong class="text-slate-900">Fase 2: Nitritos (NO2-):</strong> Las bacterias del género <i>Nitrosomonas</i> transforman el amoníaco en nitritos. Los nitritos bloquean la capacidad de la sangre del pez para transportar oxígeno (metahemoglobinemia). Incluso 0.5 ppm de nitritos pueden causar la "enfermedad de la sangre marrón", donde las branquias del pez se vuelven marrones y el animal jadea en la superficie.</li>
          <li><strong class="text-slate-900">Fase 3: Nitratos (NO3-):</strong> Las bacterias <i>Nitrobacter</i> y <i>Nitrospira</i> convierten el nitrito en nitrato. Este último es mucho menos tóxico y es el alimento principal de las plantas. Sin embargo, concentraciones superiores a 40 ppm pueden causar estrés crónico, pérdida de color y mayor susceptibilidad a enfermedades.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Pasos para un Ciclado sin Peces (Fishless Cycle)</h3>
      <p>Este es el método más ético y seguro. Consiste en alimentar a las bacterias antes de traer a los peces:</p>
      <ol class="list-decimal pl-5 space-y-3 marker:font-bold marker:text-blue-600 mt-4">
        <li><strong>Preparación:</strong> Instala el acuario con agua declorada. El cloro mata las bacterias instantáneamente. Si usas agua del grifo, usa un acondicionador de calidad (como Seachem Prime o API Tap Water Conditioner).</li>
        <li><strong>Fuentes de Amoníaco:</strong> Añade un poco de comida para peces cada 48 horas o usa amoníaco puro (sin aditivos) hasta llegar a 2 ppm. Otra opción excelente es usar gambas de supermercado: coloca un trozo pequeño en una malla dentro del acuario.</li>
        <li><strong>Temperatura:</strong> Sube el calentador a 27-28°C. El calor acelera el metabolismo de las bacterias nitrificantes. A 20°C, el proceso puede tardar el doble.</li>
        <li><strong>Oxigenación:</strong> Mantén el filtro a máxima potencia. Las bacterias consumen grandes cantidades de oxígeno durante la nitrificación. Un difusor de aire es muy recomendable durante el ciclado.</li>
      </ol>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📅 Cronograma Semana a Semana</h3>
      <div class="space-y-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Semana 1-2: Fase de Amoníaco</h4>
          <p class="text-sm text-red-800">Los niveles de amoníaco subirán rápidamente. Esto es normal y significa que el proceso está funcionando. <strong>No agregues peces.</strong> Deberías ver lecturas de 2-4 ppm de NH3. Es posible que el agua se vea turbia (bloom bacteriano) – esto es una excelente señal.</p>
        </div>
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">Semana 2-3: Fase de Nitritos</h4>
          <p class="text-sm text-amber-800">El amoníaco empezará a bajar mientras suben los nitritos. Puede que el agua se vea perfectamente clara, pero los nitritos están en niveles letales. <strong>Los nitritos pueden mantenerse altos durante 1-2 semanas.</strong> Esta es la fase donde la mayoría de principiantes se impacientan y cometen el error de agregar peces.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Semana 4-6: Fase de Nitratos (¡Casi listo!)</h4>
          <p class="text-sm text-green-800">Cuando tus lecturas muestren: Amoníaco = 0 ppm, Nitritos = 0 ppm, Nitratos = 5-20 ppm, <strong>¡tu acuario está ciclado!</strong> Haz un cambio de agua del 50% para reducir los nitratos acumulados y empieza a agregar peces gradualmente (máximo 2-3 peces pequeños por semana).</p>
        </div>
      </div>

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
        <div class="bg-red-50 p-4 rounded-xl border border-red-100">
          <p class="font-bold text-red-800 text-xs uppercase mb-1">Mito</p>
          <p class="text-sm text-red-900">"Los productos que 'aceleran el ciclado' eliminan la necesidad de esperar."</p>
        </div>
        <div class="bg-green-50 p-4 rounded-xl border border-green-100">
          <p class="font-bold text-green-800 text-xs uppercase mb-1">Realidad</p>
          <p class="text-sm text-green-900">Aunque bacterias en botella como Seachem Stability pueden ayudar, nunca reemplazan un ciclado completo. Como máximo, acortan el proceso a 2-3 semanas en lugar de 4-6.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Mantenimiento de la Colonia a Largo Plazo</h3>
      <p>Una vez completado el ciclado, tu filtro es un órgano vivo. NUNCA laves los canutillos o esponjas con agua del grifo; el cloro causará un "crash" biológico. Usa siempre agua del mismo acuario durante los cambios parciales para enjuagar el material mecánico.</p>
      <p class="mt-4">Las bacterias nitrificantes necesitan oxígeno constante para sobrevivir. Si apagas el filtro por más de 4-6 horas (por ejemplo, durante un corte de luz), es posible que la colonia bacteriana muera parcialmente. Después de un apagón prolongado, monitorea los parámetros del agua diariamente durante una semana.</p>

      <div class="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg mt-8">
        <h4 class="font-bold text-yellow-800 mb-2 italic">⚠️ El Síndrome del Tanque Nuevo</h4>
        <p class="text-yellow-900 text-sm">Ocurre cuando se introducen demasiados peces a la vez. El filtro no tiene suficientes bacterias para procesar el aumento masivo de desechos, provocando picos de amoníaco mortales. Regla de oro: nunca agregues más del 25% de la carga biológica máxima de tu acuario en una sola semana.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">🚨 Protocolo de Emergencia: Mini-Ciclo</h3>
      <div class="bg-red-50 border border-red-200 rounded-xl p-6 my-6">
        <p class="font-bold text-red-900 mb-4">Si detectas un pico de amoníaco o nitritos con peces dentro del acuario, sigue estos pasos inmediatamente:</p>
        <ol class="list-decimal pl-5 space-y-2 text-sm text-red-800">
          <li><strong>Cambio de agua de emergencia del 50%</strong> con agua declorada a la misma temperatura.</li>
          <li><strong>Añade Seachem Prime</strong> (o similar) que neutraliza temporalmente el amoníaco y nitritos por 24-48 horas.</li>
          <li><strong>Reduce la alimentación</strong> a la mitad o ayuna a los peces por 24 horas para reducir la carga de desechos.</li>
          <li><strong>Aumenta la aireación</strong> (difusor de aire al máximo) para oxigenar el filtro y ayudar a las bacterias.</li>
          <li><strong>Monitorea diariamente</strong> con test de amoníaco y nitritos. Repite cambios de agua del 25-30% cada día si los niveles estna por encima de 0.25 ppm.</li>
        </ol>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre el Ciclado</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar agua de un acuario ya establecido para acelerar el ciclado?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, pero no es tan efectivo como crees. Las bacterias nitrificantes no viven flotando en el agua, sino adheridas a superficies del filtro. Lo más efectivo es transferir una esponja o medio filtrante de un acuario maduro al nuevo. Esto puede reducir el ciclado a solo 1-2 semanas.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El ciclado es diferente en un acuario plantado?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Las plantas acuáticas absorben directamente amoníaco y nitratos, lo que puede "disimular" las fases del ciclado en los tests químicos. Sin embargo, las plantas no reemplazan completamente la filtración biológica. Un acuario con plantas densas puede ciclarse más rápido (2-3 semanas), pero aún necesita bacterias en el filtro para ser estable a largo plazo.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cómo sé si mi ciclado fue exitoso?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Tu ciclado está completo cuando puedas añadir 2 ppm de amoníaco al acuario y veas que se reduce a 0 ppm en menos de 24 horas, con nitritos también en 0 ppm. Si cumples esta prueba, tu filtro tiene una colonia bacteriana robusta y lista para peces.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar un filtro de acuario usado que estuvo apagado?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Depende del tiempo. Si el filtro estuvo apagado menos de 6 horas, probablemente la mayoría de bacterias sobrevivieron. Entre 6-24 horas, habrá una mortalidad significativa. Más de 24 horas sin flujo de agua y oxígeno: la colonia está prácticamente muerta y necesitarás re-ciclar.</p>
        </div>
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
          <li>Diana Walstad - "Ecology of the Planted Aquarium" (2003)</li>
          <li><a href="/glosario">Glosario Pezcode - Términos de Química del Agua</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guppys',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de parámetros de dureza y ratio sexual',
    title: 'Guía de Cría de Guppys (Pecílidos)',
    tag: 'Intermedio',
    tagColor: 'bg-blue-100 text-blue-700',
    readTime: '8 min',
    excerpt: 'Guía definitiva para reproducir peces vivíparos con éxito: proporción de sexos, control de sobrepoblación, parideras y alimentación de alevines.',
    content: `
      <p>Los Guppys (<i>Poecilia reticulata</i>) son famosos por su facilidad de reproducción. Son ovovivíparos, lo que significa que los huevos eclosionan dentro de la madre y ella 'da a luz' a alevines vivos y nadadores. Originarios de Venezuela, Trinidad y Tobago, y las Guyanas, estos pequeños peces de agua dulce se han convertido en una de las especies más populares del mundo gracias a su increíble variedad de colores y patrones.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Diferenciar Machos y Hembras</h3>
      <p>Es muy sencillo: Los machos son más pequeños (3-4 cm), tienen colores muy vivos y poseen el 'gonopodio' (una aleta anal modificada en forma de tubo que funciona como órgano reproductivo). Las hembras son más grandes (5-6 cm), plateadas o grises y tienen una aleta anal en forma de abanico. Las hembras también tienen un "punto grávido" oscuro cerca del ano que se intensifica durante la preñez.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Regla de Oro: 1 Macho por 3 Hembras</h3>
      <p>Los machos tienen un impulso reproductivo constante. Si tienes solo una hembra para un macho, este la acosará hasta estresarla y enfermarla. Mantener una proporción de 1:3 asegura que la atención del macho se divida y las hembras tengan tiempo de descanso. <strong>Dato importante:</strong> las hembras pueden almacenar esperma y producir hasta 5-6 camadas consecutivas de un solo apareamiento.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">🧬 Genética Básica de Colores</h3>
      <div class="bg-purple-50 border border-purple-100 rounded-xl p-6 text-sm my-6">
        <p class="font-bold text-purple-900 mb-4">Los colores y patrones de los guppys siguen reglas genéticas fascinantes:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-purple-900">Genes ligados al cromosoma Y:</strong> Muchos patrones de color se heredan de padre a hijo. Por ejemplo, si tu macho tiene cola de abanico roja, la mayoría de sus hijos machos también la tendrán.</li>
          <li><strong class="text-purple-900">Líneas puras vs. cruces:</strong> Para mantener una variedad específica (como Cobra, Tuxedo o Moscow), debes evitar mezclar machos de diferentes líneas. Un solo macho "intruso" puede alterar generaciones de selección.</li>
          <li><strong class="text-purple-900">Consanguinidad:</strong> Después de 4-5 generaciones de cruces entre hermanos, empezarás a ver deformidades (columnas curvas, aletas asimétricas). Introduce sangre nueva cada 3-4 generaciones.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Parto y los Alevines</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-slate-900">Gestación:</strong> Dura unos 28 días habitualmente, dependiendo de la temperatura del agua. A 28°C puede reducirse a 21-23 días; a 24°C puede extenderse a 30-35 días.</li>
          <li><strong class="text-slate-900">Señal de parto:</strong> La hembra se verá 'cuadrada' desde una vista superior y el punto grávido (cerca del ano) se pondrá muy oscuro e incluso se podrán ver los ojos de los alevines.</li>
          <li><strong class="text-slate-900">Cantidad de crías:</strong> Una hembra joven puede dar entre 10-20 alevines. Las hembras adultas y experimentadas pueden producir camadas de 50-80 alevines.</li>
          <li><strong class="text-slate-900">Refugio:</strong> Los padres pueden comerse a sus crías por instinto. Es vital tener plantas naturales densas (como Musgo de Java, Ambulia o Cola de Zorro) para que los alevines se escondan.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Alimentación de los Alevines</h3>
      <p>Los alevines de guppy nacen con un hambre voraz. Puedes alimentarlos con comida comercial para alevines pulverizada, artemia recién eclosionada (el mejor alimento para crecimiento rápido) o incluso yema de huevo cocida diluida en agua en cantidades mínimas.</p>
      
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 text-sm my-6">
        <h4 class="font-bold text-green-900 mb-4">📅 Calendario de Crecimiento de Alevines</h4>
        <ul class="list-none space-y-3 text-slate-700">
          <li><strong class="text-green-900">Día 1-7:</strong> Alimentar 4-5 veces al día con micro-porciones. Tamaño: 2-3 mm. Usar alimento pulverizado o infusorios.</li>
          <li><strong class="text-green-900">Semana 2-3:</strong> Reducir a 3 tomas diarias. Comenzar con artemia nauplii. Los alevines alcanzan 5-8 mm.</li>
          <li><strong class="text-green-900">Semana 4-6:</strong> Los machos empiezan a mostrar color. Separar por sexo si quieres controlar la cría.</li>
          <li><strong class="text-green-900">Mes 2-3:</strong> Los machos desarrollan colores completos y gonopodio visible. Las hembras alcanzan madurez sexual.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Control de Población</h3>
      <div class="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg my-6">
        <p class="text-amber-900 text-sm mb-4"><strong>El problema más común:</strong> Los guppys se reproducen tan rápido que pueden sobrecargar un acuario en cuestión de semanas. Un solo trío (1 macho + 2 hembras) puede convertirse en más de 300 peces en 6 meses si no se controla.</p>
        <p class="font-bold text-amber-900 mb-2">Estrategias de control:</p>
        <ul class="list-disc pl-4 space-y-2 text-sm text-amber-800">
          <li><strong>Separar sexos</strong> en acuarios diferentes (la solución más efectiva).</li>
          <li><strong>Mantener peces que coman alevines</strong> (como Bettas hembra, Pez Ángel o Gouramis).</li>
          <li><strong>Donar o intercambiar</strong> los excedentes con tiendas locales de acuariofilia o en comunidades online.</li>
          <li><strong>Reducir la temperatura</strong> a 23-24°C para disminuir la frecuencia reproductiva.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💧 Parámetros Ideales del Agua</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Temperatura</p>
          <p class="text-xl font-black text-blue-900">24-28°C</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">pH</p>
          <p class="text-xl font-black text-blue-900">6.8-7.8</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">GH</p>
          <p class="text-xl font-black text-blue-900">8-12 dGH</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Volumen Min.</p>
          <p class="text-xl font-black text-blue-900">40 litros</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🏥 Enfermedades Comunes en Guppys</h3>
      <div class="space-y-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Cola de Aguja (Fin Rot)</h4>
          <p class="text-sm text-red-800">Las aletas se ven deshilachadas, con bordes blancos o rojos. Causa principal: mala calidad del agua (amoniaco o nitritos elevados). Tratamiento: cambios de agua del 30% diarios + antibacteriano como Kanaplex.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Enfermedad del Guppy (GBD)</h4>
          <p class="text-sm text-red-800">Exclusiva de los guppys. Los peces se frotan contra objetos, pierden color y pueden presentar llagas. Es una micobacteriosis incurable y altamente contagiosa. Los peces afectados deben aislarse inmediatamente.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Columna Curva (Escoliosis)</h4>
          <p class="text-sm text-red-800">Puede ser genética (por consanguinidad) o causada por tuberculosis acuática (<i>Mycobacterium marinum</i>). Si ves varios peces con la columna curva, revisa tu programa de cría y no reproduzcas esos ejemplares.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Guppys</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Los guppys pueden vivir con bettas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Es arriesgado. Los bettas machos suelen atacar a los guppys machos porque confunden sus colas coloridas con otro betta rival. Si intentas esta combinación, usa solo guppys hembra y un acuario de mínimo 60 litros con muchas plantas.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Por qué mis guppys machos pelean entre sí?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Los machos compiten por las hembras y establecen jerarquías. Si tienes pocos machos (2-3), uno será acosado constantemente. La solución es tener un grupo de 5+ machos para dispersar la agresión, o mantener solo machos en un acuario sin hembras.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cuánto viven los guppys?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">La esperanza de vida promedio es de 1.5-3 años en condiciones óptimas. Los guppys de tiendas tienden a vivir menos (1-2 años) debido al estrés del transporte y posible consanguinidad. Los criados en casa con buena genética pueden superar los 3 años.</p>
        </div>
      </div>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">🎯 Consejo Pro del Criador</h4>
        <p class="text-blue-100 leading-relaxed italic">"Si quieres guppys realmente espectaculares, la clave está en la selección. No reproduzcas todos los alevines: elige solo los 5-10 machos con los mejores colores y patrones de cada camada. En 3-4 generaciones de selección rigurosa, verás una mejora dramática en la calidad de tus líneas."</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://seriouslyfish.com" target="_blank">SeriouslyFish.com - Poecilia reticulata profile</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Poecilia reticulata (Peters, 1859)</a></li>
          <li>Kempkes, M. & Staeck, W. - "Guppies: Everything About Purchase, Care, Nutrition, and Breeding" (Barron's, 2004)</li>
        </ul>
      </div>
    `
  },
  {
    id: 'ich',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    reviewer: {
      name: 'Auditoría Farmacológica y Bienestar Animal',
      role: 'Literatura veterinaria de referencia (Noga 2010, Francis-Floyd 2015)',
      date: '8 de noviembre, 2026'
    },
    editorialStatus: 'Protocolo veterinario y farmacológico verificado',
    title: 'Enfermedad de Punto Blanco (Ich)',
    tag: 'Urgente',
    tagColor: 'bg-red-100 text-red-700',
    readTime: '8 min',
    excerpt: 'Aprende a detectar y tratar el Ichthyophthirius multifiliis: ciclo del parásito, termoterapia segura, oxigenación y prevención en acuarios.',
    content: `
      <p>El 'Ich' es quizás la enfermedad más común y temida en acuarios tropicales. Es causada por el protozoo <i>Ichthyophthirius multifiliis</i>. Aunque parece una simple afección cutánea, es un parásito altamente complejo que utiliza al pez solo en una fase de su vida. Se estima que el Ich es responsable de más muertes de peces de acuario que cualquier otra enfermedad, y prácticamente todo acuarista lo enfrentará al menos una vez.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">🔬 El Ciclo de Vida del Parásito</h3>
      <p>Para combatirlo, debes entender que el medicamento solo funciona en una fase específica. Conocer el ciclo completo es la diferencia entre curar a tus peces o perderlos:</p>
      <div class="bg-red-50 border border-red-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-3 text-slate-700">
          <li><strong>Trofontes (Fase parasitaria):</strong> Los puntos blancos visibles en la piel del pez. Aquí el parásito está <strong>protegido bajo la epidermis</strong>; el medicamento no le hace absolutamente nada. Cada punto blanco visible es un parásito individual alimentándose del tejido de tu pez. Esta fase dura 3-7 días dependiendo de la temperatura.</li>
          <li><strong>Tomontes (Fase reproductiva):</strong> El parásito maduro cae al fondo y se encapsula en un quiste resistente. Dentro de este quiste, se divide por fisión binaria hasta producir <strong>entre 200 y 1,000 nuevos parásitos</strong>. Esta es la razón por la que la infección se multiplica exponencialmente – un solo punto blanco puede producir mil nuevos parásitos en 24-48 horas.</li>
          <li><strong>Terontes (Fase de nado libre):</strong> Los nuevos parásitos rompen el quiste y nadan activamente buscando un pez huésped. Tienen <strong>48 horas para encontrar un pez o morirán</strong>. <strong>Esta es la ÚNICA fase donde el medicamento es efectivo</strong>, y la razón por la que los tratamientos deben durar al menos 10-14 días.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">🌡️ Manejo Térmico y Aceleración del Ciclo (Termoterapia Controlada)</h3>
      <p>Acelerar el ciclo biológico del parásito permite acortar la ventana en que los peces están expuestos a re-infecciones. Si las especies del acuario lo toleran fisiológicamente, un incremento térmico gradual (no más de 1°C cada 2-3 horas hasta 28-30°C) acelera la salida de los tomontes y la liberación de terontes, acortando el tratamiento. Sin embargo, no debe aplicarse como receta universal.</p>
      <div class="bg-amber-50 border border-amber-100 rounded-xl p-6 text-sm my-6">
        <h4 class="font-bold text-amber-900 mb-3">⚠️ Consideraciones Fisiológicas Críticas:</h4>
        <ul class="list-disc pl-4 space-y-2 text-amber-800">
          <li><strong>Disminución de oxígeno disuelto:</strong> A 30°C el agua retiene significativamente menos O₂ mientras que el metabolismo y la demanda respiratoria del pez aumentan. Es <strong>obligatorio reforzar la aireación</strong> con difusores de aire y agitación superficial intensa durante todo el proceso.</li>
          <li><strong>Especies no tolerantes al calor:</strong> Peces adaptados a aguas frescas o templadas (como <i>Tanichthys albonubes</i>, Goldfish y diversas especies de <i>Corydoras</i> de aguas frescas como <i>C. paleatus</i>) sufren estrés metabólico severo e inmunodepresión por encima de 25-26°C. En estos peces no debe forzarse la termoterapia.</li>
          <li><strong>Compromiso branquial:</strong> Si los peces presentan infestación branquial severa o boqueo en superficie, la elevación térmica puede precipitar asfixia aguda. Prioriza oxigenación máxima y tratamiento farmacológico dirigido.</li>
          <li><strong>Duración del monitoreo:</strong> Mantén el régimen térmico y la observación durante al menos 3 a 5 días posteriores a la caída del último punto visible para asegurar la erradicación de terontes emergentes.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">💊 Protocolo de Tratamiento Paso a Paso</h3>
      <div class="border-l-4 border-blue-500 pl-6 space-y-6 my-6">
        <div>
          <h4 class="font-bold text-blue-900">Día 1: Diagnóstico y Preparación</h4>
          <p class="text-sm text-slate-700 mt-1">Confirma que son puntos de Ich (blancos uniformes, como granos de sal) y no Oodinium (puntos dorados). Retira el carbón activo del filtro – absorbe el medicamento. Haz un cambio de agua del 30%.</p>
        </div>
        <div>
          <h4 class="font-bold text-blue-900">Día 1-3: Primera Dosis</h4>
          <p class="text-sm text-slate-700 mt-1">Aplica el medicamento respetando estrictamente el prospecto y la posología aprobada por el fabricante. En formulaciones comerciales basadas en verde de malaquita y formalina (como Ich-X o eSHa EXIT), revisa las precauciones específicas por especie: no apliques reducciones arbitrarias de dosis (como 1/4 o 1/2) sin indicación técnica del fabricante, ya que concentraciones subterapéuticas resultan ineficaces contra los terontes y prolongan la toxicidad. Proporciona aireación continua vigorosa, pues el formol consume oxígeno disuelto en el agua.</p>
        </div>
        <div>
          <h4 class="font-bold text-blue-900">Día 3-5: Punto Crítico</h4>
          <p class="text-sm text-slate-700 mt-1">Es normal que los puntos AUMENTEN los primeros días. Esto significa que los parásitos que estaban en fase de quiste están liberando terontes. No te alarmes, es señal de que el tratamiento está forzando el ciclo.</p>
        </div>
        <div>
          <h4 class="font-bold text-blue-900">Día 5-10: Reducción</h4>
          <p class="text-sm text-slate-700 mt-1">Los puntos empiezan a desaparecer. Haz cambios de agua del 25% cada 48 horas antes de re-dosificar. NO DEJES DE TRATAR porque los puntos desaparecieron – los quistes en el fondo siguen generando nuevos parásitos.</p>
        </div>
        <div>
          <h4 class="font-bold text-blue-900">Día 10-14: Seguimiento</h4>
          <p class="text-sm text-slate-700 mt-1">Continúa el tratamiento 3-5 días después del último punto visible. Esto asegura eliminar la última generación de parásitos. Restaura el carbón activo al filtro cuando termines.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">🧂 Tratamiento Coadyuvante: Sal de Acuario (NaCl)</h3>
      <p>El cloruro de sodio (sal de acuario pura, libre de yodo y antiapelmazantes) es un recurso coadyuvante documentado en la medicina de peces ornamentales, pero su aplicación debe considerar la fisiología de cada especie:</p>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 text-sm my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong>Concentración y mecanismo:</strong> En concentraciones terapéuticas moderadas (2 a 3 g/L), la sal altera la osmorregulación de los terontes libres y reduce el estrés osmótico en el pez huésped al compensar la pérdida de iones a través del epitelio dañado por los trofontes. Debe disolverse previamente y añadirse de forma escalonada en un periodo de 24 horas.</li>
          <li><strong>Tolerancia diferencial por especie:</strong> Especies eurihalinas o adaptadas a aguas duras (como vivíparos y ciertos cíclidos) toleran bien estas concentraciones. Por el contrario, peces originarios de aguas negras muy blandas y ácidas (como tetras amazónicos delicados) y especies bentónicas con barbillones sensoriales expuestos requieren extrema precaución y concentraciones más bajas (1 g/L) o tratamientos alternativos.</li>
          <li><strong>Incompatibilidad vegetal:</strong> La mayoría de plantas naturales acuáticas sufren plasmólisis y clorosis severa ante salinidades superiores a 1-2 g/L. Si se opta por salinidad terapéutica, es preferible realizarla en acuario hospital sin vegetación delicada.</li>
          <li><strong>Retirada gradual:</strong> Una vez superado el cuadro clínico, elimina la salinidad progresivamente mediante cambios de agua parciales del 20-25% a lo largo de varios días para evitar choques osmóticos inversos.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Consideraciones de Sensibilidad y Tolerancia por Grupo</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2 text-sm uppercase tracking-widest">✅ Buena Tolerancia Farmacológica</h4>
          <p class="text-sm text-green-800">Poecílidos (Guppys, Mollys, Platys), Ciprínidos resistentes (Barbos, Danios) y la mayoría de cíclidos. Suelen tolerar las pautas estándar de formulaciones comerciales de verde de malaquita/formalina y concentraciones terapéuticas de sal.</p>
        </div>
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2 text-sm uppercase tracking-widest">⚠️ Especies con Sensibilidad Documentada</h4>
          <p class="text-sm text-amber-800">Tetras pequeños (Neón, Cardenal), Bettas, Gouramis y Rasboras de talla reducida. Sigue la posología indicada por el fabricante para especies sensibles; evita subdosificaciones no respaldadas que prolonguen la infección. Monitorea estrechamente la frecuencia respiratoria y la flotabilidad durante las primeras 12 horas.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2 text-sm uppercase tracking-widest">❌ Invertebrados y Siluriformes / Cobítidos</h4>
          <p class="text-sm text-red-800"><strong>Invertebrados (Gambas y Caracoles):</strong> No toleran parasiticidas basados en verde de malaquita, cobre ni formalina; deben retirarse antes de tratar o tratar a los peces en tanque hospital. <strong>Silúridos (Corydoras, Loricáridos) y Botias:</strong> Poseen absorción dérmica y branquial diferenciada; verifica siempre en el prospecto del medicamento si la formulación específica es apta para siluriformes antes de aplicarla. No emplees formulaciones con cobre libre y asegura oxigenación suplementaria vigorosa.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🛡️ Lista de Prevención</h3>
      <div class="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-sm my-6">
        <ul class="space-y-3 text-indigo-800">
          <li>✅ <strong>Cuarentena SIEMPRE:</strong> Todo pez nuevo va a un tanque de cuarentena 2-3 semanas antes de pasar al acuario principal.</li>
          <li>✅ <strong>Lava las plantas nuevas:</strong> Sumergir 5 minutos en solución de agua con lejía al 5% (1 parte lejía, 19 partes agua), luego enjuagar con agua limpia.</li>
          <li>✅ <strong>No compartas equipos:</strong> Red, sifón y tuberías entre acuarios diferentes pueden transferir el parásito si no se desinfectan.</li>
          <li>✅ <strong>Mantén la temperatura estable:</strong> El Ich se activa frecuentemente cuando hay fluctuaciones de temperatura mayores a 2°C en 24 horas.</li>
          <li>✅ <strong>Reduce el estrés:</strong> Peces estresados (por hacinamiento, agresión o mala calidad del agua) son mucho más susceptibles. Un pez con sistema inmune fuerte puede resistir infecciones leves.</li>
        </ul>
      </div>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">Consejo Pro: Prevención</h4>
        <p class="text-blue-100 leading-relaxed italic">"El Ich no aparece por arte de magia. Casi siempre entra por una planta nueva o un pez no cuarentenado. Lavar las plantas con una solución ligera de lejía o permanganato de potasio puede salvar tu acuario entero. Un buen acuarista nunca mete nada al acuario sin antes pasar por cuarentena."</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre el Ich</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puede volver el Ich después de curarlo?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, los peces curados NO desarrollan inmunidad significativa. Si introduces un nuevo pez infectado o una planta contaminada, la infección puede regresar. La prevención mediante cuarentena es la única protección real a largo plazo.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo tratar el Ich sin medicamentos químicos?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">El manejo térmico gradual combinado con salinidad controlada (NaCl) puede resultar eficaz como alternativa coadyuvante en fases muy iniciales, exclusivamente en especies con adaptación fisiológica comprobada a temperaturas elevadas y aguas duras (como vivíparos y cíclidos seleccionados). No obstante, en peces de aguas frescas, siluriformes o cuando la infección ya ha producido proliferación visible de trofontes en branquias y aletas, este método resulta insuficiente y conlleva riesgo de estrés osmótico y anoxia. En tales situaciones, el estándar veterinario exige recurrir a un tratamiento antiparasitario homologado en tanque hospital con fuerte oxigenación.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Por qué aparecen más puntos después de empezar el tratamiento?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">No te preocupes, esto es NORMAL. Los parásitos que estaban en su fase de quiste (invisibles en el fondo) están completando su ciclo y reinfectando a los peces. El medicamento los eliminará en la fase de nado libre. Continúa el tratamiento mínimo 14 días.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El Ich puede infectar a los humanos?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">No. <i>Ichthyophthirius multifiliis</i> es un parásito exclusivo de peces de agua dulce y no puede sobrevivir en humanos. Sin embargo, siempre lávate las manos después de manipular agua del acuario como buena práctica higiénica general.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Ichthyophthirius multifiliis Lifecycle</a></li>
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping - Treatments for Ich</a></li>
          <li>Noga, E.J. - "Fish Disease: Diagnosis and Treatment" (Wiley-Blackwell, 2010)</li>
          <li><a href="/diagnostico">Pezcode Diagnóstico Pro - Herramienta de Diagnóstico</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'plantado',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de requerimientos lumínicos y sustratos',
    title: 'Acuario Plantado: Guía para Principiantes',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '15 min',
    excerpt: 'Descubre las bases del acuario plantado y aquascaping: requerimientos lumínicos, sustrato nutritivo, inyección de CO2 y fertilización básica.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌿 Plantas para Principiantes (Sin CO2)</h3>
      <p>No necesitas CO2 presurizado ni sustrato nutritivo para empezar. Estas plantas crecen en luz media-baja y se alimentan del agua:</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Anubias</h4>
          <p class="text-sm text-green-800">Crece sobre madera y rocas (NO enterrar el rizoma). Prácticamente indestructible. Luz baja. Crecimiento lento pero constante.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Helecho de Java</h4>
          <p class="text-sm text-green-800">Se ata a decoración con hilo. No necesita sustrato nutritivo. Tolera sombra completa. Ideal para acuarios con cíclidos.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Musgo de Java</h4>
          <p class="text-sm text-green-800">Tapiza cualquier superficie. Refugio perfecto para alevines. Se reproduce solo. Compatible con casi cualquier setup.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Vallisneria</h4>
          <p class="text-sm text-green-800">Planta de fondo que crece como césped vertical. Se reproduce por estolones rápidamente. Alta resistencia.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📅 Rutina Semanal Recomendada</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <ul class="space-y-3 text-sm text-slate-700">
          <li><strong class="text-slate-900">Lunes:</strong> Dosis de macronutrientes (NPK). Verificar Drop Checker.</li>
          <li><strong class="text-slate-900">Miércoles:</strong> Dosis de micronutrientes (Hierro + trace elements). Inspeccionar plantas para algas.</li>
          <li><strong class="text-slate-900">Viernes:</strong> Dosis de macronutrientes (NPK). Podar plantas que toquen la superficie.</li>
          <li><strong class="text-slate-900">Domingo:</strong> Cambio de agua del 50%. Limpiar vidrios. Aspirar detritos del sustrato. Reset del sistema.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🦠 Guía de Algas Comunes</h3>
      <div class="space-y-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Algas Verdes Filamentosas ("Pelo")</h4>
          <p class="text-sm text-red-800"><strong>Causa:</strong> Exceso de luz + deficiencia de CO2 o nutrientes. <strong>Solución:</strong> Reduce el fotoperiodo a 6 horas, aumenta CO2, asegura que los macronutrientes estén balanceados. Retirar manualmente con un cepillo de dientes.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Algas Diatomeas (Marrón en vidrios)</h4>
          <p class="text-sm text-red-800"><strong>Causa:</strong> Normal en acuarios nuevos (primeras 4-8 semanas). Los silicatos del sustrato nuevo las alimentan. <strong>Solución:</strong> Se resuelven solas con el tiempo. Un caracol Neritina o un grupo de Otocinclus las eliminan rápidamente.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Algas BBA (Black Beard Algae)</h4>
          <p class="text-sm text-red-800"><strong>Causa:</strong> CO2 inestable (fluctuaciones durante el día). <strong>Solución:</strong> Estabilizar la inyección de CO2. Tratar plantas afectadas con agua oxigenada al 3% usando una jeringa directamente sobre el alga.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Acuarios Plantados</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo tener plantas sin CO2?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Absolutamente sí. Plantas como Anubias, Helecho de Java, Musgo de Java, Vallisneria y Cryptocorynes crecen perfectamente sin CO2 añadido. La clave es usar luz baja-media y no esperar un crecimiento tan rápido como en un sistema con CO2.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El CO2 casero (DIY) funciona?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, usando levadura + azúcar + agua puedes generar CO2 de forma económica. Sin embargo, la producción es inconsistente (varía con la temperatura) y no se puede regular fácilmente. Para acuarios pequeños (hasta 60L) puede ser suficiente, pero para tanques grandes es mejor invertir en un sistema presurizado.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cuántas horas de luz necesitan las plantas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Entre 6-8 horas de luz al día es lo ideal. Más de 8 horas promueve algas sin beneficiar a las plantas. Usa un temporizador automático para mantener un fotoperiodo constante. La consistencia es más importante que la duración.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.tropica.com" target="_blank">Tropica.com - Complete Plant Care & Layouts</a></li>
          <li><a href="https://barrreport.com" target="_blank">The Barr Report - Estimative Index Fertilization</a></li>
          <li>Amano, T. - "Nature Aquarium World" (T.F.H. Publications, 1996)</li>
          <li>Walstad, D. - "Ecology of the Planted Aquarium" (Echinodorus Publishing, 2003)</li>
          <li><a href="/calculadoras">Pezcode - Calculadora de Fertilizantes NPK</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'filtracion',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de cálculo de caudales y medios biológicos',
    title: 'La Ciencia de la Filtración Acuática',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '12 min',
    excerpt: 'Filtración mecánica, biológica y química en acuarios: cálculo de caudal por hora, material poroso cerámico y mantenimiento sin alterar bacterias.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🔬 Comparativa de Materiales Filtrantes Biológicos</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Material</span>
            <span>Superficie (m²/L)</span>
            <span>Ideal para</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Canutillos cerámicos</span>
            <span>~250-400</span>
            <span>Filtros externos estándar</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Bio-balls (plástico)</span>
            <span>~100-200</span>
            <span>Sumps y filtros de goteo</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Piedra pómez/Lava</span>
            <span>~300-500</span>
            <span>Filtros grandes, económico</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Siporax / Matrix</span>
            <span>~500-1000+</span>
            <span>Alta carga biológica, profesional</span>
          </div>
        </div>
        <p class="text-xs text-slate-500 mt-4 italic">* La superficie porosa es donde viven las bacterias. A mayor superficie, mayor capacidad de procesamiento de amoníaco y nitritos.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌊 Filtración por Sump (Sistema Profesional)</h3>
      <p>Para acuarios grandes (+200L) o sistemas con altísima carga biológica (cíclidos africanos, por ejemplo), el sump es el rey. Consiste en un segundo tanque debajo del acuario principal donde se alojan todos los materiales filtrantes, el calentador y otros equipos. Ventajas: enorme volumen de agua total, fácil mantenimiento sin meter las manos en el acuario principal, y la posibilidad de esconder todo el equipo técnico. Inconveniente: requiere perforar el acuario o usar un rebosadero externo.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Señales de un Filtro Sobrecargado</h3>
      <div class="bg-amber-50 border border-amber-100 rounded-xl p-6 my-6">
        <ul class="space-y-3 text-sm text-amber-800">
          <li>🔴 <strong>Agua turbia persistente</strong> que no mejora con cambios de agua → El filtro no puede procesando los desechos.</li>
          <li>🔴 <strong>Amoniaco o nitritos detectables</strong> en un acuario ya ciclado → La colonia bacteriana está desbordada.</li>
          <li>🔴 <strong>Flujo reducido</strong> notable → Las esponjas mecánicas están obstruidas y necesitan limpieza.</li>
          <li>🔴 <strong>Olores desagradables</strong> provenientes del filtro → Hay zonas anaeróbicas produciendo gases de sulfuro.</li>
        </ul>
        <p class="text-sm text-amber-900 font-bold mt-4">Solución: Limpia el material mecánico, verifica que el caudal sea al menos 5x el volumen del acuario por hora, y considera agregar un segundo filtro si la carga biológica superó la capacidad del actual.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Filtración</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar dos filtros a la vez?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Absolutamente sí, y es recomendable para acuarios de +100L. Usar dos filtros te da redundancia: si uno falla, el otro mantiene la colonia viva. También puedes limpiar uno cada vez, sin perder nunca toda tu población bacteriana.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cada cuánto debo cambiar los materiales del filtro?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">El material biológico (canutillos, piedra pómez) dura años – solo necesita enjuagarse. Las esponjas mecánicas se cambian cuando ya no recuperan su forma. El carbón activo se agota en 3-4 semanas y debe reemplazarse o retirarse.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El filtro debe estar encendido 24/7?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, SIEMPRE. Las bacterias nitrificantes necesitan flujo constante de agua oxigenada. Apagar el filtro por más de 4-6 horas puede causar la muerte de la colonia bacteriana y un pico letal de amoníaco cuando lo enciendas de nuevo.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.eheim.com" target="_blank">EHEIM Technology - Guide to aquarium filtration</a></li>
          <li><a href="https://www.fluvalaquatics.com" target="_blank">Fluval Aquatics - Understanding Biological Filtration</a></li>
          <li>Adey, W.H. & Loveland, K. - "Dynamic Aquaria: Building and Restoring Living Ecosystems" (Academic Press, 2007)</li>
          <li><a href="/calculadoras">Calculadora Pezcode - Caudal necesario</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'nutricion',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión nutricional de perfiles tróficos',
    title: 'Nutrición Acuática: Qué comen tus peces',
    tag: 'Salud',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '8 min',
    excerpt: 'Alimentación completa para peces de acuario: comida viva, congelada, papillas caseras, microgránulos y requerimientos carnívoros u herbívoros.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📅 Frecuencia y Cantidad Correcta</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm my-6">
        <p class="font-bold text-blue-900 mb-4">Reglas universales de alimentación:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong>Cantidad:</strong> Solo lo que los peces puedan consumir en 2-3 minutos. Si queda comida flotando o en el fondo después de 5 minutos, estás dando demasiado.</li>
          <li><strong>Frecuencia adultos:</strong> 1-2 veces al día es suficiente para la mayoría de especies. Los peces pueden ayunar 1-2 días sin problema – de hecho, un "día de ayuno" semanal es beneficioso para su sistema digestivo.</li>
          <li><strong>Frecuencia alevines:</strong> 4-5 veces al día en micro-porciones. Los alevines tienen un metabolismo ultra-rápido y necesitan alimentación constante para crecer.</li>
          <li><strong>Variedad:</strong> Alterna entre alimento seco, congelado y vivo durante la semana. La monotonía nutricional causa deficiencias vitamínicas.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🧪 Deficiencias Nutricionales: Cómo Detectarlas</h3>
      <div class="space-y-4 my-6">
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">Pérdida de Color</h4>
          <p class="text-sm text-amber-800"><strong>Causa probable:</strong> Falta de carotenoides y astaxantina en la dieta. <strong>Solución:</strong> Incluir artemia, espirulina, o alimentos especializados en realce de color que contengan astaxantina natural.</p>
        </div>
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">Aletas Deshilachadas sin Infección</h4>
          <p class="text-sm text-amber-800"><strong>Causa probable:</strong> Deficiencia de vitamina C. <strong>Solución:</strong> Los alimentos frescos (calabacín, espinaca hervida, guisantes sin piel) son ricos en vitamina C. El alimento seco pierde esta vitamina con el tiempo.</p>
        </div>
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">Crecimiento Lento en Alevines</h4>
          <p class="text-sm text-amber-800"><strong>Causa probable:</strong> Proteína insuficiente. <strong>Solución:</strong> Los alevines necesitan al menos 50% de proteína en su dieta. La artemia recién eclosionada (nauplii) es el gold standard para crecimiento rápido.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🍳 Recetas Caseras para Peces</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Papilla Omnívora</h4>
          <p class="text-sm text-green-800">Mezcla en licuadora: 100g gambas peladas + 50g espinaca hervida + 50g guisantes sin piel + 1 diente de ajo + gelatina sin sabor. Vierte en una bolsa zip, aplana y congela. Rompe trozos pequeños para alimentar.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Papilla para Herbívoros</h4>
          <p class="text-sm text-green-800">100g calabacín + 50g espirulina en polvo + 50g espinaca + 30g alga nori + gelatina. Los Ancistrus, Plecos y cíclidos vegetarianos la devoran. El ajo actúa como antiparasitario natural.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🦐 Guía de Alimento Vivo</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Organismo</span>
            <span>Contenido Proteico</span>
            <span>Ideal para</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Artemia nauplii</span>
            <span>60%</span>
            <span>Alevines, reproducción</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Daphnia</span>
            <span>45%</span>
            <span>Peces pequeños, laxante natural</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Tubifex</span>
            <span>55%</span>
            <span>Peces de fondo (riesgo parásitos)</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Larva de mosquito</span>
            <span>48%</span>
            <span>Estimular reproducción</span>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Nutrición</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las escamas son un buen alimento?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Depende de la calidad. Las escamas baratas contienen mucho relleno (harina de trigo) y poca proteína real. Marcas premium como Sera, Hikari o New Life Spectrum tienen formulaciones mucho más completas. Aun así, las escamas nunca deben ser el 100% de la dieta.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo dar comida humana a mis peces?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Algunos alimentos sí: guisantes sin piel (excelente laxante para peces hinchados), calabacín hervido, espinaca, pepino y ajo crudo. NUNCA des pan, galletas, carne roja, queso o alimentos procesados – causan problemas digestivos graves y contaminan el agua.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El ajo realmente funciona como antiparasitario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, la alicina del ajo tiene propiedades antiparasitarias demostradas. Remojar el alimento seco en jugo de ajo fresco durante 10 minutos antes de alimentar es un tratamiento preventivo eficaz contra parásitos intestinales. También estimula el apetito en peces inapetentes.</p>
        </div>
      </div>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase - Trophic ecology of freshwater fishes</a></li>
          <li>Lim, L.C. & Webster, C.D. - "Nutrition and Fish Health" (CRC Press, 2006)</li>
          <li><a href="/peces">Peces de Pezcode – Consulta la dieta de cada especie</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'quimica',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión técnica de tampones carbonatados y conductividad',
    title: 'Química del Agua: pH, kH y gH',
    tag: 'Especialista',
    tagColor: 'bg-orange-100 text-orange-700',
    readTime: '15 min',
    excerpt: 'Aprende cómo interactúan el pH, la dureza de carbonatos (kH) y la dureza general (gH) para mantener la estabilidad osmótica de tus peces.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💧 TDS (Sólidos Disueltos Totales)</h3>
      <p>El TDS mide la cantidad total de sustancias disueltas en el agua (minerales, sales, metales). Se mide en ppm (partes por millón) con un medidor digital económico. Es especialmente útil para mantener gambas, donde el TDS ideal está entre 150-250 ppm para Neocaridinas.</p>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm my-6">
        <p class="font-bold text-blue-900 mb-4">Rangos típicos de TDS:</p>
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong>0-50 ppm:</strong> Agua de ósmosis pura. Necesita remineralización antes de usar.</li>
          <li><strong>100-200 ppm:</strong> Ideal para peces de aguas blandas (tetras, discos, rasboras).</li>
          <li><strong>200-400 ppm:</strong> Adecuado para vivíparos (guppys, mollys, platys) y cíclidos centroamericanos.</li>
          <li><strong>400+ ppm:</strong> Solo para cíclidos africanos del lago Malawi/Tanganica.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🔬 Escala Visual de Dureza del Agua</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Muy Blanda</p>
          <p class="text-lg font-black text-blue-900">0-4 dGH</p>
          <p class="text-xs text-blue-700 mt-1">Discos, Tetras, Rasboras</p>
        </div>
        <div class="bg-green-50 p-4 rounded-xl text-center border border-green-100">
          <p class="text-xs font-black text-green-600 uppercase tracking-widest mb-1">Blanda</p>
          <p class="text-lg font-black text-green-900">4-8 dGH</p>
          <p class="text-xs text-green-700 mt-1">Escalares, Bettas, Corydoras</p>
        </div>
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Media</p>
          <p class="text-lg font-black text-amber-900">8-12 dGH</p>
          <p class="text-xs text-amber-700 mt-1">Guppys, Mollys, Platys</p>
        </div>
        <div class="bg-red-50 p-4 rounded-xl text-center border border-red-100">
          <p class="text-xs font-black text-red-600 uppercase tracking-widest mb-1">Dura</p>
          <p class="text-lg font-black text-red-900">12+ dGH</p>
          <p class="text-xs text-red-700 mt-1">Cíclidos africanos</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📋 Protocolo de Testing Semanal</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <ol class="list-decimal pl-5 space-y-3 text-sm text-slate-700">
          <li><strong>Amoniaco (NH3):</strong> Debe ser SIEMPRE 0 ppm. Cualquier lectura indica un problema grave de filtración.</li>
          <li><strong>Nitritos (NO2):</strong> Debe ser SIEMPRE 0 ppm. Si detectas nitritos en un acuario ciclado, el filtro está sobrecargado.</li>
          <li><strong>Nitratos (NO3):</strong> Mantener por debajo de 20 ppm con cambios de agua regulares. Hasta 40 ppm es tolerable para peces resistentes.</li>
          <li><strong>pH:</strong> Verificar que se mantiene estable (±0.2) entre mediciones. La estabilidad importa más que el número exacto.</li>
          <li><strong>kH:</strong> Verificar mensualmente. Si baja de 3 dGH, el pH puede desplomarse sin aviso (crash ácido).</li>
        </ol>
        <p class="text-xs text-slate-500 mt-4 italic">💡 Tip: Los tests líquidos (API Master Kit) son mucho más precisos que las tiras. La inversión vale cada centavo.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Errores Comunes con la Química</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ "Perseguir el pH"</h4>
          <p class="text-sm text-red-800">Usar productos químicos para subir/bajar el pH constantemente causa oscilaciones que estresan a los peces más que un pH "incorrecto" pero estable.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ Cambios de agua masivos</h4>
          <p class="text-sm text-red-800">Cambiar más del 50% del agua de una vez puede causar un shock osmótico. Los cambios deben ser graduales (20-30% máximo) a menos que sea una emergencia.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Química del Agua</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar agua embotellada para mi acuario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, pero verifica los parámetros en la etiqueta. Muchas aguas embotelladas tienen gH y pH muy diferentes al agua del grifo. Para volúmenes grandes es costoso e impráctico. La mejor opción a largo plazo es un equipo de ósmosis inversa doméstico.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las hojas de almendro realmente bajan el pH?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, las hojas de Terminalia catappa liberan taninos (ácidos húmicos y fúlvicos) que acidifican ligeramente el agua y la tiñen de ámbar. Además, tienen propiedades antibacterianas y antifúngicas. Son muy apreciadas para acuarios de Bettas, Discos y Tetras.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Qué hago si mi agua del grifo tiene cloro?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Usa SIEMPRE un acondicionador (Seachem Prime, API Tap Water Conditioner, etc.) que neutralice cloro y cloraminas. Dejar el agua reposar 24h elimina el cloro libre pero NO las cloraminas, que son más estables y tóxicas.</p>
        </div>
      </div>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.fluvalaquatics.com" target="_blank">Fluval Care - Water Chemistry Basics</a></li>
          <li>Boyd, C.E. - "Water Quality in Ponds for Aquaculture" (Auburn University, 1998)</li>
          <li><a href="/glosario">Glosario Pezcode - Definiciones de parámetros</a></li>
          <li><a href="/calculadoras">Calculadora Pezcode - Calculadora de Agua</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'enfermedades',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    reviewer: {
      name: 'Auditoría Farmacológica y Bienestar Animal',
      role: 'Literatura veterinaria de referencia (Noga 2010)',
      date: '8 de noviembre, 2026'
    },
    editorialStatus: 'Protocolo veterinario y farmacológico verificado',
    title: 'Guía de Enfermedades y Salud Acuática',
    tag: 'Urgente',
    tagColor: 'bg-rose-100 text-rose-700',
    readTime: '15 min',
    excerpt: 'Identifica y trata a tiempo podredumbre de aletas, hongos saprolegnia, hidropesía y parásitos comunes mediante observación y cuarentena.',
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
          <p class="text-sm text-slate-600">Es un recurso tradicional documentado en medicina acuícola que apoya la osmorregulación en especies adaptadas a aguas de dureza media o alta (como vivíparos) y puede utilizarse en concentraciones bajas (1 g/L) para mitigar la toxicidad por nitritos al competir por los mecanismos de absorción branquial. <strong>Precaución de bienestar animal:</strong> La tolerancia a la salinidad varía notablemente según el origen biológico y la anatomía dérmica. Siluriformes (como <i>Corydoras</i> y loricáridos) y peces de aguas muy blandas tienen una capacidad osmorreguladora limitada ante concentraciones salinas prolongadas; dosis elevadas o baños agresivos pueden alterar su mucus protector. En estas especies, su empleo debe limitarse a concentraciones mínimas controladas o sustituirse por mejoras en la calidad del agua y tratamientos específicos.</p>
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🔍 Guía Visual de Identificación de Enfermedades</h3>
      <div class="space-y-4 my-6">
        <div class="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Puntos Blancos (como sal)</h4>
          <p class="text-sm text-slate-600"><strong>Diagnóstico:</strong> Ich (<i>Ichthyophthirius multifiliis</i>). <strong>Tratamiento:</strong> Tratamiento antiparasitario homologado (formulaciones específicas de verde de malaquita/formalina según indicaciones del fabricante), acompañado de oxigenación forzada suplementaria y ajuste térmico gradual adaptado a la tolerancia de las especies presentes. <a href="/aprende/ich" class="text-blue-600 underline">Ver guía completa →</a></p>
        </div>
        <div class="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Aletas deshilachadas o con bordes blancos/rojos</h4>
          <p class="text-sm text-slate-600"><strong>Diagnóstico:</strong> Podredumbre de aletas (Fin Rot), causada por bacterias Aeromonas o Pseudomonas. <strong>Tratamiento:</strong> Cambios de agua del 30% diarios + antibacteriano (Kanaplex o Furan-2). Si se detecta temprano, solo mejorar la calidad del agua puede curarlo.</p>
        </div>
        <div class="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Parches blancos algodonosos</h4>
          <p class="text-sm text-slate-600"><strong>Diagnóstico:</strong> Hongo (Saprolegnia). Aparece en heridas o zonas de piel dañada. <strong>Tratamiento:</strong> Antifúngico (Pimafix o Azul de Metileno). Tratar la herida original que permitió la infección. La sal de acuario también ayuda.</p>
        </div>
        <div class="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Polvo dorado/velvet en la piel</h4>
          <p class="text-sm text-slate-600"><strong>Diagnóstico:</strong> Oodinium (Velvet Disease). Se distingue del Ich porque los puntos son mucho más finos y dorados. <strong>Tratamiento:</strong> Oscuridad total + cobre (Cupramine) durante 10 días. El parásito necesita luz para fotosíntesis.</p>
        </div>
        <div class="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Escamas erizadas (apariencia de piña)</h4>
          <p class="text-sm text-slate-600"><strong>Diagnóstico:</strong> Hidropesía. Indica fallo renal o hepático avanzado. <strong>Pronóstico:</strong> Muy reservado. Si hay múltiples peces afectados, puede ser bacteriano (Aeromonas) – aislar inmediatamente. Si es un solo pez, el daño interno suele ser irreversible.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💊 Botiquín Esencial del Acuarista</h3>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <p class="font-bold text-green-900 mb-4">Productos que todo acuarista debería tener disponibles:</p>
        <ul class="list-disc pl-4 space-y-2 text-sm text-green-800">
          <li><strong>Seachem Prime:</strong> Acondicionador y neutralizador de emergencia de amoniaco/nitritos.</li>
          <li><strong>Sal de acuario (NaCl sin yodo):</strong> Anti-parásitos, reduce toxicidad de nitritos.</li>
          <li><strong>Ich-X o eSHa EXIT:</strong> Tratamiento específico contra Ich y parásitos externos.</li>
          <li><strong>Kanaplex (Kanamicina):</strong> Antibiótico de amplio espectro para infecciones bacterianas.</li>
          <li><strong>Azul de metileno:</strong> Antifúngico y anti-parásitos. También protege huevos durante la cría.</li>
          <li><strong>API Master Test Kit:</strong> Tests líquidos para NH3, NO2, NO3 y pH. Imprescindible para diagnóstico.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🏥 Cómo Configurar un Tanque Hospital</h3>
      <p>Un tanque hospital es tu herramienta más valiosa. No necesita ser bonito – necesita ser funcional:</p>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <ul class="space-y-3 text-sm text-slate-700">
          <li>✅ <strong>Tamaño:</strong> 20-30 litros es suficiente para la mayoría de peces.</li>
          <li>✅ <strong>Filtro:</strong> Un filtro de esponja pequeño (sin carbón activo, que absorbe medicamentos).</li>
          <li>✅ <strong>Calentador:</strong> Para mantener temperatura estable y poder aplicar termoterapia.</li>
          <li>✅ <strong>Sin sustrato:</strong> Fondo desnudo facilita la limpieza y permite ver las heces del pez enfermo.</li>
          <li>✅ <strong>Escondite:</strong> Un trozo de tubo PVC o maceta tumbada para que el pez se sienta seguro.</li>
          <li>✅ <strong>Sin luz intensa:</strong> Peces enfermos necesitan calma. Luz ambiental o tenue.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Enfermedades</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Debo medicar todo el acuario o solo el pez enfermo?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Depende de la enfermedad. Para parásitos como Ich (que tiene fase libre en el agua), debes tratar TODO el acuario. Para infecciones bacterianas localizadas (fin rot en un solo pez), es mejor aislar al enfermo en un tanque hospital para no afectar al filtro biológico del acuario principal.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Los antibióticos matan las bacterias del filtro?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, muchos antibióticos (especialmente Eritromicina) pueden dañar la colonia bacteriana del filtro biológico. Por eso es importante tratar en un tanque hospital siempre que sea posible. Si debes medicar el acuario principal, monitorea los niveles de amoniaco y nitritos durante y después del tratamiento.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Los peces pueden contagiar enfermedades a los humanos?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">La tuberculosis acuática (Mycobacterium marinum) puede causar "granuloma de acuarista" en humanos – una infección cutánea en las manos. Usa guantes si tienes heridas abiertas en las manos y siempre lávate después de manipular el acuario. No es común pero es real.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes y Referencias:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.sera.de" target="_blank">Sera Laboratory - Diagnostic and treatment guide</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Health management in aquaculture</a></li>
          <li>Noga, E.J. - "Fish Disease: Diagnosis and Treatment" (Wiley-Blackwell, 2010)</li>
          <li><a href="/diagnostico">Pezcode - Herramienta de Diagnóstico Interactivo</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'nano-acuarios',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de estabilidad biológica en volúmenes reducidos',
    title: 'Nano-Acuarios: El Reto de Menor Volumen',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '12 min',
    excerpt: 'Mantener un acuario de menos de 30 litros requiere máxima precisión: estabilidad química, selección de especies mini y prevención de picos.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📊 Tabla de Carga Biológica para Nano-Acuarios</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Volumen</span>
            <span>Opciones de Habitantes</span>
            <span>Biomasa Máxima</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">5-10L</span>
            <span>Solo gambas Neocaridinas (10-15)</span>
            <span>Muy baja</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">10-20L</span>
            <span>1 Betta ó 6 Boraras + gambas</span>
            <span>Baja</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">20-30L</span>
            <span>8-10 micro-peces + 5 gambas + 2 Neritinas</span>
            <span>Media-baja</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">30-40L</span>
            <span>12 tetras pequeños ó peces killifish + corydoras enanas</span>
            <span>Media</span>
          </div>
        </div>
        <p class="text-xs text-slate-500 mt-4 italic">* Estas son guías conservadoras. Con filtración extra y plantas vivas puedes ser ligeramente más flexible.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🔧 Equipamiento Esencial para Nanos</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Filtro de Esponja</h4>
          <p class="text-sm text-blue-800">El mejor filtro para nanos. No genera corriente excesiva, no aspira alevines ni gambas, y ofrece enorme superficie biológica para su tamaño. Funciona con un aireador.</p>
        </div>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Mini-Calentador Ajustable</h4>
          <p class="text-sm text-blue-800">NUNCA uses calentadores "preset" de 25°C en nanos – son imprecisos y pueden sobrecalentar volúmenes pequeños. Invierte en uno ajustable de 25-50W con termostato.</p>
        </div>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Termómetro Digital</h4>
          <p class="text-sm text-blue-800">En 10-20L, una variación de ±2°C es mucho más significativa que en un tanque grande. Monitorea constantemente.</p>
        </div>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Iluminación LED Pequeña</h4>
          <p class="text-sm text-blue-800">Pantallas como la Chihiros C-Series están diseñadas para nanos. Suficiente PAR para plantas fáciles sin promover algas.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌿 Aquascaping en Miniatura</h3>
      <p>El nano-aquascaping es un arte. Con tan poco espacio, cada centímetro cuenta. Algunos principios:</p>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <ul class="space-y-3 text-sm text-green-800">
          <li>✅ <strong>Regla de los tercios:</strong> Coloca el punto focal (roca o madera principal) en un tercio del acuario, no en el centro.</li>
          <li>✅ <strong>Profundidad:</strong> Usa sustrato más alto atrás y más bajo adelante para crear sensación de profundidad.</li>
          <li>✅ <strong>Plantas pequeñas:</strong> Bucephalandra, Anubias nana 'Petite', Musgo de Java, Monte Carlo son ideales.</li>
          <li>✅ <strong>Una sola pieza hardscape:</strong> En un nano, una roca o madera imponente tiene más impacto que muchas piezas pequeñas.</li>
          <li>✅ <strong>Escala:</strong> Evita plantas de tallo alto que dominen el acuario. Todo debe ser proporcional al volumen.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Errores Fatales en Nano-Acuarios</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ Goldfish en un nano</h4>
          <p class="text-sm text-red-800">Un Goldfish necesita MÍNIMO 75-100 litros y produce enormes cantidades de desechos. En un nano morirá en semanas.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ No usar tapa</h4>
          <p class="text-sm text-red-800">La evaporación en nanos es extrema. Puedes perder 1-2L por semana, concentrando minerales. Además, Bettas y gambas pueden saltar.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Nano-Acuarios</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Necesito un filtro en un nano?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, absolutamente. Aunque existen "tanques walstad" (solo plantas y sin filtro), requieren experiencia avanzada para funcionar. Para la mayoría de acuaristas, un filtro de esponja pequeño es imprescindible para la estabilidad del sistema.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Los nanos necesitan calentador?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Si mantienes peces tropicales (Bettas, Rasboras) sí, siempre. Los nano-acuarios pierden calor muy rápidamente por su alta relación superficie/volumen. Incluso en climas cálidos, la temperatura puede bajar 5°C durante la noche.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cuánto cuesta mantener un nano-acuario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Es el formato más económico del hobby. Un setup completo de calidad (tanque 20L + filtro esponja + calentador + LED + sustrato + plantas) puede montarse por $40-80 USD. El mantenimiento mensual (alimento, acondicionador) es mínimo: $5-10 USD.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.seriouslyfish.com" target="_blank">SeriouslyFish.com - Species Database</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Biological parameters</a></li>
          <li>Farmer, C. - "The Art of the Planted Aquarium" (TFH Publications, 2013)</li>
          <li><a href="/peces">Peces de Pezcode – Encuentra especies para tu nano</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'control-algas',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Estrategias de control biológico y fotoperiodo',
    title: 'Control de Algas: Estrategias Biológicas y Químicas',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '15 min',
    excerpt: 'Identifica y erradica algas en el acuario: equilibrio de fotoperiodo, control de nitratos y fosfatos, y control biológico con caracoles y peces.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚖️ Biológico vs Químico: ¿Cuál Usar?</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-green-50 p-6 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-3">✅ Control Biológico</h4>
          <ul class="text-sm text-green-800 space-y-2">
            <li><strong>Seguro</strong> para peces, plantas e invertebrados</li>
            <li><strong>Sostenible</strong> – los "aliados" trabajan 24/7</li>
            <li><strong>Preventivo</strong> – evitan futuras explosiones</li>
            <li><strong>Lento</strong> – puede tardar semanas en verse el efecto</li>
          </ul>
          <p class="text-xs text-green-700 mt-3 italic">Ideal: Mantenimiento preventivo y algas leves.</p>
        </div>
        <div class="bg-red-50 p-6 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-3">⚗️ Control Químico</h4>
          <ul class="text-sm text-red-800 space-y-2">
            <li><strong>Rápido</strong> – resultados en 3-7 días</li>
            <li><strong>Puede dañar</strong> invertebrados y plantas sensibles</li>
            <li><strong>Temporal</strong> – no soluciona la causa raíz</li>
            <li><strong>Altera</strong> el equilibrio biológico del filtro</li>
          </ul>
          <p class="text-xs text-red-700 mt-3 italic">Ideal: Emergencias y algas fuera de control.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🦐 El Equipo de Limpieza Ampliado</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Organismo</span>
            <span>Especialidad</span>
            <span>Cantidad / 100L</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Zorro Volador (SAE)</span>
            <span>Alga pincel (BBA)</span>
            <span>2-3 ejemplares</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Gambas Amano</span>
            <span>Alga filamentosa</span>
            <span>5-8 ejemplares</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Caracol Neritina</span>
            <span>Alga punto verde, vidrios</span>
            <span>2-4 ejemplares</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Otocinclus</span>
            <span>Diatomeas (marrón)</span>
            <span>4-6 ejemplares</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Plecostomus (Ancistrus)</span>
            <span>Alga verde general</span>
            <span>1 por cada 80-100L</span>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📋 Protocolo Anti-Algas Semanal</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 my-6">
        <ol class="list-decimal pl-5 space-y-3 text-sm text-slate-700">
          <li><strong>Lunes/Miércoles/Viernes:</strong> Verificar las horas de luz (máximo 8h). Ajustar el temporizador si es necesario.</li>
          <li><strong>Martes/Jueves:</strong> Verificar que el Drop Checker esté en verde (si usas CO2). Ajustar BPS si está amarillo o azul.</li>
          <li><strong>Domingo:</strong> Cambio de agua del 30-50%. Limpiar vidrios con rasqueta magnética. Podar hojas muertas o con algas.</li>
          <li><strong>Mensual:</strong> Revisar material filtrante. Evaluar si la población de "limpiadores biológicos" es suficiente.</li>
        </ol>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💡 El Método Siesta</h3>
      <p>Una técnica avanzada contra algas es la "Siesta": dividir el fotoperiodo en dos bloques (por ejemplo, 4 horas de luz - 4 horas de oscuridad - 4 horas de luz). Durante el descanso, las plantas siguen procesando CO2 pero las algas no pueden competir eficientemente con el reinicio. Los resultados son mixtos pero muchos acuaristas experimentados lo recomiendan como herramienta adicional.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Control de Algas</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las algas son necesariamente malas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">No siempre. Un poco de alga verde en las rocas y en el vidrio trasero es completamente normal e incluso indica un ecosistema saludable. Solo son problemáticas cuando crecen de forma descontrolada, cubriendo plantas y reduciendo la estética.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El agua oxigenada (H2O2) es segura contra algas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">En dosis bajas (1-2ml por cada 10L), el peróxido de hidrógeno al 3% puede usarse como tratamiento puntual contra algas BBA o cianobacterias. Aplica con una jeringa directamente sobre el alga con el filtro apagado. Espera 15 minutos y enciende el filtro. No es para uso diario.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las plantas de crecimiento rápido ayudan contra las algas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, tremendamente. Plantas flotantes (Salvinia, Pistia, Limnobium), Hygrophila y Rotala absorben nutrientes rápidamente, dejando menos "comida" disponible para las algas. Es la mejor estrategia preventiva a largo plazo.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.aquasabi.com" target="_blank">Aquasabi - Algae Guide</a></li>
          <li><a href="https://2hraquarist.com" target="_blank">The 2 Hour Aquarist - Dennis Wong</a></li>
          <li>Walstad, D. - "Ecology of the Planted Aquarium" (Echinodorus Publishing, 2003)</li>
          <li><a href="/aprende/plantado">Guía Pezcode - Acuario Plantado</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'aclimatacion-goteo',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Protocolo de prevención de choque osmótico',
    title: 'Aclimatación por Goteo: El Método Seguro',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '6 min',
    excerpt: 'Evita el shock osmótico y térmico al introducir peces y gambas: técnica paso a paso del goteo lento con tubo de aireador y llave reguladora.',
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

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🐟 Sensibilidad por Especie</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Especie</span>
            <span>Sensibilidad</span>
            <span>Método Recomendado</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Guppys, Platys, Mollys</span>
            <span>Baja</span>
            <span>Flotación 30 min suficiente</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Tetras, Escalares</span>
            <span>Media</span>
            <span>Goteo 45-60 min</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Discos, Ramirezi</span>
            <span>Alta</span>
            <span>Goteo 90-120 min mínimo</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Gambas (Neocaridinas)</span>
            <span>Muy Alta</span>
            <span>Goteo ultra-lento 2-3 horas</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Gambas Caridina (Crystal Red)</span>
            <span>Extrema</span>
            <span>Goteo 3+ horas. Sin excepciones.</span>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📋 Monitoreo Post-Aclimatación (48 hrs)</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 my-6">
        <p class="font-bold text-blue-900 mb-4">Las primeras 48 horas son críticas. Vigila estos indicadores:</p>
        <ul class="list-disc pl-4 space-y-2 text-sm text-slate-700">
          <li><strong>Hora 0-6:</strong> Es normal que el pez se esconda o se quede inmóvil. No forzar alimentación.</li>
          <li><strong>Hora 6-12:</strong> Debería empezar a explorar el acuario. Observa la respiración (branquias no deben estar aceleradas).</li>
          <li><strong>Hora 12-24:</strong> Primer intento de alimentación con una micro-porción. Si no come, no insistir.</li>
          <li><strong>Hora 24-48:</strong> El pez debería comer normalmente y nadar activamente. Si sigue letárgico, verifica los parámetros del agua.</li>
        </ul>
        <p class="text-xs text-blue-600 mt-3 italic">💡 Tip: Apaga la luz del acuario durante las primeras 4-6 horas después de introducir peces nuevos. La oscuridad reduce el estrés significativamente.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Errores Comunes en la Aclimatación</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">❌ Dejar la bolsa sellada demasiado tiempo</h4>
          <p class="text-sm text-amber-800">El oxígeno se agota y el CO2 + amoníaco se acumula. Si el viaje ha sido largo (+2 horas), abre la bolsa y airea el agua antes de comenzar la aclimatación.</p>
        </div>
        <div class="bg-amber-50 p-5 rounded-xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-2">❌ Encender luces durante la introducción</h4>
          <p class="text-sm text-amber-800">Los peces residentes ven al nuevo como intruso y pueden agredirlo. Con la luz apagada, la agresión territorial se reduce drásticamente.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Aclimatación</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo aclimatar varios peces a la vez?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, si vienen de la misma tienda y están en condiciones similares. Usa un cubo más grande. Si vienen de diferentes fuentes, aclimátalos por separado para evitar contaminación cruzada.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Qué hago si el pez llega con la bolsa muy caliente/fría?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Si la temperatura de la bolsa difiere más de 3-4°C del acuario, flota la bolsa cerrada durante 15-20 minutos ANTES de abrir y empezar el goteo. Esto iguala la temperatura gradualmente sin mezclar las aguas contaminadas.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Es necesaria la cuarentena después de aclimatar?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Idealmente sí. Un tanque de cuarentena de 2-3 semanas te protege contra enfermedades latentes (Ich puede tardar 7 días en manifestarse). Es la diferencia entre perder 1 pez y perder toda tu comunidad. <a href="/aprende/enfermedades" class="text-blue-600 underline">Ver protocolo de cuarentena →</a></p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping Magazine - Guides</a></li>
          <li>Andrews, C. et al. - "Manual of Fish Health" (Firefly Books, 2010)</li>
          <li><a href="/aprende/enfermedades">Guía Pezcode - Enfermedades y Salud Acuática</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'gambas-neocaridinas',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de parámetros TDS y muda en Neocaridina',
    title: 'Cuidado de Gambas: El Mundo de las Neocaridinas',
    tag: 'Especialista',
    tagColor: 'bg-orange-100 text-orange-700',
    readTime: '9 min',
    excerpt: 'Aprende a cuidar y reproducir gambas Neocaridina davidi: parámetros de dureza (gH/kH), muda segura, sustrato inerte y alimentación de crías.',
    content: `
      <p>Las gambas Neocaridinas son los invertebrados más populares del hobby. Su pequeño tamaño, colores vibrantes y facilidad de reproducción las hacen ideales para nano-acuarios.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Los Parámetros de Muda</h3>
      <p>A diferencia de los peces, las gambas crecen cambiando su exoesqueleto. Si los minerales (gH y kH) no son los correctos, la gamba puede morir durante el proceso de muda (el anillo blanco de la muerte). Las Neocaridinas prefieren gH entre 6 y 10, y kH entre 3 y 5.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Alimentación y Biofilm</h3>
      <p>Las gambas son pastadoras constantes. Se alimentan principalmente de biofilm (bacterias y algas microscópicas). Introducir hojas secas de Almendro Indio (Catappa) aporta taninos y promueve el crecimiento de este alimento natural.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🎨 Escala de Grados de Color (Neocaridina davidi)</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Grado</span>
            <span>Cobertura de Color</span>
            <span>Precio Aprox.</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Cherry (C)</span>
            <span>Translúcida con manchas rojas</span>
            <span>$1-2 USD</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Sakura</span>
            <span>Rojo semi-cubierto, patas claras</span>
            <span>$2-4 USD</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Fire Red</span>
            <span>Rojo sólido completo</span>
            <span>$3-5 USD</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Painted Fire Red</span>
            <span>Rojo intenso opaco, sin transparencias</span>
            <span>$5-8 USD</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Bloody Mary</span>
            <span>Rojo profundo, tejido interno rojo</span>
            <span>$8-15 USD</span>
          </div>
        </div>
        <p class="text-xs text-slate-500 mt-4 italic">* Los mismos grados existen para variedades azules (Blue Dream), amarillas (Yellow), naranjas (Orange Rili), y negras (Black Rose).</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🥚 Guía de Reproducción</h3>
      <p>Las Neocaridinas se reproducen fácilmente si las condiciones son correctas. El ciclo completo es:</p>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <ol class="list-decimal pl-5 space-y-3 text-sm text-green-800">
          <li><strong>Pre-muda de la hembra:</strong> La hembra desarrolla una "silla de montar" (saddle) amarilla visible detrás de la cabeza – son los huevos sin fertilizar.</li>
          <li><strong>Muda y apareamiento:</strong> Tras la muda, la hembra libera feromonas. Los machos nadan frenéticamente buscándola ("danza de apareamiento"). La fertilización es casi instantánea.</li>
          <li><strong>Incubación:</strong> La hembra lleva los huevos bajo su abdomen (berried), abanicándolos constantemente con sus pléopodos. Duración: 28-35 días.</li>
          <li><strong>Eclosión:</strong> Las crías nacen como miniaturas perfectas de los adultos (sin fase larval). Se alimentan inmediatamente de biofilm.</li>
          <li><strong>Crecimiento:</strong> Alcanzan la madurez sexual en 3-4 meses. Una colonia puede duplicarse cada 2-3 meses.</li>
        </ol>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💧 Remineralización del Agua (para Neocaridinas)</h3>
      <p>Si usas agua de ósmosis (recomendado para consistencia), necesitas remineralizar:</p>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 my-6">
        <ul class="list-disc pl-4 space-y-2 text-sm text-slate-700">
          <li><strong>Producto:</strong> Salty Shrimp GH/KH+ o similar para Neocaridinas.</li>
          <li><strong>Dosis:</strong> Añadir hasta alcanzar TDS 180-220 ppm (equivale a ~6-8 dGH).</li>
          <li><strong>Mezclar ANTES de añadir al acuario</strong> – nunca añadir sales directamente al tanque.</li>
          <li><strong>Usar un medidor TDS</strong> para verificar cada vez (cuestan ~$5-10 USD).</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">💀 Causas Comunes de Mortalidad en Gambas</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Fallo de Muda («Anillo Blanco»)</h4>
          <p class="text-sm text-red-800">Línea visible entre el cefalotórax y el abdomen donde el exoesqueleto antiguo se fractura prematuramente o no logra desprenderse. Es multifactorial: deficiencia o desequilibrio de minerales bioasimilables (calcio y magnesio en el GH), exceso de proteína en la dieta que acelera el crecimiento tisular antes de la ecdisis, o cambios bruscos de conductividad (TDS) y temperatura durante los cambios de agua.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Toxicidad por Cobre Iónico</h4>
          <p class="text-sm text-red-800">Los crustáceos utilizan hemocianina pero carecen de mecanismos para tolerar concentraciones elevadas de cobre libre (Cu²⁺). Tratamientos antiparasitarios contra el punto blanco, alguicidas o caracolicidas con sales de cobre son letales incluso a concentraciones residuales. Nota: los microquelatos de cobre presentes en fertilizantes específicos para acuarios plantados con gambas se encuentran en trazas no ionizadas seguras si se respeta la dosificación.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Gambas Neocaridinas</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo mezclar diferentes colores de Neocaridinas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Puedes, pero las crías tenderán a perder el color y revertir al fenotipo salvaje (marrón translúcido) después de varias generaciones. Si quieres mantener líneas puras, separa los colores en tanques distintos.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las gambas Neocaridinas necesitan compañía?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Sí, son gregarias. Compra al menos 8-10 para iniciar una colonia. Con menos, pueden estresarse y no reproducirse. Además, necesitas suficientes individuos para tener ambos sexos (son difíciles de sexar de jóvenes).</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo tener gambas con Bettas o peces?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Es arriesgado. Muchos peces ven a las gambas como alimento. Si el tanque tiene muchas plantas y escondites (musgo de Java es perfecto), algunas gambas adultas sobrevivirán, pero los recién nacidos serán comidos. Los peces más seguros como compañeros son Otocinclus y caracoles.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.shrimpkeeping.com" target="_blank">ShrimpKeeping.com - Parameters and Care</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Neocaridina davidi bio-data</a></li>
          <li>Lukhaup, C. - "Shrimps, Crayfish, and Crabs in the Freshwater Aquarium" (Aqualog, 2008)</li>
          <li><a href="/aprende/nano-acuarios">Guía Pezcode - Nano Acuarios</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'reproduccion-ciclidos',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión etológica de freza y territorialidad',
    title: 'Reproducción de Cíclidos: Escalares y Discos',
    tag: 'Experto',
    tagColor: 'bg-purple-100 text-purple-700',
    readTime: '14 min',
    excerpt: 'Guía técnica sobre cortejo, formación de parejas, sustrato de puesta y cuidado parental en cíclidos sudamericanos de aguas blandas y ácidas.',
    content: `
      <p>Reproducir Escalares (Pterophyllum scalare) o Peces Disco (Symphysodon) es uno de los mayores hitos para cualquier acuarista. Requiere paciencia, agua impecable y una nutrición de alta gama.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Selección de Parejas</h3>
      <p>En Escalares y Discos, no es fácil diferenciar sexos a simple vista. Lo ideal es comprar un grupo de 6 juveniles y dejar que la naturaleza siga su curso. Una vez formada la pareja, defenderán un territorio ferozmente.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Agua para el Desove</h3>
      <p>Para que los huevos eclosionen, el agua debe ser extremadamente blanda (gH < 4) y ligeramente ácida (pH 6.2). Si el agua es muy dura, la cáscara del huevo se calcifica y el alevín no puede salir.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Cuidado de los Alevines</h3>
      <p>Los Discos tienen una característica única: los padres segregan una mucosa en su piel que sirve de alimento inicial para las crías. En Escalares, deberás proveer Artemia recién eclosionada desde el tercer día de nado libre.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🏠 Preparación del Sitio de Desove</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Para Escalares</h4>
          <p class="text-sm text-blue-800">Colocar una <strong>pizarra vertical</strong> o una hoja ancha de Anubias/Echinodorus. Los Escalares desovan en superficies verticales. Ambos padres limpiarán obsesivamente la superficie elegida 24-48h antes del desove.</p>
        </div>
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">Para Discos</h4>
          <p class="text-sm text-blue-800">Prefieren <strong>conos cerámicos</strong> especiales para Discos o tubos PVC verticales. El acuario debe tener mínimo 200L, con temperatura estable a 28-30°C. Reducir la luz favorece el desove.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📅 Línea de Tiempo: Del Huevo al Alevín</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <ul class="space-y-3 text-sm text-slate-700">
          <li><strong class="text-slate-900">Día 0:</strong> Desove. La hembra deposita 100-300+ huevos. El macho los fertiliza inmediatamente. Los padres abanican los huevos constantemente para oxigenarlos.</li>
          <li><strong class="text-slate-900">Día 1-2:</strong> Huevos no fertilizados se vuelven blancos (hongueados). Los padres los retiran. Esto es normal – un 60-70% de fertilización es buen resultado para primeras puestas.</li>
          <li><strong class="text-slate-900">Día 3:</strong> Los embriones desarrollan ojos visibles. Las colas empiezan a moverse dentro del huevo.</li>
          <li><strong class="text-slate-900">Día 4-5:</strong> Eclosión. Las larvas se quedan adheridas al sustrato alimentándose de su saco vitelino. NO alimentar aún.</li>
          <li><strong class="text-slate-900">Día 7-8:</strong> Nado libre. Los alevines empiezan a nadar horizontalmente. AHORA sí: primera alimentación con nauplii de artemia recién eclosionados.</li>
          <li><strong class="text-slate-900">Día 14+:</strong> Empezar a alternar artemia con micro-gránulos triturados. Cambios de agua diarios del 10% con sifón gentil.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🛡️ Prevención de Hongos en Huevos</h3>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <p class="text-sm text-green-800 mb-4">Los huevos no fertilizados se cubren de hongo (Saprolegnia) que puede extenderse a los huevos sanos. Estrategias:</p>
        <ul class="list-disc pl-4 space-y-2 text-sm text-green-800">
          <li><strong>Azul de metileno:</strong> 2-3 gotas en el tanque de cría. Tiñe el agua de azul pero protege todos los huevos.</li>
          <li><strong>Hojas de catappa:</strong> Los taninos tienen propiedades antifúngicas naturales.</li>
          <li><strong>Flujo suave:</strong> Un difusor de aire cerca de los huevos simula el abanico de los padres y previene hongos.</li>
          <li><strong>Retirar manualmente:</strong> Con una pipeta, aspirar huevos blancos (muertos) antes de que contaminen los sanos.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📊 Diferencias entre Escalares y Discos</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Aspecto</span>
            <span>Escalar</span>
            <span>Disco</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">pH para desove</span>
            <span>6.0-6.8</span>
            <span>5.5-6.5</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Temperatura</span>
            <span>26-28°C</span>
            <span>28-31°C</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Huevos por puesta</span>
            <span>100-400</span>
            <span>80-200</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Alimentación crías</span>
            <span>Artemia desde día 7</span>
            <span>Mucosa parental + artemia</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Dificultad</span>
            <span>Intermedia</span>
            <span>Avanzada-Experta</span>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Reproducción de Cíclidos</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Por qué los padres se comen los huevos?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Es extremadamente común en las primeras 3-5 puestas. Los padres primerizos aún no han desarrollado el instinto parental completo. Si siguen comiéndose los huevos después de 5+ intentos, puedes retirar la puesta y usar incubación artificial con azul de metileno y un difusor de aire.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cómo sé si tengo una pareja?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Las señales incluyen: dos peces que se separan del grupo, defienden un territorio juntos, limpian una superficie repetidamente, y se "besan" (contacto boca a boca – es un test de fuerza, no agresión). Cuando veas esto, la puesta es inminente.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Necesito un tanque aparte para la cría?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">No es obligatorio si el acuario principal es grande (+200L) y tiene pocos compañeros de tanque. Sin embargo, un tanque de cría dedicado (80-100L con filtro de esponja) maximiza la supervivencia de los alevines y reduce el estrés de los padres.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.cichlid-forum.com" target="_blank">Cichlid-Forum - Breeding Guides</a></li>
          <li><a href="https://seriouslyfish.com" target="_blank">Seriously Fish - Symphysodon aequifasciatus</a></li>
          <li>Loiselle, P.V. - "The Cichlid Aquarium" (Tetra Press, 1994)</li>
          <li><a href="/peces">Peces de Pezcode – Busca Escalares y Discos</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'iluminacion-led',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión técnica de radiación fotosintéticamente activa (PAR)',
    title: 'Iluminación LED: Espectro y PAR para Plantas',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '11 min',
    excerpt: 'Comprende la radiación fotosintéticamente activa (PAR), lúmenes por litro, espectro lumínico y fotoperiodo óptimo para evitar brotes de algas.',
    content: `
      <p>La iluminación LED ha cambiado las reglas. Ya no hablamos de watios por litro, sino de PAR (Radiación Fotosintéticamente Activa) y lúmenes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué es el PAR?</h3>
      <p>El PAR mide la cantidad de luz que las plantas realmente pueden usar para fotosíntesis. Una luz que se ve muy brillante para el ojo humano puede tener un PAR bajo si no emite en los picos de azul y rojo que la clorofila requiere.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Fotoperiodo y Algas</h3>
      <p>Un acuario equilibrado no debería tener más de 8 horas de luz. Superar las 10 horas es una invitación directa a las algas, independientemente de la potencia de la pantalla.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌈 Entendiendo el Espectro de Luz</h3>
      <p>La clorofila de las plantas acuáticas absorbe principalmente dos rangos del espectro:</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-blue-50 p-5 rounded-xl border border-blue-100">
          <h4 class="font-bold text-blue-900 mb-2">🔵 Azul (400-500nm)</h4>
          <p class="text-sm text-blue-800">Promueve crecimiento compacto y colores intensos. Esencial para la <strong>Clorofila a</strong>. Las pantallas con buen componente azul generan colores más vivos en los peces y plantas.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">🔴 Rojo (620-700nm)</h4>
          <p class="text-sm text-red-800">El motor principal de la fotosíntesis. Estimula el crecimiento vertical y la floración (sí, algunas plantas acuáticas florecen). La <strong>Clorofila b</strong> tiene su pico aquí.</p>
        </div>
      </div>
      <p class="text-sm text-slate-600 italic my-4">* La luz verde (500-560nm) es en gran parte reflejada por las plantas – por eso las vemos verdes. Sin embargo, algo de verde penetra las hojas superiores y llega a las inferiores, por lo que un espectro completo (Full Spectrum) sigue siendo ideal.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📊 Niveles de PAR por Tipo de Planta</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Categoría</span>
            <span>PAR Recomendado</span>
            <span>Ejemplos de Plantas</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Luz Baja</span>
            <span>15-30 µmol</span>
            <span>Anubias, Helecho Java, Musgo Java</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Luz Media</span>
            <span>30-50 µmol</span>
            <span>Cryptocorynes, Vallisneria, Bucephalandra</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Luz Alta</span>
            <span>50-100 µmol</span>
            <span>Rotala, Ludwigia, Monte Carlo</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Luz Muy Alta</span>
            <span>100+ µmol</span>
            <span>HC Cuba, Glossostigma (requiere CO2)</span>
          </div>
        </div>
        <p class="text-xs text-slate-500 mt-4 italic">* PAR se mide al nivel del sustrato. La distancia entre la pantalla y el sustrato afecta mucho la lectura. Más profundo = menos PAR.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌡️ Temperatura de Color (Kelvin)</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 my-6">
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Cálida</p>
          <p class="text-lg font-black text-amber-900">3000K</p>
          <p class="text-xs text-amber-700 mt-1">Amarillenta. Estética "atardecer"</p>
        </div>
        <div class="bg-green-50 p-4 rounded-xl text-center border border-green-100">
          <p class="text-xs font-black text-green-600 uppercase tracking-widest mb-1">Natural</p>
          <p class="text-lg font-black text-green-900">5000-6500K</p>
          <p class="text-xs text-green-700 mt-1">La más versátil. Colores reales</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Fría</p>
          <p class="text-lg font-black text-blue-900">8000K+</p>
          <p class="text-xs text-blue-700 mt-1">Azulada. Para plantados altos</p>
        </div>
        <div class="bg-purple-50 p-4 rounded-xl text-center border border-purple-100">
          <p class="text-xs font-black text-purple-600 uppercase tracking-widest mb-1">RGB</p>
          <p class="text-lg font-black text-purple-900">Mix</p>
          <p class="text-xs text-purple-700 mt-1">Control total. Pantallas premium</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🛒 Guía de Compra de Pantallas LED</h3>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <ul class="space-y-3 text-sm text-green-800">
          <li>✅ <strong>Marca recomendada para principiantes:</strong> Chihiros, Fluval Plant, Nicrew (relación calidad/precio).</li>
          <li>✅ <strong>Marca premium:</strong> Twinstar, ADA Aquasky, Chihiros WRGB (espectro completo ajustable).</li>
          <li>✅ <strong>Evitar:</strong> Pantallas "de pecera" genéricas con LEDs blancos fríos y RGB decorativo – no tienen el espectro correcto para fotosíntesis.</li>
          <li>✅ <strong>Temporizador:</strong> OBLIGATORIO. Invest en un temporizador programable para mantener un fotoperiodo consistente. La consistencia importa más que la duración.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes sobre Iluminación</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Los watios por litro siguen siendo válidos?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">NO. La regla de "1 watt por litro" es obsoleta desde la era de los LEDs. Un LED de 20W puede emitir más PAR que un fluorescente de 40W. Usa siempre PAR como referencia, no watios.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar luz natural del sol?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">No es recomendable. La luz solar directa es imposible de controlar en duración e intensidad, y causa explosiones de algas garantizadas. El acuario debe estar en un lugar sin luz solar directa.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las luces nocturnas azules molestan a los peces?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Las luces "moonlight" azules tenues generalmente no molestan a los peces y pueden ser útiles para observación nocturna. Sin embargo, no deben estar encendidas toda la noche todos los días – los peces necesitan oscuridad completa para descansar correctamente.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.tropica.com" target="_blank">Tropica - Aquarium Plants and Light</a></li>
          <li><a href="https://2hraquarist.com" target="_blank">The 2 Hour Aquarist - Lighting Guide</a></li>
          <li>Reefer, K. - "LED Lighting for Planted Aquariums" (Aqua Journal, 2019)</li>
          <li><a href="/aprende/plantado">Guía Pezcode - Acuario Plantado</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'acuario-latino',
    publishDate: '21 de diciembre, 2025',
    publishDateISO: '2025-12-21',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Revisión de biotopos de aguas negras y claras',
    title: 'El Acuario Latino: Mejores Especies Autóctonas',
    tag: 'Principiante',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '7 min',
    excerpt: 'Guía sobre biotopos de Sudamérica y Centroamérica: especies autóctonas compatibles, parámetros de aguas negras y decoración con troncos.',
    content: `
      <p>Latinoamérica es la cuna de los peces más famosos del mundo: el Neón, el Disco, el Óscar y el Escalar son todos sudamericanos. Sin embargo, hay especies menos conocidas que son perfectas para principiantes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Robustez de los Corydoras</h3>
      <p>Peces de fondo sociales y pacíficos. Ayudan a mantener el sustrato limpio de restos de comida. Necesitan vivir en grupos de al menos 6 individuos y sustrato de arena fina para no dañar sus bigotes (barbillones).</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tetras: El Color del Amazonas</h3>
      <p>Casi todos los Tetras prefieren aguas blandas y ácidas, con mucha vegetación y raíces que aporten taninos. Son el corazón de cualquier acuario de comunidad.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🌍 ¿Por Qué un Acuario de Especies Nativas?</h3>
      <div class="bg-green-50 border border-green-100 rounded-xl p-6 my-6">
        <p class="text-sm text-green-800 mb-4">Mantener especies autóctonas tiene ventajas únicas:</p>
        <ul class="list-disc pl-4 space-y-2 text-sm text-green-800">
          <li><strong>Conservación:</strong> Muchas especies sudamericanas están amenazadas por la deforestación, minería y represas. Un acuario puede ser un "arca" genética.</li>
          <li><strong>Adaptación:</strong> Los peces locales están adaptados a tu agua del grifo. No necesitas ajustar pH ni dureza si ya vives en su rango geográfico.</li>
          <li><strong>Educación:</strong> Conocer y apreciar la fauna local es el primer paso para protegerla.</li>
          <li><strong>Belleza única:</strong> Muchas especies latinoamericanas rivalizan o superan en color a los peces asiáticos o africanos comerciales.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">📊 Especies Latinas Recomendadas</h3>
      <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 my-6">
        <div class="space-y-4 text-sm">
          <div class="grid grid-cols-3 gap-3 font-bold text-slate-900 border-b border-slate-300 pb-2">
            <span>Especie</span>
            <span>Origen</span>
            <span>Dificultad</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Neón Cardenal (P. axelrodi)</span>
            <span>Río Negro, Amazonia</span>
            <span>Media</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Ramirezi (M. ramirezi)</span>
            <span>Llanos, Venezuela/Colombia</span>
            <span>Media-Alta</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Corydoras Sterbai</span>
            <span>Río Guaporé, Brasil</span>
            <span>Baja</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Apistogramma cacatuoides</span>
            <span>Ríos amazónicos, Perú</span>
            <span>Media</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Otocinclus</span>
            <span>Arroyos tropicales, amplio rango</span>
            <span>Media</span>
          </div>
          <div class="grid grid-cols-3 gap-3 text-slate-700">
            <span class="font-medium">Pez Hacha (Carnegiella)</span>
            <span>Superficie ríos amazónicos</span>
            <span>Media-Alta</span>
          </div>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">🏞️ Setup: Biotopo Amazónico (Igapó)</h3>
      <p>El biotopo de aguas negras del Igapó es uno de los más espectaculares del mundo acuarístico:</p>
      <div class="bg-amber-50 border border-amber-100 rounded-xl p-6 my-6">
        <ul class="space-y-3 text-sm text-amber-800">
          <li>🌿 <strong>Sustrato:</strong> Arena fina blanca o beige (contrasta con el agua ámbar).</li>
          <li>🪵 <strong>Hardscape:</strong> Raíces de Mopani o Spiderwood abundantes. Hojas secas de Catappa o Almendro.</li>
          <li>💧 <strong>Agua:</strong> pH 4.5-6.0, gH 0-3, TDS 10-50 ppm. Color ámbar por taninos.</li>
          <li>🐠 <strong>Habitantes:</strong> Neón Cardenal (grupo de 15+), Corydoras, Apistogramma, Otocinclus.</li>
          <li>💡 <strong>Iluminación:</strong> Baja-Media. La luz tenue simula la penumbra del bosque inundado.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">⚠️ Errores Comunes</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ Mezclar biotopos</h4>
          <p class="text-sm text-red-800">Un Neón Cardenal (agua ácida pH 5) no sobrevive con un Vivíparo centroamericano (agua alcalina pH 8). Respeta la geoquímica de cada biotopo.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">❌ Captura silvestre irresponsable</h4>
          <p class="text-sm text-red-800">Compra solo peces de criaderos certificados. La captura silvestre descontrolada daña poblaciones ya amenazadas.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-10 mb-4">❓ Preguntas Frecuentes</h3>
      <div class="space-y-6 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Puedo usar peces del río local?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Legalmente depende del país. En muchos países latinoamericanos, recolectar fauna silvestre requiere permisos. Los peces salvajes pueden portar parásitos y bacterias resistentes. Lo más seguro es comprar de criaderos.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Las hojas de almendro son necesarias?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Para biotopos de aguas negras, son casi obligatorias. No solo tiñen el agua y bajan el pH, sino que crean biofilm que los peces y alevines usan como alimento. Además, tienen propiedades antibacterianas comprobadas.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Qué tan grande debe ser el acuario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Mínimo 100L para un grupo pequeño de Neones + Corydoras. Idealmente 200L+ para incluir un par de Apistogramma o Escalares. Los biotopos amazónicos se ven mejor en acuarios largos y poco profundos que imiten un arroyo.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Neotropical Database</a></li>
          <li><a href="https://www.seriouslyfish.com" target="_blank">Seriously Fish - South American Characiforms</a></li>
          <li>Bleher, H. - "Bleher's Biotopes" (Aquapress, 2006)</li>
          <li><a href="/peces">Peces de Pezcode – Explora todas las especies</a></li>
        </ul>
      </div>
    `
  },
  // ────────────────────────────────────────────────────────────────────────────
  //  GUÍAS MAESTRAS POR CATEGORÍA DE PEZ
  // ────────────────────────────────────────────────────────────────────────────
  {
    id: 'guia-tetras',
    publishDate: '15 de enero, 2026',
    publishDateISO: '2026-01-15',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Guía Maestra: taxonomía y requerimientos de cardumen',
    title: 'Guía Maestra de Tetras: Carácidos Tropicales',
    tag: 'Guía Maestra',
    tagColor: 'bg-cyan-100 text-cyan-700',
    readTime: '14 min',
    excerpt: 'Mantenimiento de tetras en acuario: parámetros de agua blanda, dinámica de cardumen, compatibilidad y alimentación de Neones, Cardenales y más.',
    content: `
      <p>Los tetras son la columna vertebral de la acuariofilia tropical. Con más de 1,500 especies dentro del orden Characiformes, el término «tetra» se aplica en el hobby a los carácidos de acuario: pequeños, resistentes, coloridos y perfectos para mantener en cardumen.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Por qué los Tetras necesitan cardumen?</h3>
      <p>Los tetras son presas naturales en sus hábitats; viven en ríos amazónicos donde pirañas y cormoranes los acechan. La estrategia evolutiva fue vivir en grupos densos. Un pez solo queda expuesto; un banco de 20 peces coordina movimientos erráticos que confunden depredadores. En cautividad, esta biología no desaparece: un tetra solitario es un tetra estresado, con colores apagados y mayor susceptibilidad a enfermedades.</p>
      <div class="bg-cyan-50 border border-cyan-100 rounded-xl p-6 my-6">
        <h4 class="font-bold text-cyan-900 mb-3">Regla General para Tetras en Acuario</h4>
        <ul class="list-disc pl-4 space-y-2 text-sm text-slate-700">
          <li><strong>Mínimo 6 ejemplares</strong> de la misma especie para comportamiento natural.</li>
          <li><strong>Grupos de 12-20</strong> para los cardúmenes más vistosos y menor estrés individual.</li>
          <li>En grupos reducidos los machos a veces «se ensañan» con las hembras. Mayor número reduce la agresión intraespecie.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Parámetros de Agua: Por Qué Importa el Agua Blanda</h3>
      <p>La gran mayoría de los tetras provienen de la cuenca amazónica y del Orinoco — ríos de aguas negras con características muy distintas al agua del grifo urbano típico. El agua del grifo en muchas ciudades tiene GH de 10-25 dGH y pH de 7.5-8.5. Esta agua dura causa estrés crónico en Neones y Cardenales.</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">pH</p>
          <p class="text-xl font-black text-blue-900">5.5–7.0</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">GH</p>
          <p class="text-xl font-black text-blue-900">0–8 dGH</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Temperatura</p>
          <p class="text-xl font-black text-blue-900">23–28°C</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
          <p class="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Nitratos</p>
          <p class="text-xl font-black text-blue-900">&lt;20 ppm</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Especies Más Populares</h3>
      <div class="space-y-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Tetra Neón – <i>Paracheirodon innesi</i></h4>
          <p class="text-sm text-slate-600">El más icónico. Raya roja de la mitad del cuerpo a la cola y raya azul iridiscente desde el ojo. Extremadamente sensible a la enfermedad del Neón (<i>Pleistophora hyphessobryconis</i>), sin tratamiento conocido. Requiere agua muy blanda (GH &lt;4) para máxima expresión de color.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Tetra Cardenal – <i>Paracheirodon axelrodi</i></h4>
          <p class="text-sm text-slate-600">Primo del Neón con la raya roja extendida por todo el cuerpo. Más resistente en agua blanda extrema. Oriundo del río Negro y Orinoco. Acepta pH neutro para acuarios mixtos.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Tetra Fantasma Negro – <i>Hyphessobrycon megalopterus</i></h4>
          <p class="text-sm text-slate-600">Cuerpo plateado semitransparente con altísima aleta dorsal negra. Más robusto: aguanta pH de hasta 7.5 y GH de hasta 12. Excelente para acuarios de agua blanda sin osmosis.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Tetra Limón – <i>Hyphessobrycon pulchripinnis</i></h4>
          <p class="text-sm text-slate-600">Cuerpo amarillo brillante con aleta anal negra. La especie más robusta: acepta pH 6.0-7.5 y GH hasta 18. Ideal para principiantes que quieren tetras coloridos sin agua osmotizada.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Alimentación: El Tamaño Importa</h3>
      <p>Los tetras tienen bocas muy pequeñas. Un error común es usar escamas estándar demasiado grandes para que puedan tragar enteras, resultando en mala nutrición y agua sucia. Usa siempre micro-pellets o escamas finamente trituradas (máximo 0.5mm). Combinación ganadora: micro-pellets como base + artemia nauplii congelada + dafnia + micro-gusanos de sangre. Alimenta 2 veces al día en porciones que consuman en 2 minutos.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Compatibilidad</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2 text-sm uppercase tracking-widest">✅ Excelentes compañeros</h4>
          <ul class="text-sm text-green-800 space-y-1">
            <li>• Corydoras (mismos parámetros, fondo)</li>
            <li>• Ancistrus/Otocinclus (eliminan algas)</li>
            <li>• Apistogramma (nanociclidos inofensivos)</li>
            <li>• Otros tetras de tamaño similar</li>
            <li>• Ramirezi (agua blanda, pacífico)</li>
          </ul>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2 text-sm uppercase tracking-widest">❌ Evitar</h4>
          <ul class="text-sm text-red-800 space-y-1">
            <li>• Betta macho (puede atacar aletas)</li>
            <li>• Peces grandes carnívoros</li>
            <li>• Cíclidos africanos (agua muy distinta)</li>
            <li>• Goldfish (agua fría)</li>
            <li>• Pez Ángel adulto (los come)</li>
          </ul>
        </div>
      </div>

      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2">💡 Consejo Pro</h4>
        <p class="text-indigo-800 text-sm leading-relaxed">Para los colores más vibrantes en Neones y Cardenales, mantén el acuario bien plantado con madera de mopani y hojas de catappa. Los taninos que liberan crean el ambiente de «aguas negras» que hace que los colores iridiscentes brillen al máximo, especialmente bajo iluminación de espectro cálido.</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.seriouslyfish.com" target="_blank">Seriously Fish – Characiformes profiles</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase – Paracheirodon innesi and axelrodi</a></li>
          <li>Géry, J. – «Characoids of the World» (T.F.H. Publications, 1977)</li>
          <li><a href="/peces">Peces de Pezcode – Ver todas las especies de Tetras</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guia-viviparios',
    publishDate: '15 de enero, 2026',
    publishDateISO: '2026-01-15',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Guía Maestra: osmorregulación y control poblacional',
    title: 'Guía de Vivíparos: Guppy, Molly, Platy y Espada',
    tag: 'Guía Maestra',
    tagColor: 'bg-orange-100 text-orange-700',
    readTime: '12 min',
    excerpt: 'Cuidado de peces vivíparos: proporción de sexos 1:3, control poblacional, parámetros ideales y requerimientos de salinidad y dureza de agua.',
    content: `
      <p>Los vivíparos (familia Poeciliidae) son el punto de entrada de millones de acuaristas al hobby. Resistentes, coloridos, se reproducen con facilidad y toleran parámetros de agua que matarían a otras especies. Pero esa misma facilidad reproductiva puede convertirse en problema si no se gestiona adecuadamente.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué los hace «vivíparos»?</h3>
      <p>A diferencia de la mayoría de los peces que ponen huevos externos, los vivíparos (técnicamente ovovivíparos) fertilizan internamente los huevos. Los embriones se desarrollan dentro de la madre, nutridos por un saco vitelino, y nacen completamente formados — capaces de nadar y alimentarse desde el primer día.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Las 4 Especies Principales</h3>
      <div class="space-y-4 my-6">
        <div class="bg-orange-50 p-5 rounded-2xl border border-orange-100">
          <h4 class="font-bold text-orange-900 mb-2">Guppy – <i>Poecilia reticulata</i></h4>
          <p class="text-sm text-orange-800">El rey de los vivíparos. Machos de 3-4 cm con colas de colores imposibles; hembras plateadas de 5-6 cm. Con más de 100 variedades registradas (Cobra, Tuxedo, Moscow, Dumbo), es la especie con mayor diversidad artificial del hobby. Temperatura: 22-28°C | pH: 6.8-7.8 | GH: 8-14 dGH.</p>
        </div>
        <div class="bg-orange-50 p-5 rounded-2xl border border-orange-100">
          <h4 class="font-bold text-orange-900 mb-2">Molly – <i>Poecilia sphenops / latipinna</i></h4>
          <p class="text-sm text-orange-800">Mayor que el guppy (5-10 cm). Tolera agua ligeramente salobre — una cucharada de sal marina por cada 10 litros mejora su salud. Los Mollys negros son especialmente apreciados. Temperatura: 24-30°C | pH: 7.0-8.5.</p>
        </div>
        <div class="bg-orange-50 p-5 rounded-2xl border border-orange-100">
          <h4 class="font-bold text-orange-900 mb-2">Platy – <i>Xiphophorus maculatus</i></h4>
          <p class="text-sm text-orange-800">El más robusto. Acepta pH 6.8-8.5 y temperatura 18-28°C. Los Platys de marigold, sunset y halloween son los más populares. Excelente para principiantes que quieren vivíparos sin exceso reproductivo.</p>
        </div>
        <div class="bg-orange-50 p-5 rounded-2xl border border-orange-100">
          <h4 class="font-bold text-orange-900 mb-2">Espada – <i>Xiphophorus hellerii</i></h4>
          <p class="text-sm text-orange-800">Reconocible por su «espada» caudal inferior (solo los machos). Puede alcanzar los 12 cm. Algo territorial entre machos de su especie. Temperatura: 22-28°C | pH: 7.0-8.0.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Control de la Reproducción</h3>
      <div class="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg my-6">
        <p class="text-amber-900 font-bold mb-2">El Cálculo del Problema:</p>
        <p class="text-amber-800 text-sm">Una hembra de guppy puede almacenar esperma hasta 6 meses y producir una camada de 20-80 crías cada 28 días. Trío inicial (1♂+2♀): potencialmente 1,000+ peces en 6 meses sin intervención.</p>
      </div>
      <ul class="list-disc pl-5 space-y-3 mt-4">
        <li><strong>Separación de sexos:</strong> La solución más efectiva — solo machos en el acuario.</li>
        <li><strong>Depredadores controlados:</strong> Bettas hembra, Pez Ángel joven comen alevines sin dañar adultos.</li>
        <li><strong>Reducir temperatura:</strong> A 23-24°C el metabolismo baja y la reproducción es menos frecuente.</li>
        <li><strong>Plantas densas:</strong> Musgo de Java, Ambulia y Cola de Zorro dan refugio a las crías que sobreviven.</li>
      </ul>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Enfermedades Comunes</h3>
      <div class="space-y-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Shimmying (Molly disease)</h4>
          <p class="text-sm text-red-800">Movimiento ondulante del cuerpo sin avanzar. Exclusivamente en Mollys. Casi siempre causado por agua muy blanda o fría. Tratamiento: sal de acuario (1 cdita/10L) + subir temperatura a 28°C. No es infecciosa.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Pudrición de Aletas</h4>
          <p class="text-sm text-red-800">Causada por bacterias en agua de mala calidad. Las aletas aparecen deshilachadas con bordes blancos o rojos. Tratamiento: cambios de agua del 30% diarios + Kanaplex.</p>
        </div>
      </div>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">🎯 El Secreto de los Colores Vibrantes</h4>
        <p class="text-blue-100 leading-relaxed italic">«La diferencia entre un guppy mediocre y uno de concurso es 80% alimentación y 20% agua. Artemia viva recién eclosionada 3 veces por semana, spirulina como base, y cambios de agua del 25% dos veces por semana. Los colores de un guppy bien alimentado son literalmente imposibles de superar con cualquier producto comercial.»</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://seriouslyfish.com" target="_blank">SeriouslyFish – Poeciliidae profiles</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase – Poecilia reticulata, Xiphophorus spp.</a></li>
          <li>Kempkes, M. & Staeck, W. – «Guppies» (Barron's Educational Series, 2004)</li>
          <li><a href="/peces">Peces de Pezcode – Fichas individuales de Guppy, Molly, Platy y Espada</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guia-ciclidos-sudamericanos',
    publishDate: '15 de enero, 2026',
    publishDateISO: '2026-01-15',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Guía Maestra: química de aguas blandas y estratos de nado',
    title: 'Cíclidos Sudamericanos: Disco, Escalar y Ramirezi',
    tag: 'Guía Maestra',
    tagColor: 'bg-purple-100 text-purple-700',
    readTime: '16 min',
    excerpt: 'Guía de cíclidos sudamericanos: Disco, Escalar y Ramirezi. Parámetros de agua ácida, jerarquías de cardumen y territorio en Pezcode.',
    content: `
      <p>Los cíclidos sudamericanos son el epítome de la acuariofilia de alto nivel. Inteligentes, territoriales, con comportamientos reproductivos fascinantes y con los colores más espectaculares de la acuariofilia de agua dulce. También son exigentes: los errores en parámetros o alimentación se pagan caro.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Pez Disco – <i>Symphysodon spp.</i>: El Rey del Amazonas</h3>
      <p>La especie más exigente del hobby de agua dulce. El Disco requiere agua muy blanda y ácida (pH 5.5-6.5, GH 0-5 dGH), temperatura alta y constante (28-31°C), y nitratos por debajo de 10 ppm. Cualquier desviación se manifiesta en oscurecimiento de color, inapetencia o enfermedad. La mayoría de fracasos con Discos se deben a agua dura o nitratos altos, no a infecciones.</p>
      <div class="bg-purple-50 border border-purple-100 rounded-xl p-6 my-6">
        <h4 class="font-bold text-purple-900 mb-3">El Protocolo de Agua para Disco</h4>
        <ul class="list-disc pl-4 space-y-2 text-sm text-slate-700">
          <li>Usa agua osmotizada mezclada con agua del grifo para alcanzar GH 2-4.</li>
          <li>Cambia el 30-50% del agua cada 2-3 días — son peces de aguas con corriente.</li>
          <li>La temperatura alta acelera el metabolismo bacteriano: filtro de alto rendimiento (mínimo 5x el volumen por hora).</li>
          <li>Nunca uses carbón activo de forma permanente; elimina los taninos beneficiosos.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Pez Ángel / Escalar – <i>Pterophyllum scalare</i>: La Elegancia Accesible</h3>
      <p>Tolera un rango más amplio (pH 6.0-7.5, GH hasta 15, temperatura 24-30°C). Su comportamiento monogámico durante la reproducción es uno de los espectáculos más fascinantes de la acuariofilia — forman parejas de por vida y ambos padres cuidan los huevos.</p>
      <p class="mt-4"><strong>Punto crítico:</strong> los Escalares adultos (15-20 cm de altura con aletas) se comen a cualquier pez que quepa en su boca. Un banco de Tetras Neón con Escalares adultos es una trampa: conviven siendo juveniles, pero cuando los Escalares maduran, los neones desaparecen progresivamente.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Ramirezi – <i>Mikrogeophagus ramirezi</i>: La Joya Miniatura</h3>
      <p>Con apenas 5-7 cm es uno de los peces más coloridos del hobby: azul iridiscente, rojo en el vientre, negro en la aleta dorsal. Son suaves de carácter — a diferencia de la mayoría de cíclidos, convive con tetras y corydoras sin incidentes. Sus exigencias de agua son similares al Disco: pH 5.5-6.8, GH bajo, temperatura 26-30°C.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Oscar – <i>Astronotus ocellatus</i>: El Perro del Acuario</h3>
      <p>Grande (30-35 cm en cautividad), inteligente (reconoce a su dueño, puede aprender trucos), voraz y destructor de decoración. No es apto para acuarios comunitarios. Necesita mínimo 300-400L para un par de adultos, filtración masiva y cambios de agua del 50% dos veces por semana.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Reproducción: El Cuidado Parental</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Fase de Cortejo</h4>
          <p class="text-sm text-slate-600">Los colores se intensifican dramáticamente. La pareja limpia una superficie plana. El macho puede volverse agresivo con otros peces del acuario — es normal y pasajero.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Puesta y Fecundación</h4>
          <p class="text-sm text-slate-600">La hembra deposita filas de huevos; el macho las fecunda pasando por encima. Ambos ventilarán los huevos con sus aletas para oxigenarlos constantemente.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Cuidado de Huevos</h4>
          <p class="text-sm text-slate-600">Los padres retiran huevos infértiles (blancos) para evitar infecciones fúngicas. Atacan cualquier pez que se acerque a menos de 30 cm del nido — separa otros peces del acuario.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Fase de Alevines</h4>
          <p class="text-sm text-slate-600">Los padres mueven a las larvas a fosas en el sustrato. Los Discos producen una secreción proteica especial en su piel que alimenta a las crías — un comportamiento único en el reino animal acuático.</p>
        </div>
      </div>

      <div class="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-r-lg my-8">
        <h4 class="font-bold text-indigo-900 mb-2">💡 El Secreto del Disco</h4>
        <p class="text-indigo-800 text-sm leading-relaxed">El 90% de los problemas con Discos se resuelven mejorando la calidad del agua, no medicando. Antes de tratar cualquier síntoma, haz 3 cambios de agua del 30% en días consecutivos y observa la respuesta. Si el Disco no mejora con agua limpia, entonces considera tratamiento farmacológico.</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://seriouslyfish.com" target="_blank">Seriously Fish – Cichlidae profiles</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase – Symphysodon, Pterophyllum, Mikrogeophagus</a></li>
          <li>Kullander, S.O. – «Cichlid Fishes of the Amazon River Drainage of Peru» (1986)</li>
          <li><a href="/peces">Peces de Pezcode – Fichas de Disco, Escalar, Ramirezi y Oscar</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guia-corydoras',
    publishDate: '15 de enero, 2026',
    publishDateISO: '2026-01-15',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Guía Maestra: granulometría de sustrato y salud de barbillones',
    title: 'Guía de Corydoras: Cuidados del Fondo Acuático',
    tag: 'Guía Maestra',
    tagColor: 'bg-green-100 text-green-700',
    readTime: '10 min',
    excerpt: 'Mantenimiento de Corydoras: sustrato de arena fina para barbillones, cardumen de 6 ejemplares, sensibilidad a la sal y nutrición de fondo en Pezcode.',
    content: `
      <p>Los Corydoras son los compañeros por excelencia del acuario tropical. Pequeños (2-8 cm según especie), pacíficos, gregarios y perfectamente adaptados para el fondo. Con más de 170 especies validadas, el género <i>Corydoras</i> es uno de los más diversos de la acuariofilia y el complemento ideal para prácticamente cualquier comunidad tropical.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Anatomía Especializada para el Fondo</h3>
      <div class="space-y-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Barbillones Sensoriales</h4>
          <p class="text-sm text-green-800">Los filamentos sensoriales alrededor de su boca detectan comida enterrada en el sustrato. Son extremadamente sensibles: la grava gruesa con bordes afilados los daña irreversiblemente en pocas semanas. <strong>Arena fina es obligatoria</strong>, no opcional.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Respiración Intestinal</h4>
          <p class="text-sm text-green-800">Los Corydoras pueden «respirar» tragando aire en la superficie, absorbiéndolo a través del intestino. Verás salir a los Corydoras a la superficie y volver al fondo — esto es normal y saludable. En agua mal oxigenada, este comportamiento se vuelve más frecuente e indica un problema.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Placas Óseas y Espinas</h4>
          <p class="text-sm text-green-800">No tienen escamas sino placas óseas (escudos). Las espinas de las aletas pectoral y dorsal son puntiagudas y pueden engancharse en redes de acuario — úsalas con cuidado al capturarlos.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Sustrato: Por Qué la Arena es Innegociable</h3>
      <p>La grava estándar (granulometría 3-8mm con bordes angulosos) corta los barbillones de los Corydoras. Los barbillones lesionados son la puerta de entrada a infecciones bacterianas y una vez dañados, no se recuperan completamente.</p>
      <div class="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg my-6">
        <h4 class="font-bold text-red-900 mb-2">Arena apropiada para Corydoras</h4>
        <ul class="list-disc pl-4 space-y-2 text-sm text-red-800">
          <li><strong>Arena de cuarzo lavada:</strong> Granulometría 0.1-0.5mm. Disponible en tiendas de acuariofilia o ferreterías.</li>
          <li><strong>Arena de río natural:</strong> Lavada repetidamente hasta que el agua salga limpia.</li>
          <li><strong>Evitar:</strong> Arena de playa con sal, arena de coral (sube el pH), grava de cualquier tipo.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Comportamiento Social</h3>
      <p>Un Corydoras solo queda oculto, nervioso e inactivo. En grupo de 6+ ejemplares se vuelven activos, exploran el acuario juntos y exhiben comportamientos fascinantes: el «play» conjunto (nadan en círculos a alta velocidad) y la búsqueda de alimento coordinada. Mezclar especies de Corydoras es generalmente seguro, aunque prefieren bancos de su propia especie.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Reproducción en Casa</h3>
      <p>El detonante principal es la simulación de lluvia: hacer un cambio de agua del 50% con agua 3-5°C más fría que el acuario. Esto imita las lluvias amazónicas que activan el ciclo reproductivo. Las hembras recogen el esperma durante la postura en «T» y fertilizan los 2-4 huevos que depositan sobre vidrios o plantas. Los huevos deben separarse a un acuario de cría — los padres los comerán. Con temperatura de 26°C eclosionan en 3-5 días.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Especies más populares</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        <div class="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1 text-sm">C. paleatus – Corydoras Pimentado</h4>
          <p class="text-xs text-slate-600">El más resistente. Tolera temperaturas desde 15°C. Ideal para principiantes.</p>
        </div>
        <div class="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1 text-sm">C. sterbai – Corydoras de Sterba</h4>
          <p class="text-xs text-slate-600">El más elegante. Tolera hasta 30°C, compatible con Discos.</p>
        </div>
        <div class="bg-white border border-slate-200 p-4 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1 text-sm">C. aeneus – Corydoras Verde</h4>
          <p class="text-xs text-slate-600">Uno de los más comunes y prolíficos. Cuerpo bronceado con reflejos verdes.</p>
        </div>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://seriouslyfish.com" target="_blank">Seriously Fish – Corydoradinae profiles</a></li>
          <li><a href="https://www.planetcatfish.com" target="_blank">Planet Catfish – Corydoras database</a></li>
          <li>Fuller, I. & Evers, H.G. – «Identifying Corydoradinae Catfish» (2011)</li>
          <li><a href="/peces">Peces de Pezcode – Fichas individuales de Corydoras</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'guia-loricariidos',
    publishDate: '15 de enero, 2026',
    publishDateISO: '2026-01-15',
    lastModified: '8 de noviembre, 2026',
    lastModifiedISO: '2026-11-08',
    author: {
      name: 'Michael Q.',
      role: 'Fundador de Pezcode | Divulgador de Acuariofilia | Ingeniero de Software',
      url: 'https://pezcode.me/sobre-nosotros'
    },
    editorialStatus: 'Guía Maestra: pastoreo de biofilm y requerimientos de celulosa',
    title: 'Guía de Loricáridos: Ancistrus, Otocinclus y Plecos',
    tag: 'Guía Maestra',
    tagColor: 'bg-amber-100 text-amber-700',
    readTime: '22 min',
    excerpt: 'Diferencias entre Ancistrus y Plecostomus: volumen mínimo, pastoreo de biofilm en troncos de madera y cuidados del Otocinclus.',
    content: `
      <p>Los loricáridos (familia Loricariidae) son los peces acorazados del mundo dulceacuícola. Con más de 900 especies descritas, es la familia más diversa de peces del mundo. En acuariofilia, los términos «Pleco», «Ancistrus» y «Otocinclus» concentran la gran mayoría del interés del hobby. Son fascinantes no solo por su apariencia blindada, sino por sus adaptaciones únicas para raspar algas y biofilm de rocas y madera — adaptaciones que los hacen irreemplazables en cualquier acuario bien mantenido.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">La Diferencia Clave: Ancistrus vs Pleco Común</h3>
      <p>El error más frecuente en acuariofilia: vender «Plecostomus» (o «Pleco») como pez limpiador para acuarios pequeños sin aclarar que estás comprando un <i>Pterygoplichthys pardalis</i> que crecerá hasta 60 cm y necesitará mínimo 400L de adulto.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        <div class="bg-amber-50 p-6 rounded-2xl border border-amber-100">
          <h4 class="font-bold text-amber-900 mb-3">Ancistrus sp. – El Limpiador Correcto</h4>
          <ul class="text-sm text-amber-800 space-y-2">
            <li>• Tamaño adulto: <strong>8-12 cm</strong></li>
            <li>• Acuario mínimo: <strong>60L</strong></li>
            <li>• Raspan algas de vidrios, plantas duras y decoración</li>
            <li>• Los machos tienen <strong>tentáculos</strong> en la nariz (las hembras no)</li>
            <li>• Se reproducen fácilmente en cuevas</li>
            <li>• Nocturno: activo principalmente de noche</li>
          </ul>
        </div>
        <div class="bg-red-50 p-6 rounded-2xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-3">Pleco Común (Pterygoplichthys) – El Error Común</h4>
          <ul class="text-sm text-red-800 space-y-2">
            <li>• Tamaño adulto: <strong>40-60 cm</strong></li>
            <li>• Acuario mínimo: <strong>400L adulto</strong></li>
            <li>• Produce cantidades masivas de desechos biológicos</li>
            <li>• Puede dañar peces durmientes raspando su moco protector</li>
            <li>• Solo apto para acuarios grandes o estanques</li>
            <li>• Especie invasora declarada en EEUU, México y varios países asiáticos</li>
          </ul>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Parámetros de Agua para Loricáridos</h3>
      <p>La mayoría de los loricáridos de acuario provienen de ríos sudamericanos con aguas blandas y ligeramente ácidas. Sin embargo, el género varía enormemente: hay especies de agua blanda extrema (como los Hypancistrus del río Xingu) y otras que toleran agua dura (como los Ancistrus de distribución amplia).</p>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">pH</p>
          <p class="text-xl font-black text-amber-900">6.0–7.5</p>
          <p class="text-xs text-amber-700 mt-1">Ancistrus</p>
        </div>
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Temperatura</p>
          <p class="text-xl font-black text-amber-900">23–30°C</p>
          <p class="text-xs text-amber-700 mt-1">Según especie</p>
        </div>
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">GH</p>
          <p class="text-xl font-black text-amber-900">2–15 dGH</p>
          <p class="text-xs text-amber-700 mt-1">Amplio rango</p>
        </div>
        <div class="bg-amber-50 p-4 rounded-xl text-center border border-amber-100">
          <p class="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Corriente</p>
          <p class="text-xl font-black text-amber-900">Moderada</p>
          <p class="text-xs text-amber-700 mt-1">Bien oxigenada</p>
        </div>
      </div>
      <div class="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg my-4">
        <p class="text-amber-900 text-sm"><strong>Importante:</strong> Los loricáridos necesitan agua bien oxigenada. A diferencia de los peces que respiran en superficie, la mayoría depende completamente del oxígeno disuelto. Una filtración adecuada con buena circulación es esencial, especialmente en acuarios calientes donde el O₂ disuelto baja.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">El Papel de los Troncos: Refugio y Superficie de Pastoreo</h3>
      <p>En géneros como <i>Ancistrus</i>, los troncos de madera natural cumplen una función ecológica clave como refugio diurno y como superficie de pastoreo donde se desarrolla el biofilm (bacterias, microalgas, hongos y microorganismos) que raspan con su boca en disco. Aunque en la acuariofilia tradicional suele atribuirse a <i>Ancistrus</i> la necesidad de digerir celulosa o lignina como nutriente esencial, la evidencia ictiológica distingue a los géneros verdaderamente xilófagos (como <i>Panaque</i>) de los raspadores omnívoros de perifiton y detritos como <i>Ancistrus</i>.</p>
      <div class="bg-amber-50 border border-amber-100 rounded-xl p-5 my-6">
        <h4 class="font-bold text-amber-900 mb-2">Maderas Recomendadas y Cómo Prepararlas</h4>
        <ul class="text-sm text-amber-800 space-y-2">
          <li>• <strong>Mopani:</strong> La preferida. Dura, libera taninos, ideal para aguas negras. Hervir 30 minutos para acelerar la eliminación de taninos si no quieres agua oscura.</li>
          <li>• <strong>Catappa/Almendro India:</strong> Hojas y ramas. Bajan el pH de forma natural y tienen propiedades antibacterianas comprobadas.</li>
          <li>• <strong>Cholla (Cylindropuntia):</strong> Cactus seco con estructura porosa que los loricáridos perforan activamente. Excelente para criar microorganismos que también comen los alevines.</li>
          <li>• <strong>Raíces de turba:</strong> Oscurecen mucho el agua pero son ideales para biotopos de aguas negras.</li>
          <li>• <strong>Evitar siempre:</strong> Madera pintada, barnizada, tratada con pesticidas o proveniente del exterior/jardín (pueden contener hongos tóxicos).</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Dieta Completa: Más Allá de las Algas</h3>
      <p>El mayor error con los loricáridos es asumir que «limpian el acuario» y no necesitan alimentación adicional. En un acuario limpio y bien mantenido hay muy poca alga disponible — exactamente lo opuesto a lo que los loricáridos necesitan. La dieta correcta combina:</p>
      <div class="space-y-4 my-6">
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Vegetales Blanqueados (3× semana)</h4>
          <p class="text-sm text-green-800">Calabacín (zucchini), pepino, judías verdes, espinacas, rodajas de zanahoria. Blanquear 30 segundos en agua hirviendo antes de poner en el acuario para ablandarlos y eliminar pesticidas superficiales. Sujetar con un clip de acero inoxidable o una piedra para que no floten.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Pastillas de Espirulina (noche)</h4>
          <p class="text-sm text-green-800">Las pastillas de fondo con base de algas y espirulina son el alimento base ideal. Colocarlas al apagar las luces — así los loricáridos nocturnos las encuentran sin competencia de otros peces. Una pastilla por cada 2-3 Ancistrus adultos.</p>
        </div>
        <div class="bg-green-50 p-5 rounded-xl border border-green-100">
          <h4 class="font-bold text-green-900 mb-2">Madera + Biofilm (permanente)</h4>
          <p class="text-sm text-green-800">Una pieza de madera natural en el acuario ofrece refugio y mantiene una superficie colonizada de forma continua por biofilm y perifiton para el pastoreo natural de estos loricáridos.</p>
        </div>
        <div class="bg-yellow-50 p-5 rounded-xl border border-yellow-100">
          <h4 class="font-bold text-yellow-900 mb-2">Proteína Animal (ocasional, 1× semana)</h4>
          <p class="text-sm text-yellow-800">Gusanos de sangre congelados, artemia o gambas peladas picadas. Especialmente importantes para las hembras grávidas y durante la crianza de alevines. Muchos aficionados olvidan que los loricáridos son omnívoros, no estrictamente vegetarianos.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Otocinclus: El Arma Secreta contra las Algas</h3>
      <p>El <i>Otocinclus</i> («Oto») es el loricárido perfecto para acuarios plantados y nano-acuarios. Con apenas 3-4 cm, son incansables comedores de algas verdes y diatomeas (las algas marrones que ensubian los vidrios en acuarios recientes). Viven en grupos (mínimo 6 — son muy sociables) y son completamente pacíficos con todo el resto de habitantes.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">Por qué son tan efectivos</h4>
          <p class="text-sm text-slate-600">Su tamaño diminuto les permite alcanzar hojas de plantas, ángulos y esquinas donde el Ancistrus no puede llegar. Son también los únicos loricáridos que se alimentan activamente de algas en todas las superficies sin importar el ángulo.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">La Trampa del Otocinclus Nuevo</h4>
          <p class="text-sm text-slate-600">El 90% de las muertes ocurren en las primeras 2 semanas. Causas: agua inmadura, transporte estresante, y ayuno previo en la tienda. Cómpralos solo para acuarios con 3+ meses de madurez y parámetros impecables. Observa que tengan la panza redondeada — los Otos con panza hundida están en ayuno avanzado y difficilmente sobrevivirán.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Variedades Populares de Ancistrus</h3>
      <div class="space-y-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Ancistrus sp. «Común» – el original</h4>
          <p class="text-sm text-slate-600">El más común en tiendas. Cuerpo marrón oscuro con puntos blancos o amarillos. Fácil, prolífico, tolera un rango amplio de pH y temperatura. El mejor punto de entrada para el género. Los tentáculos del macho son su característica más icónica.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Ancistrus «Albino»</h4>
          <p class="text-sm text-slate-600">Mutación albina del Ancistrus común. Cuerpo naranja claro con ojos rojos. Mismo comportamiento y cuidados que el original. Muy popular en el hobby por su contraste con sustratos oscuros. No es una especie distinguida sino una variedad de color.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Ancistrus «Starlight» (L182 / L183)</h4>
          <p class="text-sm text-slate-600">Cuerpo negro intenso con puntos blancos brillantes y aleta dorsal con borde blanco. Uno de los más cotizados del género. Oriundo de ríos de aguas negras del Brasil, prefiere pH ácido (6.0–6.8) y temperatura cálida (26–29°C).</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-1">Ancistrus «Bristlenose Longfin»</h4>
          <p class="text-sm text-slate-600">Variedad de aleta larga del Ancistrus común. Aletas dorsales y caudales muy desarrolladas y vistosas. Los machos de longfin son especialmente espectaculares pero más delicados que la variedad estándar — necesitan agua de alta calidad.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Loricáridos de Colección: L-Numbers</h3>
      <p>El sistema de numeración «L» (de Loricariidae) fue creado por la revista alemana DATZ en los años 1980 para catalogar las docenas de especies nuevas que llegaban del Amazonas sin clasificación científica. Cada número identifica una especie o variedad, y algunos se han convertido en los peces más buscados del hobby:</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-slate-900 text-white p-5 rounded-2xl">
          <h4 class="font-bold text-amber-400 mb-2">L018 – Gold Nugget Pleco</h4>
          <p class="text-sm text-slate-300"><i>Baryancistrus xanthellus</i>. Cuerpo negro con puntos dorados brillantes y aleta dorsal con borde amarillo. Río Xingu. Exige agua muy blanda (GH 0-5) y temperatura alta (28-31°C). Precio elevado, comportamiento pacífico.</p>
        </div>
        <div class="bg-slate-900 text-white p-5 rounded-2xl">
          <h4 class="font-bold text-amber-400 mb-2">L134 – Leopard Frog Pleco</h4>
          <p class="text-sm text-slate-300"><i>Peckoltia compta</i>. Patrón de rayas amarillas y negras que recuerda a una rana leopardo. Río Tapajós. 10-12 cm. Carácter algo territorial con sus conespecíficos — proporciona refugios separados.</p>
        </div>
        <div class="bg-slate-900 text-white p-5 rounded-2xl">
          <h4 class="font-bold text-amber-400 mb-2">L144 – Ancistrus Short Body</h4>
          <p class="text-sm text-slate-300">Variedad corporal del Ancistrus con cuerpo acortado por mutación. Mismo cuidado que el estándar pero con mayor predisposición a problemas de vejiga por la compresión interna. Apariencia característica y compacta.</p>
        </div>
        <div class="bg-slate-900 text-white p-5 rounded-2xl">
          <h4 class="font-bold text-amber-400 mb-2">L397 / L137 – Hypancistrus</h4>
          <p class="text-sm text-slate-300">Género con algunos de los patrones más espectaculares del hobby. <i>H. contradens</i> y <i>H. debilittera</i>. Exigen agua muy blanda, cálida y buena corriente. Omnívoros con mayor componente proteínico que otros loricáridos.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Enfermedades y Problemas Frecuentes</h3>
      <div class="space-y-4 my-6">
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Heces Blancas / Acuosas</h4>
          <p class="text-sm text-red-800">El síntoma de alarma más claro en loricáridos. Indica intestino vacío (no comen) o infección parasitaria interna (<i>Hexamita</i> o nematodos). Si el pez come normalmente pero las heces son blancas, tratar con Metronidazol. Si no come, mejorar la dieta con alimentos de mayor palatabilidad (gusanos de sangre + calabacín).</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Pérdida de Color / Palidez</h4>
          <p class="text-sm text-red-800">Un Ancistrus pálido puede indicar: (1) estrés por calidad de agua (revisar nitratos), (2) falta de madera en la dieta, (3) enfermedad interna. Primero cambiar el 30% del agua y añadir madera. Si en 48h no mejora, investigar más.</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Flotación / Problemas de Flotabilidad</h4>
          <p class="text-sm text-red-800">Los loricáridos rara vez tienen problemas de vejiga natatoria como los peces con cuerpo de torpedo, pero pueden verse flotando en la superficie si hicieron un cambio de temperatura brusco o si hay gas en el tracto digestivo. Revisar la temperatura y asegurar que la dieta incluye suficiente fibra (madera + verduras).</p>
        </div>
        <div class="bg-red-50 p-5 rounded-xl border border-red-100">
          <h4 class="font-bold text-red-900 mb-2">Finrot / Rasgado de Aletas</h4>
          <p class="text-sm text-red-800">Las variedades de aleta larga (Longfin) son especialmente susceptibles. Causas: compañeros de acuario agresivos que muerden las aletas, o calidad de agua deficiente. Tratamiento: mejora de calidad de agua + antibacteriano suave. Los cortes limpios cicatrizan solos con agua de calidad.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Reproducción del Ancistrus en Casa</h3>
      <p>La reproducción del Ancistrus es de los eventos más satisfactorios del hobby. A diferencia de muchos peces, el proceso es observable y predecible.</p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">1. Preparar la Cueva</h4>
          <p class="text-sm text-slate-600">Necesitas una cueva de arcilla, bambú o PVC de tamaño justo para el macho: debe caber ajustado pero cómodamente. Demasiado grande y el macho no la defenderá; demasiado pequeña y no podrá girar dentro. Diámetro ideal: 1.5x el cuerpo del macho.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">2. El Cortejo y la Puesta</h4>
          <p class="text-sm text-slate-600">El macho limpia el interior de la cueva obsesivamente durante 24-48h. Atrae a la hembra que entra brevemente para depositar 30-150 huevos amarillos en las paredes. Acto seguido, el macho expulsa a la hembra y clausura la entrada.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">3. Cuidado Paterno Exclusivo</h4>
          <p class="text-sm text-slate-600">El macho es el único cuidador. Ventila los huevos constantemente con sus aletas pectorales, retira los infértiles para evitar hongos, y permanece en la cueva sin comer hasta la eclosión (5-7 días). Si hay estrés externo, puede comer los huevos — mantén el acuario tranquilo.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
          <h4 class="font-bold text-slate-900 mb-2">4. Alevines y Primera Comida</h4>
          <p class="text-sm text-slate-600">Los alevines absorben el saco vitelino durante 2-3 días sin salir de la cueva. Cuando emergen, ya pueden comer: calabacín, algas, microorganismos del biofilm. El macho los guía brevemente pero los alevines son autónomos desde los primeros días.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Tabla Comparativa de Especies</h3>
      <div class="overflow-x-auto my-6">
        <table class="w-full text-sm border-collapse">
          <thead>
            <tr class="bg-slate-900 text-white">
              <th class="p-3 text-left rounded-tl-xl">Especie</th>
              <th class="p-3 text-center">Tamaño</th>
              <th class="p-3 text-center">Dificultad</th>
              <th class="p-3 text-center">Algas</th>
              <th class="p-3 text-center rounded-tr-xl">Para principiantes</th>
            </tr>
          </thead>
          <tbody>
            <tr class="bg-amber-50 border-b border-amber-100">
              <td class="p-3 font-bold">Ancistrus sp.</td>
              <td class="p-3 text-center">8-12 cm</td>
              <td class="p-3 text-center text-green-700 font-bold">Fácil</td>
              <td class="p-3 text-center">Alta</td>
              <td class="p-3 text-center">✅ Sí</td>
            </tr>
            <tr class="bg-white border-b border-slate-100">
              <td class="p-3 font-bold">Otocinclus sp.</td>
              <td class="p-3 text-center">3-4 cm</td>
              <td class="p-3 text-center text-blue-700 font-bold">Intermedio</td>
              <td class="p-3 text-center">Muy alta</td>
              <td class="p-3 text-center">⚠️ Con caution</td>
            </tr>
            <tr class="bg-amber-50 border-b border-amber-100">
              <td class="p-3 font-bold">Hypancistrus spp.</td>
              <td class="p-3 text-center">8-15 cm</td>
              <td class="p-3 text-center text-orange-700 font-bold">Avanzado</td>
              <td class="p-3 text-center">Baja</td>
              <td class="p-3 text-center">❌ No</td>
            </tr>
            <tr class="bg-white border-b border-slate-100">
              <td class="p-3 font-bold">Baryancistrus spp.</td>
              <td class="p-3 text-center">15-30 cm</td>
              <td class="p-3 text-center text-orange-700 font-bold">Avanzado</td>
              <td class="p-3 text-center">Media</td>
              <td class="p-3 text-center">❌ No</td>
            </tr>
            <tr class="bg-amber-50">
              <td class="p-3 font-bold rounded-bl-xl">Pterygoplichthys</td>
              <td class="p-3 text-center">40-60 cm</td>
              <td class="p-3 text-center text-green-700 font-bold">Fácil</td>
              <td class="p-3 text-center">Muy alta</td>
              <td class="p-3 text-center rounded-br-xl">❌ Solo estanques</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Preguntas Frecuentes</h3>
      <div class="space-y-4 my-6">
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Cuántos Ancistrus puedo tener en un acuario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Los machos son territoriales entre sí — 2 machos en el mismo acuario van a pelear por las cuevas. La combinación ideal es 1 macho + 2-3 hembras en un acuario de 80L+. También puedes tener solo hembras sin problemas, o un solo ejemplar por acuario.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿Mi Ancistrus limpiará el acuario?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Parcialmente. Mantendrán vidrios y decoración libres de algas, pero <strong>no eliminan restos de comida ni excreciones de otros peces</strong>. El «limpiador del acuario» es un mito — el Ancistrus complementa un buen filtro y cambios de agua regulares, no los reemplaza.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿El Ancistrus dañará mis plantas?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Generalmente no — se alimentan de las algas que crecen sobre las hojas, no de la hoja en sí. Excepciones: plantas de hojas muy blandas como Vallisneria o Ceratophyllum pueden tener perforaciones si el Ancistrus tiene hambre. Mantén siempre calabacín disponible y no habrá problema.</p>
        </div>
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h4 class="font-bold text-slate-900 mb-2">¿A qué temperatura ideal mantener al Ancistrus?</h4>
          <p class="text-sm text-slate-700 leading-relaxed">Para la vida diaria: 24-27°C. Para reproducción: una bajada temporal a 22-23°C seguida de un retorno a 26-27°C puede estimular la puesta. Para comportamiento más activo y mayor apetito: 25-26°C. Evita temperaturas por encima de 30°C (estrés térmico) y por debajo de 20°C (peligro real).</p>
        </div>
      </div>

      <div class="bg-blue-900 text-white p-8 rounded-[2rem] my-8 shadow-xl">
        <h4 class="text-xl font-bold mb-4">🎯 El Error Más Costoso</h4>
        <p class="text-blue-100 leading-relaxed italic">«Creer que el Ancistrus "limpia el acuario" y no necesita alimentación adicional. Ningún pez vive solo de algas — especialmente en acuarios limpios donde hay poca alga disponible. Calabacín blanqueado 3 veces por semana + pastillas de spirulina al anochecer + madera siempre disponible: esta es la dieta mínima para un loricárido saludable. Un Ancistrus bien alimentado vive 10-15 años. Uno mal alimentado, 2-3.»</p>
      </div>

      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.planetcatfish.com" target="_blank">Planet Catfish – Loricariidae Database (base de datos de L-numbers)</a></li>
          <li><a href="https://seriouslyfish.com" target="_blank">Seriously Fish – Ancistrus sp., Otocinclus sp. profiles</a></li>
          <li><a href="https://fishbase.se" target="_blank">FishBase – Loricariidae taxonomy</a></li>
          <li>Evers, H.G. & Seidel, I. – «Baensch Catfish Atlas Vol. 1» (Mergus, 2002)</li>
          <li>Seidel, I. – «Back to Nature Guide to L-catfishes» (Fohrman Aquaristik, 1996)</li>
          <li><a href="/peces">Peces de Pezcode – Fichas de Ancistrus y Otocinclus</a></li>
        </ul>
      </div>
    `

  }
];
