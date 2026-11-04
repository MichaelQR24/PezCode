import { SpeciesEditorialV2 } from '../types';

export const ancistrusV2Data: SpeciesEditorialV2 = {
  fishId: 'ancistrus',
  heroBadge: 'Guía Especializada de Identificación y Hábitat',
  seoTitle: 'Ancistrus sp. (Loricárido de Hocico Barbado) - Identificación y Cuidados | Pezcode',
  seoDescription: 'Diferencia a Ancistrus sp. (12-15 cm) del Pleco gigante (50 cm): función real de los troncos de madera, pastoreo de biofilm, hábitos nocturnos y dimorfismo sexual.',
  searchIntentTarget: 'Cómo identificar un Ancistrus frente al Pleco común, qué come en el fondo y qué función real cumple la madera en su acuario.',
  leadSummary:
    'El Ancistrus sp. (conocido popularmente como loricárido de hocico barbado o Bristlenose) es el limpiafondos acorazado más idóneo y sostenible para acuarios comunitarios de más de 80 litros. A diferencia del comúnmente mal vendido «Pleco» (que supera el medio metro de longitud), el Ancistrus mantiene una talla adulta manejable de 10 a 15 cm. Comprender su fisiología es vital: no es un basurero inerte ni un devorador exclusivo de madera, sino un raspador omnívoro de biofilm y perifiton que necesita troncos naturales como refugio y una dieta rica en vegetales y microalgas.',
  verifiedParams: {
    temp: '23–27°C (óptimo templado-cálido)',
    ph: '6.5 – 7.5 (neutro a ligeramente ácido)',
    gh: '5 – 15 dGH (agua moderadamente mineralizada)',
    minAquarium: 'Mínimo 80 Litros (para un ejemplar adulto o pareja establecida)',
    adultSize: '10 – 15 cm (raramente supera los 12–13 cm en cautividad)',
    dietCategory: 'Raspador omnívoro / detritívoro con preferencia vegetal',
    socialBehavior: 'Pacífico inter-específico; territorial entre machos por cuevas',
    swimmingZone: 'Estrato bentónico (fondo, troncos y superficies sólidas)',
  },
  sections: [
    {
      id: 'morfologia-ancistrus-vs-pleco',
      title: '1. Identificación Clave: Ancistrus (12–15 cm) frente al Pleco Común (40–50 cm+)',
      badge: 'Morfología y Tamaño',
      paragraphs: [
        'En los comercios de acuariofilia, los ejemplares juveniles de Ancistrus y de Pleco común (pertenecientes a los géneros Pterygoplichthys o Hypostomus) suelen comercializarse en baterías contiguas a un tamaño idéntico de 4 a 5 cm. Sin embargo, su destino biológico es radicalmente distinto:',
        'Mientras que el Ancistrus detiene su crecimiento al alcanzar los 10 a 15 cm como máximo (siendo apto para acuarios a partir de 80 litros), un Pleco común supera los 40 a 50 cm de longitud en apenas dos años, requiriendo estanques o volúmenes masivos de más de 400 a 600 litros. Además, un Pleco gigante produce una carga orgánica colosal que colapsa los filtros estándar y puede raspar la mucosa protectora de peces de costado plano mientras duermen.',
        'La distinción morfológica clave en ejemplares maduros reside en el hocico: los machos de Ancistrus desarrollan llamativos tentáculos carnosos ramificados en la zona frontal y nasal (odontodos modificados), mientras que los Plecos comunes conservan un hocico plano y liso sin tentáculos dérmicos.',
      ],
      bulletPoints: [
        'Talla adulta Ancistrus: 10–15 cm (apto para acuarios a partir de 80 L).',
        'Talla adulta Pleco Común (Pterygoplichthys pardalis / disjunctivus): 40–55 cm (inviable en acuarios medianos).',
        'Tentáculos dérmicos rostrales: característicos de los machos maduros de Ancistrus.',
        'Aleta dorsal: los plecos de gran porte del género Pterygoplichthys poseen una aleta dorsal prolongada con 11–14 radios ramificados; Ancistrus posee una dorsal moderada con 7–8 radios ramificados (1 espina + 7-8 radios).',
      ],
      callout: {
        tone: 'alert',
        title: 'Verifica la especie antes de comprar',
        content:
          'Pregunta siempre el nombre científico en tienda. Si está etiquetado como «Plecostomus común» o «Pterygoplichthys», no es un Ancistrus y crecerá hasta tamaños inmanejables para un acuario doméstico estándar.',
      },
    },
    {
      id: 'ecologia-trofica-madera-biofilm',
      title: '2. Ecología Trófica: El Papel Real de los Troncos y la Dieta de Fondo',
      badge: 'Nutrición y Madera',
      paragraphs: [
        'Existe en la afición el mito extendido de que el Ancistrus es un xilófago obligado que digiere la celulosa y la lignina de la madera como alimento principal, de forma similar a las termitas. La investigación ictiológica ha desmentido esta creencia: a diferencia de géneros altamente especializados como Panaque o Panaqolus (que albergan microbiota endosimbiótica para la fermentación de madera), el Ancistrus carece de adaptaciones enzimáticas para asimilar la celulosa como nutriente calórico principal.',
        '¿Por qué es entonces tan recomendable incorporar troncos de madera natural (Mopani, Manglar, Raíz de brezo o Manzanita) en su acuario? Porque la madera sumergida cumple tres funciones biológicas esenciales:',
        '1. Superficie de pastoreo de biofilm: la madera porosa retiene bacterias benéficas, hongos microscópicos, levaduras y microalgas (el perifiton) que el Ancistrus raspa constantemente con sus dientes en hilera.',
        '2. Refugio sombrío diurno: los troncos aportan cavidades oscuras donde el pez se ancla con su disco oral para descansar durante las horas de luz.',
        '3. Fibra dietética insoluble: al raspar el biofilm, ingiere pequeñas cantidades de fibra leñosa que estimula mecánicamente el peristaltismo de su largo tracto digestivo.',
        'Las algas de los cristales NO son suficientes para nutrirlo. Un ejemplar que no recibe aporte complementario sufrirá inanición lenta (vientre hundido). Su dieta debe sustentarse en pastillas de fondo con espirulina administradas preferentemente al anochecer y vegetales frescos escaldados.',
      ],
      bulletPoints: [
        'Base nutricional: pastillas o discos de fondo ricos en espirulina y vegetales.',
        'Vegetales frescos (2 a 3 veces por semana): calabacín, pepino y hojas de espinaca escaldadas 1 minuto.',
        'Retirada de restos: retira siempre los vegetales del acuario tras 12-18 horas para no degradar el agua.',
        'Troncos naturales: indispensables como sustrato de biofilm y refugio, no como sustituto de alimento real.',
      ],
      callout: {
        tone: 'info',
        title: 'Cómo detectar la desnutrición en Ancistrus',
        content:
          'Un Ancistrus sano muestra el vientre ligeramente redondeado y activo pastoreo. Si observas el vientre plano o cóncavo (hundido), el pez no está encontrando alimento suficiente y requiere suplementación inmediata con pastillas de fondo.',
      },
    },
    {
      id: 'habitos-nocturnos-sustrato',
      title: '3. Hábitos Nocturnos, Organización del Sustrato y Territorialidad',
      badge: 'Comportamiento Bentónico',
      paragraphs: [
        'El Ancistrus es un habitante predominantemente crepuscular y nocturno. Durante el día pasa la mayor parte del tiempo resguardado en grietas, debajo de troncos o en el interior de cuevas, adherido firmemente mediante la presión negativa de su ventosa bucal. Forzarlo a estar a la vista con luces intensas y sin escondites le genera estrés crónico.',
        'El sustrato del fondo debe ser de arena de sílice fina o grava redondeada sin bordes afilados. Las gravas volcánicas cortantes erosionan su vientre desnudo y dañan los delicados odontodos que cubren sus aletas pectorales.',
        'En cuanto a la convivencia intraespecífica, los machos adultos son territoriales respecto a las mejores cuevas. En acuarios de 80 a 100 litros es conveniente mantener un único macho (o un macho con una o dos hembras). Si se desean mantener dos machos, el acuario debe medir al menos 120 cm de largo y contar con múltiples cuevas orientadas en direcciones opuestas para evitar disputas.',
      ],
      bulletPoints: [
        'Cuevas obligatorias: tubos de cerámica, medios cocos o huecos bajo raíces con una sola entrada.',
        'Sustrato idóneo: arena fina o grava de río redondeada de 1 a 3 mm.',
        'Excelente compañero comunitario: ignora por completo a peces de superficie y columna media (Tetras, Rasboras, etc.).',
      ],
    },
    {
      id: 'dimorfismo-reproduccion-cueva',
      title: '4. Dimorfismo Sexual y Reproducción Parental en Cueva',
      badge: 'Morfología y Cría',
      paragraphs: [
        'El dimorfismo sexual en Ancistrus es uno de los más fascinantes de la ictiología de agua dulce. Al alcanzar la madurez sexual (a partir de los 7–8 cm de talla), los machos desarrollan una profusa corona de tentáculos dérmicos carnosos ramificados sobre el hocico y a lo largo de la línea media de la frente. Las hembras, en cambio, carecen de tentáculos frontales o presentan únicamente una hilera diminuta de cerdas no ramificadas alrededor del labio superior.',
        'La reproducción en el acuario doméstico es relativamente sencilla si se les proporciona una cueva estrecha donde el macho pueda anclarse. Tras el cortejo, la hembra deposita un racimo de 30 a 100 huevos de color naranja intenso adheridos al techo o pared interior de la cueva, tras lo cual el macho la expulsa y asume en exclusiva la paternidad.',
        'Durante 4 a 7 días, el macho permanece en la boca de la cueva abanicando los huevos con sus aletas pectorales para mantener una oxigenación constante y evitar la proliferación de hongos saprolegniales. Tras la eclosión, los alevines consumen su saco vitelino y emergen de la cueva como réplicas diminutas de 1 cm listas para pastorear biofilm.',
      ],
      bulletPoints: [
        'Machos: tentáculos largos y ramificados en frente y hocico.',
        'Hembras: hocico liso o con finas cerdas marginales no ramificadas.',
        'Cuidado paternal: el macho custodia la puesta hasta la salida de las crías sin alimentarse.',
      ],
    },
  ],
  interactiveType: 'ancistrus-comparison',
  varietiesSection: {
    title: 'Loricáridos y Especies Bentónicas en PezCode',
    subtitle:
      'Explora las fichas de loricáridos y especies de fondo del catálogo. Nota taxonómica: el género Otocinclus pertenece a la subfamilia Hypoptopomatinae y constituye un taxón diferenciado de Ancistrus (subfamilia Hypostominae):',
    items: [
      {
        id: 'ancistrus',
        name: 'Ancistrus sp. Común',
        badge: 'Género Ancistrus',
        description:
          'Loricárido acorazado de hocico barbado (10-15 cm). Excelente raspador de biofilm e idóneo para acuarios comunitarios medianos.',
        href: '/atlas/ancistrus',
      },
      {
        id: 'otocinclus',
        name: 'Otocinclus (Loricárido Enano)',
        badge: 'Género Otocinclus',
        description:
          'Loricárido enano (3-4 cm, Hypoptopomatinae). Come-algas especializado en superficies de hojas y cristales; requiere grupo de 6+.',
        href: '/atlas/otocinclus',
      },
      {
        id: 'otocinclus-zebra',
        name: 'Otocinclus Zebra',
        badge: 'Otocinclus cocama',
        description:
          'Especie amazónica enana con patrón blanco y negro. Requiere acuarios plantados maduros y estables con abundante perifiton.',
        href: '/atlas/otocinclus-zebra',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Cómo puedo diferenciar en la tienda un Ancistrus de un Pleco Común juvenil?',
      answer:
        'Fíjate en dos rasgos morfológicos clave: 1) Los radios de la aleta dorsal: en Ancistrus la dorsal cuenta con 7 u 8 radios ramificados (aleta moderada), mientras que en los plecos vela frecuentemente comercializados (género Pterygoplichthys) la dorsal es muy prolongada con 11 a 14 radios ramificados. 2) La morfología del hocico: al madurar, los machos de Ancistrus desarrollan tentáculos dérmicos carnosos ramificados. Adicionalmente, especies del género Hypostomus (también llamadas plecos) tienen 7-8 radios pero carecen de tentáculos y superan los 30 cm de longitud.',
    },
    {
      question: '¿Es obligatorio poner troncos de madera en el acuario del Ancistrus?',
      answer:
        'Sí, es muy recomendable, pero no porque el Ancistrus digiera la madera como alimento calórico principal (no es xilófago estricto). La madera sumergida actúa como sustrato para el crecimiento de biofilm bacteriano y perifiton que el pez raspa de forma natural, proporciona refugio diurno oscuro indispensable para su bienestar y aporta fibra leñosa insoluble que favorece su digestión.',
      relatedGuide: {
        label: 'Ver Guía de Loricáridos de Fondo',
        href: '/aprende/guia-loricariidos',
      },
    },
    {
      question: '¿Qué vegetales frescos puedo darle y cómo se deben preparar?',
      answer:
        'El calabacín y el pepino son los vegetales preferidos por el Ancistrus. Córtalos en rodajas de 1-2 cm y escáldalos en agua hirviendo durante 1 minuto (o 30 segundos en microondas en un poco de agua) para que se ablanden y se hundan con facilidad. Puedes sujetar la rodaja con una cucharita de acero inoxidable o un clip de acuario. Retira siempre cualquier resto a las 12-18 horas para no enturbiar el agua.',
      relatedGuide: {
        label: 'Ver Guía de Nutrición y Vegetales',
        href: '/aprende/nutricion',
      },
    },
  ],
  citation: {
    author: 'Eschmeyer’s Catalog of Fishes / FishBase',
    work: 'Ancistrus Kner, 1854 - Loricariidae: Hypostominae (Genus Summary)',
    link: 'https://www.fishbase.se/summary/GenusSummary.php?ID=Ancistrus',
    label: 'Ficha de Género en FishBase / Catalog of Fishes',
    databaseName: 'FishBase & Eschmeyer’s Catalog of Fishes',
    verifiedNotes:
      'Registro taxonómico para el género Ancistrus Kner, 1854. Familia Loricariidae, subfamilia Hypostominae, tribu Ancistrini. Talla adulta 10-15 cm, disco suctor con odontodos interoperculares y tentáculos cefálicos.',
  },
};

