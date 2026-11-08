import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const cyprinidsAndBarbsStories: BehindTheGlassStory[] = [
  {
    id: 'barbo-tigre',
    fishTitle: 'Barbo Tigre',
    scientificName: 'Puntigrus tetrazona',
    category: 'Ciprínidos',
    title: 'El pacto de los doce',
    character: 'Ignacio, profesor de matemáticas en Zaragoza',
    perspective: 'first_person',
    narrativeTone: 'Lógico, pedagógico y resolutivo',
    centralConflict: 'Un cuarteto de barbos tigre mutila metódicamente las aletas de otros peces pacíficos en un acuario comunitario.',
    twistOrDiscovery: 'Descubre que los barbos tigre no son peces agresivos solitarios, sino animales gregarios con una jerarquía estricta que, si se mantiene en número insuficiente (menos de 8-10), canaliza su frustración social hacia especies lentas o de aletas largas.',
    outcomeType: 'success',
    story: `Compré cuatro barbos tigre porque sus cuatro franjas verticales y sus aletas anaranjadas me recordaban a pequeños tigres domesticados dentro del agua. Parecían la adición perfecta para dar viveza a mi acuario de ciento cincuenta litros. El error, como comprendería más tarde, no estuvo en elegir la especie, sino en creer que cuatro individuos constituían un cardumen.

A las cuarenta y ocho horas de su llegada, la paz de mi acuario saltó por los aires. Mi macho de *Trichogaster lalius* (antiguo colisa lalia), un pez pacífico de movimientos majestuosos, apareció arrinconado en la esquina superior del filtro con sus delicados filamentos pélvicos seccionados a la mitad y el velo de su aleta caudal deshilachado. Los cuatro barbos operaban como una pequeña cuadrilla de corsarios: uno distraía al laberíntido desde el frente mientras otro embestía desde abajo para propinar un mordisco fulgurante.

Mi primera reacción fue la indignación. Estuve a punto de devolverlos a la tienda acusándolos de «peces asesinos e incompatibles». Sin embargo, mi formación matemática me empujó a buscar una explicación estructural antes de emitir un juicio moral. Me sumergí en tratados de etología de ciprínidos y encontré una constante biológica fascinante: en la naturaleza (*Puntigrus tetrazona* en arroyos de Sumatra y Borneo), estos peces viven en grupos de decenas o centenares de individuos. Dentro de esa multitud, la energía agonística se consume casi exclusivamente en continuos desafíos ritualizados entre machos para dirimir la jerarquía interna.

Cuando un acuarista confina a tres o cuatro ejemplares en un tanque, el macho dominante somete a los otros dos en cuestión de horas. Al no encontrar resistencia dentro de un grupo diminuto, el exceso de energía y frustración jerárquica se desborda hacia cualquier pez cercano que tenga aletas flotantes o natación pausada.

Decidí poner a prueba la teoría del cardumen crítico. Fui a la tienda y traje ocho ejemplares más de tamaño homogéneo, elevando el grupo a doce. El cambio fue instantáneo y prodigioso. Al duplicar con creces la población, los doce barbos comenzaron a formar una masa compacta y dinámica en la franja media del acuario. Los machos se enzarzaron en danzas de exhibición —cuerpo inclinado cabeza abajo, aletas vibrando a milímetros uno del otro— dirimiendo sus tensiones de forma puramente intraespecífica. El colisa, liberado del asedio, bajó al centro del acuario a explorar las plantas flotantes sin que un solo barbo volviera a prestarle atención. La agresividad no era un defecto de fábrica del animal; era el síntoma de una soledad forzada por el propio cuidador.`,
    behindTheStory: {
      biologicalContext: 'Puntigrus tetrazona es un ciprínido gregario de jerarquía lineal compleja. En su etología natural, los enfrentamientos de dominancia no letales entre congéneres son constantes. Si el cardumen es inferior a 8-10 individuos, la jerarquía se desestabiliza y los ataques de mordisqueo ("fin nipping") se proyectan sobre compañeros de tanque vulnerables.',
      observableSignals: [
        'Acoso coordinado y mordisqueo de aletas hacia especies lentas o de aletas vistosas (escalares, bettas, colisas).',
        'Postura de combate intraespecífica: inclinación cefálica de 45° hacia abajo con aletas dorsal y anal tensas.',
        'Coloración roja viva e hiperactividad en los machos dominantes durante desafíos.',
        'Peces acompañantes arrinconados en superficies o esquinas con aletas deshilachadas.'
      ],
      checklistFactors: [
        'Cardumen mínimo estricto de 8 a 12 ejemplares para diluir la agresividad interna.',
        'Acuarios con al menos 80-100 cm de longitud de nado horizontal libre.',
        'Incompatibilidad absoluta con peces de aletas velíferas o de nado lento (Bettas, Guppys macho, Escalares).',
        'Compañeros ideales: ciprínidos rápidos, tetras robustos, loricáridos y peces bentónicos activos.'
      ],
      reasonableActions: [
        'Incrementar de inmediato el número del cardumen de barbos tigre si el volumen del tanque lo permite.',
        'Separar a las especies agredidas a un acuario de recuperación para evitar infecciones fúngicas secundarias.',
        'Introducir vegetación densa perimetral que ofrezca líneas de ruptura visual.'
      ],
      errorsToAvoid: [
        'Mantener 2, 3 o 4 ejemplares aislados en acuarios comunitarios.',
        'Alojar la especie en tanques pequeños (< 80 litros) donde no puedan disipar la energía de nado.',
        'Confundir el comportamiento normal de cortejo y desafío jerárquico con peleas a muerte.'
      ],
      veterinaryNote: 'Las aletas mordisqueadas son una vía de entrada para podredumbre bacteriana por Pseudomonas o Aeromonas. Si aparecen bordes blancos necróticos en los peces afectados, aplicar tratamiento antiséptico suave y baños en sales de baño marino en tanque enfermería si la especie agredida tolera la salinidad.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Puntigrus tetrazona', url: 'https://www.seriouslyfish.com/species/puntigrus-tetrazona/', scope: 'Dinámica de cardumen, etología de mordisqueo y jerarquía' },
      { name: 'FishBase - Puntigrus tetrazona', url: 'https://www.fishbase.se/summary/Puntigrus-tetrazona.html', scope: 'Distribución geográfica en Indonesia y morfología' }
    ]
  },
  {
    id: 'barbo-tigre-albino',
    fishTitle: 'Barbo Tigre Albino / Gold',
    scientificName: 'Puntigrus tetrazona var. Albino',
    category: 'Ciprínidos',
    title: 'El brillo de las sombras',
    character: 'Lucía, ambientóloga y fotógrafa aficionada en Santander',
    perspective: 'third_person',
    narrativeTone: 'Sensible, observador y naturalista',
    centralConflict: 'Estrés lumínico y pérdida de vitalidad en un grupo de barbos tigre albinos expuestos a una pantalla LED de alta intensidad sin zonas de sombra.',
    twistOrDiscovery: 'Descubre que la ausencia de pigmentación melánica en los ojos y tegumentos de la variedad albina genera fotofobia crónica, alterando su comportamiento gregario y su sistema inmune si no se tamiza la luz con plantas flotantes y taninos.',
    outcomeType: 'success',
    story: `Lucía adoraba el aspecto cremoso y dorado de los barbos tigre albinos. Su piel de tono marfil nacarado, atravesada por cuatro franjas de un amarillo intenso y rematada por ojos rosados traslúcidos, ofrecía un contraste cautivador sobre el sustrato negro de su urna de ciento veinte litros. Para resaltar aquellos colores, Lucía había instalado una pantalla LED de espectro completo de alta potencia, ideal para tapizar con *Micranthemum tweediei*.

Sin embargo, a los pocos días de encender la nueva iluminación, los diez barbos albinos dejaron de nadar con la energía vibrante típica de la especie. En lugar de recorrer la franja media en un grupo compacto, los peces se apiñaban bajo el saliente del filtro o contra el cristal posterior, buscando desesperadamente la escasa sombra que proyectaban los tubos de entrada. Sus opérculos se movían con rapidez agitada, su color dorado palidecía y, a la hora de comer, dudaban antes de subir a la superficie luminosa, dejando que el alimento cayera al fondo.

Lucía apagó la luz de golpe una tarde y encendió una pequeña lámpara ambiental en el lateral de la habitación. De forma casi milagrosa, los diez barbos emergieron de sus escondrijos de inmediato, desplegaron sus aletas dorsales y comenzaron a interactuar con una vivacidad deslumbrante.

La deducción fue inmediata: la fotofobia. El albinismo en *Puntigrus tetrazona* es el resultado de una mutación genética que inhibe la síntesis de melanina. Sin el pigmento oscuro en el iris y en el fondo retiniano, los ojos carecen de protección natural contra la radiación luminosa excesiva, provocando deslumbramiento constante, sobreexcitación del nervio óptico y un estrés fisiológico severo que debilita la barrera mucosa de la piel.

Lucía no quiso renunciar a sus plantas, pero adaptó el ecosistema a las necesidades biológicas de sus inquilinos. Cubrió dos tercios de la superficie del agua con *Salvinia auriculata* y *Ceratopteris cornuta*, creando un techo vegetal flotante que filtraba la luz en suaves haces de claroscuro. Además, añadió dos piñas de aliso y hojas secas de guayabo en el fondo, tiñendo el agua con un sutil tono ambarino repleto de taninos protectores. El resultado fue un renacer: los barbos albinos volvieron a adueñarse de la corriente, nadando seguros bajo el dosel vegetal en un entorno diseñado para sus ojos y no para la vanidad de una pantalla.`,
    behindTheStory: {
      biologicalContext: 'La variedad albina de Puntigrus tetrazona carece de melanina en el epitelio pigmentario de la retina y en las células dérmicas. La luz directa de alta intensidad causa fotofobia, desorientación y estrés oxidativo sostenido, elevando los niveles de cortisol en sangre y volviendo al pez vulnerable a infecciones bacterianas cutáneas.',
      observableSignals: [
        'Peces arrinconados en las zonas más oscuras del acuario durante las horas de fotoperiodo alto.',
        'Respiración acelerada en reposo y reticencia a subir a la superficie iluminada para alimentarse.',
        'Palidez generalizada en el patrón dorado-amarillento.',
        'Recuperación inmediata de la actividad normal con luz tenue o crepuscular.'
      ],
      checklistFactors: [
        'Uso obligado de plantas flotantes (Limnobium laevigatum, Salvinia, Phyllanthus fluitans) para tamizar la luz.',
        'Niveles lumínicos medios o moderados, evitando pantallas directas de paisajismo sin atenuación.',
        'Presencia de botánicos naturales (hojas de Terminalia catappa, piñas de aliso) que liberen taninos beneficiosos.',
        'Sustrato oscuro que evite el reflejo de la luz desde el fondo hacia los ojos del pez.'
      ],
      reasonableActions: [
        'Atenuar la potencia de la pantalla LED mediante regulador o reduciendo las horas pico de luz blanca.',
        'Añadir vegetación flotante de rápido crecimiento para generar refugios lumínicos naturales.',
        'Proporcionar alimento en zonas de penumbra para asegurar la ingesta nutricional adecuada.'
      ],
      errorsToAvoid: [
        'Mantener barbos albinos en acuarios con sustrato blanco brillante y luz directa cenital intensa.',
        'Asumir que la apatía es consecuencia de una enfermedad infecciosa y medicar a ciegas.',
        'Obligar a los peces a alimentarse a plena luz sin darles tiempo de aclimatación visual.'
      ],
      veterinaryNote: 'El estrés fototóxico prolongado predispone al desarrollo de erosiones cutáneas y exoftalmia no infecciosa por edema ocular. Si los ojos muestran opacidad en la córnea o protrusión severa, debe trasladarse al pez a un tanque sombreado y vigilar posibles sobreinfecciones secundarias.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Puntigrus tetrazona', url: 'https://www.seriouslyfish.com/species/puntigrus-tetrazona/', scope: 'Requisitos de hábitat umbroso con vegetación' },
      { name: 'FishBase - Puntigrus tetrazona', url: 'https://www.fishbase.se/summary/Puntigrus-tetrazona.html', scope: 'Variabilidad genética y condiciones biológicas' }
    ]
  },
  {
    id: 'barbo-tigre-glofish',
    fishTitle: 'Barbo Tigre GloFish®',
    scientificName: 'Puntigrus tetrazona var. Glo',
    category: 'Ciprínidos',
    title: 'La luz que no duerme',
    character: 'Daniel, técnico informático en Alicante',
    perspective: 'third_person',
    narrativeTone: 'Directo, reflexivo y de bienestar animal',
    centralConflict: 'Agotamiento circadiano y brote de columnaris en un grupo de barbos tigre GloFish debido a una iluminación actínica azul encendida las veinticuatro horas como luz quitamiedos.',
    twistOrDiscovery: 'Descubre que, aunque estos peces han sido modificados genéticamente con proteínas fluorescentes (GFP/RFP), su fisiología sigue siendo la de un pez tropical que requiere oscuridad total diaria para sintetizar melatonina y mantener su sistema inmunológico.',
    outcomeType: 'learning_through_loss',
    story: `Daniel estaba fascinado por el resplandor fluorescente de sus seis barbos tigre GloFish. En su dormitorio, la urna de noventa litros brillaba con un hipnótico tono verde eléctrico y naranja radiante bajo la tira de diodos actínicos azules. El efecto estético era tan llamativo que Daniel decidió dejar la luz azul encendida durante toda la noche, convenciéndose de que servía como luz nocturna decorativa y que a los peces no les molestaba al no tratarse de luz blanca diurna.

Durante las dos primeras semanas, la animación era continua. Sin embargo, a principios del segundo mes, el vigor del cardumen empezó a desmoronarse. Dos de los ejemplares comenzaron a nadar con un vaivén rígido, como si les costara flexionar el pedúnculo caudal. Poco después, Daniel notó una mancha blanquecina de textura algodonosa alrededor de la aleta dorsal en el pez verde más grande: la temida «silla de montar», síntoma clásico de la infección bacteriana por *Flavobacterium columnare*.

Alarmado, Daniel aumentó la dosis de comida y echó sal al acuario, pero en cuestión de cuarenta y ocho horas dos ejemplares perecieron. Desesperado por frenar la mortandad, consultó con un especialista en ictiopatología de un foro técnico. Cuando el veterinario leyó la rutina de iluminación de Daniel, su diagnóstico fue tajante: «Estás matando a tus peces de insomnio crónico».

Daniel aprendió entonces una lección biológica que la publicidad comercial a menudo omite. Los peces GloFish son *Puntigrus tetrazona* legítimos a nivel genético y anatómico; la inserción de genes de proteínas fluorescentes procedentes de corales y medusas no altera un ápice su sistema endocrino circadiano. Como cualquier vertebrado, el barbo tigre depende de periodos regulares de oscuridad absoluta para activar la glándula pineal, producir melatonina, reducir el cortisol y permitir que el sistema inmune regenere los leucocitos y la capa de mucosa dérmica.

Mantener la luz actínica encendida durante la noche equivalía a privar de sueño de forma ininterrumpida a un ser vivo. Sometidos a un estado de alerta artificial perpetua, el sistema inmunitario de los barbos colapsó, permitiendo que bacterias oportunistas presentes en cualquier agua saludable invadieran sus tejidos cutáneos.

Aquella misma noche, Daniel programó un temporizador digital estricto: ocho horas de luz diurna, una hora de transición tenue y quince horas de oscuridad ininterrumpida. Aisló a los ejemplares enfermos en un tanque enfermería y aplicó un antibacteriano específico. Aunque perdió dos animales, los cuatro supervivientes recuperaron la plenitud física en cuanto volvieron a dormir en la noche natural.`,
    behindTheStory: {
      biologicalContext: 'Los organismos modificados con fluorescencia (GloFish®) conservan intacta la fisiología neuroendocrina de la especie parental Puntigrus tetrazona. La alternancia de fotoperiodo (luz/oscuridad) es indispensable para la sincronización circadiana, el descanso metabólico y la inmunocompetencia mediada por melatonina.',
      observableSignals: [
        'Aparición de lesiones cutáneas blanquecinas en el dorso ("enfermedad de la silla de montar" por Flavobacterium).',
        'Nado titubeante, movimientos rígidos y pérdida de la coordinación del cardumen.',
        'Inapetencia progresiva y pérdida de reactividad ante estímulos.',
        'Aletas dorsales y caudales con necrosis en los bordes por depresión inmunitaria.'
      ],
      checklistFactors: [
        'Fotoperiodo regulado por temporizador: máximo 8-9 horas de luz total al día.',
        'Fase nocturna de oscuridad total ininterrumpida de al menos 10-12 horas.',
        'La luz azul actínica debe usarse solo como efecto crepuscular puntual (máximo 30-45 minutos al día), nunca de noche.',
        'Parámetros estables: temperatura 23-26°C, pH 6.5-7.5 y ausencia de nitritos.'
      ],
      reasonableActions: [
        'Instalar un temporizador automático para fijar un ciclo regular de día y noche.',
        'Si hay sospecha de columnaris, aislar de inmediato a los afectados y reducir la temperatura a 22-23°C (las temperaturas altas aceleran Flavobacterium).',
        'Tratar con productos antibacterianos homologados bajo prescripción especializada.'
      ],
      errorsToAvoid: [
        'Dejar luces nocturnas azules o "de luna" encendidas toda la noche en la habitación.',
        'Tratar a los peces transgénicos como "juguetes luminosos" inmunes a las necesidades biológicas básicas.',
        'Elevar la temperatura a 30°C ante sospecha de columnaris: el calor estimula la multiplicación bacteriana virulenta.'
      ],
      veterinaryNote: 'Flavobacterium columnare es una bacteria gramnegativa altamente contagiosa que progresa con rapidez fulminante en peces inmunodeprimidos por estrés lumínico. Ante la aparición de la típica banda descolorida dorsal, se requiere intervención inmediata con antimicrobianos en tanque hospital.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Puntigrus tetrazona', url: 'https://www.seriouslyfish.com/species/puntigrus-tetrazona/', scope: 'Requisitos fisiológicos y estrés ambiental en ciprínidos' },
      { name: 'US FDA - Regulation of Genetically Engineered Animals (GloFish)', url: 'https://www.fda.gov/animal-veterinary/animals-intentional-genomic-alterations/glofish', scope: 'Naturaleza zoológica idéntica a las líneas silvestres parentales' }
    ]
  },
  {
    id: 'barbo-tigre-verde',
    fishTitle: 'Barbo Tigre Verde (Moss Green)',
    scientificName: 'Puntigrus tetrazona var. Green',
    category: 'Ciprínidos',
    title: 'El musgo esmeralda',
    character: 'Elena, veterinaria clínica y aficionada a la genética en León',
    perspective: 'first_person',
    narrativeTone: 'Técnico, reflexivo y meticuloso',
    centralConflict: 'Fluctuaciones térmicas estacionales que disparan disputas territoriales destructivas en un grupo reproductor de barbos tigre verdes.',
    twistOrDiscovery: 'Aprende que la elevación súbita de temperatura unida a un espacio de nado mal estructurado dispara el estímulo reproductor prematuro, desatando una rivalidad feroz entre machos con riesgo de desgarros dérmicos graves.',
    outcomeType: 'ongoing_adaptation',
    story: `Siempre sentí debilidad por la variedad verde musgo del barbo tigre. A diferencia de las franjas habituales, una mutación melánica seleccionada convierte las bandas negras en un manto continuo de color esmeralda profundo con destellos metálicos, mientras el hocico y las aletas ventrales conservan un carmín ardiente. Mantenía un grupo selecto de diez ejemplares en un tanque maduro de doscientos litros con plantas de hoja lanceolada y rocas de canto rodado.

A principios de junio, una ola de calor temprana elevó la temperatura del agua de los habituales veinticuatro grados a casi veintiocho en menos de tres días. En un acuario convencional, esto suele acelerar la respiración; en mi grupo de barbos verdes, desató una tormenta biológica.

El calor actuó como un potente catalizador gonadal. Tres de los machos más viejos intensificaron su librea hasta parecer joyas de malaquita incandescente. En lugar de limitarse a las típicas carreras jerárquicas en círculo, comenzaron a disputarse ferozmente los claros entre la vegetación. Se trababan por la boca en combates mandibulares tensos, empujándose contra las aristas de las piedras y persiguiendo a las hembras grávidas con tal violencia que dos de ellas acabaron con escamas desprendidas en los flancos y aletas pectorales rasgadas.

Entendí de inmediato el mecanismo fisiológico: la temperatura alta acelera el metabolismo basal y acorta los ciclos reproductivos de los ciprínidos, pero si el entorno carece de suficientes barreras visuales y zonas de escape, el celo masivo se transforma en una espiral de estrés traumático. Además, a veintiocho grados, el oxígeno disuelto en el agua cae en picado, lo que incrementaba su irritabilidad nerviosa.

Mi primera intervención fue física: instalé un bloque de ventiladores axiales sobre la superficie del agua, logrando evaporar calor hasta estabilizar el termómetro en veinticuatro grados y medio. Aumenté la oxigenación mediante un difusor de burbuja ultrafina. A continuación, rediseñé la vegetación: introduje grandes macizos de *Vallisneria gigantea* y raíces verticales que crearon compartimentos visualmente aislados en el tercio superior e intermedio del tanque.

La respuesta de los peces fue inmediata. Al descender la temperatura, el frenesí agresivo remitió; los machos continuaron con sus bailes de cortejo, pero las hembras disponían ahora de corredores vegetales densos donde refugiarse sin ser acorraladas. La naturaleza no es un cuadro inmóvil: responde con precisión matemática a los grados del termómetro y a la geografía del espacio vital.`,
    behindTheStory: {
      biologicalContext: 'Puntigrus tetrazona responde fuertemente al aumento térmico como señal estacional de reproducción en la naturaleza (arroyos selváticos de aguas someras). Un incremento rápido de temperatura activa la espermatogénesis y la ovogénesis, incrementando la agresividad intraespecífica por áreas de desove sobre plantas finas.',
      observableSignals: [
        'Combates boca con boca prolongados con pérdida de escamas alrededor del pedúnculo caudal.',
        'Hembras perseguidas implacablemente hacia esquinas o zonas superiores de la urna.',
        'Intensificación extrema del color verde metálico y aletas rojas en los machos activos.',
        'Respiración acelerada por mayor demanda metabólica combinada con menor solubilidad de oxígeno.'
      ],
      checklistFactors: [
        'Estabilidad térmica en el rango óptimo de 23°C a 25°C para mantenimiento regular.',
        'Suficiente densidad vegetal de tallos largos (Vallisneria, Hygrophila) que corte la línea visual.',
        'Aporte de buena oxigenación mediante flauta de retorno colocada en superficie.',
        'Proporción adecuada de sexos: mantener al menos 1 o 2 hembras por cada macho en el grupo.'
      ],
      reasonableActions: [
        'Utilizar ventiladores de acuario para controlar aumentos térmicos estivales.',
        'Introducir plantas de crecimiento denso para que las hembras y machos subordinados tengan vías de escape.',
        'Proporcionar alimento vivo o congelado (dafnia, artemia) para evitar canibalismo sobre puestas o estrés por hambre.'
      ],
      errorsToAvoid: [
        'Permitir que la temperatura del agua supere los 27-28°C de manera constante sin ventilación.',
        'Mantener un cardumen con mayoría de machos en un acuario de diseño diáfano sin escondites.',
        'Ignorar pérdidas de escamas que pueden derivar en micosis por Saprolegnia.'
      ],
      veterinaryNote: 'Las lesiones por agresión física entre ciprínidos deben vigilarse de cerca. Si una herida muestra enrojecimiento profundo o desprendimiento muscular, el pez debe retirarse a un tanque hospital con agua atemperada y adición de acondicionador con extracto de hojas de almendro indio.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Puntigrus tetrazona', url: 'https://www.seriouslyfish.com/species/puntigrus-tetrazona/', scope: 'Comportamiento de desove, parámetros térmicos y etología' },
      { name: 'FishBase - Puntigrus tetrazona', url: 'https://www.fishbase.se/summary/Puntigrus-tetrazona.html', scope: 'Límites térmicos y biología reproductiva' }
    ]
  },
  {
    id: 'zebra',
    fishTitle: 'Pez Cebra',
    scientificName: 'Danio rerio',
    category: 'Ciprínidos',
    title: 'Los velocistas del río Kosi',
    character: 'Tomás, delineante jubilado en Gijón',
    perspective: 'third_person',
    narrativeTone: 'Clásico, contemplativo y constructivo',
    centralConflict: 'Estrés motor y nado compulsivo contra el cristal en un grupo de peces cebra alojados en una urna alta de base cuadrada sin espacio horizontal.',
    twistOrDiscovery: 'Comprende que Danio rerio es un nadador lótico de torrente que mide su bienestar por la distancia horizontal ininterrumpida y la velocidad de corriente, sufriendo en tanques verticales o cúbicos.',
    outcomeType: 'success',
    story: `Tomás había recibido como regalo de cumpleaños un moderno acuario de diseño con forma de columna hexagonal de sesenta litros. Con su cristal curvado y su reducida superficie de apoyo, lucía como una escultura contemporánea en el rincón de su salón. Siguiendo el consejo de una revista para principiantes, pobló la urna con diez ejemplares de pez cebra (*Danio rerio*), conocidos universalmente por su resistencia y su carácter pacífico.

Sin embargo, a Tomás no le cuadraba la escena. Las cebras, con sus elegantes franjas azul oscuro y plateadas que recorrían el cuerpo desde las branquias hasta el extremo de la aleta caudal, apenas utilizaban la altura de sesenta centímetros de agua. En lugar de nadar en círculos armoniosos por la columna media o inferior, los diez peces se concentraban en los cinco centímetros superiores. Allí realizaban carreras frenéticas de apenas veinte centímetros antes de chocar prácticamente contra el vidrio, virar de forma brusca y volver a repetir la trayectoria una y otra vez, en un bucle neurótico de natación espasmódica.

Tomás sacó su viejo cuaderno de pesca y comenzó a documentarse sobre el hábitat primigenio de la especie. *Danio rerio* procede de los llanos de inundación y arroyos de corriente moderada a rápida del río Ganges y el río Kosi, en la India. Son animales morfológicamente diseñados para el esprint horizontal continuo: cuerpo fusiforme hidrodinámico, aletas dorsales retrasadas para actuar como timones de propulsión y boca orientada hacia arriba para atrapar insectos a la deriva en la superficie de corrientes vivas.

En una columna hexagonal, el pez dispone de profundidad gravitatoria, pero de apenas treinta centímetros de longitud de nado libre. Para una criatura cuya velocidad de crucero alcanza decenas de longitudes corporales por segundo, aquello equivalía a encerrar a un galgo en el rellano de una escalera de caracol.

Tomás no dudó. Desmontó la columna hexagonal y adquirió una urna clásica de formato panorámico de un metro de longitud por treinta de fondo y treinta de altura (noventa litros). Instaló una bomba de corriente en un extremo para generar un flujo laminar unidireccional y decoró con cantos rodados planos pulidos por el agua.

Cuando trasladó al grupo, el cambio conmovió al anciano delineante. Los diez peces cebra se agruparon de inmediato encarando la corriente de frente. Nadaban en formación compacta, cubriendo el metro entero de longitud en zancadas acuáticas fluidas y acrobáticas, saltando ocasionalmente a disputarse microgránulos de comida flotante. Ninguno volvió a golpear el cristal. Tomás entendió que el volumen de agua en litros es una cifra hueca si la geometría del espacio no respeta la biomecánica del nadador.`,
    behindTheStory: {
      biologicalContext: 'Danio rerio es un pez bentopelágico y lótico adaptado a masas de agua en movimiento constante. Su locomoción requiere un desarrollo muscular longitudinal sostenido. El confinamiento en urnas verticales o cúbicas induce patrones de estereotipia locomotora (pacing contra el vidrio) y estrés crónico por restricción espacial cinemática.',
      observableSignals: [
        'Nado constante de arriba abajo o de lado a lado contra el cristal frontal (estereotipia por frustración espacial).',
        'Permanencia exclusiva en la lámina superficial sin aprovechar la profundidad de tanques altos.',
        'Pérdida de coordinación y colisiones frecuentes contra el decorado o el vidrio.',
        'Aparición de saltos accidentales fuera del agua por falta de pista de desaceleración.'
      ],
      checklistFactors: [
        'Longitud mínima recomendada del acuario: 80 a 100 cm de longitud de nado horizontal libre.',
        'Acuarios de perfil bajo o rectangular clásico ("long"), desaconsejando columnas o cubos.',
        'Presencia de flujo y corriente moderada producida por la salida del filtro para ejercitar la musculatura.',
        'Tapa segura e indispensable: son propensos a saltar en sprints de persecución.'
      ],
      reasonableActions: [
        'Priorizar tanques alargados antes que urnas con volumen volumétrico alto pero base cuadrada.',
        'Orientar la flauta del filtro a lo largo de la pared más ancha para favorecer una corriente horizontal continua.',
        'Mantener en cardúmenes de al menos 8 a 10 ejemplares para que interactúen de forma sincronizada.'
      ],
      errorsToAvoid: [
        'Alojar peces cebra en acuarios tipo "globo" o cubos menores a 60 cm de frontal.',
        'Eliminar la corriente del acuario creyendo que el pez "se cansa" de nadar contra el flujo.',
        'Dejar el acuario sin tapar: su anatomía saltadora causa fugas mortales con facilidad.'
      ],
      veterinaryNote: 'Los traumatismos rostrales por choque repetitivo contra el vidrio pueden producir necrosis mandibular o infecciones por Saprolegnia en la boca. En caso de erosión visible, trasladar inmediatamente a un tanque con longitud adecuada y tratar con antiséptico para prevenir la deformación labial permanente.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Danio rerio', url: 'https://www.seriouslyfish.com/species/danio-rerio/', scope: 'Biomecánica de nado, longitud de tanque y etología lótica' },
      { name: 'FishBase - Danio rerio', url: 'https://www.fishbase.se/summary/Danio-rerio.html', scope: 'Ecología fluvial en el subcontinente indio y datos cinemáticos' }
    ]
  },
  {
    id: 'cebra-glofish',
    fishTitle: 'Pez Cebra GloFish®',
    scientificName: 'Danio rerio var. GloFish',
    category: 'Ciprínidos',
    title: 'La fluorescencia y el cardumen',
    character: 'Martina, estudiante de bachillerato tecnológico en Barcelona',
    perspective: 'first_person',
    narrativeTone: 'Juvenil, curioso y de rigor experimental',
    centralConflict: 'Mantenimiento en solitario de ejemplares GloFish de diferentes colores bajo la falsa idea de que la variedad de color sustituye a la necesidad del cardumen de la misma especie.',
    twistOrDiscovery: 'Comprueba experimentalmente que los peces cebra modificados genéticamente responden a las mismas señales sensoriales de línea lateral y gregarismo estricto, requiriendo un grupo cohesionado de congéneres para reducir el estrés de depredación simulado.',
    outcomeType: 'success',
    story: `En la tienda de mascotas me fascinó el mostrador fluorescente: había peces cebra de color rosa chicle, amarillo solar y azul eléctrico. Quise llevarme uno de cada color, como quien colecciona rotuladores fosforitos para el estuche escolar. El vendedor no puso ninguna objeción y me empaquetó tres ejemplares individuales. «Así tienes una pecera variada y divertida», me dijo mientras cerraba la bolsa de plástico.

Al llegar a casa y soltarlos en mi acuario plantado de sesenta litros, me senté a disfrutar de su brillo bajo la luz azul. Sin embargo, la estampa distaba mucho de ser divertida. En lugar de formar un cardumen alegre como los que había visto en vídeos de documentales, los tres pececillos actuaban como completos extraños aterrorizados. El rosa permanecía inmóvil tras el termocalentador; el amarillo se escondía en la esquina más profunda entre las hojas de *Anubias*; y el azul recorría el sustrato en zigzag, escondiéndose cada vez que alguien pasaba cerca del cristal.

Al cabo de una semana, el pez rosa dejó de comer. Mi profesor de biología me sugirió un enfoque científico: «Martina, no mires el color de la proteína que brilla bajo luz ultravioleta; mira el esqueleto y la línea lateral. Tienes tres individuos de *Danio rerio*, una de las especies con mayor necesidad de gregarismo social del reino acuático. Un pez cebra solo en un rincón cree que un depredador ha devorado al resto de su familia».

Fui a buscar información y lo entendí todo: en la naturaleza, el cardumen es el escudo defensivo del pez cebra. Cuando nadan juntos en grupos numerosos, la turbulencia colectiva y la masa visual confunden a los peces cazadores. Mantener a un pez cebra en un grupo de solo dos o tres individuos equivale a someterlo a una alarma biológica ininterrumpida. Su organismo libera glucocorticoides de forma continua, suprimiendo el apetito y ralentizando su metabolismo.

Al día siguiente regresé y adquirí seis ejemplares más, ampliando el grupo a nueve peces cebra. El efecto al sumergirlos fue instantáneo: como imanes biológicos, los tres asustados pioneros salieron de sus escondites para unirse a los recién llegados. De pronto, el acuario se convirtió en una danza sincronizada de destellos fluorescentes. Nadaban juntos, comían juntos y exploraban cada centímetro del tanque con confianza absoluta. Descubrí que la ingeniería genética puede modificar el color de una proteína dérmica, pero los millones de años de evolución que dictan el instinto gregario de una especie permanecen grabados a fuego en su ADN.`,
    behindTheStory: {
      biologicalContext: 'Danio rerio var. GloFish mantiene invariables los circuitos neurales de gregarismo y respuesta al miedo de la especie silvestre. La señalización visual y la mecanorrecepción mediante la línea lateral coordinan la respuesta de escape en grupo. Mantener menos de 6-8 individuos desencadena estrés crónico por hipervigilancia.',
      observableSignals: [
        'Aislamiento de individuos detrás de calentadores, filtros o escondites estáticos.',
        'Rechazo sistemático del alimento en ejemplares aislados.',
        'Respuesta de huida frenética e hiperreactividad ante sombras o vibraciones del entorno.',
        'Unión instantánea y normalización de la natación al incorporar más congéneres.'
      ],
      checklistFactors: [
        'Cardumen mínimo obligatorio de 8 a 10 ejemplares para un comportamiento desinhibido.',
        'Se pueden mezclar diferentes colores de la misma especie (Danio rerio), pues se reconocen por morfología y nado.',
        'Espacio de natación horizontal continuo de al menos 60-80 cm de largo.',
        'Temperatura constante entre 20°C y 25°C (no sobrecalentar: son de aguas templadas frescas).'
      ],
      reasonableActions: [
        'Completar el cardumen de inmediato con más individuos si se observan conductas de pánico.',
        'Mantener una rutina de fotoperiodo regular con transiciones suaves para no alarmar al grupo.',
        'Distribuir el alimento en una franja amplia para que todos los ejemplares coman a la vez.'
      ],
      errorsToAvoid: [
        'Comprar 1 o 2 ejemplares como "adorno" individual en acuarios pequeños o recipientes esféricos.',
        'Creer que ejemplares de colores distintos pertenecen a especies incompatibles.',
        'Mantener la temperatura a más de 27°C de forma innecesaria.'
      ],
      veterinaryNote: 'El estrés crónico por aislamiento reduce drásticamente la secreción de moco dérmico, facilitando parasitosis externas por Ichthyophthirius multifiliis (punto blanco). En caso de brote, mantener la oxigenación alta y aplicar tratamiento específico evitando sobredosificaciones térmicas.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Danio rerio', url: 'https://www.seriouslyfish.com/species/danio-rerio/', scope: 'Conducta gregaria, psicología del cardumen y aclimatación' },
      { name: 'Animal Behaviour Journal - Schooling in Zebrafish', url: 'https://www.sciencedirect.com/journal/animal-behaviour', scope: 'Estudios de respuesta antipredatoria y cohesión social en Danio rerio' }
    ]
  },
  {
    id: 'arlequin',
    fishTitle: 'Rasbora Arlequín',
    scientificName: 'Trigonostigma heteromorpha',
    category: 'Ciprínidos',
    title: 'El triángulo bajo el agua de té',
    character: 'Mateo, diseñador gráfico y aficionado a biotopos de turbera en Granada',
    perspective: 'third_person',
    narrativeTone: 'Poético, minucioso y botánico',
    centralConflict: 'Dificultad para lograr el desove y mantenimiento óptimo de un cardumen de rasboras arlequín en agua dura de grifo y pH alcalino.',
    twistOrDiscovery: 'Descubre el comportamiento reproductivo único de Trigonostigma heteromorpha: desovan boca arriba adhiriendo los huevos al envés de hojas anchas como Cryptocoryne, y requieren aguas sumamente blandas y ácidas (aguas negras) para que los huevos no se calcifiquen.',
    outcomeType: 'success',
    story: `Mateo contemplaba la mancha triangular de color negro azulado que caracteriza a la rasbora arlequín con el ojo crítico de quien trabaja con proporciones visuales. Aquel triángulo isósceles perfecto, enmarcado por un cuerpo cobrizo y rosado que relucía bajo la luz filtrada, era para él una obra maestra del diseño natural. Mantenía quince ejemplares en su tanque de ciento veinte litros, pero sentía que algo faltaba: los peces nadaban sin desgarro, pero sus colores se mostraban lavados y nunca había observado el menor conato de cortejo reproductivo.

El agua de su ciudad era dura y calcárea, con un pH cercano a 7.8 y una dureza de carbonatos que superaba los doce grados alemanes. Aunque el arlequín es un pez resistente que puede tolerar estas condiciones sin enfermar a corto plazo, su biología profunda pertenece a un mundo completamente opuesto: los arroyos selváticos de aguas negras del sudeste asiático, donde las hojas caídas de la selva tiñen el agua del color del té cargado y los minerales disueltos son casi inexistentes.

Mateo decidió transformar el acuario en un auténtico biotopo malayo. Instaló un equipo de ósmosis inversa de cuatro etapas y sustituyó paulatinamente el agua durante tres semanas, hasta reducir la conductividad a menos de noventa microsiemens y el pH a 6.2. Añadió un lecho de hojas secas de haya y roble, junto con ramas sinuosas y una pradera de *Cryptocoryne cordata* y *Cryptocoryne wendtii*, cuyas hojas anchas y acorazonadas crecían a media altura.

La transformación fue prodigiosa. En el agua ambarina y desmineralizada, los arlequines encendieron una tonalidad cobre cobriza y violácea que Mateo no había visto jamás en acuarios comerciales. Los machos comenzaron a disputar pequeños territorios aéreos mediante danzas vibratorias con las aletas dorsales tensas.

Una mañana de domingo, Mateo presenció el misterio zoológico de la especie: un macho cortejó a una hembra grávida guiándola bajo una hoja ancha de *Cryptocoryne*. Al llegar allí, ambos peces giraron sobre su propio eje longitudinal hasta colocarse completamente vientre arriba contra el envés de la planta. Con un temblor sincronizado, la hembra depositó una docena de diminutos huevos adhesivos en la cara inferior de la hoja, mientras el macho los fertilizaba al instante. Aquel comportamiento de desove invertido —único entre los pequeños ciprínidos asiáticos— solo se manifiesta cuando el agua blanda protege la membrana osmótica del huevo y las hojas adecuadas ofrecen el techo necesario. El triángulo del arlequín había encontrado, por fin, su verdadera naturaleza.`,
    behindTheStory: {
      biologicalContext: 'Trigonostigma heteromorpha habita arroyos de aguas negras con baja mineralización (GH 1-5, pH 5.0-6.5) y alto contenido en ácidos húmicos. Posee una especialización reproductiva singular: el desove se produce en posición invertida (peces vientre arriba) pegando los huevos adhesivos en el envés de hojas anchas de plantas acuáticas sumergidas.',
      observableSignals: [
        'Pérdida de la intensidad del color cobre/rosado en aguas duras o alcalinas (mimetismo apagado).',
        'Ausencia total de cortejos y desoves si no disponen de hojas anchas o si el agua tiene exceso de carbonatos.',
        'Cortejo nupcial: natación temblorosa en paralelo bajo la parte inferior de hojas grandes.',
        'Cohesión grupal muy alta del cardumen cuando se desplazan entre vegetación densa.'
      ],
      checklistFactors: [
        'Agua blanda y ácida (pH 6.0 a 6.8, GH < 8 dGH) para manifestar su máxima vitalidad.',
        'Presencia obligada de plantas de hoja ancha (Cryptocoryne, Anubias, Echinodorus) en el tercio medio.',
        'Cardumen no menor a 8 a 12 ejemplares para evitar inhibición de la conducta natural.',
        'Iluminación amortiguada con plantas flotantes o taninos naturales en el agua.'
      ],
      reasonableActions: [
        'Utilizar agua de ósmosis remineralizada con sales equilibradas para ajustar la conductividad.',
        'Incorporar botánicos (hojas de Terminalia catappa) para acidificar suavemente y aportar taninos.',
        'Plantear especies de Cryptocoryne en las zonas de media luz como soporte para el desove.'
      ],
      errorsToAvoid: [
        'Mantener arlequines de forma permanente en aguas muy duras y alcalinas (>15 dGH, pH >7.8).',
        'Montar acuarios sin vegetación natural de porte ancho para la especie.',
        'Filtrar con carbón activo continuo cuando se pretende mantener un acuario de aguas negras.'
      ],
      veterinaryNote: 'En aguas excesivamente duras, los huevos sufren calcificación osmótica prematura y no se fertilizan. Para el bienestar de los adultos, las variaciones de pH deben ser siempre muy graduales para no dañar el epitelio branquial.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Trigonostigma heteromorpha', url: 'https://www.seriouslyfish.com/species/trigonostigma-heteromorpha/', scope: 'Ecología de aguas negras, desove invertido y química acuática' },
      { name: 'FishBase - Trigonostigma heteromorpha', url: 'https://www.fishbase.se/summary/Trigonostigma-heteromorpha.html', scope: 'Biometría y distribución en Malasia, Singapur y Sumatra' }
    ]
  },
  {
    id: 'arlequin-negro',
    fishTitle: 'Rasbora Arlequín Negra / Púrpura',
    scientificName: 'Trigonostigma heteromorpha var. Black',
    category: 'Ciprínidos',
    title: 'El contraste de la turba',
    character: 'Paula, fotógrafa y paisajista acuática en Pamplona',
    perspective: 'first_person',
    narrativeTone: 'Visual, detallista y sensorial',
    centralConflict: 'Pérdida de la pigmentación melánica aterciopelada y timidez extrema en una variedad seleccionada de rasbora arlequín negra.',
    twistOrDiscovery: 'Descubre que la variedad negra (black/purple) requiere sustratos oscuros, filtración a través de turba natural y una alimentación rica en carotenoides para retener los tonos púrpuras profundos que desaparecen con el estrés reflectante.',
    outcomeType: 'success',
    story: `Elegí la variedad negra de la rasbora arlequín porque parecía un negativo fotográfico de la especie nominal: donde el arlequín clásico luce un triángulo negro recortado sobre fondo naranja, esta selección presenta una expansión melánica que cubre casi la totalidad del cuerpo con un tono púrpura oscuro, terciopelo azabache y destellos cobrizos en los bordes de las aletas. Era una joya de selección artificial que prometía un contraste soberbio en mi nuevo montaje de estilo Iwagumi.

Sin embargo, el Iwagumi tenía sustrato de arena clara y tres grandes rocas calcáreas que reflejaban la potente luz cenital. En cuanto introduje a los diez arlequines negros, la magia se evaporó. Los peces no lucían negros ni púrpuras; su piel se volvió de un tono grisáceo mortecino, translúcido y cenizo. Permanecían pegados al fondo de arena clara, inmóviles y asustadizos ante el menor reflejo en la sala.

Consulté mis notas de fotografía subacuática. Muchos peces poseen cromatóforos dérmicos (melanóforos y eritróforos) capaces de concentrar o dispersar pigmentos en cuestión de horas según la luz incidente y el color del entorno. Al encontrarse sobre un fondo blanco brillante con iluminación potente, las células pigmentarias de los arlequines se contraían para mimetizarse con el sustrato reflectante, provocando una palidez defensiva constante.

Desarmé el concepto estético en favor de la biología del animal. Retiré la arena blanca y la sustituí por un suelo nutritivo oscuro de arcilla horneada. Añadí un filtro con carga de gránulos de turba natural prensada y agregué una densa vegetación de helechos de Java y musgo sobre raíces de vid oscura. Para enriquecer su nutrición, sustituí las escamas genéricas por nauplios de artemia recién eclosionados y cíclopes congelados ricos en astaxantina natural.

El cambio cromático en dos semanas fue deslumbrante. Con el fondo negro y el agua teñida por los ácidos húmicos de la turba, los melanóforos de los arlequines se expandieron por completo. El gris apagado dio paso a un tono púrpura medianoche profundo y opulento, con aletas de un fuego naranja brillante que cortaban el agua como ascuas vivas. Aprendí que una variedad ornamental no es un objeto pintado: es un organismo vivo cuya belleza solo despierta cuando el entorno respeta su fisiología de camuflaje y confort biológico.`,
    behindTheStory: {
      biologicalContext: 'Trigonostigma heteromorpha var. Black es una línea de cría selectiva que fija una mayor densidad de melanóforos en el tejido subcutáneo. Estos cromatóforos responden al sistema nervioso simpático y a la luz ambiental: en sustratos claros y luz intensa se produce agregación de pigmentos que causa decoloración y estrés crónico.',
      observableSignals: [
        'Decoloración drástica hacia tonos grises translúcidos en sustratos claros o reflectantes.',
        'Conducta esquiva y permanencia contra el sustrato huyendo del resplandor lumínico.',
        'Pérdida de la demarcación púrpura aterciopelada de los flancos.',
        'Recuperación de la coloración negra profunda tras oscurecer el fondo e incorporar taninos.'
      ],
      checklistFactors: [
        'Uso preferente de sustrato oscuro (arena volcánica, sustrato arcilloso negro o marrón).',
        'Filtración o acondicionamiento con turba o extractos botánicos naturales.',
        'Alimentación viva o congelada suplementada con carotenoides naturales para realzar contrastes.',
        'Parámetros físico-químicos estables: pH entre 6.0 y 6.8, temperatura 23-26°C.'
      ],
      reasonableActions: [
        'Oscurecer el fondo del acuario con vinilo negro o pizarra para reducir reflejos lumínicos.',
        'Añadir hojas de roble o Terminalia catappa para liberar ácidos húmicos beneficiosos.',
        'Suministrar artemia viva y daphnia para estimular la síntesis de pigmentos naturales.'
      ],
      errorsToAvoid: [
        'Mantener variedades oscuras sobre arena blanca de sílice pura con luces intensas.',
        'Utilizar piedras calcáreas que eleven la dureza y el pH en tanques de rasboras.',
        'Alimentar exclusivamente con comida seca comercial vieja desprovista de vitaminas y pigmentos frescos.'
      ],
      veterinaryNote: 'La palidez extrema crónica no atribuible a mimetismo puede indicar acidosis severa o protozoosis de la piel como Oodinium (enfermedad del terciopelo). Si se aprecian puntos microscópicos dorados o rascado en objetos, se debe realizar diagnóstico diferencial de inmediato.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Trigonostigma heteromorpha', url: 'https://www.seriouslyfish.com/species/trigonostigma-heteromorpha/', scope: 'Variedades de color, ecología y respuesta a taninos' },
      { name: 'Journal of Fish Biology - Chromatophore regulation in Cyprinids', url: 'https://onlinelibrary.wiley.com/journal/10958649', scope: 'Fisiología de los melanóforos y control nervioso del camuflaje' }
    ]
  }
];

