import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const coldwaterStories: BehindTheGlassStory[] = [
  {
    id: 'goldfish',
    fishTitle: 'Goldfish',
    scientificName: 'Carassius auratus',
    category: 'Agua Fría',
    title: 'La pecera que se quedó pequeña',
    character: 'Marcos, delineante en Valladolid',
    perspective: 'first_person',
    narrativeTone: 'Maduro, conmovedor y divulgativo',
    centralConflict: 'Mantenimiento de un ejemplar común de Carassius auratus en una bola de cristal redonda sin filtro, sufriendo quemaduras químicas por amonio y enanismo inducido.',
    twistOrDiscovery: 'Descubre que el pez dorado común es un ciprínido robusto de estanque que alcanza más de veinte centímetros, vive hasta quince o veinte años y produce una carga biológica masiva que convierte una bola de cristal en una cámara de asfixia en cuestión de horas.',
    outcomeType: 'success',
    story: `Llegó a mi casa en una bolsa de plástico transparente ganada en una tómbola de feria: un pececillo dorado de apenas tres centímetros que mi sobrina no podía cuidar. Lo instalé sobre la mesa del comedor en la típica bola de cristal de cinco litros con un puñado de gravilla de colores y un castillo en miniatura. En mi ignorancia, creía estar ofreciéndole un hogar digno: cambiaba el agua cada tres días cuando se ponía turbia y le echaba una pizca de escamas por la mañana.

Al mes, el animal comenzó a mostrar signos de un sufrimiento silencioso pero desgarrador. Las puntas de su aleta caudal y los bordes de sus branquias se tiñeron de un ribete negro carbón, como si el fuego las hubiera chamuscado. El pez pasaba las horas boqueando con angustia en la lámina superior del agua, con los ojos saltones y las aletas pegadas al cuerpo.

Llevé una muestra de agua a una tienda especializada de acuariofilia. El dependiente aplicó el reactivo de amoníaco: la probeta se tiñó de un verde oscuro espantoso. «Tu pez se está quemando vivo en su propia orina», me dijo con crudeza.

Aprendí entonces la verdad zoológica que se oculta tras la imagen folclórica del pez de pecera esférica. *Carassius auratus* es un ciprínido emparentado con las carpas, carece de un estómago verdadero y procesa el alimento de forma rápida e incompleta, excretando una cantidad colosal de amonio a través de las branquias y heces voluminosas. En cinco litros de agua estancada sin un filtro biológico con bacterias nitrificantes, la concentración de amoníaco libre alcanza niveles letales en menos de veinticuatro horas, quemando químicamente la mucosa branquial y la dermis, lo que provoca esas manchas negras de melanización defensiva.

Además, el mito del pez que "se adapta al tamaño del acuario" es una aberración biológica: lo que ocurre en recipientes minúsculos es un enanismo deformante donde los órganos internos continúan creciendo mientras la columna vertebral y la musculatura externa se atrofian, provocando la muerte prematura del animal en dos o tres años, cuando su esperanza de vida natural supera los quince o veinte.

Me sentí profundamente avergonzado. Compré un acuario de ciento cincuenta litros con un filtro exterior canister sobredimensionado y arena de río.

El traslado fue una resurrección. En el agua limpia, fría y oxigenada, las quemaduras negras desaparecieron en dos semanas. A lo largo de los dos años siguientes, aquel pececillo de feria creció hasta convertirse en un titán de casi veinte centímetros, de cuerpo macizo, escamas anaranjadas brillantes como monedas de oro y una mirada inteligente que reconocía mis pasos al entrar a la habitación. Marcos entendió que una bola de cristal no es una pecera: es una celda que jamás debió existir.`,
    behindTheStory: {
      biologicalContext: 'Carassius auratus es un ciprínido de agua fría y gran porte con una tasa metabólica y excretora muy elevada. Carece de estómago y elimina amoníaco directamente a través de las branquias en grandes proporciones. El confinamiento en urnas esféricas desprovistas de filtración biológica produce intoxicación hiperaguda por amonio, hipoxia y enanismo patológico.',
      observableSignals: [
        'Boqueo desesperado en superficie por intoxicación branquial y falta de oxígeno disuelto.',
        'Bordes de aletas y branquias ennegrecidos (reacción de melanosis cicatricial por quemaduras de amoníaco).',
        'Vena roja visible en la aleta caudal por vasodilatación defensiva ante estrés tóxico.',
        'Apatía severa y permanencia en el fondo con aletas replegadas.'
      ],
      checklistFactors: [
        'Volumen mínimo estricto: al menos 50 a 70 litros por cada ejemplar de forma común o estanque.',
        'Filtración biológica sobredimensionada (capaz de filtrar entre 5 y 8 veces el volumen del tanque por hora).',
        'Acuarios rectangulares con gran superficie de intercambio gaseoso; prohibidas las peceras esféricas.',
        'Temperatura fresca entre 16°C y 22°C con niveles elevados de oxígeno disuelto.'
      ],
      reasonableActions: [
        'Realizar cambios inmediatos del 50% de agua tratada con acondicionador para rebajar picos de amoníaco.',
        'Trasladar al pez a una urna de volumen apropiado con filtración ciclada lo antes posible.',
        'Suspender la alimentación seca durante 48 horas mientras se estabilizan los parámetros del nitrógeno.'
      ],
      errorsToAvoid: [
        'Mantener peces dorados en jarrones, peceras esféricas o acuarios sin filtro.',
        'Creer que el pez "no crece porque es una raza enana": el enanismo es una tara patológica.',
        'Utilizar calentadores tropicales: no toleran aguas calientes continuas (>26°C).'
      ],
      veterinaryNote: 'Las quemaduras por amoníaco dejan el epitelio branquial destruido, favoreciendo septicemias hemorrágicas por Aeromonas. Mantener el amonio en cero absoluto y añadir sales no yodadas (1-2 g/L) alivia la presión osmótica sobre las branquias dañadas.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Carassius auratus', url: 'https://www.seriouslyfish.com/species/carassius-auratus/', scope: 'Requerimientos de volumen, filtración y fisiología de agua fría' },
      { name: 'FishBase - Carassius auratus', url: 'https://www.fishbase.se/summary/Carassius-auratus.html', scope: 'Biometría, longevidad y ecología fluvial' }
    ]
  },
  {
    id: 'goldfish-fantail',
    fishTitle: 'Goldfish Fantail',
    scientificName: 'Carassius auratus var. Fantail',
    category: 'Agua Fría',
    title: 'El balanceo de las aletas dobles',
    character: 'Lucía, veterinaria en formación en Madrid',
    perspective: 'third_person',
    narrativeTone: 'Clínico, compasivo y diagnóstico',
    centralConflict: 'Problemas agudos de flotabilidad y volteo boca arriba en un goldfish Fantail tras ser alimentado con escamas secas flotantes.',
    twistOrDiscovery: 'Descubre que la selección anatómica de variedades redondeadas (cuerpo en forma de huevo) comprime los órganos internos y la vejiga natatoria contra el tracto digestivo, y que tragar aire junto con escamas deshidratadas provoca impactación gaseosa e inversión del centro de gravedad.',
    outcomeType: 'success',
    story: `A Lucía le cautivaba la delicadeza con la que su goldfish Fantail, al que llamaba Copito, se desplazaba por el acuario de cien litros. A diferencia de los peces dorados comunes de silueta alargada, la variedad Fantail presenta un cuerpo globoso en forma de huevo y una aleta caudal doble, dividida verticalmente en dos abanicos simétricos que ondean como un vestido de gala.

Sin embargo, los sábados por la mañana la fiesta terminaba en drama. Tras arrojar una pizca de escamas secas que flotaban en la superficie, Copito las engullía con entusiasmo, tragando audibles burbujas de aire en cada bocado. Una hora más tarde, el pez comenzaba a flotar de manera descontrolada hacia la superficie como un globo aerostático: intentaba nadar hacia abajo batiendo sus aletas con angustia, pero su cola doble lo empujaba hacia arriba hasta que quedaba flotando completamente invertido, boca arriba o ladeado, incapaz de sumergirse.

Lucía revisó la anatomía de las variedades de fantasía (*fancy goldfish*). La cría selectiva durante siglos en Asia ha compactado el esqueleto axial de estos animales, acortando la columna vertebral y comprimiendo las vísceras en un tercio del espacio original. La vejiga natatoria, el órgano hidrostático bicameral que regula la flotabilidad mediante gas, queda aprisionada directamente contra el bulbo intestinal.

Cuando el pez traga escamas secas en la superficie, dos factores letales coinciden: ingiere grandes cantidades de aire ambiental y las escamas deshidratadas absorben agua dentro del intestino, hinchándose y presionando el conducto neumático de la vejiga natatoria. Bloqueada la salida de gas, el pez pierde el equilibrio hidrostático y flota impotente, exponiendo su vientre al aire y secando su mucosa dérmica.

Lucía aplicó una terapia inmediata. Dejó al pez en ayuno estricto durante cuarenta y ocho horas. Al tercer día, hirvió dos guisantes verdes en agua sin sal, les retiró la piel exterior dura y ofreció la pulpa interior machacada. La fibra vegetal suave actuó como un laxante suave, expulsando la masa seca acumulada y los gases atrapados. A las seis horas, Copito expulsó los tapones y recuperó la posición horizontal en el agua.

Desde entonces, Lucía cambió para siempre la rutina de alimentación: desterró las escamas flotantes y pasó a utilizar pellets de hundimiento rápido previamente hidratados en un vaso con agua de acuario antes de verterlos, complementados con vegetales hervidos dos veces por semana. Copito volvió a bailar en el fondo del tanque con la gracia ingrávida de su cola doble, libre del lastre del aire tragado.`,
    behindTheStory: {
      biologicalContext: 'Carassius auratus var. Fantail posee una morfología corporal braquicefálica y compacta que desplaza y comprime la vejiga natatoria (órgano fisóstomo conectado al esófago por el conducto neumático). La ingestión de alimento seco en superficie induce aerofagia e impactación gastrointestinal que presiona mecánicamente la cámara posterior de la vejiga natatoria, provocando pérdida de la flotabilidad neutral.',
      observableSignals: [
        'Flotación involuntaria hacia la superficie o incapacidad para descender del tercio superior.',
        'Natación ladeada o pez flotando completamente boca arriba tras las comidas.',
        'Tragado audible de aire en superficie durante la alimentación con escamas secas.',
        'Recuperación de la posición horizontal normal tras defecar heces voluminosas.'
      ],
      checklistFactors: [
        'Uso exclusivo de pellets húmedos o de hundimiento rápido, nunca escamas flotantes deshidratadas.',
        'Remojo previo del alimento seco en un vaso de agua antes de suministrarlo para que se hidrate.',
        'Dieta rica en fibra digestible: guisantes cocidos pelados, calabacín blanqueado y espinacas.',
        'Acuario con profundidad moderada (35-40 cm) para no someter la vejiga natatoria a presiones excesivas.'
      ],
      reasonableActions: [
        'Suspender la comida durante 48 horas ante el primer episodio de volteo en superficie.',
        'Suministrar pulpa de guisante verde hervido pelado como primer alimento post-ayuno.',
        'Bajar el nivel de agua si el pez flota para evitar que su abdomen se seque fuera del agua.'
      ],
      errorsToAvoid: [
        'Alimentar con escamas secas que floten en la superficie a variedades de cuerpo rechoncho.',
        'Asumir que todo problema de flotabilidad es una infección bacteriana letal de vejiga y medicar.',
        'Permitir que el pez pase días flotando boca arriba sin humectar su vientre con acondicionador.'
      ],
      veterinaryNote: 'Si la alteración de flotabilidad no cede tras el vaciado digestivo con guisante y ayuno, puede tratarse de una deformidad anatómica irreversible o una infección bacteriana de la vejiga natatoria (aerocistitis). En ese caso se requiere evaluación diagnóstica por imagen (radiografía) y antibioterapia dirigida.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Carassius auratus', url: 'https://www.seriouslyfish.com/species/carassius-auratus/', scope: 'Trastornos de la vejiga natatoria en variedades ornamentales de cuerpo ovoide' },
      { name: 'Veterinary Clinics of North America: Exotic Animal Practice - Swim Bladder Disorders in Goldfish', url: 'https://www.vetexotic.theclinics.com/', scope: 'Fisiopatología de la compresión visceral y aerofagia' }
    ]
  },
  {
    id: 'goldfish-ranchu',
    fishTitle: 'Goldfish Ranchu',
    scientificName: 'Carassius auratus var. Ranchu',
    category: 'Agua Fría',
    title: 'El león sin timón',
    character: 'Ignacio, restaurador de arte y apasionado de la acuicultura japonesa en Toledo',
    perspective: 'first_person',
    narrativeTone: 'Pausado, reverente y técnico',
    centralConflict: 'Agotamiento natatorio y traumatismos en la cabeza de un Ranchu debido a una corriente de filtración violenta y decoración rugosa.',
    twistOrDiscovery: 'Comprende que el Ranchu, apodado "el rey de los goldfish" en Japón, carece por completo de aleta dorsal y posee una cabeza con crecimiento carnoso (wen) que merma su visión y equilibrio, exigiendo corrientes ultrasuaves y un entorno acolchado.',
    outcomeType: 'success',
    story: `En Japón lo llaman el rey indiscutible de los peces dorados, y para mí, restaurador de lienzos antiguos, el Ranchu encarnaba una escultura viva en movimiento. Con su lomo suavemente curvado en una parábola perfecta sin rastro de aleta dorsal, su cola corta orientada en un ángulo rígido de cuarenta y cinco grados y ese espectacular crecimiento carnoso en la cabeza —el *wen*, que asemeja una melena de león o una mora aterciopelada—, el pez destilaba una dignidad singular.

Adquirí un ejemplar de color rojo y blanco (*Sarasa*) de gran linaje y lo introduje en mi acuario de ciento veinte litros. Para asegurar una filtración impecable, instalé un potente filtro interno que generaba un chorro de agua vigoroso de lado a lado del tanque, decorado con rocas de pizarra negra de cantos vivos.

A las cuarenta y ocho horas, la majestuosidad se convirtió en tragedia. El pez era incapaz de mantener una trayectoria recta: sin la aleta dorsal —el timón estabilizador primario de cualquier pez—, la corriente del filtro lo volteaba como a una hoja seca en otoño. El Ranchu se estrellaba repetidamente contra las aristas de las pizarras, y la delicada masa carnosa de su cabeza presentaba desgarros sangrantes e inflamaciones blanquecinas. Agotado por la lucha contra el agua, acabó atrapado contra la rejilla de aspiración del filtro, respirando a duras penas.

Detuve el filtro y rescaté al animal con mis manos enguantadas. Me sentí profundamente avergonzado de mi falta de criterio zoológico: había tratado a una obra maestra de la selección oriental de nado pausado como si fuera una trucha de torrente alpino.

El crecimiento epidérmico del *wen* no es una armadura protectora; es una proliferación benigna de tejido conjuntivo altamente vascularizado y suave, desprovisto de escamas duras, que en ejemplares maduros puede incluso tapar parcialmente los ojos, reduciendo su campo visual. Si a esa limitación óptica le sumas la ausencia total de aleta dorsal, el resultado es un nadador torpe, vulnerable y de equilibrio precario que requiere corrientes casi imperceptibles y un fondo absolutamente liso.

Reformé el acuario por completo. Retiré toda roca cortante y dejé un lecho de arena de sílice finísima con cantos rodados planos perfectamente pulidos. Sustituí el filtro interno por un sistema de filtración biológica con flauta multidireccional orientada contra el cristal trasero, logrando una columna de agua cristalina pero plácida como un lago en calma. Apliqué baños con taninos naturales para regenerar los desgarros del wen.

En dos semanas, las heridas cicatrizaron. El Ranchu volvió a pasear su melena leonada con una elegancia serena, nadando con balanceos rítmicos y posándose sobre la arena suave para buscar comida con calma. Ignacio comprendió que la reverencia por una especie no se demuestra con tecnología aparatosa, sino adaptando el agua a la fragilidad de su silueta.`,
    behindTheStory: {
      biologicalContext: 'Carassius auratus var. Ranchu es una variedad ornamental desarrollada en Japón caracterizada por la ausencia total de aleta dorsal y una marcada curvatura caudal. Desarrolla un crecimiento epidérmico benigno en la cabeza (wen). Su hidrodinámica es sumamente ineficiente, haciéndolo vulnerable a la fatiga natatoria en corrientes altas y a desgarros traumáticos del wen con decoraciones angulosas.',
      observableSignals: [
        'Deriva involuntaria y colisiones continuas contra la decoración arrastrado por el filtro.',
        'Desgarros, enrojecimiento o placas blanquecinas fúngicas sobre el wen cefálico.',
        'Atrapamiento pasivo contra las tomas de aspiración del equipamiento.',
        'Nado relajado y forrajeo sereno tras atenuar drásticamente el flujo de agua.'
      ],
      checklistFactors: [
        'Corriente de agua nula o ultrasuave (uso de flautas difusoras o filtros de esponja grandes).',
        'Decoración libre de bordes afilados: usar exclusivamente cantos rodados pulidos y arena fina.',
        'Dieta rica en proteínas limpias para el desarrollo del wen (pastillas hundibles blandas).',
        'Calidad de agua exquisita: el tejido del wen es propenso a colonizaciones por bacterias si el agua está sucia.'
      ],
      reasonableActions: [
        'Orientar las salidas del filtro contra las paredes para dispersar cualquier chorro directo.',
        'Proteger las tomas de agua con esponjas protectoras para evitar succiones del cuerpo.',
        'Tratar cualquier raspón en la cabeza con baños de sal marina y hojas de catappa para evitar micosis.'
      ],
      errorsToAvoid: [
        'Mantener Ranchus en compañía de cometas o peces de nado veloz que les arrebatan el alimento.',
        'Usar rocas volcánicas, raíces puntiagudas o gravas gruesas en acuarios de Ranchu.',
        'Instalar bombas de recirculación potentes creyendo que necesitan "ejercicio".'
      ],
      veterinaryNote: 'Las infecciones bacterianas en los pliegues profundos del wen (wen rot) por Aeromonas o Pseudomonas pueden derivar en necrosis ulcerosa de la bóveda craneal. Si se observa secreción purulenta o cavitación profunda, se requiere desbridamiento suave y pomada antiséptica tópica bajo sedación veterinaria.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Carassius auratus', url: 'https://www.seriouslyfish.com/species/carassius-auratus/', scope: 'Variedades ornamentales tradicionales y ausencia de aleta dorsal' },
      { name: 'Japanese Ranchu Society (Nihon Ranchu Kyokai)', url: 'https://www.ranchu.net/', scope: 'Estándar morfológico, cuidado del wen y dinámica de natación' }
    ]
  },
  {
    id: 'goldfish-telescopio',
    fishTitle: 'Goldfish Telescopio (Black Moor)',
    scientificName: 'Carassius auratus var. Telescopio',
    category: 'Agua Fría',
    title: 'Los ojos de terciopelo',
    character: 'Carmen, restauradora de libros antiguos en Salamanca',
    perspective: 'first_person',
    narrativeTone: 'Sensible, cuidadoso y protector',
    centralConflict: 'Lesión traumática en la córnea ocular de un Goldfish Telescopio Black Moor provocada por adornos plásticos y competencia desigual con peces veloces.',
    twistOrDiscovery: 'Descubre que los globos oculares hipertrofiados del pez telescopio presentan una córnea delgadísima y una agudeza visual sumamente deficiente, requiriendo un acuario acolchado sin elementos cortantes y alimentación dirigida para no morir de inanición frente a comedores rápidos.',
    outcomeType: 'success',
    story: `Mi Black Moor, al que llamaba Sultán, era una presencia fascinante en el salón. Su librea era de un negro aterciopelado absoluto, coronado por una magnífica cola de velo doble y dos enormes ojos protuberantes y globulares que sobresalían de su cabeza como las lentes de un telescopio astronómico. Mantenía a Sultán en una urna de ciento veinte litros junto a un pez cometa anaranjado y vivaz, decorada con un galeón pirata de resina con mástiles rotos y anclas plásticas que le daban un aire aventurero.

El primer indicio de desastre no fue una enfermedad, sino una ceguera funcional ante la comida. Cada vez que esparcía pellets por el tanque, el pez cometa se lanzaba como un relámpago, devorando toda la ración en quince segundos. Sultán, con sus enormes ojos telescópicos, nadaba con lentitud, buscando a tientas mediante el olfato; para cuando llegaba al lugar del festín, no quedaba ni una sola migaja. El animal comenzó a perder grosor abdominal y a mostrar un aspecto huesudo y debilitado.

La catástrofe se consumó una mañana de domingo: Sultán amaneció inmóvil en el fondo. Su ojo izquierdo, habitualmente una esfera negra limpia, presentaba una opacidad blanquecina desgarrada y una hemorragia visible en la base del pedúnculo ocular. Se había enganchado contra el mástil afilado del galeón pirata al intentar huir del cometa.

Aterrada, envolví al pez en una toalla húmeda para examinarlo bajo una lámpara con lupa y llamé a una veterinaria especialista en animales exóticos. La explicación que recibí transformó para siempre mi concepto del bienestar animal: los ojos hipertróficos de los peces telescopio son el resultado de mutaciones seleccionadas que dilatan la cámara anterior del ojo. A pesar de su tamaño descomunal, su visión es miope y sumamente precaria; el pez apenas distingue siluetas y contrastes de luz. Lo más grave, sin embargo, es su fragilidad mecánica: la córnea carece de protección ósea orbital, proyectándose desprotegida hacia el exterior. Cualquier arista de resina, rama afilada o choque contra un pez veloz actúa como una cuchilla sobre la córnea.

Actué sin dudarlo. Trasladé al pez cometa a un gran estanque exterior donde podía nadar a su velocidad natural. Retiré el galeón pirata y cualquier adorno rígido del acuario de Sultán, sustituyéndolos por un lecho de arena de sílice redonda y grandes matas de *Anubias* de hojas carnosas y suaves.

Traté el ojo lesionado con baños antisépticos diarios en un tanque hospital. Milagrosamente, la hemorragia se reabsorbió y la opacidad corneal remitió, aunque conservó una pequeña cicatriz lechosa. Para alimentarlo, implementé una rutina fija: daba dos suaves toques en el cristal de una esquina para que acudiera por vibración mecánica y depositaba la comida blanda directamente frente a su boca mediante una pipeta de cristal. Sultán recuperó su terciopelo azabache y vivió muchos años en su mundo de formas suaves. La vista no es el único sentido para percibir el cariño.`,
    behindTheStory: {
      biologicalContext: 'Carassius auratus var. Telescopio (incluida la línea melánica Black Moor) presenta exoftalmia genética selectiva con protrusión de los globos oculares fuera de las órbitas craneales. Presentan agudeza visual muy reducida (miopía extrema) y alta vulnerabilidad a traumatismos corneales mecánicos, infecciones secundarias y competencia trófica desleal con peces más rápidos.',
      observableSignals: [
        'Opacidad corneal blanquecina o hemorragia en la base del globo ocular por impacto traumático.',
        'Dificultad evidente para localizar alimento en la columna de agua o en el fondo.',
        'Pérdida de masa corporal cuando convive con variedades de nado rápido (cometas, shubunkins).',
        'Movimientos exploratorios guiados predominantemente por línea lateral y olfato.'
      ],
      checklistFactors: [
        'Acuario libre de cualquier elemento cortante, puntas de madera o adornos plásticos duros.',
        'Incompatibilidad total con variedades de goldfish de cuerpo alargado o nadadores rápidos.',
        'Compañeros ideales: exclusivamente otras variedades de nado lento y visión limitada (Ranchu, Celestial).',
        'Alimentación dirigida en zonas fijas o mediante pipeta para asegurar la ingesta calórica.'
      ],
      reasonableActions: [
        'Revisar el acuario pasando una media por cada rincón: retirar cualquier objeto que enganche el tejido.',
        'Entrenar al pez para asociar una vibración suave con la entrega de alimento en un punto exacto.',
        'Tratar cualquier herida ocular de inmediato con baños salinos suaves para evitar la pérdida del ojo.'
      ],
      errorsToAvoid: [
        'Mantener Black Moor con goldfish cometa en el mismo acuario.',
        'Colocar rocas volcánicas, troncos espinosos o castillos huecos en su hábitat.',
        'Arrojar comida al voleo confiando en que "ya la encontrará con esos ojos tan grandes".'
      ],
      veterinaryNote: 'Los traumatismos oculares con rotura de la cámara anterior pueden derivar en panoftalmitis bacteriana que exige la enucleación quirúrgica del ojo. Si se detecta acumulación de pus retrobulbar o protrusión hemorrágica irreversible, acudir de urgencia a un veterinario de animales exóticos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Carassius auratus', url: 'https://www.seriouslyfish.com/species/carassius-auratus/', scope: 'Variedad Telescopio, lesiones corneales y alimentación específica' },
      { name: 'Veterinary Ophthalmology - Ocular Disorders in Ornamental Goldfish', url: 'https://onlinelibrary.wiley.com/journal/14635224', scope: 'Patología de la exoftalmia inducida por cría selectiva' }
    ]
  }
];

