import { SpeciesEditorialV2 } from '../types';

export const bettaV2Data: SpeciesEditorialV2 = {
  fishId: 'betta',
  heroBadge: 'Guía Especializada de Hábitat y Bienestar',
  seoTitle: 'Betta splendens (Pez Betta) - Guía Real de Cuidados, Acuario y Parámetros | Pezcode',
  seoDescription: 'Aprende a montar un acuario real para Betta splendens: mínimo 20L, filtro de flujo suave, temperatura 25-27°C, alimentación adecuada y compatibilidad estricta.',
  searchIntentTarget: 'Cómo preparar un acuario adecuado, regular el flujo de agua, evitar errores letales y alimentar a un pez Betta.',
  leadSummary:
    'Betta splendens es uno de los peces más populares del acuarismo mundial, pero también uno de los más malentendidos. Originario de las aguas cálidas y lentas del sudeste asiático, este laberíntido no puede mantenerse dignamente en recipientes pequeños, esferas de cristal ni aguas frías. Un cuidado responsable exige un acuario ciclado de al menos 20 litros, termocalentador estable a 25–27°C, filtración con corriente atenuada y una dieta rica en proteínas de origen animal.',
  verifiedParams: {
    temp: '24–28°C (óptimo continuo 25–27°C con termostato)',
    ph: '6.0 – 7.5 (neutro a ligeramente ácido)',
    gh: '5 – 15 dGH (agua blanda a moderadamente dura)',
    minAquarium: 'Mínimo 20 Litros (nunca peceras de bola)',
    adultSize: '6 – 7 cm (incluyendo aletas)',
    dietCategory: 'Carnívoro / Insectívoro estricto',
    socialBehavior: 'Solitario y territorial intraespecífico',
    swimmingZone: 'Estrato superior y medio (acceso directo a superficie)',
  },
  sections: [
    {
      id: 'montaje-hidraulica',
      title: '1. Montaje del Acuario: Hidráulica de Flujo Suave y Cobertura',
      badge: 'Ingeniería del Acuario',
      paragraphs: [
        'En su biotopo de origen en Tailandia (cuenca de los ríos Mekong y Chao Phraya), Betta splendens coloniza charcas someras, arrozales y márgenes fluviales de curso pausado con abundante vegetación palustre. En el acuario doméstico, el error más perjudicial es someterlo a la corriente turbulenta de filtros convencionales. Las variedades ornamentales de aletas hipertrofiadas (Halfmoon, Crowntail, Dumbo) experimentan una enorme resistencia hidrodinámica: una corriente excesiva provoca agotamiento muscular crónico, desgarros en los radios interradiales y un estrés inmunitario que predispone a la podredumbre de aletas.',
        'La solución técnica consiste en emplear un filtro de esponja accionado por compresor de aire (con válvula antirretorno y llave reguladora de caudal) o un filtro de cascada provisto de un deflector en la tobera de salida y una esponja prefiltro en la toma de agua. Esta configuración mantiene el ciclado biológico con nitritos y amonio en 0 ppm sin generar corrientes que arrastren al pez.',
        'Asimismo, el acuario debe disponer de una tapa ajustada con ventilación controlada. Los Bettas son saltadores ágiles capaces de escapar ante cualquier sobresalto. Además, al respirar aire atmosférico a través del laberinto, necesitan que la capa de aire situada sobre la superficie del agua conserve una humedad y temperatura similares a las del agua para evitar afecciones respiratorias.',
      ],
      bulletPoints: [
        'Filtro de esponja o deflector en tobera para mantener corriente suave.',
        'Acuario cerrado o cubierto para retener aire cálido en la superficie y evitar saltos.',
        'Sustrato oscuro y suave (arena de río o grava redondeada fina) sin aristas cortantes.',
        'Decoración botánica: hojas secas de Terminalia catappa que liberan taninos protectores.',
      ],
      callout: {
        tone: 'warning',
        title: 'Atención con la vegetación artificial y la roca volcánica',
        content:
          'Las plantas de plástico rígido y las rocas con aristas vivas desgarran el delicado tejido membranoso de las aletas del Betta. Elige exclusivamente plantas naturales vivas o decoraciones con bordes completamente lisos.',
      },
    },
    {
      id: 'organo-laberinto-temperatura',
      title: '2. Fisiología del Órgano Laberinto y el Mito del Agua Fría',
      badge: 'Fisiología y Clima',
      paragraphs: [
        'El órgano laberinto es una estructura anatómica accesoria derivada del primer arco branquial, ricamente vascularizada, que permite a los anabantoideos extraer oxígeno directamente del aire atmosférico. Esta adaptación evolutiva les permite resistir periodos estacionales de anoxia en aguas estancadas durante la estación seca en el sudeste asiático.',
        'Lamentablemente, el comercio informal ha utilizado esta cualidad biológica como excusa para comercializar Bettas en recipientes diminutos sin filtración ni calefactor. Betta splendens es un organismo poiquilotermo rigurosamente tropical: si la temperatura desciende por debajo de 24°C, su tasa metabólica colapsa, sus enzimas digestivas pierden actividad, el sistema inmunitario se apaga y el animal entra en un letargo patológico que suele culminar en estreñimiento crónico e infecciones bacterianas oportunistas.',
        'La instalación de un termocalentador sumergible regulable calibrado entre 25°C y 27°C es indispensable los 365 días del año, incluso en climas templados con oscilaciones térmicas nocturnas.',
      ],
      callout: {
        tone: 'alert',
        title: 'Mito del «pez de vaso» o «pez de escritorio»',
        content:
          'Que un Betta pueda respirar en superficie no significa que pueda metabolizar desechos nitrogenados. El amonio y los nitritos en un recipiente sin ciclar queman sus branquias y su piel en cuestión de días.',
      },
    },
    {
      id: 'vegetacion-refugio',
      title: '3. Vegetación Natural Recomendada y Estrato de Descanso',
      badge: 'Plantas y Hábitat',
      paragraphs: [
        'Debido al peso muerto de sus aletas de selección, los machos de Betta pasan lapsos prolongados descansando entre brazadas de nado. Para facilitarles subir a respirar sin realizar un gasto energético extenuante, es esencial incorporar plantas que ofrezcan plataformas de reposo a escasos centímetros de la superficie.',
        'Las plantas de hojas anchas y robustas son ideales para este propósito. Al mismo tiempo, las especies flotantes amortiguan la intensidad lumínica y replican los remansos sombreados de su hábitat salvaje.',
      ],
      bulletPoints: [
        'Anubias barteri var. nana: fijada sobre troncos a media altura, sus hojas horizontales actúan como camas naturales.',
        'Microsorum pteropus (Helecho de Java): atado a madera o roca, ofrece densos escondites verticales.',
        'Cryptocoryne wendtii: perfecta para el plano medio con raíces que absorben nutrientes del fondo.',
        'Salvinia natans / Limnobium laevigatum: flotantes que tamizan la luz y consumen nitratos rápidamente.',
      ],
    },
    {
      id: 'territorialidad-convivencia',
      title: '4. Territorialidad Intraespecífica y Reglas Estrictas de Convivencia',
      badge: 'Etología Social',
      paragraphs: [
        'Siglos de selección artificial orientada al combate ritual en Tailandia han acentuado la agresividad territorial de los machos de Betta splendens. NUNCA deben mantenerse dos machos en el mismo acuario, sin importar su volumen o cantidad de plantas: la presencia visual de otro macho desencadena despliegues de opérculos que escalan a embestidas letales.',
        '¿Puede vivir con otros peces? En acuarios mínimos de 20 litros, el mantenimiento monoespecífico (el Betta en solitario, acompañado únicamente de caracoles como Neritina pulligera) es la opción con mayor tasa de éxito y menor estrés. Si se dispone de un acuario más amplio (40–60 litros o superior) con vegetación madura, pueden considerarse compañeros bajo criterios muy restrictivos:',
      ],
      bulletPoints: [
        'Prohibidos absolutamente: peces con aletas largas o colores vivos (Guppys machos, Endlers), pues el Betta los confunde con rivales intraespecíficos.',
        'Prohibidos absolutamente: peces mordisqueadores de aletas (Barbo Tigre, Tetra Serpae, Tetra Monjita), que destrozarán las aletas del Betta.',
        'Compañeros tolerables en acuarios amplios: pequeños siluriformes de fondo pacíficos (Corydoras habrosus o Corydoras panda) y caracoles limpiadores.',
        'Precaución con gambas: las crías de Neocaridina serán depredadas; solo las gambas adultas de mayor tamaño (como Caridina multidentata / Amano) pueden convivir si hay abundante musgo.',
      ],
    },
    {
      id: 'nutricion-pellets',
      title: '5. Nutrición de un Micro-depredador y Manejo de Alimento Seco',
      badge: 'Alimentación Segura',
      paragraphs: [
        'En la naturaleza, Betta splendens es un micro-depredador que acecha larvas de mosquitos, pequeños crustáceos acuáticos e insectos que caen a la película superficial del agua. Su tracto digestivo es corto y adaptado a asimilar proteínas y grasas de origen animal, no harinas de cereales ni excesos de carbohidratos.',
        'Uno de los problemas más frecuentes en cautividad es la hinchazón abdominal o estreñimiento cuando se abusa de alimentos secos muy procesados o se sobrealimenta al animal. Aunque no existe evidencia científica concluyente de que el remojo previo sea un requisito biológico obligatorio en todos los casos, muchos acuaristas experimentados recomiendan humedecer brevemente los gránulos muy compactos antes de administrarlos para facilitar su deglución y evitar que el pez trague aire al alimentarse vorazmente en la superficie.',
      ],
      bulletPoints: [
        'Humedecimiento optativo: si se emplean gránulos muy densos, humedecerlos brevemente antes de suministrarlos puede facilitar la ingesta y aminorar la ingestión de aire.',
        'Raciones moderadas: administrar de 2 a 4 gránulos por toma según el porte del pez, 1 o 2 veces al día, evitando excesos.',
        'Variedad semanal: alternar periódicamente con alimento congelado de calidad (artemia salina, daphnia o larva roja de mosquito en porciones diminutas) para aportar fibra natural.',
        'Día de descanso digestivo: una pausa en la alimentación semanal ayuda a prevenir sobrecargas estomacales.',
      ],
    },
  ],
  interactiveType: 'betta-checklist',
  varietiesSection: {
    title: 'Variedades Morfológicas de Betta splendens en PezCode',
    subtitle:
      'A través de la cría selectiva se han fijado patrones de aleta y color fascinantes. Conoce los cuidados específicos de cada variedad en nuestro catálogo:',
    items: [
      {
        id: 'betta-halfmoon',
        name: 'Betta Halfmoon',
        badge: 'Cola 180°',
        description:
          'Aleta caudal en abanico perfecto de 180 grados. Requiere una corriente de agua prácticamente nula para evitar desgarros y agotamiento.',
        href: '/atlas/betta-halfmoon',
      },
      {
        id: 'betta-crowntail',
        name: 'Betta Crowntail',
        badge: 'Radios en Corona',
        description:
          'Membrana interradial reducida hasta dos tercios, dejando radios sobresalientes en corona. Sensible a enganches en decoración rugosa.',
        href: '/atlas/betta-crowntail',
      },
      {
        id: 'betta-plakat',
        name: 'Betta Plakat',
        badge: 'Aleta Corta',
        description:
          'Morfología cercana al fenotipo silvestre. Nado ágil y menor riesgo de roturas en aletas; tolera corrientes ligeramente mayores.',
        href: '/atlas/betta-plakat',
      },
      {
        id: 'betta-dumbo',
        name: 'Betta Dumbo (Big Ear)',
        badge: 'Pectorales Gigantes',
        description:
          'Aletas pectorales hipertrofiadas como orejas de elefante. Requiere vegetación muy suave para no frenar su propulsión pectoral.',
        href: '/atlas/betta-dumbo',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Por qué mi Betta necesita calentador y filtro si respira aire con el laberinto?',
      answer:
        'El órgano laberinto le permite obtener oxígeno atmosférico, pero no metaboliza ni descompone los desechos nitrogenados. Sin un filtro ciclado, el amoníaco y los nitritos se acumulan hasta niveles tóxicos. Además, al ser un pez tropical poiquilotermo, su temperatura corporal depende de la del agua: sin calentador a 25-27°C, su sistema digestivo e inmunitario se apagan, enfermando con rapidez.',
      relatedGuide: {
        label: 'Ver Guía del Ciclado del Nitrógeno',
        href: '/aprende/ciclado',
      },
    },
    {
      question: '¿Es necesario remojar los gránulos secos antes de dárselos al Betta?',
      answer:
        'No es un requisito biológico obligatorio ni un tratamiento médico certificado, pero sí una recomendación práctica útil para gránulos muy compactos. Al humedecer el alimento unos segundos antes de ofrecerlo, se ablanda la textura, facilitando su ingestión y reduciendo la probabilidad de que el pez trague burbujas de aire al alimentarse vorazmente en la película superficial.',
      relatedGuide: {
        label: 'Ver Guía de Nutrición de Peces',
        href: '/aprende/nutricion',
      },
    },
    {
      question: '¿Qué significa que el Betta macho construya un nido de burbujas en la superficie?',
      answer:
        'La construcción de un nido de burbujas viscosas en la superficie o bajo hojas flotantes es un comportamiento instintivo vinculado a la madurez sexual y a la preparación para la freza. Es una señal de que el macho ha alcanzado edad reproductora y que no hay turbulencias excesivas en la superficie que rompan su trabajo, pero no debe interpretarse como garantía absoluta de salud si los parámetros de agua no son los adecuados.',
    },
  ],
  citation: {
    author: 'Froese, R. & Pauly, D. (Eds.) / FishBase',
    work: 'Betta splendens Regan, 1910 - FishBase Species Summary',
    link: 'https://www.fishbase.se/summary/4768',
    label: 'Ficha de Especie en FishBase',
    databaseName: 'FishBase (Species Summary 4768)',
    verifiedNotes:
      'Registro oficial para Betta splendens Regan, 1910. Familia Osphronemidae (subfamilia Macropodusinae). Rango térmico 24-28°C, pH 6.0-8.0, morfología de órgano laberinto confirmada.',
  },
};

