import { SpeciesEditorialV2 } from '../types';

export const guppyV2Data: SpeciesEditorialV2 = {
  fishId: 'guppy',
  heroBadge: 'Guía Especializada de Vivíparos y Control Demográfico',
  seoTitle: 'Guppy (Poecilia reticulata) - Guía Real de Cuidados, Ratio y Cría | Pezcode',
  seoDescription: 'Aprende a cuidar al Guppy (Poecilia reticulata): ratio sexual 1:2 o 1:3, agua dura (GH 10-25), pH alcalino 7.0-8.2, acuario de 40L y control de sobrepoblación.',
  searchIntentTarget: 'Cómo cuidar guppys sin que mueran las hembras por acoso, regular el agua dura y gestionar la reproducción explosiva.',
  leadSummary:
    'El Guppy (Poecilia reticulata) es posiblemente el pez ornamental más popular y prolífico del mundo. Originario de arroyos y charcas de Venezuela, Trinidad y Tobago y el norte de Sudamérica, este ciprinodontiforme destaca por un dimorfismo sexual extraordinario y una viviparidad aplastante. No obstante, su fama de "pez indestructible" esconde graves errores de mantenimiento: es un pez que enferma y se desmineraliza rápidamente en aguas blandas o ácidas, y las hembras mueren de agotamiento si se mantiene en parejas (1 macho con 1 hembra). El éxito con los guppys requiere agua dura, pH alcalino, aporte vegetal constante y una estricta proporción de harén o comunidades de un único sexo.',
  verifiedParams: {
    temp: '22–28°C (óptimo 24–26°C continuo con termocalentador)',
    ph: '7.0 – 8.2 (neutro a alcalino; decae en aguas ácidas < 6.8)',
    gh: '10 – 25 dGH (agua moderadamente dura a dura; vital para su osmorregulación)',
    minAquarium: 'Mínimo 40–50 Litros (para trío inicial 1M:2–3H o harén)',
    adultSize: '3 – 4 cm (machos ornamentales) / 5 – 6.5 cm (hembras)',
    dietCategory: 'Omnívoro con alta demanda de fibra vegetal y microalgas',
    socialBehavior: 'Pacífico, activo y polígamo con cortejo constante',
    swimmingZone: 'Estrato superior y medio con boca súpera adaptada a superficie',
  },
  sections: [
    {
      id: 'origen-dimorfismo',
      title: '1. Origen Tropical, Dimorfismo Sexual y Variedades de Selección',
      badge: 'Biología y Morfología',
      paragraphs: [
        'En la naturaleza, el guppy salvaje exhibe un patrón críptico y sutil donde los machos poseen pequeños puntos iridiscentes para cortejar sin ser presa fácil de aves y peces carnívoros. Décadas de cría selectiva han generado cientos de morfologías comerciales (Delta, Fantail, Espada doble, Roundtail) con aletas hipertrofiadas y colores metálicos vibrantes.',
        'El dimorfismo sexual es evidente a partir de las 4 a 6 semanas de vida: los machos son notablemente más pequeños, esbeltos y coloridos, y su aleta anal se transforma en un órgano copulador móvil llamado **gonopodio**. Las hembras son casi el doble de grandes, de tono marrón oliváceo uniforme (o con cola coloreada) y presentan una característica "mancha de gravidez" oscura en la zona anal antes del parto.',
        'Debido al peso hidrodinámico de las aletas de las variedades de fantasía, los machos modernos nadan con mayor esfuerzo que sus ancestros salvajes, por lo que la corriente del filtro no debe ser excesivamente violenta.',
      ],
      bulletPoints: [
        'Machos: 3 a 4 cm, aletas grandes y presencia de gonopodio copulador.',
        'Hembras: 5 a 6.5 cm, cuerpo redondeado, aleta anal triangular y mancha grávida.',
        'Filtración eficiente pero con corriente moderada que no fatigue a los machos de velo.',
      ],
    },
    {
      id: 'agua-dura-minerales',
      title: '2. El Factor Mineral: Por Qué los Guppys Exigen Agua Dura y Alcalina',
      badge: 'Hidroquímica y Salud',
      paragraphs: [
        'El error fisiológico más grave que cometen los acuaristas novatos es alojar Guppys en aguas blandas y ácidas (como las destinadas a Tetras o Rasboras). Poecilia reticulata requiere concentraciones significativas de calcio y magnesio disueltos en el agua para regular su presión osmótica interna.',
        'En aguas con GH inferior a 8 dGH o pH ácido (< 6.8), los guppys experimentan una pérdida pasiva constante de iones minerales corporales. Este estrés osmótico crónico se manifiesta clínicamente con aletas plegadas ("shimmies" o nado oscilante en el sitio), decaimiento general, curvatura de la columna vertebral (escoliosis por descalcificación ósea) y vulnerabilidad inmediata a podredumbres de aleta y parásitos como *Gyrodactylus*.',
        'Si el agua de tu grifo es muy blanda o proviene de ósmosis, es obligatorio remineralizarla con sales de sales carbonatadas y sulfatos hasta fijar un GH mínimo de 12 dGH y un KH superior a 6.',
      ],
      callout: {
        tone: 'alert',
        title: 'Peligro letal del agua de lluvia o aguas puras de ósmosis',
        content:
          'Alojar guppys en agua de ósmosis sin sales o agua blanda de lluvia colapsa su membrana celular. Los vivíparos necesitan dureza mineral real para prosperar.',
      },
    },
    {
      id: 'fisiologia-reproductiva',
      title: '3. Fisiología Reproductiva: Espermatóforos, Gestación y Superfetación',
      badge: 'Reproducción Vivípara',
      paragraphs: [
        'A diferencia de la mayoría de los peces que desovan huevos en el agua (ovíparos), los guppys son vivíparos (o más exactamente ovovivíparos). El macho inserta su gonopodio en el poro urogenital de la hembra depositando cápsulas de esperma llamadas **espermatóforos**.',
        'La hembra almacena estos paquetes de esperma en receptáculos especializados dentro de su tracto reproductivo, utilizándolos de manera fraccionada para fertilizar sucesivas tandas de ovocitos. Una sola cópula eficaz permite a una hembra parir entre 4 y 6 camadas consecutivas (cada 28 a 30 días) sin necesidad de volver a interactuar con un macho.',
        'El periodo de gestación oscila entre 25 y 32 días según la temperatura. Durante el parto, la hembra libera directamente alevines formados de unos 5 a 7 mm de longitud, capaces de nadar y alimentarse desde el primer minuto de vida libre.',
      ],
      bulletPoints: [
        'Periodo de gestación: 28 días promedio a 25°C.',
        'Número de crías por parto: de 20 a más de 60 alevines según el tamaño y edad de la madre.',
        'Almacenamiento de esperma: hasta 6 meses de fertilidad residual tras separar al macho.',
      ],
    },
    {
      id: 'regla-haren-acoso',
      title: '4. La Regla del Harén: Prevención del Acoso y Agotamiento de Hembras',
      badge: 'Bienestar Social',
      paragraphs: [
        'El macho de Guppy carece de periodos de celo: su impulso de cortejo es permanente y activo durante todas las horas de luz. Si un acuarista introduce una pareja (1 macho y 1 hembra), el macho perseguirá incansablemente a esa única hembra, intentando la cópula cientos de veces al día.',
        'Esta persecución incesante impide que la hembra se alimente con normalidad, agota sus reservas energéticas durante la gestación y causa un estrés hormonal crónico que suele culminar en abortos de crías prematuras, infecciones oportunistas y muerte por agotamiento físico.',
        'La regla de oro del acuarismo ético para Poecilia reticulata es mantener una proporción mínima de **1 macho por cada 2 a 3 hembras** (harén poligínico). De este modo, los cortejos del macho se reparten equitativamente entre varias compañeras, permitiendo que las demás descansen.',
        'Alternativamente, si el acuarista busca disfrutar de los vivos colores sin lidiar con nacimientos masivos, puede montar un **acuario exclusivo de machos**. Sin hembras presentes, los machos conviven en una jerarquía lúdica completamente pacífica y libre de estrés reproductivo.',
      ],
      callout: {
        tone: 'warning',
        title: 'Prohibido mantener parejas 1:1 o más machos que hembras',
        content:
          'Tener 2 machos con 1 hembra es una sentencia de muerte para la hembra. La competencia intensifica el acoso al doble y la hembra morirá en pocas semanas.',
      },
    },
    {
      id: 'nutricion-vegetal',
      title: '5. Nutrición Balanceada: El Componente Vegetal Indispensable',
      badge: 'Alimentación y Salud',
      paragraphs: [
        'En la naturaleza, el Guppy se alimenta extensivamente raspando perifiton, algas filamentosas blandas, diatomeas e insectos diminutos. Su tracto digestivo es más largo que el de un carnívoro estricto, requiriendo un aporte considerable de fibra vegetal para mantener una motilidad intestinal saludable.',
        'Alimentar a los guppys exclusivamente con escamas comerciales ricas en harinas de pescado genera estreñimiento habitual, inflamación de la vejiga natatoria y prolapsos anales. La dieta debe incorporar escamas o pellets a base de *Spirulina*, microalgas y verduras escaldadas trituradas (como guisantes sin piel, calabacín o espinacas).',
        'Para los alevines y el mantenimiento de colores vivos, se debe alternar con aportes de nauplios de artemia vivos o daphnias 2 a 3 veces por semana.',
      ],
      bulletPoints: [
        'Escamas o gránulos ricos en Spirulina y proteína vegetal de fácil asimilación.',
        'Verduras cocidas trituradas (guisante sin piel) para prevenir oclusiones intestinales.',
        'Comida viva o congelada en pequeñas dosis para potenciar el brillo de las aletas.',
      ],
    },
    {
      id: 'gestion-demografica',
      title: '6. Gestión Demográfica y Prevención del Colapso por Nitratos',
      badge: 'Mantenimiento del Acuario',
      paragraphs: [
        'La extraordinaria fecundidad del Guppy es una espada de doble filo. En un acuario comunitario de 50 litros con 1 macho y 3 hembras, en apenas 3 meses pueden nacer más de 150 alevines. Si no se planifica este crecimiento exponencial, la masa biológica superará con creces la capacidad de las colonias nitrificantes del filtro.',
        'El aumento acelerado de desechos orgánicos dispara los niveles de nitratos (NO3), genera brotes incontrolables de algas, reduce el oxígeno disuelto y compromete el desarrollo óseo de los alevines. El uso de las llamadas "parideras de plástico" pequeñas dentro del acuario genera un estrés extremo a la hembra paritoria y debe evitarse.',
        'El método biológico más respetuoso es contar con un acuario bien plantado con vegetación flotante y musgos donde los alevines más fuertes encuentren refugio natural, y tener apalabrada la cesión o venta del excedente con tiendas especializadas locales o compañeros acuaristas.',
      ],
      bulletPoints: [
        'Evitar parideras plásticas diminutas: generan estrés paritorio y retención letal de crías.',
        'Acuario con vegetación tupida (*Ceratophyllum demersum*, musgo de Java) como refugio natural.',
        'Cambios de agua semanales del 25–30% para diluir los nitratos de una colonia reproductora.',
      ],
    },
  ],
  interactiveType: 'guppy-ratio-calculator',
  varietiesSection: {
    title: 'Vivíparos y Parientes Cercanos en el Atlas',
    subtitle: 'Explora especies vivíparas afines con requerimientos de agua dura similares',
    items: [
      {
        id: 'guppy-endler',
        name: 'Guppy Endler (Poecilia wingei)',
        badge: 'Especie Hermana',
        description: 'Pariente más pequeño, rústico y estilizado con patrones cromáticos metálicos salvajes.',
        href: '/atlas/guppy-endler',
      },
      {
        id: 'guppy-mosaico',
        name: 'Guppy Mosaico',
        badge: 'Variedad Selectiva',
        description: 'Morfología ornamental famosa por su aleta caudal con retícula y manchas punteadas regulares.',
        href: '/atlas/guppy-mosaico',
      },
      {
        id: 'molly-negro',
        name: 'Black Molly (Poecilia sphenops)',
        badge: 'Vivíparo Compatible',
        description: 'Vivíparo robusto de color negro azabache que también exige aguas duras y dieta vegetal.',
        href: '/atlas/molly-negro',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Por qué mis hembras de Guppy mueren a los pocos meses de comprarlas?',
      answer:
        'Casi siempre se debe a dos factores combinados: acoso incesante de machos por no respetar el ratio de harén (1 macho por cada 2-3 hembras) o mantenimiento en agua blanda/ácida (GH < 8), que provoca desmineralización y fallo osmorregulador.',
    },
    {
      question: '¿Es obligatorio separar a los alevines en una paridera?',
      answer:
        'No es recomendable usar parideras plásticas comerciales pequeñas: confinar a una hembra a punto de parir le genera picos de cortisol que suelen provocar abortos de crías no viables o su propia muerte. Es mucho más sano dotar al acuario de abundante vegetación flotante (cola de zorro, lenteja de agua, musgo) donde los alevines se refugian de forma natural.',
    },
    {
      question: '¿Puedo tener un acuario de Guppys sin hembras?',
      answer:
        'Totalmente. De hecho, un acuario solo de machos es una de las opciones más recomendadas para principiantes: disfrutas de la máxima vistosidad y aletas espectaculares, eliminas al 100% el estrés del cortejo y no sufres plagas de sobrepoblación en el acuario.',
    },
    {
      question: '¿Qué hacer cuando nacen demasiados alevines y no tengo espacio?',
      answer:
        'Debes contactar con tiendas de acuariofilia locales de tu ciudad o asociaciones locales de acuaristas. La mayoría de comercios aceptan ejemplares jóvenes sanos a cambio de alimento o material filtrante. Si no tienes salida para las crías, separa machos y hembras en acuarios independientes.',
    },
  ],
  citation: {
    author: 'Peters, W. (1859)',
    work: 'Eine neue Gattung und Art von Fischen aus Venezuela: Poecilia reticulata. Monatsberichte der Königlichen Preussischen Akademie der Wissenschaften zu Berlin.',
    link: 'https://www.fishbase.se/summary/Poecilia-reticulata.html',
    label: 'FishBase — Taxonomía y Distribución de Poecilia reticulata',
    databaseName: 'FishBase & Eschmeyer Catalog of Fishes',
    verifiedNotes:
      'Especie confirmada en cuencas costeras y ríos de corriente suave en Venezuela, Trinidad y Tobago y Barbados. Adaptación a aguas con conductividades medias y altas (> 300 µS/cm) y pH 7.0–8.2.',
  },
};

