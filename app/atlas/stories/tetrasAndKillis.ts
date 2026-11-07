import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const tetrasAndKillisStories: BehindTheGlassStory[] = [
  {
    id: 'neon-tetra',
    fishTitle: 'Tetra Neón',
    scientificName: 'Paracheirodon innesi',
    category: 'Tetras',
    title: 'La chispa bajo la corriente fresca',
    character: 'Daniel, estudiante de física y acuarista en Valladolid',
    perspective: 'first_person',
    narrativeTone: 'Analítico, térmico y revelador',
    centralConflict: 'Mortalidad progresiva y pérdida de coloración en un cardumen de tetras neón mantenido en un acuario sobrecalentado a veintiocho grados junto a peces disco.',
    twistOrDiscovery: 'Descubre la diferencia fisiológica y térmica crítica entre el tetra neón (Paracheirodon innesi, de aguas frescas de 21-25°C) y el tetra cardenal (Paracheirodon axelrodi, de aguas cálidas de 26-29°C), habiendo sometido a sus neones a un desgaste metabólico fatal por calor continuo.',
    outcomeType: 'learning_through_loss',
    story: `Compré veinte tetras neón (*Paracheirodon innesi*) para acompañar a mis jóvenes peces disco en un acuario de trescientos litros. El contraste estético prometía ser inigualable: la línea azul turquesa eléctrica y la media franja roja brillante de los diminutos carácidos surcando el agua bajo la majestuosidad de los cíclidos. Mantenía el agua a veintiocho grados y medio centígrados, la temperatura recomendada para que los discos lucieran su mejor apetito.

Sin embargo, a las pocas semanas de convivencia, los neones comenzaron a decaer de forma angustiosa. En lugar de formar un cardumen cohesionado y activo, los peces nadaban dispersos, boqueando con rapidez en la corriente superior del filtro. Con el paso de los días, la franja roja comenzó a palidecer hasta volverse de un rosa desvaído; los lomos perdieron grosor y, uno a uno, los ejemplares amanecían inertes entre la vegetación sin mostrar puntos blancos ni signos de agresión externa.

Llevé dos ejemplares a un veterinario de animales exóticos. Tras una necropsia meticulosa, el diagnóstico descartó la temida falsa enfermedad del neón (*Pleistophora*). La causa fue puramente térmica: «Daniel, has cocinado a tus neones a fuego lento. Los estás manteniendo a temperatura de cardenal».

Comprendí entonces un error taxonómico y biogeográfico universal en la acuariofilia. Aunque en el comercio suelen confundirse bajo el nombre genérico de "neones", *Paracheirodon innesi* (tetra neón) y *Paracheirodon axelrodi* (tetra cardenal) proceden de ecosistemas fluviales térmicamente opuestos. El tetra cardenal habita la cuenca del alto río Negro, donde las aguas negras someras alcanzan de forma constante entre veintiséis y treinta grados. En cambio, *Paracheirodon innesi* es originario de tributarios sombreados de aguas claras y de cabecera en la Amazonía occidental (Perú, Colombia y oeste de Brasil), donde la corriente y la densa cobertura selvática mantienen el agua fresca, entre veintiuno y veinticuatro grados centígrados.

A veintiocho grados y medio, el metabolismo basal del tetra neón se dispara de manera insostenible: quema sus reservas corporales más rápido de lo que puede alimentarse, la solubilidad del oxígeno desciende y su esperanza de vida —que en agua fresca alcanza los cuatro o cinco años— se reduce a unos pocos meses por agotamiento orgánico precoz.

Trasladé de inmediato a los diez neones supervivientes a un acuario específico de setenta litros sin calentador activo, donde el agua se estabilizó en veintidós grados con un pH de 6.5. La mejoría se hizo patente con rapidez: la respiración agitada cesó en veinticuatro horas, la franja roja recuperó su brillo carmín incandescente y el grupo volvió a nadar en un cardumen compacto y disciplinado. Daniel observó al cardumen recuperado con una certidumbre imborrable: dos peces con el mismo destello azul en el lomo pueden pertenecer a dos orillas térmicas completamente distintas del Amazonas.`,
    behindTheStory: {
      biologicalContext: 'Paracheirodon innesi es un pequeño carácido nativo de arroyos boscosos de corriente suave y aguas frescas (20°C a 24°C, máximo 25°C). A diferencia de Paracheirodon axelrodi (tetra cardenal), su línea ventral roja solo cubre la mitad posterior del cuerpo. Mantenerlo de forma continuada por encima de 26°C induce estrés térmico, taquipnea metabólica, inmunodeficiencia y muerte prematura.',
      observableSignals: [
        'Respiración opercular acelerada constante y permanencia en zonas de flujo de salida buscando oxígeno.',
        'Palidez progresiva de la franja roja ventral y desvanecimiento de la línea azul iridiscente.',
        'Pérdida rápida de masa muscular (aspecto huesudo o lomo afilado).',
        'Normalización instantánea de la natación y coloración al situar la temperatura entre 21°C y 23°C.'
      ],
      checklistFactors: [
        'Rango térmico estricto: 21°C a 24°C (no apto para convivir con peces disco o ramirezi a 28°C+).',
        'Cardumen mínimo obligatorio de 12 a 15 ejemplares para disipar el estrés de depredación.',
        'Agua blanda a moderadamente blanda (GH 2-8 dGH, pH 6.0-7.0).',
        'Iluminación tenue amortiguada por vegetación flotante o agua con taninos suaves.'
      ],
      reasonableActions: [
        'Mantener la temperatura del acuario en torno a 22-23°C para maximizar su longevidad.',
        'Elegir Paracheirodon axelrodi (cardenal) si el acuario requiere obligatoriamente temperaturas superiores a 26°C.',
        'Alimentar con microgránulos de alta digestibilidad ricos en lípidos saludables.'
      ],
      errorsToAvoid: [
        'Alojar tetras neón en acuarios de discos a 28-30°C creyendo que son la misma especie que el cardenal.',
        'Comprar grupos de solo 3 o 4 ejemplares: se dispersarán aterrorizados.',
        'Mantener en aguas duras y alcalinas (>12 dGH, pH >7.5).'
      ],
      veterinaryNote: 'Diferenciar el estrés térmico de la verdadera "enfermedad del neón" (producida por el microsporidio Pleistophora hyphessobryconis), que causa una mancha blanquecina opaca en la musculatura interna bajo la línea luminosa y es incurable, exigiendo aislamiento inmediato de los ejemplares afectados.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Paracheirodon innesi', url: 'https://www.seriouslyfish.com/species/paracheirodon-innesi/', scope: 'Límites térmicos bajos, ecología de arroyos sombreados y diferenciación con P. axelrodi' },
      { name: 'FishBase - Paracheirodon innesi', url: 'https://www.fishbase.se/summary/Paracheirodon-innesi.html', scope: 'Distribución geográfica en la cuenca del alto Amazonas en Perú y Brasil' }
    ]
  },
  {
    id: 'tetra-neon-diamante',
    fishTitle: 'Tetra Neón Diamante',
    scientificName: 'Paracheirodon innesi var. Diamond',
    category: 'Tetras',
    title: 'El diamante en el cardumen',
    character: 'Clara, joyera y paisajista acuática en Madrid',
    perspective: 'third_person',
    narrativeTone: 'Detallista, luminoso y estético',
    centralConflict: 'Estrés y dispersión gregaria en un grupo reducido de tetras neón diamante en un acuario con fondo reflectante y corriente desmedida.',
    twistOrDiscovery: 'Descubre que la mancha plateada en la corona cefálica es una concentración densa de iridóforos con guanina pura (el "diamante"), y que los peces requieren un cardumen amplio (15+) y un entorno oscuro para coordinar sus destellos gregarios sin agotarse.',
    outcomeType: 'success',
    story: `Clara miraba el dorso de sus tetras neón diamante con la lupa de precisión con la que examinaba las gemas en su taller. La variedad *Diamond* de *Paracheirodon innesi* es una de las mutaciones más elegantes fijadas en la especie: justo sobre la frente y la parte superior de los ojos, entre la cabeza y el inicio de la clásica línea azul neón, resalta una placa triangular de escamas de un blanco plateado metálico que reluce bajo la luz con el fuego puro de un brillante tallado.

Mantenía un grupo de seis ejemplares en un acuario de sesenta litros. A pesar de la belleza de los peces, Clara notaba una constante inquietud: los seis neones diamante no nadaban juntos; permanecían asustadizos, cada uno oculto detrás de una hoja distinta, huyendo cada vez que alguien entraba en la habitación. Además, la potente corriente generada por el filtro de mochila los obligaba a luchar de forma continua para no ser arrastrados.

Clara consultó estudios sobre la mecánica óptica de los cardúmenes de carácidos en la penumbra selvática. En la naturaleza, los tetras no nadan en grupos por simple compañía: el destello metálico de sus escamas actúa como un sistema de señalización luminosa colectiva. Cuando quince o veinte peces nadan sincronizados, los destellos coordinados de las cabezas y las líneas laterales confunden a los depredadores —como escalares o peces gato—, haciendo que el cardumen parezca un único organismo gigante e impredecible.

Con solo seis ejemplares en una urna diáfana, el escudo visual no funcionaba. Cada pez se sentía aislado y expuesto como un faro solitario ante posibles depredadores. Para colmo, la corriente excesiva agotaba sus delgados músculos ahusados.

Clara aplicó su visión armoniosa. Redujo el flujo del filtro mediante una flauta dirigida al cristal y agregó hojas secas de catappa en el fondo, oscureciendo el agua con un tinte dorado suave. A continuación, regresó a la tienda y adquirió doce ejemplares más de la misma variedad, elevando el cardumen a dieciocho.

La metamorfosis del tanque fue instantánea. Con dieciocho individuos, el miedo se disolvió como la niebla. Los tetras neón diamante se unieron en un bloque compacto y perfecto en la franja media del agua. Cada vez que el cardumen giraba al unísono, las dieciocho coronas plateadas destellaban simultáneamente como una constelación de diamantes en movimiento sobre la penumbra ambarina del agua. Clara comprendió que en el mundo de los tetras una gema solitaria es solo una presa; pero dieciocho diamantes juntos son una fortaleza invencible.`,
    behindTheStory: {
      biologicalContext: 'Paracheirodon innesi var. Diamond es una variedad seleccionada caracterizada por una densa aglomeración de iridóforos en la región parietal y frontal del cráneo. Esta mancha reflectante funciona en la naturaleza como señal luminosa de cohesión del cardumen en aguas sombrías teñidas de taninos, requiriendo grupos numerosos para reducir la ansiedad antipredatoria.',
      observableSignals: [
        'Destello blanco plateado intenso y continuo sobre la bóveda craneal.',
        'Aislamiento de ejemplares y permanencia estática tras plantas en grupos menores a 8-10 individuos.',
        'Natación en cardumen perfectamente sincronizado y fluido al superar los 15 ejemplares.',
        'Recuperación de la línea azul y roja tras reducir la corriente del filtro.'
      ],
      checklistFactors: [
        'Cardumen mínimo recomendado de 15 a 20 ejemplares para un comportamiento desinhibido.',
        'Corriente de agua moderada a suave (evitar turbulencias que obliguen al pez a luchar).',
        'Temperatura fresca controlada entre 21°C y 24°C.',
        'Sustrato oscuro y agua con taninos ligeros para realzar el brillo del parche diamante.'
      ],
      reasonableActions: [
        'Completar el cardumen para alcanzar el número crítico de cohesión social.',
        'Atenuar el flujo del filtro utilizando deflectores o flautas de salida anchas.',
        'Introducir plantas flotantes que creen zonas de luz y sombra dinámicas.'
      ],
      errorsToAvoid: [
        'Mantener grupos diminutos (4-6 ejemplares) en acuarios grandes.',
        'Exponer a los peces a corrientes violentas de bombas de recirculación no adaptadas.',
        'Utilizar fondos reflectantes blancos que deslumbren su sistema de orientación visual.'
      ],
      veterinaryNote: 'Los carácidos pequeños sometidos a fatiga natatoria crónica por corriente excesiva sufren acidosis metabólica y desgarros en los radios de la aleta caudal. Reducir la corriente y mejorar la calidad del agua revierte la astenia rápidamente.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Paracheirodon innesi', url: 'https://www.seriouslyfish.com/species/paracheirodon-innesi/', scope: 'Variedades de selección morfológica y dinámica de cardumen' },
      { name: 'Behavioral Ecology - Visual signals and antipredator schooling in tetras', url: 'https://academic.oup.com/beheco', scope: 'Función de los iridóforos cefálicos en la sincronización del cardumen' }
    ]
  },
  {
    id: 'neon-verde',
    fishTitle: 'Tetra Neón Verde',
    scientificName: 'Paracheirodon simulans',
    category: 'Tetras',
    title: 'El destello del río Negro',
    character: 'Mateo, botánico y especialista en aguas negras en Bilbao',
    perspective: 'first_person',
    narrativeTone: 'Científico, naturalista y riguroso',
    centralConflict: 'Dificultad de aclimatación de un cardumen salvaje de Paracheirodon simulans en agua de grifo convencional tratada.',
    twistOrDiscovery: 'Descubre que Paracheirodon simulans habita las aguas negras extremas del alto río Negro y Orinoco (pH 4.0-5.5, dureza cero), donde la concentración bacteriana es casi nula, careciendo de defensas inmunitarias contra la carga bacteriana de aguas neutras o duras.',
    outcomeType: 'success',
    story: `Para un purista de los biotopos de aguas negras, el tetra neón verde (*Paracheirodon simulans*) es la joya suprema. A diferencia del neón común y del cardenal, el simulans es más menudo —rara vez supera los dos centímetros y medio— y su franja azul verdosa iridiscente recorre la totalidad del cuerpo de forma continua, penetrando profundamente en la base de la aleta caudal, mientras el rojo ventral se reduce a un tenue rubor discreto.

Adquirí un cardumen salvaje de veinticinco ejemplares capturados en el río Negro. Cometí el error de alojarlos en mi acuario de pruebas con agua de grifo declorada: pH 7.2, dureza de seis grados y filtración biológica estándar. En teoría, era un agua "buena". En la práctica, fue una condena.

A las setenta y dos horas, los peces comenzaron a perder la intensidad verde de su línea lateral. En la piel y en las aletas de varios ejemplares brotaron velos bacterianos microscópicos y cuatro de ellos murieron de forma repentina sin causa mecánica.

Analicé la limnología del hábitat de donde procedían. El alto río Negro es uno de los entornos acuáticos más extremos del planeta: sus aguas, de un color caoba oscuro como el café debido a la lixiviación masiva de taninos y ácidos fúlvicos de la selva inundada, tienen un pH que oscila entre 4.0 y 5.0, con una conductividad mineral casi indetectable, inferior a quince microsiemens. En esas condiciones hiperácidas, la carga bacteriana y fúngica del agua es prácticamente cero; el río es un medio casi estéril.

Como consecuencia evolutiva, *Paracheirodon simulans* posee un sistema inmunitario extraordinariamente especializado pero indefenso ante los millones de bacterias oportunistas que proliferan en aguas neutras o duras convencionales. Mantenerlos a pH 7.2 con carga bacteriana normal era exponerlos a un bombardeo patógeno para el que no tenían anticuerpos naturales.

Actué con determinación. Preparé un acuario dedicado con agua pura de ósmosis inversa al cien por cien. Añadí extracto concentrado de turba, piñas de aliso y una gruesa cama de hojas de roble y catappa hasta teñir el agua de un color té profundo y descender el pH a 5.0 estable, con conductividad de treinta microsiemens y temperatura a veintisiete grados.

El rescate del cardumen fue inmediato. En el agua ácida y rica en taninos antibacterianos, las infecciones remitieron sin necesidad de verter una sola gota de fármacos comerciales. Los pequeños neones verdes encendieron su línea esmeralda con una potencia lumínica electrizante, nadando en una formación cerrada y veloz entre las ramas sumergidas. Mateo comprendió que para algunas especies del planeta, la acidez extrema no es una dificultad, sino el escudo biológico que protege su existencia.`,
    behindTheStory: {
      biologicalContext: 'Paracheirodon simulans habita las cuencas de aguas negras extremas del río Negro y el Orinoco. Está biológicamente adaptado a condiciones hiperácidas (pH 4.0-5.5) y ultra-blandas (GH 0-2, conductividad <30 µS/cm) con alta concentración de compuestos fenólicos y taninos. Su sistema inmunitario carece de tolerancia a las cargas bacterianas presentes en aguas neutras o alcalinas.',
      observableSignals: [
        'Línea verde-azul brillante ininterrumpida que llega hasta el margen de la aleta caudal.',
        'Pérdida rápida del brillo luminoso y opacidad cutánea en aguas duras o con pH >7.0.',
        'Aparición de infecciones bacterianas dérmicas secundarias por falta de acidez protectora.',
        'Recuperación inmediata de la salud y el comportamiento gregario en aguas negras teñidas con taninos.'
      ],
      checklistFactors: [
        'Agua ácida y desmineralizada (pH 4.5 a 6.0, GH < 3 dGH, conductividad muy baja).',
        'Uso generoso de botánicos (hojas secas de catappa, turba, piñas de aliso) para saturar el agua de taninos.',
        'Cardumen mínimo de 15 a 20 ejemplares para favorecer su comportamiento gregario.',
        'Temperatura cálida entre 24°C y 28°C.'
      ],
      reasonableActions: [
        'Utilizar agua de ósmosis pura acondicionada con extractos húmicos naturales.',
        'Monitorear el pH con sonda digital calibrada para mantener la estabilidad ácida.',
        'Aclimatar por goteo ultrasuave durante al menos 2 horas a ejemplares salvajes recién llegados.'
      ],
      errorsToAvoid: [
        'Mantener Paracheirodon simulans en agua de grifo alcalina o calcárea.',
        'Usar carbón activado que retire los ácidos húmicos y taninos del agua.',
        'Tratar con medicamentos comerciales agresivos sin antes acidificar el medio.'
      ],
      veterinaryNote: 'En aguas con pH inferior a 5.5, la gran mayoría de bacterias patógenas de agua dulce no pueden reproducirse eficientemente. El propio medio ácido actúa como desinfectante fisiológico natural para esta especie.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Paracheirodon simulans', url: 'https://www.seriouslyfish.com/species/paracheirodon-simulans/', scope: 'Ecología de aguas negras del río Negro, límites de pH y taxonomía' },
      { name: 'FishBase - Paracheirodon simulans', url: 'https://www.fishbase.se/summary/Paracheirodon-simulans.html', scope: 'Distribución en Brasil, Colombia y Venezuela y diagnóstico' }
    ]
  },
  {
    id: 'borrachito',
    fishTitle: 'Tetra Borrachito',
    scientificName: 'Hemigrammus rhodostomus',
    category: 'Tetras',
    title: 'El barómetro de la nariz roja',
    character: 'Lucía, ingeniera química y acuarista en Santander',
    perspective: 'first_person',
    narrativeTone: 'Científico, analítico y preventivo',
    centralConflict: 'Pérdida súbita del color rojo carmín en la cabeza de un cardumen de tetras borrachito tras una avería silenciosa en la filtración biológica.',
    twistOrDiscovery: 'Descubre que la coloración roja intensa de la región cefálica en Hemigrammus rhodostomus actúa como un biosensor ultrapreciso de calidad del agua: palidece instantáneamente ante la presencia de amoníaco, nitritos o caída brusca de oxígeno, sirviendo como alarma biológica viva antes de que ocurra una mortandad.',
    outcomeType: 'success',
    story: `En mi laboratorio de análisis químico trabajo con sensores digitales de última generación, pero en mi acuario de doscientos litros confío ciegamente en un biosensor vivo insuperable: mi cardumen de veinte tetras borrachito (*Hemigrammus rhodostomus*). Con su cuerpo plateado translúcido, su aleta caudal rayada en blanco y negro como un tablero de ajedrez y ese espectacular rubor rojo carmín que cubre la cabeza y el morro como si hubieran sumergido la nariz en vino tinto, son los reyes indiscutibles de la natación coordinada.

Una tarde de martes regresé del trabajo y me detuve frente al cristal. Algo no cuadraba: la nariz de los veinte borrachitos estaba completamente blanca, de un tono gris pálido y mortecino, y el cardumen nadaba con un nerviosismo errático en la franja media, sin su disciplina habitual. Los demás peces del tanque —un grupo de coridoras y un par de escalares— parecían actuar con relativa normalidad.

Cualquier aficionado inexperto habría pensado que los peces estaban descoloridos por haber estado a oscuras o por una simple timidez pasajera. Como química, sabía que el color cefálico de los borrachitos no es un capricho estético: está regulado por una densa red de capilares dérmicos y cromatóforos hipersensibles a la presencia de tóxicos en sangre y a la saturación de oxígeno disuelto. La palidez súbita de la nariz es el grito de alarma más fiable de la naturaleza acuática.

Tomé las probetas y medí los parámetros de inmediato. El reactivo de nitritos marcó un valor peligroso: 0.3 miligramos por litro. Revisé el filtro canister exterior y descubrí la causa oculta: la turbina del rotor se había atascado silenciosamente con una hebra vegetal suelta, deteniendo la circulación biológica horas atrás y provocando un pico incipiente de compuestos nitrogenados.

Actué de urgencia: limpié el rotor, restablecí el flujo, dosifiqué un acondicionador neutralizador de nitritos y realicé un cambio parcial del treinta por ciento con agua declorada atemperada y bien aireada.

La respuesta de los peces fue el espectáculo más gratificante de mi vida acuariófila. Apenas el agua limpia comenzó a circular y los nitritos cayeron a cero, el carmín encendido volvió a fluir por las cabezas de los borrachitos como tinta fresca sobre papel secante. En menos de cuarenta minutos, las veinte narices ardían de nuevo con su rojo incandescente, y el cardumen retomó su sincronía militar por el frente del tanque. Los demás peces se salvaron gracias a que los borrachitos dieron la voz de alarma horas antes de que la intoxicación fuera mortal. Lucía comprendió que ningún aparato electrónico supera la sabiduría biológica de quien ha evolucionado para sentir el agua en su propia piel.`,
    behindTheStory: {
      biologicalContext: 'Hemigrammus rhodostomus (tetra borrachito) es un carácido sumamente gregario que presenta una vascularización cefálica superficial con eritróforos de respuesta refleja rápida. La intensidad del rojo en la cabeza actúa como un bioindicador ultrasensible de estrés ambiental: palidece casi de inmediato ante trazas de amoníaco, nitritos, descensos de pH bruscos o hipoxia.',
      observableSignals: [
        'Palidez total o parcial del color rojo cefálico (indicador de deterioro químico o estrés).',
        'Pérdida de la cohesión del cardumen y nado desorganizado.',
        'Recuperación del rojo carmín intenso en minutos tras corregir los parámetros del agua.',
        'Patrón de 5 rayas negras y blancas alternadas en la aleta caudal siempre nítido en peces sanos.'
      ],
      checklistFactors: [
        'Presencia estricta de nitritos y amonio en 0 mg/L; nitratos por debajo de 15 mg/L.',
        'Acuarios con longitud mínima de 100 cm para permitir sus veloces carreras sincronizadas.',
        'Cardumen mínimo obligatorio de 12 a 15 ejemplares (en grupos pequeños sufren estrés crónico).',
        'Agua blanda a moderadamente blanda (GH 2-8 dGH, pH 6.0-7.0).'
      ],
      reasonableActions: [
        'Medir parámetros químicos inmediatamente si se observa que la cabeza de los borrachitos palidece.',
        'Realizar cambios de agua de emergencia si los nitritos superan 0.1 mg/L.',
        'Asegurar una corriente lineal moderada generada por la flauta del filtro para ejercitar su nado en grupo.'
      ],
      errorsToAvoid: [
        'Ignorar la palidez de la nariz creyendo que "ya recuperarán el color".',
        'Mantener menos de 8-10 ejemplares: el cardumen se disolverá y los peces se volverán tímidos.',
        'Alojar en acuarios cortos (<80 cm) donde no puedan desplegar su velocidad natural.'
      ],
      veterinaryNote: 'La palidez crónica permanente en borrachitos a pesar de tener parámetros de agua perfectos suele indicar infestación branquial por monogeneos (Dactylogyrus) o acidosis metabólica crónica. Realizar frotis branquial si la taquipnea persiste.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Hemigrammus rhodostomus', url: 'https://www.seriouslyfish.com/species/hemigrammus-rhodostomus/', scope: 'Bioindicador de calidad del agua, cardumen y parámetros' },
      { name: 'FishBase - Hemigrammus rhodostomus', url: 'https://www.fishbase.se/summary/Hemigrammus-rhodostomus.html', scope: 'Distribución en el bajo Amazonas y morfología caudal' }
    ]
  },
  {
    id: 'borrachito-verdadero',
    fishTitle: 'Tetra Borrachito Verdadero',
    scientificName: 'Hemigrammus bleheri',
    category: 'Tetras',
    title: 'El rojo que cruza las branquias',
    character: 'Jorge, fotógrafo de naturaleza y taxónomo aficionado en Valencia',
    perspective: 'third_person',
    narrativeTone: 'Minucioso, taxonómico y apasionado',
    centralConflict: 'Confusión morfológica entre las tres especies conocidas como "borrachitos" en el comercio y optimización del cardumen en un acuario de un metro y veinte.',
    twistOrDiscovery: 'Identifica la clave diagnóstica que separa al auténtico borrachito (*Hemigrammus bleheri*) de sus congéneres: el color rojo carmín intenso no se detiene en la cabeza, sino que se extiende hacia atrás cruzando los opérculos branquiales hasta alcanzar el inicio del cuerpo.',
    outcomeType: 'success',
    story: `Jorge observaba el acuario de exposición con la lupa de aumento en una mano y la libreta de campo en la otra. En el cartel de la tienda se leía simplemente: «Tetra Borrachito - 2,50 €». Para el cliente común, todos los peces de nariz roja son idénticos; pero para Jorge, aficionado a la taxonomía ictiológica, el reto consistía en descifrar cuál de las tres especies crípticas que conviven en el comercio mundial nadaba en aquella batería: *Hemigrammus rhodostomus*, *Petitella georgiae* o el codiciado borrachito verdadero, *Hemigrammus bleheri*.

Se agachó a ras de cristal y esperó a que el grupo se estabilizara. Descartó rápidamente a *Petitella georgiae*: esta especie presenta una franja negra muy marcada que se prolonga desde el pedúnculo caudal hacia adelante por el cuerpo, y su cabeza luce un rojo anaranjado discreto que apenas roza el hocico.

La clave decisiva residía en la frontera branquial. En *Hemigrammus rhodostomus*, la coloración roja carmín es brillante, pero queda estrictamente confinada al rostro y se detiene en seco antes de alcanzar el margen posterior del opérculo óseo que protege las branquias.

Entonces fijó la mirada en los ejemplares del fondo y una sonrisa cómplice iluminó su rostro: en aquellos peces, el rojo bermellón incandescente no solo cubría el hocico y la frente, sino que desbordaba el opérculo branquial, extendiéndose hacia atrás en una llamarada viva que teñía el primer tercio del lomo, acompañada por un pedúnculo caudal con cinco bandas negras y blancas de diseño inmaculado y ausencia de línea negra horizontal extendida hacia el vientre. Eran auténticos *Hemigrammus bleheri*, descritos formalmente por el ictiólogo Jacques Géry en honor al legendario explorador Heiko Bleher.

Jorge adquirió el lote completo de veinticuatro ejemplares para su nuevo tanque panorámico de doscientos cincuenta litros y ciento veinte centímetros de frontal.

Al soltarlos en el agua madura y blanda, con sustrato oscuro y una corriente constante impulsada por la flauta del filtro, los *Hemigrammus bleheri* demostraron por qué son considerados el cardumen más cohesionado del planeta dulceacuícola. A diferencia de otros tetras que se dispersan en cuanto se acostumbran al acuario, los veinticuatro borrachitos verdaderos mantuvieron una formación milimétricamente cerrada: nadaban al unísono, viraban en ángulos de noventa grados como si respondieran a una sola mente colectiva y sus cabezas carmesíes resplandecían cruzando las branquias como brasas vivas bajo la corriente. Jorge comprendió que la precisión científica no es un capricho de laboratorio: es la llave que abre el disfrute más hondo de la naturaleza.`,
    behindTheStory: {
      biologicalContext: 'Hemigrammus bleheri (el borrachito verdadero) es nativo de la cuenca media y alta del río Negro y el río Meta. Se diferencia taxonómicamente de Hemigrammus rhodostomus y Petitella georgiae porque su pigmentación roja carmín se extiende caudalmente más allá del opérculo branquial, invadiendo el inicio del torso, y por su patrón caudal de barras negras y blancas muy contrastado.',
      observableSignals: [
        'Rojo intenso que sobrepasa el opérculo branquial alcanzando la parte anterior del cuerpo.',
        'Ausencia de banda negra ancha que recorra el cuerpo desde la cola hacia adelante (propia de Petitella).',
        'Cohesión de cardumen extraordinariamente alta: nadan en masa compacta incluso sin amenazas presentes.',
        'Sensibilidad extrema a parámetros: la palidez del rojo avisa de descuidos en la filtración.'
      ],
      checklistFactors: [
        'Acuarios alargados (mínimo 100-120 cm de frontal) para permitir su natación rápida en grupo.',
        'Cardumen amplio: mínimo 15 a 25 individuos para desplegar su patrón sincronizado.',
        'Agua blanda y ácida (pH 5.5-6.8, GH 1-6 dGH) para preservar la vitalidad del rojo branquial.',
        'Sustrato oscuro y plantas perimetrales que dejen el centro de nado despejado.'
      ],
      reasonableActions: [
        'Verificar la extensión del color rojo sobre el opérculo para confirmar la especie auténtica.',
        'Favorecer corrientes de agua lineales moderadas para estimular la natación colectiva.',
        'Aclimatar muy lentamente por goteo: son muy sensibles al choque osmótico durante el transporte.'
      ],
      errorsToAvoid: [
        'Alojar en urnas cortas o cúbicas: no pueden desarrollar sus carreras de cardumen.',
        'Comprar grupos reducidos de 4 o 5 ejemplares.',
        'Mantener en aguas muy duras y alcalinas donde pierden el color y enferman con facilidad.'
      ],
      veterinaryNote: 'Los ejemplares salvajes de Hemigrammus bleheri recién importados suelen llegar deshidratados osmóticamente y con bajas reservas energéticas. Mantener en cuarentena estricta con adición de sales suaves y alimento vivo hidratado antes de incorporarlos al acuario principal.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Hemigrammus bleheri', url: 'https://www.seriouslyfish.com/species/hemigrammus-bleheri/', scope: 'Claves diagnósticas frente a H. rhodostomus y P. georgiae' },
      { name: 'FishBase - Hemigrammus bleheri', url: 'https://www.fishbase.se/summary/Hemigrammus-bleheri.html', scope: 'Descripción taxonómica original de Jacques Géry (1986)' }
    ]
  },
  {
    id: 'pez-hacha',
    fishTitle: 'Pez Hacha Mármol',
    scientificName: 'Carnegiella strigata',
    category: 'Carácidos',
    title: 'El vuelo truncado en la noche',
    character: 'Raúl, biólogo y aficionado al biotopo amazónico en Madrid',
    perspective: 'third_person',
    narrativeTone: 'Dramático, anatómico y aleccionador',
    centralConflict: 'Fuga accidental por salto de ejemplares de pez hacha a través de una pequeña abertura en la tapa del acuario debido a su capacidad de vuelo balístico.',
    twistOrDiscovery: 'Descubre la asombrosa anatomía biomecánica de la familia Gasteropelecidae: poseen una cintura escapular hipertrofiada con músculos pectorales que constituyen hasta una cuarta parte de su peso corporal, permitiéndoles batir las aletas como alas para planear fuera del agua persiguiendo insectos o huyendo de depredadores.',
    outcomeType: 'learning_through_loss',
    story: `Raúl contemplaba con orgullo su biotopo del río Negro de ciento cincuenta litros. La joya de la superficie era un grupo de diez ejemplares de pez hacha mármol (*Carnegiella strigata*). Su silueta es una de las mayores proezas de la evolución: un cuerpo con forma de hacha de carnicero, con un pecho quillado descomunal y translúcido recorrido por un laberinto de líneas marmóreas marrones y doradas, ojos saltones orientados hacia arriba y dos aletas pectorales enormes, colocadas en lo alto del lomo, que parecían alas de golondrina plegadas en reposo.

Los peces pasaban el día patrullando los primeros dos milímetros de agua, justo bajo la lámina superficial, atrapando con su boca orientada hacia el cielo cualquier mota o colémbolo que cayera al agua.

La tragedia ocurrió tras instalar un nuevo alimentador automático. Para encajar el soporte, Raúl había retirado una pequeña esquina de plástico de la tapa del acuario, dejando una rendija abierta de apenas dos centímetros de ancho por cinco de largo. «Es imposible que un pez de tres centímetros atine a salir por un hueco tan minúsculo en una urna de un metro de largo», se dijo a sí mismo.

A la mañana siguiente, el suelo de madera junto al acuario guardaba una estampa desgarradora: tres peces hacha yacían secos e inertes sobre el parqué, a más de un metro y medio de distancia del acuario.

Raúl cogió uno de los cadáveres con las pinzas y lo examinó bajo la lupa con un nudo en la garganta. La anatomía de *Carnegiella strigata* no es la de un saltador torpe: es la de un pez volador en miniatura. La quilla pectoral alberga una cintura escapular ósea hiperdesarrollada y una masa de músculos pectorales que representa hasta el veinticinco por ciento del peso total del animal. Cuando el pez se asusta o detecta un insecto volador en la superficie, contrae esa masa muscular a una frecuencia de decenas de batidas por segundo: las aletas pectorales baten literalmente el agua como las alas de un colibrí, propulsando al pez fuera de la superficie en un vuelo balístico rasante que puede superar los dos metros de longitud en el aire.

En un arroyo amazónico, ese vuelo salva su vida frente al ataque submarino de una piraña o un pez gato. En un salón cerrado con una rendija abierta, ese mismo vuelo propulsa al pez directamente hacia la muerte por asfixia en el suelo.

Apenado por su negligencia, Raúl selló cada milímetro del acuario. Utilizó malla mosquitera de fibra de vidrio para cubrir las salidas de tubos y cables, asegurándose de que no quedara un solo orificio desprotegido. Bajó tres centímetros el nivel del agua para amortiguar cualquier salto asustadizo y colocó plantas flotantes de raíces densas (*Limnobium*) que acolcharon la superficie. Los siete peces hacha supervivientes continuaron patrullando la frontera entre el agua y el aire en total seguridad. Raúl aprendió que cuando la naturaleza otorga alas a un pez, el cuidador debe construir un cielo que no tenga grietas.`,
    behindTheStory: {
      biologicalContext: 'Carnegiella strigata pertenece a la familia Gasteropelecidae (peces hacha verdaderos), únicos peces teleósteos que practican un vuelo activo batiendo las aletas pectorales gracias a una cintura escapular osificada masiva. Su comportamiento de escape balístico les permite saltar fuera del agua varios metros de distancia, haciendo que cualquier acuario destapado o mal sellado sea una trampa mortal.',
      observableSignals: [
        'Permanencia estricta en el estrato superficial (los primeros 2-3 cm de agua).',
        'Alimentación exclusivamente en la película superficial (boca súpera que no busca en el fondo).',
        'Saltos explosivos hacia la tapa ante ruidos bruscos o al encender la luz repentinamente.',
        'Hallazgo de ejemplares secos en el suelo si existen orificios en la tapa.'
      ],
      checklistFactors: [
        'Tapa completamente hermética sin rendijas superiores mayores a 2-3 mm (cubrir huecos de cables con esponja o malla).',
        'Dejar al menos 3 a 5 cm de espacio aéreo entre la superficie del agua y la tapa para no golpear el cristal.',
        'Cobertura de plantas flotantes (Salvinia, Limnobium, Pistia) que amortigüen y calmen a los peces.',
        'Cardumen mínimo de 8 a 10 ejemplares para que se sientan seguros en superficie.'
      ],
      reasonableActions: [
        'Inspeccionar y sellar cualquier ranura por donde pasen cables de filtros o termostatos.',
        'Encender primero una luz ambiental suave en la sala antes de activar la luz del acuario para evitar sustos de pánico.',
        'Alimentar con presas flotantes vivas o copos secos que no se hundan de inmediato (moscas de la fruta Drosophila, colémbolos).'
      ],
      errorsToAvoid: [
        'Mantener peces hacha en acuarios abiertos o destapados ("rimless"): saltarán indefectiblemente.',
        'Alojar con peces agresivos de superficie o peces grandes que los persigan hacia arriba.',
        'Alimentar exclusivamente con comida pesada de fondo: no descenderán a comer y morirán de inanición.'
      ],
      veterinaryNote: 'Los traumatismos por impacto contra tapas de cristal pueden provocar fracturas de la quilla pectoral o hemorragias intracraneales. Reducir el nivel de agua y amortiguar con plantas flotantes previene lesiones craneales letales.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Carnegiella strigata', url: 'https://www.seriouslyfish.com/species/carnegiella-strigata/', scope: 'Biomecánica del salto pectoral, cobertura de acuario y etología' },
      { name: 'FishBase - Carnegiella strigata', url: 'https://www.fishbase.se/summary/Carnegiella-strigata.html', scope: 'Anatomía de la cintura escapular y distribución en Sudamérica' }
    ]
  },
  {
    id: 'killi-payaso',
    fishTitle: 'Killi Payaso',
    scientificName: 'Epiplatys annulatus',
    category: 'Killis',
    title: 'El payaso de las cuatro bandas',
    character: 'Silvia, botánica y aficionada a nano-acuarios en Gijón',
    perspective: 'first_person',
    narrativeTone: 'Delicado, entusiasta y de observación microscópica',
    centralConflict: 'Inanición y estrés en un grupo de diminutos killis payaso debido a la competencia por la comida con peces más grandes y corrientes superficiales excesivas.',
    twistOrDiscovery: 'Descubre que Epiplatys annulatus es un microdepredador de superficie no estacional originario de ciénagas selváticas de Guinea y Liberia, con una aleta caudal en forma de llama tricolor que exige aguas en calma total y alimento microscópico flotante para prosperar.',
    outcomeType: 'success',
    story: `Cuando vi por primera vez a los killis payaso (*Epiplatys annulatus*), me costó creer que fueran vertebrados adultos: apenas medían dos centímetros y medio, pero su diseño concentraba una belleza hipnótica. Sus cuerpos cilíndricos estaban envueltos en cuatro franjas verticales de un negro azabache que contrastaban con un fondo blanco crema, y los machos maduros lucían una aleta caudal en forma de lanza con los radios centrales prolongados como una llama tricolor de rayas azul cielo, amarillo limón y rojo fuego. En la oscuridad, la parte superior de sus ojos brillaba con un destello azul eléctrico fosforescente que parecía una joya bajo el cristal.

Al principio decidí introducirlos en mi acuario comunitario de cien litros junto a tetras y barbos. La catástrofe fue silenciosa: los pequeños killis payaso son estrictamente superficiales y de movimientos pausados; cuando caía la comida comercial, los tetras subían como saetas voraces, devorando todo en segundos. Los diminutos killis, asustados por las turbulencias y arrastrados por la flauta del filtro, se refugiaban temblorosos bajo las hojas flotantes, sin alcanzar a probar bocado.

Al cabo de diez días, dos hembras mostraban un vientre peligrosamente hundido y el macho dominante había plegado su cola de llama contra el cuerpo.

Detuve el experimento y dediqué una tarde entera a estudiar el hábitat de origen de la especie. *Epiplatys annulatus* no es un killi estacional que viva en charcas efímeras que se secan, sino un pez perenne de las ciénagas costeras, pantanos y arroyos de curso lentísimo de las selvas primarias de Guinea, Sierra Leona y Liberia. Viven en las aguas más calmas imaginables, al abrigo de espesas alfombras de vegetación flotante donde la corriente es nula y donde se alimentan exclusivamente de pequeños insectos que caen a la película de agua, larvas diminutas de mosquito y microcrustáceos.

Monté un nano-acuario específico de treinta litros para ellos. Instalé un filtro de esponja biológico con salida atenuada al mínimo absoluto, dejando la superficie del agua quieta como un cristal de espejo. Cubrí dos tercios de la superficie con una densa maraña de *Phyllanthus fluitans* y *Riccia fluitans*, cuyas raíces colgaban como finas cortinas sumergidas. Inicié un cultivo de colémbolos y nauplios de artemia vivos.

El cambio fue mágico. En la quietud de su nuevo hogar, los pequeños killis payaso se adueñaron de la lámina superficial. Nadaban con paradas y avances milimétricos, apuntando sus ojos brillantes hacia arriba. Cuando dejaba caer una nube de colémbolos sobre el agua, los killis acechaban con la precisión de pequeños tigres y se lanzaban en esprints de un centímetro para atraparlos con su mandíbula súpera. El macho encendió su cola de fuego tricolor con un fulgor electrizante, cortejando a las hembras entre las raíces flotantes donde pronto comenzaron a colgar diminutos huevos adhesivos. Silvia contempló la superficie floreciente con la certeza de que, para los habitantes diminutos del arroyo selvático, la verdadera salud reside en la ausencia de corrientes violentas y en el sosiego de un refugio vegetal.`,
    behindTheStory: {
      biologicalContext: 'Epiplatys annulatus (killi payaso) es un ciprinodontiforme no estacional de pequeño porte (2-3 cm) originario de ciénagas selváticas y arroyos someros de África occidental. Posee una anatomía de superficie estricta con dorso aplanado y boca dorsal orientada a capturar insectos flotantes. Es sumamente sensible a las corrientes turbulentas de agua y no puede competir con especies comerciales voraces.',
      observableSignals: [
        'Destello azul brillante en el iris superior visible bajo luz tenue.',
        'Aleta caudal en punta de lanza con bandas tricolores (azul, rojo, amarillo) en machos maduros.',
        'Permanencia obligatoria en los primeros 2 centímetros de la columna de agua entre raíces flotantes.',
        'Adelgazamiento extremo si cohabita con peces rápidos que le impiden comer en superficie.'
      ],
      checklistFactors: [
        'Acuarios específicos o nano-acuarios (20-40 litros) con corriente superficial prácticamente nula.',
        'Presencia obligatoria de plantas flotantes (Phyllanthus fluitans, Salvinia, musgos flotantes).',
        'Alimentación viva o liofilizada de superficie de pequeño calibre (colémbolos, nauplios de artemia, daphnia pequeña).',
        'Agua blanda y ácida (pH 5.5-6.8, GH 2-6 dGH) y temperatura templada entre 22°C y 25°C.'
      ],
      reasonableActions: [
        'Utilizar filtros de esponja accionados por aire a muy baja presión para evitar corrientes.',
        'Mantener en grupos de al menos 6 ejemplares (2 machos y 4 hembras) en tanques bien plantados.',
        'Tapar herméticamente el acuario: son excelentes saltadores ante sustos o persecuciones de cortejo.'
      ],
      errorsToAvoid: [
        'Introducir killis payaso en acuarios comunitarios generales con tetras rápidos o peces voraces.',
        'Instalar filtros con flautas potentes que muevan intensamente la superficie.',
        'Alimentar con escamas grandes o pastillas de fondo que se hundan inmediatamente.'
      ],
      veterinaryNote: 'Debido a su reducidísima masa corporal (pocos miligramos), los killis payaso entran en inanición irreversible en menos de 4-5 días si no consumen alimento flotante adecuado. Suministrar alimento vivo de inmediato si se observa adelgazamiento del pedúnculo caudal.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Epiplatys annulatus', url: 'https://www.seriouslyfish.com/species/epiplatys-annulatus/', scope: 'Ecología de ciénagas en África occidental, alimentación superficial y reproducción' },
      { name: 'FishBase - Epiplatys annulatus', url: 'https://www.fishbase.se/summary/Epiplatys-annulatus.html', scope: 'Distribución geográfica en Guinea, Liberia y Sierra Leona y morfología' }
    ]
  }
];

