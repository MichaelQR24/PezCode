export interface FishUniqueData {
    hook: string;
    curiosities: string[];
    reproductionTip: string;
    careTip: string;
    habitatDetail: string;
}

export const fishUniqueContent: Record<string, FishUniqueData> = {
    'betta': {
        hook: 'El Betta Splendens fue domesticado hace más de 600 años en Tailandia, donde originalmente se criaba para peleas – no por su belleza. Los Bettas salvajes son de colores opacos; las colas espectaculares que conocemos son resultado de siglos de cría selectiva humana.',
        curiosities: [
            'Los Bettas pueden reconocer a su dueño y seguirlo con la mirada a través del vidrio. Estudios de la Universidad de Padua demostraron que pueden distinguir entre caras humanas familiares y desconocidas.',
            'Cada Betta tiene una "personalidad" medible: algunos son exploradores audaces y otros tímidos. Esto se ha documentado científicamente como "síndrome de comportamiento" y es consistente a lo largo de su vida.',
            'El órgano laberinto del Betta es tan eficiente que puede obtener hasta el 40% de su oxígeno del aire. Por eso sobreviven en charcos, pero esto NO significa que deban vivir en vasos – necesitan mínimo 20 litros.'
        ],
        reproductionTip: 'El macho Betta construye un nido de burbujas en la superficie que puede contener más de 300 burbujas. Tras un abrazo nupcial donde envuelve a la hembra, recoge cada huevo con la boca y lo coloca en el nido. El padre custodia ferozmente el nido durante 3 días hasta que los alevines nadan solos.',
        careTip: 'El error más común con Bettas es mantenerlos en recipientes pequeños sin calentador. Necesitan mínimo 20L, temperatura estable de 26-28°C y un filtro suave. Un Betta en condiciones óptimas muestra colores vibrantes y aletas completamente extendidas – si las mantiene cerradas, algo va mal.',
        habitatDetail: 'En Tailandia habita en arrozales, canales de riego y charcos temporales con vegetación densa. El agua es cálida (26-30°C), ácida (pH 5.5-7.0) y con poca corriente. La clave para replicarlo es: sin corriente fuerte, plantas flotantes para sombra, y hojas de Catappa para teñir el agua.'
    },
    'betta-halfmoon': {
        hook: 'El Betta Halfmoon debe su nombre a que su cola se abre exactamente 180° formando una media luna perfecta. Esta variedad fue desarrollada en la década de 1980 por criadores estadounidenses y se considera una de las formas más difíciles de perfeccionar genéticamente.',
        curiosities: [
            'Un Halfmoon de competición debe tener la cola a exactamente 180°. Si supera los 180° se clasifica como "Over-Halfmoon" y, paradójicamente, recibe menor puntuación en concursos por considerarse un defecto de simetría.',
            'Las aletas enormes del Halfmoon crean resistencia al nadar, por lo que necesitan acuarios sin corriente. Un filtro de esponja es ideal – los filtros de cascada pueden destrozar sus colas.',
            'Los Halfmoon son más propensos a "cola mordida" (tail biting) que otras variedades, un comportamiento de estrés donde el pez muerde su propia cola. Se previene con suficiente espacio y estimulación visual.'
        ],
        reproductionTip: 'Cruzar dos Halfmoon perfectos no garantiza crías Halfmoon. La genética de las aletas es compleja y poligénica. Los criadores profesionales mantienen registros genealógicos detallados y seleccionan durante múltiples generaciones para fijar el rasgo de 180°.',
        careTip: 'Sus aletas largas son propensas a desgarros e infecciones secundarias. El acuario debe estar libre de decoraciones afiladas – usa exclusivamente plantas vivas o de seda suave. Inspecciona las aletas a diario; ante pequeños desgarros, prioriza mantener el agua cristalina mediante cambios regulares y aprovecha los taninos protectores de las hojas de Catappa antes de recurrir a agentes terapéuticos o baños salinos.',
        habitatDetail: 'Aunque es una variedad de cría, sus necesidades son las del Betta salvaje tailandés: agua cálida sin corriente, pH neutro a ligeramente ácido, y abundante vegetación superficial. Un acuario plantado de 30L con iluminación tenue es el setup perfecto.'
    },
    'betta-crowntail': {
        hook: 'El Crowntail ("Cola de Corona") fue creado en 1997 por el criador indonesio Ahmad Yusuf. Sus radios de aleta se extienden más allá de la membrana creando puntas dramáticas que recuerdan una corona medieval. Indonesia sigue siendo el principal exportador mundial de esta variedad.',
        curiosities: [
            'La reducción de membrana entre los radios del Crowntail se mide como porcentaje. Un Crowntail de competición debe tener al menos 33% de reducción. Los ejemplares "King Crown" superan el 50%.',
            'Los Crowntail son generalmente más activos y agresivos que los Halfmoon. Su menor resistencia al agua (por las puntas abiertas) les permite nadar con más agilidad.',
            'A diferencia de los Halfmoon, los Crowntail raramente sufren de "cola mordida" porque sus aletas son más ligeras y no les causan el mismo nivel de incomodidad al nadar.'
        ],
        reproductionTip: 'Al cruzar un Crowntail con un Betta de aleta lisa, la primera generación suele mostrar aletas intermedias llamadas "Combtail". Se necesitan al menos 3 generaciones de cruces selectivos para obtener Crowntails puros a partir de un cruce mixto.',
        careTip: 'Las puntas de los radios son extremadamente delicadas. Evita absolutamente las plantas de plástico y cualquier decoración con bordes. Si un radio se rompe, puede regenerarse parcialmente si el agua se mantiene prístina (cambios del 30% dos veces por semana durante la recuperación).',
        habitatDetail: 'Como todas las variedades de Betta, prefiere aguas cálidas y tranquilas. Su origen selectivo es Indonesia, pero sus requerimientos replican los hábitats tailandeses: 26-28°C, pH 6.0-7.5, sin corriente, con cobertura superficial de plantas flotantes.'
    },
    'betta-plakat': {
        hook: 'El Plakat es la variedad más cercana al Betta salvaje original. Su nombre viene del tailandés "plakad" que significa "pez luchador". Con aletas cortas y cuerpo robusto, es el Betta más ágil, resistente y longevo – puede vivir hasta 5 años, casi el doble que un Halfmoon.',
        curiosities: [
            'En Tailandia, los Plakat siguen siendo los preferidos para las peleas tradicionales (ahora mayormente ilegales). Los Bettas de cola larga nunca se usaron para peleas porque sus aletas pesadas los harían perder.',
            'Los Plakat son los mejores saltadores entre los Bettas. Pueden saltar hasta 10 cm fuera del agua. Una tapa es OBLIGATORIA – sin excepción.',
            'Los Plakat hembras son casi indistinguibles de los machos jóvenes. La forma más confiable de sexarlos es buscar el ovipositor (punto blanco) en la hembra.'
        ],
        reproductionTip: 'Los Plakat son los Bettas más fáciles de reproducir. El macho construye nidos de burbujas más compactos y eficientes que los de cola larga. Las camadas suelen ser más grandes (200-400 huevos) y los alevines crecen más rápido por vigor genético.',
        careTip: 'Al ser la variedad más resistente, el Plakat tolera un rango más amplio de condiciones. Sin embargo, su mayor agilidad y tendencia a saltar significa que necesita tapa segura y puede ser más agresivo con compañeros de tanque que otros Bettas.',
        habitatDetail: 'Su forma corporal es la más adaptada a los hábitats naturales tailandeses: cuerpo compacto para maniobrar entre raíces y vegetación densa en arrozales y canales. Prefiere agua cálida (25-30°C) con abundantes escondites y superficie cubierta.'
    },
    'betta-dumbo': {
        hook: 'El Betta Dumbo (o Elephant Ear) tiene aletas pectorales enormes que aletean como las orejas del elefante Dumbo de Disney. Esta mutación genética fue fijada por criadores tailandeses en los años 2000 y convierte las pequeñas aletas pectorales en espectaculares "alas" translúcidas.',
        curiosities: [
            'Las aletas pectorales agrandadas del Dumbo no son solo decorativas – el pez las usa activamente para "caminar" sobre las hojas y superficies del acuario, un comportamiento fascinante de observar.',
            'La genética Dumbo es dominante, lo que facilita su cría. Cruzar un Dumbo con un Betta normal produce aproximadamente 50% de crías con aletas pectorales grandes.',
            'Los Dumbos pueden combinar su rasgo con cualquier tipo de cola: existen Dumbo Halfmoon, Dumbo Crowntail y Dumbo Plakat. Cada combinación tiene características únicas de nado.'
        ],
        reproductionTip: 'La cría de Dumbos es relativamente sencilla ya que el gen es dominante. El desafío está en obtener aletas pectorales simétricas en ambos lados – la asimetría es el defecto más común y se descarta en competiciones.',
        careTip: 'Las aletas pectorales grandes crean resistencia adicional al nadar. El acuario debe tener corriente mínima o nula, y la decoración debe permitir descansos frecuentes cerca de la superficie. Las hojas anchas de Anubias son perfectas como "plataformas de descanso".',
        habitatDetail: 'Requiere las mismas condiciones que otros Bettas pero con énfasis especial en la ausencia de corriente. Un nano acuario plantado de 25-30L con salida de filtro dirigida hacia el vidrio (no al agua abierta) es ideal.'
    },
    'guppy': {
        hook: 'El Guppy fue el primer pez tropical importado a Europa en 1866, traído desde Trinidad por Robert John Lechmere Guppy. Hoy es el pez de acuario más vendido del mundo con más de 300 variedades de color reconocidas. En la naturaleza, los Guppys machos son más coloridos en ríos sin depredadores.',
        curiosities: [
            'Los Guppys fueron usados como control biológico de mosquitos en más de 60 países tropicales. Su apetito por larvas de mosquito los convirtió en una herramienta contra la malaria, aunque esto causó problemas ecológicos al ser una especie invasora.',
            'Las hembras Guppy eligen machos con más "puntos naranjas" en su cuerpo. Investigadores de la Universidad de Exeter descubrieron que los machos con más carotenoides (pigmentos naranjas) tienen mejor sistema inmune.',
            'Un solo par de Guppys puede producir teóricamente más de 2 millones de descendientes en un año si todas las crías sobreviven. Por eso se les apoda "millionfish".'
        ],
        reproductionTip: 'La hembra Guppy puede almacenar esperma hasta 8 meses, produciendo camadas de 20-60 alevines cada 28 días sin necesidad de un macho presente. Para controlar la población, separa los sexos o añade depredadores suaves como Corydoras. Los alevines nacen nadando y comiendo.',
        careTip: 'Los Guppys de tienda suelen ser más débiles genéticamente que los de criadores locales. Al comprar, busca ejemplares activos con colas intactas. Un grupo ideal es 1 macho por cada 2-3 hembras para evitar el acoso constante a una sola hembra.',
        habitatDetail: 'Originario de Venezuela, Trinidad y norte de Brasil, habita en pequeños arroyos con vegetación ribereña, aguas claras a ligeramente turbias con corriente suave. pH 6.8-7.8, temperatura 22-28°C. Un acuario con plantas densas en los bordes y espacio abierto central los hará sentir en casa.'
    },
    'guppy-endler': {
        hook: 'El Endler fue descubierto en 1937 pero "redescubierto" en 1975 por John Endler en la Laguna de Patos, Venezuela. Es genéticamente distinto del Guppy común y está en peligro crítico de extinción en la naturaleza – su hábitat original ha sido casi destruido por contaminación urbana.',
        curiosities: [
            'Los Endlers puros son más pequeños que los Guppys comunes (2-3cm vs 4-6cm). La hibridación con Guppys está diluyendo la genética pura del Endler, por lo que criadores dedicados mantienen líneas puras como esfuerzo de conservación.',
            'Los machos Endler realizan una "danza de cortejo" característica donde vibran todo su cuerpo lateralmente frente a la hembra. Esta danza es genéticamente programada y diferente de la del Guppy común.',
            'La Laguna de Patos original donde se descubrieron está ahora rodeada por Cumaná, una ciudad de 350,000 habitantes. Los Endlers salvajes sobreviven en un área de apenas unos cientos de metros cuadrados.'
        ],
        reproductionTip: 'Los Endlers se reproducen incluso más rápidamente que los Guppys comunes, con camadas cada 23-25 días y alevines que alcanzan madurez sexual en solo 8 semanas. Es crucial NO mezclarlos con Guppys comunes para preservar la pureza genética.',
        careTip: 'Por su tamaño diminuto, los Endlers son perfectos para nano-acuarios de 30L. Necesitan un grupo de al menos 6 ejemplares. Sus colores neón son más intensos con sustrato oscuro y luz lateral. Son los vivíparos más fáciles de mantener.',
        habitatDetail: 'Su hábitat natural era una laguna cálida y poco profunda con abundante vegetación acuática y algas. Agua dura (GH 12-18), alcalina (pH 7.0-8.5) y muy cálida (24-30°C). A diferencia de muchos peces tropicales, prefiere agua dura.'
    },
    'guppy-mosaico': {
        hook: 'El Guppy Mosaico es una de las variedades más codiciadas en competiciones internacionales. Su patrón de cola combina manchas irregulares de múltiples colores sobre un fondo base, creando un efecto de vitral que es casi imposible de replicar exactamente entre dos individuos.',
        curiosities: [
            'Ningún Guppy Mosaico es idéntico a otro – el patrón es tan complejo genéticamente que cada pez es único como una huella dactilar. Esto hace que la cría selectiva de Mosaicos sea una de las más desafiantes del hobby.',
            'Los jueces en competiciones de Guppys evalúan la simetría del patrón mosaico entre ambos lados de la cola. Un patrón perfectamente simétrico es extremadamente raro y vale puntos extra.',
            'La genética del patrón mosaico involucra múltiples genes ligados al cromosoma Y, lo que significa que se hereda principalmente del padre. Las hembras son portadoras silenciosas del patrón.'
        ],
        reproductionTip: 'Criar Mosaicos de calidad de exhibición requiere selección rigurosa durante 6-8 generaciones. Se deben descartar ejemplares con patrones asimétricos o colores apagados. Los mejores criadores mantienen líneas separadas y cruzan selectivamente.',
        careTip: 'Para que el patrón mosaico luzca en todo su esplendor, usa sustrato oscuro (arena negra) e iluminación LED con buen componente azul. Los colores del mosaico resaltan dramáticamente bajo luz ligeramente fría (6500-8000K).',
        habitatDetail: 'Aunque es una variedad de cría, comparte los requerimientos del Guppy salvaje: agua tropical (24-28°C), pH neutro a ligeramente alcalino (7.0-7.8), y buena filtración con corriente suave. Un acuario plantado con fondo oscuro es el escenario ideal para apreciar sus colores.'
    },
    'molly': {
        hook: 'Los Mollys son uno de los pocos peces de acuario que pueden vivir tanto en agua dulce como salada. En la naturaleza, algunas poblaciones habitan en manglares costeros con salinidad variable, y esta adaptabilidad los hace increíblemente versátiles en cautividad.',
        curiosities: [
            'Los Mollys pueden adaptar su osmorregulación en cuestión de horas para sobrevivir en salinidades desde 0 hasta 35 ppt (agua de mar completa). Esta capacidad es rarísima entre peces de acuario.',
            'Las hembras de Molly tienen una capacidad única llamada "superfetación": pueden llevar simultáneamente embriones en diferentes etapas de desarrollo, como un embarazo continuo.',
            'En su hábitat natural en México y Centroamérica, el Molly Velífera (Poecilia velifera) tiene una aleta dorsal enorme que despliega como una vela para impresionar a las hembras y que los machos rivales perciban su tamaño.'
        ],
        reproductionTip: 'Las Mollys son prolíficas: una hembra adulta puede dar a luz 40-100 alevines cada 4-6 semanas. Los alevines son relativamente grandes al nacer y aceptan comida triturada desde el primer día. Para obtener las mejores coloraciones, selecciona padres con colores intensos.',
        careTip: 'Los Mollys agradecen una cucharadita de sal de acuario por cada 20L de agua. No es obligatoria, pero reduce el estrés y previene enfermedades. Son más sensibles a la calidad del agua que otros vivíparos – los nitratos altos causan "shimmy" (temblor lateral).',
        habitatDetail: 'Originario de México hasta Colombia, habita en ríos costeros, lagunas salobres y manglares. Agua moderadamente dura (GH 12-25), alcalina (pH 7.5-8.5) y temperatura de 24-28°C. Pueden beneficiarse de agua ligeramente salobre (1-2 cucharaditas de sal marina por 10L).'
    },
    'molly-negro': {
        hook: 'El Molly Negro (Black Molly) fue una de las primeras variedades de pez tropical criadas selectivamente para color. Desarrollado en la década de 1930 en Estados Unidos, su color negro aterciopelado se logró mediante décadas de selección genética de ejemplares cada vez más oscuros del Molly salvaje.',
        curiosities: [
            'El color negro del Black Molly no es un pigmento único sino una sobreproducción de melanina llamada "melanismo". Es genéticamente similar al melanismo de los gatos negros o las panteras negras.',
            'Los Black Mollys pueden "decolorarse" bajo estrés, mostrando manchas grises o doradas. Si tu Molly Negro pierde color, es señal de mala calidad del agua o enfermedad – no es normal.',
            'En acuarios marinos de arrecife, los Black Mollys se usan como peces de transición para ciclar el tanque, gracias a su tolerancia extrema a la salinidad. Son los únicos "peces de agua dulce" que sobreviven en agua marina pura.'
        ],
        reproductionTip: 'Al cruzar Black Mollys puros, aproximadamente el 95% de las crías serán negras. Las crías nacen de color gris oscuro y se oscurecen completamente en 3-4 semanas. Ocasionalmente aparecen crías doradas o plateadas (genes recesivos) que pueden usarse para refrescar la línea genética.',
        careTip: 'El Black Molly es susceptible al "ich" (punto blanco) ante bajadas térmicas. Mantén la temperatura estable en 26-28°C. En acuarios específicos de vivíparos tolera salinidad moderada, pero en comunitarios plantados con especies bentónicas evita salar el agua y prioriza la estabilidad térmica y biológica. Son herbívoros voraces – aporta spirulina y verduras blanqueadas regularmente.',
        habitatDetail: 'Aunque es una variedad de cría, sus ancestros provienen de ríos costeros de México y Guatemala. Prefiere agua dura y alcalina (pH 7.5-8.5, GH 15-25) con algo de salinidad. Un acuario con Vallisneria y sustrato claro hace que su negro aterciopelado resalte espectacularmente.'
    },
    'platy': {
        hook: 'El Platy (Xiphophorus maculatus) ha sido cruzado en cautividad durante más de 100 años, produciendo más de 150 variedades de color. Es uno de los peces más recomendados para principiantes porque combina colores brillantes, personalidad activa y una resistencia excepcional.',
        curiosities: [
            'Los Platys tienen la capacidad genética de cambiar de sexo bajo ciertas condiciones hormonales, aunque es extremadamente raro en cautividad. Se han documentado hembras que desarrollaron gonopodio (órgano reproductivo masculino) después de varios meses.',
            'El Platy y el Swordtail (Xiphophorus hellerii) pueden hibridarse naturalmente. Muchos "Platys" de tienda son en realidad híbridos que llevan genes de ambas especies, lo que explica la enorme variedad de formas.',
            'Los Platys fueron fundamentales en la investigación del cáncer. Científicos descubrieron que los híbridos Platy-Swordtail desarrollan melanomas, lo que llevó a avances importantes en la comprensión genética del cáncer de piel humano.'
        ],
        reproductionTip: 'Los Platys dan a luz cada 28 días, con camadas de 20-40 alevines. Son excelentes padres... para ser vivíparos, ya que rara vez persiguen activamente a sus crías. Con suficientes plantas flotantes, la mayoría de alevines sobreviven incluso en el tanque comunitario.',
        careTip: 'Los Platys son comedores voraces de algas filamentosas y biofilm. Un grupo de Platys en un acuario plantado puede mantener las algas bajo control sin necesidad de otros limpiadores. Aliméntalos con variedad: escamas, spirulina, y verduras blanqueadas.',
        habitatDetail: 'Originario de la vertiente atlántica de México y Guatemala, habita en arroyos y manantiales de agua clara con vegetación densa. Agua moderadamente dura (GH 10-20), pH 7.0-8.2, temperatura 20-26°C. Es uno de los pocos peces tropicales que tolera bien temperaturas de 20°C.'
    },
    'platy-mickey-mouse': {
        hook: 'El Platy Mickey Mouse debe su nombre al patrón negro en la base de su cola que se asemeja a la silueta de Mickey Mouse: un punto grande (la cabeza) flanqueado por dos puntos pequeños (las orejas). Este patrón es genético y se transmite de forma consistente.',
        curiosities: [
            'El patrón "Mickey Mouse" es controlado por un solo gen dominante. Al cruzar un Mickey Mouse con un Platy sin patrón, aproximadamente el 50% de las crías mostrarán el patrón característico.',
            'Disney nunca ha reclamado derechos sobre el nombre "Mickey Mouse Platy", a pesar de que se comercializan millones anualmente. El nombre surgió orgánicamente entre acuaristas en los años 1960.',
            'El Platy Mickey Mouse viene en más de 20 variantes de color base (rojo, naranja, azul, dorado) pero todas comparten el mismo patrón caudal. Un Mickey Mouse azul con las "orejas" perfectamente definidas es especialmente cotizado.'
        ],
        reproductionTip: 'Para maximizar crías con el patrón Mickey Mouse, cruza dos ejemplares que tengan el patrón bien definido. Se obtiene hasta 75% de crías con patrón visible. Los alevines muestran el patrón desde las 3-4 semanas de vida.',
        careTip: 'Igual de resistente que el Platy estándar. La única diferencia es estética: para apreciar el patrón Mickey Mouse, usa un fondo de acuario claro o blanco que permita ver la silueta en la cola. Iluminación lateral resalta el contraste.',
        habitatDetail: 'Comparte el hábitat del Platy silvestre mexicano: arroyos claros con vegetación, pH 7.0-8.0, agua dura. Es una variedad de cría que se adapta fácilmente a la mayoría de aguas del grifo en Latinoamérica sin necesidad de ajustes.'
    },
    'platy-sunset': {
        hook: 'El Platy Sunset recibe su nombre por su gradiente de color que replica un atardecer tropical: rojo intenso en la cola que se funde en naranja y luego amarillo dorado hacia la cabeza. Es considerado una de las variedades de Platy más elegantes y fue desarrollado en granjas de cría asiáticas.',
        curiosities: [
            'El gradiente de color del Sunset se logra mediante la interacción de dos pigmentos: eritroforinos (rojos) concentrados en la parte posterior y xantoforinos (amarillos) en la anterior. La distribución precisa es genéticamente compleja.',
            'Los Sunset de mejor calidad tienen una transición suave y graduada. Si la transición es abrupta (mitad roja, mitad amarilla), se considera un ejemplar de menor calidad en competiciones.',
            'Bajo luz LED con componente azul, los colores del Sunset parecen "encenderse" con fluorescencia natural – no es GloFish ni modificación genética, sino los pigmentos naturales respondiendo al espectro de luz.'
        ],
        reproductionTip: 'Para mantener el gradiente Sunset en las crías, ambos padres deben tener un gradiente bien definido. Las crías jóvenes son transparentes al nacer y desarrollan el color gradualmente durante 6-8 semanas. El color final se estabiliza a los 3-4 meses.',
        careTip: 'Los colores del Sunset se intensifican con una dieta rica en carotenoides. Alimentos con astaxantina (presentes en artemia y algunos pellets premium) realzan el rojo. Sin buena alimentación, el gradiente se desvanece a naranja pálido.',
        habitatDetail: 'Aunque es una variedad ornamental, requiere las condiciones del Platy silvestre: agua dura y alcalina (pH 7.0-8.0), temperatura de 22-26°C. Un sustrato oscuro con plantas verdes crea un contraste espectacular con sus colores cálidos.'
    },
    'swordtail': {
        hook: 'El Swordtail (Pez Espada) es el único vivíparo donde los machos desarrollan una extensión de la cola en forma de espada. Investigadores descubrieron que las hembras prefieren machos con espadas más largas, forzando una "carrera armamentística" evolutiva que ha producido espadas de hasta 1/3 del largo total del cuerpo.',
        curiosities: [
            'Las hembras de Swordtail pueden cambiar de sexo. Se han documentado hembras adultas que, tras meses sin machos, desarrollan gonopodio y espada caudal, volviéndose funcionalmente macho. Es uno de los pocos vertebrados con esta capacidad.',
            'El Swordtail es genéticamente tan cercano al Platy que los híbridos son fértiles. En la naturaleza se hibridan en zonas donde sus rangos se superponen, creando poblaciones con características intermedias.',
            'La "espada" no es una aleta separada sino una extensión de los radios inferiores de la cola. A diferencia de lo que muchos creen, la espada no se usa para pelear sino exclusivamente para atraer hembras.'
        ],
        reproductionTip: 'Los Swordtails producen 30-80 alevines cada 28-30 días. Las crías son más grandes que las de Guppys y tienen mayor tasa de supervivencia. Los machos jóvenes pueden tardar 4-6 meses en desarrollar la espada completamente.',
        careTip: 'Los Swordtails son saltadores natos – una tapa ajustada es obligatoria. Los machos pueden ser territoriales entre sí; mantén 1 macho por cada 3+ hembras. Necesitan más espacio que otros vivíparos: mínimo 80L por su mayor tamaño y actividad.',
        habitatDetail: 'Originario de México y Guatemala, habita en arroyos de montaña con corriente moderada, agua clara y fondos rocosos con vegetación. pH 7.0-8.0, GH 12-20, temperatura 22-28°C. A diferencia de otros vivíparos, aprecia algo de corriente en el acuario.'
    },
    'espada-kohaku': {
        hook: 'El Espada Kohaku combina la forma elegante del Swordtail con el patrón de color del koi Kohaku japonés: cuerpo blanco con manchas rojas. Cada ejemplar tiene un patrón de manchas único, similar a las huellas dactilares humanas.',
        curiosities: [
            'El nombre "Kohaku" viene directamente de la cría de koi japonés, donde el patrón blanco-rojo (kohaku) es el más prestigioso y antiguo. Los criadores de Swordtails adoptaron el término al lograr replicar este patrón en peces tropicales.',
            'El patrón Kohaku se hereda de forma impredecible. Dos padres con patrones idénticos pueden producir crías con distribuciones de manchas completamente diferentes.',
            'Los mejores Kohakus de exhibición tienen manchas rojas simétricas sobre blanco puro, sin amarillos ni naranjas. Lograr esta pureza de color requiere alimentación controlada y selección genética estricta.'
        ],
        reproductionTip: 'Producir Kohakus de calidad es desafiante porque el patrón es altamente variable. De una camada de 50 crías, quizás solo 5-10 tendrán un patrón Kohaku atractivo. Los demás serán mayormente rojos o blancos sólidos.',
        careTip: 'Como todos los Swordtails, necesita acuario amplio (80L+) con tapa. El blanco puro del Kohaku se mantiene solo con agua prístina – cualquier contaminación o estrés hace que el blanco se opaque a grisáceo.',
        habitatDetail: 'Requiere las mismas condiciones que el Swordtail silvestre: agua dura, alcalina, temperatura 22-28°C con algo de corriente. Un fondo oscuro (arena negra) hace que el patrón blanco-rojo resalte dramáticamente.'
    },
    'escalar': {
        hook: 'El Pez Ángel (Pterophyllum scalare) es el cíclido más popular del mundo. Su forma de disco vertical con aletas elongadas es una adaptación para maniobrar entre raíces y vegetación densa en los ríos amazónicos. En la naturaleza, sus rayas verticales los camuflan entre las sombras de las raíces.',
        curiosities: [
            'Los Escalares forman parejas monógamas que pueden durar toda su vida (10+ años). Ambos padres cuidan los huevos y alevines agresivamente – incluso atacarán tu mano si te acercas durante la cría.',
            'Las rayas verticales del Escalar salvaje funcionan como camuflaje "disruptivo": rompen la silueta del pez haciéndolo invisible entre las raíces y tallos verticales de su hábitat. Las variedades de color sólido (como el Escalar Azul) han perdido esta protección.',
            'Los Escalares pueden reconocer individualmente a cada pez de su grupo. Estudios muestran que recuerdan jerarquías sociales y pueden mantener "rencores" contra individuos específicos durante semanas.'
        ],
        reproductionTip: 'Los Escalares depositan filas de huevos sobre superficies verticales lisas (hojas anchas, vidrio, conos de cría). Una pareja bien establecida puede producir 200-400 huevos cada 2 semanas. Los padres abanican los huevos constantemente; retirar los huevos para criar artificialmente aumenta la supervivencia.',
        careTip: 'Los Escalares necesitan acuarios ALTOS (mínimo 50cm de altura) por su forma vertical. Un 200L es el mínimo para un grupo de 5-6. Son depredadores de peces pequeños – evita Neones o Guppys como compañeros, eventualmente serán comidos.',
        habitatDetail: 'Habita en ríos lentos y llanuras inundadas del Amazonas, entre raíces de árboles sumergidos y vegetación densa. Agua blanda (GH 1-5), ácida (pH 6.0-7.0), temperatura 26-30°C. En el acuario, madera con raíces verticales y plantas altas como Vallisneria replican su biotopo.'
    },
    'escalar-azul': {
        hook: 'El Escalar Azul (Blue Angelfish) no es realmente azul sino que tiene una capa de guanina iridiscente sobre pigmento oscuro que refleja luz azulada. A esta variedad se la conoce también como "Pinoy" porque fue desarrollada originalmente por criadores filipinos en los años 1990.',
        curiosities: [
            'El "azul" del Escalar Azul es un ejemplo de color estructural, no pigmentario. Es el mismo principio por el que el cielo se ve azul: las microestructuras en las escamas dispersan la luz para reflejar longitudes de onda azules.',
            'La variedad "Pinoy Paraíba" combina el gen azul con el gen de rayas oscuras "Pinoy", creando un Escalar con un brillo azul eléctrico intenso que es una de las variedades más caras del mercado.',
            'Los Escalares Azules tienden a intensificar su color con la edad. Un juvenil puede parecer grisáceo y desarrollar el brillo azul completo recién a los 8-12 meses de vida.'
        ],
        reproductionTip: 'Al cruzar dos Escalares Azules, las crías muestran una variación significativa de intensidad. Solo el 30-40% alcanzará la intensidad azul de los padres. La selección durante múltiples generaciones es necesaria para fijar el color.',
        careTip: 'La iluminación es crucial para esta variedad: luz LED con predominancia azul (10000K+) resalta dramáticamente el brillo azul iridiscente. Bajo luz cálida amarillenta, el azul se pierde casi completamente. Fondo oscuro obligatorio.',
        habitatDetail: 'Como todos los Escalares, necesita acuario alto (50cm+), agua blanda y ácida (pH 6.0-7.0), y temperatura cálida (26-30°C). En el acuario, rocas oscuras y madera oscura crean un contraste espectacular con su brillo azul.'
    },
    'escalar-marmol': {
        hook: 'El Escalar Mármol fue una de las primeras mutaciones de color del Angelfish, descubierta en la década de 1960. Su patrón de manchas negras irregulares sobre blanco es controlado por un gen semi-dominante llamado "Marble" que produce un efecto impredecible – ningún Mármol es idéntico a otro.',
        curiosities: [
            'El gen Marble es "inestable": las manchas oscuras del Escalar Mármol pueden expandirse o reducirse a lo largo de su vida. Un exemplar que era mayormente blanco de joven puede volverse mayormente negro con la edad.',
            'Los Mármol son la base genética de la variedad "Koi Angelfish", que combina el gen Marble con pigmentos naranjas y dorados, creando un patrón que imita a los koi japoneses.',
            'Esta variedad es la más resistente genéticamente entre los Escalares ornamentales. Su heterocigosidad (mezcla genética) les da lo que criadores llaman "vigor híbrido".'
        ],
        reproductionTip: 'El cruce de dos Mármol produce una camada con gran variación: desde ejemplares casi completamente negros hasta casi completamente blancos, con todo el espectro intermedio. Esto hace que cada camada sea una "lotería genética" emocionante.',
        careTip: 'Al ser genéticamente más robusto, el Mármol es el Escalar ideal para principiantes en cíclidos. Tolera un rango de pH más amplio (6.0-7.5) y es menos propenso a enfermedades que las variedades de color sólido.',
        habitatDetail: 'Comparte los requisitos del Escalar salvaje: acuario alto, agua blanda, temperatura cálida. Sin embargo, su mayor resistencia le permite adaptarse a agua del grifo moderadamente dura sin problemas severos.'
    },
    'disco': {
        hook: 'El Disco (Symphysodon) es considerado el "Rey del Acuario" y es el pez de agua dulce más caro y exigente del hobby. En la naturaleza, los padres producen una mucosidad nutritiva en su piel de la que se alimentan los alevines durante las primeras semanas – un comportamiento comparable a la lactancia en mamíferos.',
        curiosities: [
            'La "lactancia" del Disco es única en el mundo de los peces. Ambos padres producen una secreción cutánea rica en proteínas y anticuerpos. Los alevines se alimentan pegándose a los costados de los padres, alternando entre padre y madre.',
            'Los Discos cambian de color según su estado emocional. Oscurecen cuando están estresados, palidecen con miedo, e intensifican colores durante el cortejo. Un Disco que muestra "barras oscuras" está comunicando sumisión o estrés.',
            'Un Disco de exhibición de alta calidad puede valer más de $500 USD. Las variedades más exclusivas como el "Checkerboard Pigeon" o el "Blue Diamond" son criadas por maestros en Malasia y Japón.'
        ],
        reproductionTip: 'La reproducción del Disco es el mayor desafío del hobby. Necesitas una pareja establecida (pueden tardar meses en formarse), agua extremadamente blanda (GH 0-3), pH bajo (5.5-6.5) y temperatura alta (30-31°C). La cría artificial (retirar huevos) es posible pero los alevines crecen mejor con sus padres por la mucosidad nutritiva.',
        careTip: 'Los Discos necesitan cambios de agua del 50% diarios cuando jóvenes (acelera el crecimiento) y del 30% cada dos días cuando adultos. El agua debe estar impecable: amoniaco y nitritos en 0, nitratos bajo 10ppm. Son extremadamente sensibles a medicamentos – nunca mediques sin diagnóstico confirmado.',
        habitatDetail: 'Habita en aguas negras del Amazonas central, especialmente en ríos tributarios con corriente muy lenta y agua extremadamente blanda (GH 0-1) y ácida (pH 4.5-6.5). Temperatura 28-31°C. La filtración con turba y hojas de Catappa replica las condiciones de "aguas negras" esenciales.'
    },
    'disco-pigeon-blood': {
        hook: 'El Disco Pigeon Blood fue desarrollado en Malasia en los años 1990 mediante cruces selectivos que crearon un patrón rojo-naranja brillante con "peppering" (puntitos negros). Su nombre viene del rojo intenso del rubí "sangre de paloma", la gema más valiosa del mundo.',
        curiosities: [
            'El "peppering" (puntos negros dispersos) es un rasgo genético específico del Pigeon Blood. No es una enfermedad – es parte de su genética. Sin embargo, el estrés intensifica estos puntos, haciéndolos más oscuros y numerosos.',
            'Los Pigeon Blood son los Discos más "fáciles" para principiantes en la especie, ya que toleran un rango de pH ligeramente más amplio (5.5-7.0) que los Discos salvajes.',
            'Un Pigeon Blood premium sin peppering visible ("clean") puede costar 3-5 veces más que uno con peppering normal. Los criadores asiáticos han trabajado décadas para minimizar este rasgo.'
        ],
        reproductionTip: 'Al cruzar dos Pigeon Blood, todas las crías serán Pigeon Blood (gen homocigótico). Las crías nacen transparentes y desarrollan el color rojo gradualmente durante 3-4 meses. El peppering aparece después, generalmente entre los 6-12 meses de edad.',
        careTip: 'Para minimizar el peppering, mantén el estrés al mínimo absoluto: agua impecable, compañeros pacíficos, cambios de agua graduales (no abruptos), y evita mover o redecorar el acuario frecuentemente. Alimentación variada con artemia y granulado premium.',
        habitatDetail: 'Aunque es una variedad de cría, requiere las condiciones del Disco: agua muy blanda (GH 1-4), ácida (pH 5.5-6.8), y caliente (28-31°C). Un acuario dedicado de 250L+ con filtración biológica masiva y cambios de agua frecuentes.'
    },
    'disco-turquesa': {
        hook: 'El Disco Turquesa fue la primera variedad "de diseñador" del Disco, creada por el legendario criador Jack Wattley en Estados Unidos durante los años 1960-70. Su azul turquesa brillante con rayas cobrizas revolucionó el hobby y estableció al Disco como el "Rey del Acuario".',
        curiosities: [
            'Jack Wattley, el creador del Turquesa, dedicó más de 20 años de cría selectiva para fijar el color azul intenso. Su legado vive en las "líneas Wattley" que aún circulan entre criadores premium.',
            'El azul turquesa es parcialmente estructural (cristales de guanina) y parcialmente pigmentario (cianóforos). Bajo iluminación azul, el efecto se intensifica hasta parecer fluorescente.',
            'Los Discos Turquesa son los más demandados en competiciones internacionales. Un campeón del "Aquarama" de Singapur puede superar los $1,000 USD por ejemplar.'
        ],
        reproductionTip: 'Mantener la intensidad turquesa en las crías requiere selección estricta. Solo el 20-30% de una camada alcanzará la calidad del color de los padres. Los criadores descartan ejemplares con tonos verdosos o grisáceos.',
        careTip: 'El Turquesa necesita iluminación LED de espectro completo con componente azul para resaltar su color. Evita luz amarilla cálida que apaga el turquesa. El sustrato ideal es arena blanca que refleja la luz y resalta el color del pez.',
        habitatDetail: 'Requiere condiciones premium del Disco: agua ultrablanda (GH 0-3), pH ácido (5.0-6.5), temperatura alta y estable (29-31°C). Sin corriente perceptible, con madera oscura y pocas plantas (las raíces son preferibles).'
    },
    'ramirezi': {
        hook: 'El Ramirezi (Mikrogeophagus ramirezi) es llamado el "cíclido joya" por sus colores iridiscentes que cambian según la luz. Descubierto en 1948 en Venezuela, fue nombrado en honor a Manuel Ramirez, un coleccionista de peces que lo encontró en los Llanos venezolanos.',
        curiosities: [
            'El Ramirezi es uno de los cíclidos más pequeños del mundo (5-7cm) pero posee el mismo nivel de inteligencia y comportamiento parental complejo que cíclidos de 30cm. Pueden reconocer a su pareja y construir relaciones monógamas.',
            'En la naturaleza, el Ramirezi habita en los Llanos de Venezuela y Colombia, una sabana tropical que se inunda estacionalmente. Durante la temporada seca, sobreviven en charcos con temperaturas de hasta 34°C.',
            'El color del Ramirezi incluye más de 5 colores distintos en un solo pez: azul iridiscente, amarillo dorado, rojo/naranja, negro y puntos azul eléctrico. Ningún otro pez de su tamaño tiene tanta complejidad cromática.'
        ],
        reproductionTip: 'Los Ramirezi depositan 100-200 huevos sobre superficies planas (piedras lisas, hojas anchas). Ambos padres cuidan los huevos y alevines. A 28°C, la eclosión ocurre en 60 horas. Los padres primerizos suelen comerse los huevos – dale 3-4 intentos antes de rendirte.',
        careTip: 'El Ramirezi es MUY sensible a los nitratos. Necesita nitratos por debajo de 20ppm y agua cristalina. Temperatura ideal 27-30°C (son de agua cálida). Son tímidos al principio – necesitan escondites y plantas densas para sentirse seguros antes de mostrar su comportamiento natural.',
        habitatDetail: 'Habita en arroyos y lagunas poco profundas de los Llanos venezolanos con sustrato arenoso y hojas en descomposición. Agua blanda (GH 1-5), ácida (pH 5.0-6.5) y muy cálida (27-30°C). Un sustrato de arena fina con hojas de Catappa y Anubias replica su biotopo.'
    },
    'ramirezi-balon': {
        hook: 'El Ramirezi Balón tiene un cuerpo redondeado como una pelota, resultado de una mutación de columna vertebral acortada seleccionada por criadores asiáticos. Es controversial en el hobby: los amantes lo adoran por su aspecto "adorable" y los puristas lo rechazan por considerar la deformación antinatura.',
        curiosities: [
            'La forma "balón" se logra seleccionando ejemplares con menos vértebras que el normal. Esto comprime los órganos internos, lo que puede causar problemas de vejiga natatoria – un defecto que los criadores intentan minimizar.',
            'A pesar de la controversia, el Ramirezi Balón es uno de los cíclidos enanos más vendidos en Asia, superando en ventas al Ramirezi estándar en mercados como Japón y Tailandia.',
            'Los Ramirezi Balón nadan de forma diferente al estándar: con un "bamboleo" característico que algunos acuaristas encuentran encantador y otros preocupante. Peces sanos nadan activamente a pesar del bamboleo.'
        ],
        reproductionTip: 'La reproducción del Balón es más difícil que la del estándar porque su forma corporal dificulta el abrazo reproductivo. Las camadas suelen ser más pequeñas (50-100 huevos) y la fertilización puede ser inconsistente. Paciencia es clave.',
        careTip: 'Por su vejiga natatoria comprometida, evita corrientes fuertes que lo fuercen a luchar contra el flujo. Alimentación en la columna de agua (no solo en la superficie) y porciones pequeñas frecuentes son esenciales para evitar problemas digestivos.',
        habitatDetail: 'Requiere las mismas condiciones del Ramirezi estándar: agua blanda, ácida, temperatura alta (27-30°C). Sin embargo, por su natación limitada, necesita un acuario con corriente mínima o nula y zonas de descanso con plantas bajas.'
    },
    'ramirezi-electric-blue': {
        hook: 'El Ramirezi Electric Blue es una de las creaciones más impresionantes de la acuariofilia moderna. Su cuerpo completamente azul eléctrico metalizado fue desarrollado por criadores alemanes y singapurenses, eliminando todos los pigmentos excepto la capa de iridiscencia azul.',
        curiosities: [
            'El azul del Electric Blue no es un pigmento sino un efecto óptico llamado "interferencia de capa fina", similar al de las burbujas de jabón o las alas de mariposas morpho. Las escamas contienen nanocristales que reflejan solo la luz azul.',
            'El Electric Blue es genéticamente más frágil que el Ramirezi silvestre. Su sistema inmune es más débil debido a la endogamia necesaria para fijar el color, haciéndolo más susceptible a infecciones.',
            'Bajo luz solar directa, el Electric Blue puede mostrar destellos violetas y turquesas que no son visibles bajo luz artificial estándar. Es un efecto espectacular que fotógrafos de acuarios buscan capturar.'
        ],
        reproductionTip: 'El cruce de dos Electric Blue produce 100% crías azules, pero con alta mortalidad infantil (hasta 40%) debido a la debilidad genética. Algunos criadores cruzan con Ramirezi estándar cada 3-4 generaciones para refrescar la genética, sacrificando intensidad de color por salud.',
        careTip: 'El Electric Blue es el Ramirezi más delicado. Necesita agua impecable (nitratos bajo 10ppm), temperatura estable (28-30°C) y alimentación premium con artemia y dafnia viva o congelada. No tolera medicamentos agresivos – usa tratamientos suaves.',
        habitatDetail: 'Necesita condiciones premium: agua ultrablanda (GH 0-3), pH bajo (5.5-6.5), temperatura alta (28-30°C). Un nano acuario dedicado de 60L+ con sustrato oscuro resalta su azul eléctrico de forma espectacular.'
    },
    'ramirezi-golden': {
        hook: 'El Ramirezi Golden es una variante xántica (dorada) donde los pigmentos oscuros están suprimidos, dejando solo los tonos amarillos y dorados con destellos azules iridiscentes. Fue desarrollado en Alemania y es considerado más resistente que el Electric Blue por tener menor grado de endogamia.',
        curiosities: [
            'El xantismo (exceso de pigmento amarillo) del Golden es genéticamente opuesto al melanismo. El gen suprime los melanóforos (células de pigmento oscuro) dejando solo los xantóforos (amarillo) y la iridiscencia residual.',
            'El Golden mantiene los ojos rojos característicos del Ramirezi, creando un contraste llamativo entre el rojo rubí de los ojos y el dorado del cuerpo que es una de sus señas de identidad.',
            'Los Ramirezi Golden son los preferidos para acuarios plantados tipo "Nature Aquarium" porque su color dorado complementa perfectamente el verde de las plantas, creando armonía visual.'
        ],
        reproductionTip: 'Al cruzar un Golden con un Ramirezi estándar, la primera generación será de color estándar (el gen golden es recesivo). Solo al cruzar F1 x F1 obtendrás 25% Golden en la segunda generación.',
        careTip: 'Más resistente que el Electric Blue pero igualmente sensible a nitratos. El color dorado se intensifica con alimentos ricos en carotenoides (artemia, pellets con astaxantina). Sin buena alimentación, el dorado se desvanece a amarillo pálido.',
        habitatDetail: 'Comparte los requisitos del Ramirezi estándar: agua blanda y ácida, temperatura 27-30°C. Un acuario plantado con sustrato marrón (arena de río) y madera clara complementa perfectamente su coloración dorada.'
    },
    'ramirezi-black': {
        hook: 'El Ramirezi Negro (Dark Knight) es la variedad más reciente y una de las más espectaculares: su cuerpo es negro oscuro con destellos azul eléctrico que brillan como estrellas en la noche. Fue desarrollado en Singapur y su rareza lo hace uno de los cíclidos enanos más cotizados.',
        curiosities: [
            'El "negro" del Dark Knight no es uniforme sino que varía según el ángulo de la luz, revelando tonos azul profundo, violeta y hasta verde esmeralda. Es uno de los peces más fotogénicos del hobby.',
            'A diferencia del melanismo natural, el negro del Dark Knight fue logrado mediante selección de la capa de iridiscencia sobre melanóforos expandidos. El resultado es un negro con "brillo metálico" imposible en la naturaleza.',
            'Los Dark Knight son los Ramirezi más tímidos. Necesitan más escondites y tiempo de aclimatación que otras variedades para mostrar su coloración completa y comportamiento natural.'
        ],
        reproductionTip: 'La reproducción del Dark Knight es viable pero las camadas son generalmente más pequeñas (60-120 huevos). La intensidad del negro en las crías varía enormemente y solo se estabiliza a los 4-6 meses de edad.',
        careTip: 'Para que el negro brille en todo su esplendor, usa iluminación LED con modo "moonlight" (luna) azul. Bajo esta luz, los destellos iridiscentes del Dark Knight son absolutamente hipnóticos. Sustrato claro (arena blanca) crea el máximo contraste.',
        habitatDetail: 'Requiere las condiciones premium del Ramirezi: agua blanda (GH 1-4), ácida (pH 5.5-6.5), temperatura alta (28-30°C). Un acuario con sustrato claro, madera oscura y plantas verdes crea un escenario espectacular para apreciar su coloración.'
    },
    'oscar': {
        hook: 'El Oscar (Astronotus ocellatus) es el "perro" del mundo de los peces – reconoce a su dueño, pide comida sacudiendo la cola, y puede ser entrenado para comer de la mano. Con un cerebro proporcionalmente grande para su tamaño, es considerado uno de los peces de agua dulce más inteligentes.',
        curiosities: [
            'Los Oscars pueden aprender trucos simples como nadar a través de aros o empujar una pelota sumergida. Investigadores los han usado en estudios de cognición animal comparando su inteligencia con la de ratas.',
            'El "ocelo" (mancha circular en la base de la cola) funciona como un "ojo falso" para confundir a depredadores. Atacantes como pirañas muerden la cola en vez de la cabeza, permitiendo al Oscar escapar.',
            'Un Oscar adulto puede alcanzar 35cm y vivir 15-20 años. Es un compromiso comparable a tener un perro – necesita un acuario de 400L+ y genera una cantidad significativa de desechos.'
        ],
        reproductionTip: 'Los Oscars forman parejas monógamas extremadamente selectivas. Dos Oscars que no "se gustan" pueden pelear hasta la muerte. La mejor estrategia es criar un grupo de 6 juveniles y dejar que se emparejen naturalmente. Una pareja establecida puede producir hasta 3,000 huevos por puesta.',
        careTip: 'Los Oscars son "destructores de acuarios" – redecoran moviendo grava, desarraigando plantas y empujando decoraciones. Usa solo plantas flotantes, decoración pesada (rocas grandes) y un filtro sobredimensionado (2-3x el volumen del acuario por hora).',
        habitatDetail: 'Habita en ríos lentos y lagunas del Amazonas, Orinoco y ríos de las Guayanas. Agua moderadamente blanda (GH 5-15), pH 6.0-7.5, temperatura 23-28°C. En la naturaleza vive entre raíces sumergidas y fondos fangosos – en el acuario, necesita espacio abierto para nadar.'
    },
    'oscar-albino': {
        hook: 'El Oscar Albino es la variante sin melanina del Oscar, con cuerpo blanco-crema y ojos rojos. Fue una de las primeras mutaciones fijadas en Oscars durante los años 1960. A pesar de su apariencia delicada, mantiene toda la inteligencia y personalidad del Oscar salvaje.',
        curiosities: [
            'Los Oscars Albinos tienen mayor dificultad para camuflarse tanto en la naturaleza como en el acuario. Esto los hace más dependientes de escondites seguros, especialmente durante la aclimatación.',
            'Sus ojos rojos son más sensibles a la luz intensa que los del Oscar estándar. Un acuario con iluminación moderada o plantas flotantes que filtren la luz directa mejora su bienestar.',
            'A pesar del albinismo, el Oscar Albino puede mostrar patrones sutiles de naranja y crema bajo iluminación adecuada. Con la edad, estos patrones se intensifican ligeramente.'
        ],
        reproductionTip: 'Al cruzar Albino x Albino, toda la camada será albina. Al cruzar Albino x Estándar, todas las crías parecerán estándar pero serán portadoras del gen albino. El 25% de la siguiente generación F2 será albino.',
        careTip: 'Idéntico al Oscar estándar en necesidades pero con sensibilidad extra a la luz. Un dimmer para las luces LED es altamente recomendable. Los Albinos pueden ser más tímidos inicialmente pero con el tiempo desarrollan la misma "personalidad de perro" del Oscar normal.',
        habitatDetail: 'Necesita el mismo setup que el Oscar estándar: acuario masivo (400L+), filtración potente, decoración pesada. La diferencia es que un fondo oscuro (negro o azul) hace que su cuerpo blanco-crema resalte espectacularmente.'
    },
    'oscar-tigre': {
        hook: 'El Oscar Tigre es la variedad más popular del Oscar, con un patrón de manchas naranjas y rojas sobre fondo negro que recuerda la piel de un tigre. Cada ejemplar tiene un patrón único y los colores se intensifican con la edad, alcanzando su pico de coloración a los 2-3 años.',
        curiosities: [
            'El patrón "tigre" del Oscar cambia dinámicamente según su humor. Un Oscar excitado (durante la alimentación) muestra colores mucho más brillantes que uno en reposo. Es como un "indicador de ánimo" visual.',
            'Los Oscars Tigre de líneas selectas pueden tener hasta un 60% de cobertura naranja/roja, mientras que los de tienda suelen tener solo 20-30%. La calidad del patrón depende enormemente del criador.',
            'En competiciones de Oscars, el Tigre compite en una categoría aparte del Albino y el Red. Los jueces evalúan la intensidad del contraste negro-rojo, la simetría del patrón y el tamaño del pez.'
        ],
        reproductionTip: 'El cruce de dos Tigres con buen patrón no garantiza crías igualmente coloridas. La genética del patrón Tigre es poligénica y altamente variable. De una camada de 2,000+, quizás solo el 5-10% tendrán calidad de exhibición.',
        careTip: 'Para maximizar la coloración roja del Tigre, alimenta con pellets premium con astaxantina y carotenoides. Una dieta basada solo en pellets básicos producirá un Oscar con colores apagados. Suplementa con camarones frescos que aportan pigmentos naturales.',
        habitatDetail: 'Comparte el hábitat del Oscar salvaje amazónico. En el acuario necesita mínimo 400L, filtración masiva y decoración resistente (madera pesada, rocas grandes). Un fondo azul oscuro resalta dramáticamente el contraste tigre naranja-negro.'
    },
    'neon-tetra': {
        hook: 'El Tetra Neón (Paracheirodon innesi) es el pez tropical más vendido de la historia con más de 2 millones de ejemplares exportados mensualmente solo desde Colombia. Su franja azul iridiscente es tan brillante que fue descubierto en 1934 cuando exploradores notaron "destellos azules" en un arroyo amazónico oscuro.',
        curiosities: [
            'La franja azul del Neón no es un pigmento sino cristales microscópicos de guanina aplanados en las células especializadas llamadas "iridóforos". Pueden cambiar la intensidad de su brillo relajando o contrayendo estas células.',
            'Los Neones apagan sus colores para dormir. De noche, la franja azul casi desaparece y el rojo se atenúa. Si enciendes la luz del acuario de golpe por la noche, los verás casi transparentes antes de "encender" sus colores.',
            'En la naturaleza, un cardumen de Neones puede contener miles de individuos. En acuarios, un grupo de al menos 10 es necesario para que muestren comportamiento natural de cardumen. Con menos de 6, permanecen estresados y escondidos.'
        ],
        reproductionTip: 'La reproducción del Neón es notoriamente difícil en cautividad. Los huevos necesitan oscuridad total y agua extremadamente blanda (GH 0-2, pH 5.0-6.0). Los alevines son microscópicos al nacer y necesitan infusorios como primer alimento. Solo criadores experimentados lo logran consistentemente.',
        careTip: 'Los Neones de tienda suelen venir de granjas asiáticas con sistema inmune debilitado. Haz cuarentena de 2 semanas antes de añadirlos al tanque principal. Son muy susceptibles a la "enfermedad del Neón" (Pleistophora), una infección fúngica incurable que causa pérdida de color.',
        habitatDetail: 'Habita en arroyos forestales de aguas negras en Perú y Colombia, bajo dosel denso que crea penumbra. Agua extremadamente blanda (GH 0-4), ácida (pH 4.0-6.5) con taninos de hojas. En el acuario: luz tenue, hojas de Catappa, madera, y temperatura 22-26°C.'
    },
    'neon-verde': {
        hook: 'El Tetra Neón Verde (Paracheirodon simulans) es la especie más rara del trío de "Neones" y la más pequeña (2-2.5cm). A diferencia del Neón clásico, su franja azul-verde recorre TODO el cuerpo, creando un efecto de "rayo láser verde" en el acuario. Es menos común en tiendas por su fragilidad durante el transporte.',
        curiosities: [
            'El Neón Verde es el Paracheirodon más recientemente descrito (1963, por Géry). A diferencia del Neón y el Cardenal, su franja iridiscente tiene un tono verdoso que lo hace referirse como "Green Neon" en inglés.',
            'En la naturaleza, los tres "Neones" raramente coexisten, habitando diferentes microhábitats del mismo río. El Verde prefiere las aguas más ácidas y oscuras de todas (pH hasta 3.5).',
            'El Neón Verde es el más longevo de los tres Paracheirodon, pudiendo vivir hasta 8-10 años en cautividad. Su tamaño diminuto lo hace ideal para nano-acuarios biotopo de aguas negras.'
        ],
        reproductionTip: 'La reproducción en cautividad es extremadamente rara y solo se logra en agua ultrablanda (conductividad menor a 20 microsiemens), pH 4.5-5.5 y oscuridad total. Las puestas son más pequeñas que las del Neón (30-60 huevos) y los alevines aún más diminutos.',
        careTip: 'El Neón Verde es el más delicado de los tres. Necesita agua blandísima y ácida, y no tolera bien agua dura del grifo. Un sistema de ósmosis inversa es casi obligatorio para mantenerlos a largo plazo. Grupo mínimo de 12 ejemplares.',
        habitatDetail: 'Exclusivo de las aguas negras del río Negro en Brasil. Vive en aguas extremadamente ácidas (pH 3.5-5.5), casi sin minerales (GH 0-1), teñidas como té fuerte por taninos. Temperatura 24-28°C. Un biotopo de aguas negras con turba y hojas es esencial.'
    },
    'tetra-neon-diamante': {
        hook: 'El Tetra Neón Diamante (Paracheirodon innesi var. Diamond) es una variedad ornamental de selección del clásico Tetra Neón, caracterizada por un intenso reflejo metálico azulado en la región dorsal y cefálica. No debe confundirse con el Tetra Diamante venezolano (Moenkhausia pittieri), que pertenece a otro género.',
        curiosities: [
            'El brillo metálico de la cabeza y el dorso se debe a una mayor concentración de iridóforos seleccionada en criaderos sobre la línea base de Paracheirodon innesi.',
            'En el comercio acuarístico es frecuente la confusión nominal entre esta variedad de Neón (Paracheirodon innesi var. Diamond) y Moenkhausia pittieri; verificar el nombre científico evita errores de compatibilidad térmica y química.',
            'Como variedad doméstica de Paracheirodon innesi, conserva el temperamento pacífico y gregario de la especie original, mostrando mayor seguridad y coloración en cardúmenes de al menos 8 a 10 ejemplares.'
        ],
        reproductionTip: 'Presenta las mismas exigencias reproductivas que Paracheirodon innesi: requiere agua muy blanda, ácida y oscuridad para proteger los huevos fotosensibles. Su reproducción doméstica es compleja y requiere separar a los reproductores tras la puesta.',
        careTip: 'Mantenlo en cardumen dentro de un acuario plantado con iluminación tamizada y sustrato oscuro para resaltar su reflejo dorsal. Respeta el rango térmico templado-cálido de la ficha (20-25°C) y evita aguas alcalinas.',
        habitatDetail: 'Variedad desarrollada mediante cría selectiva a partir de Paracheirodon innesi. Requiere condiciones equivalentes a las aguas blandas y ácidas amazónicas (temperatura 20-25°C, pH 5.0-7.0, GH 1-10 dGH), con vegetación natural y corriente suave.'
    },
    'borrachito': {
        hook: 'El Tetra Borrachito (Petitella rhodostoma, conocido tradicionalmente en acuariofilia por su sinónimo Hemigrammus rhodostomus) recibe su nombre por su "nariz roja" intensa. Esta coloración cefálica actúa como indicador visual de bienestar: cuando los parámetros son estables, el rojo se mantiene vivo y definido.',
        curiosities: [
            'El Borrachito es el tetra más utilizado como "indicador de calidad del agua". Cuando el agua se deteriora, su nariz pierde el rojo intenso y se vuelve rosada o blanca. Es un sensor biológico vivo.',
            'En cardumen, los Borrachitos crean formaciones geométricas impresionantes. Son uno de los tetras con mejor comportamiento de cardumen, moviéndose en sincronía perfecta como un ballet acuático.',
            'Las rayas blancas y negras de su cola crean un efecto óptico de "parpadeo" cuando nadan rápido, confundiendo a depredadores sobre la dirección real del movimiento del cardumen.'
        ],
        reproductionTip: 'La cría del Borrachito es desafiante y requiere agua muy blanda (GH 0-4) y ácida (pH 5.5-6.5). Los huevos son fotosensibles – se necesita oscuridad casi total. Los alevines son diminutos y necesitan paramecio o infusorios como primer alimento.',
        careTip: 'Un grupo de 10+ Borrachitos en un acuario largo (80cm+) es espectacular. La nariz roja se intensifica con excelente calidad del agua y dieta variada. Si la nariz palidece, revisa inmediatamente los parámetros – es la primera señal de problemas.',
        habitatDetail: 'Habita en ríos de aguas negras y claras del Amazonas brasileño y del río Orinoco. Agua blanda (GH 2-8), ácida (pH 5.5-7.0), temperatura 24-28°C. Un acuario largo con corriente suave, sustrato oscuro y plantas laterales es el setup ideal.'
    },
    'borrachito-verdadero': {
        hook: 'Bajo el nombre comercial de "Borrachito" o "Nariz Roja" se agrupan tres especies amazónicas muy similares: Petitella bleheri (registrada en esta ficha por su sinónimo tradicional Hemigrammus bleheri, donde el rojo supera el opérculo branquial), Petitella rhodostoma (antes Hemigrammus rhodostomus) y Petitella georgiae. Se distinguen por la extensión de la máscara roja y el patrón de bandas en el pedúnculo caudal.',
        curiosities: [
            'En Petitella bleheri (sin. Hemigrammus bleheri) la coloración roja de la cabeza es especialmente intensa y se extiende más allá de las branquias, rasgo que ayuda a diferenciarlo visualmente de Petitella rhodostoma y Petitella georgiae.',
            'Revisión taxonómica: Hemigrammus bleheri y Hemigrammus rhodostomus se consideran sinónimos de Petitella bleheri y Petitella rhodostoma respectivamente, según la revisión filogenética de Bittencourt et al. (2020) y el Eschmeyer\'s Catalog of Fishes, que agrupa a las tres especies de "nariz roja" (P. bleheri, P. rhodostoma y P. georgiae) en el género Petitella.',
            'Al igual que otros carácidos de nariz roja, la intensidad de su pigmentación cefálica disminuye rápidamente ante fluctuaciones de pH, amoniaco o estrés por transporte, actuando como indicador visual del estado del acuario.'
        ],
        reproductionTip: 'Su reproducción en acuario doméstico es exigente: requiere agua blanda y ácida, iluminación muy tenue por la sensibilidad de los huevos y separación de los adultos tras la freza.',
        careTip: 'Sensible a los cambios bruscos de parámetros y a la acumulación de compuestos nitrogenados. Realiza aclimatación por goteo lenta al introducirlos y mantén un cardumen de al menos 10 ejemplares en un acuario largo y maduro.',
        habitatDetail: 'Originario de cuencas de aguas negras y claras de la región amazónica (río Negro y tributarios). Requiere agua blanda y ácida (pH 5.5-7.0, GH 2-10 dGH, temperatura 24-28°C), sustrato oscuro, taninos naturales y espacio longitudinal de nado.'
    },
    'cory': {
        hook: 'Las Corydoras son los "mejores amigos" del acuarista: pacíficas, sociables y excelentes limpiafondos. Con más de 170 especies descritas (y probablemente 100+ sin describir), son uno de los géneros de peces más diversos del planeta. Tienen placas óseas en vez de escamas y pueden "parpadear" moviendo los ojos.',
        curiosities: [
            'Las Corydoras respiran aire atmosférico: suben a la superficie, tragan una burbuja y la absorben en su intestino modificado. Si ves a tu Cory subiendo frecuentemente, es normal – lo hace docenas de veces al día.',
            'Las espinas de las aletas pectorales y dorsal de las Corydoras contienen una toxina leve. No es peligrosa para humanos pero puede causar un pinchazo doloroso. Nunca las atrapes con la mano ni uses redes de malla fina donde se enreden.',
            'Las Corydoras son uno de los pocos peces que "guiñan". Pueden mover cada ojo independientemente, un comportamiento fascinante que pocos peces poseen.'
        ],
        reproductionTip: 'La "posición T" es única de las Corydoras: la hembra se posiciona frente al gonopodio del macho formando una T. Los huevos adhesivos se pegan al vidrio, plantas y decoración. Una bajada de temperatura de 2-3°C con un cambio de agua fresca simula la temporada de lluvias y estimula el desove.',
        careTip: 'Nunca mantengas Corydoras sobre grava afilada – sus barbillones son sensibles y se erosionan. Arena fina es obligatoria. Grupo mínimo de 6 de la misma especie. Son más activas al atardecer y la mañana – no te preocupes si descansan durante el día.',
        habitatDetail: 'Habitan en ríos y arroyos de fondo arenoso en toda Sudamérica, desde Venezuela hasta Argentina. Agua blanda a moderada (GH 2-12), pH 6.0-7.5, temperatura 22-26°C. Sustrato de arena fina con hojas caídas y escondites de madera es el biotopo perfecto.'
    },
    'corydoras-panda': {
        hook: 'La Corydoras Panda fue descubierta en 1968 en el río Ucayali, Perú, a 3,000 metros de altitud. Sus manchas negras sobre blanco le dan un parecido sorprendente al oso panda gigante. Es una de las especies de agua más fría del género, adaptada a las corrientes heladas andinas.',
        curiosities: [
            'La Panda es más sensible al calor que otras Corydoras. Mientras la mayoría tolera hasta 28°C, la Panda prefiere 20-24°C. En verano, puede necesitar ventilación o refrigeración del acuario.',
            'Fue nombrada en honor al oso panda no solo por su apariencia sino también por su estado de conservación: en la naturaleza, sus poblaciones están disminuyendo por la deforestación andina.',
            'Las Pandas son las Corydoras más tímidas. Necesitan más escondites y compañía de su propia especie (8+) para sentirse seguras. En grupos pequeños permanecen estresadas y escondidas.'
        ],
        reproductionTip: 'La Panda se reproduce mejor con agua fría (20-22°C). Un cambio de agua grande con agua 4-5°C más fría que la del acuario estimula el desove. Las camadas son pequeñas (20-40 huevos) pero consistentes si las condiciones son correctas.',
        careTip: 'Evita temperaturas superiores a 25°C por períodos prolongados. La Panda es ideal para acuarios sin calentador en climas templados. Son las Corydoras perfectas para compañeros de Goldfish jóvenes (ambos prefieren agua fresca).',
        habitatDetail: 'Endémica de cursos fluviales de la cuenca del Ucayali en Perú, a elevaciones donde el agua es fresca (20-25°C, con preferencia por 20-24°C), cristalina y bien oxigenada. pH 6.0-7.0, GH 2-10. Un acuario con buena oxigenación, corriente moderada y temperatura fresca replica su hábitat andino.'
    },
    'corydoras-pimienta': {
        hook: 'La Corydoras Pimienta (C. paleatus) fue una de las primeras Corydoras en llegar al hobby en 1876 y sigue siendo la más resistente. Su patrón moteado gris-verde recuerda a granos de pimienta, y es capaz de tolerar condiciones que matarían a otros peces tropicales.',
        curiosities: [
            'La Pimienta es la Corydoras más robusta: tolera temperaturas desde 16°C hasta 28°C, pH de 6.0 a 8.0, y agua dura o blanda. Es prácticamente indestructible para estándares de peces tropicales.',
            'Es la primera especie de Corydoras que se reprodujo en cautividad (1878) y una de las primeras en ser criada comercialmente. Su facilidad de cría la convierte en excelente para principiantes en reproducción.',
            'En la naturaleza, la Pimienta habita en el sur de Brasil, Uruguay y Argentina, donde las temperaturas pueden bajar a 10°C en invierno. Esta adaptación la hace única entre los peces "tropicales".'
        ],
        reproductionTip: 'La Pimienta es la Corydoras más fácil de reproducir. Un cambio de agua grande con agua fría (5°C menos) dispara el desove casi inmediatamente. Puede poner 200+ huevos en una sola noche. Los huevos eclosionan en 4-5 días a 22°C.',
        careTip: 'Perfecta para principiantes y acuarios sin calentador en climas templados. Es la mejor Corydoras para "primer acuario" porque perdona errores que otras especies no tolerarían. Grupo de 6+ sobre arena fina.',
        habitatDetail: 'Originaria de ríos del sur de Brasil, Uruguay y norte de Argentina. Agua templada a fría (16-24°C), pH 6.0-8.0, GH variable. Uno de los pocos "tropicales" que NO necesita calentador en la mayoría de hogares.'
    },
    'corydoras-sterbai': {
        hook: 'La Corydoras Sterbai es considerada la "reina" de las Corydoras por su belleza: puntos blancos sobre cuerpo oscuro con aletas pectorales de un naranja intenso. Nombrada en honor a Günther Sterba, ictiólogo alemán autor de la enciclopedia de peces de acuario más importante del siglo XX.',
        curiosities: [
            'La Sterbai es una de las pocas Corydoras que tolera temperaturas altas (hasta 30°C), haciéndola la compañera perfecta para Discos y Ramirezi. La mayoría de Corydoras sufren con temperaturas superiores a 26°C.',
            'Sus aletas pectorales anaranjadas contienen carotenoides que se intensifican con una dieta rica en artemia y comida viva. Sin estos pigmentos dietéticos, el naranja se desvanece a amarillo pálido.',
            'La Sterbai salvaje proviene del río Guaporé en Brasil, una zona remota que ha dificultado su estudio en la naturaleza. La mayoría de ejemplares en el comercio son de cría en cautividad.'
        ],
        reproductionTip: 'La Sterbai es más difícil de reproducir que la Pimienta o la Panda. Necesita agua blanda (GH 2-6), ácida (pH 6.0-6.5) y un cambio de temperatura para estimular el desove. Las camadas son de 100-200 huevos adhesivos.',
        careTip: 'La Corydoras más recomendada para acuarios de Discos por su tolerancia al calor (hasta 28-30°C). Debe mantenerse en cardumen de al menos 6 ejemplares sobre arena fina de sílice para proteger sus barbillones sensoriales. Aliméntala con pastillas de fondo ricas en proteína, artemia y spirulina.',
        habitatDetail: 'Originaria del río Guaporé en el Mato Grosso brasileño. Agua cálida (26-30°C), blanda (GH 1-6), ácida (pH 6.0-7.0). Fondo arenoso con hojas en descomposición y madera. Es el setup ideal para un biotopo amazónico de fondo.'
    },
    'ancistrus': {
        hook: 'El Ancistrus (conocido como loricárido de hocico barbado o Bristlenose) es uno de los loricáridos más adecuados para acuarios comunitarios porque, a diferencia del Pleco común (Hypostomus plecostomus), mantiene una talla compacta. Los machos adultos desarrollan odontodos y tentáculos carnosos ramificados sobre el hocico.',
        curiosities: [
            'Los tentáculos del Ancistrus macho son un ejemplo de selección sexual femenina. Las hembras prefieren machos con tentáculos más largos y ramificados porque indican buena salud y genética. Los machos sin tentáculos tienen dificultad para reproducirse.',
            'A pesar de su fama de "limpia algas", el Ancistrus presenta una dieta omnívora y detritívora de fondo. Utiliza los troncos de madera natural como refugio y como superficie de pastoreo para raspar biofilm, perifiton y microorganismos, sin presentar xilofagia obligatoria ni requerir digerir celulosa o lignina como nutriente esencial.',
            'El Ancistrus es nocturno: durante el día se esconde en cuevas y grietas, y sale a alimentarse cuando se apaga la luz. Si lo ves activo de día, generalmente tiene hambre o el acuario no tiene suficientes escondites.'
        ],
        reproductionTip: 'El macho Ancistrus custodia los huevos dentro de una cueva (coco, tubo PVC, o cueva comercial). Abanea los huevos con sus aletas durante 4-10 días hasta que eclosionan. Es uno de los mejores padres del mundo de los peces. Puede criar 30-100 alevines por puesta.',
        careTip: 'Proporciona troncos de madera natural como refugio diurno y superficie de pastoreo de biofilm, y complementa su alimentación con obleas de fondo y verduras blanqueadas (calabacín, pepino) 2-3 veces por semana. Un Ancistrus bien alimentado rara vez daña las plantas; si pasa hambre puede raspar hojas blandas.',
        habitatDetail: 'Habita en ríos y arroyos de toda Sudamérica con corriente moderada y fondos rocosos con madera sumergida. pH 6.0-7.5, GH 2-15, temperatura 22-28°C. En el acuario: cuevas, madera, y buena oxigenación con algo de corriente.'
    },
    'otocinclus': {
        hook: 'El Otocinclus es el limpia-algas más eficiente del acuarismo por gramo de peso corporal. Con solo 3-4cm, un equipo de 6 Otos puede mantener un acuario de 100L libre de algas verdes sin químicos. Son tan efectivos que los acuaristas de Nature Aquarium los consideran "obligatorios".',
        curiosities: [
            'Los Otocinclus tienen una tasa metabólica extremadamente alta para su tamaño. Pueden morir de inanición en 48-72 horas si no hay suficientes algas o biofilm. Por esto, NUNCA los añadas a un acuario recién montado.',
            'Poseen un intestino modificado que funciona como órgano respiratorio auxiliar. Cuando suben a la superficie y tragan aire, no están en problemas – están suplementando su oxígeno.',
            'Los Otos son capturados casi exclusivamente del medio silvestre. Los intentos de cría en cautividad han sido mayormente fallidos, lo que preocupa a conservacionistas por la presión sobre las poblaciones naturales.'
        ],
        reproductionTip: 'La reproducción del Otocinclus en cautividad es extremadamente rara y poco documentada. Los pocos éxitos reportados involucran agua muy blanda, abundante biofilm, grupo grande (20+) y estimulación con cambios de agua fría. No es un proyecto para principiantes.',
        careTip: 'Nunca compres Otos para un acuario nuevo – necesitan biofilm y algas establecidas. Suplementa con pastillas de spirulina y vegetales blanqueados. Son frágiles durante las primeras 2 semanas tras la compra (mortalidad de transporte alta). Grupo mínimo de 6.',
        habitatDetail: 'Habita en arroyos claros y bien oxigenados con vegetación densa y superficies cubiertas de algas. pH 6.0-7.5, GH 2-10, temperatura 22-26°C. Un acuario plantado maduro (3+ meses) con buena iluminación que promueva algas verdes es el setup ideal.'
    },
    'otocinclus-zebra': {
        hook: 'El Otocinclus Zebra (Otocinclus cocama) tiene rayas horizontales negras y blancas que lo distinguen de su primo común. Descubierto recién en 2004 en Perú, es una de las especies más nuevas del género y significativamente más raro y costoso en el comercio.',
        curiosities: [
            'El patrón de rayas del Oto Zebra es único entre todos los Otocinclus. Se cree que funciona como camuflaje entre plantas con hojas lineales como Vallisneria y Sagittaria.',
            'Es aún más delicado que el Otocinclus común durante el transporte. La mortalidad post-importación puede superar el 50%, lo que contribuye a su precio elevado.',
            'A diferencia del Oto común que es mayormente gris, el Zebra mantiene las rayas definidas durante toda su vida. La intensidad del contraste es indicador de salud.'
        ],
        reproductionTip: 'La reproducción en cautividad no se ha documentado de forma verificable. Los ejemplares en el comercio son 100% de captura silvestre de ríos peruanos.',
        careTip: 'Aún más exigente que el Oto estándar en calidad del agua y alimentación. Necesita agua prístina, biofilm abundante, y un acuario completamente maduro. Solo para acuaristas experimentados.',
        habitatDetail: 'Endémico del río Ucayali en Perú. Agua blanda (GH 1-8), ácida (pH 5.5-7.0), temperatura 23-26°C. Habita en zonas con vegetación acuática densa donde sus rayas le proporcionan camuflaje.'
    },
    'barbo-tigre': {
        hook: 'El Barbo Tigre (Puntigrus tetrazona) es el "payaso travieso" del acuario: enérgico, audaz y famoso por morder las aletas de peces lentos. Originario de Borneo y Sumatra, su nombre viene de las 4 franjas negras verticales sobre fondo dorado que recuerdan las rayas de un tigre.',
        curiosities: [
            'Los Barbos Tigre establecen jerarquías mediante "luchas rituales" donde los machos se empujan lateralmente con las bocas. Estas peleas raramente causan daño – son más "exhibiciones de fuerza" que agresión real.',
            'Su fama de "mordedores de aletas" es real pero manejable: en grupos de 8+, redirigen su energía hacia la jerarquía interna del grupo en lugar de acosar a otros peces.',
            'Los Barbos Tigre salvajes de Borneo son más grandes y menos coloridos que los de acuario. Décadas de cría selectiva han intensificado los colores y reducido ligeramente el tamaño.'
        ],
        reproductionTip: 'Los Barbos Tigre dispersan huevos adhesivos entre plantas de hoja fina como musgo de Java. Son devoradores de huevos voraces: retira a los padres inmediatamente después del desove. Una sola hembra puede producir 200-300 huevos por puesta.',
        careTip: 'NUNCA mantengas Barbos Tigre en grupos menores de 6 – un par o trío será extremadamente agresivo con otros peces. En grupos de 8-12 son mucho más pacíficos. Acuario de 100L+ con espacio para nadar y corriente moderada.',
        habitatDetail: 'Originario de ríos forestales de Borneo y Sumatra con corriente moderada, agua ácida y fondos de grava. pH 6.0-7.0, GH 5-15, temperatura 23-27°C. Prefiere acuarios con espacio abierto para nadar y algo de corriente.'
    },
    'barbo-tigre-albino': {
        hook: 'El Barbo Tigre Albino reemplaza el negro y el dorado original por blanco cremoso y rayas doradas translúcidas, con ojos rojizos característicos del albinismo. Es la primera mutación de color fijada del Barbo Tigre, desarrollada en los años 1950.',
        curiosities: [
            'A diferencia de otros albinos, el Barbo Tigre Albino no es más tímido ni más delicado que el estándar. Mantiene exactamente la misma personalidad audaz y juguetona.',
            'Las rayas "fantasma" del Albino son visibles solo bajo ciertas luces, creando un efecto de "ahora lo ves, ahora no" que es único entre las variedades albinas de peces.',
            'Los Albinos son ligeramente más susceptibles a problemas oculares por sus pupilas rojas sin protección de melanina. Iluminación moderada es preferible.'
        ],
        reproductionTip: 'Al cruzar dos Albinos, 100% de las crías serán albinas. El cruce Albino x Estándar produce F1 estándar (portadores) y 25% albinos en F2. Los Albinos son igual de prolíficos que los estándar.',
        careTip: 'Idéntico al Barbo Tigre estándar en todos los aspectos de cuidado. La diferencia es puramente estética. Ambas variedades pueden convivir en el mismo grupo sin problemas.',
        habitatDetail: 'Comparte los requisitos del Barbo Tigre: acuario espacioso con corriente, pH 6.0-7.5, temperatura 23-27°C. Un fondo oscuro resalta dramáticamente su coloración blanca-dorada.'
    },
    'barbo-tigre-glofish': {
        hook: 'El Barbo Tigre GloFish® es el primer Barbo genéticamente modificado con genes de proteína fluorescente de medusa o coral. Bajo luz azul o ultravioleta, brilla literalmente en colores neón (verde, rojo, naranja, morado). Fue creado originalmente para detectar contaminación en ríos asiáticos.',
        curiosities: [
            'La tecnología GloFish se desarrolló en la Universidad Nacional de Singapur insertando genes de proteínas fluorescentes (GFP de medusa o RFP de coral) en embriones de pez. El gen se transmite a todas las siguientes generaciones.',
            'Los GloFish son ilegales en la Unión Europea, Australia y Canadá por regulaciones sobre organismos genéticamente modificados. Solo se venden legalmente en EE.UU. y algunos países de Latinoamérica y Asia.',
            'Contrario a mitos, los GloFish no tienen la vida más corta ni son estériles. Son genéticamente idénticos al Barbo Tigre excepto por la proteína fluorescente.'
        ],
        reproductionTip: 'Los GloFish se reproducen como Barbos Tigre normales. La fluorescencia se hereda establemente. Sin embargo, la venta de crías está restringida por la patente de GloFish LLC en algunos países.',
        careTip: 'Para maximizar el efecto fluorescente, usa iluminación LED azul o actínica (420-470nm). Bajo luz blanca normal, parecen Barbos de color pálido. El "efecto wow" requiere la iluminación correcta. Fondo negro obligatorio.',
        habitatDetail: 'Mismas condiciones que el Barbo Tigre estándar. No tienen requerimientos especiales por ser GloFish. pH 6.0-7.5, temperatura 23-27°C, grupo de 8+.'
    },
    'barbo-tigre-verde': {
        hook: 'El Barbo Tigre Verde (Moss Green) tiene un brillo verde musgo iridiscente que cubre gran parte de su cuerpo, reemplazando el dorado clásico. Esta variedad fue desarrollada en granjas de cría asiáticas y es una de las formas de color más inusuales del Barbo Tigre.',
        curiosities: [
            'El verde del Moss Green no es un pigmento verde sino una combinación de cristales de guanina (iridiscencia) sobre melanóforos que crea un efecto óptico verdoso. Es color estructural, no pigmentario.',
            'El Verde es la variedad más rara y costosa del Barbo Tigre. Un grupo de 8 ejemplares de calidad puede costar 3-4 veces más que el mismo número de Barbos estándar.',
            'Bajo diferentes ángulos de luz, el Verde puede parecer azulado, verdoso o incluso dorado-oliva. Esta variación cromática es parte de su atractivo.'
        ],
        reproductionTip: 'El gen verde no se hereda de forma simple. Las camadas de Verde x Verde producen una mezcla de intensidades, con solo 20-30% alcanzando el verde intenso de los padres.',
        careTip: 'La iluminación influye enormemente en cómo se percibe el verde. Luz LED de 6500K (luz de día) resalta el verde. Luz cálida lo apaga. Sustrato oscuro y fondo negro son ideales.',
        habitatDetail: 'Comparte los requisitos del Barbo Tigre: agua ligeramente ácida, temperatura 23-27°C, acuario espacioso con corriente. La diferencia es puramente estética.'
    },
    'arlequin': {
        hook: 'La Rasbora Arlequín (Trigonostigma heteromorpha) es reconocible al instante por su mancha triangular negra sobre un cuerpo cobrizo-rosado. Nativa de Malasia, Singapur y Sumatra, es una de las rasboras más populares por su coloración cálida y su carácter pacífico.',
        curiosities: [
            'La mancha triangular del Arlequín es más grande en los machos que en las hembras, y su punta inferior es más afilada. Es la forma más confiable de sexar esta especie.',
            'A diferencia de la mayoría de ciprínidos que dispersan huevos, el Arlequín deposita sus huevos bajo hojas anchas (como Cryptocoryne) en posición invertida – la hembra se voltea boca arriba para pegar los huevos.',
            'En Malasia y Singapur, la Rasbora Arlequín se encuentra en arroyos dentro de selvas tropicales donde la luz solar apenas penetra, creando un ambiente de penumbra permanente.'
        ],
        reproductionTip: 'La reproducción requiere agua extremadamente blanda (GH 0-4, pH 5.0-6.0) y hojas anchas donde depositar los huevos. Es famosamente difícil en cautividad – la calidad del agua es absolutamente crítica.',
        careTip: 'Grupo de 8-12 para ver su mejor comportamiento de cardumen. Colores más intensos con sustrato oscuro, plantas densas y luz tenue. Es una especie tímida que necesita compañeros pacíficos.',
        habitatDetail: 'Habita en arroyos forestales de aguas negras en Malasia y Sumatra. Agua muy blanda (GH 1-5), ácida (pH 5.0-6.5), temperatura 23-28°C. Hojas de Catappa y luz tenue replican su biotopo.'
    },
    'arlequin-negro': {
        hook: 'La Rasbora Arlequín Negra o Púrpura (Trigonostigma heteromorpha var. Black) es una variedad de selección cromática del Arlequín clásico donde la pigmentación melánica y los reflejos violáceos cubren gran parte de los flancos. No debe confundirse con la especie distinta Trigonostigma espei.',
        curiosities: [
            'A diferencia de la forma salvaje de Trigonostigma heteromorpha (donde el negro se limita a una cuña triangular posterior), en esta variedad de criadero la zona oscura se extiende ampliamente sobre el cuerpo.',
            'En tiendas especializadas a veces se etiqueta erróneamente junto con Trigonostigma espei; sin embargo, T. heteromorpha var. Black presenta un cuerpo más alto y romboidal propio de T. heteromorpha.',
            'Al igual que la variedad ancestral, deposita sus huevos adheridos al envés de hojas anchas como Cryptocoryne o Anubias tras un cortejo en posición invertida.'
        ],
        reproductionTip: 'Comparte el comportamiento reproductivo de Trigonostigma heteromorpha: requiere agua blanda, ligeramente ácida y plantas de hoja ancha donde la pareja pueda adherir la puesta.',
        careTip: 'Mantén un cardumen de al menos 8 a 10 ejemplares en un acuario plantado con sustrato oscuro y plantas flotantes que tamicen la iluminación para reducir la timidez y destacar sus tonos oscuros.',
        habitatDetail: 'Variedad ornamental obtenida por cría selectiva a partir de Trigonostigma heteromorpha. Requiere parámetros de agua blanda a moderada (GH 5-12 dGH), pH ácido a neutro (5.0-7.0) y temperatura entre 22-27°C.'
    },
    'zebra': {
        hook: 'El Pez Cebra (Danio rerio) revolucionó la ciencia: es el organismo modelo más importante en biología del desarrollo y genética, solo superado por ratones y moscas. Científicos han usado Cebras para descubrir genes de desarrollo humano, probar medicamentos contra el cáncer y estudiar la regeneración de órganos.',
        curiosities: [
            'El pez Cebra puede regenerar su corazón, médula espinal, retina y aletas. Los científicos estudian estos mecanismos para desarrollar terapias regenerativas en humanos. En 2024, múltiples ensayos clínicos se basaron en descubrimientos del pez Cebra.',
            'El genoma del Cebra comparte el 70% de sus genes con el humano. Los genes que controlan el desarrollo del corazón, cerebro y ojos son prácticamente idénticos.',
            'El Cebra fue el primer pez en ir al espacio, a bordo de la estación espacial china en 2024, para estudiar cómo la microgravedad afecta el desarrollo óseo.'
        ],
        reproductionTip: 'Los Cebras son los peces más fáciles de reproducir en cautividad. Una pareja sana desova cada mañana al amanecer, produciendo 100-200 huevos. Los huevos transparentes eclosionan en 48 horas. Retira los adultos o usa una rejilla de protección – devoran sus propios huevos vorazmente.',
        careTip: 'Es una especie muy adaptable (18-26°C, pH 6.5-7.5), pero como todo teleósteo es sensible al amoniaco y a los nitritos; introdúcelo únicamente en acuarios previamente ciclados. Mantén un grupo mínimo de 6 a 8 ejemplares en un tanque alargado con tapa y buen espacio longitudinal de nado.',
        habitatDetail: 'Originario de arroyos y arrozales del subcontinente indio (India, Bangladesh, Nepal). Agua moderada (GH 5-15), pH 6.5-7.5, temperatura 18-26°C. Muy adaptable – uno de los peces más tolerantes del hobby.'
    },
    'cebra-glofish': {
        hook: 'El Cebra GloFish® fue el PRIMER animal genéticamente modificado vendido como mascota (2003). Creado en la Universidad de Singapur insertando genes de fluorescencia de medusa, fue originalmente diseñado como biosensor para detectar contaminantes en el agua – la fluorescencia se activaría en presencia de toxinas.',
        curiosities: [
            'El Cebra GloFish fue el centro de la primera controversia legal sobre mascotas transgénicas. California lo prohibió brevemente, pero un juez dictaminó que no representaba riesgo ambiental ya que no puede sobrevivir en ríos norteamericanos.',
            'Existen 6 colores de GloFish Cebra: Starfire Red (Gen de coral), Electric Green (medusa), Sunburst Orange (coral), Cosmic Blue (medusa), Galactic Purple y Moonrise Pink. Cada uno usa un gen fluorescente diferente.',
            'Los GloFish "reales" brillan con luz propia bajo UV/azul. Las imitaciones (teñidos artificialmente) pierden el color con el tiempo. Los GloFish verdaderos mantienen la fluorescencia toda su vida porque es parte de su ADN.'
        ],
        reproductionTip: 'Se reproducen exactamente como Cebras normales. Las crías heredan la fluorescencia al 100%. Es ilegal vender crías en algunos países por la patente de GloFish LLC.',
        careTip: 'Mismo cuidado que el Danio rerio estándar. La única diferencia es la iluminación: luz azul actínica (460-470nm) maximiza el efecto fluorescente. Un acuario dedicado con fondo negro y luz azul crea un efecto espectacular.',
        habitatDetail: 'Idénticos al Cebra salvaje en necesidades: agua moderada, temperatura 18-26°C, grupo de 6+. No son más delicados ni requieren condiciones especiales por su modificación genética.'
    },
    'sae': {
        hook: 'El Zorro Volador Siamés (SAE - Crossocheilus oblongus) es el ÚNICO pez que come efectivamente alga negra de barba (BBA), la pesadilla de los acuaristas. Ningún otro pez, caracol o gamba puede eliminar esta alga tan eficientemente. Por eso es considerado "imprescindible" en acuarios plantados.',
        curiosities: [
            'El "Verdadero SAE" se distingue del "Falso SAE" (Garra cambodgiensis) por su franja negra que se extiende HASTA el borde de la cola. En el falso, la franja termina antes. Esta diferencia es crucial porque el falso NO come alga negra.',
            'Los SAE jóvenes son devoradores de algas voraces, pero los adultos (8-10cm) se vuelven "perezosos" y prefieren comida preparada. Para mantener su apetito por las algas, limita la alimentación artificial.',
            'Pueden vivir 10+ años y alcanzar 15cm. Muchos acuaristas los compran juveniles sin saber que crecen bastante y eventualmente pueden ser demasiado grandes para un nano.'
        ],
        reproductionTip: 'La reproducción en acuarios es prácticamente desconocida. Casi todos los SAE en el comercio son capturados salvajes o criados en estanques con hormonas en granjas asiáticas. Los intentos de cría doméstica no han sido exitosos.',
        careTip: 'Compra solo el "Verdadero SAE" – estudia la diferencia antes de comprar. Son activos y necesitan acuario de 100L+ con tapa (saltan). En grupos pueden ser territoriales con la edad. Excelentes para acuarios plantados con problemas de algas.',
        habitatDetail: 'Originario de ríos del sudeste asiático (Tailandia, Malasia, Indonesia) con corriente moderada y fondos rocosos con algas. pH 6.5-7.5, GH 5-15, temperatura 24-26°C. Un acuario plantado con buena oxigenación.'
    },
    'falso-zorro-volador': {
        hook: 'El Falso Zorro Volador (Epalzeorhynchos kalopterum) es frecuentemente confundido con el SAE verdadero, pero NO come alga negra de barba. Sin embargo, es un excelente comedor de algas verdes y marrones, y su apariencia elegante con aletas ribeteadas de naranja lo hace atractivo por derecho propio.',
        curiosities: [
            'La diferencia clave con el SAE: el Falso Zorro tiene aletas con bordes naranjas/rojizos y sus barbillones son más cortos. La franja negra lateral puede ser intermitente en vez de continua.',
            'Los Falsos Zorros se vuelven más territoriales con la edad que los SAE verdaderos. Un adulto puede dominar el tercio inferior del acuario y perseguir a otros peces de fondo.',
            'A pesar de su nombre "falso", es un pez perfectamente válido para el acuario. El nombre despectivo viene solo de su incapacidad de comer BBA, no de que sea menos valioso como especie.'
        ],
        reproductionTip: 'Al igual que el SAE, la reproducción en cautividad no ha sido documentada exitosamente. Los ejemplares comerciales provienen de capturas salvajes o cría con hormonas.',
        careTip: 'Más territorial que el SAE – mantén solo uno por acuario a menos que sea de 200L+. Proporciónale cuevas y escondites para establecer su territorio. Se vuelve agresivo con la edad hacia peces de fondo similares.',
        habitatDetail: 'Originario de ríos de Indonesia y Malasia con corriente rápida y fondos rocosos. pH 6.0-7.5, GH 5-12, temperatura 24-26°C. Necesita buena oxigenación y algo de corriente.'
    },
    'goldfish': {
        hook: 'El Goldfish (Carassius auratus) fue domesticado en China hace más de 1,000 años, convirtiéndolo en el pez doméstico más antiguo del mundo. Los primeros Goldfish eran simplemente carpas con mutación naranja descubiertas en los estanques de la dinastía Jin. En condiciones óptimas, pueden vivir más de 40 años.',
        curiosities: [
            'El Goldfish tiene una memoria de al menos 5 meses, no 3 segundos como dice el mito. Investigadores de la Universidad de Plymouth demostraron que pueden aprender rutas, reconocer a su dueño e incluso ser entrenados para empujar palancas por comida.',
            'Los Goldfish ven más colores que los humanos: poseen 4 tipos de células receptoras de color (tetracromatía) versus nuestros 3, incluyendo la capacidad de ver luz ultravioleta.',
            'Sin filtración adecuada, el Goldfish libera una hormona que inhibe el crecimiento de otros Goldfish en el mismo acuario. Este "factor de inhibición" es una adaptación evolutiva para controlar la competencia por recursos.'
        ],
        reproductionTip: 'Los Goldfish se reproducen cuando la temperatura sube tras un período frío (simulando primavera). Los machos persiguen a las hembras empujándolas contra plantas donde depositan miles de huevos adhesivos. Una sola hembra puede poner 1,000-3,000 huevos en una mañana.',
        careTip: 'El mito más dañino del hobby: "Los Goldfish viven bien en peceras". Necesitan MÍNIMO 75L por ejemplar, filtración potente (producen muchos desechos) y agua fría (18-22°C). Un Goldfish en pecera vive 2-3 años; en acuario adecuado, 15-25 años.',
        habitatDetail: 'Derivado de la carpa asiática, prefiere agua fría (15-24°C), ligeramente alcalina (pH 7.0-8.0) y dura (GH 10-20). NO necesita calentador – de hecho, el calor excesivo (>25°C) les estresa. Acuario amplio con filtración potente y sin plantas delicadas (las devoran).'
    },
    'goldfish-fantail': {
        hook: 'El Goldfish Fantail es la variedad de cola doble más clásica y resistente. Su nombre viene de su cola en forma de abanico que se abre como un vestido de gala. Es considerado el "puente" ideal entre los Goldfish comunes y las variedades fancy más delicadas.',
        curiosities: [
            'El Fantail es la variedad fancy más antigua, desarrollada en China durante la dinastía Ming (1368-1644). Todas las variedades fancy modernas (Oranda, Ranchu, Telescopio) descienden genéticamente del Fantail.',
            'A diferencia de variedades más extremas, el Fantail mantiene buena capacidad natatoria. Puede competir por comida con Goldfish comunes sin desventaja significativa.',
            'Los Fantails con cola perfectamente simétrica (ambas mitades idénticas vistas desde atrás) son raros y valiosos. La simetría perfecta indica genética premium.'
        ],
        reproductionTip: 'Más fácil de reproducir que variedades fancy extremas. Los huevos eclosionan en 4-7 días según temperatura. Solo el 30-40% de las crías mostrarán cola doble de calidad; el resto tendrán cola simple o asimétrica.',
        careTip: 'El Fantail más resistente de los fancy, tolera un rango de temperatura más amplio (10-24°C). Es perfecto como "primer Goldfish fancy". Necesita mínimo 75L con filtración fuerte y compañeros de nado similar.',
        habitatDetail: 'Agua fría (15-24°C), alcalina (pH 7.0-8.0), dura (GH 10-20). El Fantail puede vivir en estanques exteriores si la temperatura no baja de 5°C. Acuario sin corriente excesiva que dificulte su nado.'
    },
    'goldfish-ranchu': {
        hook: 'El Ranchu es considerado el "Rey de los Goldfish" en Japón, donde se celebran concursos de exhibición con la misma seriedad que los de koi. Su cuerpo redondeado sin aleta dorsal y su cabeza con crecimiento cerebral (wen) lo hacen uno de los peces ornamentales más caros del mundo.',
        curiosities: [
            'Un Ranchu campeón de concurso japonés puede valer más de $10,000 USD. Los criadores japoneses (ranchu-shi) dedican décadas a perfeccionar sus líneas genéticas y son extremadamente secretos sobre sus técnicas.',
            'El Ranchu NO tiene aleta dorsal – es la única variedad de Goldfish donde la ausencia de dorsal es un requisito de la raza. Un Ranchu con la más mínima protuberancia dorsal es descalificado.',
            'El "wen" (crecimiento craneal) puede crecer tanto que cubra los ojos del Ranchu, requiriendo "poda" periódica por un experto para que el pez pueda ver y comer.'
        ],
        reproductionTip: 'La cría de Ranchus de calidad es un arte que requiere años de experiencia. De una camada de 1,000+ crías, menos del 5% tendrán la forma corporal correcta. Los criadores hacen múltiples "culling" (selección) eliminando ejemplares defectuosos durante los primeros 6 meses.',
        careTip: 'El Ranchu es un nadador pobre por su forma. Nunca lo mezcles con Goldfish de cuerpo alargado (cometas, shubunkin) que le robarán la comida. Acuario sin corriente, con fondo liso y sin decoración puntiaguda que pueda dañar su wen.',
        habitatDetail: 'Agua fría (15-22°C), pH 7.0-8.0. El Ranchu es más sensible a la calidad del agua que el Goldfish común. Requiere cambios regulares de agua y monitoreo estricto de nitratos por su elevada tasa de excreción metabólica. Acuario ancho y poco profundo (30-40cm de alto) es preferible al formato vertical.'
    },
    'goldfish-telescopio': {
        hook: 'El Goldfish Telescopio tiene ojos enormes que protruyen del cráneo como telescopios, resultado de una mutación seleccionada en China hace más de 300 años. A pesar de sus ojos prominentes, su visión es paradójicamente pobre – depende más del olfato y la línea lateral para orientarse.',
        curiosities: [
            'Los ojos del Telescopio no se desarrollan al nacer. Los alevines tienen ojos normales y la protrusión comienza gradualmente a las 6-8 semanas, alcanzando su forma final a los 6 meses.',
            'La variedad negra del Telescopio, conocida como "Black Moor", es una de las más populares del mundo. Curiosamente, algunos Black Moors cambian a naranja dorado con la edad.',
            'Los ojos protruidos son extremadamente vulnerables a lesiones. Una de las causas más comunes de muerte en Telescopios es la infección ocular causada por rasguños con decoración del acuario.'
        ],
        reproductionTip: 'Se reproducen como otros Goldfish fancy, pero las crías con ojos telescópicos no son evidentes hasta las 6-8 semanas. Mantén los alevines juntos hasta poder seleccionar los que desarrollen la protrusión ocular correcta.',
        careTip: 'Acuario SIN decoración puntiaguda ni plantas de plástico que puedan dañar los ojos. Solo plantas de seda o vivas con hojas suaves. Evita compañeros rápidos que les roben comida. Iluminación moderada – sus ojos son sensibles a la luz intensa.',
        habitatDetail: 'Agua fría (15-22°C), alcalina y dura. Necesita acuario con mínima obstrucción visual y decoración redondeada. Corriente baja obligatoria. Es más delicado que el Goldfish común y necesita compañeros de velocidad similar.'
    },
    'gamba-blue-velvet': {
        hook: 'La Gamba Blue Velvet es una variedad de Neocaridina davidi seleccionada por su intenso color azul aterciopelado. Originaria de Taiwán, esta selección cromática fue lograda a partir de las mismas gambas Cherry pero seleccionando el raro gen azul en vez del rojo.',
        curiosities: [
            'La Neocaridina davidi es genéticamente la misma especie independiente del color (Red Cherry, Blue Velvet, Yellow, Orange, Black Rose). Lo que cambia es qué cromatóforos fueron seleccionados por los criadores.',
            'Las Blue Velvet pierden intensidad de color si se cruzan con otras variedades de color. Para mantener el azul intenso, NUNCA mezcles con Cherry, Yellow u otras variantes en el mismo acuario.',
            'Las hembras Blue Velvet son más intensas en color que los machos y también más grandes. Una hembra adulta mide 3cm con un azul profundo; los machos son 2cm con azul más claro.'
        ],
        reproductionTip: 'Se reproducen en acuarios maduros con biofilm. Presentan desarrollo directo (sin fase larvaria libre): las hembras incuban los huevos bajo el abdomen y las gambitas recién nacidas emergen como crías juveniles bentónicas independientes desde el primer día.',
        careTip: 'Un acuario específico sin peces o con abundante musgo es ideal, ya que incluso peces pequeños aparentemente pacíficos pueden depredar las crías juveniles de gamba. Alimenta con espirulina, hojas botánicas y biofilm natural. Evita medicamentos o alguicidas con cobre libre disuelto en el agua (tóxico para crustáceos), diferenciándolo de las trazas nutricionales de cobre presentes en alimentos específicos para su hemocianina.',
        habitatDetail: 'Agua moderada a dura (GH 6-15), pH 6.5-8.0, temperatura 20-26°C. Muy adaptable. Un nano acuario plantado con musgo de Java y hojas de Catappa es el setup perfecto.'
    },
    'cherry': {
        hook: 'La Gamba Cherry (Neocaridina davidi var. red) es el invertebrado de acuario más popular del mundo. Originaria de Taiwán, fue la primera gamba ornamental en ser criada masivamente. Su sistema de clasificación de calidad va de Cherry (la más pálida) a Painted Fire Red (la más opaca e intensa).',
        curiosities: [
            'La escala de calidad de Cherry va: Cherry → Sakura → Fire Red → Painted Fire Red. La diferencia es la opacidad del rojo: las Cherry tienen piernas translúcidas, las Painted Fire Red son completamente rojas sin transparencias.',
            'Una colonia sana de Cherry en un acuario plantado de 60L puede crecer de 10 a 200+ individuos en 6 meses. Se autorregulan: cuando la densidad es alta, reducen su tasa de reproducción.',
            'Las Cherry son los mejores limpiadores de algas microscópicas del acuario. Un equipo de 20+ Cherry mantiene las hojas de plantas impecables, comiendo la bio-película de algas que otros limpiadores no tocan.'
        ],
        reproductionTip: 'Las Cherry se reproducen constantemente si tienen agua estable, biofilm y escondites (musgo). No necesitan intervención alguna. Para maximizar la supervivencia de crías, usa un filtro de esponja (los filtros de cascada aspiran las crías diminutas).',
        careTip: 'Las Neocaridina son muy sensibles a la exposición tóxica al cobre libre disuelto en la columna de agua (frecuente en medicamentos antiparasitarios para peces o alguicidas). Revisa siempre las etiquetas de tratamientos químicos; esta toxicidad en el agua debe distinguirse del cobre como oligoelemento nutricional en trazas que los crustáceos requieren en su dieta para sintetizar hemocianina.',
        habitatDetail: 'Taiwán, arroyos con vegetación. Agua 20-26°C, pH 6.5-8.0, GH 6-15. Muy adaptable. El setup ideal es un nano plantado con musgo, hojas de Catappa y alimentación de biofilm. Sin peces depredadores.'
    },
    'gamba-red-fire': {
        hook: 'La Gamba Red Fire es la versión premium de la Cherry, con un rojo más intenso que cubre completamente el cuerpo incluyendo las piernas. Los mejores ejemplares "Painted Fire Red" son tan opacos que parecen bolitas de caramelo rojo brillante.',
        curiosities: [
            'La diferencia entre una Red Fire y una Cherry estándar es puramente genética: generaciones de selección por color. Las Red Fire producen crías rojas consistentemente, mientras que las Cherry pueden dar crías con color variable.',
            'Las Red Fire mantienen su color rojo intenso solo si no se cruzan con variantes inferiores. Un solo macho Cherry pálido en un tanque de Red Fire puede diluir la intensidad del color en 2-3 generaciones.',
            'El rojo de las Neocaridina se intensifica con alimentos específicos: hojas de ortiga seca, spirulina y paprika natural (sin sal) son los "boosters de color" más efectivos.'
        ],
        reproductionTip: 'Para mantener la calidad del rojo, practica "culling" (separación): mueve los ejemplares menos rojos a otro acuario. Solo deja que se reproduzcan los más intensos. En 3-4 generaciones, obtendrás rojos consistentes.',
        careTip: 'Idéntica a la Cherry en cuidados. La diferencia es ser más estricto con la selección genética. Sustrato oscuro (arena negra) intensifica visualmente el rojo. Iluminación LED de espectro cálido resalta los rojos.',
        habitatDetail: 'Mismas condiciones que la Cherry: agua 20-26°C, pH 6.5-8.0, GH 6-15. Nano acuario plantado sin peces es ideal para colonies de alta calidad de color.'
    },
    'gourami-perla': {
        hook: 'El Gourami Perla (Trichopodus leeri) es considerado el laberíntido más elegante después del Betta. Su cuerpo está cubierto de puntos blancos perlados que brillan como constelaciones, y durante el cortejo, el macho desarrolla un pecho rojo-naranja espectacular que rivaliza con el del petirrojo.',
        curiosities: [
            'El Gourami Perla usa sus aletas pélvicas modificadas como "antenas" sensoriales para explorar su entorno. Estos filamentos contienen células gustativas que le permiten "saborear" el agua y objetos a distancia.',
            'Como laberíntido, respira aire atmosférico. En la naturaleza, esto le permite sobrevivir en pantanos con niveles de oxígeno tan bajos que matarían a cualquier otro pez. Necesita acceso a la superficie.',
            'El macho construye un nido de burbujas mezcladas con pedacitos de plantas. El nido puede cubrir un área de 25cm² y contener miles de burbujas perfectamente organizadas.'
        ],
        reproductionTip: 'El macho construye un nido de burbujas y "abraza" a la hembra similar al Betta. Los huevos flotan hacia el nido y el padre los custodia 2-3 días. Producen 200-500 huevos por desove. Los alevines son diminutos y necesitan infusorios.',
        careTip: 'Los Gouramis Perla son tímidos y necesitan acuarios con plantas densas para esconderse. Evita compañeros agresivos o ruidosos. Son pacíficos con casi todos los peces. No cubras el 100% de la superficie – necesitan acceder al aire.',
        habitatDetail: 'Nativo de Malasia, Borneo y Sumatra, habita en pantanos, canales y ríos lentos con vegetación densa. Agua blanda (GH 2-10), ácida a neutra (pH 5.5-7.0), temperatura 24-28°C. Abundante vegetación superficial y corriente mínima.'
    },
    'kuhli': {
        hook: 'La Locha Kuhli (Pangio kuhlii) parece una serpiente o un gusano, pero es un pez pacífico que pasa el día escondido y sale de noche a explorar. Sus rayas amarillas y marrones le dan un aspecto de "serpiente de caramelo". Es uno de los peces más fascinantes de observar durante la noche.',
        curiosities: [
            'Las Kuhli pueden "desaparecer" durante semanas enterrándose en el sustrato. Muchos acuaristas piensan que murieron, solo para redescubrirlas meses después durante un cambio de sustrato. Pueden vivir 10+ años.',
            'Tienen una espina retráctil debajo de cada ojo que usan como defensa. No es peligrosa para humanos pero puede engancharse en redes, por lo que se recomienda capturarlas con un recipiente, no con red.',
            'Las Kuhli son peces sociales que se apilan unas encima de otras para dormir, formando "nudos de lochas" que son uno de los espectáculos más adorables del acuarismo.'
        ],
        reproductionTip: 'La reproducción en cautividad es muy rara pero posible. Necesitan un grupo grande (10+), agua blanda, sustrato de arena fina donde enterrarse, y plantas flotantes. Los huevos verdes adhesivos se depositan entre plantas de raíces.',
        careTip: 'Arena fina es OBLIGATORIA – la grava afilada daña su cuerpo serpentiforme sin escamas. Proporciónales tubos, cuevas y plantas densas para esconderse durante el día. Grupo mínimo de 5-6. Aliméntalas al apagar la luz.',
        habitatDetail: 'Nativa de arroyos forestales del sudeste asiático (Malasia, Indonesia, Tailandia) con fondos de arena y hojas. Agua blanda (GH 1-8), ácida (pH 5.5-7.0), temperatura 24-28°C. Requiere muchos escondites y sustrato suave.'
    },
    'locha-kuhli-negra': {
        hook: 'La Locha Kuhli Negra (Pangio oblonga) es la versión monocromática de la Kuhli, con un cuerpo uniformemente marrón oscuro a negro chocolate. Es ligeramente más robusta y menos tímida que su prima rayada, y suele ser la primera en salir a explorar cuando se apagan las luces.',
        curiosities: [
            'A diferencia de la Kuhli rayada, la Negra es más activa durante el crepúsculo (no solo de noche). Es más probable verla nadando activamente al atardecer y al amanecer.',
            'La Kuhli Negra tiende a ser menos tímida que la rayada. En grupos de 6+, pueden estar activas incluso con las luces encendidas, especialmente después de varios meses de aclimatación.',
            'Su coloración oscura la hace más difícil de encontrar en acuarios con sustrato oscuro. Paradójicamente, un sustrato de arena clara permite disfrutar más de su presencia.'
        ],
        reproductionTip: 'Similar a la Kuhli estándar: reproducción difícil en cautividad. Necesita grupo grande, agua blanda y abundantes escondites. Los reportes exitosos son aún más raros que para la especie rayada.',
        careTip: 'Mismos cuidados que la Kuhli rayada: arena fina, escondites abundantes, alimentación nocturna. Por ser menos tímida, es la mejor opción para quien quiere ver actividad de lochas con mayor frecuencia.',
        habitatDetail: 'Habita en los mismos biotopes que P. kuhlii pero parece más tolerante a condiciones variables. Agua blanda a moderada (GH 2-10), pH 6.0-7.5, temperatura 24-28°C. Arena fina con hojas y escondites.'
    },
    'killi-payaso': {
        hook: 'El Killifish Payaso (Epiplatys annulatus) es una joya de color diminuta: con solo 3-4cm, su cuerpo presenta franjas horizontales brillantes de rojo, azul y amarillo sobre fondo marrón dorado. Su cola en forma de llama roja es espectacular. Es uno de los killis más populares para nano-acuarios.',
        curiosities: [
            'Los Killis son famosos por producir huevos que pueden sobrevivir meses fuera del agua. El Payaso, siendo un killi "no anual", no tiene esta característica extrema, pero sus huevos son resistentes y eclosionan en 10-14 días.',
            'El Payaso es uno de los killis más fáciles de mantener, a diferencia de muchos killis que tienen reputación de ser difíciles y de vida corta. Puede vivir 3-5 años con buen cuidado.',
            'Son excelentes cazadores de mosquitos en la superficie. En su hábitat natural en África Occidental, su posición en la superficie del agua los hace depredadores naturales de larvas de insectos.'
        ],
        reproductionTip: 'Depositan huevos adhesivos entre plantas de superficie como musgo de Java flotante. Los huevos eclosionan en 2 semanas. Los alevines son diminutos y necesitan infusorios o paramecio como primer alimento. La cría es moderadamente fácil.',
        careTip: 'Nano acuario de 20-30L con tapa ajustada (los killis saltan). Plantas flotantes para sombra son esenciales. Son tímidos con compañeros grandes – mejor en acuario de especie o con otros nano peces pacíficos como Boraras. Alimenta con alimento vivo pequeño.',
        habitatDetail: 'Originario de pequeños arroyos y charcos de Sierra Leona, Liberia y Guinea en África Occidental. Agua blanda (GH 1-8), ácida a neutra (pH 5.5-7.0), temperatura 22-26°C. Biotopo de charcos con hojas caídas y poca corriente.'
    },
    'pez-hacha': {
        hook: 'El Pez Hacha (Carnegiella strigata) es el ÚNICO pez de acuario que puede volar de verdad. A diferencia de los "peces voladores" marinos que planean, el Hacha bate sus aletas pectorales como alas, generando empuje activo. Puede volar distancias de hasta 1 metro sobre el agua para escapar de depredadores.',
        curiosities: [
            'Los músculos pectorales del Pez Hacha representan el 25% de su masa corporal – la mayor proporción de cualquier pez. Esta musculatura masiva impulsa sus "alas" pectorales durante el vuelo.',
            'Su cuerpo en forma de hacha (o quilla de barco) no es casual: la forma aerodinámica reduce la resistencia al emerger del agua y maximiza la distancia de vuelo.',
            'En la naturaleza, los Peces Hacha vuelan sobre la superficie para atrapar insectos en el aire. Son cazadores aéreos que interceptan moscas y mosquitos en vuelo desde abajo.'
        ],
        reproductionTip: 'La reproducción en cautividad es extremadamente rara. Los pocos éxitos documentados involucran agua muy blanda (GH 0-2), ácida (pH 5.0-5.5), lluvias simuladas y oscuridad. No es un proyecto para principiantes.',
        careTip: 'TAPA IMPRESCINDIBLE – los Peces Hacha saltan con la más mínima provocación (ruidos, movimientos bruscos, incluso moscas cerca del acuario). Grupo de 6+ en acuario alargado. Son exclusivamente de superficie – no compiten con peces de fondo.',
        habitatDetail: 'Habita en la superficie de arroyos forestales del Amazonas bajo dosel cerrado. Agua extremadamente blanda (GH 0-4), muy ácida (pH 4.5-6.5), temperatura 24-28°C. En el acuario: plantas flotantes abundantes, luz tenue, sin corriente superficial.'
    },
    'ciclido-limon': {
        hook: 'El Cíclido Limón (Labidochromis caeruleus) es uno de los cíclidos africanos más pacíficos y coloridos. Su amarillo eléctrico brillante con aletas bordeadas de negro lo hace parecer un pequeño sol nadando. Proviene del Lago Malawi, el noveno lago más grande del mundo.',
        curiosities: [
            'A pesar de llamarse "caeruleus" (azul en latín), la forma más popular es la amarilla. El nombre científico se basó en una población azul encontrada primero. Las poblaciones amarillas son las más comunes en el hobby.',
            'Los cíclidos del Lago Malawi son incubadores bucales: la hembra lleva los huevos en su boca durante 18-21 días sin comer. Los "egg spots" (puntos de huevo) en la aleta anal del macho estimulan a la hembra a recoger los huevos fecundados.',
            'El Lago Malawi alberga más de 800 especies de cíclidos, más que cualquier otro lago del mundo. El Limón es uno de los pocos lo suficientemente pacíficos para acuarios comunitarios africanos.'
        ],
        reproductionTip: 'La hembra incuba 10-30 huevos en su boca durante 3 semanas. NO la molestes durante este período ni la muevas de acuario. Cuando libera los alevines, son miniatures perfectas de los padres y ya pueden comer artemia recién eclosionada.',
        careTip: 'A diferencia de la mayoría de cíclidos africanos, el Limón es relativamente pacífico. Puede vivir en grupos de 1 macho y 3-4 hembras. Necesita agua dura y alcalina – NO uses agua blanda. Decora con muchas rocas formando cuevas.',
        habitatDetail: 'Endémico del Lago Malawi, África. Agua dura (GH 12-20), alcalina (pH 7.8-8.6), temperatura 24-28°C. Biotopo rocoso con piedras apiladas formando cuevas. No necesita plantas (pocas crecen en el Lago Malawi).'
    },
    'ciclido-limon-white': {
        hook: 'El Cíclido Limón White es la variante albina/leucística del Labidochromis caeruleus estándar. Su cuerpo blanco puro con ojos normales (no rojos) lo diferencia de un albino verdadero. Es una selección cromática lograda en granjas de cría europeas.',
        curiosities: [
            'El White no es un albino verdadero porque mantiene los ojos oscuros (pigmentación normal en los ojos). Técnicamente es "leucístico": tiene los receptores de melanina pero no los activa en la piel.',
            'Es significativamente más raro en el comercio que el Limón amarillo estándar. Su blanco puro lo hace especialmente llamativo en acuarios con fondo oscuro.',
            'Algunos White desarrollan un ligero tinte azulado o rosado bajo ciertas condiciones de luz y alimentación, lo que los hace aún más interesantes visualmente.'
        ],
        reproductionTip: 'Se reproduce exactamente como el Limón estándar (incubación bucal). Al cruzar White x Yellow, las crías serán generalmente amarillas (el gen amarillo suele ser dominante). Solo al cruzar White x White se obtiene 100% crías blancas.',
        careTip: 'Idéntico al Limón estándar en cuidados: agua dura y alcalina, rocas, grupo de 1 macho y 3-4 hembras. Su blanco puro requiere agua cristalina – cualquier turbidez se nota inmediatamente en sus escamas.',
        habitatDetail: 'Mismas condiciones del Lago Malawi: agua dura (GH 12-20), alcalina (pH 7.8-8.6), temperatura 24-28°C. Biotopo rocoso con abundantes cuevas y escondites.'
    },
    'chupa-algas-chino': {
        hook: 'El Chupa-Algas Chino (Gyrinocheilus aymonieri) es un caso de "identidad falsa" en el hobby: se vende como limpiador de algas, pero los adultos dejan de comer algas y se vuelven agresivos, llegando a adherirse a los costados de peces lentos para chupar su mucosidad protectora.',
        curiosities: [
            'De joven (3-5cm) es un excelente limpiador de algas. De adulto (15-25cm), se convierte en un pez territorial y potencialmente dañino que prefiere la mucosidad de otros peces sobre las algas. Este cambio de comportamiento sorprende a muchos acuaristas.',
            'Tiene un disco bucal especializado que le permite adherirse a superficies con fuerza similar a una ventosa. Esta adaptación, útil en ríos rápidos, la usa en acuarios para pegarse a peces grandes como Discos y Goldfish.',
            'La variedad "Golden" (amarilla) es la más común en tiendas. La forma salvaje es marrón-oliva con manchas oscuras, mucho menos atractiva comercialmente pero con el mismo comportamiento problemático.'
        ],
        reproductionTip: 'La reproducción en acuarios es extremadamente rara y no documentada de forma fiable. Los ejemplares comerciales provienen de granjas asiáticas donde se crían en estanques con hormonas.',
        careTip: 'Piénsalo dos veces antes de comprar. Si lo tienes, necesita acuario de 200L+ cuando adulto. NUNCA lo mezcles con peces lentos o planos (Discos, Goldfish, Escalares) – se pegará a ellos causando heridas. Solo con peces rápidos y robustos.',
        habitatDetail: 'Originario de ríos rápidos del sudeste asiático (Tailandia, Laos, Vietnam). Aguas bien oxigenadas con corriente fuerte y fondos rocosos. pH 6.0-8.0, GH 5-19, temperatura 24-28°C. Necesita corriente fuerte y mucho espacio.'
    }
};

