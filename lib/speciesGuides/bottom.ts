import { seriouslyFish, type SpeciesGuide } from './types';

export const BOTTOM_GUIDES: Record<string, SpeciesGuide> = {
  'corydoras-panda': {
    lead: 'La corydora panda es pequeña, clara y con manchas negras en los ojos, el lomo y la cola. Viene de arroyos frescos que bajan de los Andes, así que el calor constante le acorta la vida. Se tiene en grupo y sobre arena.',
    adultSize: 'Hasta 5 cm',
    group: 'Seis o más',
    diet: 'Pastillas que se hunden y alimento congelado',
    fits: ['Tu acuario se mantiene entre 22 y 25 °C.', 'Tienes arena fina y limpia en el fondo.', 'Tus otros peces son pequeños y tranquilos.'],
    avoid: ['Mantienes discos o ramirezis, que piden agua más caliente.', 'Tu fondo es de grava con bordes.'],
    sections: [
      { title: 'Una corydora de agua fresca', text: [
        'Vive en el alto Amazonas peruano, en ríos claros y de aguas oscuras que reciben agua de deshielo. Allí el agua puede bajar a unos 19 °C. En casa, mantenerla mucho tiempo por encima de 25 °C reduce su vida.',
        'Si en verano tu acuario pasa de 27 °C, aumenta el movimiento del agua y evita darle luz de más. En una zona muy cálida, la corydora sterbai es mejor elección.',
      ] },
      { title: 'Los bigotes avisan', text: [
        'Busca comida metiendo la boca en la arena. Si el fondo está sucio, los bigotes se irritan y se acortan. Cuando los veas cortos o rojos, no pienses primero en un medicamento: aspira el fondo, revisa los nitratos y retira la comida sobrante.',
        'Usa arena fina. No uses filtros de placa bajo la grava, porque acumulan suciedad donde ella come.',
      ] },
      { title: 'Comer a tiempo', text: [
        'No vive de las sobras. Echa pastillas que se hundan cuando se apaguen las luces, para que los peces de arriba no se las quiten. Un par de veces por semana puedes darle dafnia, artemia o larva roja.',
      ] },
      { title: 'Cría en casa', text: [
        'Vistas desde arriba, las hembras son más anchas. Para criar se recomiendan dos machos por hembra. Pegan los huevos en el cristal y nacen en tres a cinco días. Los adultos pueden comérselos, así que lo habitual es separarlos.',
      ] },
    ],
    faqs: [
      { question: '¿Por qué sube rápido a la superficie?', answer: 'Las corydoras toman aire de vez en cuando y es normal. Si lo hacen todas sin parar, falta oxígeno o el agua está mal.' },
      { question: '¿Pinchan?', answer: 'Sí. Tienen espinas en las aletas que se enganchan en la red. Muévelas con un vaso o un recipiente.' },
      { question: '¿Ahora se llama Hoplisoma panda?', answer: 'Sí. Un estudio de 2024 la pasó del género Corydoras a Hoplisoma. En las tiendas sigue el nombre de siempre.' },
    ],
    sources: [seriouslyFish('corydoras-panda', 'Hoplisoma panda')],
  },
  'corydoras-pimienta': {
    lead: 'La corydora pimienta es una de las más resistentes y conocidas. Lleva manchas oscuras con brillo verdoso sobre un cuerpo gris. Viene del sur de Sudamérica y se adapta a acuarios más frescos que la mayoría de peces tropicales.',
    adultSize: 'Hasta 7 cm',
    group: 'Seis o más',
    diet: 'Alimento seco que se hunde y congelado',
    fits: ['Es tu primera corydora.', 'Tienes un acuario fresco, con peces cebra por ejemplo.', 'Dispones de 60 cm o más de fondo libre.'],
    avoid: ['Tu acuario pasa de 26 °C casi todo el año.', 'Quieres un solo ejemplar para que «limpie».'],
    sections: [
      { title: 'Del sur de Brasil a Argentina', text: [
        'Vive en ríos, charcas y lagunas del sur de Brasil, Uruguay, Paraguay y Argentina, donde hay estaciones marcadas. Por eso soporta temperaturas más bajas que las corydoras amazónicas.',
        'Las fuentes no coinciden del todo en su rango ideal: algunas lo ponen en 22 a 26 °C y otras algo más abajo. Entre 20 y 24 °C queda dentro de lo razonable, si no hay cambios bruscos.',
      ] },
      { title: 'Un grupo cambia su conducta', text: [
        'Una corydora sola se esconde. Seis juntas recorren el fondo, descansan pegadas y salen a comer sin miedo. Pon raíces o piedras que hagan sombra y deja delante una zona de arena despejada.',
        'Son mayores que las panda. Si tienes poco fondo, cuenta el espacio del suelo, no solo los litros.',
      ] },
      { title: 'El truco del agua fresca para criar', text: [
        'Se reproduce en casa con frecuencia. Se ponen al menos dos machos por hembra y se alimentan bien con comida viva o congelada. Después se hace un cambio de agua unos 5 °C más fría, que imita la llegada de la lluvia.',
        'Los huevos nacen en unos tres días. Retira a los adultos después de la puesta. Este truco es solo para peces sanos y en su acuario de cría, no para el acuario comunitario.',
      ] },
      { title: 'Arena y limpieza', text: [
        'En grava sucia se le infectan los bigotes. La arena fina se limpia pasando el sifón a un dedo de distancia, sin hundirlo. Hazlo en cada cambio de agua, sobre todo donde comen.',
      ] },
    ],
    faqs: [
      { question: '¿Puede vivir con goldfish?', answer: 'No es buena mezcla. Un goldfish grande puede intentar tragársela y sus espinas se atascan en la boca.' },
      { question: '¿Se come los restos de los demás?', answer: 'Come lo que encuentra, pero necesita su propio alimento. Las sobras no bastan.' },
      { question: '¿Es la misma que la corydora bronce?', answer: 'No. La bronce no tiene manchas y es otra especie.' },
    ],
    sources: [seriouslyFish('corydoras-paleatus', 'Hoplisoma paleatum'), { label: 'FishBase: Hoplisoma paleatum', href: 'https://www.fishbase.se/summary/10926' }],
  },
  'corydoras-sterbai': {
    lead: 'La corydora sterbai tiene puntos claros en la cabeza y aletas de borde naranja. Es la corydora que mejor encaja en un acuario cálido, y por eso se ve a menudo con discos y ramirezis.',
    adultSize: 'Hasta 6,5 cm',
    group: 'Seis o más',
    diet: 'Pastillas que se hunden y alimento congelado',
    fits: ['Tu acuario está entre 24 y 28 °C.', 'Quieres peces de fondo para acompañar discos.', 'Tienes arena fina.'],
    avoid: ['Tu acuario es de agua fresca.', 'Tienes cíclidos grandes o agresivos.'],
    sections: [
      { title: 'La compañera del agua caliente', text: [
        'Vive en arroyos, pozas y bosques inundados de Bolivia y Brasil. Soporta bien 26 o 27 °C de forma continua, algo que a otras corydoras les sienta mal.',
        'El agua caliente lleva menos oxígeno. Si la tienes con discos, asegúrate de que el filtro mueva la superficie.',
      ] },
      { title: 'No la confundas', text: [
        'Se confunde con otra especie muy parecida, Brochis haraldschultzi. La sterbai tiene puntos claros sobre cabeza oscura. La otra tiene el dibujo al revés, con manchas oscuras sobre cabeza clara, y el hocico más largo.',
        'Los dos peces tienen cuidados parecidos, pero para criar conviene saber cuál tienes.',
      ] },
      { title: 'El fondo que necesita', text: [
        'Hunde la cara en la arena y la expulsa por las branquias. Con grava gruesa no puede hacerlo. Deja al menos la mitad del fondo sin plantas ni piedras y aspíralo cada semana.',
        'Si los discos comen papilla o corazón de res, los restos se pudren rápido. Retíralos en la misma tarde, porque a la corydora le llegan directamente a la boca.',
      ] },
      { title: 'Una de las más fáciles de criar', text: [
        'La hembra se ve más ancha desde arriba. Con dos machos por hembra, buena comida y un cambio grande de agua algo más fresca, suelen poner. Los huevos nacen en tres a cinco días. Casi todas las que se venden ya son de criadero.',
      ] },
    ],
    faqs: [
      { question: '¿Puede estar a 30 °C?', answer: 'Puede soportarlo unos días. Para vivir, es mejor no pasar de 28 °C.' },
      { question: '¿Cuántas pongo con mis discos?', answer: 'Un grupo de seis u ocho. Menos de seis se esconden más.' },
      { question: '¿Come las algas?', answer: 'No. Come alimento del fondo. Para las algas, controla la luz y los restos de comida.' },
    ],
    sources: [seriouslyFish('corydoras-sterbai', 'Hoplisoma sterbai')],
  },
  kuhli: {
    lead: 'La locha kuhli parece una pequeña anguila a rayas. Pasa el día escondida entre hojas y raíces y sale al anochecer. No es rara ni está enferma por esconderse: es su forma normal de vivir.',
    adultSize: 'Hasta 10 cm',
    group: 'Cinco o seis como mínimo',
    diet: 'Alimento pequeño que se hunde',
    fits: ['Tienes arena fina y suave.', 'Te gusta observar el acuario de noche.', 'Tus peces son pequeños y pacíficos.'],
    avoid: ['Quieres un pez que se vea todo el día.', 'Tu acuario tiene huecos en la tapa o un filtro sin protección.'],
    sections: [
      { title: 'Un nombre que casi nunca es exacto', text: [
        'En la tienda pone Pangio kuhlii, pero esa especie parece vivir solo en Java y quizá nunca ha llegado a los acuarios. Lo más probable es que la tuya sea Pangio semicincta o una pariente cercana. Los cuidados son los mismos.',
      ] },
      { title: 'Arena, hojas y sombra', text: [
        'En la naturaleza vive entre hojas caídas, en arroyos lentos y pantanos de bosque. Se entierra, y la grava gruesa le hace daño. Pon arena, raíces y hojas secas aptas para acuario, con luz suave.',
        'Un tubo de cerámica o una cueva baja ayuda a que se junten todas en el mismo sitio. Cuantos más escondites tengan, más tranquilas estarán y más las verás.',
      ] },
      { title: 'Se escapa por cualquier hueco', text: [
        'Salta y se cuela por espacios muy pequeños. Tapa los pasos de los cables y pon una esponja en la entrada del filtro. Si falta una, revisa el vaso del filtro antes de darla por perdida.',
      ] },
      { title: 'Cómo alimentarla', text: [
        'Come larvas de insectos y crustáceos pequeños. En casa acepta gránulos que se hundan, dafnia, artemia y larva roja. Dale de comer después de apagar la luz y comprueba por la mañana que no queden restos.',
        'Puede comerse huevos y crías muy pequeñas de otros peces, aunque a los adultos no los molesta.',
      ] },
    ],
    faqs: [
      { question: 'Llevo semanas sin verla, ¿ha muerto?', answer: 'Puede estar enterrada. Mira de noche con una luz tenue antes de remover el fondo.' },
      { question: '¿Se puede criar en casa?', answer: 'Es muy poco común y no hay un método probado.' },
      { question: '¿Puedo cogerla con una red?', answer: 'Mejor con un recipiente. Tiene unas espinas bajo los ojos que se enganchan en la malla.' },
    ],
    sources: [seriouslyFish('pangio-kuhlii', 'Pangio kuhlii y P. semicincta')],
  },
  'locha-kuhli-negra': {
    lead: 'La kuhli negra es de color marrón chocolate, sin rayas. Es un poco más corta que la kuhli rayada y vive igual: en grupo, sobre arena y con poca luz. Es una buena elección para un acuario oscuro y con hojas.',
    adultSize: 'Hasta 8 cm',
    group: 'Cinco o seis como mínimo',
    diet: 'Alimento pequeño que se hunde',
    fits: ['Quieres un acuario de estilo bosque, con hojas y raíces.', 'Tu agua es blanda y un poco ácida.', 'Tienes rasboras pequeñas u otros peces tranquilos.'],
    avoid: ['Tu agua es muy dura.', 'Tienes lochas grandes o cíclidos que dominan el fondo.'],
    sections: [
      { title: 'Agua del color del té', text: [
        'Viene de arroyos poco profundos y pantanos de bosque del sudeste asiático. Las hojas tiñen el agua de marrón y la vuelven ácida y con muy pocos minerales.',
        'No hace falta copiar eso con exactitud. Lo que más agradece es agua estable, luz baja y muchas hojas o raíces donde meterse.',
      ] },
      { title: 'Cómo distinguirla de otras lochas', text: [
        'La kuhli rayada tiene bandas amarillas y marrones. La negra es de un solo color, a veces más clara en el vientre. Las dos pueden compartir acuario y a menudo descansan juntas.',
        'Cuenta al menos cinco de la negra: mezclar dos de cada una no forma un grupo de verdad.',
      ] },
      { title: 'Compañeros que no compiten', text: [
        'Encajan las rasboras pequeñas, los gouramis pequeños y otros peces de su tamaño. Con peces de fondo muy activos, la kuhli llega tarde a la comida. Reparte las pastillas en dos o tres puntos para que todas alcancen.',
      ] },
      { title: 'Cuidados de cada semana', text: [
        'Levanta las hojas viejas y aspira por debajo, porque ahí se junta la suciedad que ella toca todo el día. Hazlo por partes para no destruir todos sus refugios a la vez.',
        'Revisa la tapa después de cada limpieza. Es un pez que salta, sobre todo cuando cambia el agua.',
      ] },
    ],
    faqs: [
      { question: '¿Cómo sé si es macho o hembra?', answer: 'La hembra es más gruesa. El macho tiene más grueso el primer radio de las aletas del pecho, algo difícil de ver sin lupa.' },
      { question: '¿Se ha criado en acuario?', answer: 'Solo se conoce algún caso aislado, sin detalles que se puedan repetir.' },
      { question: '¿Es venenosa?', answer: 'No. Solo tiene espinas pequeñas que se enganchan en la red.' },
    ],
    sources: [seriouslyFish('pangio-oblonga', 'Pangio oblonga')],
  },
  otocinclus: {
    lead: 'El otocinclus es un pequeño raspador de algas que no estropea las plantas. Su punto débil son las primeras semanas: casi todos vienen de la naturaleza y muchos llegan sin haber comido durante días. Un acuario recién montado no le sirve.',
    adultSize: 'Hasta 3,5 cm',
    group: 'Seis o más',
    diet: 'Algas, biofilm y verdura escaldada',
    fits: ['Tu acuario lleva meses funcionando y tiene algas.', 'Quieres un limpiador que respete las plantas.', 'Mantienes gambas o peces muy tranquilos.'],
    avoid: ['Acabas de montar el acuario.', 'Tienes peces rápidos que acaban con toda la comida.'],
    sections: [
      { title: 'Las primeras semanas son las difíciles', text: [
        'La mayoría se captura en ríos de Perú, Colombia y Ecuador. En el viaje comen poco y muchos mueren al llegar por hambre, no por una enfermedad.',
        'En la tienda, míralos por debajo cuando se pegan al cristal. El vientre debe verse lleno, no hundido. Pregunta cuánto tiempo llevan allí: es mejor comprar los que ya han pasado dos semanas comiendo.',
      ] },
      { title: 'Un acuario maduro', text: [
        'Come la capa fina de algas y microorganismos que cubre hojas, piedras y cristal. Esa capa tarda en formarse. Cuando limpies, deja sin tocar el cristal del fondo y alguna raíz.',
        'Las algas se acaban. Ofrece calabacín, pepino o espinaca escaldados y obleas de algas. Retira la verdura al día siguiente.',
      ] },
      { title: 'Compañía tranquila', text: [
        'Es tímido y pierde la carrera por la comida. Va bien con tetras pequeños, corydoras pequeñas, cíclidos enanos tranquilos y gambas. En grupo de seis se mueve más y se esconde menos.',
      ] },
      { title: 'Qué especie tienes', text: [
        'Se vende casi siempre como Otocinclus affinis o vittatus, aunque suele ser otra especie. Otocinclus macrospilus tiene una mancha negra grande y redonda en la base de la cola. Para el cuidado diario no cambia nada.',
      ] },
    ],
    faqs: [
      { question: '¿Se come las algas negras?', answer: 'No. Come algas blandas, como la capa marrón de los acuarios jóvenes y la verde fina del cristal.' },
      { question: '¿Puedo tener solo uno?', answer: 'Vive mejor en grupo. Uno solo se esconde y come menos.' },
      { question: '¿Por qué hacer la aclimatación despacio?', answer: 'Porque llega débil. Añade agua del acuario poco a poco durante una hora y deja la luz apagada ese día.' },
    ],
    sources: [seriouslyFish('otocinclus-macrospilus', 'Otocinclus macrospilus')],
  },
  'otocinclus-zebra': {
    lead: 'El otocinclus zebra tiene bandas negras y blancas muy marcadas. Es más caro y delicado que el otocinclus común, y solo tiene sentido en un acuario maduro y con plantas. No es un pez para resolver un problema de algas.',
    adultSize: 'Hasta 4,5 cm',
    group: 'Seis o más',
    diet: 'Algas, biofilm y verdura escaldada',
    fits: ['Ya has mantenido otocinclus comunes con éxito.', 'Tienes un acuario plantado y estable desde hace meses.', 'Puedes hacer una cuarentena.'],
    avoid: ['Es tu primer acuario.', 'Compartiría espacio con peces inquietos o grandes.'],
    sections: [
      { title: 'De un rincón del Perú', text: [
        'Se describió con peces de la zona baja de los ríos Ucayali y Marañón. Vive en afluentes pequeños y orillas lentas, en agua clara y con mucha vegetación.',
        'En casa busca lo mismo: hojas anchas, raíces y una corriente suave. Un filtro de esponja le va muy bien, porque también se cubre de alimento.',
      ] },
      { title: 'Cuarentena con comida', text: [
        'Para este pez, una cuarentena en un acuario vacío y recién limpio es mala idea. Prepara antes un recipiente con piedras y hojas que ya tengan algas. Puedes dejarlas unas semanas junto a una ventana, en agua del acuario.',
        'Durante ese tiempo comprueba dos cosas: que el vientre siga redondo y que raspe superficies varias veces al día.',
      ] },
      { title: 'Cuando pasa hambre', text: [
        'Raspa casi sin parar. Si no encuentra comida se debilita, y a veces picotea la piel de otros peces. No lo tomes como agresividad: es la señal de que falta alimento.',
        'Coloca pastillas de espirulina y calabacín siempre en el mismo lugar. Tardan días en reconocerlos como comida.',
      ] },
      { title: 'Macho y hembra', text: [
        'Los machos son entre medio centímetro y un centímetro más pequeños. Se ha criado en acuario, pero hay pocos datos publicados. Las crías necesitan muchas algas desde el principio.',
      ] },
    ],
    faqs: [
      { question: '¿En qué se diferencia del común?', answer: 'El común tiene una línea oscura a lo largo del cuerpo. El zebra tiene bandas verticales negras y blancas.' },
      { question: '¿Puede vivir con gambas?', answer: 'Sí. Es una de sus mejores compañías, siempre que haya comida para todos.' },
      { question: '¿Es normal que suba a tomar aire?', answer: 'De vez en cuando, sí. Si lo hace a menudo, revisa el oxígeno y el agua.' },
    ],
    sources: [seriouslyFish('otocinclus-cocama', 'Otocinclus cocama')],
  },
  sae: {
    lead: 'El zorro volador siamés, o SAE, es de los pocos peces que comen algas negras en forma de pincel. A cambio crece hasta 15 cm, nada mucho y necesita un acuario grande. No es un limpiador para un acuario pequeño.',
    adultSize: 'Hasta 15 cm',
    group: 'Uno, o seis o más si hay espacio',
    diet: 'Algas, vegetales y poca proteína',
    fits: ['Tienes un acuario plantado de 1,5 m de largo.', 'Luchas con algas negras y ya corregiste la luz y los abonos.', 'Buscas un pez activo y pacífico.'],
    avoid: ['Tu acuario tiene menos de un metro.', 'Lo quieres solo mientras es pequeño.'],
    sections: [
      { title: 'Asegúrate de que es él', text: [
        'Bajo el mismo nombre se venden varias especies casi iguales, sobre todo Crossocheilus langei y C. atrilimes. El auténtico C. oblongus es raro en las tiendas. Todas se cuidan de forma parecida.',
        'Con el que no debes confundirlo es con el falso zorro volador, que tiene aletas de color con bordes blancos, ni con el chupa algas chino, que se pega con la boca como una ventosa. En el SAE la raya negra llega hasta el final de la cola y las aletas son transparentes.',
      ] },
      { title: 'Qué come de verdad', text: [
        'Raspa algas y la capa fina que cubre piedras y raíces. Los jóvenes se comen mejor las algas negras. Si reciben muchas escamas con proteína, dejan de buscarlas.',
        'Como base usa alimento con espirulina, guisantes sin piel, calabacín y espinaca. Dale poca cantidad si quieres que siga trabajando.',
      ] },
      { title: 'Solo o en grupo, pero no en pareja', text: [
        'En grupos pequeños uno acaba persiguiendo a los demás. Seis o más reparten las peleas, y para eso hace falta un acuario de unos 300 litros. Si no lo tienes, uno solo vive tranquilo.',
      ] },
      { title: 'Corriente, apoyo y tapa', text: [
        'Viene de arroyos limpios con piedras y corriente. No flota bien quieto, así que descansa sobre hojas firmes, troncos y rocas. Le gusta el agua con mucho oxígeno y salta: tapa siempre el acuario.',
      ] },
    ],
    faqs: [
      { question: '¿Se come mis plantas?', answer: 'No suele tocar las plantas sanas. Puede mordisquear musgo si pasa hambre.' },
      { question: '¿Por qué pierde la raya negra?', answer: 'La raya se aclara cuando se pelea o se asusta. Si dura varios días, revisa el agua y a sus compañeros.' },
      { question: '¿Se cría en casa?', answer: 'No se conocen crías en acuarios de aficionados. Los de tienda se producen en criaderos.' },
    ],
    sources: [seriouslyFish('crossocheilus-langei', 'Crossocheilus langei'), { label: 'Wikipedia: Siamese algae-eater (en inglés)', href: 'https://en.wikipedia.org/wiki/Siamese_algae-eater' }],
  },
  'falso-zorro-volador': {
    lead: 'El falso zorro volador es vistoso, con una franja dorada y aletas rojas y negras de borde blanco. De joven se esconde, pero al crecer defiende su zona y ataca a peces parecidos. Se tiene uno solo y en un acuario grande.',
    adultSize: 'Hasta 16 cm',
    group: 'Uno solo',
    diet: 'Algas, vegetales y algo de proteína',
    fits: ['Tienes un acuario de 1,2 m o más.', 'Buscas un pez de fondo con carácter.', 'Tus otros peces nadan arriba y son rápidos.'],
    avoid: ['Ya tienes un SAE, un chupa algas chino u otro pez alargado de fondo.', 'Buscas un comedor de algas negras.'],
    sections: [
      { title: 'Cómo reconocerlo', text: [
        'Mira las aletas: son rojizas, con una banda negra y el borde blanco. Encima de la franja oscura lleva otra dorada. El SAE tiene las aletas transparentes y ninguna franja dorada.',
        'El error es común en las tiendas, y tiene consecuencias. Quien quiere un SAE pacífico puede llevarse a casa un pez territorial que además come menos algas.',
      ] },
      { title: 'El dueño del fondo', text: [
        'Cuando madura elige una piedra o una raíz y echa a todo el que se le parece. Suele atacar a otros zorros voladores, a los Garra y al chupa algas chino.',
        'Añádelo el último, cuando los demás ya tengan su sitio. Rompe la vista con troncos y plantas fuertes, como la anubias, para que el pez perseguido pueda desaparecer.',
      ] },
      { title: 'Agua limpia y con movimiento', text: [
        'Vive en ríos y arroyos con arena y piedras de Tailandia, Malasia e Indonesia. Tolera mal los restos acumulados. Necesita un acuario maduro, un filtro con buena corriente y cambios de agua regulares.',
      ] },
      { title: 'Menú', text: [
        'Raspa algas y biofilm, pero eso no le alcanza. Completa con pepino, guisantes y espinaca, un buen alimento seco, y dafnia o artemia de vez en cuando.',
      ] },
    ],
    faqs: [
      { question: '¿Puedo tener dos?', answer: 'Dos es la peor cantidad, porque uno domina al otro. Un grupo pide un acuario muy grande.' },
      { question: '¿Puede vivir con lochas?', answer: 'Las lochas robustas suelen soportarlo. Las pequeñas, como la kuhli, lo pasarían mal.' },
      { question: '¿Cómo sé si es hembra?', answer: 'Las hembras adultas son más gruesas. En los jóvenes no se distingue.' },
    ],
    sources: [seriouslyFish('epalzeorhynchos-kalopterus', 'Epalzeorhynchos kalopterus')],
  },
  'chupa-algas-chino': {
    lead: 'El chupa algas chino se vende pequeño y como limpiador, pero puede llegar a 28 cm y vivir más de 15 años. De adulto se vuelve territorial y puede pegarse al costado de otros peces para comerles la mucosa. No lo recomendamos para un acuario comunitario.',
    adultSize: 'Hasta 28 cm',
    group: 'Uno solo',
    diet: 'Algas, vegetales y algo de proteína',
    fits: ['Tienes más de 300 litros y peces rápidos y fuertes.', 'Conoces su tamaño y su carácter de adulto.'],
    avoid: ['Tienes discos, escalares, goldfish u otros peces lentos y planos.', 'Buscas una solución rápida para las algas.', 'Tu acuario mide menos de 1,5 m.'],
    sections: [
      { title: 'Ni es de China ni es una locha', text: [
        'También se vende como chupa algas de la India. No vive en ninguno de esos dos países, sino en ríos del sudeste asiático. Tampoco es una locha, aunque lo parezca.',
        'La boca es una ventosa con la que se sujeta a las rocas en la corriente. Con ella raspa algas, y con ella se engancha a otros peces.',
      ] },
      { title: 'El cambio al crecer', text: [
        'De joven raspa cristales y no molesta. Con los años come menos algas y defiende su zona contra peces de forma parecida. Los cíclidos y los peces de fondo lentos son los que más riesgo corren.',
        'Una herida redonda o una zona sin escamas en el costado de otro pez es la señal típica. Separa a uno de los dos ese mismo día.',
      ] },
      { title: 'Si ya tienes uno', text: [
        'No lo sueltes en un río. Pregunta en la tienda, en un club de acuariofilia o a alguien con un acuario grande. Mientras tanto, dale espinaca, pepino y guisantes a diario, porque con hambre busca más a sus compañeros.',
        'Necesita agua con mucho oxígeno, corriente media y poca suciedad acumulada.',
      ] },
      { title: 'Alternativas según tus algas', text: [
        'Para la capa marrón o verde fina, un grupo de otocinclus en un acuario maduro. Para algas en un acuario mediano, un ancistrus. Para algas negras en un acuario grande, el SAE. Ninguno sustituye el control de la luz y los cambios de agua.',
      ] },
    ],
    faqs: [
      { question: '¿El dorado es otra especie?', answer: 'No, es una forma dorada de la misma. Desconfía de los de colores muy intensos: pueden estar teñidos, y eso les acorta la vida.' },
      { question: '¿Puede vivir con un ancistrus?', answer: 'Compiten por el mismo espacio y la misma comida. Es mejor no juntarlos.' },
      { question: '¿Crece poco si el acuario es pequeño?', answer: 'Un acuario pequeño no lo mantiene pequeño de forma sana. Lo que hace es enfermarlo.' },
    ],
    sources: [seriouslyFish('gyrinocheilus-aymonieri', 'Gyrinocheilus aymonieri')],
  },
};
