import { SpeciesEditorialV2 } from '../types';

export const neonTetraV2Data: SpeciesEditorialV2 = {
  fishId: 'neon-tetra',
  heroBadge: 'Guía Especializada de Cardumen y Aguas Blandas',
  seoTitle: 'Neón Tetra (Paracheirodon innesi) - Guía Real de Cuidados y Cardumen | Pezcode',
  seoDescription: 'Aprende a cuidar al Neón Tetra (Paracheirodon innesi): cardumen mínimo de 10-12, agua blanda a moderada (GH 3-8), pH 6.0-7.2, acuario de 60L y prevención de patologías.',
  searchIntentTarget: 'Cómo mantener vivos a los neones tetras, evitar el síndrome del acuario nuevo, calcular el cardumen y regular el pH y GH.',
  leadSummary:
    'El Neón Tetra (Paracheirodon innesi) es indiscutiblemente el carácido ornamental más icónico del acuarismo global. Descubierto en los tributarios selváticos de la cuenca amazónica occidental, su llamativa franja azul eléctrico y su vientre escarlata actúan como señales reflectantes para coordinar el cardumen en aguas sombrías de curso lento. Mientras que las poblaciones silvestres y los programas de cría requieren aguas extremadamente blandas y ácidas, los ejemplares comerciales de criadero prosperan en aguas estables con pH de 6.0 a 7.2 y durezas moderadamente bajas (GH 3–8 dGH). Su bienestar a largo plazo exige una filtración madura libre de amonio y un cardumen homogéneo de al menos 10 a 12 congéneres.',
  verifiedParams: {
    temp: '20–26°C (rango óptimo continuo 22–24°C para equilibrar su tasa metabólica)',
    ph: '6.0 – 7.2 (en acuario comunitario de criadero; aguas silvestres 4.5–6.0)',
    gh: '3 – 8 dGH (agua blanda a moderadamente blanda; hasta 10 dGH en líneas de cría aclimatadas)',
    minAquarium: 'Mínimo 60 Litros (longitud frontal recomendada >= 60 cm)',
    adultSize: '3.5 – 4.0 cm',
    dietCategory: 'Microdepredador / Omnívoro de partículas finas',
    socialBehavior: 'Cardumen estricto pacífico y sincronizado',
    swimmingZone: 'Estrato medio e intermedio con espacios de nado libre',
  },
  sections: [
    {
      id: 'biotopo-aguas-negras',
      title: '1. Biotopo Amazónico de Aguas Negras y Requisitos de Nado Lineal',
      badge: 'Hábitat Natural',
      paragraphs: [
        'En la naturaleza, Paracheirodon innesi habita las cabeceras de afluentes selváticos, arroyos sombreados (*igarapés*) y lagunas de aguas negras y claras en Perú, Colombia y el oeste de Brasil. Estas aguas de biotopo presentan una conductividad eléctrica prácticamente nula (< 25 µS/cm), ausencia casi total de sales minerales disueltas y una alta concentración de taninos y ácidos húmicos derivados de la descomposición vegetal.',
        'En la acuariofilia actual, la inmensa mayoría de ejemplares proceden de centros de piscicultura comercial, habiendo desarrollado una mayor plasticidad fisiológica que les permite habitar aguas neutras o ligeramente ácidas (pH 6.0–7.2) con durezas moderadas (GH 3–8 dGH), siempre que se eviten variaciones bruscas y el agua esté biológicamente madura.',
        'Los Neones son nadadores activos que efectúan desplazamientos horizontales coordinados en línea recta. Mantenerlos en urnas cúbicas de menos de 50–60 cm les impide desplegar su patrón natural de nado en línea recta, induciendo estrés conductual.',
        'Se recomienda un acuario con una longitud frontal mínima de 60 cm, densamente plantado en la periferia y el fondo (con especies como *Vallisneria*, *Echinodorus* o *Cryptocoryne*), pero reservando el tercio frontal despejado para permitir el nado libre del cardumen.',
      ],
      bulletPoints: [
        'Acuario maduro y ciclado de al menos 60 litros (nunca introducir en acuarios con menos de 4-6 semanas de ciclado).',
        'Longitud frontal mínima de 60 cm para permitir carreras lineales coordinadas.',
        'Iluminación amortiguada con plantas flotantes (*Salvinia*, *Phyllanthus fluitans*) que recreen la penumbra selvática.',
        'Sustrato oscuro y adición de hojas de castaño o piñas de aliso para acondicionar suavemente el medio.',
      ],
      callout: {
        tone: 'warning',
        title: 'Sensibilidad extrema al "Síndrome del Acuario Nuevo"',
        content:
          'El Neón Tetra carece de tolerancia biológica ante trazas de amonio (NH3) o nitritos (NO2). Introducir un cardumen en un acuario recién montado sin ciclar al 100% casi siempre culmina en mortandades masivas a las 48–72 horas.',
      },
    },
    {
      id: 'quimica-agua-blanda',
      title: '2. Hidroquímica y Fisiología: Osmorregulación y Calidad del Agua',
      badge: 'Fisiología Osmótica',
      paragraphs: [
        'A diferencia de peces eurihalinos como los vivíparos, el sistema osmorregulador de los carácidos amazónicos como Paracheirodon innesi evolucionó en medios hipoosmóticos de muy baja mineralización. Las branquias y túbulos renales del Neón están adaptados a retener iones esenciales contra un gradiente de concentración casi nulo con un mínimo gasto energético.',
        'Si se mantienen de forma prolongada en aguas duras y alcalinas (GH > 12–15 dGH, pH > 7.6), los mecanismos de transporte iónico y los epitelios branquiales sufren un esfuerzo osmorregulador continuo. Este estrés metabólico crónico debilita la respuesta inmunitaria del pez, reduce su coloración iridiscente y disminuye su longevidad media, aumentando la susceptibilidad a patologías oportunistas.',
        'Para mantener un cardumen vigoroso por 4 a 6 años, es recomendable un agua con dureza blanda a moderada (GH 3 a 8 dGH) y pH estable entre 6.0 y 7.0, empleando si es necesario mezclas con agua osmotizada o filtración con turba suave para reproducir la química amazónica.',
      ],
      callout: {
        tone: 'alert',
        title: 'Tolerancia de criadero vs. requerimientos reproductivos',
        content:
          'Aunque los neones criados en cautividad toleran aguas de dureza media para su mantenimiento rutinario, la reproducción viable y la maduración ovocitaria siguen requiriendo aguas ultra-blandas (GH < 3 dGH) y pH ácido (< 6.2).',
      },
    },
    {
      id: 'dinamica-cardumen',
      title: '3. Tamaño de Cardumen, Dinámica Social y Jerarquía Pacífica',
      badge: 'Etología de Cardumen',
      paragraphs: [
        'El comportamiento de cardumen (*shoaling* y *schooling*) del Neón Tetra es un mecanismo antidepredatorio adaptativo. En la naturaleza, la brillante franja azul refracta la escasa luz ambiental desconcertando a los depredadores ópticos cuando el grupo vira al unísono.',
        'Comprar 4 o 5 neones somete a los individuos a un estado de hipervigilancia perjudicial. Al no sentirse resguardados por la densidad del grupo, los niveles plasmáticos de cortisol permanecen elevados, su apetito decae y se aíslan cerca del fondo o detrás del filtro.',
        'El número mínimo funcional es de 10 a 12 ejemplares de la misma especie. En grupos de 15 a 25 individuos, la agresividad intraespecífica se dispersa por completo, el cardumen se desplaza con confianza por la zona media y el color azul fosforescente alcanza su máximo esplendor.',
      ],
      bulletPoints: [
        'Cardumen mínimo ético: 10 a 12 ejemplares (nunca tríos ni parejas solitarias).',
        'Comportamiento de cardumen más cerrado y sincronizado con 15 o más individuos.',
        'No mezclar 3 neones comunes con 3 neones verdes esperando que formen un solo cardumen perfecto: prefieren la compañía conespecífica.',
      ],
    },
    {
      id: 'alimentacion-microdepredadora',
      title: '4. Alimentación Microdepredadora y Prevención de Obstrucciones',
      badge: 'Nutrición Acuática',
      paragraphs: [
        'Los análisis de contenido estomacal en hábitats amazónicos revelan que el Neón Tetra es un microdepredador oportunista. Su dieta se compone de microcrustáceos planctónicos (cladóceros, copépodos), larvas de dípteros (*Chaoborus*, *Chironomidae*) e insectos terrestres que caen al agua.',
        'Tienen bocas diminutas orientadas hacia arriba y un tracto digestivo corto. Alimentarlos con escamas genéricas grandes sin triturar puede provocar heridas mecánicas en las comisuras labiales o asfixia temporal.',
        'La base de la alimentación debe ser un microgranulado de alta gama (0.5 a 0.8 mm) rico en proteínas de invertebrados marinos o dulceacuícolas, complementado varias veces por semana con nauplios de artemia vivos, cíclopes congelados o daphnias.',
      ],
      bulletPoints: [
        'Microgránulos de hundimiento lento (0.5–0.8 mm) que permanezcan en la columna de agua.',
        'Alimento vivo o congelado: Artemia recién eclosionada, Daphnia y Cyclops para estimular el color.',
        'Evitar sobrealimentación: tienen estómagos pequeños y el exceso de comida desestabiliza los nitratos.',
      ],
    },
    {
      id: 'compatibilidad-comunitaria',
      title: '5. Compatibilidad Comunitaria: Tamaño Relativo y Dinámica de Población',
      badge: 'Convivencia Pacífica',
      paragraphs: [
        'El Neón Tetra es un vecino comunitario modélico: es completamente pacífico, no mordisquea aletas ni compite violentamente por alimento. Sin embargo, su reducido tamaño adulto (3.5–4 cm) lo sitúa en la base trófica del acuario si convive con especies de apertura bucal amplia.',
        'La convivencia con Escalares (*Pterophyllum scalare*) debe abordarse con prudencia: ejemplares adultos grandes pueden depredar sobre neones jóvenes si el cardumen se introduce con posterioridad o en urnas sin suficiente cobertura vegetal. En acuarios amplios y densamente plantados donde los neones han alcanzado tamaño adulto previo, la convivencia puede ser armónica, pero siempre existe un riesgo biológico natural debido a la diferencia de talla.',
        'Los compañeros ideales son otros carácidos pacíficos de tamaño similar (*Petitella*, *Hemigrammus*), peces de fondo tranquilos (*Corydoras* / *Hoplisoma*, *Ancistrus*) y peces de superficie como el Pez Hacha (*Carnegiella*).',
      ],
      callout: {
        tone: 'alert',
        title: 'Regla de tamaño relativo en el acuario comunitario',
        content:
          'Evita introducir neones pequeños con peces que superen ampliamente su tamaño y posean hábitos piscívoros. La presencia de vegetación densa y troncos ofrece zonas de seguridad indispensables.',
      },
    },
    {
      id: 'sanidad-enfermedad-neon',
      title: '6. Sanidad: Falsa vs Verdadera Enfermedad del Neón (Pleistophora)',
      badge: 'Medicina Preventiva',
      paragraphs: [
        'La pérdida de coloración en la banda azul y roja es el síntoma patognomónico de estrés o enfermedad en el Neón. Sin embargo, es vital diferenciar dos patologías radicalmente distintas:',
        '1. **Falsa Enfermedad del Neón (*Columnariasis*)**: Infección bacteriana provocada por *Flavobacterium columnare*. Suele generar una mancha blanquecina o textura aterciopelada en el dorso, aletas deshilachadas y úlceras. Tiene cura mediante antibióticos específicos o antisépticos en acuario hospital si se detecta a tiempo.',
        '2. **Verdadera Enfermedad del Neón (*Pleistophora hyphessobryconis*)**: Es una microsporidiosis parasitaria intratable. Las esporas invaden el tejido muscular, provocando decoloración irregular en parches lechosos, nado errático en ángulo y emaciación corporal. No existe tratamiento farmacológico efectivo; los ejemplares afectados deben aislarse de inmediato para evitar que los congéneres ingieran cadáveres infectados.',
      ],
      bulletPoints: [
        'Acuario hospital recomendado ante cualquier ejemplar con decoloración segmentaria o nado invertido.',
        'Cuarentena rigurosa de al menos 14 días para nuevos ejemplares antes de introducirlos al acuario principal.',
        'Cambios regulares de agua del 20-25% semanal para mantener los nitratos (< 15 ppm).',
      ],
    },
  ],
  interactiveType: 'neon-school-simulator',
  varietiesSection: {
    title: 'Especies y Variedades Relacionadas del Catálogo',
    subtitle: 'Compara al Neón común con parientes amazónicos disponibles en el Atlas',
    items: [
      {
        id: 'tetra-neon-diamante',
        name: 'Tetra Neón Diamante',
        badge: 'Variedad Cromática',
        description: 'Mutación seleccionada con una placa dorsal plateada brillante que resalta bajo iluminación LED.',
        href: '/atlas/tetra-neon-diamante',
      },
      {
        id: 'neon-verde',
        name: 'Neón Verde (Paracheirodon simulans)',
        badge: 'Especie Hermana',
        description: 'Especie amazónica más estilizada y adaptada a aguas aún más ácidas (pH 4.5–6.0) y cálidas.',
        href: '/atlas/neon-verde',
      },
      {
        id: 'borrachito',
        name: 'Borrachito (Petitella rhodostoma)',
        badge: 'Compañero Amazónico',
        description: 'Excelente bioindicador de agua blanda que forma el cardumen más compacto y disciplinado del acuario.',
        href: '/atlas/borrachito',
      },
    ],
  },
  specificFAQs: [
    {
      question: '¿Por qué mis Neones Tetras pierden el color por la noche?',
      answer:
        'Es un fenómeno fisiológico completamente normal. En oscuridad, las células cromatóforas e iridóforos retraen sus pigmentos para camuflarse de depredadores nocturnos y ahorrar energía metabólica. Al encenderse la luz, recuperan su brillo azul y rojo en unos 15 a 30 minutos.',
    },
    {
      question: '¿Cuántos Neones Tetras caben en un acuario de 60 litros?',
      answer:
        'En un acuario estándar de 60 litros (60x30x35 cm) con filtración madura y plantas naturales, un cardumen de 12 a 15 ejemplares es ideal como grupo principal. Permite un nado holgado y una carga biológica moderada fácilmente asimilable por el filtro.',
    },
    {
      question: '¿Puedo mezclar Neones Tetras con camarones Neocaridina (Red Cherry)?',
      answer:
        'Sí con camarones adultos, pero con precaución. Los neones ignorarán a las gambas adultas debido a su tamaño, pero pueden cazar a crías recién nacidas si el acuario no cuenta con una densa alfombra de musgo (Java, Christmas) o vegetación fina para su refugio.',
    },
    {
      question: '¿Qué esperanza de vida tiene un Neón Tetra en cautiverio?',
      answer:
        'En condiciones estables de agua blanda a moderada (GH 3–8 dGH), temperaturas templadas (22–24°C) y buena calidad biológica, un Neón Tetra suele vivir entre 4 y 6 años. Temperaturas continuadas elevadas (>26–27°C) o aguas excesivamente duras y alcalinas aceleran su metabolismo y pueden acortar notablemente su ciclo vital.',
    },
  ],
  citation: {
    author: 'Myers, G. S. (1936) / Géry, J. (1960)',
    work: 'A new characid fish of the genus Hyphessobrycon from the Peruvian Amazon. Proc. Biol. Soc. Wash., 49: 97–98 (reubicado en Paracheirodon por Géry, 1960).',
    link: 'https://www.fishbase.se/summary/Paracheirodon-innesi.html',
    label: 'FishBase & Eschmeyer — Taxonomía y Distribución de Paracheirodon innesi',
    databaseName: "FishBase & Eschmeyer's Catalog of Fishes",
    verifiedNotes:
      'Descripción morfológica y taxonómica original validada (Myers 1936; Géry 1960). Los parámetros de aguas negras nativas (pH 4.5–6.0, conductividad < 25 µS/cm) provienen de limnología amazónica; los rangos de mantenimiento comercial (pH 6.0–7.2, GH 3–8 dGH) provienen de compilaciones de acuicultura en FishBase, permaneciendo pendiente de mayor investigación histológica el límite superior exacto de dureza mineral prolongada.',
  },
};
