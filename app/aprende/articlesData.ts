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
    readTime: '5 min',
    excerpt: 'Antes de meter peces, debes preparar el ecosistema. Aprende sobre el ciclo del nitrógeno y evita el "Síndrome del Acuario Nuevo".',
    content: `
      <p>El error número uno de los principiantes es comprar el acuario, llenarlo de agua y meter los peces el mismo día. Esto casi siempre resulta en peces enfermos o muertos. ¿La solución? El ciclado.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Qué es el Ciclado?</h3>
      <p>El ciclado es el proceso de crear una colonia de bacterias beneficiosas en tu filtro. Estas bacterias son responsables de transformar los desechos tóxicos de los peces en sustancias menos nocivas.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Ciclo del Nitrógeno Simplificado</h3>
      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li><strong class="text-slate-900">1. Amoniaco (NH3/NH4):</strong> Producido por heces y comida sobrante. Altamente tóxico.</li>
          <li><strong class="text-slate-900">2. Nitritos (NO2):</strong> Las bacterias 'Nitrosomonas' comen amoniaco y lo convierten en Nitritos. Aún muy tóxicos.</li>
          <li><strong class="text-slate-900">3. Nitratos (NO3):</strong> Las bacterias 'Nitrobacter' comen nitritos y los convierten en Nitratos. Estos son mucho menos tóxicos y se eliminan con cambios de agua y plantas.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Pasos para Ciclar tu Acuario</h3>
      <ol class="list-decimal pl-5 space-y-2 marker:font-bold marker:text-blue-600">
        <li>Monta el acuario con filtro, calentador y decoración.</li>
        <li>Llénalo de agua (usa anticloro) y enciende el filtro.</li>
        <li>Añade unas escamas de comida cada 2 días (esto alimentará a las primeras bacterias).</li>
        <li>Espera de 3 a 5 semanas.</li>
        <li>Cuando los tests de agua marquen Amoniaco 0 y Nitritos 0, ¡está listo!</li>
      </ol>

      <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg flex gap-3 mt-8">
        <span class="text-yellow-600 text-xl">ⓘ</span>
        <p class="text-yellow-800 text-sm italic font-medium">¡Paciencia! Un acuario bien ciclado es un acuario sano para siempre.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Mantenimiento de la Colonia Bacteriana</h3>
      <p>Una vez que el ciclo se ha completado, las bacterias vivirán principalmente en el material poroso del filtro (canutillos cerámicos, esponjas). Es vital NUNCA lavar este material con agua del grifo, ya que el cloro matará instantáneamente a la colonia, causando un pico de amoníaco que podría ser fatal para tus peces.</p>
      
      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Curva Pro: Monitoreo Científico</h3>
      <p>Un acuarista avanzado no solo espera 30 días, sino que monitorea la curva de nitrificación. Durante la segunda semana, es normal ver un pico masivo de Nitritos (NO2). Este es el momento más crítico y donde muchos fallan al introducir peces por ver el agua "clara". El agua cristalina no significa agua sana; solo los tests químicos de gotas pueden confirmar que el ciclo ha terminado.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.org - Nitrogen Cycle in Aquatic Environments</a></li>
          <li><a href="https://www.practicalfishkeeping.co.uk" target="_blank">Practical Fishkeeping - The Filter Cycle</a></li>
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
    readTime: '3 min',
    excerpt: 'Cómo detectar y curar el Ichthyophthirius multifiliis rápidamente antes de que afecte a todo el tanque.',
    content: `
      <p>El 'Ich' es quizás la enfermedad más común en acuarios tropicales. Es un parásito protozoo que se manifiesta como pequeños puntos blancos (como granos de sal o azúcar) en el cuerpo y aletas del pez.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">¿Por qué aparece?</h3>
      <p>Generalmente por estrés térmico (cambios bruscos de temperatura) o por introducir peces nuevos sin una cuarentena adecuada. El estrés baja las defensas inmunológicas del pez, permitiendo que el parásito se ancle en su piel.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tratamiento Efectivo (Termoterapia)</h3>
      <p>Si tienes peces tropicales resistentes, la termoterapia es el método más natural y efectivo para acelerar el ciclo del parásito y eliminarlo:</p>

      <div class="bg-blue-50 border border-blue-100 rounded-xl p-6 text-sm space-y-3 my-6">
        <ul class="list-disc pl-4 space-y-2 text-slate-700">
          <li>Sube la temperatura gradualmente (1 grado cada hora) hasta llegar a 30°C o 31°C si los peces lo toleran.</li>
          <li>Mantén la temperatura alta durante al menos 10-14 días, incluso si los puntos desaparecen antes.</li>
          <li>El calor acelera el ciclo de vida del parásito, forzándolo a abandonar al pez y morir en el agua donde es vulnerable.</li>
          <li><strong>Crítico:</strong> Aumenta la oxigenación (aireadores) ya que el agua caliente retiene mucho menos oxígeno disuelto.</li>
        </ul>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Uso de Medicamentos</h3>
      <p>Si la termoterapia no es viable, usa medicamentos basados en Verde de Malaquita o Formaldehído. Recuerda retirar el carbón activo del filtro durante el tratamiento, de lo contrario, absorberá el medicamento y no hará efecto.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://fishbase.se" target="_blank">FishBase.se - Parasitic diseases in freshwater</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'plantado',
    title: 'Acuario Plantado: Guía para Principiantes',
    tag: 'Avanzado',
    tagColor: 'bg-indigo-100 text-indigo-700',
    readTime: '12 min',
    excerpt: 'Descubre el mundo del Aquascaping. Todo lo que necesitas saber sobre luz, sustrato nutritivo, CO2 y fertilización.',
    content: `
      <p>Un acuario plantado, o "Nature Aquarium", es un ecosistema donde las plantas son las protagonistas. No solo aportan una estética natural impresionante, sino que actúan como un filtro biológico vivo, consumiendo nitratos y oxigenando el agua.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">El Triángulo del Equilibrio</h3>
      <p>Para tener éxito, debes balancear tres pilares. Si uno falla, el sistema se colapsa y aparecen las molestas algas:</p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100 my-6">
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">1. Iluminación</h4>
          <p class="text-sm">Se necesitan pantallas LED de espectro completo. La intensidad se mide en PAR o lúmenes (aprox. 30-50 lm/litro para plantas exigentes).</p>
        </div>
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">2. Nutrientes</h4>
          <p class="text-sm">Las plantas necesitan Nitrógeno, Fósforo y Potasio (NPK), además de hierro y microelementos.</p>
        </div>
        <div>
          <h4 class="font-bold text-indigo-900 mb-2 underline">3. Carbono (CO2)</h4>
          <p class="text-sm">El carbono es el bloque de construcción de las plantas. En acuarios High Tech, el CO2 presurizado es esencial for el crecimiento rápido.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tipos de Plantas según Requerimientos</h3>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong>Low Tech:</strong> Anubias, Helechos de Java, Cryptocorynes. Requieren poca luz y no necesitan CO2. Son perfectas para empezar.</li>
        <li><strong>Medium Tech:</strong> Ambulias, Higrophilas, Vallisnerias. Necesitan una iluminación media y agradecen el abonado líquido.</li>
        <li><strong>High Tech:</strong> Plantas tapizantes (Cuba, Montecarlo), Rotalas rojas. Exigen luz intensa, sustrato nutritivo y CO2 obligatorio.</li>
      </ul>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.tropica.com" target="_blank">Tropica.com - Plant Care Guides</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'filtracion',
    title: 'La Ciencia de la Filtración Acuática',
    tag: 'Técnico',
    tagColor: 'bg-slate-100 text-slate-700',
    readTime: '10 min',
    excerpt: 'Mecánica, biológica y química. Entiende cómo funciona cada etapa para mantener un agua cristalina y saludable.',
    content: `
      <p>El filtro es el componente técnico más importante de cualquier acuario. No solo mantiene el agua clara visualmente, sino que procesa los desechos químicos invisibles que podrían matar a tus peces en cuestión de horas.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Las 3 Etapas de un Filtro Profesional</h3>
      <div class="space-y-4 my-6">
        <div class="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <h4 class="font-bold text-blue-600 mb-2">1. Filtración Mecánica</h4>
          <p class="text-sm">Esponjas de diferentes densidades y perlón (guata). Su misión es atrapar partículas gruesas, restos de plantas y comida para que no lleguen a la siguiente etapa.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <h4 class="font-bold text-green-600 mb-2">2. Filtración Biológica (El Corazón)</h4>
          <p class="text-sm">Materiales ultra-porosos como canutillos cerámicos o Matrix. Aquí se alojan los millones de bacterias nitrosogrupales y nitrobacter que procesan el amoniaco. Este material es sagrado: nunca se cambia, solo se enjuaga levemente.</p>
        </div>
        <div class="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <h4 class="font-bold text-purple-600 mb-2">3. Filtración Química</h4>
          <p class="text-sm">Carbón activo o resinas sintéticas. Se utilizan para eliminar olores, coloraciones del agua por troncos o restos de medicamentos tras un tratamiento.</p>
        </div>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Tipos de Filtros comunes</h3>
      <ul class="list-disc pl-5 space-y-2">
        <li><strong>Filtro de Cascada (Mochila):</strong> Estético, fácil de limpiar pero con capacidad biológica limitada.</li>
        <li><strong>Filtro Externo (Canister):</strong> El mejor para acuarios grandes. Gran capacidad de carga y muy silencioso.</li>
        <li><strong>Filtro de Esponja:</strong> El favorito para cría y acuarios de gambas. Funciona con aire y es muy seguro.</li>
      </ul>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.eheim.com" target="_blank">EHEIM Service - Filtration Principles</a></li>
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
    readTime: '10 min',
    excerpt: 'Identifica y trata podredumbre de aletas, hongos y otras infecciones comunes antes de que sea tarde.',
    content: `
      <p>Mantener un acuario es, en gran medida, gestionar la salud de un ecosistema cerrado. Cuando el equilibrio se rompe, los patógenos oportunistas atacan. Aquí te explicamos cómo combatir los más comunes.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">1. Podredumbre de Aletas (Bacteriana)</h3>
      <p>Las aletas parecen deshilachadas, rotas o con bordes sanguinolentos. Suele ser causada por bacterias del género <i>Aeromonas</i> o <i>Pseudomonas</i>, detonadas por mala calidad del agua.</p>
      <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 my-4">
        <p><strong>Tratamiento:</strong> Mejora inmediata de la calidad del agua (cambios del 30% diarios). Si persiste, usa antibacterianos comerciales o sal de acuario (1-3g por litro) si los peces lo toleran.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">2. Hongos (Saprolegnia / Achlya)</h3>
      <p>Se manifiesta como mechones blancos con textura de algodón en el cuerpo, boca o aletas. Generalmente aparecen en zonas donde el pez ya tenía una herida previa.</p>
      <div class="bg-slate-50 p-4 rounded-xl border border-slate-200 my-4">
        <p><strong>Tratamiento:</strong> Baños de sal o fungicidas basados en Fenoxietanol. Es vital eliminar la causa del estrés original para evitar recurrencias.</p>
      </div>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-4">Prevención: La Regla de Oro</h3>
      <p>La mejor medicina es un agua perfecta. El 90% de las enfermedades en peces domésticos desaparecen o se previenen simplemente manteniendo el Amoníaco y los Nitritos en 0, y realizando cambios de agua semanales del 25-30%.</p>
      
      <div class="mt-10 pt-6 border-t border-slate-200">
        <p class="text-xs text-slate-500 uppercase font-black mb-3 italic">Fuentes Consultadas:</p>
        <ul class="text-xs text-blue-600 space-y-1">
          <li><a href="https://www.sera.de" target="_blank">Sera Handbook - Health in Aquarium</a></li>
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
