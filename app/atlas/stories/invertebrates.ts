import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const invertebratesStories: BehindTheGlassStory[] = [
  {
    id: 'cherry',
    fishTitle: 'Gamba Red Cherry',
    scientificName: 'Neocaridina davidi',
    category: 'Invertebrados',
    title: 'Una piel vacía entre las plantas',
    character: 'Laura, maestra de primaria y aficionada al nano-acuario en León',
    perspective: 'first_person',
    narrativeTone: 'Sensible, asombroso y educativo',
    centralConflict: 'Pánico al encontrar lo que parecía el cadáver descolorido de una gamba Red Cherry, descubriendo el fenómeno de la ecdisis (muda) y la fragilidad del caparazón ante metales pesados.',
    twistOrDiscovery: 'Aprende que el exoesqueleto transparente es una exuvia vacía abandonada durante la muda y que las Neocaridina presentan desarrollo directo (de los huevos eclosionan réplicas exactas en miniatura, crías juveniles bentónicas formadas directamente), siendo letales las trazas de cobre libre presentes en tuberías viejas o alguicidas.',
    outcomeType: 'success',
    story: `Mi primer impulso aquella mañana fue de tristeza absoluta: sobre una hoja de helecho de Java yacía la silueta inerte y fantasmal de una de mis gambas *Red Cherry*. Parecía hueca, descolorida, con las diez patas abiertas y las antenas inmóviles. Pensé que mi pequeño grupo de diez invertebrados en el nano-acuario de treinta litros había comenzado a sucumbir a alguna plaga letal.

Estaba a punto de introducir la pinza metálica para retirar los restos cuando vi un movimiento ágil en el musgo contiguo: una hembra de un rojo fuego radiante, ligeramente más grande que el día anterior y con un brillo nuevo en su caparazón, pastoreaba afanosamente el biofilm. Al mirar de nuevo la supuesta "muerte" sobre el helecho, lo comprendí todo: no era un cadáver, sino una exuvia, una muda de quitina vacía y perfecta con una hendidura en la unión entre el cefalotórax y el abdomen.

Laura acudió a sus apuntes de zoología de invertebrados. Descubrió que los artrópodos crecen aprisionados dentro de una coraza rígida de sales minerales y quitina. Para aumentar de tamaño, deben deshacerse periódicamente del exoesqueleto viejo mediante la ecdisis, absorbiendo agua rápidamente para inflar su nuevo tegumento elástico antes de que se calcifique en pocas horas. La propia exuvia abandonada no debe retirarse del tanque: las gambas se alimentan de ella para reciclar el valioso calcio y los minerales que contiene.

Poco después, Laura presenció otro prodigio de la especie. Una hembra ovada, que llevaba más de veinte días abanicando racimos de huevos amarillos bajo sus pleópodos abdominales, soltó su prole. A diferencia de las especies marinas o de estuario que liberan fases larvarias a la deriva, *Neocaridina davidi* posee un desarrollo directo completo: bajo el abdomen de la madre eclosionaron diminutas gambitas de dos milímetros, réplicas anatómicas exactas de los adultos, crías juveniles bentónicas formadas con ojos, patas y cola, listas para caminar sobre el musgo y alimentarse de biofilm.

Sin embargo, la dicha casi se trunca semanas después cuando Laura añadió un abono vegetal con restos de un producto anti-caracoles prestado. En cuestión de minutos, las gambas comenzaron a nadar espasmódicas de espaldas. Laura recordó la advertencia cardinal del acuarista de invertebrados: el cobre libre es un tóxico neurotóxico letal para los crustáceos, ya que su sangre no usa hemoglobina basada en hierro, sino hemocianina basada en cobre, pero los iones de cobre libres destruyen su membrana celular. Un cambio masivo de agua declorada pura y carbón activo salvó a la colonia. Desde entonces, el acuario de Laura es un santuario donde la vida se muda de piel sin prisas.`,
    behindTheStory: {
      biologicalContext: 'Neocaridina davidi es un camarón dulceacuícola originario del este de Asia. Presenta desarrollo embrionario directo: de los huevos eclosionan directamente crías juveniles bentónicas formadas sin fases larvarias intermedias. Su crecimiento depende de la ecdisis (muda), un proceso regulado hormonalmente vulnerable a desajustes osmóticos y a la toxicidad aguda por metales pesados como el cobre libre.',
      observableSignals: [
        'Presencia de exuvias transparentes huecas con apertura dorsal en el cefalotórax.',
        'Gamba recién mudada oculta temporalmente entre plantas mientras se endurece la nueva cutícula.',
        'Hembras "ovadas" agitando continuamente los pleópodos para oxigenar la puesta.',
        'Nado espasmódico, parálisis o letargia inmediata ante presencia de iones de cobre libre en agua.'
      ],
      checklistFactors: [
        'Desarrollo directo: no requieren salinidad ni acuarios separados para que las crías sobrevivan.',
        'Ausencia total de medicamentos o fertilizantes que contengan sales de cobre libres no quelatadas.',
        'Parámetros estables: GH 6-10 dGH, KH 2-6 dKH, pH 6.8-7.8 y temperatura 20-25°C.',
        'No retirar las exuvias del acuario; son consumidas como fuente rápida de calcio y quitina.'
      ],
      reasonableActions: [
        'Acondicionar el agua de recambio con productos que neutralicen metales pesados de tuberías antiguas.',
        'Fomentar el crecimiento de musgos acuáticos (Taxiphyllum, vesicularia) como soporte para recién nacidos.',
        'Realizar cambios de agua muy lentos (preferiblemente por goteo) para evitar mudas forzadas prematuras.'
      ],
      errorsToAvoid: [
        'Usar medicamentos antiparasitarios comunes (con verde de malaquita, cobre o formol) en gambarios.',
        'Retirar las mudas transparentes del agua creyendo que son restos contaminantes.',
        'Creer que los alevines de Neocaridina requieren agua salobre para su desarrollo inicial.'
      ],
      veterinaryNote: 'La intoxicación por cobre libre provoca parálisis neuromotora fulminante. Si se sospecha contacto accidental, realizar cambio inmediato del 70% de agua tratada con carbón activado en filtración y neutralizadores de metales pesados quelantes (EDTA).'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Neocaridina davidi', url: 'https://www.seriouslyfish.com/species/neocaridina-davidi/', scope: 'Desarrollo directo, parámetros químicos y mantenimiento en acuario' },
      { name: 'Crustaceana - Direct Development in Atyid Shrimps', url: 'https://brill.com/view/journals/cr/cr-overview.xml', scope: 'Ontogenia y desarrollo directo en Neocaridina davidi' }
    ]
  },
  {
    id: 'gamba-blue-velvet',
    fishTitle: 'Gamba Blue Velvet',
    scientificName: 'Neocaridina davidi var. Blue',
    category: 'Invertebrados',
    title: 'El azul de la muda blanca',
    character: 'Diego, ingeniero informático y paisajista en Zaragoza',
    perspective: 'first_person',
    narrativeTone: 'Analítico, riguroso y resolutivo',
    centralConflict: 'Mortalidad recurrente por el síndrome del "anillo blanco de la muerte" (White Ring of Death) en una colonia de gambas Blue Velvet tras cambios de agua bruscos con agua pura de ósmosis.',
    twistOrDiscovery: 'Descubre que el anillo blanco es una fractura prematura del caparazón por un desajuste metabólico y osmótico multifactorial durante la ecdisis, donde el cambio brusco de presión osmótica hincha los tejidos blandos antes de que el caparazón viejo se despegue.',
    outcomeType: 'success',
    story: `Elegí la variedad Blue Velvet de *Neocaridina davidi* por su tonalidad azul cerúleo traslúcido, parecida al zafiro pulido cruzando el tapiz verde de mi acuario de cuarenta litros. Había invertido en un equipo de ósmosis de alta gama para asegurar que el agua estuviera libre de cualquier contaminante.

Sin embargo, al tercer mes, la colonia comenzó a sufrir bajas desgarradoras. Cada dos o tres días encontraba una gamba muerta en el fondo. El aspecto de los cadáveres era idéntico y macabro: en la unión exacta entre el escudo dorsal del cefalotórax y el primer segmento abdominal aparecía una hendidura abierta, una franja transparente o blanca brillante que dividía al animal en dos mitades, conocida en la literatura internacional como el "White Ring of Death" (el anillo blanco de la muerte).

Diego midió el agua con minuciosidad: amonio cero, nitritos cero, pero el TDS (sólidos disueltos totales) revelaba una oscilación demencial: pasaba de ciento ochenta ppm a noventa en pocas horas cada vez que rellenaba con agua de ósmosis desmineralizada directa en grandes cambios de agua semanales.

Consultó estudios sobre fisiología de la ecdisis en decápodos y comprendió el mecanismo del desastre. El anillo blanco no es una enfermedad contagiosa ni una simple falta de calcio: es un fallo mecánico multifactorial de la muda. Para que un camarón mude con éxito, las células epidérmicas secretan enzimas que disuelven parcialmente la capa interna del caparazón viejo mientras sintetizan la nueva cutícula arrugada debajo. Cuando se realiza un cambio brusco de agua desmineralizada, el choque osmótico empuja agua hacia el interior del cuerpo de la gamba por ósmosis rápida, hinchando sus tejidos internos.

La presión interna aumenta antes de que las enzimas hayan desprendido el caparazón viejo. Como resultado, la coraza se parte prematuramente por la línea de sutura central, exponiendo la carne tierna. La gamba intenta salir, pero la cabeza o la cola quedan atrapadas dentro del exoesqueleto rígido sin despegar. Incapaz de respirar a través de las branquias aprisionadas o de liberarse, el animal muere exhausto en cuestión de horas.

Diego rediseñó de inmediato su protocolo de mantenimiento. Comenzó a remineralizar siempre el agua de ósmosis con sales equilibradas específicas para Neocaridinas (sales de sulfatos y cloruros de calcio y magnesio en ratio balanceado) hasta fijar un TDS estable de doscientos ppm, con un GH de siete y un KH de tres. Además, instaló un sistema de goteo médico para introducir los cambios de agua: dos litros por hora, sin perturbar la presión osmótica de la urna.

El anillo blanco desapareció como por ensalmo. En las semanas posteriores, las mudas volvieron a ser limpias y completas, y la colonia de Blue Velvet comenzó a llenar el acuario con crías de un azul hipnótico. Diego grabó en su memoria la lección más valiosa del aficionado a los invertebrados: en el mundo de los camarones, la estabilidad de los parámetros es infinitamente más importante que su valor absoluto.`,
    behindTheStory: {
      biologicalContext: 'El síndrome de la rotura incompleta de cutícula ("White Ring of Death") en Neocaridina davidi es una anomalía de la ecdisis de origen multifactorial. Se produce principalmente por fluctuaciones bruscas de presión osmótica (TDS, GH) y desequilibrios nutricionales en esteroles y calcio, provocando la separación prematura de la juntura dorsal sin liberación efectiva del cefalotórax.',
      observableSignals: [
        'Línea blanca o transparente nítida y visible entre el cefalotórax y el abdomen en gambas vivas.',
        'Movimientos desesperados de flexión abdominal hacia atrás intentando desprender la coraza.',
        'Muerte del ejemplar atrapado dentro del exoesqueleto parcialmente fracturado.',
        'Cese inmediato de bajas tras estabilizar la conductividad y realizar cambios por goteo lento.'
      ],
      checklistFactors: [
        'Estabilidad rigurosa de TDS (Sólidos Disueltos Totales) en el rango de 180 a 230 ppm.',
        'Dureza general (GH) entre 6 y 8 dGH, con carbonatos (KH) entre 2 y 4 dKH.',
        'Cambios de agua realizados exclusivamente por goteo lento (evitar vertidos bruscos de cubos).',
        'Remineralización estricta del agua de ósmosis con sales específicas que aporten calcio y magnesio.'
      ],
      reasonableActions: [
        'Utilizar un conductímetro digital fiable (medidor TDS) para calibrar el agua antes de cada recambio.',
        'Implementar una llave reguladora de goteo para la entrada de agua nueva durante 2 a 3 horas.',
        'Suministrar alimentos ricos en quitina, minerales y colesteroles esenciales para la síntesis de ecdisona.'
      ],
      errorsToAvoid: [
        'Realizar cambios masivos (>30%) con agua fría o desmineralizada sin sales.',
        'Intentar "ayudar" manualmente a una gamba atrapada en su muda con pinzas (se desgarra su musculatura).',
        'Variar continuamente de marca de sales alterando la composición iónica del agua.'
      ],
      veterinaryNote: 'Una vez producido el anillo blanco con atrapamiento de apéndices branquiales, la supervivencia es inferior al 10%. El tratamiento es estrictamente profiláctico mediante el control osmótico y la suplementación mineral continua.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Neocaridina davidi', url: 'https://www.seriouslyfish.com/species/neocaridina-davidi/', scope: 'Requerimientos osmóticos, minerales y muda en Neocaridina' },
      { name: 'Journal of Experimental Biology - Osmoregulation and Ecdysis in Decapod Crustaceans', url: 'https://journals.biologists.com/jeb', scope: 'Fisiología de la presión osmótica interna durante la muda' }
    ]
  },
  {
    id: 'gamba-red-fire',
    fishTitle: 'Gamba Red Fire / Painted Fire Red',
    scientificName: 'Neocaridina davidi var. Fire Red',
    category: 'Invertebrados',
    title: 'El caparazón esmaltado',
    character: 'Sonia, joyera artesanal y criadora de selección en Cuenca',
    perspective: 'third_person',
    narrativeTone: 'Detallista, artesanal y diagnóstico',
    centralConflict: 'Aparición de diminutos filamentos blanquecinos en el rostro de gambas Painted Fire Red, confundidos erróneamente con una infección bacteriana letal.',
    twistOrDiscovery: 'Distingue con rigor microbiológico los epibiontes platelmintos como Scutariella japonica (simbiontes comensales en el rostro) de verdaderas infecciones bacterianas musculares internas, aprendiendo que no son bacterias y que se eliminan con baños suaves de sal no yodada sin destruir la colonia.',
    outcomeType: 'success',
    story: `Para Sonia, sus gambas Painted Fire Red eran rubíes en movimiento. A diferencia de las Red Cherry estándar de tonos traslúcidos, esta línea de selección extrema posee un caparazón de un rojo lacado absolutamente opaco, sólido como el esmalte de porcelana, con patas completamente coloreadas y, en muchas hembras maduras, una elegante franja dorsal dorada que recorre el lomo. Mantenía una colonia selecta de cincuenta ejemplares en un acuario maduro de sesenta litros.

Un viernes por la tarde, mientras fotografiaba con lente de aproximación a una de sus mejores reproductoras, descubrió algo inquietante: en el rostro de la gamba, justo encima de los ojos y entre la base de las antenas, brotaba un penacho de diminutos filamentos blanquecinos de un milímetro, que se agitaban suavemente con el movimiento del agua como microscópicas anémonas. Al examinar a otros ejemplares, observó pequeños puntos blancos adheridos también dentro de la cámara branquial translúcida.

Presa del pánico y temiendo una epidemia bacteriana que liquidara su cepa de concurso, Sonia consultó en internet y encontró foros donde recomendaban verter antibióticos comerciales en el tanque. Afortunadamente, su instinto de artesana meticulosa la hizo dudar: antes de medicar a ciegas, llevó dos ejemplares afectados al laboratorio de un amigo biólogo para observarlos bajo lupa estereoscópica.

El análisis al microscopio reveló una estructura fascinante: los filamentos no eran bacterias ni colonias de hongos filamentosos, sino *Scutariella japonica*, un diminuto gusano plano (platelminto temnocéfalo) ectocomensal o epibionte. No penetra en la carne del camarón ni destruye sus órganos: se adhiere mecánicamente con una ventosa posterior a la cutícula del rostro para aprovechar las corrientes respiratorias de la gamba y capturar restos microscópicos de alimento en suspensión.

El problema de confundirlo con una bacteria es que los antibióticos son inútiles contra platelmintos y destruyen el filtro biológico del acuario. Además, el biólogo le enseñó a diferenciarlo de la temida necrosis muscular bacteriana, donde el músculo del abdomen se vuelve blanco lechoso opaco por dentro de la carne, un cuadro que sí es letal e infeccioso.

El tratamiento para *Scutariella* fue tan simple como inocuo: un baño breve de inmersión en agua con sal marina pura sin aditivos (una cucharadita de café en una taza de agua de acuario durante noventa segundos). El choque osmótico provocó que los gusanos se desprendieran al instante de la coraza del camarón, sin dañar al invertebrado. Sonia devolvió las gambas desparasitadas a su tanque y sifonó meticulosamente las mudas durante dos semanas para retirar los huevos del platelminto. El rubí del acuario volvió a brillar, recordándole que el microscopio siempre vence al miedo desinformado.`,
    behindTheStory: {
      biologicalContext: 'Neocaridina davidi var. Fire Red presenta una gran concentración de pigmentos carotenoides en la cutícula que enmascara afecciones internas. Es propensa a albergar epibiontes ectocomensales como Scutariella japonica (platelminto) o Vorticella (protozoo ciliado) adheridos al rostro o cámara branquial. Estos organismos no son bacterias ni hongos y requieren tratamientos osmóticos específicos.',
      observableSignals: [
        'Filamentos móviles blanquecinos individuales en el rostro, base de antenas o branquias (Scutariella).',
        'Puntos algodonosos en forma de copa sobre el caparazón (Vorticella, protozoo ciliado).',
        'Ausencia de opacidad en la masa muscular interna del abdomen (diferenciación clave con necrosis bacteriana).',
        'Desprendimiento inmediato de los epibiontes tras un baño breve de sal marina controlada.'
      ],
      checklistFactors: [
        'Diagnóstico diferencial riguroso antes de administrar tratamientos farmacológicos.',
        'Sifonado estricto de las exuvias durante 2 a 3 semanas para eliminar cápsulas ovígeras del platelminto.',
        'Baños terapéuticos cortos de sal pura (15 g/L durante 1-2 minutos) fuera del acuario principal.',
        'Alimentación equilibrada rica en minerales y carotenoides para mantener la opacidad del caparazón.'
      ],
      reasonableActions: [
        'Aislar al ejemplar en un vaso con agua salinizada brevemente para que el epibionte se suelte por deshidratación osmótica.',
        'Retirar las mudas durante el brote para cortar el ciclo vital de los huevos del parásito.',
        'Mantener una higiene de sustrato adecuada para no permitir materia orgánica excesiva en suspensión.'
      ],
      errorsToAvoid: [
        'Tratar Scutariella o Vorticella con antibióticos: no son bacterias y se arrasará la colonia biológica del filtro.',
        'Verter sal masiva dentro del acuario principal plantado: daña la vegetación y los parámetros.',
        'Confundir epibiontes externos con necrosis muscular bacteriana interna.'
      ],
      veterinaryNote: 'A diferencia de los epibiontes externos que se eliminan por salinidad, la necrosis muscular bacteriana (Myonecrosis) provoca que el tejido muscular abdominal interno se vuelva completamente blanco lechoso y no tiene cura sencilla, requiriendo eutanasia o aislamiento estricto inmediato para evitar canibalismo contagioso.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Neocaridina davidi', url: 'https://www.seriouslyfish.com/species/neocaridina-davidi/', scope: 'Morfología de variedades de alta graduación y patologías' },
      { name: 'Diseases of Aquatic Organisms - Scutariella japonica in freshwater shrimp', url: 'https://www.int-res.com/journals/dao/', scope: 'Biología del platelminto temnocéfalo y métodos de tratamiento' }
    ]
  }
];
