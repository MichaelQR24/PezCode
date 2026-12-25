/** Señales que puede ver el dueño de un pez y problemas con los que encajan. Orienta; no diagnostica. */

export type ZoneId = 'piel' | 'aletas' | 'cabeza' | 'cuerpo' | 'nado' | 'respiracion';

export const ZONES = [
  { id: 'piel', label: 'En la piel', help: 'Puntos, manchas, heridas o parásitos', preview: 'puntos-blancos' },
  { id: 'aletas', label: 'En las aletas o la cola', help: 'Rotas, enrojecidas o cerradas', preview: 'aletas-rotas' },
  { id: 'cabeza', label: 'En la cabeza o la boca', help: 'Pelusa, agujeros u ojos salidos', preview: 'pelusa-boca' },
  { id: 'cuerpo', label: 'En el vientre o el cuerpo', help: 'Hinchado, delgado o torcido', preview: 'panza-hinchada' },
  { id: 'nado', label: 'En cómo nada o actúa', help: 'De lado, quieto o frotándose', preview: 'de-lado' },
  { id: 'respiracion', label: 'En cómo respira', help: 'Boquea o respira muy rápido', preview: 'boquea' },
] as const satisfies readonly { id: ZoneId; label: string; help: string; preview: string }[];

export const SIGNS = [
  { id: 'puntos-blancos', zone: 'piel', label: 'Puntitos blancos, como granos de sal' },
  { id: 'polvo-dorado', zone: 'piel', label: 'Polvo fino dorado, como óxido' },
  { id: 'algodon', zone: 'piel', label: 'Pelusa blanca, como algodón' },
  { id: 'capa-gris', zone: 'piel', label: 'Una capa gris o azulada de mucosidad' },
  { id: 'mancha-lomo', zone: 'piel', label: 'Una mancha pálida en el lomo' },
  { id: 'herida', zone: 'piel', label: 'Una herida o llaga roja' },
  { id: 'verrugas', zone: 'piel', label: 'Bultos, como una coliflor pequeña' },
  { id: 'hilos', zone: 'piel', label: 'Un hilo que cuelga de la piel' },
  { id: 'discos', zone: 'piel', label: 'Un parásito plano y redondo pegado' },
  { id: 'aletas-rotas', zone: 'aletas', label: 'Aletas rotas o deshilachadas' },
  { id: 'aletas-borde', zone: 'aletas', label: 'El borde de las aletas rojo o blanco' },
  { id: 'aletas-cerradas', zone: 'aletas', label: 'Aletas pegadas al cuerpo' },
  { id: 'pelusa-boca', zone: 'cabeza', label: 'Pelusa blanca en la boca' },
  { id: 'agujeros', zone: 'cabeza', label: 'Agujeritos en la cabeza' },
  { id: 'ojos-saltones', zone: 'cabeza', label: 'Los ojos muy salidos' },
  { id: 'panza-hinchada', zone: 'cuerpo', label: 'El vientre muy hinchado' },
  { id: 'escamas-levantadas', zone: 'cuerpo', label: 'Escamas levantadas, como una piña' },
  { id: 'delgado', zone: 'cuerpo', label: 'Muy delgado, con el vientre hundido' },
  { id: 'torcido', zone: 'cuerpo', label: 'La espalda torcida' },
  { id: 'caca-blanca', zone: 'cuerpo', label: 'Heces blancas y largas, como un hilo' },
  { id: 'de-lado', zone: 'nado', label: 'Nada de lado o boca arriba' },
  { id: 'flota', zone: 'nado', label: 'Flota y no puede bajar' },
  { id: 'quieto', zone: 'nado', label: 'Está quieto en el fondo o no come' },
  { id: 'se-frota', zone: 'nado', label: 'Se frota contra las piedras' },
  { id: 'perseguido', zone: 'nado', label: 'Otro pez lo persigue o lo muerde' },
  { id: 'boquea', zone: 'respiracion', label: 'Sube a la superficie y boquea' },
  { id: 'respira-rapido', zone: 'respiracion', label: 'Respira muy rápido' },
  { id: 'branquias', zone: 'respiracion', label: 'Branquias muy rojas, marrones o abiertas' },
] as const satisfies readonly { id: string; zone: ZoneId; label: string }[];

export type SignId = (typeof SIGNS)[number]['id'];
export type Urgency = 'hoy' | 'pronto' | 'observa';

/** Grupos de la guía, en el orden en que conviene descartarlos. */
export const PROBLEM_KINDS = [
  { id: 'entorno', label: 'Agua, convivencia y estrés', help: 'No son infecciones. Es lo primero que hay que descartar.' },
  { id: 'parasito', label: 'Parásitos', help: 'Viven sobre el pez o dentro de él. Casi todos llegan con peces nuevos.' },
  { id: 'bacteria', label: 'Bacterias', help: 'Suelen aprovechar una herida, el agua sucia o un pez débil.' },
  { id: 'hongo-virus', label: 'Hongos y virus', help: 'Se ven como pelusa o bultos en la piel.' },
  { id: 'varias', label: 'Con varias causas posibles', help: 'Son señales de que algo falla. Hay que buscar el origen.' },
] as const;

export type ProblemKind = (typeof PROBLEM_KINDS)[number]['id'];
export type Contagion = 'si' | 'no' | 'depende';

export interface Problem {
  id: string;
  name: string;
  kind: ProblemKind;
  /** Quién o qué lo produce, con su nombre técnico. */
  agent: string;
  /** Qué es, en una o dos frases. */
  what: string;
  /** Por qué aparece en un acuario. */
  cause: string;
  contagion: { level: Contagion; text: string };
  urgency: Urgency;
  /** Señales que más lo distinguen. La primera ilustra su ficha. */
  typical: readonly SignId[];
  /** Señales que también aparecen, pero son comunes a otros problemas. */
  possible: readonly SignId[];
  steps: readonly string[];
  prevention: readonly string[];
  avoid?: string;
  link: { href: string; label: string };
}

const HEALTH_GUIDE = { href: '/aprende/enfermedades', label: 'Leer la guía de enfermedades' };
const ASK_VET = 'Consulta a un veterinario de peces o lleva una foto a una tienda especializada antes de comprar un medicamento.';
const SAME_WATER = 'Cambia una cuarta parte del agua. La nueva debe estar a la misma temperatura y sin cloro.';
const QUARANTINE = 'Deja los peces nuevos en un acuario aparte unas cuatro semanas antes de juntarlos con los demás.';
const OWN_NET = 'No compartas redes ni cubos entre acuarios sin lavarlos y secarlos.';
const CLEAN_WATER = 'Cambia parte del agua cada semana y retira la comida que sobra.';
const NO_CROWD = 'No pongas más peces de los que caben en tu acuario.';

export const PROBLEMS: readonly Problem[] = [
  {
    id: 'oxigeno', name: 'Falta de oxígeno', kind: 'entorno', agent: 'Poco oxígeno disuelto en el agua', urgency: 'hoy',
    what: 'El pez sube a la superficie porque allí el agua tiene más oxígeno.',
    cause: 'Agua muy caliente, demasiados peces, mucha suciedad en descomposición o un filtro parado.',
    contagion: { level: 'no', text: 'No se contagia, pero afecta a todos los peces del acuario a la vez.' },
    typical: ['boquea'], possible: ['respira-rapido', 'branquias', 'quieto'],
    steps: ['Mira si el filtro funciona y haz que mueva la superficie del agua. Una bomba de aire también sirve.', 'Mira el termómetro: el agua caliente guarda menos oxígeno.', SAME_WATER],
    prevention: ['Mantén siempre algo de movimiento en la superficie.', NO_CROWD, 'Vigila la temperatura los días de calor.'],
    avoid: 'Betta, gouramis y Corydoras suben a tomar aire de vez en cuando y es normal en ellos.',
    link: { href: '/aprende/filtracion', label: 'Leer la guía del filtro' },
  },
  {
    id: 'agua-toxica', name: 'Agua con amoniaco o nitritos', kind: 'entorno', agent: 'Amoniaco (NH₃) y nitrito (NO₂⁻)', urgency: 'hoy',
    what: 'Son sustancias tóxicas que salen de los desechos de los peces y de la comida que sobra. Dañan las branquias.',
    cause: 'Es muy común en acuarios nuevos, donde todavía no hay bacterias que limpien el agua. También ocurre si se lava mal el filtro o se da mucha comida.',
    contagion: { level: 'no', text: 'No es una enfermedad, pero afecta a todos los peces del acuario a la vez.' },
    typical: ['branquias', 'boquea'], possible: ['quieto', 'respira-rapido', 'aletas-cerradas'],
    steps: ['Mide el amoniaco y los nitritos con un test. Los dos deben marcar cero.', 'Si alguno no marca cero, cambia entre una cuarta parte y la mitad del agua, a la misma temperatura y sin cloro.', 'Da poca comida unos días y repite el test cada día.'],
    prevention: ['Completa el ciclado antes de meter peces.', 'Añade los peces poco a poco.', 'Enjuaga el filtro con agua sacada del propio acuario.'],
    avoid: 'No laves el filtro con agua del grifo: el cloro mata las bacterias que limpian el agua.',
    link: { href: '/aprende/ciclado', label: 'Leer la guía del ciclado' },
  },
  {
    id: 'mordidas', name: 'Mordidas de otro pez', kind: 'entorno', agent: 'Agresión entre compañeros', urgency: 'pronto',
    what: 'A las aletas les faltan trozos porque un compañero persigue y muerde al pez.',
    cause: 'Peces que no deben vivir juntos, poco espacio, falta de escondites o un grupo demasiado pequeño.',
    contagion: { level: 'no', text: 'No se contagia, pero una herida abierta puede infectarse.' },
    typical: ['perseguido', 'aletas-rotas'], possible: ['herida', 'quieto', 'aletas-cerradas'],
    steps: ['Mira el acuario diez minutos sin moverte para ver quién muerde.', 'Separa al que muerde o al herido.', 'Comprueba si tus peces pueden vivir juntos.'],
    prevention: ['Comprueba la convivencia antes de comprar.', 'Pon plantas o adornos que corten la vista entre los peces.', 'Respeta el grupo mínimo que pide cada ficha.'],
    link: { href: '/compatibilidad', label: 'Ver si pueden vivir juntos' },
  },
  {
    id: 'estres', name: 'Estrés o agua que no le va bien', kind: 'entorno', agent: 'Cambios bruscos o condiciones poco adecuadas', urgency: 'observa',
    what: 'El pez se esconde, no come y cierra las aletas. El estrés baja sus defensas y abre la puerta a otras enfermedades.',
    cause: 'Un traslado reciente, frío, ruido, mucha luz, falta de escondites o un agua distinta de la que necesita.',
    contagion: { level: 'no', text: 'No se contagia.' },
    typical: ['aletas-cerradas', 'quieto'], possible: ['se-frota'],
    steps: ['Mira la temperatura y compárala con la que pide su ficha.', 'Mide el agua con un test.', 'Dale un sitio para esconderse y poca luz un par de días.'],
    prevention: ['Aclimata despacio a los peces nuevos.', 'Mantén estable la temperatura.', 'Elige peces que pidan el mismo tipo de agua.'],
    link: { href: '/peces', label: 'Buscar la ficha de mi pez' },
  },
  {
    id: 'punto-blanco', name: 'Punto blanco (Ich)', kind: 'parasito', agent: 'Ichthyophthirius multifiliis', urgency: 'hoy',
    what: 'Es un parásito que se mete bajo la piel y en las branquias. Cada punto parece un grano de sal.',
    cause: 'Entra con peces nuevos, plantas, agua o redes de otro acuario. Un pez que se curó puede seguir llevándolo.',
    contagion: { level: 'si', text: 'Muy contagioso. Parte de su vida la pasa en la grava y en el agua, y desde ahí infecta a los demás.' },
    typical: ['puntos-blancos'], possible: ['se-frota', 'respira-rapido', 'aletas-cerradas', 'quieto'],
    steps: ['Trata todo el acuario, no solo al pez con puntos: el parásito también está en el agua.', 'Usa un producto para punto blanco y sigue las instrucciones de su envase.', 'Pon más aire en el agua mientras dura el tratamiento.'],
    prevention: [QUARANTINE, OWN_NET, 'Evita los cambios bruscos de temperatura.'],
    avoid: 'No pares al dejar de ver puntos. Sigue los días que indica el envase o volverá.',
    link: { href: '/aprende/ich', label: 'Leer la guía del punto blanco' },
  },
  {
    id: 'terciopelo', name: 'Terciopelo', kind: 'parasito', agent: 'Piscinoodinium', urgency: 'hoy',
    what: 'Es un parásito diminuto que se ve como polvo dorado. Se nota mejor alumbrando al pez de lado con una linterna. Puede matar rápido.',
    cause: 'Llega con peces nuevos o con agua de otro acuario.',
    contagion: { level: 'si', text: 'Contagioso. Suelta formas que nadan hasta encontrar otro pez.' },
    typical: ['polvo-dorado'], possible: ['se-frota', 'quieto', 'aletas-cerradas', 'respira-rapido'],
    steps: ['Alumbra al pez con una linterna para confirmar que es polvo dorado y no puntos blancos.', 'Trata a todos los peces que han compartido esa agua, no solo al que tiene polvo.', ASK_VET],
    prevention: [QUARANTINE, OWN_NET],
    avoid: 'Muchos productos para terciopelo llevan cobre, que mata a las gambas y los caracoles.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'costia', name: 'Costia', kind: 'parasito', agent: 'Ichthyobodo', urgency: 'pronto',
    what: 'Es un parásito que irrita la piel. El pez se defiende soltando mucha mucosidad gris o azulada.',
    cause: 'Aparece con agua sucia, demasiados peces o exceso de comida.',
    contagion: { level: 'si', text: 'Contagioso, sobre todo si hay muchos peces en poco espacio.' },
    typical: ['capa-gris'], possible: ['se-frota', 'quieto', 'aletas-cerradas', 'respira-rapido'],
    steps: [SAME_WATER, 'Aspira la suciedad del fondo y da menos comida.', ASK_VET],
    prevention: [CLEAN_WATER, NO_CROWD, QUARANTINE],
    link: HEALTH_GUIDE,
  },
  {
    id: 'gusano-ancla', name: 'Gusano ancla', kind: 'parasito', agent: 'Lernaea, un crustáceo', urgency: 'pronto',
    what: 'Se clava en la piel y deja fuera el cuerpo, que parece un hilo colgando de un punto rojo. No es un gusano, aunque se llame así.',
    cause: 'Llega con peces nuevos. Es más común en goldfish y en peces de estanque.',
    contagion: { level: 'si', text: 'Contagioso. Suelta crías que nadan y buscan otro pez.' },
    typical: ['hilos'], possible: ['herida', 'se-frota'],
    steps: ['Mira si hay hilos en los demás peces.', 'Pide a un veterinario que lo retire: si tiras mal, una parte se queda dentro.', 'Trata también el acuario, porque deja crías en el agua.'],
    prevention: [QUARANTINE, 'Revisa la piel del pez antes de comprarlo.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'piojo', name: 'Piojo de pez', kind: 'parasito', agent: 'Argulus, un crustáceo', urgency: 'pronto',
    what: 'Es un parásito plano y casi transparente. Se mueve sobre el pez y le perfora la piel para alimentarse.',
    cause: 'Llega con peces nuevos, sobre todo de estanque.',
    contagion: { level: 'si', text: 'Contagioso. Puede soltarse y pasar a otro pez.' },
    typical: ['discos'], possible: ['se-frota', 'herida'],
    steps: ['Mira a los demás peces con una linterna.', 'Consulta cómo retirarlo sin hacer daño al pez.', 'Trata también el acuario, porque deja crías en el agua.'],
    prevention: [QUARANTINE, 'Revisa la piel del pez antes de comprarlo.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'gusanos-branquias', name: 'Gusanos de la piel y las branquias', kind: 'parasito', agent: 'Monogéneos: Gyrodactylus y Dactylogyrus', urgency: 'pronto',
    what: 'Son tan pequeños que no se ven a simple vista. El pez se rasca o respira con esfuerzo.',
    cause: 'Llegan con peces infectados y se multiplican cuando hay muchos peces juntos.',
    contagion: { level: 'si', text: 'Contagioso entre peces que comparten el agua.' },
    typical: ['se-frota', 'respira-rapido'], possible: ['branquias', 'herida', 'aletas-cerradas'],
    steps: ['Mide el agua primero: el agua en mal estado también hace que se frote.', 'Pon más aire en el agua.', 'Consulta a un veterinario: hace falta un microscopio para confirmarlo.'],
    prevention: [QUARANTINE, NO_CROWD],
    link: HEALTH_GUIDE,
  },
  {
    id: 'parasitos-internos', name: 'Parásitos intestinales', kind: 'parasito', agent: 'Hexamita, Spironucleus y otros', urgency: 'pronto',
    what: 'Viven dentro del pez, que adelgaza aunque coma. Un solo día de heces blancas puede deberse a que comió poco.',
    cause: 'Se multiplican cuando el pez está estresado, hay demasiados peces o el agua está sucia. Los cíclidos y los gouramis son más sensibles.',
    contagion: { level: 'si', text: 'Pueden pasar a otros peces del mismo acuario.' },
    typical: ['caca-blanca'], possible: ['delgado', 'quieto', 'agujeros'],
    steps: ['Mira si las heces blancas se repiten varios días.', 'Comprueba que come y que otros peces no le quitan la comida.', ASK_VET],
    prevention: [CLEAN_WATER, NO_CROWD, QUARANTINE],
    link: HEALTH_GUIDE,
  },
  {
    id: 'columnaris', name: 'Columnaris', kind: 'bacteria', agent: 'Flavobacterium columnare', urgency: 'hoy',
    what: 'Se confunde con un hongo, pero es una bacteria. Deja pelusa en la boca o una mancha pálida en el lomo y puede avanzar muy rápido.',
    cause: 'Aprovecha heridas y peces débiles, sobre todo con agua cálida.',
    contagion: { level: 'si', text: 'Contagioso. Puede matar a varios peces en poco tiempo.' },
    typical: ['pelusa-boca', 'mancha-lomo'], possible: ['algodon', 'aletas-rotas', 'respira-rapido', 'quieto'],
    steps: ['Separa al pez enfermo en otro recipiente con filtro si puedes.', SAME_WATER, 'Busca ayuda hoy: suele necesitar un antibiótico que debe indicar un veterinario.'],
    prevention: [CLEAN_WATER, 'Evita golpes y peleas que dejen heridas.', QUARANTINE],
    avoid: 'Un producto contra hongos no sirve contra esta bacteria.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'podredumbre', name: 'Podredumbre de las aletas', kind: 'bacteria', agent: 'Varias bacterias', urgency: 'pronto',
    what: 'Las bacterias destruyen el borde de las aletas, que se ve rojo, blanco o deshilachado.',
    cause: 'Casi siempre empieza por agua en mal estado, estrés o una mordida.',
    contagion: { level: 'depende', text: 'No siempre se contagia. Los demás corren riesgo si viven en la misma agua en mal estado.' },
    typical: ['aletas-borde', 'aletas-rotas'], possible: ['aletas-cerradas', 'quieto', 'herida'],
    steps: ['Mide el agua con un test.', SAME_WATER, 'Haz una foto cada dos días. Si el borde avanza hacia el cuerpo, consulta a un veterinario.'],
    prevention: [CLEAN_WATER, NO_CROWD, QUARANTINE],
    link: HEALTH_GUIDE,
  },
  {
    id: 'infeccion', name: 'Infección con llagas', kind: 'bacteria', agent: 'Aeromonas y otras bacterias', urgency: 'hoy',
    what: 'Las bacterias dejan llagas rojas en la piel o hacen que los ojos se salgan.',
    cause: 'Entran por una herida o cuando el pez está débil por poco oxígeno, agua en mal estado o un traslado.',
    contagion: { level: 'depende', text: 'Afecta más a peces heridos o débiles. Si hay varios con llagas, el problema suele estar en el agua.' },
    typical: ['herida', 'ojos-saltones'], possible: ['aletas-rotas', 'panza-hinchada', 'quieto'],
    steps: ['Mira si se golpeó con un adorno o si otro pez lo muerde.', SAME_WATER, 'Si la llaga crece o hay más de un pez así, consulta a un veterinario: puede necesitar un antibiótico.'],
    prevention: ['Quita los adornos con filo.', CLEAN_WATER, QUARANTINE],
    link: HEALTH_GUIDE,
  },
  {
    id: 'tuberculosis', name: 'Tuberculosis de los peces', kind: 'bacteria', agent: 'Mycobacterium', urgency: 'pronto',
    what: 'Avanza despacio: el pez adelgaza, se tuerce o tiene llagas. Un pez viejo o que nació torcido puede parecerse. No se conoce un tratamiento eficaz.',
    cause: 'Llega con peces infectados. Los demás se infectan, por ejemplo, al comer restos de un pez muerto.',
    contagion: { level: 'si', text: 'Se contagia entre peces y puede infectar una herida en la piel de una persona.' },
    typical: ['torcido', 'delgado'], possible: ['herida', 'quieto', 'ojos-saltones'],
    steps: ['Separa al pez de los demás.', 'Usa guantes si tienes que meter las manos en el agua y lávate después.', 'Consulta a un veterinario: solo un análisis lo confirma.'],
    prevention: ['Retira enseguida cualquier pez muerto.', 'No metas las manos en el acuario si tienes heridas.', QUARANTINE],
    avoid: 'Si tienes las defensas bajas, pide a otra persona que limpie el acuario.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'hongos', name: 'Hongos', kind: 'hongo-virus', agent: 'Saprolegnia y otros', urgency: 'pronto',
    what: 'Crecen como pelusa de algodón sobre una herida o una zona dañada. Casi siempre hay otro problema detrás.',
    cause: 'Viven de restos muertos en el agua. Atacan cuando hay suciedad y el pez tiene la piel dañada.',
    contagion: { level: 'depende', text: 'Un pez sano rara vez se infecta. Los heridos o débiles, sí.' },
    typical: ['algodon'], possible: ['herida', 'aletas-rotas', 'pelusa-boca'],
    steps: ['Busca qué le hizo la herida: otro pez o un adorno con filo.', SAME_WATER, 'Pide en la tienda un producto contra hongos y sigue las instrucciones de su envase.'],
    prevention: [CLEAN_WATER, 'Retira enseguida peces muertos y hojas podridas.', 'Quita los adornos con filo.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'linfocistis', name: 'Linfocistis', kind: 'hongo-virus', agent: 'Un virus del género Lymphocystivirus', urgency: 'observa',
    what: 'Son bultos que parecen una coliflor pequeña, en la piel o en las aletas. Suelen desaparecer solos.',
    cause: 'El virus llega con otro pez. El estrés y las heridas pueden favorecerlo.',
    contagion: { level: 'si', text: 'Puede pasar a otros peces, aunque suele ser leve.' },
    typical: ['verrugas'], possible: [],
    steps: ['No arranques los bultos.', 'Mantén el agua limpia y evita el estrés.', 'Si crecen o le tapan la boca, consulta a un veterinario.'],
    prevention: [QUARANTINE, 'No compres peces con bultos en la piel.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'flotabilidad', name: 'Problema de flotabilidad', kind: 'varias', agent: 'Alteración de la vejiga natatoria', urgency: 'pronto',
    what: 'El pez no controla si sube o baja. La vejiga natatoria es la bolsa de aire que le permite mantenerse a una altura.',
    cause: 'Comer demasiado, agua fría o en mal estado, un golpe o una infección. Los goldfish de cuerpo redondo lo sufren más.',
    contagion: { level: 'no', text: 'No se contagia. Si la causa es una infección, esa sí podría.' },
    typical: ['de-lado', 'flota'], possible: ['panza-hinchada', 'quieto'],
    steps: ['Mide el agua y mira la temperatura antes de nada.', 'Da menos comida, de la adecuada para tu pez.', 'Si en unos días sigue igual, consulta a un veterinario.'],
    prevention: ['Da porciones pequeñas que coma en un par de minutos.', 'Mantén estable la temperatura.', CLEAN_WATER],
    link: { href: '/aprende/nutricion', label: 'Leer la guía de alimentación' },
  },
  {
    id: 'hidropesia', name: 'Hidropesía', kind: 'varias', agent: 'Acumulación de líquido en el cuerpo', urgency: 'hoy',
    what: 'El cuerpo se llena de líquido y las escamas se levantan como una piña. Es la señal de un daño interno grave.',
    cause: 'Suele venir de una infección o de un fallo de los riñones, a menudo tras mucho tiempo con agua en mal estado.',
    contagion: { level: 'depende', text: 'La hinchazón no se contagia. La infección que la causa podría afectar a peces débiles.' },
    typical: ['escamas-levantadas', 'panza-hinchada'], possible: ['ojos-saltones', 'quieto', 'herida', 'respira-rapido'],
    steps: ['Separa al pez en un lugar tranquilo, con agua limpia y a su temperatura.', 'Mide el agua del acuario por si afecta a los demás.', 'Llama a un veterinario: muchos peces no se recuperan y puede ayudarte a decidir.'],
    prevention: [CLEAN_WATER, 'Da comida variada y adecuada para tu pez.', 'Actúa pronto ante cualquier llaga o infección.'],
    avoid: 'Una hembra con crías o huevos también tiene el vientre grande, pero sus escamas siguen lisas.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'agujeros-cabeza', name: 'Agujeros en la cabeza', kind: 'varias', agent: 'Erosión de la cabeza y la línea lateral', urgency: 'pronto',
    what: 'Salen hoyos pequeños en la cabeza y, a veces, a lo largo del costado. Es más común en Óscar, Disco y otros cíclidos.',
    cause: 'No hay una sola causa demostrada. Se relaciona con el agua en mal estado, una comida poco variada y los parásitos.',
    contagion: { level: 'depende', text: 'No está demostrado que se contagie.' },
    typical: ['agujeros'], possible: ['caca-blanca', 'delgado', 'quieto'],
    steps: ['Mide el agua, también los nitratos.', 'Haz cambios de agua más seguidos y da comida variada.', ASK_VET],
    prevention: ['Mantén bajos los nitratos con cambios de agua.', 'Da comida variada.', NO_CROWD],
    link: HEALTH_GUIDE,
  },
];

export interface Match { problem: Problem; matched: SignId[] }

const URGENCY_ORDER: readonly Urgency[] = ['hoy', 'pronto', 'observa'];
const TYPICAL_POINTS = 3;

/** Problemas que encajan con lo que se ve, del más al menos parecido; si empatan, primero el más urgente. */
export function findMatches(signs: readonly SignId[]): Match[] {
  return PROBLEMS
    .filter((problem) => problem.typical.some((sign) => signs.includes(sign)))
    .map((problem) => {
      const typical = problem.typical.filter((sign) => signs.includes(sign));
      const possible = problem.possible.filter((sign) => signs.includes(sign));
      return { problem, matched: [...typical, ...possible], score: typical.length * TYPICAL_POINTS + possible.length };
    })
    .sort((a, b) => b.score - a.score || URGENCY_ORDER.indexOf(a.problem.urgency) - URGENCY_ORDER.indexOf(b.problem.urgency))
    .map(({ problem, matched }) => ({ problem, matched }));
}

export function parseSigns(value: string | null): SignId[] {
  const asked = (value ?? '').split(',');
  return SIGNS.filter((sign) => asked.includes(sign.id)).map((sign) => sign.id);
}

export const getSignLabel = (id: SignId): string => SIGNS.find((sign) => sign.id === id)?.label ?? id;

export const WATER_LINK = { href: '/aprende/quimica', label: 'Leer la guía del agua' };
