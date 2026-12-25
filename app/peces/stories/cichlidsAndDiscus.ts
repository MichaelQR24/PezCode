import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const cichlidsAndDiscusStories: BehindTheGlassStory[] = [
  {
    id: 'escalar',
    fishTitle: 'Pez Ángel / Escalar',
    scientificName: 'Pterophyllum scalare',
    category: 'Cíclidos',
    title: 'La sombra en la espada amazónica',
    character: 'Eduardo, profesor de dibujo y acuarista veterano en Córdoba',
    perspective: 'third_person',
    narrativeTone: 'Artístico, sereno y etológico',
    centralConflict: 'Fracaso constante en la reproducción y deformación de las aletas de un cardumen de escalares alojado en un acuario panorámico demasiado bajo.',
    twistOrDiscovery: 'Descubre que la anatomía vertical y comprimida de Pterophyllum scalare exige una columna de agua mínima de cincuenta centímetros para permitir el desarrollo pleno de las aletas impares y el ritual de desove sobre hojas anchas verticales.',
    outcomeType: 'success',
    story: `Eduardo dibujaba peces desde que era un niño, pero su modelo predilecto era el pez ángel (*Pterophyllum scalare*). Su silueta triangular comprimida lateralmente, con aletas dorsal y anal extendidas como velas góticas y dos largos filamentos ventrales que descendían como estiletes, le parecía la máxima expresión del diseño hidrodinámico amazónico. Mantenía cuatro ejemplares jóvenes en un acuario de ciento ochenta litros de formato bajo y alargado: un metro de longitud, pero apenas treinta y cinco centímetros de altura de agua.

Conforme los peces crecieron, la geometría del tanque comenzó a traicionar su biología. Las aletas dorsales y anales de los dos machos dominantes, que debían alzarse erguidas y rectas, empezaron a doblarse hacia atrás en una curvatura antiestética, rozando simultáneamente el sustrato de arena y la superficie del agua. Los peces nadaban inclinados para no tocar el fondo.

Cuando una pareja consolidada intentó desovar sobre una hoja de *Echinodorus bleheri*, el ritual fue un fracaso: el macho no disponía de espacio vertical suficiente para ascender en línea recta sobre la hilera de huevos y fertilizarlos con el espermiducto sin que su aleta dorsal saliera fuera del agua, dejando la mitad de la puesta sin fecundar, que pronto fue consumida por hongos.

Eduardo acudió a las descripciones limnológicas del río Negro y el Orinoco. El hábitat natural del escalar no son los arroyos someros, sino las aguas profundas y tranquilas de los márgenes inundados (igapós), donde las raíces de los árboles y los tallos verticales de la vegetación acuática se hunden metros bajo la superficie. El cuerpo del escalar es una adaptación milimétrica para deslizarse en vertical entre troncos sumergidos; un pez adulto puede alcanzar con facilidad los veinte o veinticinco centímetros de envergadura vertical entre las puntas de sus aletas dorsal y anal. Confinarlo en una urna baja de treinta y cinco centímetros es como obligar a una persona de dos metros a vivir en una habitación con un techo de metro sesenta.

Eduardo vendió la urna baja y adquirió un acuario de trescientos litros con sesenta centímetros de altura libre de agua. Decoró el tanque con troncos verticales y espadas amazónicas de gran porte.

El cambio fue deslumbrante. Al verse liberados de la compresión del techo, los escalares enderezaron sus aletas como navajas perfectas. La pareja volvió a limpiar una hoja vertical y, con una serie de pasadas ascendentes majestuosas y fluidas, completó un desove de más de trescientos huevos. Ambos progenitores abanicaron la puesta día y noche con sus aletas pectorales, cuidando a los alevines con ese celo paternal único de los cíclidos. Eduardo tomó su carboncillo y dibujó la escena con la emoción de quien ha devuelto la verticalidad al agua.`,
    behindTheStory: {
      biologicalContext: 'Pterophyllum scalare es un cíclido amazónico de cuerpo comprimido y envergadura vertical masiva (hasta 20-25 cm de altura aleta a aleta). Habita aguas profundas y calmas entre marañas de ramas sumergidas. Las urnas de baja profundidad causan atrofia y deformación permanente de los radios de las aletas dorsales y anales, además de impedir la mecánica del desove vertical.',
      observableSignals: [
        'Curvatura o plegamiento permanente de las puntas de las aletas dorsal y anal.',
        'Natación ladeada o diagonal para evitar que las aletas rocen el fondo y la superficie.',
        'Fracaso sistemático en la fertilización de puestas sobre hojas verticales.',
        'Comportamiento territorial violento si el espacio tridimensional no permite estratificación.'
      ],
      checklistFactors: [
        'Altura mínima de la columna de agua: 50 a 60 cm (volumen mínimo de 200-250 litros para un grupo).',
        'Presencia obligatoria de plantas de hojas anchas verticales (Echinodorus) o tubos de desove.',
        'Temperatura constante entre 25°C y 28°C con agua blanda a neutra (pH 6.5-7.2).',
        'Compañeros de cardumen pacíficos que no quepan en su boca (los neones adultos pequeños pueden ser depredados).'
      ],
      reasonableActions: [
        'Priorizar acuarios de gran altura ("altum" o de perfil alto) al planificar el mantenimiento de escalares.',
        'Introducir maderas verticales que sirvan como delimitadores territoriales naturales.',
        'Mantener en grupo juvenil (5-6 ejemplares) para que se forme una pareja de forma natural y espontánea.'
      ],
      errorsToAvoid: [
        'Alojar escalares adultos en acuarios de menos de 45-50 cm de altura útil.',
        'Asociar con peces mordedores de aletas (barbos tigre en grupos pequeños).',
        'Introducir alevines diminutos de tetras en acuarios con escalares adultos: serán cazados de noche.'
      ],
      veterinaryNote: 'Las infecciones bacterianas por Flexibacter/Flavobacterium en aletas deformadas o rozadas pueden derivar en podredumbre profunda con necrosis de radios óseos basales. Tratar en tanque enfermería si se aprecian bordes hiperémicos o lisis del tejido interradial.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Pterophyllum scalare', url: 'https://www.seriouslyfish.com/species/pterophyllum-scalare/', scope: 'Requisitos de altura del acuario, reproducción y etología amazónica' },
      { name: 'FishBase - Pterophyllum scalare', url: 'https://www.fishbase.se/summary/Pterophyllum-scalare.html', scope: 'Biometría, morfología vertical y distribución en la cuenca del Amazonas' }
    ]
  },
  {
    id: 'escalar-azul',
    fishTitle: 'Escalar Azul (Philippine Blue)',
    scientificName: 'Pterophyllum scalare var. Blue',
    category: 'Cíclidos',
    title: 'El reflejo del zafiro',
    character: 'Valeria, diseñadora de moda e iluminadora en Valencia',
    perspective: 'first_person',
    narrativeTone: 'Estético, técnico y óptico',
    centralConflict: 'Pérdida del destello azul metálico en escalares Philippine Blue debido a un espectro de iluminación inadecuado y carencia de microelementos en agua.',
    twistOrDiscovery: 'Descubre que el color azul en los peces no es un pigmento químico sino un fenómeno óptico estructural producido por iridóforos con cristales de guanina, requiriendo luz fría con picos en 450-480 nm y oligoelementos que nutran las células dérmicas.',
    outcomeType: 'success',
    story: `Me enamoré de la línea *Philippine Blue* en una convención de acuariofilia: tenían la gracia de los escalares clásicos, pero sus aletas y su lomo despedían un resplandor azul cobalto metálico que parecía encenderse en la penumbra. Adquirí cuatro juveniles para mi acuario plantado de doscientos cincuenta litros, convencida de que su presencia aportaría una atmósfera de lujo sereno a mi salón.

Sin embargo, a las pocas semanas de instalarlos bajo mi pantalla LED de paisajismo —configurada con luz cálida muy rica en rojos para hacer crecer plantas rojas—, el color azul se esfumó. Los escalares lucían de un gris plateado vulgar, plano y apagado. Desesperada, compré piensos comerciales cargados de espirulina y betacaroteno creyendo que intensificarían el color; lo único que conseguí fue que la zona de la cabeza se tornara de un color amarillento sucio que arruinó por completo la estética del pez.

Fue entonces cuando consulté a un físico especializado en biofotónica acuática. Su explicación me abrió los ojos a un mundo microscópico fascinante: en los vertebrados no existen pigmentos químicos azules como los que dan el rojo o el negro. El azul de la mutación *Philippine Blue* es un color puramente estructural. La piel del pez alberga millones de *iridóforos*, células especializadas que contienen capas superpuestas de cristales microscópicos de guanina dispuestos a distancias submicrométricas. Cuando la luz blanca incide sobre ellos, las ondas largas se absorben o se anulan por interferencia óptica, mientras que las ondas cortas de longitud azul se reflejan con brillo especular.

Si la iluminación del acuario carece de longitud de onda azul (450-480 nanómetros) y predomina la luz cálida, los cristales no tienen luz azul que reflejar. Además, darles carotenos no servía de nada: los pigmentos rojos solo tiñen los eritróforos, opacando el reflejo de la guanina.

Cambié la iluminación por una pantalla de espectro completo equilibrada con diodos blancos fríos de 6500K y canales azules de refuerzo actínico suave. Además, comencé a remineralizar el agua de ósmosis con un cóctel de electrolitos traza y a suministrar nauplios de artemia vivos y microgránulos neutros.

El cambio óptico resultó inmediato. Apenas la nueva luz tocó los cristales de guanina de los escalares, la piel estalló en un resplandor zafiro eléctrico impresionante, con reflejos platino en las aletas pélvicas que cortaban el agua como rayos de luz. Valeria comprendió que en el acuario el color no surge de un pigmento pasivo, sino de la interacción precisa entre la luz incidente y la bioarquitectura de la piel.`,
    behindTheStory: {
      biologicalContext: 'La variedad Philippine Blue de Pterophyllum scalare porta un gen recesivo (pb) que altera la orientación y densidad de las plaquetas de guanina dentro de los iridóforos dérmicos. Al tratarse de coloración estructural y no pigmentaria, la percepción visual del azul depende críticamente del espectro de luz incidente y de la hidratación osmótica de la dermis.',
      observableSignals: [
        'Decoloración hacia tonos grises apagados bajo iluminación cálida (<4000K) desprovista de espectro azul.',
        'Amarilleamiento no deseado en la región cefálica por exceso de dietas hipercarotenoides.',
        'Aparición inmediata de destellos cobalto intensos bajo luz neutra o fría (6500K-8000K).',
        'Opacidad dérmica si el agua presenta dureza excesiva o restos de compuestos nitrogenados.'
      ],
      checklistFactors: [
        'Iluminación de espectro equilibrado con componente en el rango de los 450 a 480 nm (azul cielo).',
        'Agua blanda a moderadamente blanda con conductividad controlada (150-300 µS/cm).',
        'Dieta omnívora balanceada evitando el abuso de colorantes rojos que saturan los eritróforos.',
        'Espacio vertical amplio (mínimo 50 cm de altura) para mantener la envergadura de las aletas.'
      ],
      reasonableActions: [
        'Ajustar la temperatura de color de la pantalla hacia tonos fríos o añadir una barra de soporte azul.',
        'Utilizar agua filtrada de excelente pureza para mantener la cutícula transparente y brillante.',
        'Ofrecer alimento vivo o congelado variado (artemia, daphnia) para nutrir la fisiología dérmica.'
      ],
      errorsToAvoid: [
        'Alimentar exclusivamente con comida para peces rojos pretendiendo intensificar el azul.',
        'Iluminar el tanque con bombillas amarillentas de espectro estrecho.',
        'Descuidar la calidad del agua: el estrés químico contrae los iridóforos de inmediato.'
      ],
      veterinaryNote: 'La pérdida súbita de iridiscencia acompañada de oscurecimiento generalizado en escalares suele ser signo cardinal de estrés sistémico agudo, ataque parasitario por Spironucleus o acidosis. Monitorizar pH y heces de inmediato ante cambios cromáticos bruscos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Pterophyllum scalare', url: 'https://www.seriouslyfish.com/species/pterophyllum-scalare/', scope: 'Variedades de coloración, genética y mantenimiento' },
      { name: 'Journal of Experimental Biology - Structural colour in fish iridophores', url: 'https://journals.biologists.com/jeb', scope: 'Física óptica de cristales de guanina e iridóforos en peces' }
    ]
  },
  {
    id: 'escalar-marmol',
    fishTitle: 'Pez Escalar Mármol',
    scientificName: 'Pterophyllum scalare var. Marble',
    category: 'Cíclidos',
    title: 'El mosaico en blanco y negro',
    character: 'Héctor, delineante de obras públicas y aficionado a los cíclidos en León',
    perspective: 'third_person',
    narrativeTone: 'Observador, estratégico y metódico',
    centralConflict: 'Agresión territorial severa y aislamiento de ejemplares sumisos dentro de un grupo subadulto de escalares mármol en un acuario diáfano.',
    twistOrDiscovery: 'Descubre que la formación de parejas en Pterophyllum scalare desencadena una reestructuración territorial agresiva que exige barreras visuales sólidas para evitar que los ejemplares no emparejados sean arrinconados y lesionados.',
    outcomeType: 'success',
    story: `Héctor admiraba el dinamismo visual de los escalares mármol. El contraste de manchas negras asimétricas sobre fondo blanco perlado, aderezado con toques dorados sobre la corona dorsal, daba a cada pez una personalidad irrepetible. Había adquirido seis juveniles y los había alojado en un acuario de doscientos cuarenta litros con diseño contemporáneo: arena blanca uniforme y unas pocas plantas bajas en los laterales, dejando el centro del acuario completamente despejado para admirar su natación.

Durante los primeros seis meses, el grupo nadaba en una relativa armonía gregaria. Pero al alcanzar la madurez sexual y superar los diez centímetros de porte, la paz se desintegró con violencia geométrica.

Dos de los ejemplares más grandes —un macho de frente abultada y una hembra con el vientre redondeado— consolidaron una pareja reproductora. En un acuario completamente abierto y diáfano, su línea de visión abarcaba el cien por cien de la urna. La pareja reclamó la totalidad del tanque como su territorio exclusivo de desove. Los otros cuatro escalares fueron perseguidos implacablemente; cada vez que intentaban nadar en aguas abiertas, el macho alfa emergía como un proyectil para embestirlos con la boca abierta.

A los pocos días, los cuatro peces sumisos vivían arrinconados en las esquinas superiores, inmóviles junto a los tubos del filtro, con las aletas caudales rotas y las manchas negras desteñidas por el terror constante.

Héctor comprendió que el diseño paisajístico había creado una trampa: sin obstáculos que rompieran la línea visual, la territorialidad de los cíclidos se vuelve totalitaria.

Actuó de inmediato con visión arquitectónica. Introdujo tres grandes ramas verticales de madera de pantano que atravesaban el acuario desde el fondo hasta la superficie, segmentando la urna en tres sectores visualmente independientes. Además, plantó grandes macizos de *Vallisneria gigantea* que crearon una densa cortina vegetal en el centro del tanque.

La transformación del ecosistema fue instantánea. La pareja reproductora se apropió del tercio izquierdo, donde limpiaron una hoja ancha para desovar, pero al quedar bloqueada su visión directa del resto del acuario por los troncos y la cortina de plantas, cesaron sus patrullas punitivas por todo el tanque. Los otros cuatro escalares pudieron bajar de las esquinas, recuperar el centro y la derecha del acuario, forrajear con calma y regenerar sus aletas en paz. Héctor aprendió que para que la convivencia prospere entre cíclidos, las fronteras no se firman en papel: se construyen con madera y hojas.`,
    behindTheStory: {
      biologicalContext: 'Pterophyllum scalare var. Marble conserva el comportamiento agonístico y territorial estricto propio de los cíclidos neotropicales. Al consolidarse una pareja reproductora, su radio de defensa se expande radicalmente; si el acuario carece de barreras visuales que delimiten microterritorios, los congéneres subordinados sufren acoso implacable y estrés crónico letal.',
      observableSignals: [
        'Aparición de ejemplares subordinados arrinconados en superficie con aletas replegadas o desgarros.',
        'Pareja territorial defendiendo un área amplia con despliegue de opérculos y embestidas frontales.',
        'Oscurecimiento de las rayas de estrés o palidez del patrón mármol en peces intimidados.',
        'Normalización del nado de todo el grupo tras colocar pantallas visuales naturales.'
      ],
      checklistFactors: [
        'Acuario con volumen mínimo de 250 a 300 litros para mantener un grupo de más de 4-5 adultos.',
        'Uso obligado de maderas altas y plantas flotantes/altas que rompan las líneas de visión directa.',
        'Mantenimiento de zonas de escape sombreadas en los extremos del acuario.',
        'Estar preparado para retirar a ejemplares sobrantes si la pareja monopoliza el recinto.'
      ],
      reasonableActions: [
        'Introducir troncos verticales y plantas altas (Vallisneria, Echinodorus) para segmentar el espacio.',
        'Alimentar en dos puntos opuestos del acuario simultáneamente para que los sumisos puedan comer.',
        'Separar a la pareja a un tanque de cría específico si la agresividad resulta incontrolable.'
      ],
      errorsToAvoid: [
        'Mantener escalares adultos en acuarios diáfanos tipo "Iwagumi" sin vegetación alta ni escondrijos.',
        'Ignorar signos de acoso continuado: los subordinados pueden morir de hambre y estrés en pocos días.',
        'Hacer cambios bruscos de agua que desestabilicen los territorios establecidos.'
      ],
      veterinaryNote: 'Las lesiones por mordiscos en el pedúnculo caudal y opérculos suelen infectarse secundariamente por hongos y bacterias. Aplicar acondicionador con aloe y extracto de catappa; si hay lesiones abiertas profundas, separar al ejemplar agredido a tanque hospital.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Pterophyllum scalare', url: 'https://www.seriouslyfish.com/species/pterophyllum-scalare/', scope: 'Territorialidad de parejas reproductoras y etología de cíclidos' },
      { name: 'Journal of Ethology - Territoriality and mate guarding in Angelfish', url: 'https://link.springer.com/journal/10164', scope: 'Dinámica de dominancia y jerarquías en Pterophyllum' }
    ]
  },
  {
    id: 'disco',
    fishTitle: 'Pez Disco',
    scientificName: 'Symphysodon aequifasciatus',
    category: 'Cíclidos',
    title: 'El rey del agua caliente',
    character: 'Sebastián, jubilado y acuarista de precisión en Albacete',
    perspective: 'first_person',
    narrativeTone: 'Solemnidad, rigor técnico y dedicación',
    centralConflict: 'Oscurecimiento del cuerpo, retraimiento y rechazo del alimento en un grupo de peces disco debido a temperatura insuficiente y acumulación de nitratos.',
    twistOrDiscovery: 'Descubre que el pez disco requiere condiciones térmicas estrictas (28-30°C) para activar su sistema enzimático digestivo y un agua extremadamente pura con cambios masivos frecuentes, pues la más mínima acumulación de nitratos dispara brotes de flagelados internos (Spironucleus).',
    outcomeType: 'success',
    story: `Durante cuarenta años de afición al acuario, el pez disco (*Symphysodon aequifasciatus*) fue mi cima pendiente. Había mantenido tetras, coridoras y cíclidos enanos con éxito, pero la silueta redonda y majestuosa del disco me imponía un respeto reverencial. Cuando finalmente me jubilé y dispuse del tiempo necesario, instalé un acuario de cuatrocientos litros para un grupo de seis ejemplares jóvenes de librea silvestre.

Los dos primeros meses supusieron una prueba de rigor que casi termina en tragedia. Confiado en mis rutinas convencionales, mantuve el agua a veinticinco grados y realizaba cambios semanales del veinte por ciento. La respuesta de los discos fue un declive paulatino pero aterrador: sus cuerpos planos perdieron la coloración irisada y se volvieron de un tono marrón oscuro casi negro; las nueve franjas verticales de estrés se marcaron de forma permanente y los peces comenzaron a esconderse tras los troncos, rechazando las papillas y escupiendo los gránulos. Al poco tiempo, uno de ellos comenzó a defecar heces mucosas blancas y gelatinosas.

Acudí a un maestro criador de discos en Valencia. Su análisis de mis rutinas fue tajante: «Sebastián, estás tratando al rey del Amazonas como si fuera un pez de estanque. A veinticinco grados, el disco se está congelando por dentro; sus enzimas digestivas no funcionan y su sistema inmunológico se apaga. Y ese veinte por ciento de cambio semanal es veneno: los discos nadan en la naturaleza en millones de litros de agua renovada continuamente con nitratos cercanos a cero».

El diagnóstico era claro: flagelados intestinales (*Spironucleus*) proliferando en un organismo inmunodeprimido por frío y agua vieja.

Regresé a casa y transformé mi acuario en un santuario térmico y químico. Elevé la temperatura de forma gradual hasta clavarla en veintinueve grados y medio centígrados mediante dos calentadores digitales sincronizados. Establecí una rutina férrea de cambios de agua del cuarenta por ciento tres veces por semana, utilizando agua desmineralizada por ósmosis inversa remineralizada a un pH de 6.4 y conductividad baja. Traté al grupo en comida con metronidazol para limpiar el tracto entérico.

La recuperación no tardó en manifestarse. A veintinueve grados y medio, el metabolismo de los discos despertó con vigor: el apetito regresó con voracidad, las heces volvieron a ser oscuras y compactas, y el manto negro de estrés dio paso a una explosión de rojos cobrizos, turquesas y dorados resplandecientes. Ver a los seis discos nadar juntos en formación señorial, con sus ojos de un rojo rubí ardiente reflejando la luz tenue entre las raíces, fue la recompensa más hermosa de mi vida como acuarista. Sebastián comprendió que el disco no es un pez imposible: es una especie de fisiología rigurosa que exige precisión absoluta.`,
    behindTheStory: {
      biologicalContext: 'Symphysodon aequifasciatus habita lagos de meandro y remansos profundos de aguas negras y claras en la cuenca amazónica. Su fisiología requiere temperaturas permanentemente cálidas (28°C a 30°C) para mantener la cinética enzimática digestiva e inmunitaria, siendo extremadamente intolerante a compuestos nitrogenados (nitratos >15-20 mg/L) y a aguas alcalinas duras.',
      observableSignals: [
        'Oscurecimiento general del cuerpo y barras de estrés verticales negras permanentemente marcadas.',
        'Heces filamentosas blancas, mucosas o gelatinosas (síntoma de hexamitiasis/spironucleosis).',
        'Comportamiento de escupir la comida tras ingerirla o inapetencia total.',
        'Ojos opacos y retracción temerosa ante cualquier movimiento en la habitación.'
      ],
      checklistFactors: [
        'Temperatura constante entre 28.5°C y 30°C (obligatorio el uso de termostatos redundantes).',
        'Calidad del agua exquisita: cambios frecuentes (30-50% semanal o bisemanal) con agua blanda y ácida (pH 6.0-6.8).',
        'Cardumen mínimo de 6 individuos para diluir la agresividad de la jerarquía cichlídica.',
        'Alimentación de altísima calidad digestible (gránulos específicos hidratados, papillas limpias).'
      ],
      reasonableActions: [
        'Elevar la temperatura a 29-30°C si se observa letargo o digestiones lentas.',
        'Incrementar la frecuencia y volumen de los cambios de agua de forma progresiva.',
        'Ante heces mucosas blancas persistentes, aislar o medicar con metronidazol bajo supervisión veterinaria.'
      ],
      errorsToAvoid: [
        'Mantener peces disco a temperaturas inferiores a 27°C de forma permanente.',
        'Alojar ejemplares aislados o en parejas no consolidadas en acuarios comunitarios.',
        'Descuidar el sifonado de restos de papilla en el fondo del tanque.'
      ],
      veterinaryNote: 'La infección por Spironucleus vortens prolifera rápidamente con temperaturas bajas y agua con materia orgánica alta, perforando la pared intestinal y extendiéndose a la cabeza (enfermedad del agujero en la cabeza). El tratamiento con calor controlado y antiprotozoarios específicos debe instaurarse con rapidez.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Symphysodon aequifasciatus', url: 'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/', scope: 'Requerimientos térmicos, parámetros químicos y etología de cardumen' },
      { name: 'FishBase - Symphysodon aequifasciatus', url: 'https://www.fishbase.se/summary/Symphysodon-aequifasciatus.html', scope: 'Distribución en la cuenca amazónica y biología ecológica' }
    ]
  },
  {
    id: 'disco-pigeon-blood',
    fishTitle: 'Pez Disco Pigeon Blood',
    scientificName: 'Symphysodon aequifasciatus var. Pigeon Blood',
    category: 'Cíclidos',
    title: 'La pimienta en la piel dorada',
    character: 'Nuria, química analítica y criadora aficionada en Girona',
    perspective: 'first_person',
    narrativeTone: 'Analítico, resolutivo y cromático',
    centralConflict: 'Aparición masiva de manchas negras ("pimienta") en la piel de un disco Pigeon Blood tras instalarlo en un acuario con fondo negro y gravilla oscura.',
    twistOrDiscovery: 'Descubre que la mutación Pigeon Blood carece de las franjas melánicas verticales normales del disco silvestre, y que el exceso de melanina se dispersa en forma de pequeños puntos negros ("peppering") como respuesta refleja de mimetismo ante sustratos o fondos oscuros.',
    outcomeType: 'success',
    story: `Cuando adquirí mi primer ejemplar de disco *Pigeon Blood* en un criadero especializado, quedé deslumbrada por su color: un disco amarillo anaranjado radiante, cubierto por un reticulado rojo rubí brillante, con ojos rojos incandescentes y una piel inmaculada, limpia como la porcelana fina. Era la consagración de la mítica línea desarrollada en Tailandia en los años noventa.

Lo instalé en mi nuevo tanque de trescientos litros, para el cual había elegido una estética de alto contraste: vinilo negro opaco en el fondo exterior y sustrato de arena volcánica negra, pensando que los tonos cálidos del pez resaltarían como fuego sobre la noche.

A las dos semanas de convivencia, la decepción me dejó perpleja. El cuerpo del Pigeon Blood comenzó a salpicarse de diminutos puntos negros, como si alguien le hubiera arrojado un puñado de pimienta molida sobre la frente, la nariz y los flancos. La hermosa librea dorada quedó sucia y manchada por aquel hollín biológico. Preocupada por alguna parasitosis cutánea misteriosa, examiné los puntos con una lupa: no había relieve, inflamación ni irritación; el pigmento negro estaba integrado en la propia dermis del pez.

Acudí a tratados de genética de cíclidos de selección y encontré la explicación evolutiva del fenómeno. La variedad Pigeon Blood está basada en una mutación dominante que suprime las nueve barras verticales negras de estrés características del pez disco salvaje. Sin embargo, el gen no elimina la melanina: simplemente rompe el mecanismo que organiza el pigmento en franjas ordenadas.

En la naturaleza, un pez disco utiliza sus barras oscuras para mimetizarse con las sombras de las raíces. En el Pigeon Blood, cuando el animal se siente expuesto o cuando sus ojos perciben un entorno oscuro (sustrato negro, fondo negro, decoraciones sombrías), el sistema nervioso ordena a los melanóforos dispersar el pigmento para oscurecerse y no contrastar contra el fondo. Al carecer del patrón de barras, la melanina se dispersa de forma anárquica e incontrolada en la superficie de la piel, originando el famoso "peppering" o punteado de pimienta.

Nuria no dudó en aplicar la ciencia a su montaje. Retiró el vinilo negro y colocó un fondo translúcido blanco satinado; sustituyó el sustrato negro por arena de sílice clara de tono beige natural y ajustó la iluminación para eliminar las sombras duras.

El resultado fue asombroso. En menos de tres semanas, los melanóforos se contrajeron de nuevo en respuesta al entorno luminoso. La pimienta negra se desvaneció casi por completo, devolviendo a la piel del Pigeon Blood su pureza original de fuego y rubí. Nuria comprendió que la piel de un pez es un espejo que refleja la geografía que el acuarista decide darle.`,
    behindTheStory: {
      biologicalContext: 'La mutación Pigeon Blood (descrita por Kitti Phanaitnorrachuk en 1991) elimina el patrón de barras de estrés verticales normales de Symphysodon aequifasciatus. Los melanóforos dérmicos dispersan la melanina en forma de micro-manchas irregulares ("pimienta" o peppering) como respuesta fisiológica refleja de camuflaje cuando el pez se mantiene sobre sustratos oscuros o fondos negros.',
      observableSignals: [
        'Aparición de micro-puntos negros difusos en rostro, frente y base de aletas en entornos oscuros.',
        'Ausencia de síntomas patológicos asociados (el pez come con vigor y sus aletas están desplegadas).',
        'Contracción de los melanóforos y desaparición del moteado negro tras sustituir el fondo por tonos claros.',
        'Reaparición temporal de pimienta ante episodios de estrés agudo o bajadas de calidad de agua.'
      ],
      checklistFactors: [
        'Uso obligatorio de sustratos claros (arena de sílice natural, arena de cuarzo beige o blanca).',
        'Fondos del acuario de tonos claros (blanco, azul cielo, degradados translúcidos, nunca negro).',
        'Temperatura adecuada constante a 28.5°C - 30°C.',
        'Parámetros estables con cambios frecuentes de agua para minimizar estrés fisiológico.'
      ],
      reasonableActions: [
        'Sustituir fondos negros y sustratos oscuros por materiales claros para reducir el estímulo de camuflaje.',
        'Mejorar la iluminación para evitar zonas de penumbra lúgubre que induzcan melanización defensiva.',
        'Mantener los nitratos por debajo de 15 mg/L para no sobreactivar el sistema simpático.'
      ],
      errorsToAvoid: [
        'Tratar el "peppering" con medicamentos antiparasitarios creyendo que son hongos o bacterias.',
        'Alojar variedades Pigeon Blood sobre grava volcánica negra en acuarios de paisajismo oscuro.',
        'Asumir que un ejemplar con pimienta está enfermo si no presenta otros síntomas clínicos.'
      ],
      veterinaryNote: 'El punteado melánico (peppering) es una respuesta fisiológica completamente benigna y reversible ligada a la selección genética. No requiere tratamiento médico alguno, sino corrección de las condiciones ambientales cromáticas del recinto.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Discus World - Genetics and History of Pigeon Blood', url: 'https://www.discusnews.com/', scope: 'Mutación del gen Pigeon Blood, distribución de melanóforos y selección' },
      { name: 'Seriously Fish - Symphysodon aequifasciatus', url: 'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/', scope: 'Requerimientos de estrés ambiental y sustratos' }
    ]
  },
  {
    id: 'disco-turquesa',
    fishTitle: 'Pez Disco Turquesa',
    scientificName: 'Symphysodon aequifasciatus var. Turquoise',
    category: 'Cíclidos',
    title: 'Las líneas de neón azul',
    character: 'Carlos, profesor de instituto y criador vocacional en Barcelona',
    perspective: 'third_person',
    narrativeTone: 'Emotivo, asombroso y rigurosamente biológico',
    centralConflict: 'Dificultad crítica en la supervivencia de larvas de disco turquesa tras la eclosión, descubriendo la dependencia alimentaria absoluta del mucus parental.',
    twistOrDiscovery: 'Presencia el prodigio biológico de los cíclidos del género Symphysodon: los padres secretan un mucus dérmico hipernutritivo y enriquecido con prolactina sobre el cual los alevines pastan durante sus primeras semanas de vida como mamíferos acuáticos.',
    outcomeType: 'success',
    story: `Carlos llevaba cinco años soñando con ver reproducirse a su pareja de peces disco turquesa brillante. Eran animales extraordinarios: cuerpos compactos de un azul cielo luminoso atravesados por líneas ondulantes de color turquesa metálico que brillaban en la penumbra de su urna de cría de ciento cincuenta litros. Había logrado que realizaran puestas sobre el cono cerámico de desove y había contemplado con fascinación la eclosión de los diminutos alevines con cola vibrante.

Sin embargo, en sus tres primeros intentos, el sueño terminó en desastre: a los cuatro días de absorber el saco vitelino y empezar a nadar libremente, los alevines morían de inanición en el fondo. Carlos intentó alimentarlos con rotíferos, infusorios y nauplios de artemia recién eclosionados con una pipeta fina, pero los pececillos ignoraban el alimento flotante y languidecían hasta desaparecer.

Desesperado por salvar la cuarta puesta, Carlos consultó la literatura ictiológica especializada y descubrió el fenómeno más asombroso del orden de los Cichliformes: la "lactancia" dérmica del pez disco.

A diferencia de casi todos los demás peces dulceacuícolas, los alevines de *Symphysodon* no están capacitados para capturar microplancton en aguas abiertas durante sus primeras semanas de vida. En la naturaleza, las aguas negras del Amazonas son tan pobres en nutrientes que la comida microscópica es escasa. Por ello, la evolución dotó a los progenitores de un mecanismo hormonal regulado por la prolactina: al eclosionar los huevos, la epidermis de ambos padres se engrosa de manera espectacular, oscureciéndose y secretando una capa espesa de mucus biológico rico en proteínas, lípidos, anticuerpos maternos y enzimas digestivas.

El error de Carlos había sido separar a los padres por miedo a que se comieran a las crías.

En la cuarta puesta, Carlos dejó a la pareja en el tanque con una iluminación nocturna suave para que no perdieran el contacto visual. Al cuarto día tras la natación libre, presenció el milagro: los cincuenta alevines se agruparon en una nube densa y se pegaron literalmente a los costados del macho turquesa, mordisqueando con avidez el mucus nutritivo de su piel. Cuando el padre se cansaba tras media hora de pastoreo, realizaba un movimiento seco y suave de aletas, transfiriendo la nube de crías en una sincronización perfecta hacia el flanco de la madre, que continuaba alimentándolos sin cesar.

Carlos contempló la escena conteniendo la respiración. En dos semanas, los alevines crecieron lo suficiente para aceptar nauplios de artemia, conservando la plenitud de su salud. Comprendió que la naturaleza no improvisa: en el corazón de la selva amazónica, el amor de un pez disco por sus hijos tiene la misma generosidad protectora que late en la leche de los mamíferos de la tierra firme.`,
    behindTheStory: {
      biologicalContext: 'Symphysodon aequifasciatus exhibe un cuidado parental exclusivo entre los teleósteos: la secreción activa de mucus dérmico altamente nutritivo mediada por la hormona prolactina. Los alevines pastan obligatoriamente sobre la epidermis de ambos progenitores durante los primeros 10-15 días de vida libre para adquirir inmunoglobulinas y nutrientes esenciales.',
      observableSignals: [
        'Engrosamiento y oscurecimiento de la piel de los progenitores al acercarse la natación libre de las larvas.',
        'Alevines nadando en enjambre compacto fijándose a los costados de los padres ("subida a los padres").',
        'Alternancia rítmica entre macho y hembra para transferir la nube de alevines de un flanco a otro.',
        'Mortalidad del 100% en alevines si se los separa de los progenitores durante la primera semana.'
      ],
      checklistFactors: [
        'Dejar a los progenitores con la prole tras la natación libre; no separar a los padres en tanques de cría.',
        'Mantener una luz nocturna tenue (luz de luna o lámpara de baja potencia) para que las crías no se dispersen en la oscuridad.',
        'Agua blanda y ácida impecable (TDS 60-100 ppm, pH 5.8-6.5) para evitar infecciones en la mucosa parental.',
        'Alimentar bien a los padres para que repongan el enorme gasto energético de producir mucus constante.'
      ],
      reasonableActions: [
        'Garantizar tranquilidad absoluta en la habitación para que los padres no devoren la puesta por estrés.',
        'Comenzar a introducir nauplios de artemia recién eclosionados a partir del quinto día de pastoreo.',
        'Separar a las crías a un tanque de engorde únicamente a partir de la tercera o cuarta semana de vida.'
      ],
      errorsToAvoid: [
        'Separar a los alevines de disco recién nacidos intentando criarlos artificialmente con comida comercial.',
        'Apagar por completo las luces la primera noche de nado libre: los alevines se perderán en el fondo.',
        'Permitir que la corriente del filtro arrastre a la nube de crías lejos de sus padres.'
      ],
      veterinaryNote: 'El pastoreo intenso de grandes camadas de alevines puede provocar úlceras mecánicas y heridas dérmicas en los progenitores si se prolonga en exceso. Retirar a las crías cuando comiencen a dañar la piel de los padres y aplicar taninos acondicionadores para restaurar la barrera epitelial.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Journal of Experimental Biology - Parental care and skin mucus feeding in Discus fish', url: 'https://journals.biologists.com/jeb', scope: 'Fisiología de la secreción mucosa parental mediada por prolactina' },
      { name: 'Seriously Fish - Symphysodon aequifasciatus', url: 'https://www.seriouslyfish.com/species/symphysodon-aequifasciatus/', scope: 'Protocolo de reproducción y cuidados parentales en cautividad' }
    ]
  },
  {
    id: 'oscar',
    fishTitle: 'Pez Óscar',
    scientificName: 'Astronotus ocellatus',
    category: 'Cíclidos',
    title: 'El arquitecto de las piedras',
    character: 'Tomás, ingeniero de caminos jubilado en Guadalajara',
    perspective: 'first_person',
    narrativeTone: 'Divertido, fascinado y constructivo',
    centralConflict: 'Destrucción sistemática del paisajismo acuático y rotura de calentadores de cristal por la fuerza mecánica y el instinto excavador de un pez Óscar adulto.',
    twistOrDiscovery: 'Descubre la extraordinaria inteligencia, cognición espacial y fuerza física de Astronotus ocellatus, comprendiendo que el pez remodela activamente su entorno para crear su propio territorio seguro, requiriendo equipamiento blindado y decoración pesada inamovible.',
    outcomeType: 'success',
    story: `Llamé a mi pez Óscar con el nombre de Hércules cuando apenas medía cuatro centímetros y lucía como un pequeño escarabajo de terciopelo marrón con rayas blancas. Cometí la ingenuidad de instalarlo en un acuario de trescientos litros decorado con un primoroso jardín acuático: plantas de espada amazónica enraizadas con mimo, troncos colocados en delicados equilibrios y un calentador de cristal sumergible sujeto con ventosas al vidrio lateral.

Al cumplir el primer año, Hércules ya no era un pececillo: era un monstruo fluvial de casi treinta centímetros y más de un kilo de peso, con una mirada inquisitiva y unos ojos expresivos dotados de ocelos anaranjados que parecían seguir cada uno de mis pasos por la habitación como un perro leal. Pero lo que realmente me dejó boquiabierto fue su vocación de ingeniero demoledor.

Una noche escuché un estruendo acuático tremendo desde la cama. Al encender la luz del salón, el panorama era desolador: Hércules había arrancado de raíz cada una de las espadas amazónicas, flotando las matas despedazadas en la superficie. No contento con eso, el pez agarraba cantos rodados del tamaño de naranjas con la boca, los levantaba del fondo y los arrojaba con fuerza contra el cristal inferior para excavar un enorme cráter hasta el vidrio desnudo. Para colmo de males, había embestido el calentador de cristal, rompiendo la funda plástica.

Mi primer impulso fue enfadarme con el animal, pero mi formación como ingeniero me obligó a reflexionar. Me senté a observar a Hércules. El pez no actuaba por locura destructiva; lo hacía con una determinación geométrica precisa. Miraba el cráter, movía una piedra más hacia el lateral, soplaba la arena con ráfagas potentes de agua impulsadas por sus aletas y luego se posaba satisfecho dentro de su hoyo, vigilando la sala con porte de emperador.

*Astronotus ocellatus* es uno de los peces con mayor cociente de inteligencia y cognición espacial del mundo acuático. En los grandes ríos amazónicos, los óscares no viven en jardines ingleses: limpian activamente el sustrato de piedras y vegetación para delimitar su territorio de desove y descanso, despejando líneas de visión para detectar depredadores y presas. Dejarle un acuario decorado a mi gusto humano era una provocación a su instinto arquitectónico.

Hice las paces con Hércules adaptando la ingeniería a sus fuerzas. Retiré todo adorno móvil y plantas débiles. Instalé un protector blindado de titanio indestructible para el calentador, anclado rígidamente al vidrio; coloqué una base de arena fina pesada y dos bloques de granito liso de varios kilos que ni siquiera él podía mover. Además, le regalé una pelota de ping-pong limpia que flotaba en la superficie: Hércules aprendió a empujarla con el hocico por todo el acuario para matar el aburrimiento. Descubrí que compartir la vida con un Óscar no es tener un pez de adorno: es convivir con un gigante que tiene sus propias opiniones sobre cómo debe ser su casa.`,
    behindTheStory: {
      biologicalContext: 'Astronotus ocellatus es un macrocíclido neotropical de gran masa corporal (hasta 35-40 cm y más de 1 kg) con un desarrollo cognitivo, memoria a largo plazo y conducta exploratoria sumamente elevados. Posee mandíbulas faríngeas muy potentes y un instinto natural de redecoración territorial y excavación de pozos de desove que desmantela cualquier paisajismo convencional.',
      observableSignals: [
        'Desarraigo sistemático de vegetación y desplazamiento voluntario de rocas y sustrato con la boca.',
        'Embestidas activas contra tubos, termocalentadores y objetos móviles del acuario.',
        'Reconocimiento visual inmediato del dueño e interacción conductual en el vidrio frontal.',
        'Aparición de apatía o conductas destructivas ante falta de estímulos o recintos pequeños.'
      ],
      checklistFactors: [
        'Volumen mínimo estricto de 300 a 400 litros para un único ejemplar adulto.',
        'Uso obligado de termocalentadores de titanio o protegidos con carcasas plásticas rígidas indestructibles.',
        'Filtración biológica sobredimensionada capaz de procesar la enorme excreción de un gran carnívoro.',
        'Tapa pesada y asegurada: son capaces de golpear o desplazar tapas de cristal de un salto.'
      ],
      reasonableActions: [
        'Proteger cualquier equipamiento técnico dentro de rebosaderos o divisiones inaccesibles.',
        'Utilizar sustrato de arena fina que no dañe su boca cuando excava con fuerza.',
        'Proporcionar enriquecimiento ambiental mediante interacción visual y alimentos variados (peces pequeños congelados, pellets grandes).'
      ],
      errorsToAvoid: [
        'Mantener peces Óscar en acuarios comunitarios pequeños (<200 litros) o con peces pequeños (se los comerá).',
        'Usar calentadores de vidrio desprotegidos: el pez los romperá de una embestida provocando electrocución.',
        'Intentar mantener acuarios plantados delicados con ejemplares adultos.'
      ],
      veterinaryNote: 'Los ejemplares grandes alimentados con dietas inadecuadas y expuestos a nitratos altos sufren de Enfermedad del Agujero en la Cabeza (Hexamitiasis / HLLE) con cavitaciones sensoriales en la línea lateral y rostro. Mantener agua limpia y suplementar con vitaminas frescas previene esta degeneración.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Astronotus ocellatus', url: 'https://www.seriouslyfish.com/species/astronotus-ocellatus/', scope: 'Comportamiento cognitivo, volumen de mantenimiento y biometría' },
      { name: 'FishBase - Astronotus ocellatus', url: 'https://www.fishbase.se/summary/Astronotus-ocellatus.html', scope: 'Ecología fluvial en la cuenca amazónica y hábitos carnívoros' }
    ]
  },
  {
    id: 'oscar-albino',
    fishTitle: 'Pez Óscar Albino / Lutino',
    scientificName: 'Astronotus ocellatus var. Albino',
    category: 'Cíclidos',
    title: 'El gigante de ojos claros',
    character: 'David, auxiliar técnico veterinario en Zaragoza',
    perspective: 'third_person',
    narrativeTone: 'Clínico, compasivo y riguroso',
    centralConflict: 'Aparición de erosiones cavitarias en los poros sensoriales de la cabeza (Hole in the Head / HLLE) en un Óscar albino mantenido con agua saturada de nitratos y dieta monótona.',
    twistOrDiscovery: 'Descubre que la variedad albina/lutina presenta una piel más sensible y una susceptibilidad aumentada a la enfermedad del agujero en la cabeza cuando los nitratos superan los cuarenta miligramos por litro combinados con déficit de vitamina C y D3.',
    outcomeType: 'success',
    story: `David sentía una debilidad especial por su Óscar albino, al que llamaba Fantasma. Con su cuerpo blanco marfil salpicado de manchas de un naranja encendido que brillaban como fuego y sus ojos claros de iris rosado, el pez era un coloso de veintiocho centímetros que dominaba el acuario de cuatrocientos litros en su clínica veterinaria. Los clientes quedaban hipnotizados por su calma señorial.

Sin embargo, a principios de otoño, David notó algo alarmante en el rostro del gigante: los diminutos poros sensoriales que recorren la línea lateral de la mandíbula y la frente comenzaron a dilatarse de forma anormal. En menos de dos semanas, los poros se transformaron en pequeños cráteres profundos con bordes blanquecinos necróticos, exudando una mucosidad filamentosa clara: el cuadro clínico inequívoco de la temida enfermedad del agujero en la cabeza (*Head and Lateral Line Erosion*, HLLE).

David tomó muestras del mucus y las analizó al microscopio en el laboratorio: halló una proliferación masiva del protozoo flagelado *Spironucleus*. Pero como técnico veterinario, sabía que el parásito era solo un síntoma oportunista; la causa raíz siempre es una quiebra en las defensas del huésped.

Analizó el agua de la urna y encontró la primera pieza del rompecabezas: a pesar de que el filtro biológico procesaba el amonio y los nitritos a cero, los nitratos habían escalado hasta setenta miligramos por litro. La rutina de cambios parciales se había espaciado por el exceso de trabajo en la clínica.

La segunda pieza residía en la nutrición: el pez había sido alimentado casi exclusivamente con pellets secos industriales genéricos guardados en un bote abierto desde hacía seis meses. Al oxidarse por exposición al aire, las vitaminas hidrosolubles —especialmente el ácido ascórbico (vitamina C) y la vitamina D3, indispensables para la síntesis de colágeno dérmico y la osificación craneal— se habían degradado por completo. En una variedad hipopigmentada como el albino, la dermis carece del escudo melánico protector y las células sensoriales colapsan con mayor rapidez ante la toxicidad crónica de los nitratos.

David actuó con rigor médico. Realizó cambios parciales diarios del veinticinco por ciento con agua declorada atemperada hasta desplomar los nitratos por debajo de quince miligramos por litro. Retiró la comida vieja y diseñó una dieta fresca hipervitaminada: trozos de pescado blanco macerados en gotas de vitamina C pura, corazón de vacuno limpio ocasional, lombrices de tierra vivas purgadas y pellets frescos sellados al vacío. Trató al pez con metronidazol en papilla durante diez días.

La respuesta de Fantasma fue una victoria de la medicina preventiva. Los cráteres detuvieron su avance, el tejido conjuntivo cicatrizó desde los márgenes y los poros sensoriales recuperaron su diámetro normal en un mes de cuidados intensivos. David aprendió que la nobleza de un pez gigante exige la misma disciplina clínica que la de cualquier paciente de cuatro patas.`,
    behindTheStory: {
      biologicalContext: 'Astronotus ocellatus var. Albino (o Lutino) exhibe una hipopigmentación que hace más evidente la vulnerabilidad del sistema de la línea lateral cefálica. La enfermedad del agujero en la cabeza (HLLE/Hole in the Head) es un síndrome multifactorial desencadenado por concentraciones crónicas elevadas de nitratos (>40-50 mg/L), deficiencia dietética de vitamina C y D3, carbón activado en polvo y flagelados entéricos (Spironucleus/Hexamita).',
      observableSignals: [
        'Dilatación anormal y cavitación ulcerosa de los poros sensoriales en la cabeza y sobre los ojos.',
        'Exudación mucosa filamentosa blanquecina en las fosas erosionadas.',
        'Inapetencia progresiva y oscurecimiento de las áreas anaranjadas de la piel.',
        'Cicatrización paulatina de los cráteres tras reducir drásticamente los nitratos y suplementar vitaminas.'
      ],
      checklistFactors: [
        'Niveles de nitratos estrictamente controlados (< 20 mg/L) mediante grandes cambios de agua semanales.',
        'Filtración exterior masiva para compensar la alta biomasa de la especie.',
        'Alimentación fresca enriquecida con vitamina C y minerales biodisponibles.',
        'Evitar el uso continuado de carbón activo de mala calidad (su polvo fino está asociado al HLLE).'
      ],
      reasonableActions: [
        'Realizar cambios masivos de agua semanales (40-50%) para mantener los nitratos en niveles seguros.',
        'Renovar los botes de alimento seco cada 2-3 meses para evitar la oxidación vitamínica.',
        'Administrar metronidazol en comida si hay presencia demostrada de flagelados internos.'
      ],
      errorsToAvoid: [
        'Espaciar los cambios de agua en acuarios de grandes cíclidos con alta carga orgánica.',
        'Creer que el agujero en la cabeza se cura únicamente con medicamentos sin cambiar el agua sucia.',
        'Alimentar exclusivamente con piensos secos oxidados de baja calidad.'
      ],
      veterinaryNote: 'En casos avanzados de HLLE con osteólisis de los huesos frontales, las cavitaciones pueden ser colonizadas por hongos oportunistas (Saprolegnia) o bacterias septicémicas (Aeromonas). Se requiere tratamiento sistémico y desinfección tópica de los cráteres con antiséptico bajo supervisión.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Astronotus ocellatus', url: 'https://www.seriouslyfish.com/species/astronotus-ocellatus/', scope: 'Etiología del HLLE en grandes cíclidos y parámetros de nitratos' },
      { name: 'Journal of Aquatic Animal Health - Head and Lateral Line Erosion in Cichlids', url: 'https://afspubs.onlinelibrary.wiley.com/journal/15488667', scope: 'Factores nutricionales y calidad del agua en la patogénesis de la hexamitiasis' }
    ]
  },
  {
    id: 'oscar-tigre',
    fishTitle: 'Pez Óscar Tigre',
    scientificName: 'Astronotus ocellatus var. Tiger',
    category: 'Cíclidos',
    title: 'El fuego sobre la grava',
    character: 'Javier, bombero y aficionado a los grandes acuarios en Murcia',
    perspective: 'first_person',
    narrativeTone: 'Intenso, apasionado y de enriquecimiento ambiental',
    centralConflict: 'Estrés agudo, pérdida del patrón atigrado y ataques contra el vidrio en un Óscar Tigre tras un cambio brusco de mobiliario y vibraciones sonoras continuas.',
    twistOrDiscovery: 'Comprende la hipersensibilidad de la línea lateral del Óscar Tigre ante vibraciones de baja frecuencia y la plasticidad de su librea, que palidece instantáneamente ante cambios traumáticos en el entorno visual exterior de la habitación.',
    outcomeType: 'success',
    story: `Thor era un Óscar Tigre espectacular: treinta centímetros de músculo compacto cubierto por un manto azabache sobre el que ardían llamaradas de un color rojo fuego y naranja intenso, como magma volcánico solidificándose en el agua. En mi salón, su acuario de cuatrocientos cincuenta litros era el centro de todas las miradas. Thor no solo era un pez; era parte de mi rutina diaria: cuando yo regresaba de una guardia de veinticuatro horas en el parque de bomberos, el pez se acercaba al cristal frontal, agitaba todo el cuerpo como un perro emocionado y abría las fauces para recibir su ración de alimento.

El problema comenzó cuando acometí una reforma en el salón. Cambié la distribución de los muebles, instalé un nuevo equipo de sonido con subwoofer colocado a menos de un metro del soporte del acuario y sustituí las cortinas opacas por estores que proyectaban sombras dinámicas al paso de la gente por el pasillo.

El cambio en Thor fue sobrecogedor. El magnífico patrón atigrado de fuego se apagó de la noche a la mañana: el rojo brillante se tornó en un gris cenizo desteñido y el negro azabache derivó hacia un marrón verdoso pálido. Pero lo peor fue su conducta: el pez dejó de saludarme; pasaba el día pegado al fondo en un rincón, temblando visiblemente ante cualquier vibración. Cada vez que el subwoofer emitía un golpe de graves, Thor se lanzaba aterrorizado en carreras ciegas, estrellándose con fuerza contra el cristal frontal y desprendiéndose escamas del morro.

Me senté en el suelo a su altura y entendí la agresión que estaba sufriendo el animal. El agua transmite las ondas sonoras casi cinco veces más rápido que el aire. Los cíclidos de gran porte poseen un sistema de la línea lateral y una vejiga natatoria conectada mecánicamente que actúa como un resonador acústico de alta sensibilidad para percibir vibraciones de baja frecuencia en el fondo del río. El subwoofer a un metro de su urna equivalía a colocar un martillo hidráulico golpeando directamente contra su cráneo.

Desconecté el equipo de sonido y lo trasladé al extremo opuesto de la casa. Coloqué una base de neopreno amortiguador bajo las patas del mueble del acuario y devolví las cortinas para asegurar que el salón recuperara una penumbra tranquila sin sombras amenazantes.

A las cuarenta y ocho horas de silencio acústico, el fuego volvió a despertar en Thor. Los melanóforos y eritróforos de su piel se expandieron por completo, devolviendo a su cuerpo las llamaradas atigradas de rojo incandescente. El pez abandonó su rincón, subió a la superficie y me miró fijamente a través del vidrio, abriendo la boca con su alegría habitual. Javier aprendió que el bienestar de un acuario no termina en los cristales del tanque: el salón entero es parte del hábitat del pez.`,
    behindTheStory: {
      biologicalContext: 'Astronotus ocellatus var. Tiger posee un complejo sistema sensorial mecano-acústico basado en la línea lateral cefálica y corporal acoplada a la vejiga natatoria. Las vibraciones mecánicas continuas de baja frecuencia (motores, subwoofers) y los cambios visuales bruscos provocan estrés neuroendocrino agudo, palidez cromática reactiva (fuga melánica) y colisiones traumáticas de pánico.',
      observableSignals: [
        'Pérdida inmediata de la intensidad de las manchas rojas atigradas, volviéndose cenizas o pálidas.',
        'Carreras espasmódicas de huida chocando contra el cristal ante ruidos o vibraciones.',
        'Abrasiones dérmicas y pérdida de escamas en la mandíbula superior por impacto.',
        'Permanencia postrada en el fondo en posición de sumisión o alarma.'
      ],
      checklistFactors: [
        'Ubicación del acuario en una zona tranquila de la casa, alejada de fuentes de ruido y altavoces potentes.',
        'Aislamiento antivibratorio en la base del soporte mediante planchas de espuma de alta densidad.',
        'Iluminación con transiciones progresivas para evitar sustos visuales repentinos.',
        'Volumen de agua no menor a 400 litros para permitir maniobras seguras de desaceleración.'
      ],
      reasonableActions: [
        'Alejar cualquier equipo de audio o maquinaria ruidosa del radio inmediato del acuario.',
        'Acondicionar el agua con extractos botánicos que reduzcan el estrés fisiológico.',
        'Restablecer una rutina diaria constante de fotoperiodo y alimentación para recuperar la confianza del animal.'
      ],
      errorsToAvoid: [
        'Colocar acuarios de grandes cíclidos junto a puertas que se cierren de golpe o pasillos con tránsito ruidoso.',
        'Golpear el cristal con los dedos para llamar su atención: produce dolor por sobrepresión sensorial.',
        'Asumir que la palidez es una enfermedad bacteriana y medicar sin revisar el entorno sónico.'
      ],
      veterinaryNote: 'Los traumatismos rostrales por colisión de pánico pueden producir fracturas de los huesos premaxilares o luxaciones mandibulares. Si el pez muestra deformidad bucal o incapacidad para cerrar la boca, debe ser evaluado por un veterinario especialista para reducción o inmovilización.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Astronotus ocellatus', url: 'https://www.seriouslyfish.com/species/astronotus-ocellatus/', scope: 'Receptores mecanoacústicos de la línea lateral y estrés ambiental' },
      { name: 'Environmental Biology of Fishes - Sound production and acoustic sensitivity in cichlids', url: 'https://link.springer.com/journal/10641', scope: 'Audición y respuesta a vibraciones de baja frecuencia en Astronotus' }
    ]
  },
  {
    id: 'ciclido-limon',
    fishTitle: 'Cíclido Limón',
    scientificName: 'Labidochromis caeruleus',
    category: 'Cíclidos',
    title: 'El sol del lago Malaui',
    character: 'Gonzalo, delineante y apasionado del biotopo africano en Toledo',
    perspective: 'first_person',
    narrativeTone: 'Rigorista, geológico y equilibrado',
    centralConflict: 'Problemas de hinchazón intestinal (Malawi bloat) y acidosis en un grupo de Labidochromis caeruleus mantenidos con agua blanda y comida cárnica pesada.',
    twistOrDiscovery: 'Descubre que, aunque el Cíclido Limón es uno de los Mbuna más pacíficos e incluye insectos en su dieta natural, exige obligatoriamente la química dura y alcalina del lago Malaui (pH 8.0-8.5) y un aporte vegetal continuo, siendo fatal el exceso de proteína de mamíferos.',
    outcomeType: 'success',
    story: `Elegí al Cíclido Limón (*Labidochromis caeruleus*) porque su color amarillo canario brillante, coronado por una franja negra azabache profunda en el borde de la aleta dorsal, parecía una inyección de sol dentro de mi acuario de doscientos cincuenta litros. Procedente de las aguas rocosas del lago Malaui, en el Gran Valle del Rift africano, esta especie es célebre por ser uno de los Mbuna más tolerantes y pacíficos de todo el lago.

Mi error, sin embargo, nació de la ignorancia química y trófica. Monté el acuario con agua de red blanda y neutra (pH 7.0, GH 5) y alimenté a mis seis ejemplares con papillas caseras a base de corazón de ternera y larva roja de mosquito congelada, asumiendo que los cíclidos necesitaban músculo cárnico para crecer con fuerza.

A los tres meses, la tragedia golpeó con la precisión de un martillo. Dos de los machos comenzaron a hincharse de forma monstruosa: sus ojos protruían hacia afuera, las escamas del abdomen se erizaron como las púas de una piña y dejaron de comer por completo, balanceándose en las esquinas superiores del acuario. Era el temido *Malawi bloat*, la pesadilla gastrointestinal de los cíclidos del Rift.

Pedí asesoramiento urgente en la Asociación Española de Cíclidos. La bronca que recibí fue tan justificada como instructiva: «Gonzalo, estás alimentando a un pez africano con la comida de un león en un charco de lluvia».

El lago Malaui es un mar interior de roca caliza: sus aguas son extremadamente alcalinas (pH entre 8.0 y 8.6), ricas en carbonatos minerales y con una pureza química absoluta. En un agua neutra y ácida, el equilibrio osmótico y la inmunidad del pez colapsan. Pero el crimen mayor era el corazón de ternera: el tracto intestinal de los cíclidos del lago Malaui no posee las enzimas digestivas necesarias para descomponer las grasas saturadas ni las proteínas complejas de animales terrestres de sangre caliente. Esa carne no digerida fermenta en el largo intestino del pez, bloqueando la peristalsis y desencadenando una proliferación letal de bacterias anaerobias y flagelados que provocan peritonitis e hidropesía.

Cambié todo el ecosistema de inmediato. Retiré el sustrato inerte y vertí arena de aragonita y rocas calizas que elevaron el pH a 8.2 y el GH a quince grados. Desterré para siempre las carnes terrestres y las larvas rojas, sustituyéndolas por copos ricos en espirulina, pastillas de algas y mysis marino como proteína limpia.

Aunque perdí al ejemplar más afectado, los otros cinco recuperaron su porte ágil. Construyeron territorios entre las cuevas de rocas y desovaron mediante la clásica incubación bucal materna: la hembra guardó los huevos en su boca durante tres semanas sin comer, hasta liberar pequeñas réplicas amarillas completamente formadas entre las piedras. Gonzalo aprendió que el sol del Malaui solo brilla sobre rocas duras y dietas limpias.`,
    behindTheStory: {
      biologicalContext: 'Labidochromis caeruleus es un cíclido rupícola (Mbuna) del lago Malaui adaptado a aguas duras y alcalinas (pH 7.8-8.6, GH 10-20 dGH). Aunque es un omnívoro micrófago que consume invertebrados entre el aufwuchs, su sistema digestivo es sumamente sensible a las grasas saturadas de mamíferos y a alimentos deshidratados pesados, siendo muy vulnerable al "Malawi Bloat" (enteritis séptica).',
      observableSignals: [
        'Distensión abdominal bilateral severa con escamas erizadas ("Malawi bloat").',
        'Heces filamentosas blancas y rechazo total de la comida.',
        'Pérdida del color amarillo vivo hacia tonos grisáceos por estrés osmótico en aguas blandas.',
        'Incubación bucal materna: hembra con la garganta dilatada que no se alimenta durante 3 semanas.'
      ],
      checklistFactors: [
        'pH alcalino permanente entre 8.0 y 8.5 tamponado con rocas calizas o arena de aragonita.',
        'Dureza del agua media a alta: GH 12-20 dGH y KH 8-12 dKH.',
        'Dieta basada en spirulina, materia vegetal y proteína marina limpia (artemia, mysis); prohibido corazón de ternera.',
        'Decoración de rocalla con múltiples cuevas y pasadizos hasta la superficie del agua.'
      ],
      reasonableActions: [
        'Añadir sales reconstituyentes de lagos del Rift para fijar pH y dureza adecuados.',
        'Instaurar ayuno inmediato de 48 horas ante el menor síntoma de abdomen hinchado.',
        'Tratar con metronidazol en tanque enfermería si se confirma inicio de enteritis por bloat.'
      ],
      errorsToAvoid: [
        'Alimentar cíclidos del Malaui con corazón de vacuno, carnes rojas o larvas rojas de mosquito.',
        'Mantener esta especie en aguas blandas y ácidas de biotopo amazónico.',
        'Montar acuarios de Mbuna con arena sin rocas: necesitan cuevas para sentirse seguros.'
      ],
      veterinaryNote: 'El "Malawi bloat" es una enteritis bacteriana y protozoaria fulminante. Si el pez muestra ascitis y escamas erizadas generalizadas, el pronóstico es muy grave. Se requiere aislamiento en agua salinizada (3 g/L de sulfato de magnesio/sal) y antibioterapia combinada con antiprotozoarios.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Labidochromis caeruleus', url: 'https://www.seriouslyfish.com/species/labidochromis-caeruleus/', scope: 'Ecología del lago Malaui, química alcalina y prevención del bloat' },
      { name: 'FishBase - Labidochromis caeruleus', url: 'https://www.fishbase.se/summary/Labidochromis-caeruleus.html', scope: 'Distribución geográfica en Nkhata Bay y régimen alimentario' }
    ]
  },
  {
    id: 'ciclido-limon-white',
    fishTitle: 'Cíclido Blanco (White Lab)',
    scientificName: 'Labidochromis caeruleus var. White',
    category: 'Cíclidos',
    title: 'La nieve de Nkhata Bay',
    character: 'Mireia, paleontóloga y aficionada a rarezas africanas en Tarragona',
    perspective: 'third_person',
    narrativeTone: 'Científico, riguroso y geográfico',
    centralConflict: 'Hibridación indeseada y pérdida de la variedad albina/blanca pura de Labidochromis caeruleus al mezclarla con otras especies de Mbuna afines.',
    twistOrDiscovery: 'Descubre que la variedad blanca ("White Lab" o "Kakusa") no es un híbrido comercial, sino un morfo geográfico natural que habita en las profundidades rocosas de Nkhata Bay, requiriendo aislamiento reproductivo para preservar su pureza fenotípica.',
    outcomeType: 'success',
    story: `Mireia sentía una fascinación profunda por las singularidades biogeográficas de los grandes lagos africanos. Para la inmensa mayoría de los aficionados, *Labidochromis caeruleus* es sinónimo de color amarillo eléctrico. Sin embargo, en su acuario de trescientos litros nadaba una colonia de la rarísima variedad blanca: el "White Lab" o morfo de Nkhata Bay.

Estos peces son una de las maravillas menos conocidas de la evolución en el lago Malaui: lucen un cuerpo de un blanco nieve inmaculado, perlado y brillante, sobre el cual resalta con la misma intensidad la clásica franja azabache en el borde de la aleta dorsal, anal y pélvicas. No son albinos —sus ojos son de un negro profundo e inteligente—, sino una población geográfica silvestre que evolucionó en las profundidades de la bahía de Nkhata y la isla de Kakusa, donde la presión de selección favoreció el mimetismo pálido frente a las rocas sumergidas.

El conflicto en el acuario de Mireia surgió cuando adquirió tres ejemplares de cíclido limón amarillo tradicional para dar color al tanque. La consecuencia evolutiva no tardó en manifestarse: los cíclidos del género *Labidochromis* se reconocen por cortejos acústicos y vibratorios de alta compatibilidad genética. En cuestión de tres meses, los machos amarillos comenzaron a cortejar a las hembras blancas en el interior de las cuevas, y las puestas comenzaron a producir descendientes híbridos manchados de un amarillo sucio y cenizo que arruinaban la pureza fenotípica de ambas líneas.

Mireia tomó una decisión firme como científica. Sabía que en los acuarios domésticos se han perdido muchas variedades geográficas del Malaui por hibridaciones apresuradas.

Separó de inmediato a los ejemplares amarillos a un acuario comunitario africano general y reservó la urna de trescientos litros en exclusiva para la colonia de White Lab. Reconstruyó el hábitat con grandes bloques de piedra caliza apilados formando cuevas profundas y oscuras, tal como se presentan a treinta metros de profundidad en su bahía de origen, y mantuvo el pH en 8.3 con una dureza de carbonatos de diez grados.

La recompensa a la pureza fue extraordinaria. El macho alfa blanco desplegó su aleta dorsal orlada de negro azabache sobre una losa caliza y guio a una hembra de un blanco puro hacia el refugio. Las siguientes camadas nacieron limpias, devolviendo a la urna ese blanco inmaculado de las profundidades del Rift. Mireia comprendió que conservar una rareza natural es un acto de disciplina que exige proteger las fronteras invisibles que la evolución tardó cientos de miles de años en levantar.`,
    behindTheStory: {
      biologicalContext: 'Labidochromis caeruleus var. White (conocido como White Lab o morfo Kakusa/Nkhata Bay) es una variante fenotípica natural no albina con pérdida selectiva de xantóforos (pigmentos amarillos). Mantiene la misma franja melánica dorsal y fertilidad plena con los morfos amarillos, lo que provoca hibridación masiva y desaparición de la línea pura si no se mantienen en acuarios monoespecíficos.',
      observableSignals: [
        'Coloración blanco nieve brillante con ojos oscuros (descarte definitivo de albinismo oculocutáneo).',
        'Borde negro intenso e ininterrumpido en las aletas dorsal, pélvicas y anal.',
        'Cortejo activo en cuevas oscuras y desove por incubación bucal materna.',
        'Aparición de manchas amarillentas irregulares en la descendencia si ha existido cruce con ejemplares amarillos.'
      ],
      checklistFactors: [
        'Acuario monoespecífico estricto para evitar hibridación con otros Labidochromis o Pseudotropheus.',
        'Parámetros clásicos del lago Malaui: pH 8.0 a 8.5, GH 12 a 20 dGH y KH 8 a 12 dKH.',
        'Gran densidad de rocas apiladas que creen cuevas y pasadizos seguros.',
        'Dieta omnívora rica en vegetales y microinvertebrados limpios.'
      ],
      reasonableActions: [
        'Mantener exclusivamente ejemplares del morfo blanco si el objetivo es preservar la estirpe.',
        'Tamponar el agua con arenas y sales específicas del Rift africano.',
        'Alimentar con piensos de alta calidad que no contengan colorantes que amarilleen el blanco de la piel.'
      ],
      errorsToAvoid: [
        'Mezclar ejemplares blancos y amarillos de Labidochromis caeruleus en el mismo acuario reproductor.',
        'Comercializar descendientes mestizos bajo el nombre de "White Lab puro".',
        'Descuidar la oxigenación en aguas alcalinas y calientes.'
      ],
      veterinaryNote: 'Los cíclidos de incubación bucal sufren desgaste físico severo durante las semanas de ayuno maternal. Asegurar una alimentación rica en nutrientes previo al desove y verificar que la hembra no sea acosada por otros machos durante la gestación bucal.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Labidochromis caeruleus', url: 'https://www.seriouslyfish.com/species/labidochromis-caeruleus/', scope: 'Variantes geográficas en Nkhata Bay e isla de Kakusa' },
      { name: 'The Cichlid Fishes of Lake Malawi, Africa (Konings, A.)', url: 'https://www.cichlidpress.com/', scope: 'Ecología profunda, especiación y aislamiento reproductivo' }
    ]
  }
];

