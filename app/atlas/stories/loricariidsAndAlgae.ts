import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const loricariidsAndAlgaeStories: BehindTheGlassStory[] = [
  {
    id: 'ancistrus',
    fishTitle: 'Ancistrus (Limpiafondos)',
    scientificName: 'Ancistrus sp.',
    category: 'Loricáridos',
    title: 'El refugio de la madera oscura',
    character: 'Marcos, aficionado al aquascaping minimalista en Valencia',
    perspective: 'third_person',
    narrativeTone: 'Observacional, analítico y reflexivo',
    centralConflict: 'Pérdida de vitalidad e hinchazón abdominal en un Ancistrus tras retirar los troncos naturales del acuario para priorizar un diseño de rocas desnudas.',
    twistOrDiscovery: 'Descubre que la madera natural no aporta celulosa como nutriente digestible directo, sino una matriz imprescindible de pastoreo de biofilm microbiano (aufwuchs) y fibra insoluble para su tracto intestinal.',
    outcomeType: 'learning_through_loss',
    story: `Marcos contempló su acuario de ciento veinte litros con la satisfacción del arquitecto que acaba de pulir su obra magna. Durante tres semanas había reemplazado pacientemente la vieja maraña de raíces de manglar por un paisaje estricto de rocas Ryuoh y una alfombra impecable de *Eleocharis*. La estética era radiante: líneas sobrias, contrastes grises y una columna de agua cristalina impulsada por un filtro canister de alto caudal. En una esquina sombría, adherido al vidrio trasero, un macho de Ancistrus de seis centímetros —con sus primeros odontodes ramificados brotando en el hocico— parecía una reliquia fuera de lugar en aquel templo geométrico.

Durante los primeros diez días, el pez mantuvo su patrulla habitual sobre el cristal. Sin embargo, al cabo de la tercera semana, Marcos notó que el Ancistrus apenas abandonaba el rincón superior junto al tubo de salida. Su abdomen, habitualmente plano o suavemente redondeado tras una ración nocturna, mostraba una distensión tensa, casi cuadrangular. El pez ignoraba las pastillas comerciales de espirulina y permanecía letárgico, con la respiración entrecortada y las aletas dorsales plegadas contra el cuerpo acorazado.

Preocupado por un presunto pico de compuestos nitrogenados, Marcos midió parámetros con reactivos líquidos: amonio en cero absoluto, nitritos en cero y nitratos por debajo de diez miligramos por litro. No había rastro de intoxicación química. Fue entonces cuando acudió a un grupo veterano de acuaristas con una fotografía macro del ejemplar. La respuesta de un acuarista mayor no tardó en llegar: «¿Dónde está la madera en ese tanque, muchacho?».

Marcos explicó con orgullo que había eliminado los troncos para evitar los taninos y mantener el pH neutro. «Ese pez no digiere las rocas», leyó en la pantalla. Aunque el mito clásico sostenía que los loricáridos comen madera para digerir la celulosa, la realidad fisiológica era más sutil pero igualmente implacable: el Ancistrus requiere raspar superficies leñosas para ingerir lignina y fibra indigerible que actúa como agente de vaciado gástrico, además de nutrirse del *aufwuchs* —la densa película biológica de bacterias, hongos, diatomeas y protozoos que coloniza los poros húmedos de la madera—.

Esa misma tarde, Marcos introdujo una pieza curada de madera de pantano en la penumbra posterior del tanque. Durante las primeras horas el pez no se movió. A la mañana siguiente, las marcas radiales de rasurado sobre la superficie húmeda del leño delataban su actividad nocturna. El vientre hinchado tardó varios días en desinflamarse, y aunque el ejemplar recuperó la postura activa, Marcos comprendió que el diseño paisajístico jamás puede imponerse sobre los requerimientos etológicos y anatómicos de un animal. La madera regresó al paisaje para no volver a salir.`,
    behindTheStory: {
      biologicalContext: 'Los loricáridos del género Ancistrus son pastoreadores bentónicos adaptados a raspar perifiton y biofilm microbiano (aufwuchs). No poseen enzimas microbianas para descomponer celulosa de forma eficiente como fuente de energía primaria, pero requieren el raspado mecánico de madera para incorporar fibra que regula el tránsito gastrointestinal y evitar impactaciones o estasis intestinal.',
      observableSignals: [
        'Distensión abdominal bilateral sin signos de hidropesía séptica (escamas no erizadas por placas óseas).',
        'Inapetencia progresiva y rechazo de alimento comercial en pastillas.',
        'Pérdida de la actividad crepuscular de raspado sobre superficies.',
        'Heces mucosas o ausencia prolongada de cordones fecales uniformes.'
      ],
      checklistFactors: [
        'Presencia continua de madera natural (mopani, manglar, raíz de vid curada).',
        'Aporte de pastillas de fondo ricas en fibra vegetal y spirulina suministradas al apagarse la luz.',
        'Suplementación semanal con vegetales blanqueados (calabacín, pepino, espinaca) retirados a las 12 horas.',
        'Oxigenación adecuada y corriente moderada cerca del fondo.'
      ],
      reasonableActions: [
        'Reincorporar de inmediato madera natural rugosa no resinosa al acuario.',
        'Suspender el alimento altamente proteico y suministrar calabacín blanqueado rico en agua y fibra suave.',
        'Verificar que el oxígeno disuelto en la zona bentónica sea elevado (>6 mg/L).'
      ],
      errorsToAvoid: [
        'Creer que el pez come celulosa como nutriente principal y no alimentar con fuentes completas de perifiton.',
        'Administrar baños de sal indiscriminados a siluriformes desprovistos de escamas verdaderas.',
        'Mantener loricáridos en tanques sin madera ni biofilm establecido.'
      ],
      veterinaryNote: 'Ante distensiones abdominales persistentes que no cedan con ayuno y fibra vegetal, o con protrusión anal inflamada, se debe consultar a un veterinario de animales exóticos para descartar parasitosis interna o enteritis infecciosa.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'FishBase - Ancistrus sp.', url: 'https://www.fishbase.se/summary/Ancistrus-cirrhosus.html', scope: 'Morfología y dieta en loricáridos' },
      { name: 'Seriously Fish - Ancistrus cf. cirrhosus', url: 'https://www.seriouslyfish.com/species/ancistrus-cf-cirrhosus/', scope: 'Requisitos de mantenimiento y sustrato leñoso' }
    ]
  },
  {
    id: 'chupa-algas-chino',
    fishTitle: 'Chupa Algas Chino (CAE)',
    scientificName: 'Gyrinocheilus aymonieri',
    category: 'Gyrinocheilids',
    title: 'El huésped que creció demasiado',
    character: 'Valeria, estudiante de biología en Madrid con un comunitario plantado',
    perspective: 'first_person',
    narrativeTone: 'Crítico, testimonial y didáctico',
    centralConflict: 'Un ejemplar juvenil pacífico y voraz consumidor de algas se transforma con la madurez en un pez territorial de gran porte que ataca la mucosa de otros peces lentos.',
    twistOrDiscovery: 'Descubre que los hábitos tróficos y la etología de Gyrinocheilus aymonieri mutan drásticamente con la edad: los adultos abandonan el vegetarianismo exclusivo y defienden territorios bentónicos con violencia.',
    outcomeType: 'ongoing_adaptation',
    story: `Compré a mi primer *Gyrinocheilus aymonieri* con la ligereza con la que muchos caen en las tiendas generalistas. «Llévate este chupa-algas dorado», me aseguró el dependiente mientras señalaba un ágil pececillo de apenas cuatro centímetros en una batería compartida. «Te dejará las hojas limpias como patentes de cristal y no molesta a nadie». En aquel momento, con mi acuario de sesenta litros colonizado por una invasión tenaz de algas marrones, la promesa sonaba a milagro doméstico.

Durante los primeros tres meses, el animal fue un trabajador infatigable. Se deslizaba con su ventosa bucal sobre los cristales, las rocas y las hojas anchas de mis anubias, dejando senderos transparentes a su paso. Sin embargo, hacia el sexto mes, su morfología comenzó a cambiar a una velocidad que me desconcertó. El cuerpo esbelto y traslúcido se convirtió en un torpedo macizo de más de diez centímetros, con labios carnosos orlados de papilas sensoriales y dos aberturas branquiales modificadas que le permitían respirar sin soltar el sustrato.

El verdadero problema, no obstante, no fue su tamaño, sino su temperamento. Las algas dejaron de interesarle; en su lugar, devoraba con avidez las escamas flotantes destinadas a mis colisas y escalares jóvenes. Una noche de tormenta, al encender la luz tenue de la habitación, presencié una escena estremecedora: el chupa-algas se lanzó en persecución vertical contra uno de los escalares, acorralándolo contra el cristal para adherir su potente ventosa al flanco del pez plano, raspando desesperadamente la mucosa protectora del animal indefenso.

A la mañana siguiente, el escalar presentaba una mancha circular blanquecina, desprovista de brillo dérmico. Fue una lección de humildad biológica. Consulté las fichas técnicas formales de la especie y descubrí la cruda realidad: *Gyrinocheilus aymonieri* puede superar los veinte centímetros de longitud en cautiverio, es extremadamente territorial y, al envejecer, desarrolla una conducta oportunista parasitaria sobre peces de cuerpo ancho y natación pausada cuando la oferta de perifiton es insuficiente o cuando compite por espacio vital.

Comprendí que no podía condenar al animal por cumplir su patrón instintivo. Reubiqué al ejemplar en un tanque específico de doscientos cincuenta litros, con sustrato de cantos rodados, flujo potente y compañeros rápidos de aguas medias como barbos veloces que no toleran el acoso. Mi comunitario de sesenta litros recuperó la calma, y yo aprendí que una solución rápida para las algas suele convertirse en un problema zoológico permanente si no se estudia la vida adulta de la especie.`,
    behindTheStory: {
      biologicalContext: 'Gyrinocheilus aymonieri presenta adaptaciones respiratorias anatómicas especializadas (dos hendiduras branquiales independientes) que le permiten inhalar agua oxigenada sin desadherir su ventosa. En etapa juvenil consume principalmente microalgas y biofilm; al alcanzar la madurez sexual (>10-12 cm), su dieta se vuelve omnívora y su territorialidad intra e interespecífica aumenta de manera radical, con fijación por raspar la mucosa dérmica de peces lentos.',
      observableSignals: [
        'Acoso selectivo y embestidas hacia especies comprimidas lateralmente (escalares, discos, gouramis).',
        'Marcas circulares erosivas o pérdida de capa mucosa en los costados de compañeros de tanque.',
        'Abandono progresivo del consumo de algas en favor de alimento comercial concentrado.',
        'Defensa agresiva de grietas, tubos o cuevas en el tercio inferior del tanque.'
      ],
      checklistFactors: [
        'Volumen mínimo de acuario de 150-200 litros para ejemplares semiadultos y adultos.',
        'Compañeros de nado ágil y activo de cardumen rápido (tetras veloces, ciprínidos activos).',
        'Ausencia total de peces de nado pausado o aletas velíferas en el mismo recinto.',
        'Filtración con corriente intensa que recree arroyos oxigenados del sudeste asiático.'
      ],
      reasonableActions: [
        'Separar de inmediato al ejemplar si se detectan fijaciones orales sobre otros peces.',
        'Tratar las heridas de mucosa en los peces afectados con acondicionadores regeneradores de aloe/taninos para prevenir infecciones fúngicas secundarias.',
        'Reubicar al ejemplar en acuarios amplios y densamente decorados con cuevas individuales.'
      ],
      errorsToAvoid: [
        'Comprar esta especie para acuarios menores a 100 litros bajo la premisa de "pez limpiador".',
        'Alojar ejemplares adultos junto a peces disco, escalares, o goldfish.',
        'Asumir que mantendrá su tamaño juvenil o que siempre se alimentará de algas.'
      ],
      veterinaryNote: 'Las erosiones dérmicas por raspado de ventosa pueden derivar rápidamente en úlceras bacterianas por Flavobacterium o colonización por Saprolegnia. Si se aprecia borde hiperémico o necrosis tisular, se requiere aislamiento en enfermería y evaluación terapéutica especializada.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'FishBase - Gyrinocheilus aymonieri', url: 'https://www.fishbase.se/summary/Gyrinocheilus-aymonieri.html', scope: 'Morfología adulta, hábitat lótico y régimen trófico' },
      { name: 'Seriously Fish - Gyrinocheilus aymonieri', url: 'https://www.seriouslyfish.com/species/gyrinocheilus-aymonieri/', scope: 'Comportamiento territorial y riesgos en comunitarios' }
    ]
  },
  {
    id: 'otocinclus',
    fishTitle: 'Otocinclus',
    scientificName: 'Otocinclus macrospilus',
    category: 'Loricáridos',
    title: 'La pecera más limpia de la casa',
    character: 'Carlos, ingeniero técnico y principiante meticuloso en Sevilla',
    perspective: 'third_person',
    narrativeTone: 'Empático, progresivo y de concienciación',
    centralConflict: 'Mortalidad inexplicable de un grupo de Otocinclus recién adquiridos en un acuario recién montado e hiperesterilizado.',
    twistOrDiscovery: 'Aprende que los Otocinclus son recolectados en su gran mayoría en el medio natural con flora intestinal delicada, y mueren de inanición en acuarios inmaduros desprovistos de diatomeas y biofilm continuo.',
    outcomeType: 'learning_through_loss',
    story: `Para Carlos, el orden y la asepsia eran mandamientos inquebrantables. Su flamante urna de ochenta litros brillaba como una vitrina de laboratorio: cristales limpiados con rasqueta magnética tres veces por semana, sustrato de cuarzo inerte sifonado con meticulosidad quirúrgica y un potente filtro biológico cargado con resinas purificadoras. El ciclado del nitrógeno se había completado a rajatabla en treinta días: cero amonio, cero nitritos y una colonia bacteriana estable. Confiado en haber creado el hábitat perfecto, acudió a la tienda y adquirió seis ejemplares de *Otocinclus macrospilus*.

Eran criaturas fascinantes: pequeños siluriformes de vientre nacarado y antifaz oscuro que se posaban con delicadeza sobre las hojas de sus espadas amazónicas. Sin embargo, algo no encajaba en su comportamiento. Durante los primeros días no paraban de mover la boca sobre el vidrio, pero las pasadas eran erráticas y desorientadas. Carlos arrojaba pastillas de espirulina al suelo del acuario; los peces las rodeaban sin prestarles la menor atención, ignorando por completo el comprimido comercial.

Al quinto día, el primer Otocinclus amaneció flotando inerte entre la vegetación. Dos días después, otros dos yacían en el fondo. Desesperado, Carlos examinó el cadáver del último con una lupa de aumento: no había puntos blancos, podredumbre en las aletas ni signos de envenenamiento. Lo que vio fue una concavidad dramática en el vientre; donde debía existir una suave panza redondeada parecida a una pequeña perla translúcida, solo había un hueco hundido y pálido.

La llamada a una amiga bióloga le reveló la desgarradora verdad: «Carlos, has metido a unos recolectores salvajes de biofilm en una habitación de hospital sin despensa». Casi la totalidad de los *Otocinclus* que llegan al comercio son capturados en arroyos amazónicos. Durante las semanas de transporte y almacenamiento en los canales de exportación, estos peces son mantenidos en ayunas, lo que destruye gran parte de las bacterias simbióticas de su complejo aparato digestivo. Cuando un aficionado los introduce en un tanque nuevo y pulcro, los animales no encuentran las diatomeas marrones de las que dependen para sobrevivir y mueren literalmente de hambre antes de aprender a comer pienso procesado.

Aquella pérdida marcó un punto de inflexión. Carlos dejó de pulir los vidrios laterales y trasero, permitiendo que la microflora dorada colonizara las superficies bajo una iluminación tenue y constante. Cuando meses más tarde incorporó un nuevo cardumen a un acuario maduro, verdoso y con maderas cubiertas de biopelícula, vio a los pequeños peces redondear sus estómagos y pastar en paz. La verdadera limpieza en la naturaleza no es ausencia de vida, sino equilibrio ecológico.`,
    behindTheStory: {
      biologicalContext: 'Otocinclus macrospilus posee un tracto digestivo largo adaptado a la digestión continua de microalgas unicelulares (especialmente diatomeas) y microorganismos asociados al perifiton. En tanques jóvenes (< 4-6 meses de maduración), la escasez de película biológica unida a la atrofia del microbioma entérico tras la cadena de captura provoca mortandades masivas por inanición acelerada.',
      observableSignals: [
        'Vientre hundido o cóncavo (signo cardinal de desnutrición severa).',
        'Natación apática en la columna superior de agua o dejarse llevar por la corriente.',
        'Rechazo continuado de piensos comerciales duros o no hidratados.',
        'Pérdida de adherencia labial a hojas y vidrios.'
      ],
      checklistFactors: [
        'Acuario maduro con al menos 4 a 6 meses de rodaje biológico y biofilm visible.',
        'Cardumen mínimo de 5 a 6 ejemplares para mitigar estrés gregario.',
        'Parámetros estables: agua blanda a neutra, temperatura 22-26°C y alta oxigenación.',
        'Disponibilidad de rodajas de calabacín blanqueado sujetas al fondo con pinzas.'
      ],
      reasonableActions: [
        'Aclimatar por goteo lento (mínimo 90 minutos) para proteger el epitelio osmorregulador.',
        'Ofrecer pasta de algas frescas untada en piedras sumergidas o vegetales blanqueados desde el primer día.',
        'Dejar al menos dos caras del acuario sin limpiar de algas diatomeas.'
      ],
      errorsToAvoid: [
        'Introducir Otocinclus como "primer pez" para limpiar un acuario recién ciclado.',
        'Confiar en que sobrevivirán únicamente con restos de comida de otros habitantes.',
        'Utilizar tratamientos con cobre o químicos agresivos contra algas en presencia de la especie.'
      ],
      veterinaryNote: 'En casos de desnutrición severa con abdomen colapsado, el pronóstico es reservado debido a la muerte irreversible de la microbiota entérica simbiótica. Se recomienda suplementar con papillas líquidas de spirulina y fitoplancton dirigidas con jeringa en recipientes de enfermería de baja profundidad.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Otocinclus macrospilus', url: 'https://www.seriouslyfish.com/species/otocinclus-macrospilus/', scope: 'Requisitos de madurez del acuario y aclimatación nutricional' },
      { name: 'FishBase - Otocinclus macrospilus', url: 'https://www.fishbase.se/summary/Otocinclus-macrospilus.html', scope: 'Distribución geográfica, hábitat de aguas claras y dieta' }
    ]
  },
  {
    id: 'otocinclus-zebra',
    fishTitle: 'Otocinclus Zebra',
    scientificName: 'Otocinclus cocama',
    category: 'Loricáridos',
    title: 'El secreto del arroyo peruano',
    character: 'Javier, acuarista especializado en biotopos sudamericanos en Bilbao',
    perspective: 'first_person',
    narrativeTone: 'Íntimo, técnico y exploratorio',
    centralConflict: 'Dificultad crítica de aclimatación de ejemplares silvestres de Otocinclus cocama ante fluctuaciones térmicas y baja saturación de oxígeno.',
    twistOrDiscovery: 'Comprende que la especie proviene de arroyos tributarios muy oxigenados de la Amazonía peruana, donde el caudal continuo y la microfauna vegetal son indispensables para evitar el shock osmótico y respiratorio.',
    outcomeType: 'success',
    story: `Siempre consideré al *Otocinclus cocama* la joya definitiva entre los pequeños loricáridos. Sus franjas verticales blancas y azabaches recuerdan el pelaje de una cebra estirada sobre una silueta de tres centímetros y medio. Sin embargo, mi respeto por la especie era casi intimidatorio: en los círculos especializados se le conoce como uno de los peces más delicados y difíciles de estabilizar durante las tres primeras semanas de cautiverio.

Cuando mi proveedor me notificó la llegada de un lote procedente del río Ucayali, preparé una urna específica de setenta litros. No escatimé en equipamiento: bomba de recirculación regulable para generar un flujo constante pero suave, sustrato oscuro de granulometría fina, ramas de roble curado repletas de hojas en descomposición controlada y una pantalla LED configurada con luz tenue. La clave fundamental, no obstante, no era la luz, sino el oxígeno. Instalé un difusor cerámico de aire conectado a una bomba silenciosa para garantizar saturación constante superior al noventa por ciento.

El día de la llegada, inicié una aclimatación por goteo que se prolongó durante casi tres horas. Medí los parámetros de la bolsa: el pH venía en 6.4, con una conductividad muy baja, inferior a cien microsiemens. Cualquier choque brusco en dureza mineral habría sido letal para sus branquias. Introduje los cuatro ejemplares en penumbra absoluta.

Los primeros dos días fueron de tensión constante. Permanecían inmóviles sobre los cantos rodados, moviendo sus opérculos con rapidez moderada. Sabía que no podía esperar a que aprendieran a comer pellets secos; en su hábitat natural, estos peces pastan sobre la densa alfombra de macrófitas sumergidas donde capturan no solo algas filamentosas blandas, sino diminutos rotíferos y protozoos. Preparé piedras planas cubiertas de espirulina y polvo de chlorella emulsionadas con una gota de agua de acuario y secadas al horno a baja temperatura. 

Al sumergir la primera roca preparada, el ejemplar más robusto nadó hacia ella con movimientos titubeantes. Posó su ventosa, movió su aleta caudal y comenzó a raspar. Horas después, los cuatro ejemplares se alimentaban en cadena, exhibiendo vientres suavemente convexos y aletas transparentes desplegadas sin desgarros. La paciencia técnica había vencido la estadística de fracaso: el *Otocinclus cocama* no es un pez imposible, sino un especialista fluvial que no admite errores de principiante en oxigenación ni transiciones nutricionales apresuradas.`,
    behindTheStory: {
      biologicalContext: 'Otocinclus cocama es nativo de la cuenca del río Ucayali en Perú. Habita arroyos de aguas claras con vegetación sumergida densa y alto contenido de oxígeno disuelto. Es sumamente sensible a los compuestos nitrogenados (amoníaco y nitritos deben permanecer estrictamente en 0 mg/L) y a temperaturas superiores a 26°C continuadas, las cuales reducen el oxígeno en agua.',
      observableSignals: [
        'Hiperventilación branquial rápida en reposo (indicio de hipoxia o shock osmótico).',
        'Pérdida de nitidez en los patrones oscuros y decoloración hacia tonos cenizos.',
        'Apatía o permanencia en zonas cercanas a la superficie buscando intercambio gaseoso.',
        'Erosión en los odontodes dérmicos si el sustrato es abrasivo.'
      ],
      checklistFactors: [
        'Temperatura controlada y estable entre 21°C y 25°C (evitar picos de calor veraniegos).',
        'Oxigenación continua mediante aireación forzada o movimiento superficial vigoroso.',
        'Agua blanda a moderadamente blanda (GH 2-8 dGH, pH 6.0-7.2).',
        'Aclimatación por goteo prolongada de al menos 2 horas con medición previa de TDS.'
      ],
      reasonableActions: [
        'Monitorear la temperatura con termostato electrónico fiable y enfriamiento pasivo en verano.',
        'Elaborar piedras con pasta vegetal deshidratada para asegurar su nutrición inicial.',
        'Realizar cambios de agua frecuentes pero reducidos (15% semanal) con parámetros idénticos.'
      ],
      errorsToAvoid: [
        'Mantener en acuarios comunitarios competitivos con peces nerviosos o voraces.',
        'Someter a cambios bruscos de conductividad o pH en cambios de agua de grifo sin reposar.',
        'Permitir que la temperatura del agua supere los 27°C de forma sostenida.'
      ],
      veterinaryNote: 'En ejemplares silvestres recién importados pueden manifestarse protozoosis branquiales o ectoparásitos. El uso de antiparasitarios debe calibrarse con extremo cuidado, ya que los siluriformes son intolerantes a dosis estándar de formalina y verde de malaquita.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Otocinclus cocama', url: 'https://www.seriouslyfish.com/species/otocinclus-cocama/', scope: 'Requisitos de oxigenación, temperatura y datos de distribución en Perú' },
      { name: 'Eschmeyer’s Catalog of Fishes - Otocinclus cocama', url: 'https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatmain.asp', scope: 'Nomenclatura taxonómica y descripción zoológica original' }
    ]
  },
  {
    id: 'sae',
    fishTitle: 'Zorro Volador Siamés (SAE)',
    scientificName: 'Crossocheilus oblongus',
    category: 'Ciprínidos',
    title: 'La línea negra que no se interrumpe',
    character: 'Sofía, apasionada de los acuarios plantados holandeses en Zaragoza',
    perspective: 'in_media_res',
    narrativeTone: 'Intrigante, minucioso y resolutivo',
    centralConflict: 'Aparición masiva de alga pincel negra (*Audouinella*) y confusión entre el auténtico comedor de algas siamés y especies morfológicamente afines pero ineficaces o agresivas.',
    twistOrDiscovery: 'Identifica los rasgos anatómicos inequívocos del auténtico *Crossocheilus oblongus*: la franja lateral negra con bordes en zigzag que penetra nítidamente hasta el extremo de la aleta caudal, aletas totalmente transparentes y un par único de barbillas diminutas.',
    outcomeType: 'success',
    story: `Los mechones negros brotaban como terciopelo maldito en los bordes de mis *Echinodorus* y sobre la flauta de retorno del filtro. El temido rodofito *Audouinella*, conocido popularmente como alga pincel negra (BBA), amenazaba con asfixiar meses de equilibrado paisajismo en mi tanque de doscientos litros. Había ajustado la inyección de dióxido de carbono, dosificado hierro con cuentagotas y verificado el flujo hidráulico, pero las matas persistían. La literatura acuariófila coincidía en un aliado biológico sin rival: el auténtico Zorro Volador Siamés (*Crossocheilus oblongus*).

Sin embargo, conseguirlo en el comercio minorista es jugar a una ruleta morfológica. En los acuarios de exhibición conviven con frecuencia hasta tres especies distintas etiquetadas bajo el mismo cartel genérico de «comealgas siamés»: *Epalzeorhynchos kalopterus* (falso zorro volador), *Garra taeniata* y el codiciado *Crossocheilus*.

Entré a la tienda con una linterna pequeña y una lupa de relojero en el bolsillo. En la batería de ciprínidos, una docena de peces de cuerpo ahusado se agitaban contra el fondo. Me agaché a la altura del vidrio para examinar los detalles anatómicos que separan el éxito del desastre.

El primer pez que señaló el dependiente exhibía una franja dorsal dorada muy llamativa sobre una banda negra lisa y dos bandas oscuras en las aletas dorsal y anal. «Ese no», le dije con serenidad; «es un *Epalzeorhynchos*, desarrollará aletas rojizas, dejará de comer algas rojas y atacará a mis rasboras en cuanto marque territorio». El segundo ejemplar tenía la franja negra, pero esta se detenía bruscamente en la base del pedúnculo caudal, dejando la aleta transparente y limpia; se trataba de *Garra cambodgiensis*, comedora mediocre de rodofitas y de temperamento pendenciero.

Finalmente, en una esquina del fondo, divisé dos ejemplares discretos. Su color de fondo era gris plateado pálido. La línea negra horizontal recorría el flanco con un característico borde aserrado en zigzag y, lo más importante, continuaba sin corte alguno a través de los radios medios de la aleta caudal hasta el mismo margen posterior. Sus aletas eran absolutamente cristalinas, sin bordes blancos ni tonos cobrizos, y al acercarse al vidrio advertí el par diminuto de barbillas en el labio superior.

«Esos dos», sentencié.

En cuarenta y ocho horas dentro del holandés, los dos auténticos siameses se coordinaron sobre las hojas atacadas. Con sus mandíbulas inferiores adaptadas, mordisquearon la base de los penachos negros, arrancando las fibras tenaces que ningún otro pez se atreve a rozar. En dos semanas, las anubias volvieron a relucir verdes y limpias. La taxonomía visual rigurosa no es una pedantería de libro: es la diferencia entre restaurar la salud de un ecosistema o incorporar un tirano territorial.`,
    behindTheStory: {
      biologicalContext: 'Crossocheilus oblongus es una de las poquísimas especies de agua dulce capaces de consumir de manera activa algas rojas filamentosas (especialmente rodofitas como alga pincel y alga barba). Posee una anatomía bucal especializada con labios cortantes y un par de barbillas sensoriales maxilares. Requiere aguas bien oxigenadas con espacio longitudinal de nado.',
      observableSignals: [
        'Franja longitudinal negra con márgenes en zigzag que penetra en los radios centrales de la aleta caudal.',
        'Aletas pares e impares completamente hialinas (transparentes), sin tintes rojos, dorados o bordes lechosos.',
        'Postura de reposo apoyada sobre las aletas ventrales en un ángulo ligeramente inclinado.',
        'Ausencia de agresividad hacia peces que ocupan la zona media o superior.'
      ],
      checklistFactors: [
        'Tanque con longitud mínima de 100-120 cm debido a su velocidad de nado y tamaño adulto (hasta 14-15 cm).',
        'Tapa estricta en el acuario: son excelentes saltadores ante sustos repentinos.',
        'Flujo de agua constante y oxigenación elevada recreando corrientes del sudeste asiático.',
        'Dieta omnívora complementaria que incluya aportes vegetales cuando las algas disminuyan.'
      ],
      reasonableActions: [
        'Inspeccionar minuciosamente el patrón de la aleta caudal antes de la compra para confirmar la especie.',
        'Mantener en grupos de al menos 3 a 5 individuos para dispersar tensiones jerárquicas juveniles.',
        'No sobrealimentar con piensos ricos en proteínas comerciales para no inhibir su conducta pastadora.'
      ],
      errorsToAvoid: [
        'Confundir con Epalzeorhynchos kalopterus o Gyrinocheilus aymonieri.',
        'Añadir ejemplares en acuarios pequeños (<100 litros) asumiendo que permanecerán en 4 cm.',
        'Olvidar tapar el acuario herméticamente.'
      ],
      veterinaryNote: 'En ejemplares que saltan accidentalmente fuera del acuario, si se recuperan a tiempo con branquias húmedas, debe aplicarse baño desestresante con acondicionador coloidal protector y mantenerlos en oscuridad con aireación vigorosa para evitar shock hipóxico secundario.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Crossocheilus oblongus', url: 'https://www.seriouslyfish.com/species/crossocheilus-oblongus/', scope: 'Claves de identificación morfológica frente a especies similares' },
      { name: 'FishBase - Crossocheilus oblongus', url: 'https://www.fishbase.se/summary/Crossocheilus-oblongus.html', scope: 'Biometría, distribución y ecología fluvial' }
    ]
  },
  {
    id: 'falso-zorro-volador',
    fishTitle: 'Falso Zorro Volador',
    scientificName: 'Epalzeorhynchos kalopterus',
    category: 'Ciprínidos',
    title: 'El dilema de la aleta con bordes',
    character: 'Andrés, diseñador industrial y aficionado al aquascaping en Málaga',
    perspective: 'observer',
    narrativeTone: 'Reflexivo, visual y disciplinado',
    centralConflict: 'Un pez de apariencia atractiva comprado erróneamente como limpiador de algas pacífico reclama el fondo del acuario e intimida a un grupo de pacíficas coridoras.',
    twistOrDiscovery: 'Descubre que *Epalzeorhynchos kalopterus* es una especie bentónica estrictamente territorial que no comparte el fondo con otros peces de su misma silueta o nivel trófico.',
    outcomeType: 'ongoing_adaptation',
    story: `Desde el sillón de lectura, la vista de Andrés se desviaba invariablemente hacia la base de su acuario de ciento ochenta litros. El paisaje, montado con madera de deriva y rocas oscuras, albergaba un residente cuya elegancia cromática era incuestionable: un ciprínido de nado firme, con una banda dorada brillante que coronaba una franja azabache profunda, aletas dorsal, pélvicas y anal orladas por franjas oscuras y ribetes blancos inmaculados, y dos pares de barbillas perfectamente visibles.

El animal había entrado al tanque tres meses atrás con la etiqueta de «zorro volador». Andrés confiaba en que devoraría cualquier brote de algas filamentosas mientras convivía en armonía con su cardumen de seis *Corydoras paleatus*. Sin embargo, a medida que el pez superaba los ocho centímetros, la armonía del fondo comenzó a resquebrajarse con precisión geométrica.

El falso zorro no patrullaba el acuario en busca de algas; pasaba las horas apostado bajo el puente hueco de una raíz de manglar, descansando sobre sus aletas pélvicas como un vigía en una atalaya. Cada vez que una de las coridoras se acercaba pacíficamente husmeando el sustrato en busca de alimento, el *Epalzeorhynchos* emergía como una flecha, abriendo las aletas en señal de máxima intimidación y embistiendo el flanco del siluriforme hasta expulsarlo al extremo opuesto de la urna.

Las coridoras, peces gregarios y pacíficos por antonomasia, comenzaron a replegarse en una esquina luminosa, temerosas de explorar el fondo y perdiendo masa corporal por estrés crónico. Andrés tomó notas en su cuaderno de acuario: el supuesto ayudante de mantenimiento se había adueñado del sesenta por ciento del suelo fértil del tanque.

Una consulta rigurosa a manuales de ictiología tropical le aclaró la identidad de su inquilino: *Epalzeorhynchos kalopterus*, el falso zorro volador de las islas de la Sonda y Malasia. A diferencia del verdadero comedor de algas siamés, esta especie es omnívora oportunista, consume escasa cantidad de algas duras y posee una territorialidad intraespecífica e intra-bentónica feroz conforme madura, especialmente frente a cualquier criatura de silueta similar o competidora por refugios cavernícolas.

Andrés no quiso deshacerse del pez, pues admiraba su vigor y belleza estética, pero entendió que la responsabilidad del bienestar correspondía al acuarista y no al instinto del animal. Rediseñó la geografía del tanque: introdujo dos grandes bloques de roca volcánica que segmentaron visualmente el fondo en tres territorios incomunicados, creó múltiples cuevas independientes con cáscaras de coco y reubicó a las coridoras en un acuario dedicado de fondo arenoso libre. El falso zorro conservó su fortaleza en la penumbra de las raíces, recordándole a su dueño que en la naturaleza el espacio es el recurso más caro y que la belleza nunca es sinónimo de docilidad comunitaria.`,
    behindTheStory: {
      biologicalContext: 'Epalzeorhynchos kalopterus es un ciprínido bentopelágico originario de arroyos y ríos con fondo rocoso o arenoso en Indonesia y Malasia. Presenta una compleja conducta de delimitación territorial bentónica. Aunque los alevines consumen perifiton, los adultos son omnívoros que defienden ferozmente sus zonas de forrajeo contra congéneres y otros habitantes bentónicos.',
      observableSignals: [
        'Embestidas a gran velocidad hacia peces de fondo que invaden su radio visual.',
        'Despliegue agresivo de aletas (dorsal erguida, opérculos extendidos) ante intrusos.',
        'Aletas dorsal, anal y ventrales con llamativas bandas oscuras bordeadas de blanco.',
        'Retracción de otros peces de fondo a esquinas superiores o zonas desprovistas de refugio.'
      ],
      checklistFactors: [
        'Acuarios con longitud mínima de 120 cm y volumen superior a 150-200 litros.',
        'Estructuras rocosas y troncos que rompan las líneas de visión directa en el sustrato.',
        'Mantenimiento en solitario respecto a su especie (no mantener varios ejemplares salvo tanques masivos).',
        'Evitar compañeros lentos o pacíficos de fondo como Corydoras en tanques con espacio limitado.'
      ],
      reasonableActions: [
        'Segmentar el fondo del acuario con barreras visuales sólidas para reducir la línea de patrulla.',
        'Alimentar al pez territorial en su refugio mientras se dispersa alimento en el extremo opuesto para otros habitantes.',
        'Si el acoso persiste y causa pérdida de salud en los compañeros, separar a los peces de fondo pacíficos a otro acuario.'
      ],
      errorsToAvoid: [
        'Comprar la especie bajo la creencia de que es un comedor eficiente de alga pincel.',
        'Mantener dos machos de la misma especie en acuarios medianos: se perseguirán hasta la muerte.',
        'Dejar el fondo despejado sin cuevas que permitan delimitar fronteras físicas.'
      ],
      veterinaryNote: 'El estrés crónico por acoso territorial deprime el sistema inmune de los peces agredidos, facilitando brotes de Costia (Ichthyobodo) o Chilodonella. Si las coridoras agredidas muestran erosión de barbillas o letargo, deben aislarse en un tanque hospital con agua atemperada y aireación suave.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Epalzeorhynchos kalopterus', url: 'https://www.seriouslyfish.com/species/epalzeorhynchos-kalopterus/', scope: 'Comportamiento territorial, hábitat fluvial y morfología comparada' },
      { name: 'FishBase - Epalzeorhynchos kalopterus', url: 'https://www.fishbase.se/summary/Epalzeorhynchos-kalopterus.html', scope: 'Datos taxonómicos y distribución geográfica en el Sudeste Asiático' }
    ]
  }
];

