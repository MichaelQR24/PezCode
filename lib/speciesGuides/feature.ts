import { seriouslyFish, type SpeciesGuide } from './types';

export const FEATURE_GUIDES: Record<string, SpeciesGuide> = {
  goldfish: {
    lead: 'El goldfish no es un pez de pecera redonda. Puede pasar de 20 cm, vivir entre 10 y 15 años y ensuciar más agua que casi cualquier pez de su tamaño. Bien cuidado es un pez curioso que aprende a reconocer la hora de comer.',
    adultSize: 'Unos 20 cm los redondos; más los alargados',
    group: 'Dos o más, de forma parecida',
    diet: 'Come de todo, con mucho vegetal',
    fits: ['Puedes poner un acuario de 100 litros o más con buen filtro.', 'Tu casa es fresca.', 'Piensas en un pez para muchos años.'],
    avoid: ['Solo tienes una pecera de bola.', 'Lo quieres junto a peces tropicales.', 'No puedes cambiar agua cada semana.'],
    sections: [
      { title: 'Redondos y alargados no van juntos', text: [
        'Todos los goldfish son la misma especie, pero su cuerpo cambia mucho. Los alargados, como el común, el cometa y el shubunkin, nadan rápido y crecen más. Los redondos, como el oranda, el ranchu o el telescopio, son lentos.',
        'Si los mezclas, los rápidos se quedan con la comida y pueden morder las aletas de los lentos. Elige un tipo y quédate con él. Los alargados terminan mejor en un estanque.',
      ] },
      { title: 'Cuánta agua hace falta', text: [
        'Para los redondos, una referencia es 100 litros para el primer adulto y 50 más por cada compañero. Para los alargados hay que pensar en un acuario mucho más largo.',
        'El filtro tiene que ser potente, pero con la salida repartida para no empujar a los peces lentos. Cambia entre el 10 y el 25 % del agua cada semana y aspira el fondo.',
      ] },
      { title: 'Comer poco y despacio', text: [
        'El error más común es darle demasiado. Una vez al día, solo lo que coma en un par de minutos. Los gránulos que se hunden evitan que trague aire, algo importante en los redondos.',
        'Añade guisantes sin piel, espinaca o lechuga escaldada. Va a comerse también muchas plantas del acuario: la anubias y el helecho de Java son las que más aguantan.',
      ] },
      { title: 'Cuando flota de lado', text: [
        'En los goldfish redondos es frecuente que un pez flote, se hunda o nade torcido. Puede deberse a la comida, al agua, a una infección o a la forma de su cuerpo. Mide el agua, deja de darle comida que flote y usa la página de Diagnóstico. Si no mejora, consulta con un veterinario de peces.',
      ] },
    ],
    faqs: [
      { question: '¿Necesita calentador?', answer: 'Normalmente no. Está cómodo entre 15 y 23 °C. Si el cuarto pasa mucho frío por la noche, uno ajustado bajo evita cambios bruscos.' },
      { question: '¿Crece según el tamaño de la pecera?', answer: 'No de forma sana. En poca agua se acumulan los desechos, crece mal y vive menos.' },
      { question: '¿Cómo sé si es macho?', answer: 'En época de cría al macho le salen puntitos blancos en las branquias. No los confundas con el punto blanco, que aparece por todo el cuerpo.' },
    ],
    sources: [
      { label: 'RSPCA Australia: cuidados del goldfish (en inglés)', href: 'https://kb.rspca.org.au/knowledge-base/how-should-i-keep-and-care-for-my-goldfish/' },
      { label: 'OATA: goldfish de fantasía (en inglés)', href: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-coldwater-fish/how-to-look-after-fancy-goldfish/' },
    ],
  },
  'gourami-perla': {
    lead: 'El gourami perla lleva el cuerpo cubierto de puntos claros, como un encaje. Es de los gouramis más pacíficos y resistentes, y puede vivir más de ocho años. Respira aire en la superficie, así que hay que dejarle el camino libre.',
    adultSize: 'Hasta 12 cm',
    group: 'Un macho con dos hembras',
    diet: 'Come de todo',
    fits: ['Quieres un pez grande y tranquilo para un comunitario.', 'Tienes plantas altas y flotantes.', 'Buscas algo más fácil que un escalar.'],
    avoid: ['Tienes barbos tigre u otros peces que muerden aletas.', 'Quieres dos machos en poco espacio.'],
    sections: [
      { title: 'Un pez que respira aire', text: [
        'Tiene un órgano llamado laberinto que le permite tomar aire. Vive en pantanos de tierras bajas de Tailandia, Malasia, Borneo y Sumatra, donde el agua tiene poco oxígeno.',
        'Deja unos centímetros entre el agua y la tapa, y no cubras toda la superficie de plantas. Una tapa también evita que respire aire mucho más frío que el agua.',
      ] },
      { title: 'Los «hilos» del pecho', text: [
        'Sus aletas del vientre son dos hilos largos con los que toca todo: plantas, piedras y otros peces. No es una agresión. Si empieza a encogerlos, está incómodo.',
        'Los peces que mordisquean ven esos hilos como comida. Por eso no combina con barbos tigre.',
      ] },
      { title: 'Cómo distinguir al macho', text: [
        'El macho adulto tiene la garganta naranja o roja y las aletas de arriba y abajo más largas. La hembra es más pálida y redonda. Dos machos discuten, sobre todo si hay hembras.',
      ] },
      { title: 'El nido de burbujas', text: [
        'El macho construye un nido de burbujas entre plantas flotantes. Tras la puesta conviene sacar a la hembra. Los huevos nacen en 20 a 30 horas.',
        'Las crías crecen despacio y durante unos tres meses son muy sensibles a los cambios de temperatura. Para criarlo se usa un acuario aparte con poca agua y filtro suave.',
      ] },
    ],
    faqs: [
      { question: '¿Puede vivir con un betta?', answer: 'No. Los dos respiran en la superficie y el betta suele atacarlo.' },
      { question: '¿Se come a los tetras?', answer: 'A los de tamaño normal, no. Las crías y las gambas pequeñas sí corren riesgo.' },
      { question: '¿Por qué está siempre escondido?', answer: 'Suele pasar con compañeros bruscos o sin plantas. Añade refugios altos antes de cambiar de peces.' },
    ],
    sources: [seriouslyFish('trichopodus-leerii', 'Trichopodus leerii')],
  },
  escalar: {
    lead: 'El escalar, o pez ángel, es más alto que largo: con las aletas puede pasar de 20 cm de alto. Pide un acuario de al menos 50 cm de altura. Es tranquilo casi siempre, pero se come los peces que le caben en la boca y defiende su puesta con fuerza.',
    adultSize: '15 cm de cuerpo y más de 20 cm de alto',
    group: 'Una pareja, o un grupo de jóvenes',
    diet: 'Gránulos o escamas y congelado',
    fits: ['Tu acuario es alto y tiene 200 litros o más.', 'Quieres un pez grande y elegante.', 'Tus otros peces miden más de 4 cm.'],
    avoid: ['Tienes neones, gambas o crías.', 'Tienes barbos tigre, que le muerden las aletas.', 'Tu acuario es bajo.'],
    sections: [
      { title: 'Un acuario pensado en vertical', text: [
        'Viene de los ríos Amazonas, Esequibo y Oyapock, donde se mueve entre ramas y plantas altas. En casa imita eso con hojas largas, como la espada amazónica, y raíces en vertical. Deja la parte central libre.',
        'La corriente fuerte lo cansa por la forma de su cuerpo. Dirige la salida del filtro hacia el cristal.',
      ] },
      { title: '¿Con neones, sí o no?', text: [
        'Muchos los juntan cuando el escalar es pequeño. Meses después empiezan a faltar neones, casi siempre de noche. No es maldad: en la naturaleza come animales pequeños.',
        'Son más seguros los tetras altos o grandes, las corydoras y los ancistrus.',
      ] },
      { title: 'Formar una pareja', text: [
        'Por fuera casi no se distingue al macho de la hembra. Lo habitual es criar juntos unos seis jóvenes y esperar a que dos se elijan. Cuando una pareja se forma, echa a los demás de su rincón. Ten previsto otro acuario o quien se los quede.',
      ] },
      { title: 'La puesta', text: [
        'Limpian una superficie vertical, como una hoja ancha o el propio cristal, y ponen allí los huevos. Los dos los cuidan. En las primeras puestas es común que se los coman.',
        'Las crías empiezan a comer artemia recién nacida cuando se acaba el saco vitelino, un par de días después.',
      ] },
    ],
    faqs: [
      { question: '¿Puede vivir con discos?', answer: 'Por agua podrían, pero el escalar come más rápido y manda más. El disco suele salir perdiendo.' },
      { question: '¿Es difícil?', answer: 'No, si el acuario es del tamaño adecuado. La mayoría de los problemas vienen de comprarlo pequeño para un acuario pequeño.' },
      { question: '¿Son de la naturaleza?', answer: 'Casi todos los de tienda nacen en criaderos.' },
    ],
    sources: [seriouslyFish('pterophyllum-scalare', 'Pterophyllum scalare')],
  },
  disco: {
    lead: 'El disco es redondo, tímido y muy exigente. Necesita agua caliente todo el año, cambios de agua grandes y compañía de los suyos. No es caro solo por el pez: también lo es por el tiempo que pide cada semana.',
    adultSize: 'De 15 a 20 cm',
    group: 'Cinco o más',
    diet: 'Alimento para discos y congelado, varias veces al día',
    fits: ['Ya has mantenido un acuario estable durante más de un año.', 'Tienes 300 litros y un calentador fiable.', 'Puedes cambiar la mitad del agua cada semana.'],
    avoid: ['Es tu primer acuario.', 'Quieres mezclarlo con peces de agua fresca o muy movidos.', 'Solo quieres uno.'],
    sections: [
      { title: 'Calor sin altibajos', text: [
        'Vive en brazos lentos del Amazonas y en pozas de selva, cerca de raíces y troncos. En casa el agua debe quedarse entre 26 y 30 °C día y noche. Dos calentadores medianos son más seguros que uno grande: si uno falla, el otro frena la caída.',
        'Pon un termómetro aparte y míralo a diario. El del calentador puede equivocarse.',
      ] },
      { title: 'Cinco o ninguno', text: [
        'En grupos pequeños el más débil recibe todos los empujones y deja de comer. Con cinco o seis se reparten. Una guía es contar unos 50 litros por adulto: 300 litros para seis.',
        'Es mejor comprar el grupo a la vez, del mismo criador y de tamaño parecido. Así evitas mezclar enfermedades.',
      ] },
      { title: 'La rutina de la semana', text: [
        'Come dos o tres veces al día y ensucia mucho. Cambia cerca del 50 % del agua cada semana, tratada y a la misma temperatura. Retira la comida que quede a los pocos minutos.',
        'Un disco oscuro, escondido en una esquina o sin apetito está avisando. Mide el agua ese día y no esperes al fin de semana.',
      ] },
      { title: 'Crías que comen de sus padres', text: [
        'Ponen entre 300 y 400 huevos sobre una superficie vertical, como un cono. Nacen en tres o cuatro días. Después las crías se alimentan de la mucosa de la piel de los padres. Es uno de los comportamientos más llamativos que se pueden ver en un acuario.',
      ] },
    ],
    faqs: [
      { question: '¿Necesita agua de ósmosis?', answer: 'Para mantenerlo, muchas veces no: los discos de criadero aceptan agua neutra. Para criar sí se busca agua blanda y ácida.' },
      { question: '¿Con qué peces va bien?', answer: 'Con tetras medianos que aguanten el calor y con corydoras sterbai.' },
      { question: '¿Se le puede dar corazón de res?', answer: 'Se usa mucho, pero ensucia rápido el agua. Un buen alimento seco para discos es más fácil de manejar como base.' },
    ],
    sources: [
      { label: 'Universidad de Florida (UF/IFAS): discos (en inglés)', href: 'https://ask.ifas.ufl.edu/publication/FA166' },
      { label: 'OATA: cuidados del disco (en inglés)', href: 'https://ornamentalfish.org/what-we-do/advice-information/care-sheets/caresheets-tropical-freshwater-fish/how-to-look-after-discus/' },
      seriouslyFish('symphysodon-aequifasciatus', 'Symphysodon aequifasciatus'),
    ],
  },
  oscar: {
    lead: 'El óscar se compra con cinco centímetros y llega a 35. Reconoce a quien le da de comer, mueve la decoración y se traga todo lo que le cabe en la boca. Es un gran pez para quien puede darle un acuario enorme, y un problema para quien no.',
    adultSize: 'Hasta 35 cm',
    group: 'Uno solo, o una pareja formada',
    diet: 'Gránulos para cíclidos y presas',
    fits: ['Puedes poner un acuario de 1,5 m de largo.', 'Quieres un pez con el que interactuar.', 'Tienes un filtro externo potente.'],
    avoid: ['Tienes peces pequeños.', 'Quieres un acuario plantado y ordenado.', 'Tu acuario tiene menos de 500 litros.'],
    sections: [
      { title: 'La cuenta que hay que hacer antes', text: [
        'Un solo adulto necesita una base de unos 150 por 60 cm, más de 500 litros. Una pareja o un grupo pide más. Si hoy no tienes ese acuario, no cuentes con comprarlo después: el óscar crece muy deprisa.',
        'Súmale un filtro externo grande y cambios de agua del 30 al 50 % cada semana.',
      ] },
      { title: 'Decoración a prueba de óscar', text: [
        'Excava, empuja piedras y arranca plantas. Apoya las rocas en el cristal del fondo, no sobre la arena, para que no se caigan. Usa troncos pesados.',
        'Pon el calentador fuera del acuario o con protector. Se sabe que rompen los de cristal.',
      ] },
      { title: 'Qué darle y qué no', text: [
        'La base son gránulos de calidad para cíclidos. Completa con lombrices de tierra, gambas y pescado pequeño entero. No le des carne de res ni de pollo, porque su cuerpo no aprovecha esa grasa.',
        'Tampoco peces vivos de tienda: pueden traer enfermedades y no le aportan nada que no tenga la comida preparada.',
      ] },
      { title: 'Compañeros de su talla', text: [
        'No es de los cíclidos más agresivos, pero sí un cazador. Funcionan los peces grandes que no le caben en la boca: otros cíclidos tranquilos, tetras grandes y peces gato acorazados. Aun así, vigila las primeras semanas.',
      ] },
    ],
    faqs: [
      { question: '¿Por qué se tumba de lado?', answer: 'A veces lo hace tras un cambio de agua o una mudanza. Si respira mal, tiene manchas o no se levanta, mide el agua enseguida.' },
      { question: '¿Cómo sé si es macho o hembra?', answer: 'Por fuera no se distinguen. Solo se ve cerca de la puesta, cuando la hembra muestra el tubo por el que salen los huevos.' },
      { question: '¿Cuántos huevos pone?', answer: 'Hasta unos 2000, sobre una piedra plana que la pareja limpia y defiende.' },
    ],
    sources: [seriouslyFish('astronotus-ocellatus', 'Astronotus ocellatus')],
  },
  ramirezi: {
    lead: 'El ramirezi concentra en cuatro o cinco centímetros los colores de un cíclido grande. Necesita agua caliente, limpia y un acuario con meses de funcionamiento. Muchos mueren pronto porque se compran para un acuario recién montado.',
    adultSize: 'De 4 a 5 cm',
    group: 'Una pareja',
    diet: 'Alimento que se hunde y congelado',
    fits: ['Tu acuario está maduro y a 27 °C o más.', 'Tu agua es blanda.', 'Tienes tetras tranquilos que nadan arriba.'],
    avoid: ['Tu acuario tiene menos de tres meses.', 'Tienes otros cíclidos en el fondo.', 'Tu agua es dura.'],
    sections: [
      { title: 'Más calor que un comunitario normal', text: [
        'Viene de los llanos de Venezuela y Colombia, sabanas que se inundan cada año bajo el sol. Vive bien entre 27 y 30 °C. A 24 °C come menos y se enferma con más facilidad.',
        'Esa temperatura descarta a muchos compañeros. Busca los que también la soporten, como la corydora sterbai y algunos tetras.',
      ] },
      { title: 'Cambios de agua pequeños', text: [
        'No soporta ni la suciedad ni los cambios bruscos. En lugar de cambiar medio acuario, cambia entre un 10 y un 15 % una o dos veces por semana, con agua a la misma temperatura.',
        'En agua mala pueden salirle huecos en la cabeza. Es una señal de mala calidad mantenida en el tiempo.',
      ] },
      { title: 'Vida de pareja', text: [
        'El macho es algo mayor, con los primeros radios de la aleta de arriba más largos. La mayoría de las hembras tiene el vientre rosado. En un acuario de 60 cm cabe una sola pareja.',
        'Ponen sobre una piedra plana y los dos cuidan. Los huevos nacen en dos o tres días y las crías nadan unos cinco días después.',
      ] },
      { title: 'Elegir bien al comprar', text: [
        'Los ramirezis de criadero suelen ser más débiles y vivir menos que los salvajes. Busca uno activo, con colores normales para su edad y vientre lleno. Desconfía de peces muy jóvenes con colores exagerados.',
        'Come del fondo y despacio. Asegúrate de que le llegue la comida antes que a los demás.',
      ] },
    ],
    faqs: [
      { question: '¿Es bueno para principiantes?', answer: 'No como primer pez. Primero aprende a mantener el agua estable unos meses.' },
      { question: '¿Puede vivir con gambas?', answer: 'Se comerá las crías y puede atacar a las adultas pequeñas.' },
      { question: '¿En qué se diferencia del ramirezi boliviano?', answer: 'El boliviano es otra especie, mayor y más resistente, que acepta agua algo más fresca.' },
    ],
    sources: [seriouslyFish('mikrogeophagus-ramirezi', 'Mikrogeophagus ramirezi')],
  },
  'ciclido-limon': {
    lead: 'El cíclido limón es amarillo vivo y de los más tranquilos entre los cíclidos de roca del lago Malawi. Necesita agua dura y alcalina, muchas piedras y compañeros del mismo lago. La hembra cría a sus hijos dentro de la boca.',
    adultSize: 'Hasta 10 cm',
    group: 'Un macho con tres hembras o más',
    diet: 'Sobre todo vegetal, con espirulina',
    fits: ['Tu agua es dura, con pH por encima de 7,5.', 'Quieres un acuario de rocas y mucho color.', 'Empiezas con cíclidos africanos.'],
    avoid: ['Buscas un acuario plantado con tetras.', 'Tu agua es blanda.', 'Tienes otras variedades de Labidochromis.'],
    sections: [
      { title: 'Montar un trozo del lago Malawi', text: [
        'Vive entre rocas y praderas de vallisneria, en el norte del lago. Forma cuevas con piedras apoyadas en el cristal del fondo y pon arena alrededor. Deja agua libre entre un grupo de rocas y otro.',
        'Cada pez necesita un hueco donde meterse. Cuenta más cuevas que peces.',
      ] },
      { title: 'Pacífico para su lago', text: [
        'Comparado con otros cíclidos de roca es tranquilo, aunque en época de cría defiende su cueva. Varias hembras por macho reparten la presión.',
        'No lo juntes con peces sudamericanos, como el escalar: piden otra agua y no entienden sus peleas.',
      ] },
      { title: 'Verde en el plato', text: [
        'Dale escamas o gránulos con espirulina, y espinaca escaldada. La artemia y la dafnia son un extra. Con mucha proteína puede tener problemas digestivos.',
      ] },
      { title: 'Crías en la boca', text: [
        'La hembra recoge los huevos con la boca y los guarda de tres a cuatro semanas. En ese tiempo no come y se le ve la garganta hinchada. Lleva entre 5 y 30 crías.',
        'Si quieres salvarlas, pasa a la hembra con calma a un acuario tranquilo unos días antes de que las suelte. Después dale tiempo para recuperar peso.',
      ] },
    ],
    faqs: [
      { question: '¿Cómo sé si es macho?', answer: 'El macho suele ser algo mayor y tener más negro en las aletas, pero no es una prueba segura.' },
      { question: '¿Siempre es amarillo?', answer: 'En el lago son más comunes los azules y blancos. El amarillo es una forma local que se hizo popular en los acuarios.' },
      { question: '¿Qué hago si mi agua es blanda?', answer: 'Se puede endurecer con sales para cíclidos africanos. Tendrás que hacerlo en cada cambio de agua.' },
    ],
    sources: [seriouslyFish('labidochromis-caeruleus', 'Labidochromis caeruleus')],
  },
  cherry: {
    lead: 'La gamba red cherry es la mejor puerta de entrada al mundo de las gambas. Come algas y restos, se reproduce sola en agua dulce y cabe en un acuario pequeño. Sus dos grandes enemigos son el cobre y los peces con hambre.',
    adultSize: 'De 3 a 4 cm',
    group: 'Diez o más',
    diet: 'Biofilm, algas y alimento para gambas',
    fits: ['Quieres un acuario pequeño y con plantas.', 'Tu acuario ya está maduro.', 'Te gusta ver crecer una colonia.'],
    avoid: ['Tienes peces medianos o grandes.', 'Usas productos con cobre.', 'Tu acuario acaba de montarse.'],
    sections: [
      { title: 'Una colonia que empieza con diez', text: [
        'La hembra es más grande y de color más intenso. Lleva los huevos bajo el vientre, entre 43 y 60 según los estudios, durante unas tres semanas. Con agua más cálida tarda menos.',
        'Las crías nacen ya con forma de gamba, de uno o dos milímetros, y comen lo mismo que los adultos. No hace falta agua salada ni separarlas.',
      ] },
      { title: 'La muda', text: [
        'Para crecer se quita la piel entera. Verás una cáscara vacía y transparente que parece una gamba muerta. Déjala: se la comen y recuperan minerales.',
        'Si varias mueren durante la muda, mide la dureza. Suele faltar calcio o haber un cambio de agua demasiado grande.',
      ] },
      { title: 'Qué temperatura elegir', text: [
        'Un estudio comparó 24, 28 y 32 °C. A 28 °C crecieron y criaron bien, pero a 32 °C todas las hembras perdieron los huevos. Para una colonia en casa, entre 20 y 25 °C es un punto cómodo. Si llega una ola de calor, aumenta la aireación.',
      ] },
      { title: 'Peces, cobre y filtros', text: [
        'Casi todos los peces se comen a las crías. Los otocinclus son la excepción más segura. Con el resto, el musgo denso salva a algunas.',
        'Muchos medicamentos para peces y algunos abonos llevan cobre, que las mata en pequeñas cantidades. Lee la etiqueta. Cubre la entrada del filtro con una esponja.',
      ] },
    ],
    faqs: [
      { question: '¿Hay que darles de comer?', answer: 'Sí, pero poco: dos o tres veces por semana y solo lo que acaben en unas horas. El resto lo encuentran ellas.' },
      { question: '¿Puedo mezclar colores?', answer: 'Se cruzan entre ellas y las crías salen con el tiempo marrones o transparentes, como las salvajes.' },
      { question: '¿Las puedo soltar en un río?', answer: 'Nunca. Ya hay poblaciones en países donde no vivían, como Alemania y Polonia, y compiten con las especies locales.' },
    ],
    sources: [
      { label: 'Universidad de Florida (UF/IFAS): Neocaridina davidi (en inglés)', href: 'https://ask.ifas.ufl.edu/publication/IN1301' },
      { label: 'PLoS ONE: efecto de la temperatura en la gamba cherry (en inglés)', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4359132/' },
    ],
  },
};
