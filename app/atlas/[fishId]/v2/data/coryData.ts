import { SpeciesEditorialV2 } from '../types';

export const coryV2Data: SpeciesEditorialV2 = {
  fishId: 'cory',
  heroBadge: 'Guía Especializada de Siluriformes Bentónicos y Bienestar Social',
  seoTitle: 'Corydoras (Pez Basurero) - Guía Real de Cuidados, Sustrato y Cardumen | Pezcode',
  seoDescription: 'Aprende a cuidar a las Corydoras: sustrato de arena fina para barbillones, cardumen de mínimo 6, sensibilidad osmótica a la sal y alimentación bentónica específica.',
  searchIntentTarget: 'Cómo cuidar Corydoras, qué sustrato usar para no dañar sus barbillones, mitos de pez basurero y parámetros de agua.',
  leadSummary:
    'Las Corydoras (subfamilia Corydoradinae dentro de la familia Callichthyidae, recientemente revisada filogenéticamente por Dias et al. en 2024 en linajes como Hoplisoma, Osteogaster y Brochis) son los siluriformes bentónicos más pacíficos y apreciados de la acuariofilia mundial. Nativas de las cuencas fluviales de Sudamérica, estas especies presentan dos hileras de placas óseas dérmicas superpuestas a modo de armadura y barbillones sensoriales especializados en el lecho. Como calíctido bentónico, cargan erróneamente con el estigma de "peces basureros": NO comen excrementos de otros peces, sufren desgaste en los barbillones sobre gravas cortantes combinado con suciedad orgánica y su osmorregulación se resiente si se usa sal de acuario de forma rutinaria. Su bienestar exige arena fina de sílice limpia, pastillas ricas en proteína animal y un cardumen homogéneo de al menos 6 congéneres.',
  verifiedParams: {
    temp: '20–26°C (según especie: H. paleatum 18–23°C; Osteogaster aenea 22–26°C; H. sterbai 24–28°C)',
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
      title: '1. Anatomía Bentónica: Placas Óseas Dérmicas, Barbillones y Revisión Taxonómica 2024',
      badge: 'Morfología y Filogenia',
      paragraphs: [
        'A diferencia de la mayoría de los peces teleósteos, las Corydoras carecen por completo de escamas dérmicas tradicionales. En su lugar, su cuerpo está protegido por dos filas longitudinales de placas óseas dérmicas imbricadas que se solapan como un tejado, dotándolas de una protección mecánica eficaz frente a ataques de depredadores pequeños (de ahí el nombre griego *kory* = casco y *doras* = piel/coraza).',
        'Su herramienta biológica más especializada son los **barbillones sensoriales** que rodean la mandíbula inferior. Estos apéndices filiformes están densamente poblados de receptores quimiosensoriales y mecanosensoriales que les permiten "oler" y "sentir" pequeños invertebrados, gusanos y partículas nutritivas enterradas a varios milímetros de profundidad bajo el lodo o la arena de los ríos.',
        'Los radios de sus aletas pectorales y dorsal están modificados en espinas óseas rígidas que pueden trabar al sentirse amenazadas. Al manipularlas con redes de malla fina, estas espinas pueden enredarse fácilmente y desgarrarse si no se actúa con paciencia.',
        'En 2024, un estudio filogenómico fundamental publicado por Dias et al. en el *Zoological Journal of the Linnean Society* (DOI: 10.1093/zoolinnean/zlae053) redefinió la subfamilia Corydoradinae. Especies tradicionales de Corydoras han sido reasignadas a géneros revalidados y erigidos como *Hoplisoma* (para especies como *Hoplisoma paleatum*, *Hoplisoma panda* y *Hoplisoma sterbai*), *Osteogaster* (para *Osteogaster aenea*) o *Gastrodermus* (para *Gastrodermus pygmaeus*). Aunque en el comercio acuarístico se mantiene "Corydoras" como nombre común paraguas, documentar su verdadera taxonomía refleja el compromiso de PezCode con el rigor zoológico.',
      ],
      bulletPoints: [
        'Cuerpo acorazado con dos hileras de placas óseas dérmicas en lugar de escamas.',
        'Barbillones táctiles y quimiorreceptores indispensables para detectar el alimento en el lecho.',
        'Espinas pectorales rígidas de defensa: manipular con cuidado para evitar atrapamientos.',
        'Actualización taxonómica 2024 (Dias et al., zlae053): linajes revalidados como *Hoplisoma* (paleatum, panda, sterbai), *Osteogaster* (aenea) y *Brochis*.',
      ],
    },
    {
      id: 'sustrato-obligatorio-arena',
      title: '2. El Sustrato Obligatorio: Por Qué la Arena Fina es Innegociable',
      badge: 'Ingeniería del Acuario',
      paragraphs: [
        'En los cursos fluviales sudamericanos, las Corydoras pasan la mayor parte del día tamizando sedimentos finos: introducen su hocico en el lecho hasta los ojos, inhalan los granos y los expulsan a través de las hendiduras operculares, reteniendo en la cavidad bucofaríngea los microorganismos y gusanos comestibles.',
        'Si un acuario se monta con grava volcánica, cuarzo triturado o sustratos artificiales con cantos afilados, el movimiento continuo de tamizado genera microlesiones por abrasión mecánica. Si este daño físico coincide con acumulación de detritos orgánicos y colonización bacteriana oportunista en el fondo (*Flavobacterium columnare*, *Aeromonas* spp.), se desencadena una infección secundaria que erosiona los barbillones hasta la base, comprometiendo gravemente la capacidad del pez para forrajear.',
        'El lecho biológicamente más adecuado y seguro para cualquier especie de Corydoradinae es la **arena de sílice fina (0.2 a 0.8 mm) de grano redondeado e inerte** o, como alternativa, grava rodada pulida de río de granulometría no superior a 1-2 mm, acompañada de sifonados suaves periódicos.',
      ],
      callout: {
        tone: 'alert',
        title: 'Desgaste de barbillones: un problema multifactorial',
        content:
          'La pérdida de barbillones no es atribuible a un solo factor: la interacción entre bordes cortantes (abrasión mecánica) y la carga bacteriana acumulada en fondos sucios o con detritos en descomposición es la causa real de la necrosis. La arena fina y la buena higiene del lecho mantienen los barbillones íntegros de por vida.',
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
        'Privadas de congéneres, las Corydoras entran en un estado de letargo y timidez extrema: permanecen inmóviles en los rincones más sombríos y solo se mueven presas del sobresalto. Al integrar un grupo adecuado de **al menos 6 ejemplares de la misma especie**, el cambio conductual es notable: el grupo nada coordinado, busca alimento con descaro durante el día y descansa en racimos comunitarios.',
        'Un error frecuente en tiendas es adquirir "una de cada" (ej. 1 Panda, 1 Pimienta, 1 Sterbai). Aunque conviven en armonía sin agresión, las distintas especies poseen dialectos químicos y etológicos particulares y prefieren agruparse con congéneres idénticos.',
      ],
      bulletPoints: [
        'Cardumen mínimo indispensable: 6 ejemplares de la MISMA especie.',
        'Acuario con fondo despejado: evitar que las plantas ocupen el 100% del sustrato; necesitan "playas" libres.',
        'Compañeros ideales: peces de aguas medias y altas que no disputen el lecho ni los intimiden.',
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
      id: 'sanidad-sensibilidad-quimica',
      title: '6. Sanidad y Medicina Preventiva: Sensibilidad Osmótica y Manejo Farmacológico',
      badge: 'Medicina Veterinaria Acuática',
      paragraphs: [
        'La ausencia de escamas queratinizadas en los siluriformes callíctidos los vuelve particularmente receptivos a la composición química del medio acuático. Dos aspectos sanitarios exigen un manejo riguroso:',
        '1. **Cloruro de Sodio (Sal de Acuario y Sal Marina)**: Los calíctidos son peces dulceacuícolas estenohalinos con un epitelio cutáneo altamente permeable. La adición rutinaria y continuada de sal al agua del acuario comunitario altera su gradiente osmótico e incrementa el esfuerzo de osmorregulación renal. Salvo baños terapéuticos muy breves, estrictamente controlados y monitorizados (por ejemplo, para mitigar toxicidad aguda por nitritos bajo supervisión técnica o veterinaria), debe evitarse el uso permanente de sal en acuarios con siluriformes.',
        '2. **Manejo Farmacológico y Sensibilidad a Principios Activos**: Debido a la permeabilidad de su piel, las Corydoras pueden presentar mayor sensibilidad ante antiparasitarios como el verde de malaquita, la formalina o medicamentos basados en sales de cobre libre. No obstante, no existe una regla matemática universal que justifique reducir arbitrariamente todos los medicamentos a la mitad de dosis. La concentración y duración del tratamiento deben ajustarse según las especificaciones del fabricante para peces bentónicos, la naturaleza del patógeno y el criterio de un profesional veterinario especializado.',
      ],
      bulletPoints: [
        'Evitar la adición rutinaria de sal en el agua de mantenimiento para preservar su equilibrio osmótico.',
        'Posología farmacológica adaptada: consultar las instrucciones para siluriformes y evitar compuestos cúpricos libres.',
        'Respetar las temperaturas biológicas: *Hoplisoma paleatum* procede de cuencas templadas (18–23°C); *Hoplisoma sterbai* tolera aguas cálidas (24–28°C). Mantener especies de aguas frescas a 28°C de forma continua acelera su metabolismo perjudicialmente.',
      ],
    },
  ],
  interactiveType: 'corydoras-substrate-guide',
  varietiesSection: {
    title: 'Especies y Linajes de Corydoradinae en el Catálogo',
    subtitle: 'Conoce las especies del grupo presentes en el Atlas según su clasificación moderna',
    items: [
      {
        id: 'corydoras-pimienta',
        name: 'Corydoras Pimienta (Hoplisoma paleatum)',
        badge: 'Agua Templada',
        description: 'Especie clásica de la cuenca del Plata (reubicada en Hoplisoma), idónea para acuarios sin calentador (18–23°C).',
        href: '/atlas/corydoras-pimienta',
      },
      {
        id: 'corydoras-panda',
        name: 'Corydoras Panda (Hoplisoma panda)',
        badge: 'Ríos Claros',
        description: 'Especie peruana de aguas frescas y oxigenadas con característico antifaz negro en los ojos (reubicada en Hoplisoma).',
        href: '/atlas/corydoras-panda',
      },
      {
        id: 'corydoras-sterbai',
        name: 'Corydoras Sterbai (Hoplisoma sterbai)',
        badge: 'Tolerante al Calor',
        description: 'Especie amazónica con aletas pectorales anaranjadas (reubicada en Hoplisoma según Dias et al. 2024 y Eschmeyer) capaz de tolerar 26–28°C.',
        href: '/atlas/corydoras-sterbai',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Por qué mis Corydoras han perdido los barbillones?',
      answer:
        'Es un problema multifactorial: las partículas cortantes (grava volcánica o cuarzo afilado) causan microtraumatismos mecánicos por abrasión, mientras que la acumulación de detritos orgánicos y colonización bacteriana oportunista en el fondo (*Flavobacterium*, *Aeromonas*) infecta el tejido. Cambiar a arena fina de sílice y mantener una higiene rigurosa del lecho permite prevenirlo y favorece la cicatrización.',
    },
    {
      question: '¿Puedo mezclar 2 corydoras panda con 2 pimienta y 2 albinas?',
      answer:
        'Aunque convivirán pacíficamente sin pelear, no formarán un cardumen biológico óptimo. Cada especie de Corydoradinae se siente más segura y cohesionada junto a congéneres de su misma especie. Es mucho más enriquecedor para su bienestar mantener un grupo de 6 u 8 individuos de una única variedad.',
    },
    {
      question: '¿Por qué una Corydora nada disparada hacia arriba y vuelve a bajar?',
      answer:
        'Es su mecanismo de respiración intestinal aérea accesoria. Suben a la superficie para tragar una pequeña burbuja de aire atmosférico y absorber oxígeno a través de los capilares del intestino posterior. Si lo hacen de forma ocasional es completamente normal y signo de vitalidad.',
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
        'No es aconsejable la sal como tratamiento general en el acuario comunitario. La mucosa y piel permeable de los calíctidos sufren estrés osmótico bajo salinidad continuada. Para tratar ectoparásitos como *Ichthyophthirius multifiliis*, recurre a medicamentos veterinarios específicos libres de cobre, respetando las instrucciones del prospecto para siluriformes o tratando en un acuario hospital con fuerte oxigenación.',
    },
  ],
  citation: {
    author: 'Dias, A. C. et al. (2024) / Lacépède, B. G. E. (1803) / Nijssen & Isbrücker (1980)',
    work: 'Phylogenomic analyses in the complex Neotropical subfamily Corydoradinae (Siluriformes: Callichthyidae) with a new classification based on morphological and molecular data. Zoological Journal of the Linnean Society, 203(3), zlae053.',
    link: 'https://doi.org/10.1093/zoolinnean/zlae053',
    label: 'Zoological Journal of the Linnean Society — Filogenia de Corydoradinae (Dias et al., 2024, zlae053)',
    databaseName: "Zoological Journal of the Linnean Society & Eschmeyer's Catalog of Fishes",
    verifiedNotes:
      'Revisión filogenómica mayor que clasifica a Corydoras sterbai en Hoplisoma (Hoplisoma sterbai), a Corydoras paleatus en Hoplisoma paleatum, a Corydoras panda en Hoplisoma panda y a Corydoras aeneus en Osteogaster aenea. Parámetros dulceacuícolas y respiración intestinal accesoria verificados zoológicamente.',
  },
};
