// app/atlas/fishData.ts

export interface Fish {
  id: string;
  title: string;
  scientific: string;
  origin: string;
  popularity: string;
  params: {
    temp: string;
    ph: string;
    gh: string;
  };
  aquarium: string;
  behavior: string;
  compatibility: string;
  engineerTip: string;
  citation?: {
    author: string;
    work: string;
    link: string;
    label: string;
  };
  longDescription: string;
  habitat: string;
  feeding: string;
  image?: string;
}

export const fishDatabase: Fish[] = [
  {
    id: 'guppy',
    title: 'Guppy',
    scientific: 'Poecilia reticulata',
    origin: 'Sudamérica (Venezuela, Barbados)',
    popularity: 'El pez más popular del mundo por su fácil reproducción y colores infinitos. Ideal para iniciarse en la acuariofilia.',
    params: { temp: '22-28°C', ph: '7.0 - 8.0', gh: '10 - 25 dGH' },
    aquarium: 'Mínimo 40 Litros. Requiere vegetación densa (Cola de zorro, Ambulia) para que los alevines puedan esconderse de los adultos.',
    behavior: 'Pacífico, muy activo y de nado superior. Los machos exhiben un comportamiento de cortejo constante hacia las hembras.',
    compatibility: 'Mollys, Platys, Corydoras, Caracoles. Evitar peces que muerdan aletas (como Barbus o Bettas).',
    engineerTip: 'Ratio Crítico 1:3. Matemáticamente, mantener 1 macho por cada 3 hembras reduce el estrés de acoso sobre la hembra en un 66% comparado con un ratio 1:1, aumentando su esperanza de vida.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas (Vol. 1)',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Referencia técnica global'
    },
    longDescription: 'El Guppy es el pez más emblemático de la acuariofilia. Su capacidad de adaptación y su belleza lo han convertido en el favorito de millones. Sin embargo, su verdadera fascinación reside en su genética maleable, que ha permitido a los criadores desarrollar cientos de variedades de colores, formas de aletas y patrones. Es un pez vivíparo, lo que significa que las hembras dan a luz alevines completamente formados, listos para nadar y alimentarse, lo que lo convierte en la especie ideal para observar el ciclo de la vida en casa.',
    habitat: 'Originario de las aguas dulces y ligeramente salobres de Venezuela, Guyana y el Caribe. Prefieren aguas de movimiento lento con abundante vegetación donde puedan refugiarse de los depredadores.',
    feeding: 'Omnívoro y oportunista. En cautiverio aceptan escamas de alta calidad, pero su color y salud mejoran drásticamente si se complementa con comida congelada como Artemia o larva roja y vegetales como espinaca hervida.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766627618/pezguppy_kbotgb.png'
  },
  {
    id: 'molly',
    title: 'Molly',
    scientific: 'Poecilia sphenops',
    origin: 'Centroamérica y México',
    popularity: 'Famosos por la variedad "Black Molly". Son peces vivíparos robustos que se adaptan a diversas condiciones.',
    params: { temp: '24-28°C', ph: '7.5 - 8.5', gh: '15 - 30 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesitan espacio horizontal para nadar. Agradecen acuarios con algas naturales para pastar.',
    behavior: 'Activo y voraz. Puede ser un poco más dominante que el Guppy a la hora de comer.',
    compatibility: 'Guppys, Xiphos, Peces Arcoiris. Pueden convivir en acuarios salobres.',
    engineerTip: 'Osmorregulación: Al ser peces de aguas duras, añadir 1 cucharada de sal marina por cada 40L mejora su capa mucosa y previene hongos.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Estandarización de parámetros'
    },
    longDescription: 'Los Mollys son conocidos por su robustez y su comportamiento activo. El "Black Molly" es la variedad más famosa, pero existen en colores naranja, dálmata y blanco. Son peces extremadamente adaptables que pueden vivir incluso en agua salobre. Su boca está diseñada para pastar algas de los cristales y rocas, lo que los convierte en excelentes aliados para el mantenimiento del acuario.',
    habitat: 'Se encuentran en ríos y estuarios desde el sur de Estados Unidos hasta México. Son comunes en zonas donde el agua dulce se mezcla con el mar, lo que explica su alta tolerancia a la salinidad.',
    feeding: 'Su dieta debe ser rica en materia vegetal. Aunque comen escamas estándar, es vital proporcionarles espirulina o alimentos a base de algas. También disfrutan de pequeños crustáceos.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766631475/pezmolly_vj4u02.png'
  },
  {
    id: 'platy',
    title: 'Platy',
    scientific: 'Xiphophorus maculatus',
    origin: 'México y Belice',
    popularity: 'El pez ideal para el primer acuario. Resistente, pacífico y disponible en múltiples colores (Rojo, Mickey Mouse, Tuxedo).',
    params: { temp: '20-26°C', ph: '7.0 - 8.0', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 60 Litros. Decoración estándar con troncos y rocas no cortantes.',
    behavior: 'Extremadamente pacífico y social. Ocupa la zona media del acuario.',
    compatibility: 'Cola de Espada, Guppys, Tetras tranquilos, Corydoras.',
    engineerTip: 'Seguridad Física: Son saltadores olímpicos ante el estrés. La ecuación es simple: Hueco en la tapa = Pez en el suelo. Asegura un cierre hermético del acuario.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Validación de mantenimiento'
    },
    longDescription: 'El Platy es, sin duda, el pez perfecto para quien se inicia en el hobby. Su naturaleza pacífica y su resistencia ante variaciones menores en la calidad del agua lo hacen ideal. A diferencia de otros peces, el Platy no muestra una timidez excesiva y pasará gran parte del día explorando activamente todos los niveles del acuario, interactuando con sus compañeros de tanque de manera inofensiva.',
    habitat: 'Nativo de la costa vertiente del Atlántico de México, Guatemala y Honduras. Habitan en canales, zanjas y ríos de corriente lenta con vegetación abundante.',
    feeding: 'Comen prácticamente cualquier alimento seco, pero se benefician enormemente de un aporte vegetal constante. Disfrutan picoteando las algas que crecen de forma natural en las rocas y plantas.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766631467/pezplaty_sohkt7.png'
  },
  {
    id: 'zebra',
    title: 'Pez Cebra',
    scientific: 'Danio rerio',
    origin: 'Himalayas (India, Pakistán)',
    popularity: 'Muy usado en ciencia por su genética. Tienen rayas horizontales distintivas y son de nado muy rápido.',
    params: { temp: '18-24°C', ph: '6.5 - 7.5', gh: '5 - 12 dGH' },
    aquarium: 'Mínimo 60 Litros, pero debe ser LARGO (mínimo 60-80cm de frontal) para permitir sus sprints de nado.',
    behavior: 'Cardumen estricto (mínimo 6-8 ejemplares). Hiperactivos de superficie. Si están solos se vuelven tímidos o agresivos.',
    compatibility: 'Cualquier pez pacífico que tolere temperaturas frescas (20-22°C).',
    engineerTip: 'Metabolismo Acelerado: Al ser tan activos, su consumo de oxígeno es alto. Asegura que la salida del filtro rompa la superficie del agua.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Referencia de comportamiento cardumen'
    },
    longDescription: 'El Pez Cebra es el "velocista" del acuario. Su energía es inagotable y su nado en grupo es un espectáculo de coordinación. Más allá de su valor estético, el Danio rerio es un organismo modelo fundamental en la investigación científica mundial, ayudando a entender el desarrollo embrionario y la regeneración de órganos gracias a su transparencia en etapas tempranas.',
    habitat: 'Se distribuyen por la cuenca del Ganges y el Brahmaputra en la India. Viven en una gran variedad de entornos, desde campos de arroz inundados hasta ríos de corriente rápida.',
    feeding: 'Son insectívoros en la naturaleza, atrapando pequeñas presas en la superficie. En el acuario prefieren escamas pequeñas o microgránulos que floten, ya que rara vez bajan al fondo a comer.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766631549/pezcebra_nqosmf.png'
  },
  {
    id: 'swordtail',
    title: 'Pez Cola de Espada',
    scientific: 'Xiphophorus hellerii',
    origin: 'Centroamérica',
    popularity: 'Inconfundible: Los machos desarrollan una extensión en la aleta caudal que parece una espada.',
    params: { temp: '22-28°C', ph: '7.0 - 8.0', gh: '10 - 25 dGH' },
    aquarium: 'Mínimo 100 Litros. Necesitan más espacio que los Platys debido a la territorialidad de los machos.',
    behavior: 'Los machos pueden ser agresivos entre ellos. Mantener solo un macho si el acuario es menor a 200L.',
    compatibility: 'Platys, Mollys. Evitar peces lentos a los que puedan molestar.',
    engineerTip: 'Hibridación Genética: Se cruzan con Platys creando híbridos fértiles. Si quieres mantener la "pureza del código genético", nunca los mezcles en el mismo tanque.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Estudio taxonómico'
    },
    longDescription: 'La majestuosidad del Cola de Espada es innegable. Los machos, con su distintiva extensión caudal, son protectores de su harén y muestran comportamientos sociales complejos. Son más grandes y robustos que sus primos los Platys, lo que los hace adecuados para acuarios comunitarios de mayor tamaño donde puedan lucir sus dotes de nado.',
    habitat: 'Originarios de América Central, desde México hasta Panamá. Prefieren aguas claras y con buena oxigenación, a menudo encontrándose en las zonas más rápidas de los ríos de montaña.',
    feeding: 'Requiere una dieta equilibrada. Las escamas de alta calidad deben alternarse con comida viva o congelada como Daphnia para potenciar el crecimiento de la "espada" en los machos.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766631867/pez_cola_de_espada_hlbzkv.png'
  },
  {
    id: 'cory',
    title: 'Corydoras',
    scientific: 'Corydoras (Paleatus, Panda)',
    origin: 'Sudamérica (Amazonas)',
    popularity: 'El equipo de limpieza por excelencia. Tipos comunes: Pimienta, Panda, Bronce y Albina.',
    params: { temp: '22-26°C', ph: '6.0 - 7.5', gh: 'Blanda a Media' },
    aquarium: 'Mínimo 60 Litros. SUSTRATO DE ARENA FINA OBLIGATORIO para no dañar sus barbillones.',
    behavior: 'Cardumen estricto de fondo (mínimo 6). Respiran aire atmosférico ocasionalmente subiendo a la superficie.',
    compatibility: 'Tetras, Discos, Escalares, Guppys. Prácticamente todos los peces comunitarios.',
    engineerTip: 'Sensores Biológicos: Sus barbillones son extremadamente sensibles. La grava afilada actúa como cuchillas, causando infecciones letales. Usa siempre arena de sílice.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Referencia técnica de mantenimiento'
    },
    longDescription: 'Las Corydoras son el corazón trabajador del acuario. Estos pequeños siluriformes son sociables y pacíficos, dedicando su vida a limpiar el sustrato de restos de comida. Su nado en grupo es sincronizado y encantador. Poseen la capacidad única de respirar aire atmosférico a través de su intestino, por lo que las verás subir rápidamente a la superficie de vez en cuando.',
    habitat: 'Habitan en una vasta zona de Sudamérica, principalmente en la cuenca del Amazonas y ríos de Paraguay. Viven en el fondo de arroyos con corrientes suaves y lechos arenosos.',
    feeding: 'Aunque son "limpiadores", no viven de desechos. Necesitan pastillas de fondo específicas que lleguen al sustrato antes de que otros peces las devoren. La variedad es clave: alterna vegetales con proteínas.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766631875/pez_coridora_q9muy7.png'
  },
  {
    id: 'goldfish',
    title: 'Goldfish',
    scientific: 'Carassius auratus',
    origin: 'Asia Oriental (China)',
    popularity: 'El pez más famoso y maltratado. Son carpas de agua fría, no tropicales.',
    params: { temp: '10-24°C', ph: '7.0 - 8.0', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 40L por pez (Variedades Fancy) o 100L por pez (Cometa). NUNCA en bolas de cristal.',
    behavior: 'Pacíficos, torpes al nadar y comen todo lo que les quepa en la boca. Escarban constantemente el sustrato.',
    compatibility: 'Otros Goldfish, Locha de Dojo. Incompatibles con peces tropicales por temperatura.',
    engineerTip: 'Carga Biológica Masiva: Son "máquinas de amoniaco". Los Goldfish generan mucha carga biológica; sobredimensionar el filtro un 20% es el mínimo obligatorio.',
    citation: {
      author: 'Dr. Herbert R. Axelrod',
      work: 'Atlas of Freshwater Aquarium Fishes',
      link: 'https://en.wikipedia.org/wiki/Herbert_R._Axelrod',
      label: 'Biblia de identificación'
    },
    longDescription: 'El Goldfish es mucho más que un pez de feria; es una especie con siglos de historia y selección en China y Japón. Existen variedades fascinantes como el Oranda, el Ranchu o el Telescopio, cada una con requisitos específicos. Son peces inteligentes que pueden llegar a reconocer a sus dueños y vivir más de 20 años con los cuidados adecuados.',
    habitat: 'Proviene de la carpa común de Asia Central. No existe como tal en libertad en su forma decorativa, pero sus antecesores viven en lagos y ríos de corriente lenta con vegetación densa.',
    feeding: 'Herbívoro predominante. Su sistema digestivo es largo y delicado, por lo que necesitan alimentos ricos en fibra que se hundan para evitar problemas de vejiga natatoria causados por tragar aire.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699063/pezgoldfish_lem4yf.png'
  },
  {
    id: 'ramirezi',
    title: 'Ramirezi (Cíclido Enano)',
    scientific: 'Mikrogeophagus ramirezi',
    origin: 'Colombia y Venezuela (Llanos)',
    popularity: 'Una joya del acuario. Sus colores eléctricos parecen pintados a mano. Son cíclidos pero pacíficos.',
    params: { temp: '26-30°C', ph: '6.0 - 7.0', gh: 'Suave (< 10 dGH)' },
    aquarium: 'Mínimo 60 Litros. Necesitan mucha calidad de agua (cambios frecuentes) y escondites.',
    behavior: 'Territorial pero no agresivo. Forman parejas monógamas muy unidas.',
    compatibility: 'Tetras Cardenal, Corydoras, Discos. Evitar peces muy movidos que los estresen.',
    engineerTip: 'Indicador Biológico: Son muy sensibles a los nitratos. Si pierden color, haz un test de agua inmediatamente; es tu primera señal de alerta temprana.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Validación de parámetros sensibles'
    },
    longDescription: 'El Ramirezi es la elegancia personificada en un cíclido enano. Sus destellos azules y amarillos lo hacen destacar en cualquier acuario plantado. Son conocidos por su comportamiento parental ejemplar, cuidando sus puestas de huevos y alevines con una dedicación asombrosa. Sin embargo, su belleza viene acompañada de una delicadeza extrema ante los cambios químicos del agua.',
    habitat: 'Viven en los Llanos de Venezuela y Colombia, en aguas muy cálidas, ácidas y de color "té" debido a la gran cantidad de taninos de las hojas en descomposición.',
    feeding: 'Micro-depredadores. Prefieren alimentos pequeños y nutritivos. El alimento vivo como el Cyclops o la Artemia recién eclosionada es ideal para potenciar su coloración natural.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699114/pezciclidoramierez_zurpto.png'
  },
  {
    id: 'disco',
    title: 'Pez Disco',
    scientific: 'Symphysodon aequifasciatus',
    origin: 'Amazonas',
    popularity: 'El Rey del Acuario. Planos, redondos y de colores espectaculares. Solo para expertos.',
    params: { temp: '28-31°C', ph: '5.5 - 6.5', gh: 'Muy blanda' },
    aquarium: 'Mínimo 250-300 Litros. Requieren acuarios altos y filtración sobredimensionada.',
    behavior: 'Gregarios (necesitan grupo de 5+). Muy tranquilos y majestuosos al nadar.',
    compatibility: 'Tetras de agua caliente (Cardenales), Corydoras Sterbai. Nunca con peces nerviosos.',
    engineerTip: 'Termodinámica: Al requerir temperaturas tan altas (30°C), el oxígeno disuelto en el agua baja drásticamente. Necesitas oxigenación extra obligatoria.',
    citation: {
      author: 'Heiko Bleher',
      work: "Bleher's Discus (Vol. 1)",
      link: 'http://www.aquapress-bleher.com/',
      label: 'Mayor autoridad mundial en Biotopos'
    },
    longDescription: 'Mantener un banco de Peces Disco es el sueño de todo acuarista avanzado. Son los "Reyes del Amazonas" no solo por su forma circular perfecta, sino por su porte majestuoso. Requieren rutinas de limpieza estrictas y una alimentación de alta calidad. Observar cómo se desplazan pausadamente entre las raíces de un acuario de biotopo es una experiencia zen inigualable.',
    habitat: 'Habitan en las zonas de inundación del río Amazonas, refugiándose entre las ramas caídas de los árboles. El agua en su hábitat es extremadamente clara pero oscura, muy pobre en sales minerales.',
    feeding: 'Carnívoros exigentes. Se alimentan de una mezcla de papillas caseras (corazón de ternera o pavo), pequeños crustáceos y granulados específicos que aporten todas las vitaminas necesarias.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699116/pezdisco_nlgttf.png'
  },
  {
    id: 'ancistrus',
    title: 'Ancistrus (Limpiafondos)',
    scientific: 'Ancistrus sp.',
    origin: 'Sudamérica',
    popularity: 'El mejor comedor de algas. Tienen ventosas en la boca y los machos desarrollan "bigotes" en la cabeza.',
    params: { temp: '23-27°C', ph: '6.5 - 7.5', gh: '5 - 15 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesitan troncos de madera natural para la digestión (celulosa).',
    behavior: 'Nocturnos y pacíficos. Pasan el día pegados a cristales o troncos.',
    compatibility: 'Compatible con el 99% de peces tropicales comunitarios.',
    engineerTip: 'Mito del basurero: No comen "suciedad", comen algas. Si no hay algas, morirán de hambre. Debes darles pastillas de fondo vegetales (calabacín, espirulina).',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Referencia técnica de alimentación'
    },
    longDescription: 'El Ancistrus es el trabajador infatigable. A diferencia del Plecostomus común que crece demasiado, el Ancistrus se mantiene en un tamaño manejable. Son maestros del camuflaje y expertos en erradicar las algas punto verde de los cristales. Sus tentáculos faciales, más prominentes en machos, les dan una apariencia prehistórica fascinante.',
    habitat: 'Ríos y arroyos de aguas rápidas en Sudamérica. Se encuentran pegados a rocas y troncos donde la corriente es fuerte y el oxígeno es abundante.',
    feeding: 'Principalmente herbívoros. Necesitan celulosa de la madera para digerir, por lo que el tronco en el acuario no es opcional. Complementa con rodajas de pepino, calabacín o pastillas de fondo vegetales.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699106/pezancistrus_h9u5pu.png'
  },
  {
    id: 'oscar',
    title: 'Pez Óscar',
    scientific: 'Astronotus ocellatus',
    origin: 'Sudamérica',
    popularity: 'Peces con "personalidad de perro". Reconocen a su dueño y comen de la mano. Crecen mucho.',
    params: { temp: '22-26°C', ph: '6.5 - 7.5', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 300 Litros PARA UN SOLO EJEMPLAR. Crecen hasta 30-35 cm.',
    behavior: 'Depredador inteligente. Comerá cualquier pez que le quepa en la boca.',
    compatibility: 'Otros cíclidos grandes (Severum, Terror Verde) o Plecostomus grandes.',
    engineerTip: 'Fuerza Bruta: Son tan fuertes que pueden romper calentadores de vidrio o mover rocas pesadas. Usa protectores de plástico para el equipo técnico.',
    citation: {
      author: 'Dr. Herbert R. Axelrod',
      work: 'Atlas of Freshwater Aquarium Fishes',
      link: 'https://en.wikipedia.org/wiki/Herbert_R._Axelrod',
      label: 'Estudio de comportamiento de grandes cíclidos'
    },
    longDescription: 'El Pez Óscar es, probablemente, el pez con más "personalidad" que existe. Son capaces de interactuar con sus dueños, jugar con objetos en el acuario e incluso mostrar estados de ánimo. Su inteligencia es comparable a la de algunos mamíferos pequeños. Sin embargo, su gran tamaño y su fuerza requieren un compromiso de mantenimiento y un acuario muy bien estructurado.',
    habitat: 'Cuencas del Amazonas y el Orinoco. Habitan en los márgenes de los ríos, donde el agua es más tranquila y hay abundantes raíces y troncos donde esconderse para acechar a sus presas.',
    feeding: 'Depredadores voraces. En el acuario aceptan pellets grandes, pero disfrutan de pescados blancos troceados, gambas y ocasionalmente insectos como grillos para mantener su instinto cazador.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699111/pezoscar_gic9ye.png'
  },
  {
    id: 'kuhli',
    title: 'Locha Kuhli',
    scientific: 'Pangio kuhlii',
    origin: 'Sudeste Asiático',
    popularity: 'Parecen pequeñas serpientes o anguilas rayadas. Son fascinantes de ver reptando por el fondo.',
    params: { temp: '24-30°C', ph: '5.5 - 7.0', gh: 'Suave' },
    aquarium: 'Mínimo 60 Litros. SUSTRATO DE ARENA obligatoria para que puedan enterrarse.',
    behavior: 'Nocturnos y tímidos. Deben vivir en grupos de 3 a 5 para sentirse seguros.',
    compatibility: 'Gambas, Rasboras, Bettas. Totalmente pacíficos.',
    engineerTip: 'Riesgo de Fuga: Son maestros del escape. Pueden meterse por las ranuras del filtro. Cubre la entrada del filtro con una malla fina o esponja.',
    citation: {
      author: 'Hans A. Baensch',
      work: 'Baensch Aquarium Atlas',
      link: 'https://de.wikipedia.org/wiki/Hans_A._Baensch',
      label: 'Guía de seguridad para especies de fondo'
    },
    longDescription: 'La Locha Kuhli es una de las criaturas más peculiares que puedes mantener. Con su cuerpo alargado y anguiliforme, pasa la mayor parte del tiempo explorando los recovecos del sustrato. Son peces tímidos y crepusculares que alcanzan su máximo esplendor cuando se mantienen en grupos, perdiendo el miedo y mostrando comportamientos sociales fascinantes.',
    habitat: 'Nativo del Sudeste Asiático (Java, Sumatra, Malasia). Habitan en lechos de ríos arenosos y zonas de bosque inundado con mucha hojarasca que acidifica ligeramente el agua.',
    feeding: 'Comedor de fondo por excelencia. Buscan restos de comida que otros peces pasan por alto, pero necesitan su propia ración de pastillas de fondo ricas en proteínas y ocasionalmente Artemia viva o congelada.',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766699151/pezLocha_Kuhli_s8kytx.png'
  },
  {
    id: 'neon-tetra',
    title: 'Tetra Neón',
    scientific: 'Paracheirodon innesi',
    origin: 'Amazonas (Perú, Colombia, Brasil)',
    popularity: 'El pez de cardumen más icónico del mundo por sus colores eléctricos.',
    params: { temp: '20-25°C', ph: '5.0 - 7.0', gh: '1 - 10 dGH' },
    aquarium: 'Mínimo 60 Litros. Prefieren acuarios maduros con muchas plantas y luz tenue.',
    behavior: 'Pacífico y gregario. Deben vivir en grupos de al menos 10 para lucir su comportamiento natural.',
    compatibility: 'Otros Tetras, Corydoras, Gambas, Cíclidos enanos.',
    engineerTip: 'Contraste Cromático: Para resaltar su franja azul neón, usa un sustrato negro y luz actínica suave. Esto reduce su estrés visual y potencia su sistema inmune.',
    citation: {
      author: "Myers, 1936",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/10691",
      label: "Taxonomía & Distribución"
    },
    longDescription: 'El Tetra Neón es un pequeño carácido que ha definido la estética del acuario plantado moderno. Su cuerpo presenta una franja azul eléctrica iridiscente y una franja roja intensa que llega hasta la mitad del cuerpo. Son peces pacíficos que, en cardúmenes grandes, crean un efecto visual de movimiento sincronizado inigualable.',
    habitat: 'Arroyos de agua negra (Blackwater) con baja conductividad y alta concentración de taninos.',
    feeding: 'Omnívoro. Escamas finas, micro-gránulos y alimento vivo como daphnia.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706000/peztetraneon_jzxfv0.png"
  },
  {
    id: 'borrachito',
    title: 'Tetra Borrachito',
    scientific: 'Hemigrammus rhodostomus',
    origin: 'Cuenca del Orinoco y Amazonas',
    popularity: 'Famoso por ser el mejor pez de cardumen para "aquascaping".',
    params: { temp: '24-28°C', ph: '5.5 - 7.0', gh: '2 - 10 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesitan espacio largo para nadar.',
    behavior: 'Cardumen extremadamente compacto. Son excelentes nadadores.',
    compatibility: 'Discos, Escalares, otros Tetras y peces pacíficos.',
    engineerTip: 'Bioindicador: La intensidad del rojo en su cabeza es proporcional a la calidad del agua. Si el rojo palidece, es señal de nitritos o estrés térmico.',
    citation: {
      author: "Günther, 1864",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/10668",
      label: "Taxonomía & Biología"
    },
    longDescription: 'El Borrachito destaca por su cabeza roja intensa y su cola con rayas blancas y negras. Es uno de los pocos peces que mantiene una formación de cardumen apretada incluso sin depredadores presentes, lo que lo hace ideal para acuarios de exhibición.',
    habitat: 'Ríos de aguas blandas y claras, a menudo cerca de raíces sumergidas.',
    feeding: 'Omnívoro voraz. Acepta todo tipo de alimento comercial fino.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706000/peztetraborrachito_dvhvi0.png"
  },
  {
    id: 'arlequin',
    title: 'Rasbora Arlequín',
    scientific: 'Trigonostigma heteromorpha',
    origin: 'Sudeste Asiático (Malasia, Tailandia)',
    popularity: 'Reconocible por su "cuña" negra triangular y tonos cobrizos.',
    params: { temp: '22-27°C', ph: '5.0 - 7.0', gh: '5 - 12 dGH' },
    aquarium: 'Mínimo 60 Litros. Mejor en acuarios bien plantados.',
    behavior: 'Pacífico, sociable y de nado en zona media.',
    compatibility: 'Gouramis, Tetras, Corydoras y peces de fondo.',
    engineerTip: 'Reproducción Inversa: A diferencia de otros ciprínidos, desovan pegando huevos en el envés de hojas anchas (como Cryptocorynes).',
    citation: {
      author: "Duncker, 1904",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/6157",
      label: "Taxonomía & Datos Generales"
    },
    longDescription: 'La Rasbora Arlequín es un pez robusto y longevo. Su coloración cobriza se intensifica con una dieta variada y agua de buena calidad. Es el acompañante perfecto para acuarios tipo biotopo asiático.',
    habitat: 'Arroyos forestales de turba, con aguas muy blandas y ácidas.',
    feeding: 'Omnívoro. Prefiere comida pequeña que flote o tarde en bajar.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706439/pezRasbora_Arlequ%C3%ADn_oor85i.png"
  },
  {
    id: 'barbo-tigre',
    title: 'Barbo Tigre',
    scientific: 'Puntigrus tetrazona',
    origin: 'Sumatra y Borneo',
    popularity: 'Activo, rayado y con mucha energía.',
    params: { temp: '20-26°C', ph: '6.0 - 8.0', gh: '5 - 19 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesita espacio abierto para nadar.',
    behavior: 'Semigresivo si son pocos. Debe vivir en grupos de 8+ para centrar su energía en el cardumen.',
    compatibility: 'Danio cebra, Bocias, Cíclidos robustos. Evitar peces de aletas largas.',
    engineerTip: 'Jerarquía: Su comportamiento de "mordisqueo" se anula en grupos grandes, donde establecen un orden interno sin molestar a otros.',
    citation: {
      author: "Bleeker, 1855",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/4766",
      label: "Taxonomía & Distribución"
    },
    longDescription: 'El Barbo Tigre es un pez lleno de vitalidad. Sus cuatro franjas negras sobre cuerpo naranja lo hacen inconfundible. Es excelente para dar vida a acuarios grandes con peces de carácter similar.',
    habitat: 'Ríos de corriente moderada con sustrato de arena y piedras.',
    feeding: 'Muy voraz. Omnívoro que acepta cualquier tipo de alimento seco o vivo.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706682/pezBarbo_Tigre_nqjq32.png"
  },
  {
    id: 'betta',
    title: 'Betta Splendens',
    scientific: 'Betta splendens',
    origin: 'Tailandia (Mekong)',
    popularity: 'El rey de los colores y aletas majestuosas.',
    params: { temp: '24-30°C', ph: '6.0 - 7.5', gh: '5 - 15 dGH' },
    aquarium: 'Mínimo 20 Litros. Filtro de flujo suave obligatorio.',
    behavior: 'Territorial con otros machos. Puede convivir con algunas especies en tanques grandes.',
    compatibility: 'Caracoles, Gambas (con cuidado), Corydoras.',
    engineerTip: 'Órgano Laberinto: Pueden respirar aire atmosférico. Es vital que el aire sobre el agua esté a la misma temperatura que el agua para evitar neumonías.',
    citation: {
      author: "Regan, 1910",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/4778",
      label: "Taxonomía & Comportamiento"
    },
    longDescription: 'El Betta es un pez inteligente capaz de reconocer a su dueño. Criado por siglos en Asia, hoy existen variedades infinitas de colores y formas de cola. Es el pez perfecto para un escritorio o espacios pequeños bien cuidados.',
    habitat: 'Arrozales y aguas estancadas de Tailandia y Camboya.',
    feeding: 'Carnívoro. Requiere pellets específicos altos en proteína y comida viva.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706766/pezbetta_blvsvx.png"
  },
  {
    id: 'escalar',
    title: 'Pez Ángel / Escalar',
    scientific: 'Pterophyllum scalare',
    origin: 'Amazonas',
    popularity: 'La elegancia vertical. Forma de flecha única.',
    params: { temp: '24-30°C', ph: '6.0 - 7.5', gh: '3 - 10 dGH' },
    aquarium: 'Mínimo 150 Litros. Muy importante la altura del acuario (>50cm).',
    behavior: 'Cíclido semi-agresivo. Depredador de peces muy pequeños.',
    compatibility: 'Corydoras, Tetras grandes (Borrachitos), Discos.',
    engineerTip: 'Formación de Parejas: Al llegar a la madurez eligen pareja para toda la vida. Se vuelven muy territoriales durante la puesta de huevos.',
    citation: {
      author: "Schultze, 1823",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/4717",
      label: "Taxonomía & Ecología"
    },
    longDescription: 'El Escalar es una joya amazónica. Su cuerpo comprimido lateralmente le permite nadar entre las raíces y plantas densas sin esfuerzo. Son peces muy sociales que interactúan activamente con su entorno.',
    habitat: 'Zonas de aguas tranquilas, ricas en vegetación y raíces sumergidas.',
    feeding: 'Omnívoro exigente. Necesita variedad entre escamas, granulado y congelado.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706379/pez_%C3%81ngel_-_Escalar_yvoawr.png"
  },
  {
    id: 'gourami-perla',
    title: 'Gourami Perla',
    scientific: 'Trichopodus leerii',
    origin: 'Tailandia y Malasia',
    popularity: 'Pacífico y cubierto de "perlas" blancas en su cuerpo.',
    params: { temp: '24-28°C', ph: '5.5 - 7.5', gh: '2 - 15 dGH' },
    aquarium: 'Mínimo 100 Litros. Prefieren mucha vegetación superficial.',
    behavior: 'Muy tranquilo y tímido. Usa sus aletas pélvicas como tentáculos para explorar.',
    compatibility: 'Casi cualquier pez comunitario pacífico.',
    engineerTip: 'Nidos de Burbujas: El macho construye nidos de burbujas en la superficie entre las plantas flotantes para cuidar los huevos.',
    citation: {
      author: "Bleeker, 1852",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/4701",
      label: "Taxonomía & Datos Generales"
    },
    longDescription: 'El Gourami Perla es uno de los peces más hermosos y pacíficos que se pueden mantener. Los machos adultos desarrollan una garganta naranja intenso. Son ideales para acuarios comunitarios tranquilos.',
    habitat: 'Pantanos de tierras bajas cerca del mar con aguas ácidas.',
    feeding: 'Omnívoro. Acepta escamas, pero su color brilla más con comida viva.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766706913/pez_Gourami_Perla_f6qkb7.png"
  },
  {
    id: 'killi-payaso',
    title: 'Killi Payaso',
    scientific: 'Epiplatys annulatus',
    origin: 'África Occidental',
    popularity: 'Un nano-pez espectacular con rayas tipo "abeja" y cola colorida.',
    params: { temp: '23-27°C', ph: '4.0 - 7.0', gh: '1 - 5 dGH' },
    aquarium: 'Mínimo 20 Litros. Imprescindible tapa (son excelentes saltadores).',
    behavior: 'Viven estrictamente en la superficie del agua.',
    compatibility: 'Gambas, Boraras, Corydoras pigmeas.',
    engineerTip: 'Estratificación: Ocupan los primeros 2 cm del acuario. Asegúrate de tener plantas flotantes para que se sientan seguros bajo la luz.',
    citation: {
      author: "Boulenger, 1915",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/9942",
      label: "Taxonomía & Distribución"
    },
    longDescription: 'Este es un killi "no anual", lo que significa que vive varios años. Es perfecto para aquariums plantados pequeños donde se puede observar su nado sutil en la superficie.',
    habitat: 'Pequeños arroyos y pantanos costeros de selva.',
    feeding: 'Micropredador. Prefiere comida viva pequeña como moscas de la fruta.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766705998/pezkilli_payaso_rcu78o.png"
  },
  {
    id: 'pez-hacha',
    title: 'Pez Hacha Mármol',
    scientific: 'Carnegiella strigata',
    origin: 'Amazonas',
    popularity: 'Su cuerpo en forma de hacha le permite saltar distancias largas.',
    params: { temp: '24-28°C', ph: '5.5 - 7.5', gh: '2 - 12 dGH' },
    aquarium: 'Mínimo 80 Litros. Gran superficie de nado y tapa hermética.',
    behavior: 'Pez de cardumen estricto que nunca baja del nivel superior.',
    compatibility: 'Corydoras, Tetras de zona media, Cíclidos enanos.',
    engineerTip: 'Vuelo Propulsado: Es el único pez que usa sus aletas pectorales como "alas" para batir y propulsarse fuera del agua.',
    citation: {
      author: "Ahl, 1924",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/10688",
      label: "Taxonomía & Distribución"
    },
    longDescription: 'El Pez Hacha Mármol tiene un patrón laberíntico de colores que lo camufla perfectamente desde arriba. Son peces nerviosos pero fascinantes para completar un acuario comunitario.',
    habitat: 'Arroyos sombreados de selva con mucha vegetación flotante.',
    feeding: 'Carnívoro de superficie. Insectos pequeños y escamas flotantes.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766705992/pez_hacha_lene9i.png"
  },
  {
    id: 'ciclido-limon',
    title: 'Cíclido Limón',
    scientific: 'Labidochromis caeruleus',
    origin: 'Lago Malawi (África)',
    popularity: 'El Mbuna más popular por su color amarillo eléctrico y "buen carácter".',
    params: { temp: '23-28°C', ph: '7.5 - 8.5', gh: '10 - 25 dGH' },
    aquarium: 'Mínimo 200 Litros. Decoración con muchas rocas y huecos.',
    behavior: 'Territorial como todo cíclido, pero de los más pacíficos de su lago.',
    compatibility: 'Otros Cíclidos africanos del Malawi.',
    engineerTip: 'Alcalinidad: Requieren pH alto. El uso de arena de coral o rocas calizas ayuda a mantener los parámetros estables.',
    citation: {
      author: "Fryer, 1956",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/2304",
      label: "Taxonomía & Distribución"
    },
    longDescription: 'El "Yellow Lab" es inconfundible. Su color amarillo brillante es el mismo tanto para machos como hembras. Son incubadores bucales: la madre protege a sus crías dentro de su boca durante semanas.',
    habitat: 'Zonas rocosas profundas del lago Malawi.',
    feeding: 'Omnívoro. Necesita aporte vegetal (espirulina) y crustáceos pequeños.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766705993/pez_C%C3%ADclido_Lim%C3%B3n_pp0xjb.png"
  },
  {
    id: 'cherry',
    title: 'Gamba Red Cherry',
    scientific: 'Neocaridina davidi',
    origin: 'Taiwán',
    popularity: 'La favorita para empezar con caridinas por su resistencia y color.',
    params: { temp: '18-28°C', ph: '6.5 - 7.5', gh: '6 - 14 dGH' },
    aquarium: 'Mínimo 10 Litros. Muy seguras en nano-acuarios.',
    behavior: 'Pacífica y trabajadora. Pasa el día pastando algas y restos.',
    compatibility: 'Rasboras pequeñas, Otocinclus, Corydoras pigmeas.',
    engineerTip: 'Muda: Necesitan minerales en el agua para formar su nuevo exoesqueleto. Los cambios de agua demasiado bruscos pueden forzar mudas prematuras.',
    citation: {
      author: "Bouvier, 1904",
      work: "SeaLifeBase",
      link: "https://www.sealifebase.ca/summary/Neocaridina-davidi.html",
      label: "Taxonomía & Biología"
    },
    longDescription: 'La Red Cherry es la "limpiadora" joya. Su color rojo intenso las hace fáciles de ver entre el musgo verde. Son excelentes para controlar pequeñas algas y mantener el acuario impecable.',
    habitat: 'Arroyos y lagunas con mucha vegetación sumergida.',
    feeding: 'Detritívora. Come algas, biofilm y cualquier resto de comida.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766705987/gamba_red_cherry_d124pp.png"
  },
  {
    id: 'otocinclus',
    title: 'Otocinclus',
    scientific: 'Otocinclus macrospilus',
    origin: 'Sudamérica (Amazonas)',
    popularity: 'El mejor comedor de algas diatomeas del mundo.',
    params: { temp: '21-25°C', ph: '6.0 - 7.5', gh: '2 - 15 dGH' },
    aquarium: 'Mínimo 40 Litros. Debe estar maduro (con algas naturales).',
    behavior: 'Pacífico, tímido y muy activo buscando algas.',
    compatibility: 'Absolutamente todos los peces comunitarios y gambas.',
    engineerTip: 'Alimentación Crítica: En acuarios impecables pueden morir de hambre. Suplementa con rodajas de calabacín hervido si ves que su vientre no está redondeado.',
    citation: {
      author: "Eigenmann & Allen, 1942",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/50921",
      label: "Taxonomía & Datos Generales"
    },
    longDescription: 'El "Oto" es un loricárido enano. A diferencia de los plecos, no daña las plantas y llega a rincones imposibles. Es un pez gregario que se siente mejor en grupos de 4-6.',
    habitat: 'Márgenes de ríos con mucha vegetación y luz donde crecen algas.',
    feeding: 'Herbívoro estricto. Algas y biofilm.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766707211/pez_otocinclus_nageke.png"
  },
  {
    id: 'sae',
    title: 'Zorro Volador Siamés (SAE)',
    scientific: 'Crossocheilus oblongus',
    origin: 'Sudeste Asiático',
    popularity: 'Especialista en alga pincel negra y alga filamentosa.',
    params: { temp: '24-26°C', ph: '6.0 - 7.5', gh: '5 - 20 dGH' },
    aquarium: 'Mínimo 100 Litros. Muy activos nadando.',
    behavior: 'Pacifico, pero puede ser territorial con su propia especie si no hay espacio.',
    compatibility: 'Comunitario en general. Excelente para acuarios plantados.',
    engineerTip: 'Identificación: El verdadero SAE tiene la línea negra cruzando hasta el final de la aleta caudal. Los "Falsos SAE" son agresivos.',
    citation: {
      author: "Kuhl & van Hasselt, 1823",
      work: "FishBase",
      link: "https://www.fishbase.se/summary/12059",
      label: "Taxonomía & Ecología"
    },
    longDescription: 'El SAE es una herramienta biológica indispensable para los entusiastas de las plantas. Son peces incansables que mantienen el equilibrio del ecosistema atacando algas que otros peces ignoran.',
    habitat: 'Ríos de corriente rápida con sustratos rocosos.',
    feeding: 'Herbívoro principalmente, pero acepta proteína ocasional.',
    image: "https://res.cloudinary.com/duzblxx5e/image/upload/v1766707508/pez_Zorro_Volador_Siam%C3%A9s_bsrsla.png"
  }
];