/** Señales que puede ver el dueño de un pez y problemas con los que encajan. Orienta; no diagnostica. */

export type ZoneId = 'piel' | 'aletas' | 'cabeza' | 'cuerpo' | 'nado' | 'respiracion';

export const ZONES = [
  { id: 'piel', label: 'En la piel', help: 'Puntos, manchas o pelusa', preview: 'puntos-blancos' },
  { id: 'aletas', label: 'En las aletas o la cola', help: 'Rotas, rojas o encogidas', preview: 'aletas-rotas' },
  { id: 'cabeza', label: 'En la cabeza o la boca', help: 'Pelusa, agujeros u ojos raros', preview: 'pelusa-boca' },
  { id: 'cuerpo', label: 'En la panza o el cuerpo', help: 'Hinchado, flaco o torcido', preview: 'panza-hinchada' },
  { id: 'nado', label: 'En cómo nada o actúa', help: 'De lado, quieto o se frota', preview: 'de-lado' },
  { id: 'respiracion', label: 'En cómo respira', help: 'Boquea o respira rápido', preview: 'boquea' },
] as const satisfies readonly { id: ZoneId; label: string; help: string; preview: string }[];

export const SIGNS = [
  { id: 'puntos-blancos', zone: 'piel', label: 'Puntitos blancos, como granos de sal' },
  { id: 'polvo-dorado', zone: 'piel', label: 'Polvo fino dorado, como óxido' },
  { id: 'algodon', zone: 'piel', label: 'Pelusa blanca, como algodón' },
  { id: 'capa-gris', zone: 'piel', label: 'Una capa gris o azulada, como baba' },
  { id: 'mancha-lomo', zone: 'piel', label: 'Una mancha pálida en el lomo' },
  { id: 'herida', zone: 'piel', label: 'Una herida o llaga roja' },
  { id: 'verrugas', zone: 'piel', label: 'Bultos, como una coliflor pequeña' },
  { id: 'hilos', zone: 'piel', label: 'Un hilo que sale de la piel' },
  { id: 'discos', zone: 'piel', label: 'Un bicho plano y redondo pegado' },
  { id: 'aletas-rotas', zone: 'aletas', label: 'Aletas rotas o deshilachadas' },
  { id: 'aletas-borde', zone: 'aletas', label: 'El borde de las aletas rojo o blanco' },
  { id: 'aletas-cerradas', zone: 'aletas', label: 'Aletas pegadas al cuerpo' },
  { id: 'pelusa-boca', zone: 'cabeza', label: 'Pelusa blanca en la boca' },
  { id: 'agujeros', zone: 'cabeza', label: 'Agujeritos en la cabeza' },
  { id: 'ojos-saltones', zone: 'cabeza', label: 'Los ojos muy salidos' },
  { id: 'panza-hinchada', zone: 'cuerpo', label: 'La panza muy hinchada' },
  { id: 'escamas-levantadas', zone: 'cuerpo', label: 'Escamas levantadas, como una piña' },
  { id: 'delgado', zone: 'cuerpo', label: 'Muy flaco, con la panza hundida' },
  { id: 'torcido', zone: 'cuerpo', label: 'La espalda torcida' },
  { id: 'caca-blanca', zone: 'cuerpo', label: 'Caca blanca y larga, como un hilo' },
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

export interface Problem {
  id: string;
  name: string;
  /** Qué es, en una o dos frases. */
  what: string;
  urgency: Urgency;
  /** Señales que más lo distinguen. */
  typical: readonly SignId[];
  /** Señales que también aparecen, pero son comunes a otros problemas. */
  possible: readonly SignId[];
  steps: readonly string[];
  avoid?: string;
  link: { href: string; label: string };
}

const HEALTH_GUIDE = { href: '/aprende/enfermedades', label: 'Leer la guía de enfermedades' };
const ASK_VET = 'Consulta a un veterinario de peces o lleva una foto a una tienda especializada antes de comprar un medicamento.';
const SAME_WATER = 'Cambia una cuarta parte del agua. La nueva debe estar a la misma temperatura y sin cloro.';

export const PROBLEMS: readonly Problem[] = [
  {
    id: 'oxigeno', name: 'Falta de oxígeno', urgency: 'hoy',
    what: 'El pez sube a respirar donde el agua tiene más oxígeno. Suele pasar con agua muy caliente, demasiados peces o el filtro parado.',
    typical: ['boquea'], possible: ['respira-rapido', 'branquias', 'quieto'],
    steps: ['Mira si el filtro funciona y haz que mueva la superficie del agua. Una bomba de aire también sirve.', 'Mira el termómetro: el agua caliente guarda menos oxígeno.', SAME_WATER],
    avoid: 'Betta, gouramis y Corydoras suben a tomar aire de vez en cuando y es normal en ellos.',
    link: { href: '/aprende/filtracion', label: 'Leer la guía del filtro' },
  },
  {
    id: 'agua-toxica', name: 'Agua con amoniaco o nitritos', urgency: 'hoy',
    what: 'Son venenos que salen de la caca y de la comida que sobra. Es muy común en acuarios nuevos. No es una enfermedad: es el agua.',
    typical: ['boquea', 'branquias'], possible: ['quieto', 'respira-rapido', 'aletas-cerradas'],
    steps: ['Mide el amoniaco y los nitritos con un test. Los dos deben marcar cero.', 'Si alguno no marca cero, cambia entre una cuarta parte y la mitad del agua, a la misma temperatura y sin cloro.', 'Da poca comida unos días y repite el test cada día.'],
    avoid: 'No laves el filtro con agua del grifo: el cloro mata las bacterias que limpian el agua.',
    link: { href: '/aprende/ciclado', label: 'Leer la guía del ciclado' },
  },
  {
    id: 'punto-blanco', name: 'Punto blanco (Ich)', urgency: 'hoy',
    what: 'Es un parásito muy contagioso. Cada punto parece un grano de sal.',
    typical: ['puntos-blancos'], possible: ['se-frota', 'respira-rapido', 'aletas-cerradas', 'quieto'],
    steps: ['Trata todo el acuario, no solo al pez con puntos: el parásito también está en el agua.', 'Usa un producto para punto blanco y sigue las instrucciones de su envase.', 'Pon más aire en el agua mientras dura el tratamiento.'],
    avoid: 'No pares al dejar de ver puntos. Sigue los días que indica el envase o volverá.',
    link: { href: '/aprende/ich', label: 'Leer la guía del punto blanco' },
  },
  {
    id: 'terciopelo', name: 'Terciopelo (Oodinium)', urgency: 'hoy',
    what: 'Es un parásito que parece polvo dorado. Se ve mejor alumbrando al pez de lado con una linterna. Puede matar rápido.',
    typical: ['polvo-dorado'], possible: ['se-frota', 'quieto', 'aletas-cerradas', 'respira-rapido'],
    steps: ['Alumbra al pez con una linterna para confirmar que es polvo dorado y no puntos blancos.', 'Separa al pez en otro recipiente con filtro y calentador si puedes.', ASK_VET],
    avoid: 'Muchos productos para terciopelo llevan cobre, que mata a las gambas y los caracoles.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'costia', name: 'Parásito de la baba gris (Costia)', urgency: 'pronto',
    what: 'Es un parásito que hace que el pez suelte mucha baba gris o azulada. Aparece con agua sucia o demasiados peces.',
    typical: ['capa-gris'], possible: ['se-frota', 'quieto', 'aletas-cerradas', 'respira-rapido'],
    steps: [SAME_WATER, 'Aspira la suciedad del fondo y da menos comida.', ASK_VET],
    link: HEALTH_GUIDE,
  },
  {
    id: 'hongos', name: 'Hongos', urgency: 'pronto',
    what: 'Crecen como pelusa sobre una herida o una zona dañada. Casi siempre hay otro problema detrás.',
    typical: ['algodon'], possible: ['herida', 'aletas-rotas', 'pelusa-boca'],
    steps: ['Busca qué le hizo la herida: otro pez o un adorno con filo.', SAME_WATER, 'Pide en la tienda un producto contra hongos y sigue las instrucciones de su envase.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'columnaris', name: 'Bacteria de la boca (Columnaris)', urgency: 'hoy',
    what: 'Parece un hongo, pero es una bacteria. Deja pelusa en la boca o una mancha pálida en el lomo y puede avanzar rápido.',
    typical: ['pelusa-boca', 'mancha-lomo'], possible: ['algodon', 'aletas-rotas', 'respira-rapido', 'quieto'],
    steps: ['Separa al pez enfermo en otro recipiente con filtro si puedes.', SAME_WATER, 'Busca ayuda hoy: suele necesitar un antibiótico que debe indicar un veterinario.'],
    avoid: 'Un producto contra hongos no sirve contra esta bacteria.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'podredumbre', name: 'Aletas podridas', urgency: 'pronto',
    what: 'Una bacteria se come el borde de las aletas. Casi siempre empieza por agua sucia o por una mordida.',
    typical: ['aletas-borde', 'aletas-rotas'], possible: ['aletas-cerradas', 'quieto', 'herida'],
    steps: ['Mide el agua con un test.', SAME_WATER, 'Haz una foto cada dos días. Si el borde avanza hacia el cuerpo, consulta a un veterinario.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'infeccion', name: 'Infección por bacterias', urgency: 'hoy',
    what: 'Una bacteria entra por una herida o cuando el pez está débil. Deja llagas rojas o hace que los ojos se salgan.',
    typical: ['herida', 'ojos-saltones'], possible: ['aletas-rotas', 'panza-hinchada', 'quieto'],
    steps: ['Mira si se golpeó con un adorno o si otro pez lo muerde.', SAME_WATER, 'Si la llaga crece o hay más de un pez así, consulta a un veterinario: puede necesitar un antibiótico.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'mordidas', name: 'Mordidas de otro pez', urgency: 'pronto',
    what: 'Las aletas tienen trozos arrancados porque un compañero lo persigue.',
    typical: ['perseguido', 'aletas-rotas'], possible: ['herida', 'quieto', 'aletas-cerradas'],
    steps: ['Mira el acuario diez minutos sin moverte para ver quién muerde.', 'Separa al que muerde o al herido.', 'Comprueba si tus peces pueden vivir juntos.'],
    link: { href: '/compatibilidad', label: 'Ver si pueden vivir juntos' },
  },
  {
    id: 'flotabilidad', name: 'Problema para flotar', urgency: 'pronto',
    what: 'El pez no controla si sube o baja. Puede venir de comer demasiado, del agua, de un golpe o de una infección.',
    typical: ['de-lado', 'flota'], possible: ['panza-hinchada', 'quieto'],
    steps: ['Mide el agua y mira la temperatura: es la causa que más se olvida.', 'Da menos comida, de la adecuada para tu pez.', 'Si en unos días sigue igual, consulta a un veterinario.'],
    link: { href: '/aprende/nutricion', label: 'Leer la guía de alimentación' },
  },
  {
    id: 'hidropesia', name: 'Hinchazón por líquido (hidropesía)', urgency: 'hoy',
    what: 'El cuerpo se llena de líquido y las escamas se levantan. Es la señal de un daño interno grave.',
    typical: ['escamas-levantadas', 'panza-hinchada'], possible: ['ojos-saltones', 'quieto', 'herida', 'respira-rapido'],
    steps: ['Separa al pez en un lugar tranquilo, con agua limpia y a su temperatura.', 'Mide el agua del acuario por si afecta a los demás.', 'Llama a un veterinario: muchos peces no se recuperan y puede ayudarte a decidir.'],
    avoid: 'Una hembra con crías o huevos también tiene la panza grande, pero sus escamas siguen lisas.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'parasitos-internos', name: 'Parásitos en la tripa', urgency: 'pronto',
    what: 'Viven dentro del pez, que adelgaza aunque coma. Un día suelto de caca blanca puede ser solo que comió poco.',
    typical: ['caca-blanca'], possible: ['delgado', 'quieto', 'agujeros'],
    steps: ['Mira si la caca blanca se repite varios días.', 'Comprueba que come y que otros peces no le quitan la comida.', ASK_VET],
    link: HEALTH_GUIDE,
  },
  {
    id: 'agujeros-cabeza', name: 'Agujeros en la cabeza', urgency: 'pronto',
    what: 'Es más común en Óscar, Disco y otros cíclidos. No hay una sola causa clara: se relaciona con el agua, la comida y los parásitos.',
    typical: ['agujeros'], possible: ['caca-blanca', 'delgado', 'quieto'],
    steps: ['Mide el agua, también los nitratos.', 'Haz cambios de agua más seguidos y da comida variada.', ASK_VET],
    link: HEALTH_GUIDE,
  },
  {
    id: 'tuberculosis', name: 'Tuberculosis de los peces', urgency: 'pronto',
    what: 'Es una bacteria que avanza despacio: el pez adelgaza, se tuerce o tiene llagas. Un pez viejo o que nació torcido puede parecerse.',
    typical: ['torcido', 'delgado'], possible: ['herida', 'quieto', 'ojos-saltones'],
    steps: ['Separa al pez de los demás.', 'Usa guantes: esta bacteria puede infectar una herida de tu piel. Lávate las manos después.', 'Consulta a un veterinario: solo un análisis lo confirma.'],
    avoid: 'Si tienes las defensas bajas, pide a otra persona que limpie el acuario.',
    link: HEALTH_GUIDE,
  },
  {
    id: 'linfocistis', name: 'Bultos por un virus (linfocistis)', urgency: 'observa',
    what: 'Son bultos que parecen una coliflor pequeña. Suelen ser más feos que peligrosos y muchos se van solos.',
    typical: ['verrugas'], possible: [],
    steps: ['No arranques los bultos.', 'Mantén el agua limpia y evita el estrés.', 'Si crecen o le tapan la boca, consulta a un veterinario.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'gusano-ancla', name: 'Gusano ancla', urgency: 'pronto',
    what: 'Es un parásito que se clava en la piel. Se ve como un hilo que cuelga de un punto rojo.',
    typical: ['hilos'], possible: ['herida', 'se-frota'],
    steps: ['Mira si hay hilos en los demás peces.', 'Pide a un veterinario que lo retire: si tiras mal, una parte se queda dentro.', 'Trata también el acuario, porque deja crías en el agua.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'piojo', name: 'Piojo de pez', urgency: 'pronto',
    what: 'Es un parásito plano y casi transparente que camina sobre la piel del pez.',
    typical: ['discos'], possible: ['se-frota', 'herida'],
    steps: ['Mira a los demás peces con una linterna.', 'Consulta cómo retirarlo sin hacer daño al pez.', 'Trata también el acuario, porque deja crías en el agua.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'gusanos-branquias', name: 'Gusanos en la piel o las branquias', urgency: 'pronto',
    what: 'Son tan pequeños que no se ven. El pez se rasca o respira con esfuerzo.',
    typical: ['se-frota', 'respira-rapido'], possible: ['branquias', 'herida', 'aletas-cerradas'],
    steps: ['Mide el agua primero: el agua mala también hace que se frote.', 'Pon más aire en el agua.', 'Consulta a un veterinario: hace falta un microscopio para confirmarlo.'],
    link: HEALTH_GUIDE,
  },
  {
    id: 'estres', name: 'Estrés o agua que no le va bien', urgency: 'observa',
    what: 'Un pez recién llegado, con frío o molesto se esconde, no come y cierra las aletas.',
    typical: ['aletas-cerradas', 'quieto'], possible: ['se-frota'],
    steps: ['Mira la temperatura y compárala con la que pide su ficha.', 'Mide el agua con un test.', 'Dale un sitio para esconderse y poca luz un par de días.'],
    link: { href: '/peces', label: 'Buscar la ficha de mi pez' },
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
