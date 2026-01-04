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
  difficulty: 'Fácil' | 'Intermedio' | 'Experto';
  category: string;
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
    longDescription: 'El Guppy es, sin duda, el espécimen más emblemático de la acuariofilia moderna. Su historia en el hobby se remonta a mediados del siglo XIX, cuando Robert John Lechmere Guppy envió los primeros ejemplares desde Trinidad al Museo Británico. Desde entonces, su evolución en cautiverio ha sido asombrosa. Biológicamente, pertenecen a la familia Poeciliidae y son conocidos por su dimorfismo sexual extremo: los machos son una explosión de color y formas, mientras que las hembras mantienen un tono grisáceo más discreto para camuflarse en la naturaleza. \n\nSu verdadera fascinación para el acuarista avanzado reside en su genética maleable. Los criadores han logrado estandarizar variedades con colas de abanico, espada doble, lira y corona, además de patrones como el "Snake Skin" o el "Tuxedo". Como especie vivípara, el Guppy permite observar el ciclo reproductivo de forma casi inmediata; los alevines nacen completamente formados después de una gestación de 28 días. Sin embargo, esta facilidad de cría es un arma de doble filo: la superpoblación es un riesgo constante que puede colapsar el sistema de filtración si no se gestiona correctamente. \n\nEn cuanto a su mantenimiento técnico, aunque se consideran "peces para principiantes", requieren una química del agua específica para prosperar a largo plazo. Prefieren aguas duras y alcalinas; una dureza general (GH) baja puede provocar debilidad crónica y colapso de las aletas. Además, su metabolismo rápido exige una alimentación rica en proteínas y carotenos para mantener la intensidad de sus pigmentos. Son peces curiosos que explorarán cada rincón del acuario, interactuando constantemente entre ellos en una jerarquía social basada en la exhibición visual de los machos.',
    habitat: 'Originario de las aguas dulces y ligeramente salobres de Venezuela, Guyana y el Caribe. Prefieren aguas de movimiento lento con abundante vegetación donde puedan refugiarse de los depredadores.',
    feeding: 'Omnívoro y oportunista. En cautiverio aceptan escamas de alta calidad, pero su color y salud mejoran drásticamente si se complementa con comida congelada como Artemia o larva roja y vegetales como espinaca hervida.',
    difficulty: 'Fácil',
    category: 'Vivíparos',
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
    longDescription: 'Los Mollys representan la robustez y la versatilidad en el acuario comunitario. Pertenecientes al género Poecilia, al igual que los guppys, los mollys han evolucionado para colonizar una variedad asombrosa de hábitats, desde manantiales cristalinos en México hasta estuarios de agua salobre e incluso zonas costeras marinas en el Caribe. Esta increíble plasticidad fisiológica es lo que los hace tan resistentes en cautiverio, pero también dictamina sus necesidades específicas: los mollys son peces de "aguas duras" por excelencia. Un error técnico común es mantenerlos en aguas muy blandas y ácidas, lo que debilita su capa mucosa y los hace propensos a la enfermedad del punto blanco o afecciones fúngicas.\n\nFísicamente, su anatomía destaca por una boca orientada hacia arriba, equipada con pequeñísimos dientes que actúan como rastrillos. Esto los convierte en uno de los mejores comedores de algas biológicos que podemos introducir en un acuario. Pasan gran parte del día "pastando" en las superficies, ayudando a controlar la proliferación de algas verdes. En términos de variedades, el "Black Molly" es la forma melánica más popular, pero las variedades de "Aleta de Velo" (Sailfin) son las más espectaculares, con machos que despliegan una aleta dorsal masiva durante el cortejo para impresionar a las hembras. \n\nSocialmente, son más dominantes y activos que otros pecílidos. Requieren espacio horizontal para nadar y un grupo social estable para evitar el estrés. Un dato biológico fascinante es su capacidad de "superfetación", donde las hembras pueden almacenar esperma de un solo encuentro con un macho y realizar múltiples partos (hasta 4 o 5) de forma independiente en los meses siguientes. Esto asegura la supervivencia de la especie incluso en condiciones donde los machos escasean.',
    habitat: 'Se encuentran en ríos y estuarios desde el sur de Estados Unidos hasta México. Son comunes en zonas donde el agua dulce se mezcla con el mar, lo que explica su alta tolerancia a la salinidad.',
    feeding: 'Su dieta debe ser rica en materia vegetal. Aunque comen escamas estándar, es vital proporcionarles espirulina o alimentos a base de algas. También disfrutan de pequeños crustáceos.',
    difficulty: 'Fácil',
    category: 'Vivíparos',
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
    longDescription: 'El Platy es la personificación de la docilidad y el color en el acuario. Históricamente, el género Xiphophorus (que incluye a platys y colas de espada) ha sido fundamental para entender la genética de la pigmentación en vertebrados. En el acuario, el Platy destaca por su cuerpo compacto y su capacidad de convivir pacíficamente con casi cualquier especie de temperamento similar. A diferencia de los mollys, los platys no suelen mostrar comportamientos territoriales agresivos, lo que los hace ideales para tanques comunitarios de tamaño medio.\n\nLa cría selectiva ha producido una paleta de colores casi infinita: desde el rojo sólido vibrante hasta el "Mickey Mouse" (llamado así por las tres manchas negras en su cola que imitan la silueta de Disney) y el "Tuxedo" de cuerpo bicolor. Biológicamente, son peces resistentes que toleran un rango de temperatura más amplio que muchos otros peces tropicales, sintiéndose cómodos incluso a 20°C. Esta característica los hace adecuados para acuarios que no tienen una estabilidad térmica perfecta. \n\nPara el mantenimiento a largo plazo, el acuarista debe considerar su necesidad de materia vegetal. En la naturaleza, los platys pasan horas buscando pequeños insectos y algas entre la vegetación densa. En cautiverio, un acuario rico en plantas naturales (como Helecho de Java o Anubias) no solo les proporciona el refugio necesario para sentirse seguros, sino que también ofrece superficies para su comportamiento natural de búsqueda de alimento. Su nado es pausado pero constante, explorando principalmente la zona media y superior de la columna de agua. Son peces sociables que, aunque no forman cardúmenes estrictos, disfrutan de la interacción con miembros de su especie, mostrando una curiosidad innata que los hace interactuar rápidamente con su cuidador a la hora de la alimentación.',
    habitat: 'Nativo de la costa vertiente del Atlántico de México, Guatemala y Honduras. Habitan en canales, zanjas y ríos de corriente lenta con vegetación abundante.',
    feeding: 'Comen prácticamente cualquier alimento seco, pero se benefician enormemente de un aporte vegetal constante. Disfrutan picoteando las algas que crecen de forma natural en las rocas y plantas.',
    difficulty: 'Fácil',
    category: 'Vivíparos',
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
    longDescription: 'El Pez Cebra es el "atleta" indiscutible del acuario. Su energía es desbordante y su nado es tan rápido que a menudo parece un rayo plateado cruzando el tanque. Biológicamente, el Danio rerio es uno de los organismos modelo más importantes de la ciencia moderna; compartimos el 70% de nuestros genes con ellos, y su capacidad de regenerar el corazón y las aletas es objeto de estudio constante para la medicina humana. En el acuario, esta vitalidad se traduce en una necesidad imperativa de espacio horizontal para nadar aceleradamente.\n\nEs un pez de cardumen estricto. Mantener menos de 6 u 8 ejemplares es una receta para el estrés: los cebras solitarios suelen volverse tímidos o, paradójicamente, agresivos e irritables. Cuando están en un grupo adecuado, establecen una jerarquía dinámica donde se persiguen constantemente en una danza de vitalidad. Esta actividad frenética exige una oxigenación del agua superior a la media; el acuarista debe asegurar que la salida de su filtro agite vigorosamente la superficie para garantizar el intercambio gaseoso. \n\nFísicamente, se caracterizan por sus cinco rayas horizontales negras u oscuras que recorren todo su cuerpo lateral, incluyendo la aleta caudal. Son peces de "aguas frescas", lo que significa que prosperan mejor en temperaturas de 18-24°C, lo que los hace ideales para acuarios compartidos con Goldfish o en hogares que no mantienen la calefacción muy alta. Un detalle técnico avanzado es su visión: poseen una agudeza visual excelente para detectar insectos que caen a la superficie del agua. Por ello, la decoración del acuario debe dejar la zona superior lo más despejada posible, permitiendo sus sprints de nado y su comportamiento natural de caza en superficie.',
    habitat: 'Se distribuyen por la cuenca del Ganges y el Brahmaputra en la India. Viven en una gran variedad de entornos, desde campos de arroz inundados hasta ríos de corriente rápida.',
    feeding: 'Son insectívoros en la naturaleza, atrapando pequeñas presas en la superficie. En el acuario prefieren escamas pequeñas o microgránulos que floten, ya que rara vez bajan al fondo a comer.',
    difficulty: 'Fácil',
    category: 'Ciprínidos',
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
    longDescription: 'El Pez Cola de Espada es uno de los especímenes más majestuosos y dinámicos que un acuarista puede mantener. Su característica más distintiva, la extensión de los radios inferiores de la aleta caudal en los machos (la "espada"), no es solo un adorno estético; es un bio-indicador de su salud, estatus social y madurez sexual. Biológicamente, el Xiphophorus hellerii es un nadador potente y veloz, adaptado a arroyos de montaña con corrientes significativas en su Centroamérica natal. Esta herencia evolutiva dictamina que en cautiverio necesiten acuarios con una longitud mínima de un metro para que puedan desplegar sus dotes atléticas sin estrés.\n\nEn cuanto a su comportamiento, los machos de Cola de Espada son conocidos por su marcada territorialidad y jerarquía. En espacios reducidos, un macho dominante puede acosar sin descanso a otros machos o incluso a hembras, por lo que la gestión del espacio y el ratio de sexos (1 macho por cada 3-4 hembras) es vital para el equilibrio del ecosistema. Un dato técnico fascinante es su capacidad de hibridación: en el acuario pueden cruzarse fácilmente con los Platys, lo que ha dado lugar a una explosión de variedades comerciales de colores sólidos, patrones salpicados y aletas de velo, aunque esto debe evitarse si se busca mantener la pureza biológica de la especie.\n\nFisiológicamente, son peces robustos pero que requieren una calidad de agua impecable para evitar la erosión de la "espada" y enfermedades bacterianas. Prefieren aguas moderadamente duras y alcalinas, con una temperatura que simule su entorno tropical. Su curiosidad innata y su porte erguido los convierten en el centro de atención de cualquier acuario comunitario grande. Además, son peces que interactúan activamente con la vegetación, buscando constantemente micro-organismos y algas, por lo que un acuario plantado con especies de hojas resistentes no solo les proporciona refugio, sino que fomenta su comportamiento natural de forrajeo.',
    habitat: 'Originarios de América Central, desde México hasta Panamá. Prefieren aguas claras y con buena oxigenación, a menudo encontrándose en las zonas más rápidas de los ríos de montaña.',
    feeding: 'Requiere una dieta equilibrada. Las escamas de alta calidad deben alternarse con comida viva o congelada como Daphnia para potenciar el crecimiento de la "espada" en los machos.',
    difficulty: 'Fácil',
    category: 'Vivíparos',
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
    longDescription: 'Las Corydoras son, sin lugar a dudas, los "ingenieros de mantenimiento" más queridos del acuario de agua dulce. Estos pequeños siluriformes sudamericanos han desarrollado una serie de adaptaciones biológicas fascinantes para la vida en el lecho de los ríos amazónicos. La más notable es su capacidad de respirar aire atmosférico; mediante un proceso de asimilación intestinal, las verás subir rápidamente a la superficie para tomar una bocanada de aire y volver al fondo, lo que les permite sobrevivir en aguas con muy bajo contenido de oxígeno. Otra característica técnica esencial es su "armadura": a diferencia de otros peces, no tienen escamas tradicionales, sino placas óseas solapadas que las protegen de los depredadores.\n\nEl acuarista debe entender que las Corydoras son animales profundamente sociales. Mantener un ejemplar solo es condenarlo a una vida de timidez y estrés inmunológico. En un cardumen de al menos 6 individuos de la misma especie, las Corydoras muestran una danza coordinada y pacífica, recorriendo el sustrato en busca de restos de alimento. Aquí reside un punto técnico crítico: sus barbillones. Estos órganos sensoriales son extremadamente delicados y vitales para su supervivencia. Un sustrato de grava afilada actuará como una "cama de cuchillas", amputando sus barbillones y causando infecciones bacterianas letales. Por ello, la arena de sílice fina es el único sustrato técnicamente aceptable para ellas.\n\nAunque a menudo se les etiqueta como "limpiadoras", es un error técnico tratarlas como basureros biológicos. No comen excrementos; necesitan una dieta nutritiva de alta calidad que llegue al fondo, como pastillas específicas de hundimiento rápido ricas en proteína animal y vegetal. Su mantenimiento adecuado garantiza un pez longevo, resistente y lleno de personalidad que aporta un dinamismo inigualable a la zona inferior del tanque, manteniendo el sustrato aireado y libre de comida en descomposición.',
    habitat: 'Habitan en una vasta zona de Sudamérica, principalmente en la cuenca del Amazonas y ríos de Paraguay. Viven en el fondo de arroyos con corrientes suaves y lechos arenosos.',
    feeding: 'Aunque son "limpiadores", no viven de desechos. Necesitan pastillas de fondo específicas que lleguen al sustrato antes de que otros peces las devoren. La variedad es clave: alterna vegetales con proteínas.',
    difficulty: 'Fácil',
    category: 'Siluriformes',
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
    longDescription: 'El Goldfish (Carassius auratus) es el espécimen más antiguo de la acuariofilia, con un linaje que se remonta a más de mil años de cría selectiva en la antigua China. Lejos de la errónea creencia de que son animales de "memoria de tres segundos", los estudios científicos han demostrado que poseen una inteligencia notable, capaz de reconocer a sus dueños, memorizar rutas y aprender rutinas de tiempo. Son animales profundamente sociales que prosperan mejor en compañía, mostrando comportamientos de juego y exploración constante. \n\nExisten dos grandes grupos morfológicos: los de cuerpo alargado (Cometa, Shubunkin) y los "Fancy" de cuerpo redondeado (Oranda, Ranchu, Telescopio). Estos últimos son maravillas de la ingeniería biológica selectiva, pero su anatomía compacta los hace propensos a problemas de la vejiga natatoria si no se gestiona su dieta con precisión técnica. Fisiológicamente, el Goldfish es un "glotón biológico"; carece de un estómago verdadero tal como lo conocemos, poseyendo un tracto digestivo largo y continuo diseñado para procesar pequeñas cantidades de alimento de forma constante. Esta digestión ineficiente se traduce en una carga biológica masiva de amoníaco en el agua, lo que obliga a sistemas de filtración altamente sobredimensionados y rutinas de mantenimiento estrictas.\n\nEn cuanto al entorno, el mito de la pecera de bola es letal: el Goldfish requiere un volumen masivo de agua y una gran superficie de intercambio gaseoso para satisfacer su alta demanda de oxígeno. Un ejemplar adulto puede alcanzar tamaños sorprendentes y vivir más de 20 años si se le proporcionan las condiciones adecuadas de agua fresca, dura y rica en oxígeno. Su mantenimiento es un compromiso a largo plazo con la estabilidad química, donde el uso de materiales filtrantes porosos y cambios de agua semanales proporcionales a su enorme producción de desechos no son opcionales, sino la base fundamental de su supervivencia.',
    habitat: 'Proviene de la carpa común de Asia Central. No existe como tal en libertad en su forma decorativa, pero sus antecesores viven en lagos y ríos de corriente lenta con vegetación densa.',
    feeding: 'Herbívoro predominante. Su sistema digestivo es largo y delicado, por lo que necesitan alimentos ricos en fibra que se hundan para evitar problemas de vejiga natatoria causados por tragar aire.',
    difficulty: 'Fácil',
    category: 'Agua Fría',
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
    longDescription: 'El Ramirezi es la joya indiscutible de los cíclidos enanos sudamericanos. Su descubrimiento en los Llanos de Venezuela y Colombia reveló una especie con una paleta cromática que parece casi artificial: destellos azules eléctricos, reflejos amarillos dorados y una cresta dorsal negra que impone respeto. Biológicamente, el Mikrogeophagus ramirezi es un espécimen fascinante por su comportamiento social; a diferencia de muchos otros peces, forman parejas monógamas estables que duran toda la vida, cooperando de manera coordinada en la defensa del territorio y la crianza de la prole.\n\nPara el acuarista, el Ramirezi representa un desafío técnico de "limpieza": son extremadamente sensibles a la acumulación de compuestos nitrogenados como los nitratos. Mantener la temperatura alta (entre 27°C y 30°C) es fundamental para su metabolismo, pero esto a su vez reduce los niveles de oxígeno disuelto, lo que obliga a una planificación cuidadosa de la oxigenación del tanque. Su nado es pausado y elegante, pero se vuelven protectores feroces durante la puesta de huevos, cavando pequeños hoyos en el sustrato o limpiando rocas planas para depositar su descendencia. \n\nCriar exitosamente a los Ramirezis requiere entender su necesidad de estabilidad. Son peces que "sienten" la madurez del acuario; introducirlos en un tanque recién ciclado suele ser fatal. Requieren un entorno rico en escondites biológicos, como raíces de turba y vegetación densa, que no solo les proporcionen seguridad visual, sino que también acidifiquen ligeramente el agua mediante la liberación de taninos. La variedad de cría "Electric Blue" ha ganado popularidad por su color uniforme, pero la forma salvaje sigue siendo la preferida por los puristas debido a la riqueza y complejidad de sus patrones naturales de comunicación visual.',
    habitat: 'Viven en los Llanos de Venezuela y Colombia, en aguas muy cálidas, ácidas y de color "té" debido a la gran cantidad de taninos de las hojas en descomposición.',
    feeding: 'Micro-depredadores. Prefieren alimentos pequeños y nutritivos. El alimento vivo como el Cyclops o la Artemia recién eclosionada es ideal para potenciar su coloración natural.',
    difficulty: 'Intermedio',
    category: 'Cíclidos Enanos',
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
    longDescription: 'El Pez Disco es el "Santo Grial" de la acuariofilia de agua dulce. Su forma circular perfecta y su porte majestuoso le han ganado el título del "Rey del Amazonas". Biológicamente, el Symphysodon es un animal extremadamente especializado que habita en las zonas de inundación de los ríos de aguas negras, donde el agua es casi tan pura como el agua destilada, rica en ácidos húmicos y extremadamente pobre en sales minerales. Esta especialización evolutiva es lo que los hace tan desafiantes en cautiverio: no toleran el más mínimo rastro de amoniaco o nitritos y requieren cambios de agua masivos y frecuentes.\n\nEl comportamiento social de los Discos es complejo y jerárquico. Son peces gregarios que deben mantenerse en grupos de al menos 5 o 6 ejemplares para que la agresividad intraespecífica se distribuya. En un grupo sano, se puede observar una estructura de mando clara, con un alfa que lidera el banco. Durante la alimentación, su nado es deliberado y selectivo; son comedores lentos que analizan cada bocado, lo que requiere que sus compañeros de tanque (como los Tetras Cardenal o las Corydoras) no sean demasiado voraces para no dejar al "Rey" sin alimento. \n\nUn detalle técnico avanzado es su método de crianza: son de los pocos peces que alimentan a sus alevines con una secreción mucosa nutritiva producida en su propia piel, un fenómeno análogo a la lactancia en mamíferos. La genética del Disco ha sido explotada por criadores en Asia y Europa para crear variedades "Solid", "Leopard" y "Pigeon Blood", alejándose de los patrones de camuflaje de rayas verticales de sus ancestros salvajes. Mantenerlos prosperando es el test definitivo para la paciencia y el rigor técnico de un acuarista, donde la estabilidad térmica a 30°C y una dieta rica en proteínas son los pilares de su longevidad.',
    habitat: 'Habitan en las zonas de inundación del río Amazonas, refugiándose entre las ramas caídas de los árboles. El agua en su hábitat es extremadamente clara pero oscura, muy pobre en sales minerales.',
    feeding: 'Carnívoros exigentes. Se alimentan de una mezcla de papillas caseras (corazón de ternera o pavo), pequeños crustáceos y granulados específicos que aporten todas las vitaminas necesarias.',
    difficulty: 'Experto',
    category: 'Cíclidos',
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
    longDescription: 'El Ancistrus sp. es, sin duda, el trabajador más infatigable y valorado en la acuariofilia de agua dulce. A menudo confundido con el Plecostomus común (que crece hasta tamaños inmanejables), el Ancistrus se mantiene en una talla perfecta para acuarios comunitarios medios. Biológicamente, es un loricárido altamente especializado con una boca en forma de ventosa diseñada para adherirse a superficies en ríos de corriente rápida. Sin embargo, su característica técnica más fascinante son sus tentáculos carnosos en el hocico (propios de los machos maduros), que le dan un aspecto prehistórico y sirven como señal de salud y vigor reproductivo.\n\nPara el acuarista técnico, el Ancistrus no es solo un "limpia-algas", sino un miembro integral del equilibrio biológico. Poseen un sistema digestivo único que requiere celulosa para funcionar correctamente; por ello, la presencia de madera natural (como troncos de Manglar o Mopani) no es una opción estética, sino un requisito fisiológico vital. Sin madera para "raspar", el Ancistrus sufrirá de malnutrición a largo plazo. Además, son peces predominantemente nocturnos, por lo que el diseño del acuario debe incluir cuevas o refugios oscuros donde puedan esconderse durante las horas de luz intensa.\n\nSocialmente, son pacíficos con otros peces pero pueden ser territoriales con otros machos de su misma especie si el acuario es pequeño. Su mantenimiento es sencillo, pero el error técnico más común es asumir que pueden vivir solo de algas. En acuarios limpios, esto lleva a la inanición. Es imperativo suplementar su dieta con pastillas de fondo vegetales de alta calidad y vegetales frescos como calabacín o pepino. Un Ancistrus bien alimentado mostrará un vientre ligeramente redondeado y una actividad constante, siendo una herramienta biológica indispensable para mantener los cristales y la decoración libres de alga punto verde de manera natural y eficiente.',
    habitat: 'Ríos y arroyos de aguas rápidas en Sudamérica. Se encuentran pegados a rocas y troncos donde la corriente es fuerte y el oxígeno es abundante.',
    feeding: 'Principalmente herbívoros. Necesitan celulosa de la madera para digerir, por lo que el tronco en el acuario no es opcional. Complementa con rodajas de pepino, calabacín o pastillas de fondo vegetales.',
    difficulty: 'Fácil',
    category: 'Loricáridos',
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
    longDescription: 'El Pez Óscar no es solo un pez; es un animal de compañía con branquias. Su capacidad de reconocer a sus cuidadores, responder a su voz e incluso mostrar "entusiasmo" a la hora de la comida lo sitúa en una categoría de inteligencia superior dentro del hobby. Biológicamente, el Astronotus ocellatus es un depredador alfa en las cuencas del Amazonas y el Orinoco, diseñado para la fuerza bruta y la supervivencia. Su nombre científico, "ocellatus", hace referencia al "ojo" falso que posee en la base de su aleta caudal, un mecanismo de distracción táctica para confundir a los depredadores sobre la dirección de su huida.\n\nEn el acuario, el Óscar es famoso por ser un "ingeniero de interiores" destructivo. Tienen la fuerza suficiente para mover rocas grandes, desenterrar todas las plantas y golpear el equipo técnico. Por ello, la decoración del tanque debe ser minimalista y pesada, con calentadores y filtros protegidos físicamente. Su mantenimiento técnico es un desafío de filtración: son peces de gran tamaño y metabolismo acelerado que generan una cantidad ingente de desechos orgánicos. Un acuario para un Óscar no se mide solo en volumen total, sino en la capacidad del sistema de filtrado para procesar nitritos a una velocidad extrema.\n\nSocialmente, son cíclidos territoriales pero con una curiosidad insaciable. Pueden convivir con otras especies de gran tamaño, pero su tendencia a "probar" cualquier cosa que quepa en su boca limita mucho sus compañeros de tanque. La variedad "Tiger Oscar" es la más común, con sus patrones de color naranja ardiente sobre cuerpo oscuro, pero la variedad albina también es muy apreciada por la visibilidad de su lenguaje corporal. Poseer un Óscar es un compromiso de compromiso de décadas, ya que estos animales pueden vivir más de 12 años, convirtiéndose en un miembro real de la familia con personalidades individuales bien definidas.',
    habitat: 'Cuencas del Amazonas y el Orinoco. Habitan en los márgenes de los ríos, donde el agua es más tranquila y hay abundantes raíces y troncos donde esconderse para acechar a sus presas.',
    feeding: 'Omnívoros con tendencia carnívora. Necesitan pellets grandes de alta calidad, pero también disfrutan de grillos, lombrices de tierra y pescado blanco. Su apetito es voraz y son capaces de reconocer a su dueño.',
    difficulty: 'Intermedio',
    category: 'Cíclidos',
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
    longDescription: 'La Locha Kuhli (Pangio kuhlii) es una de las criaturas más peculiares, esquivas y encantadoras que un acuarista puede mantener. Con su cuerpo alargado y serpenteante, adornado con bandas amarillas y oscuras, parece más una pequeña anguila de selva que un pez convencional. Biológicamente, están adaptadas para la vida en el bentos de los ríos del sudeste asiático, donde los lechos están cubiertos de una densa capa de hojarasca y sedimentos suaves. Su anatomía les permite deslizarse por recovecos imposibles para otros peces, actuando como un equipo de limpieza profundo que llega donde nadie más puede.\n\nTécnicamente, el mantenimiento de la Kuhli requiere una consideración crítica: el sustrato. Sus cuerpos carecen de escamas tradicionales y son extremadamente sensibles; un sustrato de grava gruesa o afilada les causará laceraciones cutáneas constantes. El uso de arena de sílice fina es obligatorio para permitirles enterrarse por completo, un comportamiento natural que reduce drásticamente su estrés. Además, son maestros del escape; cualquier ranura en el filtro o hueco en la tapa será aprovechado por su cuerpo flexible, por lo que el sellado técnico del acuario debe ser perfecto.\n\nSocialmente, las Kuhlis son el epítome de la timidez gregaria. Mantener una sola Kuhli significa que probablemente nunca la verás. En grupos de 6 o más ejemplares, ganan confianza y muestran "bailes" nocturnos fascinantes, subiendo y bajando por los cristales en grupos sincronizados. Son totalmente inofensivas para otros habitantes, incluyendo gambas y alevines, lo que las hace ideales para acuarios plantados maduros o nano-acuarios con mucha vegetación. Su alimentación debe basarse en micro-partículas que caigan al fondo, prefiriendo alimentos vivos o congelados como la Daphnia para potenciar su energía y coloración.',
    habitat: 'Nativo del Sudeste Asiático (Java, Sumatra, Malasia). Habitan en lechos de ríos arenosos y zonas de bosque inundado con mucha hojarasca que acidifica ligeramente el agua.',
    feeding: 'Omnívoros de fondo. Comen casi cualquier cosa que caiga al sustrato, incluyendo restos de comida, algas y pequeños invertebrados. Son especialmente activos durante la alimentación nocturna.',
    difficulty: 'Intermedio',
    category: 'Lochas',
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
    longDescription: 'El Tetra Neón (Paracheirodon innesi) es, sin duda, la joya de la corona de los acuarios plantados y el símbolo mundial de la acuariofilia tropical. Este pequeño carácido, originario de las aguas claras y negras de las cuencas del Amazonas en Perú, Colombia y Brasil, ha fascinado a generaciones por sus bandas iridiscentes: una línea azul eléctrica superior que parece emitir luz propia y una franja roja intensa inferior que le da un contraste inigualable. Biológicamente, el Neón es una maravilla de la adaptación visual, diseñado para que sus congéneres puedan verse y mantenerse unidos en las aguas oscuras y sombreadas por la densa selva amazónica.\n\nMantener un cardumen de Neones es un ejercicio de disciplina técnica para el acuarista. Son peces gregarios que nunca deben estar en grupos inferiores a 10 o 12 ejemplares; solitarios, su sistema inmunológico se colapsa rápidamente debido al estrés. Requieren aguas extremadamente blandas y ácidas, con una presencia notable de ácidos húmicos y taninos que simulen su entorno de "Blackwater". Un error técnico común es introducirlos en acuarios nuevos o inestables; el Neón es un "indicador de madurez", requiriendo un ecosistema biológicamente establecido y sin oscilaciones de pH.\n\nSocialmente, son peces pacíficos que ocupan la zona media del acuario, interactuando de manera sincronizada y elegante. Su nado en grupo no es solo estético, sino un mecanismo de defensa coordinado. Un detalle avanzado para potenciar su coloración es el uso de iluminación tenue y sustratos oscuros, lo que reduce el estrés visual del pez y permite que sus pigmentos iridiscentes resalten con mayor intensidad. Aunque son pequeños, su impacto visual es masivo, y su salud es un reflejo directo del equilibrio químico del agua, siendo extremadamente sensibles a la presencia de nitratos y variaciones bruscas de temperatura.',
    habitat: 'Arroyos de agua negra (Blackwater) con baja conductividad y alta concentración de taninos.',
    feeding: 'Omnívoros. Aceptan bien las escamas finamente trituradas para peces tropicales, pero potenciarán su color rojo y su brillo azul si se les proporciona regularmente Daphnia o Artemia congelada o liofilizada.',
    difficulty: 'Intermedio',
    category: 'Tetras',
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
    longDescription: 'El Tetra Borrachito (Hemigrammus rhodostomus) es considerado por los expertos en Aquascaping como el mejor pez de cardumen que existe. Su nombre popular proviene de la coloración roja intensa de su cabeza, que parece estar "congestionada", contrastando con un cuerpo plateado pulcro y una aleta caudal decorada con un patrón geométrico de rayas blancas y negras. Biológicamente, el Borrachito es un nadador de élite, adaptado a ríos de corriente moderada en la cuenca del Orinoco y el Amazonas, lo que se traduce en una necesidad de acuarios alargados que permitan sus constantes sprints de nado sincronizado.\n\nTécnicamente, el Borrachito es famoso por ser un "bio-indicador viviente". Un acuarista experimentado sabe que si el rojo de la cabeza de sus peces palidece, hay un problema inminente en la calidad del agua (picos de nitritos o estrés térmico). Esta sensibilidad los hace ideales para monitorear la salud del ecosistema en tiempo real. Mantenerlos requiere un compromiso con la pureza del agua; prosperan en condiciones de aguas blandas y ligeramente ácidas, con una filtración eficiente que no genere turbulencias excesivas pero que mantenga el agua cristalina y bien oxigenada.\n\nSocialmente, su comportamiento de cardumen es asombroso. A diferencia de otros tetras que se dispersan cuando se sienten seguros, los Borrachitos mantienen una formación compacta y coordinada casi todo el tiempo, moviéndose como un constructo biológico único a través del tanque. Esta cohesión visual los hace el acompañante perfecto para peces grandes como los Discos o los Escalares, ya que su velocidad y unidad los protegen, mientras que su coloración aporta el punto de enfoque necesario en grandes acuarios plantados. Su dieta debe ser variada y rica en pequeños crustáceos para mantener la intensidad de su pigmentación roja, la cual es su mayor orgullo estético.',
    habitat: 'Ríos de aguas blandas y claras, a menudo cerca de raíces sumergidas.',
    feeding: 'Omnívoros. Necesitan una dieta variada de alta calidad. Es vital que el alimento sea de pequeño tamaño, ya que tienen bocas diminutas. El alimento que potencia el color es muy recomendable para esta especie.',
    difficulty: 'Intermedio',
    category: 'Tetras',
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
    longDescription: 'La Rasbora Arlequín (Trigonostigma heteromorpha) es la representación perfecta de la armonía cromática del sudeste asiático. Con su distintiva marca negra en forma de cuña o triángulo invertido sobre un cuerpo de tonos rosados y cobrizos, es un pez que aporta una calidez visual inigualable a los acuarios tipo biotopo. Biológicamente, habitan en arroyos forestales de turba en Malasia y Tailandia, donde el agua es extremadamente blanda y está teñida de color ámbar por la descomposición de materia orgánica vegetal, lo que les ha dado una resistencia notable a condiciones de pH bajo.\n\nEn términos de comportamiento, la Rasbora Arlequín es un pez sociable y sumamente tranquilo. A diferencia de algunos de sus compañeros de cardumen de otras familias, los arlequines no tienen una naturaleza nerviosa, moviéndose con una cadencia pausada y elegante en la zona media y superior del tanque. Un detalle técnico avanzado para los criadores es su curioso método reproductivo: son de los pocos ciprínidos que no simplemente esparcen sus huevos, sino que los pegan cuidadosamente en el envés de hojas anchas (como las de las Cryptocorynes), lo que demuestra una evolución social más compleja.\n\nPara que un grupo de arlequines muestre todo su esplendor, necesitan un entorno bien plantado. La vegetación densa actúa como un marco natural que resalta su coloración cobriza. Técnicamente, son peces longevos y robustos si se respetan sus necesidades básicas de agua blanda. Su alimentación es sencilla pero debe ser específica para peces de boca pequeña, prefiriendo alimentos que floten o se hundan muy lentamente. Ver un grupo de 15 o 20 arlequines interactuando bajo una luz tamizada por plantas flotantes es una de las experiencias estéticas más gratificantes que ofrece la acuariofilia asiática.',
    habitat: 'Arroyos forestales de turba, con aguas muy blandas y ácidas.',
    feeding: 'Omnívoro. Prefiere comida pequeña que flote o tarde en bajar.',
    difficulty: 'Fácil',
    category: 'Ciprínidos',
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
    longDescription: 'El Barbo Tigre (Puntigrus tetrazona) es la personificación de la vitalidad y el carácter en el acuario comunitario. Con sus cuatro franjas negras verticales sobre un cuerpo naranja vibrante y aletas ribeteadas de rojo, es un pez que no pasa desapercibido. Originario de Sumatra y Borneo, biológicamente es un animal adaptado a ríos de corriente moderada con mucha vida y competencia, lo que ha moldeado un comportamiento extremadamente activo, inquisitivo y, en ocasiones, desafiante.\n\nTécnicamente, el Barbo Tigre tiene una reputación injusta de ser agresivo ("muerde-aletas"). El secreto técnico para neutralizar este comportamiento reside en el número: es un pez que necesita vivir en cardúmenes grandes, de al menos 8 a 12 ejemplares. En un grupo numeroso, los barbos centran su energía en establecer una compleja jerarquía interna basada en persecuciones y juegos de dominancia, dejando en paz al resto de los habitantes del acuario. Son el ejemplo perfecto de cómo el volumen social dicta la convivencia técnica en un ecosistema cerrado.\n\nEn cuanto al entorno, requieren espacio abierto para nadar y ejercitar su potente musculatura. Son peces de metabolismo rápido y apetito voraz, lo que ayuda a mantener el acuario libre de restos de comida pero también exige una filtración robusta. Un detalle avanzado de su mantenimiento es que, a pesar de su energía, agradecen zonas de sombra creadas con plantas altas para descansar durante la noche. Sus variedades "Verde Musgo" y "Albina" son muy populares, permitiendo crear cardúmenes mixtos con una genética similar pero un impacto visual diverso. Para un acuarista que busque un tanque dinámico y lleno de acción, el cardumen de Barbo Tigre es la opción técnica definitiva.',
    habitat: 'Ríos de corriente moderada con sustrato de arena y piedras.',
    feeding: 'Omnívoros y muy voraces. Aceptan cualquier cosa, pero necesitan un aporte de proteína animal constante para evitar que muerdan las aletas de otros peces por instinto de búsqueda de alimento.',
    difficulty: 'Fácil',
    category: 'Ciprínidos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766706682/pezBarbo_Tigre_nqjq32.png'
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
    longDescription: 'El Betta splendens, también conocido como el "Peleador de Siam", es quizás el espécimen más malinterpretado y fascinante de la acuariofilia mundial. Originario de las cuencas del río Mekong en Tailandia, Camboya y Vietnam, este pez ha evolucionado en un entorno de arrozales inundados y canales de corriente lenta, lo que ha moldeado una de las adaptaciones biológicas más asombrosas del reino animal: el órgano laberinto. Esta estructura fisiológica le permite respirar aire atmosférico directamente de la superficie, una estrategia de supervivencia vital para entornos donde el oxígeno disuelto en el agua es casi inexistente durante la estación seca.\n\nContrario a la creencia popular de que pueden vivir en espacios minúsculos, el Betta requiere un entorno técnicamente controlado para prosperar. Un acuario de al menos 20 litros, con calefacción estable a 26-28°C y una filtración extremadamente suave, es el estándar mínimo para mantener su salud inmunológica. Las corrientes fuertes de agua no solo agotan físicamente al pez debido a sus largas aletas, sino que también destruyen sus nidos de burbujas, una parte fundamental de su comportamiento instintivo. Biológicamente, son animales de una inteligencia notable; poseen una agudeza visual capaz de reconocer a sus cuidadores y pueden ser entrenados mediante refuerzo positivo para responder a estímulos y realizar "trucos" simples.\n\nLa verdadera magia del Betta reside en su infinita diversidad genética. Gracias a décadas de cría selectiva, hemos pasado del espécimen salvaje de tonos marrones y aletas cortas a una explosión de formas: Halfmoon (cola de media luna), Crowntail (con radios extendidos), Plakat (el guerrero de aleta corta) y patrones de color como el Koi, Galaxy o Candy. Poseer un Betta es un compromiso con el detalle; su dieta debe ser estrictamente carnívora y rica en proteínas para mantener la integridad de sus pigmentos y la elasticidad de sus membranas. Son los "héroes solitarios" del acuario, cuya personalidad individual y majestuosidad visual los convierten en el centro de atención de cualquier espacio dedicado a la naturaleza acuática.',
    habitat: 'Arrozales y aguas estancadas de Tailandia y Camboya.',
    feeding: 'Omnívoros. No son exigentes, pero prefieren alimentos que queden suspendidos en la columna de agua. La micro-pellets y la comida congelada fina (como Daphnia) son excelentes opciones.',
    difficulty: 'Fácil',
    category: 'Laberíntidos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766706766/pezbetta_blvsvx.png'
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
    longDescription: 'El Pez Ángel o Escalar es la personificación de la elegancia geométrica en el acuario amazónico. Su distintiva forma comprimida lateralmente y sus aletas dorsales y anales extremadamente alargadas no son un capricho estético, sino una adaptación evolutiva maestra para camuflarse perfectamente entre las raíces verticales y las plantas de tallo alto de los ríos de corriente lenta. Biológicamente, el Pterophyllum scalare pertenece a la familia de los cíclidos, lo que conlleva una inteligencia social avanzada y un instinto de protección de la prole que es un espectáculo de observar en cautiverio.\n\nPara el acuarista técnico, el Escalar plantea una necesidad estructural: el acuario debe ser ALTO. Un ejemplar adulto puede alcanzar una altura vertical (punta de la dorsal a punta de la anal) de hasta 25 cm, por lo que un tanque poco profundo limitará su crecimiento y le causará deformidades físicas permanentes. Socialmente, aunque se venden como peces comunitarios, mantienen su instinto depredador; cualquier pez que quepa en su boca (como neones jóvenes o alevines de guppy) será cazado sistemáticamente, especialmente durante las horas crepusculares.\n\nLa formación de parejas en los Escalares es un proceso social intenso. Una vez que se elige una pareja, suelen ser monógamos y defienden vigorosamente su territorio de desove, a menudo una hoja ancha de Amazonense o un tubo de PVC. Durante este periodo, su temperamento se vuelve mucho más agresivo, lo que requiere un volumen de agua suficiente (mínimo 150-200 litros) para que el resto de los habitantes pueda mantenerse a salvo. Su genética ha sido estabilizada en variedades "Mármol", "Negro", "Plata" y "Koi", pero su majestuosidad reside en su nado pausado y su capacidad de "observar" lo que ocurre fuera del cristal con una curiosidad casi humana.',
    habitat: 'Zonas de aguas tranquilas, ricas en vegetación y raíces sumergidas.',
    feeding: 'Omnívoro exigente. Necesita variedad entre escamas, granulado y congelado.',
    difficulty: 'Intermedio',
    category: 'Cíclidos',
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
    longDescription: 'El Gourami Perla (Trichopodus leerii) es ampliamente considerado como el gourami más hermoso y pacífico de toda la familia de los laberíntidos. Su cuerpo está cubierto por un intrincado patrón de puntos blancos iridiscentes que parecen perlas incrustadas, sobre un fondo de tonos canela y rosados. Biológicamente, es una maravilla de la evolución del sudeste asiático; al igual que otros gouramis, posee un órgano laberinto que le permite respirar aire atmosférico directamente de la superficie, una adaptación crucial para sobrevivir en aguas estancadas y pobres en oxígeno de Tailandia y Malasia.\n\nEn cuanto a su comportamiento técnico, el Perla destaca por sus aletas pélvicas transformadas en largos filamentos sensoriales. Estos "tentáculos" no son solo estéticos; son órganos táctiles extremadamente sensibles con los que el pez explora su entorno, detecta comida y se comunica socialmente con otros de su especie. A diferencia de otros gouramis más territoriales, el Perla es excepcionalmente dócil, siendo el candidato ideal para acuarios comunitarios tranquilos donde se requiera un pez de tamaño medio que no cause conflictos.\n\nPara el acuarista, el mayor desafío reside en su timidez inicial. Requieren acuarios con una densa vegetación, especialmente plantas flotantes que tamicen la luz y les proporcionen la seguridad necesaria para nadar en la zona superior. Un detalle biológico espectacular es el nido de burbujas: durante la época reproductiva, el macho construye una balsa de aire y saliva entre las plantas superficiales, cuidando con una dedicación asombrosa de los huevos y alevines. Su coloración, especialmente la garganta naranja roja en los machos maduros, se intensifica drásticamente cuando el agua es rica en taninos y la dieta incluye aportes periódicos de alimento vivo o congelado.',
    habitat: 'Pantanos de tierras bajas cerca del mar con aguas ácidas.',
    feeding: 'Omnívoros tranquilos. Aceptan bien alimentos secos, pero para mantener el brillo de sus "perlas", es vital ofrecerles Daphnia, Artemia y un aporte vegetal regular. Comen principalmente en la superficie.',
    difficulty: 'Fácil',
    category: 'Laberíntidos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766706913/pez_Gourami_Perla_f6qkb7.png'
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
    longDescription: 'El Killi Payaso (Epiplatys annulatus) es una de las joyas más diminutas y espectaculares de la acuariofilia de "extremo detalle". Con sus apenas 3-4 centímetros de longitud y sus bandas verticales negras y crema, rematadas por una aleta caudal en forma de llama multicolor, parece una pieza de orfebrería biológica. Originario de los pequeños arroyos de selva de África Occidental, es un killi "no anual", lo que técnicamente significa que tiene una esperanza de vida prolongada de varios años si se mantiene en las condiciones de agua blanda y ácida específicas que requiere.\n\nSu comportamiento biológico es puramente de superficie. A diferencia de otros peces que exploran toda la columna de agua, el Killi Payaso vive estrictamente en los primeros centímetros del acuario, acechando pequeños insectos que caen a la superficie. Esto los hace técnicamente perfectos para acuarios plantados bajos ("shallow tanks") o para compartir espacio con especies de fondo como las gambas Neocaridinas, con las que conviven en perfecta armonía. Sin embargo, su capacidad de salto es legendaria respecto a su tamaño; un acuario sin tapa o con huecos laterales es una sentencia de muerte segura para estos pequeños atletas.\n\nEl mantenimiento avanzado de esta especie requiere una iluminación tenue o, mejor aún, un manto de plantas flotantes (como Phyllanthus fluitans) que cree un refugio visual. Su alimentación es el punto técnico más delicado: al ser micropredadores con bocas muy pequeñas orientadas hacia arriba, requieren alimentos de superficie de calibre minúsculo, como moscas de la fruta (Drosophila), micro-pellets o artemia recién eclosionada. Ver un grupo de Killis Payaso patrullando silenciosamente entre las raíces de las plantas flotantes es una experiencia que define el nivel de refinamiento y detalle que un acuarista puede alcanzar en un nano-ecosistema.',
    habitat: 'Pequeños arroyos y pantanos costeros de selva.',
    feeding: 'Micro-depredadores de superficie. Prefieren alimento vivo muy pequeño (nauplios de artemia, colémbolos). Pueden aceptar comida liofilizada si es de un tamaño adecuado para su diminuta boca.',
    difficulty: 'Intermedio',
    category: 'Killis',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766705998/pezkilli_payaso_rcu78o.png'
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
    longDescription: 'El Pez Hacha Mármol es un especialista evolutivo único en la naturaleza. Su cuerpo comprimido lateralmente y su pecho profundo y redondeado ocultan una musculatura pectoral poderosa, capaz de propulsar al pez fuera del agua en "vuelos" controlados. Biológicamente, es el único pez que realmente bate sus aletas para mantenerse en el aire y escapar de depredadores amazónicos. Esta adaptación los sitúa permanentemente en los primeros 5 centímetros de la columna de agua, una zona que pocos peces de cardumen dominan con tanta exclusividad.\n\nPara el acuarista, el Pez Hacha plantea un requisito técnico innegociable: el acuario DEBE tener una tapa hermética. Son capaces de detectar la más mínima ranura y saltar fuera del agua ante cualquier susto, como el encendido repentino de las luces. Además, su nado superficial los hace dependientes de plantas flotantes (como Limnobium o Lechuga de agua), cuyas raíces les proporcionan la cobertura necesaria para reducir su estrés visual y potenciar su patrón de "mármol" que los camufla perfectamente desde una vista superior.\n\nSocialmente, son peces tímidos que necesitan la seguridad de un cardumen de al menos 6 individuos. Su nado es sutil y casi estático bajo las plantas, hasta que detectan alimento en la superficie, momento en el cual se mueven con una rapidez asombrosa. Técnicamente, son carnívoros especializados en capturar insectos que caen al agua; por ello, en cautiverio agradecen alimentos liofilizados que floten permanentemente. Mantener al Pez Hacha es añadir una capa de vida al acuario que de otro modo estaría vacía, completando la estratificación biológica del ecosistema amazónico con una de las morfologías más extrañas y fascinantes del mundo acuático.',
    habitat: 'Arroyos sombreados de selva con mucha vegetación flotante.',
    feeding: 'Insectívoros especializados de superficie. En el acuario necesitan alimentos que floten durante mucho tiempo. Las moscas de la fruta (Drosophila) son su alimento favorito y disparan su instinto natural.',
    difficulty: 'Intermedio',
    category: 'Carácidos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766705992/pez_hacha_lene9i.png'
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
    longDescription: 'El Cíclido Limón (Labidochromis caeruleus), también conocido como "Yellow Lab", es quizás el habitante más icónico y amigable de los lagos del Rift africano, específicamente del Lago Malawi. A diferencia de muchos de sus parientes Mbuna, que son extremadamente territoriales y agresivos, el Limón destaca por un temperamento notablemente más pacífico, lo que lo convierte en el cíclido africano ideal para quienes se inician en este fascinante nicho de la acuariofilia. Biológicamente, es una especie de una belleza cromática impactante: su color amarillo eléctrico es uniforme y vibrante, contrastando con las bandas negras azabache que adornan sus aletas dorsales y pélvicas en ejemplares maduros.\n\nFisiológicamente, el Cíclido Limón es un animal adaptado a aguas con una química muy específica: alta alcalinidad y dureza. Su mantenimiento técnico requiere el uso de sustratos de coral triturado o rocas calcáreas que actúen como buffer para mantener un pH superior a 7.5. En el acuario, su comportamiento es puramente litófilo; pasan el día explorando las grietas y cuevas de las formaciones rocosas. Una característica biológica asombrosa es su método reproductivo: son incubadores bucales. Después del desove, la hembra recoge los huevos en su boca y los protege allí durante aproximadamente tres semanas, tiempo durante el cual no se alimenta, garantizando la supervivencia de sus alevines en un entorno natural plagado de depredadores.\n\nAunque es más dócil que otros Mbunas, no deja de ser un cíclido que protege su territorio inmediato. Requieren acuarios con abundantes "zonas de seguridad" creadas con rocas apiladas para evitar el estrés social. Un detalle avanzado de su dieta es que, aunque son omnívoros, una sobrealimentación con proteínas animales pesadas puede causarles el "Malawi Bloat", una afección digestiva grave. Por ello, su dieta debe estar basada en alimentos de alta calidad ricos en materia vegetal (espirulina), complementada con crustáceos pequeños que simulen su forrajeo natural sobre el "aufwuchs" (la capa biológica que cubre las rocas en el lago).',
    habitat: 'Zonas rocosas profundas del lago Malawi.',
    feeding: 'Omnívoro. Necesita aporte vegetal (espirulina) y crustáceos pequeños.',
    difficulty: 'Intermedio',
    category: 'Cíclidos',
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
    longDescription: 'La Gamba Red Cherry (Neocaridina davidi) es, sin duda, la puerta de entrada definitiva al apasionante mundo del gambario. Originaria de Taiwán, esta pequeña criatura ha revolucionado la acuariofilia gracias a su increíble resistencia, su facilidad de reproducción y su color rojo vibrante que destaca en cualquier entorno plantado. Biológicamente, son detritívoras y carroñeras de élite, equipadas con diminutos apéndices especializados que no dejan de moverse durante todo el día, filtrando y limpiando cada milímetro de musgo, rocas y cristales de biofilm y algas incipientes.\n\nPara el acuarista técnico, la Red Cherry es mucho más que un adorno; es parte esencial de un ecosistema equilibrado. Su mantenimiento requiere prestar atención a un proceso biológico crítico: la muda. Para que la gamba pueda crecer, debe desprenderse de su viejo exoesqueleto y formar uno nuevo; este proceso depende directamente de la presencia de minerales como el Calcio y el Magnesio en el agua (GH). Un error técnico común es realizar cambios de agua con agua demasiado blanda o pura, lo que puede provocar la muerte de la gamba al no poder completar su muda. Por ello, mantener una dureza moderada es el pilar de su supervivencia a largo plazo.\n\nSocialmente, son animales pacíficos que se sienten más seguros en grupos grandes. En un acuario bien plantado y sin depredadores, las Red Cherry formarán colonias masivas en pocos meses. Un detalle avanzado de su genética es la selección del color: la intensidad del rojo (clasificada en grados como Sakura, Fire Red o Painted Fire) puede variar según el sustrato (prefieren tonos oscuros para oscurecer su pigmentación) y la dieta rica en astaxantina. Son el habitante perfecto para nano-acuarios, donde su baja carga biológica y su incansable trabajo de limpieza las convierten en el Aliado Número Uno del entusiasta del paisajismo acuático.',
    habitat: 'Arroyos y lagunas con mucha vegetación sumergida.',
    feeding: 'Detritívoras y herbívoras. Viven principalmente de biofilm y algas, pero deben ser suplementadas con comida específica para gambas que contenga calcio para una muda correcta de su exoesqueleto.',
    difficulty: 'Fácil',
    category: 'Invertebrados',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766705987/gamba_red_cherry_d124pp.png'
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
    longDescription: 'El Otocinclus macrospilus, cariñosamente conocido como "Oto", es un loricárido enano que ostenta el título de "Mejor Comedor de Algas Diatomeas" del mundo. A diferencia de sus parientes más grandes, el Otocinclus no daña las hojas de las plantas ni crece hasta tamaños problemáticos, lo que lo hace indispensable en acuarios de exhibición y aquascaping de alto nivel. Biológicamente, es un pez gregario adaptado a vivir en los márgenes de los ríos amazónicos, donde la luz solar directa fomenta el crecimiento de una fina capa de biofilm y algas sobre la vegetación sumergida.\n\nTécnicamente, el Otocinclus plantea un desafío de supervivencia único: la alimentación en acuarios "demasiado limpios". Al ser un herbívoro estricto y especializado, el Oto puede morir de inanición si el acuarista mantiene el tanque impecable de algas. Una señal técnica de salud es observar su vientre; si tiene forma de "gota de agua" redondeada, el pez está bien alimentado. Si el vientre está hundido, es urgente suplementar con rodajas de calabacín hervido o pastillas comerciales de espirulina. Por este motivo, se recomienda introducirlos únicamente en acuarios ya maduros y biológicamente establecidos.\n\nSocialmente, son peces pacíficos y algo tímidos que necesitan la seguridad de su propia especie. Mantenerlos en grupos de 6 o más ejemplares transformará su comportamiento, haciéndolos más activos y visibles durante el día. Su nado es errático y rápido, desplazándose de hoja en hoja con una agilidad sorprendente. Técnicamente, son muy sensibles a la presencia de amoníaco y nitratos; actúan como un sistema de alerta temprana en el acuario, perdiendo actividad o coloración ante el más mínimo deterioro de la calidad química del agua. Poseer un grupo de Otocinclus es garantía de tener las hojas de tus plantas libres de ese polvillo marrón tan molesto, siempre que se respete su necesidad de una dieta natural constante.',
    habitat: 'Márgenes de ríos con mucha vegetación y luz donde crecen algas.',
    feeding: 'Herbívoro estricto. Algas y biofilm.',
    difficulty: 'Intermedio',
    category: 'Loricáridos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766707211/pez_otocinclus_nageke.png',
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
    longDescription: 'El Zorro Volador Siamés (SAE) es la artillería pesada en la lucha biológica contra las algas más resistentes, especialmente la temida Alga Pincel Negra (BBA) y las algas filamentosas largas. Originario de los ríos de corriente rápida del sudeste asiático, biológicamente está diseñado para el nado potente y la sujeción a superficies resbaladizas. Su cuerpo alargado y su línea negra perfecta que cruza incluso la aleta caudal lo distinguen técnicamente de especies similares pero menos útiles, como el Zorro Volador Falso, que suele ser más territorial y menos eficiente en la limpieza.\n\nPara el acuarista, el SAE es un aliado dinámico pero que requiere espacio. Al ser un nadador incansable, un acuario menor a 100 litros limitará su comportamiento natural y aumentará su nerviosismo. Una característica técnica avanzada de su comportamiento es que, a medida que envejecen, pueden volverse "perezosos" si se les alimenta en exceso con comida comercial, prefiriendo los pellets fáciles antes que trabajar rastreando las algas del acuario. Por ello, una dieta controlada es clave para mantener su eficacia operativa como equipo de limpieza.\n\nSocialmente, son pacíficos pero extremadamente activos, lo que puede estresar a peces muy lentos o tímidos. Sin embargo, en acuarios plantados grandes, su presencia es una garantía de equilibrio. Un detalle biológico notable es su longevidad y robustez; son peces que toleran una gran variedad de parámetros de agua, aunque prefieren altos niveles de oxígeno disuelto debido a su herencia de ríos de montaña. Tener un SAE es contar con un guardián incansable que patrullará cada rincón del tanque, asegurando que las algas más difíciles no se conviertan en una plaga, siempre bajo una vigilancia técnica de que sigan cumpliendo su propósito biológico original.',
    habitat: 'Ríos de corriente rápida con sustratos rocosos.',
    feeding: 'Herbívoro principalmente, pero acepta proteína ocasional.',
    difficulty: 'Fácil',
    category: 'Ciprínidos',
    image: 'https://res.cloudinary.com/duzblxx5e/image/upload/v1766707508/pez_Zorro_Volador_Siam%C3%A9s_bsrsla.png'
  }
];