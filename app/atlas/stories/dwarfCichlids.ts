import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const dwarfCichlidsStories: BehindTheGlassStory[] = [
  {
    id: 'ramirezi',
    fishTitle: 'Ramirezi (Cíclido Enano)',
    scientificName: 'Mikrogeophagus ramirezi',
    category: 'Cíclidos Enanos',
    title: 'La joya de los llanos',
    character: 'Alejandro, ambientólogo y acuarista de biotopo en Sevilla',
    perspective: 'first_person',
    narrativeTone: 'Cálido, técnico y apasionado',
    centralConflict: 'Mortalidad prematura y pérdida de coloración en una pareja de Mikrogeophagus ramirezi mantenida en agua dura con pH neutro y temperatura insuficiente.',
    twistOrDiscovery: 'Descubre que el Ramirezi es originario de los llanos del río Orinoco en Venezuela y Colombia, habitando aguas extremadamente cálidas (27-30°C), ácidas y sumamente desmineralizadas, donde cualquier acumulación de solutos o frío moderado deprime su sistema inmune.',
    outcomeType: 'success',
    story: `Siempre consideré al *Mikrogeophagus ramirezi* como la mariposa del mundo acuático. En un cuerpo de apenas cinco centímetros, la naturaleza ha concentrado una paleta cromática inverosímil: una cabeza dorada atravesada por una franja negra vertical que cruza un ojo rojo ardiente, flancos azul turquesa metálico salpicados de lentejuelas irisadas, una mancha negra azabache en el centro del lomo y aletas orladas de rojo y negro con los primeros radios dorsales alargados como una cresta punk.

Mis primeros dos intentos con la especie terminaron en frustración. Compré sendas parejas comerciales y las alojé en mi acuario comunitario plantado a veinticuatro grados, con agua del grifo tratada (pH 7.4 y dureza media). En ambos casos, el guion fue idéntico: a las tres semanas los peces perdieron su brillo, comenzaron a respirar con agitación cerca del fondo y murieron sin mostrar puntos blancos ni lesiones aparentes.

Me propuse no volver a comprar un Ramirezi hasta desentrañar su fisiología profunda. Viajé documentalmente a su hábitat natural: los Llanos del Orinoco, una inmensa sabana tropical inundable donde las aguas someras de los morichales y caños reciben una insolación brutal durante todo el año. En esos ecosistemas, el agua está tan desprovista de minerales que la conductividad ronda los veinte o treinta microsiemens; el pH cae con frecuencia a 5.5 debido a los ácidos húmicos de las hojas caídas y la temperatura superficial rara vez baja de los veintisiete grados, alcanzando habitualmente los veintinueve o treinta.

Confinar a este especialista térmico y osmótico en agua dura a veinticuatro grados era condenarlo a un choque de hipotermia subclínica y estrés osmorregulador continuo.

Monté un acuario dedicado de ochenta litros con agua de ósmosis inversa pura remineralizada mínimamente (GH 3, KH 1, pH 6.0), instalé dos calentadores calibrados a veintiocho grados y medio centígrados e introduje arena fina blanca, hojas secas de roble y maderas que tiñeron el agua de un tono té ambarino. Coloqué varias piedras de río planas y lisas entre la vegetación.

Cuando introduje a la nueva pareja, la respuesta biológica fue instantánea. Los colores estallaron con una intensidad nuclear. Al cabo de un mes, presencié su ritual reproductivo: limpiaron minuciosamente la superficie de una piedra plana y la hembra depositó más de ciento cincuenta huevos transparentes que ambos cuidaron con celo, abanicándolos por turnos y trasladando a las larvas recién nacidas a pequeños hoyos excavados en la arena. Alejandro aprendió que las joyas de la naturaleza no son frágiles si se las cuida en el calor de su propia cuna.`,
    behindTheStory: {
      biologicalContext: 'Mikrogeophagus ramirezi es un cíclido enano bentopelágico adaptado a las condiciones extremas de los llanos del Orinoco (Venezuela y Colombia). Requiere aguas muy cálidas (27°C a 30°C), ácidas (pH 5.0 a 6.5) y extremadamente blandas (GH 1-5 dGH, conductividad <100 µS/cm). A temperaturas inferiores a 26°C o en aguas duras, sufre inmunodepresión fulminante e infecciones bacterianas oportunistas.',
      observableSignals: [
        'Pérdida de la iridiscencia azul y palidez de la mancha negra lateral.',
        'Respiración acelerada en reposo y permanencia inmóvil en el sustrato.',
        'Desove sobre sustrato abierto (piedras planas o maderas lisas) seguido de cuidado biparental.',
        'Recuperación inmediata de la viveza cromática al elevar la temperatura por encima de 27.5°C.'
      ],
      checklistFactors: [
        'Temperatura constante entre 27.5°C y 29.5°C (no descuidar en invierno).',
        'Agua blanda y ácida (ósmosis remineralizada a GH 2-4, pH 5.5-6.5).',
        'Sustrato de arena fina suave para permitir la excavación de pozas para larvas.',
        'Compañeros muy pacíficos y tranquilos (pequeños carácidos de cardumen que no compitan por el fondo).'
      ],
      reasonableActions: [
        'Comprobar la temperatura con termómetros digitales fiables.',
        'Añadir hojas de Terminalia catappa o piñas de aliso para tamponar el pH y aportar taninos antimicrobianos.',
        'Proporcionar piedras planas lisas en zonas sombreadas para estimular la freza.'
      ],
      errorsToAvoid: [
        'Mantener Ramirezis en acuarios comunitarios fríos (22-24°C).',
        'Usar agua de grifo dura y alcalina de zonas calcáreas.',
        'Alojar con cíclidos agresivos o comedores voraces de fondo que los intimiden.'
      ],
      veterinaryNote: 'Mikrogeophagus ramirezi es sumamente propenso a infecciones sistémicas por Pseudomonas o protozoos entéricos (Hexamita) cuando se somete a estrés osmótico en aguas duras. Si se observan heces blancas o úlceras dérmicas, la prioridad médica es la corrección inmediata de los parámetros del agua antes de iniciar tratamiento farmacológico.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/', scope: 'Límites térmicos altos, química ácida y reproducción sobre sustrato' },
      { name: 'FishBase - Mikrogeophagus ramirezi', url: 'https://www.fishbase.se/summary/Mikrogeophagus-ramirezi.html', scope: 'Distribución en los llanos colombo-venezolanos y ecología' }
    ]
  },
  {
    id: 'ramirezi-balon',
    fishTitle: 'Ramirezi Balón',
    scientificName: 'Mikrogeophagus ramirezi var. Balloon',
    category: 'Cíclidos Enanos',
    title: 'La curva del destino',
    character: 'Lucía, técnica de laboratorio y acuarista compasiva en León',
    perspective: 'third_person',
    narrativeTone: 'Conmovedor, ético y de cuidados especiales',
    centralConflict: 'Dificultades locomotoras, compresión visceral e impactación digestiva en un ejemplar de Ramirezi Balón debido a su columna vertebral acortada genéticamente.',
    twistOrDiscovery: 'Descubre que la mutación "balón" induce una lordosis/cifosis esquelética que reduce el espacio de la cavidad celómica, comprimiendo la vejiga natatoria y el intestino, exigiendo dietas ultrafragmentadas y aguas en calma para no agotarse.',
    outcomeType: 'ongoing_adaptation',
    story: `Lucía no había comprado al pez: lo había rescatado de una tienda donde yacía apartado en una batería de descartes por su morfología extrema. Era un macho de Ramirezi variedad Balón, una deformidad esquelética seleccionada comercialmente en Asia que acorta drásticamente el eje anteroposterior del cuerpo, transformando la silueta ahusada del pez en una esfera casi perfecta. A pesar de su cuerpo comprimido, el animal conservaba los deslumbrantes colores de la especie: reflejos azul eléctrico, cabeza dorada y aletas ribeteadas de carmín.

Lucía lo instaló en un acuario hospital de cuarenta litros acondicionado con agua blanda a veintiocho grados. Pronto constató las severas limitaciones biomecánicas que la mutación imponía a su pequeño inquilino, al que llamó Pipino.

Pipino no podía nadar con la soltura horizontal de un Ramirezi silvestre: su nado era un bamboleo continuo y forzado, batiendo las aletas pectorales a una velocidad frenética para mantener el equilibrio hidrostático. La columna vertebral acortada forzaba una curvatura cóncava que comprimía los órganos internos; el estómago, el hígado y el intestino se encontraban hacinados en la mitad del espacio biológico normal, presionando directamente la cámara de la vejiga natatoria.

El drama se desató al alimentarlo con gránulos secos estándar: tras comer apenas dos bolitas, Pipino comenzó a flotar de cola hacia arriba, incapaz de descender al fondo a descansar. La hinchazón intestinal más leve bloqueaba el conducto de gas de la vejiga natatoria, convirtiendo cualquier digestión en un suplicio de desequilibrio.

Lucía aplicó una rutina de cuidados intensivos adaptada a su anatomía especial. Desterró cualquier alimento seco comercial duro. Formuló papillas caseras semifluidas a base de artemia recién eclosionada, dafnia viva (cuya cáscara de quitina actúa como laxante mecánico natural) y espirulina fresca diluida. Racionó la comida en tres tomas microscópicas al día para no saturar nunca el diminuto volumen gástrico del pez. Además, redujo la corriente del filtro a un susurro imperceptible y colocó camas de musgo suave a media altura para que Pipino pudiera posarse a descansar sin gastar energía luchando contra la gravedad.

Pipino floreció dentro de sus límites. Nunca sería un atleta de aguas rápidas, pero aprendió a reconocer a Lucía, acudiendo a su mano para comer las microgotas con sus grandes ojos curiosos. Lucía comprendió que, aunque la selección artificial cree a veces caprichos dolorosos, el deber del acuarista es compensar con devoción y conocimiento la fragilidad de aquellos seres a los que el ser humano negó la perfección de su forma natural.`,
    behindTheStory: {
      biologicalContext: 'Mikrogeophagus ramirezi var. Balloon es una variedad obtenida mediante la fijación de mutaciones que producen anomalías en el desarrollo vertebral (lordosis/cifosis congénita y fusión de vértebras). Esta reducción volumétrica comprime severamente la cavidad celómica, provocando disfunción crónica de la vejiga natatoria, estreñimiento e intolerancia a corrientes de agua moderadas.',
      observableSignals: [
        'Nado oscilante espasmódico con gasto energético elevado para mantenerse horizontal.',
        'Tendencia a flotar de cola o perder el equilibrio hidrostático tras la ingestión de comida seca.',
        'Agotamiento rápido con descansos prolongados apoyando el vientre en el sustrato.',
        'Sensibilidad extrema a variaciones de temperatura y calidad del agua.'
      ],
      checklistFactors: [
        'Corriente de agua nula o ultrasuave mediante filtros de esponja regulados.',
        'Alimentación exclusivamente húmeda, viva o en micro-porciones de fácil tránsito (Artemia, Daphnia).',
        'Temperatura cálida constante en 27.5-29°C para acelerar el metabolismo digestivo.',
        'Acuarios de baja altura (25-30 cm) para minimizar el esfuerzo de desplazamiento vertical.'
      ],
      reasonableActions: [
        'Hidratar previamente cualquier comida y fragmentarla en partículas ultrafinas.',
        'Instalar plataformas de descanso con plantas de hojas anchas o musgos a diferentes alturas.',
        'Monitorear diariamente la defecación para prevenir impactaciones intestinales letales.'
      ],
      errorsToAvoid: [
        'Alimentar con pellets duros secos que se hinchen dentro del tracto comprimido del pez.',
        'Alojar variedades balón en acuarios con corrientes fuertes o compañeros rápidos que los embistan.',
        'Fomentar la cría de ejemplares con malformaciones esqueléticas severas.'
      ],
      veterinaryNote: 'La deformidad esquelética comprime el pedúnculo vascular renal y la vejiga natatoria, predisponiendo a fallos hidrostáticos crónicos. En caso de inversión severa, mantener al pez en baja profundidad (10 cm de agua) con sal marina suave (1 g/L) y calor controlado.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/', scope: 'Requerimientos biológicos basales y variedades comerciales' },
      { name: 'Veterinary Record - Skeletal Deformities in Ornamental Cichlids', url: 'https://bvajournals.onlinelibrary.wiley.com/journal/20427670', scope: 'Impacto patológico de la mutación balón en la anatomía visceral de teleósteos' }
    ]
  },
  {
    id: 'ramirezi-electric-blue',
    fishTitle: 'Ramirezi Electric Blue',
    scientificName: 'Mikrogeophagus ramirezi var. Electric Blue',
    category: 'Cíclidos Enanos',
    title: 'El azul de alta mar en agua dulce',
    character: 'Rubén, estudiante de telecomunicaciones en Barcelona',
    perspective: 'first_person',
    narrativeTone: 'Tecnológico, autocrítico y disciplinado',
    centralConflict: 'Brote fulminante de bacteriosis dérmica e hidropesía en ejemplares de Ramirezi Electric Blue tras descuidar la pureza del agua.',
    twistOrDiscovery: 'Descubre que la variedad Electric Blue procede de consanguinidad cerrada para fijar la hipertrofia de iridóforos azules, heredando un sistema inmunitario sumamente frágil que no tolera nitratos por encima de diez miligramos por litro ni cargas bacterianas ambientales medias.',
    outcomeType: 'learning_through_loss',
    story: `Quedé fascinado por el Ramirezi *Electric Blue* en cuanto lo vi en la urna de exposición: parecía una criatura forjada en neón líquido, con un azul cian metálico tan deslumbrante y uniforme que cubría todo el cuerpo desde el hocico hasta la aleta caudal, opacando casi por completo las manchas negras silvestres. Parecía mentira que un pez de agua dulce pudiera lucir la intensidad cromática de una damisela de arrecife de coral.

Compré una pareja y la instalé en mi acuario de sesenta litros. Durante el primer mes todo fue euforia: los peces comían con vigor y exploraban el sustrato como dos zafiros incandescentes. Pero mi error radicó en la confianza: durante el periodo de exámenes finales de la universidad, descuidé los cambios de agua durante tres semanas, confiando en que el filtro canister y las plantas absorberían los desechos.

El impacto en el acuario no se hizo esperar. Una tarde descubrí al macho con el vientre hinchado como un tambor, las escamas erizadas en un aspecto clásico de hidropesía y los ojos nublados por una opacidad blanquecina. A la hembra le brotaron úlceras rojas sangrantes en los costados. En dos jornadas críticas, ambos ejemplares sucumbieron al colapso renal.

Destrozado por la pérdida, realicé la autopsia técnica de mi acuario. Los nitratos estaban en treinta y cinco miligramos por litro y los fosfatos por las nubes. Para un tetra o un guppy, aquellos valores son tolerables; para un Ramirezi *Electric Blue*, eran una dosis letal.

Investigué la historia genética de la mutación. La fijación del gen Electric Blue exigió años de retrocruces consanguíneos intensivos entre líneas estrechas para suprimir los melanóforos e hiperdesarrollar los iridóforos dérmicos. Como ocurre con tantas razas hiperseleccionadas, la belleza estética tiene un precio biológico oculto: una marcada inmunodeficiencia genética. El pez carece del vigor híbrido silvestre; su barrera mucosa es delgada y sus glóbulos blancos sucumben rápidamente ante bacterias oportunistas como *Aeromonas* y *Pseudomonas* si el agua alberga la menor carga orgánica.

Aquella pérdida me transformó en un acuarista riguroso. Desinfecté la urna, instalé un equipo de ósmosis con etapa desionizadora, establecí una rutina innegociable de cambios semanales del cincuenta por ciento con agua tibia impecable y añadí filtración con lámpara ultravioleta para mantener el agua estéril. Cuando meses después volví a introducir una pareja de Electric Blue, su resplandor metálico floreció con una salud inquebrantable. Rubén mantuvo desde entonces la urna con disciplina monacal: comprendió que una variante genética de defensas reducidas exige un medio acuático de pureza bacteriana implacable.`,
    behindTheStory: {
      biologicalContext: 'Mikrogeophagus ramirezi var. Electric Blue es una mutación autosómica recesiva que produce una cobertura casi total de iridóforos azules reflectantes. La alta consanguinidad requerida para fijar la línea en criaderos comerciales reduce la diversidad del complejo mayor de histocompatibilidad (MHC), otorgándole una vulnerabilidad extrema a infecciones bacterianas sistémicas ante mínimos picos de compuestos nitrogenados.',
      observableSignals: [
        'Aparición rápida de hidropesía (vientre hinchado y escamas erizadas por fallo renal séptico).',
        'Úlceras cutáneas hiperémicas (rojas) y necrosis en la base de las aletas pectorales.',
        'Opacidad corneal o exoftalmia bilateral.',
        'Mortalidad fulminante en 24-48 horas tras el inicio de los síntomas clínicos.'
      ],
      checklistFactors: [
        'Nitratos rigurosamente controlados por debajo de 10 mg/L en todo momento.',
        'Uso obligado de agua de ósmosis remineralizada a pH 6.0-6.8 y dureza muy baja (GH 2-5).',
        'Temperatura cálida permanente en 27.5-29°C.',
        'La esterilización con clarificador UV reduce drásticamente la presión bacteriana libre en columna.'
      ],
      reasonableActions: [
        'Establecer una rutina inquebrantable de cambios de agua semanales del 30-50%.',
        'Sifonar escrupulosamente el sustrato para no permitir descomposición de detritos orgánicos.',
        'Añadir hojas botánicas de Terminalia catappa para liberar taninos con acción bacterióstatica suave.'
      ],
      errorsToAvoid: [
        'Descuidar los cambios de agua en acuarios con variedades hiperseleccionadas.',
        'Utilizar agua de red sin tratar con declorador de alta gama.',
        'Esperar a ver lesiones visibles para medir los parámetros del nitrógeno.'
      ],
      veterinaryNote: 'La hidropesía bacteriana séptica en cíclidos enanos consanguíneos tiene un pronóstico clínico infausto una vez alcanzada la fase de escamas erizadas. El tratamiento temprano con florfenicol o kanamicina bajo prescripción veterinaria en tanque hospital ofrece la única posibilidad terapéutica.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/', scope: 'Sensibilidad a la calidad del agua y parámetros químicos' },
      { name: 'Practical Fishkeeping - Electric Blue Rams: Genetics and Care', url: 'https://www.practicalfishkeeping.co.uk/', scope: 'Consanguinidad, vulnerabilidad inmunitaria y protocolo de mantenimiento' }
    ]
  },
  {
    id: 'ramirezi-golden',
    fishTitle: 'Ramirezi Golden',
    scientificName: 'Mikrogeophagus ramirezi var. Golden',
    category: 'Cíclidos Enanos',
    title: 'El oro de los ríos someros',
    character: 'Elena, ilustradora botánica en Granada',
    perspective: 'third_person',
    narrativeTone: 'Sensorial, visual y observacional',
    centralConflict: 'Dificultad para interpretar el lenguaje corporal y el estado de estrés de un Ramirezi Golden debido a la ausencia total de las barras negras melánicas indicadoras.',
    twistOrDiscovery: 'Descubre que la variedad Golden carece de melanina (amelanismo selectivo), lo que impide la manifestación de las barras verticales de estrés, exigiendo al cuidador aprender a leer sutiles cambios en la postura de las aletas dorsales y la dilatación de la pupila para calibrar su bienestar.',
    outcomeType: 'success',
    story: `Elena adoraba la tonalidad cálida del Ramirezi Golden. A diferencia del pez silvestre con sus franjas y antifaz negro, la variedad Golden luce una piel de oro bruñido uniforme, con un rubor anaranjado intenso en la cabeza, vientre rosáceo en las hembras maduras y aletas traslúcidas salpicadas de diminutos destellos celestes. En su acuario plantado de ochenta litros, iluminado con una luz cenital suave, parecían pepitas de oro arrastradas por la corriente.

Sin embargo, a los dos meses de convivencia, Elena sintió una extraña desconexión con sus peces. En los cíclidos convencionales, las barras verticales negras son el semáforo emocional del animal: se marcan nítidas ante el miedo o la enfermedad, y se desvanecen cuando el pez está sereno. En el Ramirezi Golden, debido a una mutación amelanística que bloquea la síntesis de melanina oscura, aquel semáforo estaba permanentemente apagado. Los peces lucían un dorado imperturbable tanto si estaban cómodos como si sufrían.

Una mañana, Elena descubrió que la hembra flotaba apática junto a la flauta del filtro, con el vientre hundido y respiración forzada, sin que un solo cambio de color hubiera advertido previamente del peligro.

Elena recurrió a sus habilidades de ilustradora para desarrollar una observación etológica microscópica. Si el color melánico no estaba disponible para comunicar el estrés, el cuerpo del pez debía emitir otras señales biomecánicas.

Pasó días registrando los movimientos de la pareja en su cuaderno de campo. Descubrió un lenguaje corporal sutil pero rigurosamente exacto:
1. La aleta dorsal: en estado de calma y dominio, los tres primeros radios negros alargados se mantienen erguidos en ángulo de noventa grados; bajo estrés osmótico o intimidación, los radios se abaten planos contra el lomo.
2. Los ojos: ante molestias en el agua o dolor, el iris rojo brillante pierde fulgor y la pupila realiza micro-movimientos de retracción.
3. El nado: un pez sano forrajea la arena en paradas y avances rítmicos; un pez estresado permanece suspendido en ángulo diagonal de cuarenta y cinco grados con aletas pectorales temblorosas.

Elena detectó que el problema de la hembra era una competencia territorial sorda con un macho dominante que la acorralaba sutilmente en la penumbra. Rediseñó la urna: introdujo dos raíces huecas que dividieron el fondo en dos parcelas cerradas con hojas secas y aumentó la temperatura a veintiocho grados con agua desmineralizada.

La respuesta de los peces confirmó su teoría: ambos ejemplares alzaron sus crestas dorsales como estandartes dorados, volvieron a forrajear en paralelo y desplegaron un cortejo resplandeciente. Elena aprendió que cuando la genética borra los colores del miedo, el verdadero cuidador afina la mirada para escuchar el silencio del cuerpo.`,
    behindTheStory: {
      biologicalContext: 'Mikrogeophagus ramirezi var. Golden es una mutación hipomelanística/xántica que inhibe la producción de pigmento negro (eumelanina). Al carecer de bandas de estrés verticales y mancha lateral melánica, el pez pierde la capacidad de señalización visual de sumisión y alarma, requiriendo un monitoreo basado en la postura de las aletas impares y la cinemática natatoria.',
      observableSignals: [
        'Plegamiento de los primeros radios de la aleta dorsal contra el dorso (signo cardinal de estrés en ausencia de barras negras).',
        'Pérdida de la intensidad del rubor anaranjado cefálico volviéndose amarillo pálido.',
        'Natación en suspensión diagonal o jadeo opercular acelerado.',
        'Despliegue vertical rígido de la aleta dorsal y aletas pélvicas en ejemplares saludables y dominantes.'
      ],
      checklistFactors: [
        'Monitoreo meticuloso de la postura corporal y dinámica de nado.',
        'Mantenimiento en aguas blandas y ácidas (pH 6.0-6.8, GH < 5 dGH).',
        'Temperatura constante entre 27.5°C y 29°C.',
        'Alimentación viva o congelada de alto valor nutricional para alimentar los xantóforos dorados.'
      ],
      reasonableActions: [
        'Aprender a interpretar la posición de las aletas dorsales como indicador de confort.',
        'Garantizar suficientes refugios visualmente aislados para evitar acoso invisible entre sexos.',
        'Medir regularmente los nitratos con reactivos líquidos ante la ausencia de marcas negras de estrés.'
      ],
      errorsToAvoid: [
        'Asumir que un Ramirezi Golden está sano simplemente porque "no se pone negro".',
        'Ignorar el plegamiento de aletas considerándolo un descanso normal.',
        'Mantener en aguas frías (<25°C) o duras.'
      ],
      veterinaryNote: 'En variedades amelanísticas, las bacteriosis cutáneas o parasitosis por protozoos se manifiestan tardíamente como úlceras translúcidas o erosiones difíciles de ver a simple vista. Utilizar iluminación lateral y lupa de aumento para revisiones rutinarias de la mucosa.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/', scope: 'Variedades de selección amelánica y etología de cíclidos enanos' },
      { name: 'Ethology - Behavioural communication without melanin signals in cichlids', url: 'https://onlinelibrary.wiley.com/journal/14390310', scope: 'Lenguaje corporal y posturas de dominancia en peces ornamentales' }
    ]
  },
  {
    id: 'ramirezi-black',
    fishTitle: 'Ramirezi Negro (Dark Knight)',
    scientificName: 'Mikrogeophagus ramirezi var. Black',
    category: 'Cíclidos Enanos',
    title: 'El caballero de la medianoche',
    character: 'Marcos, fotógrafo de arquitectura y paisajista en Gijón',
    perspective: 'first_person',
    narrativeTone: 'Misterioso, elegante y botánico',
    centralConflict: 'Estrés reflectante y pérdida del tono negro azabache aterciopelado en ejemplares de Ramirezi Dark Knight mantenidos sobre arena blanca y luz intensa.',
    twistOrDiscovery: 'Descubre que la variedad hipermelánica Black (Dark Knight) requiere un entorno de aguas negras densamente impregnadas de taninos, sustrato oscuro y luz tamizada para que sus melanóforos alcancen la plenitud del negro azabache con destellos zafiro.',
    outcomeType: 'success',
    story: `Lo llamaban *Dark Knight*, el caballero oscuro, y no era una exageración comercial. Cuando desempaqueté a mi pareja de Ramirezi negro en mi estudio de Gijón, me pareció estar contemplando dos sombras vivientes esculpidas en obsidiana pura: cuerpos de un terciopelo azabache uniforme, aletas dorsales oscuras como alas de cuervo y, en el borde de las aletas anal y pélvicas, un ribete de diminutas chispas azul zafiro eléctrico que brillaban como estrellas en una noche sin luna.

Cometí, no obstante, el error estético de instalarlos en mi acuario de exhibición de estilo zen: arena de sílice blanca inmaculada, piedras claras de río y una pantalla LED de sesenta vatios de espectro blanco puro que iluminaba cada rincón sin dejar una sola sombra.

La reacción de los caballeros oscuros fue de absoluto pánico. Al verse sobre un suelo blanco cegador, los dos peces se desorientaron por completo: se aplastaron contra el fondo de arena, con las aletas encogidas y los ojos desorbitados. En cuestión de tres días, el glorioso negro azabache comenzó a perder densidad, transformándose en un gris parduzco apagado y sucio, y ambos ejemplares se negaron a comer, ocultándose desesperados tras el termómetro.

Comprendí de inmediato la torpeza de mi diseño: un pez de librea melánica total es la antítesis de un animal de aguas abiertas soleadas. En la naturaleza, el exceso de melanina es un camuflaje diseñado para fondos cenagosos, lechos de hojas caídas en descomposición y aguas umbrosas teñidas por ácidos húmicos donde la luz no penetra. Colocarlos sobre un espejo blanco reflectante equivalía a encender un foco de interrogatorio en mitad de la noche sobre un animal nocturno.

Desmonté la estética zen esa misma tarde. Retiré la arena blanca y cubrí el fondo con un sustrato oscuro de arcilla horneada y arena de río parduzca. Añadí una generosa cama de hojas de roble, cáscaras de coco y raíces de pantano retorcidas que filtraron la luz. Vertí una decocción concentrada de hojas de *Terminalia catappa*, tiñendo el agua de un color ámbar profundo, como coñac añejo. Atenué la pantalla LED al treinta por ciento de su potencia.

El renacimiento fue instantáneo y sublime. Apenas el agua se oscureció y el suelo dejó de reflejar luz, los dos *Dark Knight* emergieron de la penumbra. Los melanóforos se expandieron hasta saturar la dermis de un negro azabache opulento, profundo y señorial, mientras los ribetes zafiro destellaban como llamas azules entre las hojas sumergidas. La pareja comenzó a forrajear en paz, adueñándose de su reino de sombras. Marcos aprendió que la noche no es la ausencia de belleza: es el hogar donde la elegancia más pura aprende a brillar.`,
    behindTheStory: {
      biologicalContext: 'Mikrogeophagus ramirezi var. Black (Dark Knight) es una línea de fijación hipermelánica extrema desarrollada en Israel y Alemania. La concentración dérmica de eumelanina genera una dependencia fotofóbica del entorno: los fondos blancos y la luz cenital intensa provocan fotoestrés agudo, agregación melánica reactiva y supresión inmunológica mediada por cortisol.',
      observableSignals: [
        'Decoloración del negro azabache hacia tonos marrones o grises cenizos.',
        'Inmovilidad y aplastamiento contra el sustrato en entornos con arena clara reflectante.',
        'Rechazo continuado del alimento por deslumbramiento y estrés lumínico.',
        'Despliegue del negro terciopelo profundo inmediato tras oscurecer el fondo e incorporar taninos.'
      ],
      checklistFactors: [
        'Uso obligado de sustrato oscuro o marrón natural (nunca arena blanca brillante).',
        'Iluminación tenue, filtrada mediante plantas flotantes o reguladores de intensidad.',
        'Agua con aporte generoso de taninos botánicos (hojas de catappa, roble, piñas de aliso).',
        'Parámetros estables: temperatura 28-29.5°C, pH 5.8-6.5 y conductividad muy baja.'
      ],
      reasonableActions: [
        'Tamizar la luz de la pantalla mediante plantas flotantes de raíces largas (Limnobium laevigatum).',
        'Oscurecer el fondo del cristal exterior con vinilo negro o pizarra.',
        'Ofrecer alimento vivo o congelado directamente sobre el lecho de hojas secas.'
      ],
      errorsToAvoid: [
        'Alojar variedades Dark Knight en acuarios de estilo Iwagumi con sustratos claros y luz intensa.',
        'Filtrar con carbón activo que retire los taninos protectores del agua.',
        'Mantener a temperaturas inferiores a 27°C.'
      ],
      veterinaryNote: 'Los ejemplares hipermelánicos sometidos a estrés lumínico crónico presentan una bajada drástica de la respuesta de anticuerpos en moco, siendo diana fácil para Costia (Ichthyobodo) o Saprolegnia. Acondicionar el agua con taninos y oscuridad ambiental es la mejor profilaxis preventiva.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Mikrogeophagus ramirezi', url: 'https://www.seriouslyfish.com/species/mikrogeophagus-ramirezi/', scope: 'Variedades hipermelánicas, fotoestrés y parámetros de aguas negras' },
      { name: 'Practical Fishkeeping - The Dark Knight Ram: Origins and Husbandry', url: 'https://www.practicalfishkeeping.co.uk/', scope: 'Historia genética de la selección Black y requisitos ambientales' }
    ]
  }
];

