import { SpeciesEditorialV2 } from '../types';

export const coryV2Data: SpeciesEditorialV2 = {
  fishId: 'cory',
  heroBadge: 'Guía Especializada de Siluriformes Bentónicos y Bienestar Social',
  seoTitle: 'Corydoras (Pez Basurero) - Guía Real de Cuidados, Sustrato y Cardumen | Pezcode',
  seoDescription: 'Aprende a cuidar a las Corydoras: sustrato de arena fina obligatoria, cardumen de mínimo 6, prohibición estricta de sal y alimentación bentónica específica.',
  searchIntentTarget: 'Cómo cuidar Corydoras, qué sustrato usar para no cortar sus barbillones, mitos de pez basurero y parámetros de agua.',
  leadSummary:
    'Las Corydoras (género Corydoras y afines dentro de la familia Callichthyidae) son los siluriformes bentónicos más pacíficos, simpáticos y apreciados de la acuariofilia mundial. Nativas de las cuencas fluviales de Sudamérica (desde el Amazonas y el Orinoco hasta el río Paraná), estas especies presentan dos hileras de placas óseas superpuestas a modo de armadura y un delicado juego de barbillones sensoriales alrededor de la boca. Como calíctido bentónico, cargan erróneamente con el peligroso estigma de ser llamadas "peces limpiadores o basureros": NO comen excrementos de otros peces, sufren mutilaciones irreversibles sobre gravas cortantes o volcánicas y mueren intoxicadas si se añaden tratamientos comunes con sal marina. Su bienestar exige arena fina de sílice, pastillas de fondo ricas en proteína animal y un cardumen homogéneo de al menos 6 congéneres.',
  verifiedParams: {
    temp: '20–26°C (según especie: C. paleatus 18–23°C; C. aeneus 22–26°C; C. sterbai 24–28°C)',
    ph: '6.0 – 7.5 (ligeramente ácido a neutro con buena estabilidad)',
    gh: '3 – 12 dGH (agua blanda a moderadamente blanda)',
    minAquarium: 'Mínimo 60–80 Litros (priorizando superficie de fondo de al menos 60x30 cm)',
    adultSize: '4.5 – 7.0 cm (según especie específica del grupo)',
    dietCategory: 'Bentívoro omnívoro / Microdepredador de sustrato (exige proteína animal)',
    socialBehavior: 'Cardumen bentónico pacífico, gregario y no territorial',
    swimmingZone: 'Estrato bentónico inferior con ascensos esporádicos para respirar aire',
  },
  sections: [
    {
      id: 'anatomia-barmadura',
      title: '1. Anatomía Bentónica: Placas Óseas Dérmicas y Barbillones Sensoriales',
      badge: 'Morfología Fisiológica',
      paragraphs: [
        'A diferencia de la mayoría de los peces teleósteos, las Corydoras carecen por completo de escamas dérmicas tradicionales. En su lugar, su cuerpo está protegido por dos filas longitudinales de placas óseas dérmicas imbricadas que se solapan como un tejado, dotándolas de una protección mecánica eficaz frente a ataques de depredadores pequeños (de ahí el nombre griego *kory* = casco y *doras* = piel/coraza).',
        'Su herramienta biológica más especializada son los **barbillones sensoriales** que rodean la mandíbula inferior. Estos apéndices filiformes están densamente poblados de receptores quimiosensoriales y mecanosensoriales que les permiten "oler" y "sentir" pequeños invertebrados, gusanos y partículas nutritivas enterradas a varios milímetros de profundidad bajo el lodo o la arena de los ríos.',
        'Los radios de sus aletas pectorales y dorsal están modificados en espinas óseas rígidas y afiladas que pueden trabar rígidamente al sentirse amenazadas. Al manipularlas con redes de malla fina, estas espinas pueden enredarse fácilmente y desgarrarse si no se actúa con paciencia.',
      ],
      bulletPoints: [
        'Cuerpo acorazado con dos hileras de placas óseas en lugar de escamas.',
        'Barbillones táctiles y químicos indispensables para detectar el alimento en el lecho.',
        'Espinas pectorales eréctiles: nunca manipular con movimientos bruscos.',
      ],
    },
    {
      id: 'sustrato-obligatorio-arena',
      title: '2. El Sustrato Obligatorio: Por Qué la Arena Fina es Innegociable',
      badge: 'Ingeniería del Acuario',
      paragraphs: [
        'En los cursos fluviales sudamericanos, las Corydoras pasan la mayor parte del día tamizando sedimentos finos: introducen su hocico en el lecho hasta los ojos, inhalan los granos y los expulsan a través de las hendiduras operculares, reteniendo en la cavidad bucofaríngea los microorganismos y gusanos comestibles.',
        'Si un acuario se monta con grava volcánica, cuarzo triturado o sustratos artificiales con cantos afilados, el movimiento continuo de hurgar actúa como una lija abrasiva sobre los barbillones. En pocas semanas, los barbillones se desgastan hasta la base, sangran y se colonizan por bacterias oportunistas como *Flavobacterium* o *Aeromonas*, provocando necrosis irreversible y la pérdida del sentido del gusto del pez.',
        'El único lecho ético y biológicamente adecuado para cualquier especie de Corydoras es la **arena de sílice fina (0.2 a 0.8 mm) de grano redondeado** o, como mínimo, grava rodada pulida de río de granulometría no superior a 1-2 mm.',
      ],
      callout: {
        tone: 'alert',
        title: 'Mito del sustrato cortante y la pérdida de barbillones',
        content:
          'La creencia de que "los barbillones se desgastan por mala calidad de agua" es solo media verdad: la herida primaria la causan las aristas cortantes del sustrato, y las bacterias del fondo infectan la herida abierta. Con arena fina, los barbillones permanecen intactos toda la vida.',
      },
    },
    {
      id: 'respiracion-intestinal-oxigeno',
      title: '3. Fisiología Respiratoria: Respiración Intestinal Aérea y Oxígeno',
      badge: 'Fisiología Adaptativa',
      paragraphs: [
        'Las aguas de los meandros y llanuras de inundación donde evolucionaron las Corydoras experimentan estiajes pronunciados con caídas drásticas de oxígeno disuelto. Como respuesta adaptativa, desarrollaron un mecanismo de **respiración aérea accesoria a través del epitelio vascularizado del intestino posterior**.',
        'Con frecuencia, el acuarista observará a una Corydora dispararse a toda velocidad desde el fondo hacia la superficie, romper la película superficial para "tragar" una burbuja de aire y regresar de inmediato al fondo. El oxígeno gaseoso se absorbe a través del torrente sanguíneo del tracto digestivo y el aire desoxigenado restante se expele por el ano.',
        'Este comportamiento es completamente normal si ocurre de forma esporádica (1 o 2 veces por hora). Sin embargo, si todo el grupo sube constantemente a respirar a superficie cada pocos minutos, es una señal de alarma crítica que indica falta grave de oxígeno disuelto en el fondo o intoxicación por nitritos (NO2).',
      ],
      bulletPoints: [
        'Respiración aérea intestinal facultativa: subir a tragar aire es un comportamiento natural.',
        'Espacio libre indispensable: dejar siempre 2 a 3 cm entre la superficie del agua y la tapa del acuario.',
        'Buena oxigenación en el estrato bajo: la corriente de retorno del filtro debe mantener el fondo bien ventilado.',
      ],
    },
    {
      id: 'gregarismo-bentonico',
      title: '4. Gregarismo Bentónico y la Regla de Especie Homogénea',
      badge: 'Etología Social',
      paragraphs: [
        'Las Corydoras son peces estrictamente gregarios que en la naturaleza se desplazan en cardúmenes de cientos o miles de individuos sobre los bancos de arena. En el acuario doméstico, mantener una Corydora solitaria o una simple pareja es una forma inadvertida de maltrato conductual.',
        'Privadas de congéneres, las Corydoras entran en un estado de letargo y miedo crónico: permanecen petrificadas en los rincones más oscuros y solo se mueven presas del pánico. Al integrar un grupo adecuado de **al menos 6 ejemplares de la misma especie**, el cambio es inmediato: el grupo nada sincronizado, busca alimento con descaro durante el día y descansa en racimos comunitarios.',
        'Un error frecuente en tiendas es comprar "una de cada" (ej. 1 Panda, 1 Pimienta, 1 Sterbai, 1 Albina). Aunque no se agreden, las distintas especies poseen dialectos químicos y etológicos ligeramente distintos y prefieren agruparse con congéneres idénticos.',
      ],
      bulletPoints: [
        'Cardumen mínimo indispensable: 6 ejemplares de la MISMA especie.',
        'Acuario con fondo despejado: evitar que las plantas ocupen el 100% del sustrato; necesitan "playas" libres.',
        'Compañeros ideales: peces de aguas medias y altas que no disputen el lecho ni los muerdan.',
      ],
    },
    {
      id: 'nutricion-no-basurero',
      title: '5. Desmitificación Nutricional: El Mito Peligroso del "Pez Basurero"',
      badge: 'Alimentación Real',
      paragraphs: [
        'Probablemente ningún pez en la historia de la acuariofilia ha sufrido tantas negligencias nutricionales como las Corydoras debido a la etiqueta comercial de "pez basurero".',
        'Las Corydoras son **bentívoros y microdepredadores**: necesitan proteínas de alta calidad, lípidos y vitaminas al igual que cualquier otro pez. Esperar que sobrevivan alimentándose de los "restos que caen" de los tetras o de los excrementos acumulados es condenarlas a una inanición progresiva.',
        'La dieta debe fundamentarse en pastillas o tabletas de fondo específicas de hundimiento rápido que contengan harina de pescado blanco, krill, artemia e insectos, administradas de preferencia poco después de apagarse la iluminación del acuario para evitar que los peces de superficie se las arrebaten antes de llegar al sustrato.',
      ],
      bulletPoints: [
        'Pastillas de fondo específicas para peces bentónicos con alta concentración de proteína.',
        'Alimentación nocturna: añadir la pastilla 15 minutos tras apagarse la luz para asegurar su consumo.',
        'Suplemento vivo o congelado semanal: larva roja, tubifex cultivado o daphnias que alcancen el fondo.',
      ],
      callout: {
        tone: 'warning',
        title: 'Las Corydoras NO comen excrementos de otros peces',
        content:
          'Ningún vertebrado sobrevive metabolizando heces de otras especies. Las heces no tienen valor nutricional asimilable; deben retirarse mediante el sifonado regular del acuario.',
      },
    },
    {
      id: 'sanidad-prohibicion-sal',
      title: '6. Sanidad y Advertencia Crítica: Intolerancia Absoluta a la Sal y Cobre',
      badge: 'Medicina Veterinaria Preventiva',
      paragraphs: [
        'La ausencia de escamas queratinizadas en los siluriformes callíctidos los vuelve extraordinariamente vulnerables a la permeabilidad química de su piel. Dos tratamientos habituales de acuariofilia general resultan letales para las Corydoras:',
        '1. **Cloruro de Sodio (Sal Marina o Sal de Acuario)**: Muchos aficionados añaden sal como remedio casero para parásitos o bacterias. La piel de las Corydoras sufre una quemadura osmótica severa ante la salinidad; sus riñones colapsan y los peces mueren en pocas horas por shock osmorregulador. **NUNCA utilices sal en acuarios con Corydoras**.',
        '2. **Medicamentos con Cobre Libre o Verde de Malaquita concentrado**: Al carecer de barrera escamosa protectora, absorben los iones metálicos y tintes orgánicos a dosis mucho más bajas que los carácidos o ciprínidos. Ante tratamientos sanitarios, utiliza siempre la mitad de la dosis indicada por el fabricante o aísla a los compañeros en acuario enfermería.',
      ],
      bulletPoints: [
        'Sal de acuario estrictamente prohibida en urnas con siluriformes.',
        'Dosificación prudente de medicamentos: reducir al 50% cualquier principio activo fuerte.',
        'Respetar las temperaturas biológicas: *Corydoras paleatus* es subtropical (20–23°C); mantenerla a 28°C la sofoca metabólicamente.',
      ],
    },
  ],
  interactiveType: 'corydoras-substrate-guide',
  varietiesSection: {
    title: 'Especies de Corydoras Disponibles en el Catálogo',
    subtitle: 'Conoce las especies específicas del género presentes en el Atlas',
    items: [
      {
        id: 'corydoras-pimienta',
        name: 'Corydoras Pimienta (C. paleatus)',
        badge: 'Agua Templada',
        description: 'Especie clásica originaria de la cuenca del Plata, idónea para acuarios sin calentador (18–23°C).',
        href: '/atlas/corydoras-pimienta',
      },
      {
        id: 'corydoras-panda',
        name: 'Corydoras Panda (C. panda)',
        badge: 'Ríos Claros',
        description: 'Especie peruana de aguas frescas y oxigenadas con característico antifaz negro en los ojos.',
        href: '/atlas/corydoras-panda',
      },
      {
        id: 'corydoras-sterbai',
        name: 'Corydoras Sterbai (C. sterbai)',
        badge: 'Tolerante al Calor',
        description: 'Especie amazónica con aletas pectorales anaranjadas brillante capaz de tolerar hasta 28–29°C.',
        href: '/atlas/corydoras-sterbai',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Por qué mis Corydoras han perdido los barbillones?',
      answer:
        'La causa principal casi siempre es un sustrato inadecuado con aristas cortantes (grava volcánica, cuarzo afilado o grava gruesa no pulida) que desgarra mecánicamente el tejido dérmico. La herida abierta se infecta posteriormente con bacterias del fondo. Cambia de inmediato el sustrato a arena fina de sílice y mantén el agua impecable para favorecer su regeneración parcial.',
    },
    {
      question: '¿Puedo mezclar 2 corydoras panda con 2 pimienta y 2 albinas?',
      answer:
        'Aunque convivirán pacíficamente sin pelear, no formarán un cardumen biológico óptimo. Cada especie de Corydoras se siente más segura y cohesionada junto a congéneres de su misma especie. Es mucho más enriquecedor para su bienestar mantener un grupo de 6 u 8 individuos de una única variedad.',
    },
    {
      question: '¿Por qué una Corydora nada disparada hacia arriba y vuelve a bajar?',
      answer:
        'Es su mecanismo de respiración intestinal aérea accesoria. Suben a la superficie para tragar una pequeña burbuja de aire atmosférico y absorber oxígeno a través de los capilares del intestino. Si lo hacen de forma ocasional es completamente normal y signo de vitalidad.',
    },
    {
      question: '¿Dónde puedo consultar una guía detallada sobre reproducción y especies de Corydoras?',
      answer:
        'Disponemos de un recurso monográfico exhaustivo donde profundizamos en las técnicas de desove, tipos de arenas y acondicionamiento estacional para las distintas especies del género.',
      relatedGuide: {
        label: 'Guía Maestra de Corydoras',
        href: '/aprende/guia-corydoras',
      },
    },
    {
      question: '¿Puedo usar sal para curar el punto blanco si tengo Corydoras?',
      answer:
        'NO. Las Corydoras carecen de escamas y su mucosa no tolera el cloruro de sodio. La sal marina o sal de acuario les provoca shock osmótico y fallo renal rápido. Utiliza medicamentos comerciales específicos (antisépticos y antiparasitarios libres de cobre) a media dosis y sin añadir sal, garantizando una oxigenación constante.',
    },
  ],
  citation: {
    author: 'Lacépède, B. G. E. (1803) / Nijssen & Isbrücker (1980)',
    work: 'Histoire naturelle des poissons (Corydoras) / A review of the genus Corydoras (Callichthyidae, Siluriformes).',
    link: 'https://www.fishbase.se/summary/Corydoras-paleatus.html',
    label: 'FishBase — Taxonomía y Hábitat de Corydoras',
    databaseName: 'FishBase & Eschmeyer Catalog of Fishes',
    verifiedNotes:
      'Género ampliamente diversificado en Sudamérica neotropical. Fisiología acorazada osteodérmica y respiración intestinal accesoria auditada zoológicamente.',
  },
};
