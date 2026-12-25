import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const corydorasAndLoachesStories: BehindTheGlassStory[] = [
  {
    id: 'cory',
    fishTitle: 'Corydoras',
    scientificName: 'Corydoras (Paleatus, Panda)',
    category: 'Siluriformes',
    title: 'La arena bajo los bigotes',
    character: 'Marcos, aficionado al paisajismo y la fotografía macro en Madrid',
    perspective: 'first_person',
    narrativeTone: 'Autocrítico, reflexivo y meticuloso',
    centralConflict: 'Erosión y pérdida total de las barbillas sensoriales en un grupo de coridoras debido a un sustrato de grava volcánica de bordes afilados.',
    twistOrDiscovery: 'Descubre que las barbillas de las coridoras no son destruidas por una bacteria misteriosa del agua, sino por el desgaste mecánico abrasivo contra granos de aristas cortantes combinado con detritos atrapados en los huecos del sustrato grueso.',
    outcomeType: 'learning_through_loss',
    story: `Elegí la grava volcánica roja porque el contraste con las plantas verdes era espectacular. El vendedor de la tienda me aseguró que era un material inerte de primera calidad para las raíces, y en ningún momento imaginé que aquel lecho de aristas rugosas se convertiría en una pesadilla para mis seis coridoras.

Eran peces alegres e incansables que recorrían el fondo como una patrulla en miniatura, husmeando entre las piedras en busca de restos de comida. Sin embargo, a los dos meses de convivencia, advertí algo alarmante con mi objetivo macro: los cuatro delicados bigotes sensoriales —las barbillas peribucales que usan para localizar alimento enterrado— habían desaparecido. En su lugar solo quedaban unos muñones rojizos e inflamados, y los peces nadaban con torpeza, desorientados, chocando con las piedras e ignorando las pastillas de fondo porque habían perdido su principal órgano gustativo y táctil.

Mi primer impulso fue culpar a una infección bacteriana. Compré medicamentos antibacterianos y los dosifiqué en el agua, pero los muñones no cicatrizaban. Desesperado, publiqué una ampliación de la boca de una de mis coridoras en un foro especializado de siluriformes. La respuesta de un ictiólogo veterano fue tan demoledora como evidente: «Marcos, coge un puñado de esa grava volcánica y frótala con fuerza entre las palmas de tus manos durante diez segundos. Lo que sientas en tu piel es lo que sienten tus peces cada segundo del día al hurgar con el hocico».

Hice la prueba. Las aristas volcánicas me arañaron las palmas al instante. Las coridoras no tenían una peste bacteriana primaria: el sustrato afilado actuaba como papel de lija, cortando mecánicamente los filamentos dérmicos cada vez que intentaban alimentarse, y la porquería atrapada en los huecos de la grava gruesa colonizaba las heridas abiertas.

Desmonté el acuario ese mismo fin de semana. Retiré cada grano de roca volcánica y cubrí el fondo con cinco centímetros de arena de sílice fina y redondeada de río.

El cambio fue conmovedor. Apenas las devolví al tanque, las coridoras hundieron sus hocicos en la arena blanca hasta los ojos, filtrando los granos suaves a través de sus hendiduras branquiales y expulsando la arena limpia por los lados en un espectáculo fascinante de forrajeo natural. Con agua impecable y arena suave, las barbillas comenzaron a regenerarse, brotando como pequeños brotes nuevos hasta recuperar su longitud original. Aprendí que la belleza de un acuario empieza por el suelo que pisan los que no pueden calzarse.`,
    behindTheStory: {
      biologicalContext: 'Las especies del género Corydoras poseen barbillas sensoriales maxilares densamente inervadas y cubiertas de quimiorreceptores y mecanorreceptores indispensables para detectar alimento bajo el sedimento. Los sustratos gruesos, cortantes o volcánicos provocan abrasión mecánica traumática, abriendo la puerta a necrosis bacteriana secundaria.',
      observableSignals: [
        'Acortamiento progresivo, engrosamiento o desaparición completa de las barbillas sensoriales.',
        'Enrojecimiento, inflamación o muñones hemorrágicos en la zona peribucal.',
        'Incapacidad para detectar alimento enterrado y pérdida de masa corporal.',
        'Hocicado frustrado y doloroso contra piedras duras.'
      ],
      checklistFactors: [
        'Uso obligatorio de arena fina redondeada (sílice inerte de 0.5-1.5 mm de granulometría).',
        'Prohibición total de sustratos volcánicos rugosos, manado sin pulir o gravas de bordes vivos.',
        'Sifonado superficial regular para evitar acumulación de detritos anaeróbicos en la capa bentónica.',
        'Mantenimiento en grupos gregarios de al menos 6 ejemplares de la misma especie.'
      ],
      reasonableActions: [
        'Sustituir de inmediato el sustrato abrasivo por arena fina de río o sílice suave.',
        'Mantener el agua con nitratos muy bajos (<10 mg/L) y añadir taninos para acelerar la cicatrización.',
        'Alimentar temporalmente con pastillas blandas de hundimiento rápido para facilitar la ingesta.'
      ],
      errorsToAvoid: [
        'Tratar con sulfato de cobre o medicamentos fuertes a siluriformes sin escamas verdaderas.',
        'Creer que las coridoras son "limpiadoras que comen excrementos de otros peces".',
        'Mantener ejemplares solitarios o parejas dispersas sin cohesión de cardumen.'
      ],
      veterinaryNote: 'Si la necrosis de barbillas alcanza la mandíbula con osteólisis visible o infección algodonosa, el pez requiere aislamiento en tanque enfermería de fondo desnudo con baños suaves de antiséptico y control bacteriano estricto.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Corydoras paleatus', url: 'https://www.seriouslyfish.com/species/corydoras-paleatus/', scope: 'Requerimientos de sustrato de arena fina y anatomía de barbillas' },
      { name: 'FishBase - Corydoras', url: 'https://www.fishbase.se/summary/Corydoras-paleatus.html', scope: 'Distribución bentónica y morfología de placas óseas dérmicas' }
    ]
  },
  {
    id: 'corydoras-panda',
    fishTitle: 'Corydoras Panda',
    scientificName: 'Corydoras panda',
    category: 'Siluriformes',
    title: 'El antifaz de las aguas frescas',
    character: 'Silvia, estudiante de farmacia y acuarista en Granada',
    perspective: 'third_person',
    narrativeTone: 'Cálido, analítico e instructivo',
    centralConflict: 'Deterioro físico acelerado y boqueo en un grupo de Corydoras panda mantenidas a temperatura constante de veintiocho grados junto a cíclicos amazónicos.',
    twistOrDiscovery: 'Descubre que Corydoras panda es nativa de los afluentes altos del río Ucayali en Perú, alimentados por el deshielo andino, requiriendo aguas frescas y altamente oxigenadas (20-25°C), sufriendo hipoxia metabólica a temperaturas de disco.',
    outcomeType: 'success',
    story: `Silvia consideraba que las *Corydoras panda* eran las criaturas más simpáticas del acuario. Su cuerpo beige coronado por tres manchas negras azabache —una que atravesaba el ojo como el antifaz de un oso panda, otra sobre la aleta dorsal y una tercera en el pedúnculo caudal— les otorgaba un aire inocente e irresistible. Siguiendo el consejo de un dependiente que consideraba que «todos los peces amazónicos son iguales», las incorporó a su tanque principal de doscientos litros, acondicionado para cíclidos ramirezi a veintiocho grados centígrados constantes.

Durante las dos primeras semanas, las ocho pequeñas pandas nadaron con aparente vivacidad. Pero pronto, Silvia empezó a notar detalles anómalos: los peces apenas permanecían en reposo sobre la arena; subían constantemente en carreras verticales frenéticas hasta la superficie para tragar aire con la boca y bajaban de golpe, respirando con una frecuencia opercular desbocada. Con el paso de los días, el antifaz negro perdió nitidez, adquiriendo un tono gris sucio, y dos ejemplares amanecieron flotando entre las hojas sin causa aparente.

Silvia tomó sus libros de ictiología y rastreó el origen geográfico exacto de la especie. El descubrimiento la dejó helada: a diferencia de los peces de la cuenca baja amazónica, *Corydoras panda* habita los afluentes tributarios de cabecera del río Pachitea y el Ucayali, en las estribaciones andinas peruanas. Son aguas que bajan directamente de zonas montañosas: cristalinas, de corriente viva, fuertemente oxigenadas y, sobre todo, frescas, con temperaturas que oscilan habitualmente entre los veinte y los veintidós grados, rara vez superando los veinticuatro.

A veintiocho grados continuos, el metabolismo de las pequeñas pandas se aceleraba al límite mientras la solubilidad del oxígeno en el agua descendía drásticamente. Los peces se encontraban en un estado de estrés térmico crónico, forzados a usar su intestino modificado para respirar aire atmosférico una y otra vez para no asfixiarse en el fondo caliente.

Silvia actuó con rapidez científica. Desmontó un acuario específico de setenta litros, instaló un sustrato de arena de río, maderas lisas y una bomba de flujo con difusor de venturi. Mantuvo el agua a veintiún grados mediante la temperatura ambiente de su casa, sin encender termocalentador alguno.

Cuando trasladó a las seis pandas supervivientes, la reacción fue instantánea. La respiración jadeante cesó en cuestión de minutos. Los peces se posaron tranquilos sobre la arena fresca, desplegaron sus aletas y el antifaz negro recobró una profundidad aterciopelada perfecta. Silvia comprendió que la Amazonía no es un clima uniforme, sino un mosaico inmenso donde cada arroyo dicta sus propias leyes térmicas.`,
    behindTheStory: {
      biologicalContext: 'Corydoras panda es originaria de cursos fluviales andinos de alta cota en Perú (cuenca del Ucayali). A diferencia de especies de tierras bajas, su rango térmico óptimo se sitúa entre 20°C y 24°C (máximo 25°C). A temperaturas superiores a 26°C sufren estrés térmico, taquipnea e inmunodeficiencia severa.',
      observableSignals: [
        'Ascensos constantes y repetitivos a la superficie para respiración aérea intestinal.',
        'Frecuencia branquial muy acelerada en reposo sobre el sustrato.',
        'Decoloración del antifaz cefálico y de las manchas negras corporales.',
        'Mortalidad súbita sin signos externos de infección parasitaria o bacteriana.'
      ],
      checklistFactors: [
        'Rango de temperatura estricto: 20°C a 24°C (evitar alojar con discos o ramirezi que exigen 28°C+).',
        'Elevada oxigenación disuelta mediante movimiento superficial vigoroso.',
        'Sustrato de arena fina sin elementos cortantes.',
        'Cardumen homogéneo no menor a 6 a 8 individuos.'
      ],
      reasonableActions: [
        'Monitorear la temperatura con termómetro calibrado y usar enfriamiento en verano.',
        'Aumentar la agitación del agua si la temperatura ambiente sube temporalmente.',
        'Alojar exclusivamente con compañeros que compartan requerimientos de aguas frescas (Danio rerio, barbos de montaña).'
      ],
      errorsToAvoid: [
        'Incluir Corydoras panda en acuarios calientes de biotopo amazónico estricto a 28-30°C.',
        'Confundir los ascensos respiratorios esporádicos normales con boqueo térmico continuo.',
        'Tratar con sal o medicamentos para peces con escamas ante el letargo térmico.'
      ],
      veterinaryNote: 'La hipoxia tisular por estrés térmico prolongado genera fallo hepático y esteatosis en siluriformes de aguas frías. La reducción gradual de temperatura restaura los parámetros hematológicos normales sin requerir fármacos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Corydoras panda', url: 'https://www.seriouslyfish.com/species/corydoras-panda/', scope: 'Límites térmicos andinos, hábitat lótico y oxigenación' },
      { name: 'FishBase - Corydoras panda', url: 'https://www.fishbase.se/summary/Corydoras-panda.html', scope: 'Distribución geográfica en Perú y parámetros biológicos' }
    ]
  },
  {
    id: 'corydoras-pimienta',
    fishTitle: 'Corydoras Pimienta',
    scientificName: 'Corydoras paleatus',
    category: 'Siluriformes',
    title: 'El invierno del Río de la Plata',
    character: 'Esteban, biólogo marino y aficionado a la ictiología rioplatense en Vigo',
    perspective: 'first_person',
    narrativeTone: 'Nostálgico, científico y naturalista',
    centralConflict: 'Prejuicio de considerar a Corydoras paleatus como un pez tropical que requiere calentador constante, sufriendo en tanques sobrecalentados.',
    twistOrDiscovery: 'Descubre que Corydoras paleatus procede de la cuenca del Río de la Plata y el sur de Brasil, donde las temperaturas invernales caen hasta los 14-16°C, siendo una especie subtropical vigorosa que prospera sin calentador en hogares templados.',
    outcomeType: 'success',
    story: `Siempre sentí fascinación por la *Corydoras paleatus*, la humilde coridora pimienta que acompañó los inicios de la acuariofilia moderna en el siglo XIX. Sus manchas oscuras e irregulares sobre un fondo plateado con reflejos verdosos irisados me recordaban a los cantos rodados de los arroyos de mi juventud en el sur. Sin embargo, en la mayoría de las tiendas se la confinaba bajo la misma etiqueta rutinaria: «Pez tropical: manténgase a 26 grados».

Durante un invierno especialmente frío en Galicia, una avería eléctrica en mi vivienda dejó sin suministro los calentadores de mi batería de acuarios durante casi treinta y seis horas. La temperatura de las urnas descendió paulatinamente hasta los dieciséis grados. Mientras los tetras y cíclidos de los otros tanques mostraban signos claros de letargo y angustia por frío, en el acuario de mis *Corydoras paleatus* ocurrió algo absolutamente prodigioso.

Los peces no solo no estaban aletargados, sino que nadaban con un vigor desbordante. El macho dominante desplegó su altísima aleta dorsal lanceolada y comenzó a perseguir a la hembra más corpulenta en una danza nupcial eléctrica. Se cruzaban en ángulo recto formando la clásica posición en «T» —donde el macho inmoviliza con sus aletas pectorales las barbillas de la hembra para permitirle recolectar esperma con la boca— y en cuestión de dos horas el cristal frontal quedó repleto de racimos de huevos adhesivos transparentes y esféricos.

Aquella experiencia me llevó a revisar la biogeografía de la especie. *Corydoras paleatus* no es un pez de la jungla ecuatorial: habita la cuenca del Paraná, el río Uruguay y las lagunas templadas de la provincia de Buenos Aires. En esos biomas subtropicales, los inviernos traen descensos térmicos notables que saturan el agua de oxígeno disuelto y marcan el inicio estacional de la reproducción. Mantener a este pez de forma permanente a veintiséis o veintisiete grados acorta drásticamente su longevidad, acelera de manera insostenible su metabolismo y anula su reloj biológico estacional.

Desde aquel invierno apagué definitivamente el termocalentador de ese tanque. Las coridoras pimienta viven a temperatura ambiente en mi hogar durante todo el año, adaptándose con naturalidad a los dieciocho grados del invierno y a los veintidós del verano. Han vivido más de siete años con una salud impecable. Aprendí que la verdadera compasión en la acuariofilia no consiste en dar calor indiscriminado, sino en respetar el invierno de donde venimos.`,
    behindTheStory: {
      biologicalContext: 'Corydoras paleatus es una especie subtropical originaria de la cuenca del Río de la Plata y el sur de Brasil. Presenta una notable plasticidad y tolerancia térmica (15°C a 23°C), requiriendo descensos estacionales de temperatura para sincronizar su fisiología gonadal y estimular el cortejo en posición en "T".',
      observableSignals: [
        'Despliegue nupcial activo y desoves masivos inducidos por descensos de temperatura y agua fresca.',
        'Pérdida de vitalidad y envejecimiento acelerado si se mantiene de forma continua por encima de 25°C.',
        'Natación vigorosa y apetito insaciable en aguas templadas y frescas.',
        'Coloración gris pimienta con reflejos metálicos verde esmeralda muy marcados.'
      ],
      checklistFactors: [
        'Temperatura de mantenimiento ideal entre 18°C y 22°C (perfectamente apta para tanques sin calentador en interiores).',
        'Sustrato de arena redondeada suave para proteger sus barbillas durante el forrajeo.',
        'Cardumen mínimo de 6 individuos para garantizar dinámicas sociales plenas.',
        'Excelente oxigenación ambiental mediante corriente superficial regular.'
      ],
      reasonableActions: [
        'Aprovechar cambios de agua con agua un par de grados más fría para estimular el desove natural.',
        'Evitar asociar esta especie con peces estrictamente termófilos (discos, carpas tropicales de calor).',
        'Mantener el sustrato limpio sifonando sedimentos orgánicos con periodicidad.'
      ],
      errorsToAvoid: [
        'Obligar a Corydoras paleatus a vivir a 26-28°C de forma permanente.',
        'Añadir sal al acuario como tónico preventivo (los siluriformes no toleran bien la salinidad).',
        'Alojar ejemplares aislados en acuarios comunitarios.'
      ],
      veterinaryNote: 'A temperaturas excesivamente altas (>26°C), la tasa de proliferación parasitaria aumenta mientras la resistencia tisular del pez subtropical decae. Mantener el rango térmico fresco previene la gran mayoría de micosis y bacteriosis.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Corydoras paleatus', url: 'https://www.seriouslyfish.com/species/corydoras-paleatus/', scope: 'Ecología subtropical, reproducción y límites térmicos bajos' },
      { name: 'FishBase - Corydoras paleatus', url: 'https://www.fishbase.se/summary/Corydoras-paleatus.html', scope: 'Distribución en Argentina, Uruguay y Brasil' }
    ]
  },
  {
    id: 'corydoras-sterbai',
    fishTitle: 'Corydoras Sterbai',
    scientificName: 'Corydoras sterbai',
    category: 'Siluriformes',
    title: 'Las aletas de ámbar en el calor',
    character: 'Beatriz, criadora de peces disco y paisajista en Guadalajara',
    perspective: 'third_person',
    narrativeTone: 'Elegante, técnico y equilibrado',
    centralConflict: 'Elección de una especie de coridora capaz de soportar las altas temperaturas requeridas por los peces disco sin sufrir colapso metabólico.',
    twistOrDiscovery: 'Descubre que Corydoras sterbai, procedente de la cuenca cálida del río Guaporé en Brasil y Bolivia, tolera de forma natural temperaturas de hasta 28-29°C gracias a sus adaptaciones evolutivas, convirtiéndose en el compañero bentónico ideal para cíclidos termófilos.',
    outcomeType: 'success',
    story: `Beatriz cuidaba de su acuario de trescientos litros de peces disco como si fuera una catedral sumergida. Sus ejemplares de *Symphysodon* lucían discos redondos y perfectos gracias a una calidad de agua inmaculada y una temperatura constante de veintiocho grados y medio. Sin embargo, el fondo del acuario era un desierto: Beatriz necesitaba un grupo de siluriformes bentónicos que mantuvieran la arena limpia de restos de papilla sin enfermar por el calor sofocante que la mayoría de coridoras detesta.

Había probado años atrás con coridoras pimienta y coridoras bronce, pero ambas especies sufrían a largo plazo: respiraban con rapidez agónica, perdían peso y terminaban pereciendo por agotamiento metabólico. Fue entonces cuando un colega especialista en la ictiofauna del Mato Grosso le recomendó la solución exacta: *Corydoras sterbai*.

El primer contacto visual de Beatriz con la especie la cautivó de inmediato. El cuerpo presentaba un reticulado armonioso de puntos blancos perla sobre fondo gris oscuro, pero lo que realmente cortaba el aliento eran sus aletas pectorales: los radios duros principales eran espinas rígidas de un color naranja ámbar encendido, casi fosforescente, que brillaban como llamaradas sobre la arena de sílice clara.

La razón de su éxito residía en su geografía evolutiva. *Corydoras sterbai* habita la cuenca del río Guaporé, en la frontera entre Brasil y Bolivia, una región de llanuras de inundación y meandros lentos donde las aguas someras alcanzan de forma natural temperaturas muy elevadas durante la estación seca. A lo largo de milenios, su fisiología se ha adaptado a optimizar el transporte de oxígeno en condiciones cálidas, donde otras especies de su género sufren hipoxia tisular.

Beatriz introdujo un cardumen de diez ejemplares. La adaptación fue impecable: las sterbai ignoraron el calor, desplegaron sus espinas anaranjadas y comenzaron a peinar el sustrato con absoluta serenidad. No mostraban carreras angustiosas a la superficie ni estrés respiratorio. Cuando los discos se alimentaban pausadamente en la columna media, las sterbai limpiaban cada grano de comida que caía a la arena sin perturbar la calma señorial de los cíclidos. Beatriz encontró la armonía perfecta entre el calor del agua y la nobleza del fondo.`,
    behindTheStory: {
      biologicalContext: 'Corydoras sterbai es originaria de la cuenca del río Guaporé. A diferencia de congéneres de aguas frescas o templadas, tolera de manera fisiológicamente segura rangos térmicos de 26°C a 29°C, lo que la convierte en la especie de elección para convivir con peces termófilos como Symphysodon (pez disco) o Mikrogeophagus ramirezi.',
      observableSignals: [
        'Coloración naranja ámbar brillante en las espinas duras pectorales en ejemplares sanos.',
        'Respiración pausada y nado sereno sobre el fondo incluso a temperaturas de 28°C.',
        'Patrón dorsal punteado nítido sin opacidades ni erosiones en placas óseas.',
        'Comportamiento gregario estrecho con patrullas sincronizadas de forrajeo.'
      ],
      checklistFactors: [
        'Temperatura compatible de 26°C a 28.5°C.',
        'Sustrato de arena de sílice redondeada finísima para proteger sus barbillas.',
        'Agua blanda a moderadamente blanda (GH 2-10 dGH, pH 6.0-7.4).',
        'Cardumen mínimo estricto de 8 a 10 ejemplares para que no se muestren tímidas en acuarios grandes.'
      ],
      reasonableActions: [
        'Elegir Corydoras sterbai cuando el acuario requiera temperaturas sostenidas por encima de 26°C.',
        'Asegurar un aporte de alimento de fondo rico en proteínas y microalgas tras la comida de otros peces.',
        'Mantener los compuestos nitrogenados cerca de cero absoluto mediante buena filtración biológica.'
      ],
      errorsToAvoid: [
        'Sustituir Corydoras sterbai por especies de aguas frías (como C. paleatus) en tanques de discos.',
        'Utilizar arena abrasiva o gravas teñidas químicamente.',
        'Alimentar solo con "lo que sobra" de la superficie: requieren sus propias pastillas bentónicas.'
      ],
      veterinaryNote: 'Las espinas pectorales de Corydoras sterbai poseen glándulas de veneno axilar defensivo leve. En caso de manipulación manual o estrés agudo en bolsas de transporte, pueden liberar mucus tóxico para otros peces; se debe manipular siempre con salabres amplios y agua limpia.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Corydoras sterbai', url: 'https://www.seriouslyfish.com/species/corydoras-sterbai/', scope: 'Tolerancia térmica alta, hábitat en el río Guaporé y parámetros' },
      { name: 'FishBase - Corydoras sterbai', url: 'https://www.fishbase.se/summary/Corydoras-sterbai.html', scope: 'Morfología diagnóstica, espinas pectorales anaranjadas y taxonomía' }
    ]
  },
  {
    id: 'kuhli',
    fishTitle: 'Locha Kuhli',
    scientificName: 'Pangio kuhlii',
    category: 'Lochas',
    title: 'El fideo bajo la noche',
    character: 'Raúl, fotógrafo nocturno y acuarista en Pamplona',
    perspective: 'first_person',
    narrativeTone: 'Intrigante, nocturno y revelador',
    centralConflict: 'Desaparición aparente de dos lochas kuhli tras ser introducidas en un acuario muy iluminado con sustrato de cantos gruesos, asumiéndose erróneamente su muerte.',
    twistOrDiscovery: 'Descubre que las lochas kuhli son criaturas estrictamente lucífugas y fosoriales que necesitan arena fina donde enterrarse por completo dejando solo los ojos fuera, y que cuando se mantienen en grupos numerosos (6+) pierden el miedo y se muestran activas.',
    outcomeType: 'success',
    story: `Durante dos meses di por muertas a mis dos lochas kuhli (*Pangio kuhlii*). Las había comprado fascinado por su anatomía serpentiforme: pequeños fideos de diez centímetros con bandas transversales alternadas de color chocolate oscuro y amarillo dorado, dotados de diminutos ojos protegidos por espinas suborbitales móviles y tres pares de barbillones curiosos.

Las solté en mi acuario de cien litros, profusamente iluminado con pantallas LED para plantas tapizantes y con un fondo de gravilla redondeada de tres milímetros. A los diez segundos de tocar el agua, las dos lochas se deslizaron entre dos rocas grandes y desaparecieron de la faz de la tierra. Pasaron semanas: no las vi comer, no las vi asomar la cabeza, no hallé restos en el filtro. Concluí con tristeza que se habían descompuesto invisibles bajo el decorado.

El misterio se resolvió una noche de insomnio a las tres de la madrugada. Entré descalzo al salón en penumbra absoluta y encendí la linterna roja de mi equipo fotográfico hacia el acuario. Lo que vi me dejó boquiabierto: en mitad del fondo, las dos supuestas finadas nadaban con la gracia de pequeñas morenas en miniatura, rebuscando afanosamente partículas de comida entre las rendijas de las piedras. Apenas encendí la luz tenue del móvil para ver mejor, ambas realizaron una pirueta frenética y se catapultaron a ciegas contra las rocas, intentando desesperadamente excavar en la gravilla dura sin conseguirlo, lastimándose el hocico.

Investigué la etología de la especie con pasión renovada. *Pangio kuhlii* es un pez fosorial de arroyos selváticos de curso lento en Java y Sumatra, donde el fondo está compuesto por gruesas capas de fango fino, arena sedimentaria y hojarasca en descomposición. En la naturaleza, estos animales pasan las horas diurnas enterrados bajo el sustrato suave, donde encuentran protección contra depredadores y pastorean microinvertebrados. Mantener a dos ejemplares solos sobre grava dura e impenetrable bajo una luz cenital cegadora es someterlos a un terror psicológico continuo que los obliga a una clandestinidad forzosa.

Transformé el ecosistema de inmediato. Retiré la gravilla y vertí una capa de arena fina de sílice, añadí una generosa cama de hojas secas de haya y roble, y compré seis kuhlis más para formar un grupo de ocho.

La metamorfosis conductual fue instantánea. Con un cardumen numeroso y un sustrato donde hundirse como agua en esponja, las lochas kuhli perdieron el pánico. Al alimentar al atardecer, salen en tropel como una alegre maraña de fideos rayados que ondulan sobre las hojas secas, descansando en grupos amontonados entre las raíces. La confianza no se compra con comida; se gana construyendo un refugio donde no dé miedo existir.`,
    behindTheStory: {
      biologicalContext: 'Pangio kuhlii es un cobítido fosorial de hábitos crepusculares y nocturnos. Posee una silueta anguiliforme adaptada a excavar y deslizarse a través de sedimentos arenosos y marañas de hojarasca. Requiere vivir en grupos gregarios para reducir la ansiedad de depredación; en solitario o parejas pequeñas manifiestan reclusión extrema.',
      observableSignals: [
        'Desaparición prolongada durante el fotoperiodo diurno (conducta lucífuga normal).',
        'Intentos de enterramiento en sustrato con abrasión dérmica si el material es duro.',
        'Aparición masiva al apagar las luces y con adición de alimentos de fondo.',
        'Descanso en agregaciones densas ("nudos de lochas") en hendiduras protegidas.'
      ],
      checklistFactors: [
        'Sustrato de arena fina sin bordes cortantes que permita su enterramiento completo.',
        'Grupo gregario no menor a 6 a 8 ejemplares para disipar la timidez.',
        'Aporte de hojas secas botánicas (Terminalia catappa, roble) que imiten el lecho selvático.',
        'Protección obligada en las rejillas de entrada del filtro (se introducen fácilmente por hendiduras).'
      ],
      reasonableActions: [
        'Cubrir las tomas de agua del filtro con esponjas para evitar que las lochas sean succionadas.',
        'Alimentar al caer la tarde con gránulos de fondo ricos en proteína e invertebrados.',
        'Proporcionar abundantes tubos cerámicos estrechos o cortezas de coco como refugios oscuros.'
      ],
      errorsToAvoid: [
        'Mantener lochas kuhli sobre gravas volcánicas o piedras de granulometría media.',
        'Comprar 1 o 2 ejemplares esperando que sean visibles a plena luz del día.',
        'Desmontar el acuario creyendo que han muerto si no se las ve durante semanas.'
      ],
      veterinaryNote: 'Las espinas suborbitales retráctiles de Pangio pueden trabarse en redes de malla convencional durante traslados, desgarrando el saco ocular. Se recomienda capturarlas con recipientes plásticos lisos o vasos de precipitado en lugar de salabres de red textil.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Pangio kuhlii', url: 'https://www.seriouslyfish.com/species/pangio-kuhlii/', scope: 'Conducta fosorial, sustrato arenoso y hábitos crepusculares' },
      { name: 'FishBase - Pangio kuhlii', url: 'https://www.fishbase.se/summary/Pangio-kuhlii.html', scope: 'Distribución en Indonesia y morfología anguiliforme' }
    ]
  },
  {
    id: 'locha-kuhli-negra',
    fishTitle: 'Kuhli Negra (Chocolate)',
    scientificName: 'Pangio oblonga',
    category: 'Lochas',
    title: 'La sombra de chocolate',
    character: 'Clara, diseñadora de interiores y aficionada a biotopos asiáticos en Bilbao',
    perspective: 'third_person',
    narrativeTone: 'Misterioso, técnico y resolutivo',
    centralConflict: 'Accidente por succión mecánica en el filtro interior de un grupo de lochas kuhli negras debido a su tendencia a introducirse por cualquier orificio estrecho.',
    twistOrDiscovery: 'Descubre que Pangio oblonga es un explorador reófilo y cavernícola capaz de colarse en cavidades milimétricas contra corriente, y que requiere prefiltros de esponja seguros para no acabar atrapada en las turbinas del filtro.',
    outcomeType: 'success',
    story: `A Clara le fascinaba la sobriedad monocolor de la locha kuhli negra (*Pangio oblonga*). A diferencia de sus parientes rayadas, esta especie luce un cuerpo esbelto de un tono chocolate uniforme, casi negro rojizo, con un vientre ligeramente más pálido y pequeñas aletas translúcidas que parecen aletear como remos diminutos. Adquirió un grupo de seis ejemplares para habitar el lecho de hojas de su acuario de ochenta litros, equipado con un filtro de mochila con tubo de aspiración estriado.

La convivencia durante los primeros días fue idílica. Al anochecer, las seis sombras de chocolate emergían del lecho de hojas de roble y exploraban cada hendidura con sus barbillones sensoriales. Sin embargo, al realizar la limpieza semanal del filtro de mochila, Clara experimentó un susto tremendo.

Al levantar la tapa del compartimento del filtro, vio algo que se retorcía sobre el perlón: tres de las lochas negras nadaban en el agua estancada del filtro, justo antes de la cesta biológica. Habían remontado la corriente del tubo de aspiración, colándose a través de las rendijas de apenas dos milímetros de la alcachofa plástica. Por puro milagro, la rejilla protectora del rotor impidió que las aspas las mutilaran, pero una de ellas presentaba abrasiones en la piel del flanco por la fuerza de succión.

Clara rescató a los peces con un tubo de sifón suave y los devolvió al acuario. Se sentó a investigar la anatomía y el comportamiento de *Pangio oblonga* y descubrió una característica etológica común a muchos cobítidos de arroyos selváticos: la geotaxis negativa y la tigmotaxis extrema. En la naturaleza, las lochas viven obsesionadas con el contacto físico de su cuerpo contra superficies estrechas; buscan grietas microscópicas donde guarecerse de corrientes torrenciales y depredadores. Si detectan un orificio por donde fluye agua rica en oxígeno y alimento microscópico, su instinto las empuja a introducirse cabeza adelante sin calibrar el peligro de una turbina mecánica.

Clara aplicó una solución mecánica inmediata y definitiva. Retiró la alcachofa plástica de entrada y colocó en el tubo de aspiración un cilindro de esponja de poro fino (prefiltro biológico de treinta PPI).

El peligro quedó neutralizado al instante. Las lochas ya no podían colarse en el tubo, y la esponja se convirtió en su restaurante favorito: cada noche, las seis sombras de chocolate trepaban por la esponja exterior para pastorear los microorganismos y detritos retenidos en sus poros, sin riesgo de succión. Clara aprendió que cuidar a peces serpentiformes exige mirar el acuario no con los ojos de un humano, sino con la curiosidad de quien mide el mundo en milímetros.`,
    behindTheStory: {
      biologicalContext: 'Pangio oblonga es un cobítido asiático de cuerpo sumamente flexible y cilíndrico adaptado a explorar hendiduras estrechas en el lecho fluvial. Su instinto tigmotáctico (búsqueda de confinamiento corporal estrecho) las hace propensas a introducirse en tomas de filtros, flautas de retorno y grietas de equipamiento técnico.',
      observableSignals: [
        'Inspección persistente de rejillas de aspiración del filtro y esquinas del equipamiento.',
        'Desaparición del acuario y hallazgo vivo de ejemplares dentro de cámaras de filtración.',
        'Marcas erosivas o heridas lineales en la piel tras superar rendijas mecánicas estrechas.',
        'Agrupación segura sobre esponjas de prefiltro forrajeando materia orgánica.'
      ],
      checklistFactors: [
        'Uso obligatorio de prefiltros de esponja en todas las entradas de aspiración de filtros exteriores o internos.',
        'Sellado de cualquier hueco superior por donde el cableado entre al acuario (pueden saltar o trepar por humedad).',
        'Sustrato blando de arena fina y abundante lecho de hojas secas.',
        'Mantenimiento en cardumen de al menos 5 a 8 individuos.'
      ],
      reasonableActions: [
        'Instalar de inmediato una esponja cilíndrica de poro fino en la boca del tubo de aspiración.',
        'Revisar siempre el interior de los filtros antes de vaciarlos o limpiarlos con agua de grifo.',
        'Mantener una rutina de alimentación crepuscular en zonas alejadas de las tomas de agua.'
      ],
      errorsToAvoid: [
        'Dejar tubos de aspiración con rejillas abiertas de más de 1.5 mm en acuarios con Pangio.',
        'Usar redes de malla ancha para su captura donde puedan quedar trabadas.',
        'Medicar heridas dérmicas con productos a base de cobre o formol (muy tóxicos para cobítidos).'
      ],
      veterinaryNote: 'Las abrasiones cutáneas por succión mecánica en cobítidos desprovistos de escamas grandes son proclives a micosis secundarias por Saprolegnia. Aislar en agua con taninos naturales (hoja de catappa) y aplicar antiséptico tópico si hay pérdida de epitelio profunda.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Pangio oblonga', url: 'https://www.seriouslyfish.com/species/pangio-oblonga/', scope: 'Ecología, tigmotaxis y requerimientos de seguridad en filtros' },
      { name: 'FishBase - Pangio oblonga', url: 'https://www.fishbase.se/summary/Pangio-oblonga.html', scope: 'Distribución en Indochina e Indonesia y diagnóstico morfológico' }
    ]
  }
];

