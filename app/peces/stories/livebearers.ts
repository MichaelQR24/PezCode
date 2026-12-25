import { BehindTheGlassStory } from './types';

const DISCLAIMER_TEXT = 'Relato recreado con fines educativos. Personajes ficticios y situaciones inspiradas en problemas plausibles de acuariofilia.';

export const livebearersStories: BehindTheGlassStory[] = [
  {
    id: 'guppy',
    fishTitle: 'Guppy',
    scientificName: 'Poecilia reticulata',
    category: 'Vivíparos',
    title: 'Una mañana aparecieron veinte',
    character: 'Marta, diseñadora gráfica y novata ilusionada en Madrid',
    perspective: 'first_person',
    narrativeTone: 'Fresco, dinámico y pedagógico',
    centralConflict: 'Sobrepoblación explosiva y estrés letal en hembras por proporción inadecuada de sexos en un acuario de sesenta litros.',
    twistOrDiscovery: 'Descubre que las hembras de Poecilia reticulata almacenan esperma en los pliegues oviductales (superfetación), pariendo camadas consecutivas durante meses sin necesidad de nuevos apareamientos, y que un macho insaciable puede agotar a una hembra solitaria hasta la muerte.',
    outcomeType: 'ongoing_adaptation',
    story: `Empecé con una pareja de guppys porque todo el mundo me decía que eran «los peces más fáciles del mundo». Él era un torbellino de aletas amarillas y motas negras con cola en abanico; ella, un ejemplar grisáceo, el doble de grande, con una discreta mancha oscura cerca de la aleta anal. Los acomodé en mi tanque plantado de sesenta litros y me senté a disfrutar de su supuesta sencillez.

El primer indicio de tormenta llegó a las tres semanas. El macho no dejaba de perseguir a la hembra ni un solo segundo: desplegaba su gonopodio —esa aleta anal modificada en órgano copulador— y la acorralaba contra los tallos de *Ambulia* con una insistencia obsesiva. La pobre hembra pasaba el día jadeando en la superficie, perdiendo color y negándose a comer. Antes de que pudiera encontrar una solución a aquel acoso conyugal, me desperté un sábado y descubrí el milagro y la pesadilla: entre las raíces flotantes nadaban veinte réplicas microscópicas, perfectamente formadas y con ojos como cabezas de alfiler.

Mi primera reacción fue de júbilo. Compré comida para alevines y cuidé a la prole. Pero el macho siguió acosando a la madre recién parida con el mismo frenesí. Desesperada, separé al macho a otro recipiente provisional. Para mi sorpresa mayúscula, un mes exacto después de retirar al macho, la hembra volvió a parir veinticinco alevines más. Y al mes siguiente, otros veinte.

Acudí a un criador veterano de poecílidos creyendo estar ante un caso de reproducción milagrosa. El criador sonrió con paciencia: «Bienvenida a la superfetación de los vivíparos, Marta». Las hembras de *Poecilia reticulata* poseen la capacidad fisiológica de almacenar espermatóforos viables en su tracto reproductivo durante varios meses, fertilizando sucesivas tandas de ovocitos a medida que maduran, sin necesidad de volver a ver a un macho. Además, mantener a una sola hembra con un macho genera un desgaste físico insostenible por estrés reproductivo: la regla de oro zoológica exige mantener siempre al menos dos o tres hembras por cada macho para diluir el cortejo constante.

Comprendí la magnitud del desafío biológico. No se trataba de comprar peces, sino de gestionar una demografía imparable. Adquirí un acuario adicional para separar sexos, mantuve una estricta proporción de un macho por cada tres hembras en el principal y regalé camadas a otros aficionados de mi asociación local. Los guppys son, en efecto, peces generosos con la vida, pero exigen que el cuidador asuma la responsabilidad de no convertir un acuario en una trampa de hacinamiento.`,
    behindTheStory: {
      biologicalContext: 'Poecilia reticulata es un poecílido ovovivíparo con desarrollo embrionario intraovárico. Las hembras poseen espermatecas que almacenan esperma viable hasta por 6-8 meses, permitiendo múltiples partos (cada 28-35 días) tras una única cópula. El cortejo del macho es continuo y mecánicamente insistente.',
      observableSignals: [
        'Mancha de gravidez (gravid spot) oscura y agrandada en la zona anal de la hembra.',
        'Acoso ininterrumpido del macho con despliegue del gonopodio hacia la abertura genital femenina.',
        'Hembra solitaria arrinconada en superficie con respiración acelerada por estrés cinético.',
        'Aparición periódica de camadas de 20 a 50 alevines autosuficientes de nado libre.'
      ],
      checklistFactors: [
        'Proporción estricta de sexos: mínimo 2 a 3 hembras por cada macho.',
        'Presencia abundante de plantas flotantes (Ceratophyllum demersum, Najas guadalupensis) como refugio de alevines.',
        'Agua de dureza media a alta (GH 8-20 dGH, pH 7.0-8.0); sufren en aguas ácidas y desmineralizadas.',
        'Plan previo de control poblacional (separación por sexos o cesión responsable de excedentes).'
      ],
      reasonableActions: [
        'Añadir más hembras adultas para dispersar el acoso del macho si la proporción es 1:1.',
        'Separar machos y hembras en acuarios distintos si se desea frenar la natalidad descontrolada.',
        'Alimentar a los alevines con nauplios de artemia recién eclosionados o microgusano para un desarrollo óseo recto.'
      ],
      errorsToAvoid: [
        'Mantener una pareja única (1 macho y 1 hembra) en tanques reducidos.',
        'Usar parideras plásticas flotantes durante días: generan un estrés agudo mortal para la madre.',
        'Desatender la calidad del agua ante la rápida acumulación de residuos de sucesivas camadas.'
      ],
      veterinaryNote: 'El agotamiento postparto combinado con acoso de machos predispone a infecciones bacterianas en el oviducto (vaginitis séptica) y prolapso genital. Si la hembra muestra protrusión roja en el ano o vientre comprimido en cuchillo, aislar en agua limpia salinizada suavemente (1 g/L sal no yodada).'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Poecilia reticulata', url: 'https://www.seriouslyfish.com/species/poecilia-reticulata/', scope: 'Biología reproductiva, superfetación y parámetros de dureza' },
      { name: 'FishBase - Poecilia reticulata', url: 'https://www.fishbase.se/summary/Poecilia-reticulata.html', scope: 'Distribución originaria en Sudamérica y el Caribe' }
    ]
  },
  {
    id: 'guppy-endler',
    fishTitle: 'Guppy Endler (Poecilia wingei)',
    scientificName: 'Poecilia wingei / Híbridos',
    category: 'Vivíparos',
    title: 'La herencia del lago de Campoma',
    character: 'Víctor, conservacionista y microbiólogo en Cuenca',
    perspective: 'third_person',
    narrativeTone: 'Rigorista, biológico e histórico',
    centralConflict: 'Hibridación accidental de una línea pura de Poecilia wingei (Clase N) con guppys comerciales, destruyendo la pureza fenotípica y etológica del pez silvestre.',
    twistOrDiscovery: 'Descubre que Poecilia wingei y Poecilia reticulata hibridan con extrema facilidad generando descendencia fértil que diluye los rasgos cromáticos metálicos y la conducta de no canibalismo filial propia del Endler silvestre.',
    outcomeType: 'learning_through_loss',
    story: `Víctor guardaba su urna de ochenta litros con el celo con que un museo custodia un manuscrito medieval. Allí habitaba una colonia de *Poecilia wingei* de línea pura, certificados bajo la clasificación Clase N: descendientes directos de los ejemplares recolectados por el Dr. John Endler en la Laguna de Campoma y Cumana, Venezuela. Los machos eran joyas diminutas de cuerpo esbelto, con barras negras aterciopeladas, manchas naranjas incandescentes y un destello verde esmeralda metálico que cambiaba según la incidencia de la luz.

A diferencia del guppy común doméstico (*Poecilia reticulata*), los Endler puros presentan una etología fascinante: los adultos prácticamente no depredan a sus propios recién nacidos, permitiendo que la colonia prospere en armonía dentro de un acuario densamente plantado sin necesidad de parideras ni trampas de cría.

El desastre ocurrió por un descuido de cuarentena. Un familiar de Víctor, con la mejor de las intenciones, le regaló dos hermosas hembras de guppy comercial de cola delta azul. Pensando que no pasaría nada por dejarlas temporalmente en el mismo tanque durante unos días, Víctor las introdujo. Para cuando las retiró dos semanas después, el daño genético ya era irreversible: los pequeños machos Endler habían fecundado a las recién llegadas y las hembras comerciales habían dejado descendencia mixta en el tanque.

Seis meses después, la colonia era irreconocible. Los jóvenes machos de la siguiente generación habían perdido la silueta estilizada y ágil de los peces venezolanos; sus colas se habían ensanchado en abanicos torpes que lastraban su velocidad, los patrones metálicos nítidos se difuminaron en manchas borrosas y, lo más doloroso para Víctor, los adultos comenzaron a perseguir y devorar vorazmente a los alevines recién nacidos, un comportamiento típico de las líneas de selección de *P. reticulata*.

Víctor asumió la lección con entereza científica. Aquella colonia ya no era *Poecilia wingei*, sino un híbrido Clase K (cruce doméstico). Tuvo que regalar el grupo completo a acuaristas principiantes que buscaban peces bonitos y reiniciar su acuario desde cero, adquiriendo una nueva cepa silvestre verificada. Aprendió que la conservación biológica en el acuario no tolera concesiones estéticas: mantener la pureza de una joya evolutiva exige aislarla de las tentaciones del cruce fácil.`,
    behindTheStory: {
      biologicalContext: 'Poecilia wingei es una especie independiente estrechamente emparentada con Poecilia reticulata descrita formally en 2005. Se diferencia por su menor tamaño, aletas caudales transparentes con espadas bífidas cortas, coloración estructural metálica fluorescente y una bajísima o nula tasa de canibalismo filial en colonias bien alimentadas.',
      observableSignals: [
        'Presencia de espadas dobles cortas y transparentes en machos puros (no velos anchos).',
        'Colores metálicos verdes, negros y naranjas en placas delimitadas sobre el flanco.',
        'Convivencia pacífica entre adultos y alevines recién nacidos entre la vegetación.',
        'Aparición de aletas caudales anchas o pérdida del brillo verde en caso de hibridación.'
      ],
      checklistFactors: [
        'Aislamiento estricto de cualquier ejemplar hembra o macho de Poecilia reticulata.',
        'Mantenimiento en colonia monoespecífica con vegetación densa (musgos, helechos de Java).',
        'Parámetros adecuados: agua dura a muy dura (GH 12-25 dGH, pH 7.5-8.2).',
        'Dieta rica en componentes vegetales y microalgas complementada con microfauna viva.'
      ],
      reasonableActions: [
        'Adquirir ejemplares con trazabilidad documentada (Clase N) si se busca preservar la cepa silvestre.',
        'Mantener el tanque con densa masa de musgo de Java para favorecer el refugio microbiano.',
        'Identificar a tiempo hembras infiltradas para evitar la contaminación genética de la colonia.'
      ],
      errorsToAvoid: [
        'Mezclar guppys comunes y endlers en el mismo tanque si se pretende reproducir.',
        'Utilizar agua excesivamente blanda o ácida que debilita el sistema inmunitario de los vivíparos.',
        'Vender o ceder híbridos bajo la denominación falsa de "Endler puro silvestre".'
      ],
      veterinaryNote: 'Los cruces indiscriminados pueden generar taras esqueléticas (escoliosis, cifosis) en generaciones avanzadas debido a la incompatibilidad en la tasa de osificación y consanguinidad cerrada. Mantener un control genealógico previene malformaciones de la columna vertebral.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Poecilia wingei', url: 'https://www.seriouslyfish.com/species/poecilia-wingei/', scope: 'Taxonomía, distinción con P. reticulata y conservación' },
      { name: 'Zootaxa - Description of Poecilia wingei (Poeser et al., 2005)', url: 'https://www.mapress.com/zootaxa/', scope: 'Descripción científica formal de la especie' }
    ]
  },
  {
    id: 'guppy-mosaico',
    fishTitle: 'Guppy Mosaico',
    scientificName: 'Poecilia reticulata var. Mosaic',
    category: 'Vivíparos',
    title: 'El mosaico y la gota de salmuera',
    character: 'Sergio, criador aficionado de líneas de concurso en Tarragona',
    perspective: 'first_person',
    narrativeTone: 'Técnico, perseverante y riguroso',
    centralConflict: 'Erosión de la aleta caudal y hundimiento de la columna vertebral en una línea de guppys Mosaico mantenida en agua blanda tratada con ósmosis.',
    twistOrDiscovery: 'Descubre que los guppys de selección morfológica avanzada con aletas delta sobredimensionadas sufren estrés osmótico agudo si se mantienen en aguas desmineralizadas, requiriendo durezas elevadas y sales minerales para mantener el turgor celular y la salud dérmica.',
    outcomeType: 'success',
    story: `Había dedicado dos años de selección minuciosa a fijar el patrón de mi línea de Guppy Mosaico. Sus aletas caudales se desplegaban en abanicos delta de cincuenta grados, decoradas con una red intrincada de líneas negras y azules sobre fondo carmín que recordaba las vidrieras de una catedral gótica. Eran ejemplares de exposición, mimados con papillas caseras de espirulina y eclosiones diarias de artemia salina.

Mi error nació de un exceso de celo. Obsesionado con mantener el agua cristalina y libre de nitratos, comencé a utilizar agua pura de ósmosis inversa, remineralizada muy tímidamente hasta alcanzar apenas cuatro grados de dureza alemana (GH) y un pH de 6.6, las mismas condiciones en las que mantenía mis tetras amazónicos.

Al principio, los machos lucían bien. Pero al cumplir los siete meses, los problemas aparecieron en cadena. Los bordes de los mosaicos caudales perdieron su perfil nítido: pequeñas muescas transparentes comenzaron a desgarrar la tela entre los radios. Al cabo de dos semanas, tres de los machos más espectaculares comenzaron a nadar con una curvatura anómala en el pedúnculo caudal, doblando el lomo hacia abajo como si el peso de la aleta quebrara su espina dorsal.

Consulté a un juez de concursos de la Federación Española de Vivíparos. Su diagnóstico fue fulminante: «Sergio, estás ahogando a tus guppys en agua vacía». *Poecilia reticulata* es una especie fisiológicamente configurada para hábitats de aguas ricas en iones de calcio y magnesio. En agua blanda o ácida, el pez debe gastar una cantidad desproporcionada de energía metabólica mediante las células de cloruro de sus branquias para evitar perder sales internas por difusión pasiva hacia el medio hipoosmótico. Este estrés osmótico crónico desmineraliza la matriz ósea, provoca curvaturas vertebrales irreversibles y adelgaza la mucosa dérmica, dejando las delicadas membranas caudales a merced de bacterias oportunistas.

Cambié la química del tanque de forma gradual a lo largo de diez días. Reincorporé sales minerales específicas para vivíparos hasta elevar el GH a catorce grados y el pH a 7.6, y agregué una pizca controlada de sal marina natural no yodada (un gramo por cada cinco litros) para apoyar la osmorregulación.

Los desgarros de las aletas se cerraron en tres semanas, formando un borde regenerativo limpio y transparente que luego recuperó el pigmento mosaico. Aunque los machos con deformidad vertebral no pudieron recuperar la rectitud ósea, las siguientes generaciones crecieron con espinas robustas y aletas firmes como velas al viento. La pureza del agua no se mide por la ausencia de minerales, sino por la presencia exacta de lo que la especie necesita para vivir.`,
    behindTheStory: {
      biologicalContext: 'Poecilia reticulata posee adaptaciones osmorreguladoras para aguas duras y ricas en minerales disueltos (calcio, magnesio, carbonatos). En aguas blandas y ácidas (GH <6 dGH, pH <7.0), la osmorregulación se vuelve energéticamente ineficiente, causando pérdida de minerales óseos, deformidades espinales (escoliosis inducida) y necrosis marginal de las aletas.',
      observableSignals: [
        'Desgarros espontáneos y deshilachamiento en los bordes de la aleta caudal (fin rot osmótico).',
        'Curvatura progresiva de la columna vertebral (aspecto de lomo caído en ángulo agudo).',
        'Nado oscilante de lado a lado con aleta dorsal plegada.',
        'Regeneración rápida de bordes de aleta al elevar la mineralización y el pH.'
      ],
      checklistFactors: [
        'Dureza total (GH) entre 12 y 20 dGH; dureza de carbonatos (KH) entre 6 y 10 dKH.',
        'pH alcalino estable entre 7.2 y 8.0.',
        'Aporte nutricional de calcio y oligoelementos a través de alimentos de calidad.',
        'Uso opcional de sal marina sin aditivos (1-2 g/L) como profiláctico y tónico osmótico.'
      ],
      reasonableActions: [
        'Remineralizar el agua de ósmosis con sales equilibradas específicas para peces de aguas duras.',
        'Aumentar la dureza de forma muy progresiva (no más de 2 dGH por día) para evitar shock osmótico inverso.',
        'Revisar la dieta para asegurar aporte de vitamina D3 y minerales biodisponibles.'
      ],
      errorsToAvoid: [
        'Mantener guppys de selección en acuarios plantados con agua blanda ácida apta para carácidos.',
        'Usar carbón activo o resinas descalcificadoras que retiren calcio del agua de vivíparos.',
        'Medicar con antibióticos agresivos desgarros causados por deficiencia osmótica sin corregir el agua.'
      ],
      veterinaryNote: 'Las curvaturas de columna por desmineralización son estructurales y no se revierten una vez osificada la deformidad. El tratamiento correctivo de dureza y salinidad detiene el avance en el individuo y asegura que las crías se desarrollen con esqueletos sanos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Poecilia reticulata', url: 'https://www.seriouslyfish.com/species/poecilia-reticulata/', scope: 'Requisitos osmóticos, química del agua y dureza mineral' },
      { name: 'Journal of Comparative Physiology - Osmoregulation in Poeciliid Fishes', url: 'https://link.springer.com/journal/360', scope: 'Mecanismos de bombeo de iones branquiales en aguas duras' }
    ]
  },
  {
    id: 'molly',
    fishTitle: 'Molly',
    scientificName: 'Poecilia sphenops',
    category: 'Vivíparos',
    title: 'El alga verde y el carbonato',
    character: 'Patricia, bióloga marina y aficionada al biotopo salobre en Cádiz',
    perspective: 'third_person',
    narrativeTone: 'Científico, riguroso y ecológico',
    centralConflict: 'Mantenimiento de Poecilia sphenops en un acuario de aguas blandas y ácidas, provocando inapetencia, decaimiento y vulnerabilidad ante parásitos cutáneos.',
    twistOrDiscovery: 'Descubre que los mollys son peces eurihalinos originarios de estuarios costeros y arroyos cársticos muy mineralizados, con un sistema digestivo adaptado al consumo constante de algas verdes y una dependencia fisiológica de carbonatos y salinidad moderada.',
    outcomeType: 'success',
    story: `Patricia conocía bien la fauna de las marismas costeras, pero cuando montó su primer acuario tropical doméstico en su piso de Cádiz cometió el error común de generalizar los cuidados de agua dulce. Había introducido un grupo de seis ejemplares de *Poecilia sphenops* en un tanque plantado de ciento cincuenta litros con agua de lluvia filtrada, pH de 6.5 y sustrato ácido diseñado para gambas Caridina.

A las tres semanas, los mollys parecían sombras deprimidas. Sus cuerpos rechonchos y vigorosos se mostraban delgados y apáticos; en lugar de picotear con avidez las piedras como hacían al principio, los peces se mantenían suspendidos en la corriente del filtro, meciéndose de lado a lado en un nado torpe y bamboleante. En la piel de dos hembras comenzaron a formarse tenues velos grisáceos causados por parásitos protozoarios oportunistas.

Patricia detuvo su rutina y revisó la distribución natural de la especie. *Poecilia sphenops* no procede de las cuencas ácidas del Amazonas profundo, sino de las llanuras costeras, desembocaduras fluviales y arroyos sobre roca caliza de Centroamérica y el norte de Sudamérica. Son organismos típicamente eurihalinos, dotados de una capacidad sobresaliente para tolerar transiciones desde agua dulce dura hasta condiciones salobres e incluso marinas. En un agua desprovista de sales de calcio, magnesio y sodio, el epitelio branquial del molly colapsa por pérdida iónica masiva, impidiéndole absorber nutrientes y segregando un moco espeso que lo ahoga lentamente.

Además, su anatomía digestiva —un intestino alargado que supera varias veces la longitud corporal— está diseñada para la digestión continua de algas filamentosas verdes, diatomeas y detritos vegetales que prosperan en aguas alcalinas y soleadas. En un acuario sin algas y con agua ácida, su flora bacteriana entérica degenera con rapidez.

Patricia aplicó un plan de choque. Retiró el sustrato ácido y colocó arena coralina triturada mezclada con grava de río. Añadió sales de agua marina sintética hasta fijar una densidad suave de 1.003 y elevó el pH a 7.8 con una dureza de dieciséis grados alemanes. Para la alimentación, suspendió los pellets puramente cárnicos y ofreció espirulina en polvo deshidratada sobre piedras junto con calabacín blanqueado.

El cambio fue rotundo. En cuarenta y ocho horas, el balanceo cesó por completo. Los mollys recobraron su porte arrogante, abrieron sus aletas dorsales y comenzaron a raspar con entusiasmo las algas adheridas a las rocas. Patricia corroboró que un pez de estuario nunca puede florecer en la fragilidad de un agua destilada.`,
    behindTheStory: {
      biologicalContext: 'Poecilia sphenops es un pez eurihalino con extraordinaria plasticidad osmótica, adaptado a arroyos calcáreos y zonas de marisma con alta concentración mineral. Presenta adaptaciones herbívoras/detritívoras estrictas con un intestino muy largo que requiere fibra vegetal y algas para evitar impactaciones digestivas.',
      observableSignals: [
        'Nado oscilante en el sitio ("shimmies" o bamboleo) por disfunción osmorreguladora y colapso muscular.',
        'Aparición de velos lechosos en la epidermis por sobreproducción de moco dérmico defensivo.',
        'Heces filamentosas blancas y vientre hundido por disbiosis entérica.',
        'Recuperación inmediata de la energía motora al añadir sales minerales o sal marina.'
      ],
      checklistFactors: [
        'Agua dura a muy dura (GH 15-30 dGH, KH 8-15 dKH) y pH alcalino (7.5 a 8.5).',
        'La adición de sal marina (1 a 3 gramos por litro o condiciones salobres) previene afecciones crónicas.',
        'Dieta con al menos un setenta por ciento de aporte vegetal (spirulina, algas, espinaca hervida).',
        'Temperatura cálida entre 24°C y 28°C: son muy sensibles al agua fría.'
      ],
      reasonableActions: [
        'Añadir sales reconstituyentes o conchuela triturada para tamponar el pH por encima de 7.5.',
        'Incorporar sal marina no yodada gradualmente en los cambios de agua.',
        'Ofrecer suplementos vegetales diarios para saciar su instinto pastador.'
      ],
      errorsToAvoid: [
        'Mantener mollys en aguas ácidas o blandas de biotopo amazónico.',
        'Alimentar exclusivamente con comida rica en proteína animal (artemia o larva roja diaria).',
        'Exponer a los peces a corrientes de agua fría durante los cambios parciales.'
      ],
      veterinaryNote: 'El bamboleo de los mollys ("molly shimmies") no es una enfermedad infecciosa en sí misma, sino un síntoma neurológico-muscular de fallo osmótico provocado por agua fría o deficiente en electrolitos. Corregir temperatura y salinidad revierte el cuadro en estadios iniciales sin necesidad de antibióticos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'FishBase - Poecilia sphenops', url: 'https://www.fishbase.se/summary/Poecilia-sphenops.html', scope: 'Plasticidad halina, ecología estuarina y distribución' },
      { name: 'Seriously Fish - Poecilia sphenops', url: 'https://www.seriouslyfish.com/species/poecilia-sphenops/', scope: 'Requerimientos de dureza, salinidad y dieta herbívora' }
    ]
  },
  {
    id: 'molly-negro',
    fishTitle: 'Black Molly',
    scientificName: 'Poecilia sphenops var. Black',
    category: 'Vivíparos',
    title: 'El balanceo en la corriente',
    character: 'Fernando, prejubilado y observador incansable en Logroño',
    perspective: 'in_media_res',
    narrativeTone: 'Intenso, analítico y terapéutico',
    centralConflict: 'Aparición del síndrome del bamboleo ("shimmies") y hongos algodonosos en un cardumen de Black Molly tras un cambio de agua masivo con agua desmineralizada.',
    twistOrDiscovery: 'Comprende que la variedad melánica Black Molly es hipersensible a las bajadas repentinas de dureza mineral y temperatura, y que la adición controlada de sal marina natural repara la presión osmótica de inmediato.',
    outcomeType: 'success',
    story: `Los cuatro Black Molly parecían estatuas oscuras que temblaban sobre sus propias sombras. Sus cuerpos, de un negro azabache absoluto y aterciopelado que no reflejaba la luz, no avanzaban: permanecían clavados en mitad de la columna de agua, realizando un movimiento ondulatorio de balanceo lateral espasmódico, como si nadaran contra un vendaval invisible que los paralizaba. Para colmo de males, en el borde superior de la aleta caudal del macho dominante brotaba un penacho algodonoso blanquecino de *Saprolegnia*.

Fernando se llevó las manos a la cabeza. El día anterior había realizado un cambio del cincuenta por ciento del agua de su acuario de cien litros, utilizando agua osmotizada fría sin acondicionar con sales minerales, convencido de que cuanto más "pura" fuera el agua, mejor vivirían sus peces.

Corrió a su manual de patología ictícola y leyó una descripción que coincidía al milímetro con lo que veía a través del cristal: «El balanceo de los mollys (molly shimmies) es un fallo en el control neuromuscular osmorregulador. Los mollys negros, fruto de intensas fijaciones genéticas de melanismo, han heredado una permeabilidad branquial que exige concentraciones muy elevadas de iones disueltos. Si el agua se desmineraliza o la temperatura cae bruscamente, el pez pierde electrolitos esenciales más rápido de lo que sus células pueden absorberlos, lo que bloquea la contracción coordinada de los miómeros musculares».

Fernando no perdió un minuto en lamentaciones. Actuó con precisión quirúrgica. Primero, elevó la temperatura del acuario de veintiún a veintiséis grados mediante el termostato digital. A continuación, disolvió trescientos gramos de sal marina pura sin yodo ni antiapelmazantes en un cubo con agua del propio acuario y la vertió lentamente a lo largo de cuatro horas, logrando una concentración de tres gramos por litro. Por último, colocó una bolsa de malla con carbonato de calcio y dolomita en el interior del filtro para asegurar una liberación continua de calcio y magnesio.

Hacia la medianoche, el equilibrio osmótico quedó restablecido. Los cuatro peces cesaron su temblor. El macho dominante relajó las aletas, estiró el pedúnculo y reanudó su nado firme y señorial por el frente del tanque. Con el apoyo de la sal marina, el hongo en la cola se desprendió limpiamente a las cuarenta y ocho horas sin necesidad de antimicóticos agresivos. Fernando contempló a sus peces recuperados con la certeza de que la sal mineral en esta especie no es un añadido opcional, sino el fundamento químico de su estabilidad celular.`,
    behindTheStory: {
      biologicalContext: 'La variedad melanotípica (Black Molly) de Poecilia sphenops presenta una elevada demanda fisiológica de iones sodio, calcio y magnesio. El estrés provocado por agua fría (<23°C) o desmineralizada altera el potencial de membrana celular, provocando contracciones musculares asincrónicas conocidas universalmente como "shimmies".',
      observableSignals: [
        'Oscilación rítmica del cuerpo de izquierda a derecha sin desplazamiento frontal eficaz.',
        'Aletas plegadas contra el cuerpo y aspecto general rígido.',
        'Vulnerabilidad acelerada a infecciones micóticas secundarias (Saprolegnia) en piel desmineralizada.',
        'Recuperación casi inmediata tras la adición de sal marina y calor.'
      ],
      checklistFactors: [
        'Temperatura estable entre 25°C y 28°C (nunca por debajo de 24°C).',
        'Dureza del agua elevada: GH no inferior a 15 dGH, KH superior a 8 dKH.',
        'Salinidad terapéutica o preventiva recomendada: 2 a 3 gramos de sal marina pura por litro.',
        'pH alcalino permanente entre 7.5 y 8.2.'
      ],
      reasonableActions: [
        'Dosificar sal marina natural disuelta previamente de forma lenta durante varias horas.',
        'Restablecer la temperatura adecuada mediante calentadores fiables.',
        'Añadir sustrato calcáreo o dolomita para evitar caídas imprevistas de carbonatos.'
      ],
      errorsToAvoid: [
        'Usar agua de ósmosis pura sin remineralizar en acuarios de Black Molly.',
        'Confundir el balanceo neuromuscular con infecciones bacterianas internas y medicar sin medir dureza.',
        'Realizar cambios masivos de agua con agua fría directamente del grifo.'
      ],
      veterinaryNote: 'La sal marina actúa restaurando el equilibrio de presión osmótica y deshidratando microorganismos patógenos fúngicos. Si el pez no responde al tratamiento osmótico tras 48 horas en agua cálida y salinizada, debe sospecharse de una afección parasitaria sistémica.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Poecilia sphenops', url: 'https://www.seriouslyfish.com/species/poecilia-sphenops/', scope: 'Sensibilidad osmótica de la variedad Black Molly y temperatura' },
      { name: 'Aquarium Science - Molly Disease and Shimmies', url: 'https://aquariumscience.org/', scope: 'Fisiopatología del balanceo neuromuscular y terapia salina' }
    ]
  },
  {
    id: 'swordtail',
    fishTitle: 'Pez Cola de Espada',
    scientificName: 'Xiphophorus hellerii',
    category: 'Vivíparos',
    title: 'La espada del macho alfa',
    character: 'Guillermo, estudiante de veterinaria en Cáceres',
    perspective: 'first_person',
    narrativeTone: 'Observador, riguroso y evolutivo',
    centralConflict: 'Rivalidad feroz entre dos machos de cola de espada en un acuario de sesenta litros y la transformación fenotípica tardía de un ejemplar que parecía hembra.',
    twistOrDiscovery: 'Descubre el fenómeno de los "machos tardíos" en Xiphophorus hellerii: ejemplares que retrasan la diferenciación sexual del gonopodio y la espada caudal, pareciendo hembras durante meses para evitar la agresión del macho dominante antes de transformarse en competidores formidables.',
    outcomeType: 'success',
    story: `Adquirí lo que creía con certeza que era un trío armónico de peces cola de espada (*Xiphophorus hellerii*): un macho de un rojo brillante con una espada caudal negra y verde de cuatro centímetros que parecía una aguja medieval, y dos hembras rechonchas y discretas sin prolongación caudal alguna. Los alojé en mi primer acuario de sesenta litros, confiando en que el espacio bastaría para su convivencia pacífica.

El macho alfa, al que apodé Cortés, era el amo y señor del tanque. Patrullaba de punta a punta con su espada erguida, cortejando a las dos hembras con rápidos movimientos de retroceso y despliegues espectaculares de su aleta dorsal. Sin embargo, al cabo de cuatro meses, la más grande de las supuestas hembras comenzó a experimentar una metamorfosis desconcertante.

Su aleta anal, hasta entonces redondeada y triangular como la de cualquier hembra fecunda, comenzó a engrosarse y estirarse hacia atrás hasta convertirse en un gonopodio funcional. Simultáneamente, los radios inferiores de su aleta caudal empezaron a alargarse de manera vertiginosa, brotando una espada recta y afilada. En menos de cinco semanas, mi "hembra pacífica" se había transformado en un macho colosal, incluso más corpulento que Cortés.

Lo que siguió fue una guerra territorial sin tregua. En solo sesenta centímetros de cristal, los dos machos no tenían espacio para establecer distancias de seguridad. Se embestían de costado, desplegando sus aletas dorsales como estandartes y golpeándose con el pedúnculo caudal con una furia implacable. Cortés acabó arrinconado contra el tubo de aspiración del filtro, con la espada rota a la mitad y marcas de mordiscos en el lomo.

Me sumergí en la literatura sobre genética de poecílidos y descubrí la fascinante estrategia evolutiva de los machos tardíos. En *Xiphophorus hellerii*, la maduración sexual no ocurre a una edad fija: existen machos tempranos que desarrollan su gonopodio a los pocos meses con tamaño corporal reducido, y machos tardíos que posponen la masculinización externa, creciendo con aspecto de hembra para forrajear sin ser atacados por el dominante hasta alcanzar un porte masivo que les permite desafiar la jerarquía.

Comprendí que el error no era de los peces, sino de mi urna. Un pez que supera los doce centímetros y alcanza velocidades de esprint sobresalientes no puede dirimir jerarquías en sesenta litros. Trasladé al grupo a un acuario de doscientos litros y un metro y veinte de frontal, densamente plantado con macizos de *Vallisneria*. Con espacio para huir y romper la línea visual, ambos machos delimitaron sus propios territorios en extremos opuestos del tanque, conviviendo con cinco hembras en un equilibrio imponente. La biología no cambia sus reglas por nuestras limitaciones de espacio.`,
    behindTheStory: {
      biologicalContext: 'Xiphophorus hellerii exhibe polimorfismo genético en la edad de maduración sexual regulado por el locus P del cromosoma Y. Los "machos tardíos" crecen durante periodos prolongados con morfología indistinguible de una hembra antes de desarrollar el gonopodio y la espada caudal, alcanzando mayor tamaño que los machos precoces.',
      observableSignals: [
        'Engrosamiento y alargamiento gradual de la aleta anal en ejemplares previamente catalogados como hembras.',
        'Crecimiento acelerado de la espada en los radios caudales inferiores en individuos de gran tamaño.',
        'Combates de dominancia frontal y lateral entre machos adultos con aletas dorsales erectas.',
        'Macho subordinado arrinconado en esquinas con aletas dañadas por falta de espacio de fuga.'
      ],
      checklistFactors: [
        'Acuarios con longitud frontal mínima de 100-120 cm (volumen mínimo de 150-200 litros).',
        'Mantener o un único macho por acuario o grupos de 3 o más machos con muchas hembras para dispersar la agresión.',
        'Proporción mínima de 3 hembras por cada macho presente.',
        'Tapa segura e infranqueable: son extraordinarios saltadores cuando compiten o huyen.'
      ],
      reasonableActions: [
        'Aislar temporalmente al macho herido en una paridera amplia o tanque enfermería hasta que cicatrice.',
        'Aumentar la masa vegetal con plantas altas que corten el contacto visual en el centro del tanque.',
        'Migrar la población a un acuario de mayor longitud si se detectan dos machos adultos en pugna.'
      ],
      errorsToAvoid: [
        'Mantener exactamente 2 machos en acuarios pequeños (<100 litros): el dominante acosará al sumiso hasta matarlo.',
        'Confundir un macho tardío en desarrollo con una hembra preñada.',
        'Mantener la urna destapada: la espada y la hidrodinámica facilitan saltos fuera del acuario.'
      ],
      veterinaryNote: 'Las heridas producidas por embestidas entre machos de xipho suelen infectarse por bacterias oportunistas (Aeromonas). Aplicar acondicionador con aloe y extractos botánicos desinfectantes; si hay hemorragia subcutánea, utilizar baños antisépticos en tanque separado.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Xiphophorus hellerii', url: 'https://www.seriouslyfish.com/species/xiphophorus-hellerii/', scope: 'Diferenciación sexual tardía, agresión territorial y dimensiones del acuario' },
      { name: 'FishBase - Xiphophorus hellerii', url: 'https://www.fishbase.se/summary/Xiphophorus-hellerii.html', scope: 'Distribución en México y Centroamérica y biometría' }
    ]
  },
  {
    id: 'espada-kohaku',
    fishTitle: 'Pez Espada Kohaku / Koi',
    scientificName: 'Xiphophorus hellerii var. Kohaku',
    category: 'Vivíparos',
    title: 'El blanco y rojo de Nishikigoi',
    character: 'Inés, genetista y acuicultora aficionada en Valencia',
    perspective: 'third_person',
    narrativeTone: 'Meticuloso, estético y selectivo',
    centralConflict: 'Pérdida de la intensidad del rojo carmín y opacidad en las zonas blancas translúcidas en una línea selecta de cola de espada variedad Kohaku.',
    twistOrDiscovery: 'Descubre que la variedad Kohaku (patrón Koi) requiere un aporte continuado de carotenoides naturales (astaxantina) en la dieta para alimentar los eritróforos, combinado con agua mineralizada limpia y sin excesos de amonio que oxiden la translucidez dérmica.',
    outcomeType: 'success',
    story: `Inés contemplaba su acuario de ciento ochenta litros con la mirada exigente de quien comprende las leyes de Mendel. Su cardumen de cola de espada variedad Kohaku —también conocidos como xiphos Koi— era el fruto de cuatro generaciones de cruces selectivos. Estos peces son una maravilla de la selección ornamental: un cuerpo blanco lechoso o semitraslúcido contrastado con manchas de un rojo bermellón ardiente en la cabeza y el pedúnculo caudal, que evocan con asombrosa fidelidad las carpas Nishikigoi de los estanques japoneses.

Sin embargo, a finales de primavera, la belleza de la línea comenzó a apagarse de forma alarmante. El rojo brillante que cubría el morro de los machos derivó hacia un anaranjado descolorido, casi amarillento, mientras que las zonas blancas perdieron su nitidez cristalina, adquiriendo un tono grisáceo y lechoso deslucido.

Inés descartó de inmediato cualquier infección parasitaria: los peces comían con vigor y las aletas estaban íntegras. El problema residía en dos factores conjugados: la nutrición cromática y la química de la filtración.

Por un lado, los peces no pueden sintetizar carotenoides *de novo*; los pigmentos rojos de los eritróforos dependen de la absorción intestinal continuada de astaxantina, cantaxantina y betacaroteno presentes en crustáceos de agua dulce y microalgas específicas. Al haber alimentado al grupo durante meses con escamas comerciales genéricas ricas en cereales pero deficientes en pigmentos naturales frescos, las reservas celulares de los cromatóforos se agotaron.

Por otro lado, Inés descubrió que el filtro biológico estaba saturado: los nitratos habían escalado por encima de cincuenta miligramos por litro. Los vivíparos ornamentales de libreas claras son especialmente propensos a manifestar estrés dérmico en presencia de concentraciones elevadas de compuestos nitrogenados, provocando una respuesta mucosa defensiva que opaca la epidermis y destruye la translucidez natural del patrón Kohaku.

Inés corrigió la situación con método científico. Realizó cambios parciales de agua semanales del treinta por ciento hasta situar los nitratos en diez miligramos por litro y reajustó la dureza en catorce grados alemanes. Formuló una papilla casera a base de espirulina fresca, pulpa de pimiento rojo escaldado, nauplios de artemia salina y microgránulos enriquecidos con astaxantina natural.

El renacer cromático en un mes fue espectacular. El rojo bermellón regresó a las cabezas de los xiphos con una intensidad casi incandescente, recortándose sobre un blanco nacarado limpio como la porcelana. Inés sonrió satisfecha: la genética establece el diseño, pero es el acuarista quien aporta la tinta a través de la nutrición y la pureza del agua.`,
    behindTheStory: {
      biologicalContext: 'La variedad Kohaku de Xiphophorus hellerii es una mutación hipomelanística con preservación selectiva de eritróforos concentrados en placas. La fijación del pigmento carotenoide requiere precursores dietéticos ricos en astaxantina y una calidad de agua con baja carga orgánica para evitar la hiperplasia mucosa que enturbia las zonas despigmentadas.',
      observableSignals: [
        'Decoloración del patrón rojo intenso hacia tonos anaranjados pálidos o amarillentos.',
        'Opacidad grisácea o lechosa sobre las áreas blancas translúcidas del cuerpo.',
        'Pérdida de contraste entre las manchas de color y el fondo corporal.',
        'Recuperación progresiva del color rojo en 3-4 semanas tras enriquecer la dieta con carotenoides.'
      ],
      checklistFactors: [
        'Alimentación suplementada con astaxantina natural, espirulina y pequeños crustáceos (Artemia, Cyclops).',
        'Nivel de nitratos bajo (< 15-20 mg/L) mediante cambios de agua regulares y filtración eficiente.',
        'Agua dura y alcalina: pH 7.5-8.2 y dureza superior a 12 dGH.',
        'Iluminación balanceada de espectro completo (6500K) que resalte los contrastes naturales.'
      ],
      reasonableActions: [
        'Incorporar alimentos congelados o secos específicos para realce de color con astaxantina de origen algal.',
        'Incrementar la frecuencia de cambios parciales para mantener los nitratos en mínimos.',
        'Comprobar periódicamente que no haya machos agresivos que provoquen estrés cromático en los dominados.'
      ],
      errorsToAvoid: [
        'Utilizar alimentos secos viejos que hayan perdido sus vitaminas y pigmentos por oxidación.',
        'Mantener la variedad Kohaku en aguas ácidas o con materia orgánica acumulada en el sustrato.',
        'Descuidar la selección: descartar ejemplares con manchas negras indeseadas para mantener la línea limpia.'
      ],
      veterinaryNote: 'El oscurecimiento sucio o melanosis difusa en variedades desprovistas de melanina puede ser consecuencia de intoxicación subclínica por nitritos o amonio. Realizar análisis exhaustivo de parámetros nitrogenados ante cambios de tonalidad súbitos.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Xiphophorus hellerii', url: 'https://www.seriouslyfish.com/species/xiphophorus-hellerii/', scope: 'Variedades de color, genética de vivíparos y parámetros' },
      { name: 'Aquaculture Research - Dietary Astaxanthin in Ornamental Fish Pigmentation', url: 'https://onlinelibrary.wiley.com/journal/13652109', scope: 'Metabolismo de carotenoides en eritróforos de peces tropicales' }
    ]
  },
  {
    id: 'platy',
    fishTitle: 'Platy',
    scientificName: 'Xiphophorus maculatus',
    category: 'Vivíparos',
    title: 'El mordisco vegetal',
    character: 'Javier, cocinero y aficionado a la botánica acuática en Burgos',
    perspective: 'first_person',
    narrativeTone: 'Cotidiano, gastronómico y revelador',
    centralConflict: 'Impactación intestinal recurrente y prolapso anal en platies alimentados exclusivamente con alimentos proteicos secos.',
    twistOrDiscovery: 'Descubre que Xiphophorus maculatus es un forrajeador micrófago que en la naturaleza pasa el día raspando aufwuchs y algas filamentosas, requiriendo un aporte masivo de fibra vegetal soluble e insoluble para mantener la peristalsis intestinal.',
    outcomeType: 'success',
    story: `Como cocinero profesional, paso el día midiendo equilibrios entre grasas, proteínas y fibras en los platos de mis clientes. Por eso, el bochorno que sentí cuando descubrí lo que le estaba haciendo a mis platies (*Xiphophorus maculatus*) fue monumental. Mantenía ocho ejemplares de diversos colores en mi acuario de ochenta litros: peces pacíficos, de cuerpo compacto y aletas cortas que convivían sin el menor problema con mis caracoles y plantas.

Mi error estuvo en la despensa. Con la intención de darles "lo mejor", les compraba botes de comida en escamas ultraproteica elaborada con harinas de pescado y camarón, además de suministrarles larva roja de mosquito liofilizada dos veces por semana. En mi cabeza de cocinero, la proteína pura era sinónimo de vigor y energía.

A los pocos meses, la factura biológica llegó a la mesa del acuario. Tres de las hembras más gorditas comenzaron a exhibir un abdomen desproporcionadamente hinchado, pero no con la forma suave de la gravidez ovovivípara, sino con una rigidez globosa que les impedía descender al fondo con normalidad. Pasaban horas suspendidas cerca de la superficie, haciendo esfuerzos visibles para defecar cordones blancos, transparentes y mucosos. Una de ellas desarrolló una pequeña protrusión rosada en el orificio anal: un principio de prolapso rectal.

Llamé a un amigo biólogo que solía visitarme en el restaurante. Cuando le conté la dieta de mis peces, soltó una carcajada amistosa: «Javier, les estás dando chuletones diarios a unos animales que están diseñados para comer ensalada de algas».

Los platies son habitantes de lagunas, marismas y aguas tranquilas de Centroamérica donde pasan más del sesenta por ciento de sus horas de vigilia mordisqueando el biofilm que recubre las hojas y las piedras: consumen microalgas filamentosas, perifiton, diatomeas y fragmentos de hojas tiernas en descomposición, ingiriendo apenas pequeñas cantidades accidentales de larvas microscópicas. Su tracto gastrointestinal no posee un estómago verdadero con jugos gástricos muy ácidos; es un conducto largo y enrollado que depende de la fibra continua para generar peristalsis y evitar fermentaciones bacterianas putrefactas.

Cambié el menú de raíz esa misma noche. Sometí a los enfermos a un ayuno de cuarenta y ocho horas. Al tercer día, preparé calabacín y guisantes verdes frescos: los escaldé en agua hirviendo durante dos minutos, les quité la piel dura exterior y machaqué la pulpa tierna hasta convertirla en pequeñas partículas vegetales.

Los platies se lanzaron sobre los guisantes como si no hubieran comido en semanas. En veinticuatro horas, las hinchazones remitieron de forma espectacular, expulsando tapones oscuros de desechos acumulados. El prolapso de la hembra se reabsorbió limpiamente. Desde entonces, el menú semanal de mi acuario incluye espirulina, hojas de espinaca blanqueadas y días regulares de pastoreo vegetal. La mejor receta no es la más rica en calorías, sino la que respeta la anatomía del comensal.`,
    behindTheStory: {
      biologicalContext: 'Xiphophorus maculatus es un pez omnívoro con marcado gremio herbívoro/detritívoro. Carece de estómago glandular verdadero y posee un intestino largo adaptado al procesamiento de grandes volúmenes de alimento con bajo valor energético y alto contenido en fibra. El exceso de proteína seca refinada causa atonía intestinal, sobrecrecimiento bacteriano e impactación gástrica.',
      observableSignals: [
        'Distensión abdominal tensa que desequilibra el centro de flotación del pez.',
        'Expulsión de cordones fecales mucosos, blanquecinos o huecos.',
        'Permanencia en superficie o letargo cerca de los rincones del acuario.',
        'Protrusión tisular rojiza en el ano (prolapso rectal incipiente por pujo digestivo).'
      ],
      checklistFactors: [
        'Dieta basada en un 60-70% en fuentes vegetales (espirulina, chlorella, vegetales blanqueados).',
        'Suministro de guisantes verdes cocidos y pelados como laxante mecánico natural periódico.',
        'Raciones muy pequeñas suministradas dos veces al día que se consuman en menos de un minuto.',
        'Parámetros adecuados: agua dura (GH 10-25 dGH, pH 7.2-8.2) que favorece el metabolismo mineral.'
      ],
      reasonableActions: [
        'Instaurar ayuno de 24 a 48 horas ante los primeros signos de estreñimiento.',
        'Administrar pulpa de guisante cocido pelado como primera comida tras el ayuno.',
        'Sustituir los piensos comerciales estándar por fórmulas vegetales de alta calidad.'
      ],
      errorsToAvoid: [
        'Alimentar regularmente con larva roja seca o liofilizada a poecílidos herbívoros.',
        'Confundir una severa impactación digestiva con hidropesía bacteriana séptica y medicar.',
        'Sobrealimentar creyendo que "siempre tienen hambre": su instinto pastador los empuja a comer sin cesar.'
      ],
      veterinaryNote: 'En casos de prolapso rectal severo persistente, aislar al pez en un recipiente con agua atemperada y sal de Epsom (sulfato de magnesio a razón de 1-2 g/L) para facilitar la desinflamación osmótica del tejido entérico evaginado.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Xiphophorus maculatus', url: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus/', scope: 'Requerimientos dietéticos de fibra vegetal y parámetros' },
      { name: 'FishBase - Xiphophorus maculatus', url: 'https://www.fishbase.se/summary/Xiphophorus-maculatus.html', scope: 'Ecología trófica y distribución en México, Belice y Guatemala' }
    ]
  },
  {
    id: 'platy-mickey-mouse',
    fishTitle: 'Platy Mickey Mouse',
    scientificName: 'Xiphophorus maculatus var. Mickey Mouse',
    category: 'Vivíparos',
    title: 'La marca en el pedúnculo',
    character: 'Clara y su hijo Leo en Salamanca',
    perspective: 'dialogue_driven',
    narrativeTone: 'Familiar, tierno y pedagógico',
    centralConflict: 'Canibalismo de alevines recién nacidos en un acuario comunitario sin cobertura vegetal flotante.',
    twistOrDiscovery: 'Descubren que el característico patrón de tres manchas melánicas en el pedúnculo caudal no confiere ninguna inmunidad biológica y que la supervivencia de los alevines exige masas de vegetación flotante densa (como Ceratophyllum) donde los adultos voraces no puedan maniobrar.',
    outcomeType: 'success',
    story: `—¡Mamá, mira la cola! ¡Tiene la cara del ratón Mickey con sus dos orejitas redondas!

Leo, de ocho años, aplastaba la nariz contra el cristal de su acuario de sesenta litros. Su madre, Clara, sonrió al ver la fascinación del pequeño ante los cuatro nuevos platies variedad Mickey Mouse que acababan de incorporar. Eran de un vibrante tono dorado anaranjado, y en la base exacta de la aleta caudal destacaba una mancha negra circular grande escoltada por dos manchas menores simétricas que formaban, de manera inconfundible, la silueta del famoso personaje animado.

—Son muy simpáticos, Leo —dijo Clara—. Y fíjate en esa hembra gordita. El dependiente nos dijo que estaba a punto de tener crías.

Tres días más tarde, el entusiasmo del niño se convirtió en lágrimas.

—¡Mamá, el pez grande se ha comido a un bebé! —gritó Leo desde el salón—. ¡Yo lo he visto salir nadando y la mamá se ha girado y se lo ha tragado!

Clara corrió hacia la urna. En el acuario, decorado con una pagoda de plástico y dos plantas sintéticas rígidas, la hembra recién parida perseguía con avidez a una diminuta cría que intentaba inútilmente esconderse tras el termómetro. Con un certero mordisco, la madre engulló al recién nacido ante la mirada atónita de Clara. De una camada que debía rondar los veinte alevines, solo quedaban tres escondidos bajo el filtro.

Aquella tarde, Clara aprovechó el disgusto para convertirlo en una lección de ecología viva. Se sentó con Leo frente al ordenador y buscaron por qué los peces comen a sus propios hijos.

—Mira, Leo —le explicó Clara mientras leía—. En los ríos naturales de México no hay pagodas de plástico; hay miles de plantas flotantes que crean una selva en la superficie. Los alevines de platy nacen con el instinto de subir de inmediato a la lámina de agua para llenar su vejiga natatoria y esconderse entre las raíces. Los adultos no comen a sus hijos por maldad: en la naturaleza, cualquier cosa pequeña que se mueva en aguas abiertas es comida. Si no ponemos plantas de verdad, los bebés no tienen dónde correr.

Juntos fueron a la tienda de acuariofilia y compraron un buen fajo de *Ceratophyllum demersum* (cola de zorro) y *Limnobium laevigatum*. Al soltarlas en el acuario, las plantas crearon un dosel vegetal tupido y verde en los cinco centímetros superiores del agua, con miles de intersticios donde solo cabían criaturas microscópicas.

Un mes después, la hembra volvió a parir. Esta vez la escena fue radicalmente distinta: apenas nacieron, los pequeños alevines dorados subieron como flechas y se internaron en la maraña de hojas flotantes. La madre intentó seguirlos, pero su cuerpo adulto chocaba contra los tallos tupidos sin poder alcanzarlos. Leo vio con asombro cómo quince pececillos con diminutas marcas de Mickey Mouse en la cola crecían a salvo en su guardería vegetal flotante.`,
    behindTheStory: {
      biologicalContext: 'Xiphophorus maculatus var. Mickey Mouse es una mutación cromática fijada con un patrón trilobulado de melanóforos en la placa hipural del pedúnculo caudal. Como la mayoría de los poecílidos no especializados, presenta canibalismo filial oportunista ante la falta de barreras ecológicas naturales.',
      observableSignals: [
        'Alevines recién nacidos nadando desesperadamente hacia la superficie buscando refugio umbroso.',
        'Adultos persiguiendo de forma activa cualquier partícula en movimiento en aguas abiertas tras el parto.',
        'Concentración exitosa de crías en el dosel de raíces y tallos flotantes.',
        'Desarrollo del patrón de manchas caudales visible a partir de las 3-4 semanas de vida.'
      ],
      checklistFactors: [
        'Presencia abundante de plantas flotantes tupidas (Ceratophyllum demersum, Najas guadalupensis, Riccia fluitans).',
        'Evitar el uso de parideras comerciales plásticas cerradas, que estresan a la hembra e incrementan mortinatos.',
        'Alimentar bien a los adultos previamente para reducir el estímulo de depredación por hambre.',
        'Agua dura y alcalina con temperatura estable en 24-26°C.'
      ],
      reasonableActions: [
        'Introducir plantas naturales flotantes de crecimiento rápido antes de la fecha esperada del parto.',
        'Alimentar a los alevines en la propia superficie con polvo de espirulina y microgusano.',
        'Dejar que el ciclo de supervivencia se regule de manera natural en el acuario plantado.'
      ],
      errorsToAvoid: [
        'Mantener acuarios de cría con decoraciones artificiales desprovistas de refugios milimétricos.',
        'Encerrar a la hembra durante días en una paridera plástica minúscula.',
        'Separar a los alevines a recipientes sin ciclar ni oxigenación adecuada.'
      ],
      veterinaryNote: 'El confinamiento prolongado de hembras grávidas en parideras plásticas convencionales causa partos prematuros con sacos vitelinos no reabsorbidos y prolapsos de oviducto inducidos por estrés agudo. La parición en el acuario comunitario densamente plantado ofrece el mayor índice de supervivencia y bienestar.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Xiphophorus maculatus', url: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus/', scope: 'Variedades ornamentales, biología reproductiva y refugio vegetal' },
      { name: 'Journal of Heredity - Tail-Spot Polymorphism in Xiphophorus', url: 'https://academic.oup.com/jhered', scope: 'Genética de las manchas caudales en poecílidos' }
    ]
  },
  {
    id: 'platy-sunset',
    fishTitle: 'Platy Sunset / Marigold',
    scientificName: 'Xiphophorus maculatus var. Sunset',
    category: 'Vivíparos',
    title: 'El atardecer en el acuario',
    character: 'Roberto, fotógrafo jubilado en Alicante',
    perspective: 'third_person',
    narrativeTone: 'Contemplativo, estético y mineralógico',
    centralConflict: 'Pérdida paulatina del degradado cromático amarillo-naranja en una variedad Sunset debido al uso continuado de agua de red descalcificada por resinas domésticas.',
    twistOrDiscovery: 'Descubre que los descalcificadores domésticos por intercambio iónico sustituyen los iones beneficiosos de calcio y magnesio por iones de sodio en exceso, creando un agua tóxica para los vivíparos que apaga sus colores y altera su fisiología celular.',
    outcomeType: 'success',
    story: `Roberto bautizó a su acuario como «el estanque del crepúsculo». Había seleccionado doce ejemplares de platy variedad Sunset (o Marigold), cuya librea es una de las transiciones cromáticas más hermosas del mundo acuático: una cabeza de un amarillo limón resplandeciente que se funde sin costuras en un naranja cálido a medio cuerpo, rematado por un rojo fuego en la aleta caudal. Parecían ascuas vivas cruzando la vegetación verde esmeralda.

Sin embargo, a los seis meses de mantenerlos, aquel atardecer acuático comenzó a marchitarse. El amarillo de las cabezas se volvió blanquecino y apagado; el naranja del lomo perdió su brillo cálido y las aletas caudales mostraron bordes deshilachados. Además, los peces comenzaron a rascarse los costados contra las rocas y las hojas, en un gesto espasmódico conocido como "flashing".

Roberto analizó el agua con sus reactivos habituales: amonio cero, nitritos cero y nitratos diez. Todo parecía teóricamente perfecto. Desconcertado, llevó una muestra de agua a una tienda especializada de su ciudad. El químico del establecimiento midió la muestra y frunció el ceño: «Roberto, tu agua tiene un GH de cero y una concentración de sodio altísima. ¿Tienes un descalcificador en casa?».

La revelación cayó como un rayo. Dos meses atrás, Roberto había instalado un descalcificador doméstico de resinas catiónicas para proteger las tuberías de cal de su vivienda. Lo que ignoraba es que estos equipos no eliminan las sales: intercambian cada ion de calcio y magnesio disuelto por dos iones de sodio. Para el consumo humano o los electrodomésticos es una solución práctica, pero para un pez vivíparo como *Xiphophorus maculatus* es un veneno lento.

Los platies necesitan cationes divalentes de calcio para endurecer las escamas, regular la permeabilidad celular del epitelio branquial y fijar los pigmentos carotenoides en la dermis. Al inundar el acuario con agua descalcificada artificialmente, Roberto había privado a sus peces de los minerales estructurales indispensables, sometiéndolos a una sobrecarga de sodio que irritaba sus branquias y destruía la turgencia celular.

Roberto rectificó de inmediato. Comenzó a llenar los cubos de cambio desde un grifo directo previo al descalcificador, donde el agua de pozo mediterránea conservaba sus dieciocho grados naturales de calcio y magnesio, declorándola adecuadamente.

En cuatro semanas, el milagro volvió a brotar detrás del cristal. Las aletas cerraron sus desgarros, el rascado desapareció y el degradado del Sunset renació con una viveza incandescente: el sol volvió a ponerse en el acuario de Roberto, sostenido no por la química del ablandador artificial, sino por la nobleza de los minerales de la tierra.`,
    behindTheStory: {
      biologicalContext: 'Xiphophorus maculatus requiere concentraciones elevadas de calcio (Ca²⁺) y magnesio (Mg²⁺) para mantener la estabilidad del epitelio dérmico y branquial. El agua tratada con descalcificadores domésticos sustituye estos minerales por sodio (Na⁺), generando toxicidad salina monosódica, irritación branquial y pérdida de pigmentación en poecílidos.',
      observableSignals: [
        'Rascado repetitivo contra decoraciones o sustrato ("flashing") por irritación osmótica.',
        'Decoloración y pérdida del degradado amarillo-naranja en variedades Sunset.',
        'Deshilachamiento en las aletas a pesar de no haber picos de compuestos nitrogenados.',
        'Restablecimiento del vigor y brillo cromático tras utilizar agua dura no tratada con resinas de intercambio sódico.'
      ],
      checklistFactors: [
        'No utilizar jamás agua procedente de descalcificadores domésticos de sal para acuarios.',
        'Utilizar agua de red previa al descalcificador declorada, con GH entre 12 y 20 dGH.',
        'pH alcalino permanente entre 7.4 y 8.2.',
        'Alimentación con aportes naturales de carotenos y espirulina para potenciar la librea Sunset.'
      ],
      reasonableActions: [
        'Tomar el agua para los cambios antes de la entrada del descalcificador doméstico.',
        'Acondicionar el agua con acondicionador estándar que elimine cloro y cloraminas sin alterar minerales.',
        'Realizar cambios graduales para que los peces se readapten al agua dura sin choque osmótico brusco.'
      ],
      errorsToAvoid: [
        'Creer que el agua descalcificada de grifo es "agua blanda natural de alta calidad".',
        'Medicar con antiparasitarios ante el rascado dérmico sin haber verificado primero el origen del agua.',
        'Descuidar la dureza mineral en acuarios de vivíparos en zonas de aguas blandas.'
      ],
      veterinaryNote: 'La irritación osmótica por exceso de iones sodio procedentes de descalcificadores de intercambio catiónico genera hiperplasia del epitelio branquial e hipoxia funcional secundaria. Restablecer el agua dura natural revierte las lesiones sin necesidad de terapéutica farmacológica.'
    },
    disclaimer: DISCLAIMER_TEXT,
    sources: [
      { name: 'Seriously Fish - Xiphophorus maculatus', url: 'https://www.seriouslyfish.com/species/xiphophorus-maculatus/', scope: 'Requisitos de dureza, química del agua y variedades' },
      { name: 'Aquarium Science - Water Softeners and Aquarium Fish', url: 'https://aquariumscience.org/', scope: 'Toxicidad de resinas de intercambio iónico sódico en peces de agua dulce' }
    ]
  }
];

