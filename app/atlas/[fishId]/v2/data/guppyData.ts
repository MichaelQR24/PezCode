import { SpeciesEditorialV2 } from '../types';

export const guppyV2Data: SpeciesEditorialV2 = {
  fishId: 'guppy',
  heroBadge: 'Guía Especializada de Vivíparos y Control Demográfico',
  seoTitle: 'Guppy (Poecilia reticulata) - Guía Real de Cuidados, Ratio y Cría | Pezcode',
  seoDescription: 'Aprende a cuidar al Guppy (Poecilia reticulata): proporción 1:2 o 1:3, agua moderadamente dura (GH 10-25), pH 7.0-8.2, acuario de 40L y gestión poblacional.',
  searchIntentTarget: 'Cómo cuidar guppys, reducir el estrés de cortejo en hembras, regular el agua dura y gestionar la reproducción vivípara.',
  leadSummary:
    'El Guppy (Poecilia reticulata) es posiblemente el pez ornamental más popular y prolífico del mundo. Originario de cursos fluviales y charcas de Venezuela, Trinidad y Tobago y el norte de Sudamérica, este ciprinodontiforme destaca por un dimorfismo sexual extraordinario y una notable fecundidad vivípara. Para un mantenimiento responsable, es fundamental comprender sus necesidades biológicas: requiere aguas moderadamente duras a duras con pH neutro a alcalino para su equilibrio osmótico, aporte regular de fibra vegetal y una proporción adecuada de sexos (como el manejo en harén de 1 macho por cada 2-3 hembras) o comunidades de un solo sexo para moderar el desgaste durante el cortejo.',
  verifiedParams: {
    temp: '22–28°C (óptimo 24–26°C continuo con buena estabilidad térmica)',
    ph: '7.0 – 8.2 (neutro a alcalino; decae en aguas ácidas < 6.8)',
    gh: '10 – 25 dGH (agua moderadamente dura a dura; vital para su homeostasis osmótica)',
    minAquarium: 'Mínimo 40–50 Litros (para grupo inicial 1M:2–3H o comunidad de machos)',
    adultSize: '3 – 4 cm (machos) / 5 – 6.5 cm (hembras)',
    dietCategory: 'Omnívoro con alta demanda de fibra vegetal y microalgas',
    socialBehavior: 'Activo, pacífico y polígamo con cortejo continuado',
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
        'Machos: 3 a 4 cm, aletas desarrolladas y presencia de gonopodio copulador.',
        'Hembras: 5 a 6.5 cm, cuerpo redondeado, aleta anal triangular y mancha grávida.',
        'Filtración eficiente pero con corriente moderada que no fatigue a los machos de velo.',
      ],
    },
    {
      id: 'agua-dura-minerales',
      title: '2. Requerimientos Hidroquímicos: Minerales y Osmorregulación en Vivíparos',
      badge: 'Hidroquímica y Fisiología',
      paragraphs: [
        'Los ciprinodontiformes como Poecilia reticulata habitan aguas con abundante mineralización disuelta. Su epitelio branquial y su sistema de transporte iónico están adaptados a medios ricos en iones divalentes como calcio (Ca2+) y magnesio (Mg2+), fundamentales para mantener la estabilidad de sus membranas celulares y el balance electrolítico corporal.',
        'En aguas muy blandas (GH < 6–8 dGH) o ácidas (pH < 6.8), los guppys deben invertir una cantidad considerable de energía metabólica para compensar la pérdida osmótica pasiva de sales. Este estrés osmorregulador continuado suele manifestarse en nado vacilante ("shimmies"), retraimiento de aletas y una mayor vulnerabilidad frente a parásitos cutáneos como *Gyrodactylus* o infecciones oportunistas.',
        'Si el agua de red es blanda o desmineralizada, se aconseja acondicionarla con sales minerales específicas hasta alcanzar una dureza óptima (GH 10–20 dGH, KH 5–10) y un pH estable superior a 7.2.',
      ],
      callout: {
        tone: 'alert',
        title: 'Manejo de aguas desmineralizadas en vivíparos',
        content:
          'Evita mantener guppys en agua pura de ósmosis o agua de lluvia sin remineralizar. Los vivíparos necesitan concentraciones de calcio y magnesio disueltos para sostener su presión osmótica interna.',
      },
    },
    {
      id: 'fisiologia-reproductiva',
      title: '3. Fisiología Reproductiva: Espermatóforos, Gestación y Superfetación',
      badge: 'Reproducción Vivípara',
      paragraphs: [
        'A diferencia de la mayoría de los peces que desovan huevos en el agua (ovíparos), los guppys son vivíparos (o más exactamente ovovivíparos). El macho inserta su gonopodio en el poro urogenital de la hembra depositando cápsulas de esperma llamadas **espermatóforos**.',
        'La hembra almacena estos paquetes de esperma en receptáculos especializados dentro de su tracto reproductivo, utilizándolos de manera fraccionada para fertilizar sucesivas tandas de ovocitos. Una sola cópula eficaz permite a una hembra parir varias camadas consecutivas (cada 28 a 30 días) sin necesidad de una nueva fecundación.',
        'El periodo de gestación oscila entre 25 y 32 días según la temperatura. Durante el parto, la hembra libera directamente alevines formados de unos 5 a 7 mm de longitud, capaces de nadar y alimentarse desde las primeras horas de vida libre.',
      ],
      bulletPoints: [
        'Periodo de gestación: 28 días promedio a 25°C.',
        'Número de crías por parto: de 20 a 50 alevines según el tamaño, nutrición y madurez de la madre.',
        'Almacenamiento de esperma: fertilidad residual durante varios meses tras separar al macho.',
      ],
    },
    {
      id: 'regla-haren-acoso',
      title: '4. Manejo Etológico: La Recomendación de Harén y Convivencia por Sexos',
      badge: 'Bienestar Conductual',
      paragraphs: [
        'El impulso de cortejo del macho de Guppy es permanente y activo durante todas las horas de iluminación. En acuarios con proporciones descompensadas (por ejemplo, parejas 1:1 o más machos que hembras), la insistencia del macho recae de forma continuada sobre un único individuo, lo que puede provocar estrés conductual notable y desgaste físico en la hembra gestante.',
        'Para mitigar este desgaste y permitir intervalos de forrajeo y descanso, la práctica acuarística consolidada recomienda mantener proporciones de **1 macho por cada 2 a 3 hembras** en acuarios que cuenten con densa vegetación y líneas de visión interrumpidas por troncos o plantas altas.',
        'Una alternativa muy recomendable para quienes desean disfrutar de su estética sin gestionar la reproducción es mantener un **acuario exclusivo de machos**. En ausencia de hembras y feromonas reproductivas, los machos conviven en jerarquías visuales pacíficas sin tensiones de acoso.',
      ],
      callout: {
        tone: 'warning',
        title: 'Recomendación etológica sobre proporciones',
        content:
          'Mantener más hembras que machos es una valiosa pauta de manejo para repartir la atención de cortejo y garantizar el bienestar físico de las hembras gestantes, favoreciendo un entorno tranquilo y equilibrado.',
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
      title: '6. Dinámica Poblacional y Gestión Responsable de la Descendencia',
      badge: 'Planificación Acuarística',
      paragraphs: [
        'La elevada fecundidad del Guppy exige previsión por parte del acuarista. En un acuario comunitario favorable, una colonia reproductora puede generar decenas de alevines cada mes. Si no se gestiona de forma planificada, la acumulación progresiva de biomasa puede superar la capacidad de biofiltración del acuario.',
        'El incremento de carga orgánica eleva los nitratos (NO3) y compromete la oxigenación general del acuario. Se desaconseja el uso de pequeñas parideras flotantes de plástico para confinar a las hembras, ya que el confinamiento estrecho genera picos de estrés innecesarios.',
        'El enfoque recomendado consiste en proveer el acuario de abundante vegetación flotante (*Ceratophyllum*, *Limnobium*) y musgos que sirvan de refugio natural, además de establecer con antelación acuerdos de cesión con comercios o aficionados locales para controlar la densidad poblacional.',
      ],
      bulletPoints: [
        'Evitar parideras plásticas diminutas: generan estrés paritorio innecesario.',
        'Acuario con vegetación tupida (*Ceratophyllum demersum*, musgo de Java) como refugio natural.',
        'Cambios de agua regulares del 25–30% semanal para controlar los nitratos en acuarios comunitarios.',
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
      question: '¿Por qué se recomienda mantener proporciones de 1 macho por 2-3 hembras en guppys?',
      answer:
        'Es una recomendación de manejo etológico para distribuir la insistencia de cortejo del macho entre varias compañeras. Al dispersar la atención, cada hembra cuenta con espacios y tiempo de tranquilidad para alimentarse y gestar sin sufrir persecución continuada.',
    },
    {
      question: '¿Es obligatorio separar a los alevines en una paridera?',
      answer:
        'No es recomendable utilizar parideras plásticas estrechas: confinar a una hembra a punto de parir le causa un estrés innecesario que puede provocar complicaciones. Proporcionar un acuario bien plantado con vegetación flotante (cola de zorro, musgo) permite a los alevines refugiarse de forma natural mientras se mantiene un entorno saludable.',
    },
    {
      question: '¿Puedo tener un acuario de Guppys sin hembras?',
      answer:
        'Totalmente. De hecho, un acuario solo de machos es una de las opciones más recomendadas para principiantes: disfrutas de la máxima vistosidad y aletas espectaculares, eliminas el estrés del cortejo y no sufres proliferación demográfica descontrolada.',
    },
    {
      question: '¿Qué hacer cuando nacen demasiados alevines y no tengo espacio?',
      answer:
        'Debes contactar con tiendas de acuariofilia locales o asociaciones de acuaristas. La mayoría de comercios aceptan ejemplares jóvenes sanos a cambio de alimento o material filtrante. Si no tienes salida para las crías, separar machos y hembras en acuarios independientes es la mejor opción preventiva.',
    },
  ],
  citation: {
    author: 'Peters, W. (1859) / Magurran, A. E. (2005)',
    work: 'Eine neue Gattung und Art von Fischen aus Venezuela: Poecilia reticulata. Monatsberichte K. Preuss. Akad. Wiss. Berlin / Evolutionary Ecology: The Trinidadian Guppy (Oxford Univ. Press).',
    link: 'https://www.fishbase.se/summary/Poecilia-reticulata.html',
    label: 'FishBase & Eschmeyer — Taxonomía y Ecología de Poecilia reticulata',
    databaseName: "FishBase & Eschmeyer's Catalog of Fishes",
    verifiedNotes:
      'Descripción taxonómica original validada (Peters 1859). Las pautas etológicas de proporción sexual y dinámica demográfica proceden de investigaciones ecológicas (Magurran 2005; Houde 1997); los rangos de mineralización (GH 10–25 dGH, pH 7.0–8.2) derivan de registros ecológicos de FishBase, estando pendiente de validación clínica controlada la curva exacta de descalcificación iónica.',
  },
};
