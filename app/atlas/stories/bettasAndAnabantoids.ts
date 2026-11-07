import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const bettasAndAnabantoidsStories: BehindTheGlassStory[] = [
  {
    id: 'betta',
    fishTitle: 'Betta Splendens',
    scientificName: 'Betta splendens',
    category: 'Laberíntidos',
    title: 'El respirador de los arrozales',
    character: 'Julián, arquitecto técnico en Toledo',
    perspective: 'third_person',
    narrativeTone: 'Crítico, conmovedor y divulgativo',
    centralConflict: 'Mantenimiento precario de un ejemplar de Betta splendens en un jarrón frío sin termocalentador y con la superficie cubierta por plantas plásticas.',
    twistOrDiscovery: 'Descubre la naturaleza anatómica obligada del órgano del laberinto: los bettas son respiradores aéreos facultativos/obligados que se asfixian si se les bloquea la superficie y enferman de letargo si el agua está por debajo de veinticuatro grados.',
    outcomeType: 'learning_through_loss',
    story: `Julián había colocado el pez sobre la mesa de su estudio como quien coloca una lámpara de diseño. El animal, un macho de *Betta splendens* de un rojo púrpura intenso, habitaba un cilindro de cristal de apenas tres litros sin filtro ni calefactor. En la parte superior, una corona de hojas decorativas de seda y un tapiz flotante artificial cubrían casi por completo la boca del recipiente. La dependienta de la tienda de regalos le había asegurado que los bettas «viven en huellas de buey en Tailandia, no necesitan espacio, respiran cualquier aire y son indestructibles».

Durante las primeras semanas de primavera, el pez sobrevivió gracias a la calefacción central del edificio. Pero con la llegada de las primeras noches frías de otoño, la temperatura del agua del jarrón se desplomó hasta los dieciocho grados. El betta dejó de nadar. Se posó en el fondo de gravilla tintada, inmóvil, con la aleta dorsal plegada como un abanico cerrado y el color apagado hacia un marrón mortecino.

Una noche, mientras terminaba un plano a altas horas de la madrugada, Julián escuchó un chapoteo desesperado. El pez se lanzó en vertical hacia arriba con movimientos espasmódicos, chocó contra el plástico que sellaba la superficie, no logró abrir la boca al aire y cayó exhausto hacia el fondo, respirando con una frecuencia branquial angustiosa.

Julián buscó ayuda urgente en la red y se topó con un artículo de anatomía comparada de los anabantoideos. Descubrió que el mito de la «charca estancada» era una tergiversación cruel de la realidad. En los arrozales y llanuras aluviales de Tailandia y Camboya, los bettas disponen de millones de litros de agua interconectada con vegetación viva abundante; lo único estancado es la corriente. Además, poseen el *laberinto*, un órgano respiratorio suprabranquial muy vascularizado que les permite —y exige— tomar bocanadas periódicas de aire atmosférico húmedo y caliente directamente de la superficie. Si la superficie está bloqueada o la diferencia térmica entre el agua y el aire ambiental es excesiva, el órgano se inflama o el pez se ahoga literalmente en el agua fría.

Aterrado por su ignorancia, Julián actuó esa misma madrugada. Trasladó al animal a un acuario de treinta litros dotado de calentador sumergible regulado a veintiséis grados, una filtración suave con esponja que apenas perturbaba la lámina superficial y hojas naturales flotantes de *Limnobium*. Al cabo de tres días en agua caliente y con acceso libre al aire cálido bajo la tapa, el betta volvió a desplegar sus aletas carmesíes. Nunca más volvería a considerar a un pez como un adorno de sobremesa.`,
    behindTheStory: {
      biologicalContext: 'Betta splendens es un anabantoideo dotado de un órgano suprabranquial laberíntico que complementa la respiración branquial. Requiere agua cálida (24-28°C) para mantener su tasa metabólica e inmunológica, y acceso despejado a la superficie con aire a la misma temperatura que el agua para evitar choques térmicos en el epitelio respiratorio.',
      observableSignals: [
        'Inmovilidad en el fondo y rigidez corporal producida por hipotermia (<22°C).',
        'Pérdida de coloración y líneas horizontales de estrés en los flancos.',
        'Intentos fallidos de tomar aire en la superficie si hay obstáculos mecánicos.',
        'Aparición de estreñimiento e hidropesía por ralentización metabólica inducida por frío.'
      ],
      checklistFactors: [
        'Volumen mínimo de 20 a 30 litros para un único macho (nunca jarrones ni esferas).',
        'Termocalentador regulable calibrado entre 25°C y 27°C de forma permanente.',
        'Filtro de esponja suave impulsado por aire que no genere corrientes que agoten sus aletas.',
        'Tapa en el acuario que mantenga una capa de aire caliente y húmedo sobre la superficie.'
      ],
      reasonableActions: [
        'Elevar la temperatura de forma gradual (1°C cada 4-6 horas) hasta alcanzar 26°C.',
        'Despejar inmediatamente cualquier planta artificial o elemento flotante que obstaculice la toma de aire.',
        'Instalar filtración biológica madura para procesar el amoníaco que se acumula rápido en urnas pequeñas.'
      ],
      errorsToAvoid: [
        'Mantener bettas a temperatura ambiente en invierno sin calefacción.',
        'Usar filtros potentes con corriente turbulenta que empujen al pez contra el cristal.',
        'Confundir la quietud provocada por hipotermia con "tranquilidad o descanso".'
      ],
      veterinaryNote: 'La exposición a agua fría por debajo de 20°C provoca parálisis digestiva, proliferación de bacterias oportunistas internas y fallo renal (hidropesía con escamas erizadas). Si hay ascitis evidente, se debe contactar con un veterinario de exóticos para tratamiento osmótico y antimicrobiano.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Betta splendens', url: 'https://www.seriouslyfish.com/species/betta-splendens/', scope: 'Fisiología del órgano del laberinto, hábitat natural y temperatura' },
      { name: 'FishBase - Betta splendens', url: 'https://www.fishbase.se/summary/Betta-splendens.html', scope: 'Distribución en el Sudeste Asiático y límites ambientales' }
    ]
  },
  {
    id: 'betta-crowntail',
    fishTitle: 'Betta Crowntail (Cola de Corona)',
    scientificName: 'Betta splendens var. Crowntail',
    category: 'Laberíntidos',
    title: 'Una corona que parecía rota',
    character: 'Clara, enfermera en Santander',
    perspective: 'first_person',
    narrativeTone: 'Observacional, empático y médico',
    centralConflict: 'Confusión entre la morfología natural de radios extendidos del Betta Crowntail y una verdadera podredumbre bacteriana de aletas, agravada por agua de dureza extrema y corriente excesiva.',
    twistOrDiscovery: 'Aprende a diferenciar el margen limpio y queratinizado de los radios libres del Crowntail respecto a los bordes blancuzcos y deshechos de la podredumbre bacteriana, descubriendo que el exceso de corriente deforma los radios delicados.',
    outcomeType: 'success',
    story: `Adopté a mi Betta Crowntail en una tienda donde el dependiente pretendía apartarlo porque creía que tenía «la cola comida por los hongos». Su cuerpo era de un azul zafiro intenso, pero su aleta caudal no formaba una tela continua, sino una corona gótica de radios espinosos que sobresalían como agujas libres de membrana interradial. Al mirarlo con mi deformación profesional de enfermera, pensé que aquellos extremos puntiagudos eran tejido necrótico en fase terminal.

Lo instalé en un acuario de treinta litros equipado con un filtro de cascada convencional. A los tres días, la supuesta infección empeoró drásticamente a mis ojos: los radios caudales se doblaron en las puntas, curvándose hacia adentro como ganchos desordenados, y el pez pasaba las horas escondido entre la grava, incapaz de mantenerse derecho frente al chorro de agua del filtro.

Antes de verter medicamentos antibióticos en el agua, decidí examinar una fotografía macro con una amiga veterinaria acuariófila. Me sacó de mi error de inmediato: «Clara, esa morfología no es enfermedad; es una mutación de reducción de la membrana interradial, propia de la línea Crowntail, seleccionada en Indonesia en los noventa. El pez está sano, pero tu filtro lo está destrozando».

La anatomía del Crowntail presenta una reducción de hasta el sesenta o setenta por ciento del tejido membranoso entre los radios principales de las aletas caudal, anal y dorsal. Esos radios extendidos son filamentos óseos muy flexibles protegidos por una delgada cutícula epitelial. Cuando se somete a este pez al flujo turbulento de un filtro estándar, la presión hidráulica dobla y fractura los radios desprovistos de apoyo membranoso, causando dolor mecánico y agotamiento muscular severo. Además, el agua de grifo sin tratar con taninos resecaba su mucosa.

Hice dos reformas inmediatas. Sustituí el filtro de cascada por un filtro de esponja biológico con bomba de aire a baja presión, dejando el agua prácticamente en calma chicha. Añadí hojas de *Terminalia catappa* que liberaron taninos, tiñendo el agua de un dorado suave y reforzando las defensas antimicrobianas naturales de las aletas. En una semana, los radios se relajaron, enderezándose en una corona regia y simétrica que ondeaba con gracia aristocrática. Descubrí que para curar a un ser vivo no siempre hacen falta fármacos: a menudo, basta con retirar la hostilidad del entorno.`,
    behindTheStory: {
      biologicalContext: 'La variedad Crowntail de Betta splendens exhibe una mutación autosómica dominante con penetrancia variable que inhibe el desarrollo completo de la membrana interradial de las aletas impares. Los radios óseos libres son sumamente vulnerables al choque mecánico por turbulencia hidráulica y a enganches en decoraciones rugosas.',
      observableSignals: [
        'Curvatura o enrollamiento de las puntas de los radios por estrés hidrodinámico ("curling").',
        'Ausencia de halo blanco algodonoso o reborde sangrante en los extremos (lo que descarta infección bacteriana activa).',
        'Agotamiento locomotor con permanencia prolongada en el sustrato para evitar el flujo del filtro.',
        'Recuperación de la postura radiada tras atenuar la corriente de agua.'
      ],
      checklistFactors: [
        'Filtración ultrasuave (filtro de esponja accionado por compresor de aire de caudal bajo).',
        'Decoración estrictamente vegetal o con maderas lisas y cantos rodados (prohibidas plantas artificiales rígidas o rocas volcánicas cortantes).',
        'Uso continuado de hojas de almendro indio (Terminalia catappa) para acondicionar el agua con taninos.',
        'Dureza moderada a blanda (GH 4-8 dGH, pH 6.2-7.0).'
      ],
      reasonableActions: [
        'Reducir al mínimo la corriente del filtro mediante una llave de estrangulación o deflector.',
        'Inspeccionar cualquier elemento del tanque pasando una media fina: si se engancha, desgarrará la corona del pez.',
        'Diferenciar visualmente la anatomía normal de la podredumbre bacteriana antes de medicar.'
      ],
      errorsToAvoid: [
        'Administrar antibióticos a ciegas ante radios normales de la variedad Crowntail.',
        'Instalar bombas de recirculación potentes en acuarios de bettas de aletas modificadas.',
        'Usar plásticos duros o decoraciones huecas con bordes afilados.'
      ],
      veterinaryNote: 'Si los radios óseos libres comienzan a disolverse con acumulación de masa algodonosa blanca o enrojecimiento en la base de la aleta, existe podredumbre bacteriana por Pseudomonas/Aeromonas. En ese caso se requiere aislamiento estricto y antibioterapia específica bajo prescripción veterinaria.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'International Betta Congress (IBC) - Standards for Crowntail', url: 'https://www.ibcbettas.org/', scope: 'Estándar morfológico oficial de radios libres y genética' },
      { name: 'Seriously Fish - Betta splendens', url: 'https://www.seriouslyfish.com/species/betta-splendens/', scope: 'Requisitos de caudal nulo o suave y bienestar de anabántidos' }
    ]
  },
  {
    id: 'betta-dumbo',
    fishTitle: 'Betta Dumbo / Elephant Ear',
    scientificName: 'Betta splendens var. Dumbo',
    category: 'Laberíntidos',
    title: 'Las alas pesadas de Kai',
    character: 'Álvaro, diseñador de videojuegos en Valencia',
    perspective: 'third_person',
    narrativeTone: 'Visual, dinámico y compasivo',
    centralConflict: 'Agotamiento natatorio y colapso muscular en un Betta Dumbo alojado en un acuario de cincuenta centímetros de columna de agua con corriente frontal.',
    twistOrDiscovery: 'Descubre que las aletas pectorales hipertrofiadas ("orejas de elefante") generan una resistencia hidrodinámica masiva, duplicando el gasto metabólico para ascender a respirar en acuarios profundos.',
    outcomeType: 'success',
    story: `Álvaro bautizó a su pez como Kai en homenaje a los dragones de sus videojuegos. Era un ejemplar Dumbo Ear de librea blanca nacarada cuyas aletas pectorales parecían enormes alas de mariposa de seda blanca. Cuando el pez batía aquellas dos paletas gigantescas a los costados de la cabeza, su porte resultaba hipnótico. Álvaro lo instaló en su acuario de sesenta litros tipo cubo, un elegante recipiente de casi cincuenta centímetros de profundidad con un potente filtro exterior.

Durante la primera semana, Álvaro disfrutó viéndolo revolotear entre las plantas medias. Sin embargo, al cabo de unos días, la gracia del pez se tornó en una fatiga evidente. Kai pasaba cada vez más tiempo posado sobre las hojas más altas de una *Anubias barteri*, a escasos centímetros de la superficie. Cuando descendía al fondo a recoger un pellet de alimento, la subida hacia la superficie para tomar aire se convertía en una odisea: el pez debía batir frenéticamente las pectorales, arqueando el lomo con sacudidas bruscas para vencer la gravedad y el empuje del agua profunda.

Un día, a mitad de la ascensión, Kai pareció quedarse sin fuerzas. Dejó de aletear y se hundió lentamente como una piedra hasta el sustrato, donde quedó jadeando con los opérculos dilatados.

Preocupado, Álvaro recurrió a un tratado de hidrodinámica biológica y morfometría de peces ornamentales. Lo que descubrió cambió por completo su percepción sobre la selección artificial: las aletas pectorales sobredimensionadas de la línea Dumbo no son velas propulsoras eficientes, sino frenos hidrodinámicos gigantescos. En un *Betta splendens* silvestre, las pectorales son pequeñas y transparentes, diseñadas para maniobras milimétricas en aguas someras de diez a veinte centímetros de profundidad. En la variedad Dumbo, la superficie alar aumenta hasta un cuatrocientos por ciento, incrementando de manera exponencial el arrastre y obligando al pez a quemar cantidades colosales de energía para realizar un simple ascenso respiratorio.

Álvaro desmontó el cubo esa misma tarde y trasladó a Kai a una urna panorámica "shallow" de cuarenta litros, con solo veinticinco centímetros de altura de columna de agua. Reguló el filtro para crear una superficie plácida como un espejo y colocó una hamaca de hojas flotantes a cinco centímetros del nivel superior.

El alivio de Kai fue inmediato. Con una columna de agua baja, apenas dos suaves aleteos bastaban para alcanzar la superficie sin esfuerzo. El pez recuperó la fuerza, extendió sus alas níveas sin signos de fatiga y comenzó a construir un nido de burbujas junto al borde de cristal. Álvaro aprendió que la belleza de la selección humana puede ser una trampa física si el cuidador no adapta la gravedad del hábitat a los límites del animal.`,
    behindTheStory: {
      biologicalContext: 'La variedad Dumbo (Elephant Ear) presenta una hipertrofia selectiva de las aletas pectorales. Esta morfología impone una enorme resistencia de fricción hidrodinámica (drag), reduciendo la eficiencia natatoria y provocando fatiga muscular rápida en tanques profundos (>30-40 cm) donde la necesidad de subir a respirar aire atmosférico es constante.',
      observableSignals: [
        'Dificultad evidente para ascender a la superficie, con aleteo pectoral frenético y hundimiento pasivo.',
        'Descanso constante sobre plantas altas o estructuras cercanas a la superficie para minimizar el esfuerzo de subida.',
        'Respiración branquial acelerada tras pequeños desplazamientos.',
        'Pérdida de apetito por agotamiento antes de alcanzar el alimento.'
      ],
      checklistFactors: [
        'Altura de la columna de agua baja o media: idealmente entre 20 y 30 cm de profundidad máxima.',
        'Corriente de filtración prácticamente nula a nivel superficial.',
        'Presencia obligada de plataformas de descanso elevadas (hojas de Anubias, hamacas de seda o tubos flotantes).',
        'Dieta altamente proteica y digestible para compensar el mayor gasto metabólico de locomoción.'
      ],
      reasonableActions: [
        'Reducir el nivel de agua del acuario si se detecta que el pez sufre para alcanzar la superficie.',
        'Instalar plantas de hoja ancha a media y alta altura para que sirvan de peldaños de descanso.',
        'Orientar el retorno del filtro contra la pared trasera para disipar cualquier corriente residual.'
      ],
      errorsToAvoid: [
        'Alojar variedades de aletas hipertrofiadas en acuarios profundos de más de 45-50 cm.',
        'Obligar al pez a competir por comida con nadadores rápidos en el fondo del tanque.',
        'Ignorar signos de agotamiento físico considerándolos simple pereza.'
      ],
      veterinaryNote: 'El sobreesfuerzo crónico de natación en laberíntidos puede generar acidosis láctica e insuficiencia cardíaca congestiva. Si el pez muestra incapacidad total de despegarse del fondo, se debe reducir de inmediato la columna de agua a 10 cm en una bandeja flotante con aireación periférica.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'International Betta Congress (IBC) - Big Ear / Dumbo Standards', url: 'https://www.ibcbettas.org/', scope: 'Parámetros morfológicos de aletas pectorales gigantes' },
      { name: 'Seriously Fish - Betta splendens', url: 'https://www.seriouslyfish.com/species/betta-splendens/', scope: 'Requisitos de profundidad somera y respiración en superficie' }
    ]
  },
  {
    id: 'betta-halfmoon',
    fishTitle: 'Betta Halfmoon (Media Luna)',
    scientificName: 'Betta splendens var. Halfmoon',
    category: 'Laberíntidos',
    title: 'El peso de los ciento ochenta grados',
    character: 'Marina, ilustradora científica en Sevilla',
    perspective: 'in_media_res',
    narrativeTone: 'Introspectivo, agudo y analítico',
    centralConflict: 'Autolesión por mordisqueo de la aleta caudal (tail biting) en un Betta Halfmoon de gran volumen de aleta debido al aburrimiento ambiental y al peso del velo.',
    twistOrDiscovery: 'Descubre que los bettas Halfmoon con abanico caudal completo de 180° sufren estrés por el lastre de su propia aleta y recurren a morderse la cola cuando el entorno es monótono o la corriente los desestabiliza.',
    outcomeType: 'success',
    story: `El desgarro en la aleta de Apolo no tenía bordes blancos ni aspecto de podredumbre bacteriana: era un corte limpio y semicircular en el centro exacto de su majestuoso abanico caudal de ciento ochenta grados. Marina se quedó helada ante el acuario de cuarenta litros. Había cuidado los parámetros con rigor de laboratorio: cero amonio, cero nitritos, cinco de nitratos, hojas de catappa en infusión y temperatura constante en veintiséis grados. No había rocas filosas ni compañeros de tanque que pudieran haberle mordido.

Al día siguiente, el misterio se transformó en estupor. Oculta tras un biombo en su estudio, Marina observó a Apolo en plena luz diurna. El pez comenzó a girar sobre sí mismo en un círculo cerrado y veloz, persiguiéndose la cola como un cachorro histérico hasta que, con un movimiento seco de la mandíbula, atrapó el borde posterior de su propia aleta caudal y arrancó un nuevo fragmento de velo.

El fenómeno la dejó perpleja. Consultó artículos de etología veterinaria aplicada a la acuariofilia y descubrió la pesadilla del *tail biting* (automutilación caudal) en la variedad Halfmoon.

Los criadores llevan décadas seleccionando bettas capaces de abrir sus aletas en un semicírculo perfecto de ciento ochenta grados con ramificaciones terciarias y cuaternarias en los radios. Pero esa deslumbrante capa de seda tiene un coste biomecánico colosal: cuando el pez nada, la aleta empapada actúa como un paracaídas subacuático que tira de la columna vertebral y sobrecarga el pedúnculo caudal. Algunos ejemplares de temperamento activo, al sentirse lastrados por el enorme peso o al verse confinados en un entorno visualmente estéril sin desafíos cognitivos, canalizan su frustración mordiendo aquello que les impide nadar con ligereza: su propia cola.

Marina comprendió que la solución no era un medicamento, sino un cambio radical en la psicología ambiental de su inquilino. Primero, eliminó cualquier vestigio de corriente residual instalando una flauta perforada contra el cristal. Después, aplicó enriquecimiento ambiental: introdujo caracoles cebra (*Neritina*) para que tuviera estímulos móviles que observar sin peligro de agresión, cambió de lugar ramas flotantes cada semana para romper la monotonía del territorio y programó breves sesiones de entrenamiento diario con un espejo de dos minutos para permitirle desplegar su agresividad territorial controlada.

La automutilación cesó de inmediato. En los meses siguientes, la aleta regeneró su tejido membranoso con un borde translúcido que poco a poco recuperó el color azul eléctrico. Marina entendió que los animales cautivos con modificaciones anatómicas extremas no solo necesitan agua limpia: necesitan una mente activa y un entorno que no los asfixie bajo el peso de su propia belleza.`,
    behindTheStory: {
      biologicalContext: 'La variedad Halfmoon posee un ángulo de apertura caudal de 180° con radios hiperramificados. Este volumen de aleta genera un arrastre severo que altera el centro de gravedad del pez. El comportamiento de automutilación (tail-biting) es una estereotipia patológica desencadenada por estrés por arrastre, frustración locomotora o falta de estímulos enriquecedores.',
      observableSignals: [
        'Muescas limpias, redondeadas y simétricas en la aleta caudal sin necrosis en los bordes.',
        'Conducta de giro circular frenético persiguiéndose la parte posterior del cuerpo.',
        'Aparición de desgarros de la noche a la mañana en ausencia de rocas afiladas o peces agresores.',
        'Pérdida de la postura horizontal de natación, tendiendo a hundirse de cola.'
      ],
      checklistFactors: [
        'Filtración con corriente nula o dispersa para minimizar el esfuerzo de arrastre de las aletas.',
        'Enriquecimiento ambiental continuo con plantas naturales, escondites y estímulos visuales seguros.',
        'Sesiones muy breves de estimulación con espejo (1-2 minutos al día) para permitir desahogo territorial.',
        'Mantenimiento de excelente calidad de agua con taninos para evitar infecciones en las zonas mordidas.'
      ],
      reasonableActions: [
        'Retirar cualquier fuente de corriente que fuerce al pez a luchar contra el agua.',
        'Añadir hojas de Terminalia catappa para desinfectar las heridas por mordisco y prevenir hongos.',
        'Reorganizar periódicamente pequeños elementos vegetales para estimular la curiosidad del pez.'
      ],
      errorsToAvoid: [
        'Tratar el tail-biting con medicamentos para podredumbre bacteriana aletas sin cambiar el ambiente.',
        'Dejar el espejo puesto durante horas, lo que produce agotamiento físico letal por furia continuada.',
        'Mantener a un Halfmoon en tanques desnudos sin estimulación sensorial.'
      ],
      veterinaryNote: 'Los desgarros autoinfligidos pueden colonizarse secundariamente por Saprolegnia o Aeromonas. Si los bordes de la herida se vuelven rojos, necróticos o presentan filamentos lanosos, se debe instaurar terapia tópica o baños antisépticos guiados por veterinario.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'International Betta Congress (IBC) - Halfmoon Breeding & Morphology', url: 'https://www.ibcbettas.org/', scope: 'Selección de la apertura de 180° y biomecánica' },
      { name: 'Aquarium Science - Tail Biting in Long-Finned Bettas', url: 'https://aquariumscience.org/', scope: 'Etiología del estrés conductual y automutilación caudal' }
    ]
  },
  {
    id: 'betta-plakat',
    fishTitle: 'Betta Plakat (PK)',
    scientificName: 'Betta splendens var. Plakat',
    category: 'Laberíntidos',
    title: 'El cazador de aletas cortas',
    character: 'Raúl, aficionado a las gambas ornamentales en Zaragoza',
    perspective: 'first_person',
    narrativeTone: 'Ágil, realista y aleccionador',
    centralConflict: 'Depredación fulminante de una colonia reproductora de gambas Neocaridina tras introducir un Betta Plakat con la falsa creencia de que era pacífico y lento.',
    twistOrDiscovery: 'Descubre que la variedad Plakat conserva la morfología atlética y la velocidad explosiva del pez luchador silvestre, convirtiéndolo en un cazador de emboscada letal para invertebrados pequeños.',
    outcomeType: 'learning_through_loss',
    story: `Mi confusión visual costó cara en el gambario. Durante años había tenido bettas de velo largo y media luna; peces majestuosos pero lentos, que nadaban con la parsimonia de un galeón barroco y a los que mis gambas *Neocaridina* esquivaban con un simple salto abdominal cada vez que se cruzaban por el sustrato. Cuando vi en la tienda a un Betta Plakat de color cobre metálico —cuerpo compacto, aleta caudal corta y redondeada, y una mirada inquisitiva y vivaz—, asumí que sería un compañero igualmente inofensivo para mi preciado gambario de sesenta litros.

«Es un Plakat», me advirtió el vendedor. «Aletas de combate tradicional». No le presté suficiente atención. En mi cabeza, un betta seguía siendo ese pececillo perezoso que flota plácidamente bajo una hoja.

Solté al pez en el tanque tras una cuidadosa aclimatación. Durante los primeros cinco minutos, exploró el perímetro con una soltura que me dejó sin aliento. A diferencia de las variedades de aleta larga, el Plakat no sufre el lastre del arrastre hidrodinámico: su morfología es prácticamente idéntica a la de las formas de combate seleccionadas en Tailandia durante siglos. Su aceleración es fulgurante, su maniobrabilidad entre la vegetación es quirúrgica y su instinto depredador permanece intacto y afilado.

A los diez minutos de encender la luz, presencié la catástrofe. Una hembra ovada de gamba *Red Cherry* cruzó un claro sobre el musgo de Java. El Plakat se detuvo en seco, curvó el cuerpo en una ese perfecta con súbita tensión muscular y, en una fracción de segundo que el ojo humano apenas pudo seguir, se lanzó en picado. Su mandíbula inferior protáctil atrapó al crustáceo por el cefalotórax, lo sacudió contra la madera con la ferocidad de una orca y se lo tragó de dos bocanadas.

Antes de que pudiera coger la red de captura, el pez ya había acorralado y devorado a otras dos gambas juveniles. Su agilidad era imparable: se metía en grietas microscópicas de las raíces, olfateaba bajo las piedras y embestía con precisión milimétrica.

Me costó media hora de nervios capturarlo sin destrozar el paisajismo. Tuve que trasladarlo a un acuario específico de cuarenta litros decorado con hojas y ramas donde se convirtió en el amo indiscutible, alimentado con insectos y larvas. Mis gambas supervivientes se refugiaron en lo más profundo del musgo. Comprendí entonces la verdadera anatomía de la especie: el Betta Plakat no es un adorno de aletas recortadas; es un atleta depredador de primer orden al que la evolución dotó de velocidad pura para cazar todo aquello que quepa en su boca.`,
    behindTheStory: {
      biologicalContext: 'La variedad Plakat (del tailandés "pla kat", pez luchador) mantiene la anatomía ancestral hidrodinámica de Betta splendens. Con aletas cortas y pedúnculo caudal musculoso, posee una capacidad natatoria de alta aceleración que lo convierte en un depredador de emboscada sumamente eficiente contra microcrustáceos y larvas.',
      observableSignals: [
        'Natación veloz, rectilínea y sin oscilación pesada del cuerpo.',
        'Fijación visual intensa hacia el sustrato rastreando movimientos de invertebrados.',
        'Ataques en resorte ("S-shape striking") con aceleración explosiva.',
        'Capacidad extraordinaria para saltar fuera del agua persiguiendo presas en superficie.'
      ],
      checklistFactors: [
        'Acuarios cerrados con tapa hermética obligatoria: su musculatura les permite saltos de más de diez centímetros.',
        'Incompatibilidad con gambas ornamentales (Neocaridina, Caridina) de cualquier tamaño.',
        'Espacio amplio de nado horizontal (acuarios de 40 a 60 litros) para canalizar su alta actividad.',
        'Enriquecimiento con alimento vivo (daphnia, artemia, larvas de mosquito) acorde a su instinto cazador.'
      ],
      reasonableActions: [
        'Separar inmediatamente al pez de cualquier gambario o acuario con alevines.',
        'Instalar tapas seguras sin aberturas mayores a unos pocos milímetros.',
        'Ofrecer dieta variada rica en proteína entera para saciar su requerimiento nutricional activo.'
      ],
      errorsToAvoid: [
        'Alojar Bettas Plakat en gambarios comunitarios bajo el mito de que "las gambas son muy rápidas".',
        'Confundir un Betta Plakat con una hembra de aleta corta o asumir que carece de territorialidad.',
        'Dejar el tanque destapado durante la noche.'
      ],
      veterinaryNote: 'La ingestión de gambas de caparazón quitinoso grueso en ejemplares voraces puede provocar impactación esofágica o estomacal transitoria. Si el pez muestra regurgitación forzada o disnea, se debe suspender la alimentación durante 48 horas en agua a 27°C.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'International Betta Congress (IBC) - Plakat Standards', url: 'https://www.ibcbettas.org/', scope: 'Morfología tradicional de combate y estándar técnico' },
      { name: 'Seriously Fish - Betta splendens', url: 'https://www.seriouslyfish.com/species/betta-splendens/', scope: 'Etología de caza y requerimientos ecológicos' }
    ]
  },
  {
    id: 'gourami-perla',
    fishTitle: 'Gourami Perla',
    scientificName: 'Trichopodus leerii',
    category: 'Laberíntidos',
    title: 'El laberinto y el tacto',
    character: 'Carmen, profesora de educación especial en Murcia',
    perspective: 'third_person',
    narrativeTone: 'Delicado, sensorial y descriptivo',
    centralConflict: 'Estrés sensorial y timidez extrema en una pareja de gouramis perla alojados en un acuario con corriente turbulenta y compañeros agresivos de superficie.',
    twistOrDiscovery: 'Descubre la asombrosa función somatosensorial y gustativa de las aletas pélvicas filamentosas de Trichopodus leerii: son órganos táctiles con yemas gustativas que el pez utiliza para "leer" el entorno y a su pareja en aguas calmas y umbrosas.',
    outcomeType: 'success',
    story: `Para Carmen, el gourami perla siempre había sido la cumbre de la elegancia en la acuariofilia de agua dulce. Con su mosaico infinito de puntos nacarados que cubren el cuerpo como una cota de perlas, su garganta anaranjada incandescente en el macho y esa línea negra en zigzag que recorre el flanco, *Trichopodus leerii* parecía sacado de un tapiz oriental. Mantenía una pareja en un acuario de ciento ochenta litros, pero durante las primeras semanas algo no funcionaba: los peces vivían aterrorizados, ocultos tras el difusor de CO2, con sus larguísimos filamentos pélvicos plegados contra el vientre.

El problema era doble: una potente bomba de corriente que ondulaba con fuerza la superficie del agua y un grupo de barbos inquietos que picoteaban curiosos cualquier elemento flotante que se moviera.

Carmen observó con atención a través del cristal. Los dos filamentos que nacen en la base pectoral de los gouramis no son simples restos anatómicos de aletas; son auténticas antenas sensoriales modificadas, repletas de mecanorreceptores y papilas gustativas que los peces extienden hacia adelante como bastones de ciego para palpar la vegetación, identificar el alimento y acariciarse mutuamente durante los rituales de apaciguamiento social. En aguas agitadas y rodeados de peces nerviosos, los gouramis se sentían sensorialmente bombardeados y vulnerables, pues cada choque de corriente desorientaba sus delicadas antenas táctiles.

Carmen intervino con delicadeza pedagógica. Reubicó a los barbos en otro acuario, redujo el caudal del filtro dirigiendo la salida hacia el cristal para dejar la superficie en calma casi absoluta e introdujo una alfombra flotante de *Ceratopteris thalictroides* y hojas de almendro indio.

El efecto fue conmovedor. Apenas el agua se calmó, la pareja emergió de la penumbra. Extendieron sus filamentos hacia adelante en un ángulo de noventa grados respecto al cuerpo, palpando suavemente los tallos de las plantas sumergidas. Cuando se encontraron en el centro del tanque, el macho extendió uno de sus filamentos y tocó con una caricia milimétrica el flanco de la hembra, quien respondió con un contacto idéntico sobre el dorso de él.

Días después, bajo la sombra de las plantas flotantes, el macho comenzó a tejer un sofisticado nido de burbujas mucosas, transportando burbujas de aire con la boca en una superficie imperturbable. Carmen comprendió que la paz de un pez laberíntido no depende de la comida que cae del cielo, sino del respeto a sus sentidos más íntimos.`,
    behindTheStory: {
      biologicalContext: 'Trichopodus leerii es un anabantoideo de pantanos y turberas del sudeste asiático caracterizado por aletas pélvicas filiformes modificadas. Estas estructuras contienen miles de células quimiorreceptoras (yemas gustativas) y mecanorreceptores táctiles indispensables para la orientación en aguas turbias y la comunicación intraespecífica.',
      observableSignals: [
        'Filamentos pélvicos plegados e inmóviles contra el vientre (indicio de estrés o intimidación).',
        'Permanencia asustadiza en el fondo o detrás del equipamiento técnico.',
        'Incapacidad para construir o mantener nidos de burbujas debido al movimiento superficial del agua.',
        'Extensión libre de las antenas pélvicas hacia delante explorando el entorno cuando se sienten seguros.'
      ],
      checklistFactors: [
        'Superficie de agua completamente en calma o con corriente laminar ultrasuave.',
        'Presencia obligatoria de plantas flotantes (Ceratopteris, Pistia, Limnobium) para anclar el nido de burbujas.',
        'Compañeros de tanque pacíficos que no mordisqueen ni tiren de los filamentos táctiles.',
        'Acuario con altura mínima de 40-50 cm y volumen de al menos 120-150 litros para una pareja o trío.'
      ],
      reasonableActions: [
        'Atenuar el flujo del filtro mediante flautas orientadas contra los cristales o boquillas difusoras anchas.',
        'Retirar de inmediato especies mordedoras de aletas (como tetras agresivos o barbos en grupos pequeños).',
        'Fomentar una cobertura vegetal flotante densa que bloquee el cincuenta por ciento de la superficie.'
      ],
      errorsToAvoid: [
        'Mantener gouramis perla con filtros de corriente turbulenta o generadores de olas.',
        'Alojar machos múltiples en acuarios medianos: se perseguirán en época de celo.',
        'Ignorar desgarros en los filamentos pélvicos, que pueden derivar en infecciones por micosis.'
      ],
      veterinaryNote: 'Las aletas táctiles dañadas tienen capacidad de regeneración celular si la calidad del agua es óptima. Si se observa muñón enrojecido o inflamación fúngica algodonosa, tratar con baños suaves de taninos botánicos y antiséptico suave en tanque enfermería.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Trichopodus leerii', url: 'https://www.seriouslyfish.com/species/trichopodus-leerii/', scope: 'Morfología de aletas táctiles, reproducción y hábitat de pantano' },
      { name: 'FishBase - Trichopodus leerii', url: 'https://www.fishbase.se/summary/Trichopodus-leerii.html', scope: 'Ecología en Tailandia, Malasia e Indonesia' }
    ]
  }
];

