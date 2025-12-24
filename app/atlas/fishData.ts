// app/atlas/fishData.ts

export interface Fish {
  id: string;
  title: string;
  scientific: string;
  origin: string;
  popularity: string;
  params: {
    temp: string;
    ph: string;
    gh: string;
  };
  aquarium: string;
  behavior: string;
  compatibility: string;
  engineerTip: string;
}

export const fishDatabase: Fish[] = [
  {
    id: 'guppy',
    title: 'Guppy',
    scientific: 'Poecilia reticulata',
    origin: 'Sudamérica (Venezuela, Barbados)',
    popularity: 'El pez más popular del mundo por su fácil reproducción y colores infinitos. Ideal para iniciarse en la acuariofilia.',
    params: { temp: '22-28°C', ph: '7.0 - 8.0', gh: '10 - 25 dGH' },
    aquarium: 'Mínimo 40 Litros. Requiere vegetación densa (Cola de zorro, Ambulia) para que los alevines puedan esconderse de los adultos.',
    behavior: 'Pacífico, muy activo y de nado superior. Los machos exhiben un comportamiento de cortejo constante hacia las hembras.',
    compatibility: 'Mollys, Platys, Corydoras, Caracoles. Evitar peces que muerdan aletas (como Barbus o Bettas).',
    engineerTip: 'Ratio Crítico 1:3. Matemáticamente, mantener 1 macho por cada 3 hembras reduce el estrés de acoso sobre la hembra en un 66% comparado con un ratio 1:1, aumentando su esperanza de vida.'
  },
  {
    id: 'molly',
    title: 'Molly',
    scientific: 'Poecilia sphenops',
    origin: 'Centroamérica y México',
    popularity: 'Famosos por la variedad "Black Molly". Son peces vivíparos robustos que se adaptan a diversas condiciones.',
    params: { temp: '24-28°C', ph: '7.5 - 8.5', gh: '15 - 30 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesitan espacio horizontal para nadar. Agradecen acuarios con algas naturales para pastar.',
    behavior: 'Activo y voraz. Puede ser un poco más dominante que el Guppy a la hora de comer.',
    compatibility: 'Guppys, Xiphos, Peces Arcoiris. Pueden convivir en acuarios salobres.',
    engineerTip: 'Osmorregulación: Al ser peces de aguas duras, añadir 1 cucharada de sal marina por cada 40L mejora su capa mucosa y previene hongos.'
  },
  {
    id: 'platy',
    title: 'Platy',
    scientific: 'Xiphophorus maculatus',
    origin: 'México y Belice',
    popularity: 'El pez ideal para el primer acuario. Resistente, pacífico y disponible en múltiples colores (Rojo, Mickey Mouse, Tuxedo).',
    params: { temp: '20-26°C', ph: '7.0 - 8.0', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 60 Litros. Decoración estándar con troncos y rocas no cortantes.',
    behavior: 'Extremadamente pacífico y social. Ocupa la zona media del acuario.',
    compatibility: 'Cola de Espada, Guppys, Tetras tranquilos, Corydoras.',
    engineerTip: 'Seguridad Física: Son saltadores olímpicos ante el estrés. La ecuación es simple: Hueco en la tapa = Pez en el suelo. Asegura un cierre hermético del acuario.'
  },
  {
    id: 'zebra',
    title: 'Pez Cebra',
    scientific: 'Danio rerio',
    origin: 'Himalayas (India, Pakistán)',
    popularity: 'Muy usado en ciencia por su genética. Tienen rayas horizontales distintivas y son de nado muy rápido.',
    params: { temp: '18-24°C', ph: '6.5 - 7.5', gh: '5 - 12 dGH' },
    aquarium: 'Mínimo 60 Litros, pero debe ser LARGO (mínimo 60-80cm de frontal) para permitir sus sprints de nado.',
    behavior: 'Cardumen estricto (mínimo 6-8 ejemplares). Hiperactivos de superficie. Si están solos se vuelven tímidos o agresivos.',
    compatibility: 'Cualquier pez pacífico que tolere temperaturas frescas (20-22°C).',
    engineerTip: 'Metabolismo Acelerado: Al ser tan activos, su consumo de oxígeno es alto. Asegura que la salida del filtro rompa la superficie del agua.'
  },
  {
    id: 'swordtail',
    title: 'Pez Cola de Espada',
    scientific: 'Xiphophorus hellerii',
    origin: 'Centroamérica',
    popularity: 'Inconfundible: Los machos desarrollan una extensión en la aleta caudal que parece una espada.',
    params: { temp: '22-28°C', ph: '7.0 - 8.0', gh: '10 - 25 dGH' },
    aquarium: 'Mínimo 100 Litros. Necesitan más espacio que los Platys debido a la territorialidad de los machos.',
    behavior: 'Los machos pueden ser agresivos entre ellos. Mantener solo un macho si el acuario es menor a 200L.',
    compatibility: 'Platys, Mollys. Evitar peces lentos a los que puedan molestar.',
    engineerTip: 'Hibridación Genética: Se cruzan con Platys creando híbridos fértiles. Si quieres mantener la "pureza del código genético", nunca los mezcles en el mismo tanque.'
  },
  {
    id: 'cory',
    title: 'Corydoras',
    scientific: 'Corydoras (Paleatus, Panda)',
    origin: 'Sudamérica (Amazonas)',
    popularity: 'El equipo de limpieza por excelencia. Tipos comunes: Pimienta, Panda, Bronce y Albina.',
    params: { temp: '22-26°C', ph: '6.0 - 7.5', gh: 'Blanda a Media' },
    aquarium: 'Mínimo 60 Litros. SUSTRATO DE ARENA FINA OBLIGATORIO para no dañar sus barbillones.',
    behavior: 'Cardumen estricto de fondo (mínimo 6). Respiran aire atmosférico ocasionalmente subiendo a la superficie.',
    compatibility: 'Tetras, Discos, Escalares, Guppys. Prácticamente todos los peces comunitarios.',
    engineerTip: 'Sensores Biológicos: Sus barbillones son extremadamente sensibles. La grava afilada actúa como cuchillas, causando infecciones letales. Usa siempre arena de sílice.'
  },
  {
    id: 'goldfish',
    title: 'Goldfish',
    scientific: 'Carassius auratus',
    origin: 'Asia Oriental (China)',
    popularity: 'El pez más famoso y maltratado. Son carpas de agua fría, no tropicales.',
    params: { temp: '10-24°C', ph: '7.0 - 8.0', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 40L por pez (Variedades Fancy) o 100L por pez (Cometa). NUNCA en bolas de cristal.',
    behavior: 'Pacíficos, torpes al nadar y comen todo lo que les quepa en la boca. Escarban constantemente el sustrato.',
    compatibility: 'Otros Goldfish, Locha de Dojo. Incompatibles con peces tropicales por temperatura.',
    engineerTip: 'Carga Biológica Masiva: Son "máquinas de amoniaco". Los Goldfish generan mucha carga biológica; sobredimensionar el filtro un 20% es el mínimo obligatorio.'
  },
  {
    id: 'ramirezi',
    title: 'Ramirezi (Cíclido Enano)',
    scientific: 'Mikrogeophagus ramirezi',
    origin: 'Colombia y Venezuela (Llanos)',
    popularity: 'Una joya del acuario. Sus colores eléctricos parecen pintados a mano. Son cíclidos pero pacíficos.',
    params: { temp: '26-30°C', ph: '6.0 - 7.0', gh: 'Suave (< 10 dGH)' },
    aquarium: 'Mínimo 60 Litros. Necesitan mucha calidad de agua (cambios frecuentes) y escondites.',
    behavior: 'Territorial pero no agresivo. Forman parejas monógamas muy unidas.',
    compatibility: 'Tetras Cardenal, Corydoras, Discos. Evitar peces muy movidos que los estresen.',
    engineerTip: 'Indicador Biológico: Son muy sensibles a los nitratos. Si pierden color, haz un test de agua inmediatamente; es tu primera señal de alerta temprana.'
  },
  {
    id: 'disco',
    title: 'Pez Disco',
    scientific: 'Symphysodon aequifasciatus',
    origin: 'Amazonas',
    popularity: 'El Rey del Acuario. Planos, redondos y de colores espectaculares. Solo para expertos.',
    params: { temp: '28-31°C', ph: '5.5 - 6.5', gh: 'Muy blanda' },
    aquarium: 'Mínimo 250-300 Litros. Requieren acuarios altos y filtración sobredimensionada.',
    behavior: 'Gregarios (necesitan grupo de 5+). Muy tranquilos y majestuosos al nadar.',
    compatibility: 'Tetras de agua caliente (Cardenales), Corydoras Sterbai. Nunca con peces nerviosos.',
    engineerTip: 'Termodinámica: Al requerir temperaturas tan altas (30°C), el oxígeno disuelto en el agua baja drásticamente. Necesitas oxigenación extra obligatoria.'
  },
  {
    id: 'ancistrus',
    title: 'Ancistrus (Limpiafondos)',
    scientific: 'Ancistrus sp.',
    origin: 'Sudamérica',
    popularity: 'El mejor comedor de algas. Tienen ventosas en la boca y los machos desarrollan "bigotes" en la cabeza.',
    params: { temp: '23-27°C', ph: '6.5 - 7.5', gh: '5 - 15 dGH' },
    aquarium: 'Mínimo 80 Litros. Necesitan troncos de madera natural para la digestión (celulosa).',
    behavior: 'Nocturnos y pacíficos. Pasan el día pegados a cristales o troncos.',
    compatibility: 'Compatible con el 99% de peces tropicales comunitarios.',
    engineerTip: 'Mito del basurero: No comen "suciedad", comen algas. Si no hay algas, morirán de hambre. Debes darles pastillas de fondo vegetales (calabacín, espirulina).'
  },
  {
    id: 'oscar',
    title: 'Pez Óscar',
    scientific: 'Astronotus ocellatus',
    origin: 'Sudamérica',
    popularity: 'Peces con "personalidad de perro". Reconocen a su dueño y comen de la mano. Crecen mucho.',
    params: { temp: '22-26°C', ph: '6.5 - 7.5', gh: '10 - 20 dGH' },
    aquarium: 'Mínimo 300 Litros PARA UN SOLO EJEMPLAR. Crecen hasta 30-35 cm.',
    behavior: 'Depredador inteligente. Comerá cualquier pez que le quepa en la boca.',
    compatibility: 'Otros cíclidos grandes (Severum, Terror Verde) o Plecostomus grandes.',
    engineerTip: 'Fuerza Bruta: Son tan fuertes que pueden romper calentadores de vidrio o mover rocas pesadas. Usa protectores de plástico para el equipo técnico.'
  },
  {
    id: 'kuhli',
    title: 'Locha Kuhli',
    scientific: 'Pangio kuhlii',
    origin: 'Sudeste Asiático',
    popularity: 'Parecen pequeñas serpientes o anguilas rayadas. Son fascinantes de ver reptando por el fondo.',
    params: { temp: '24-30°C', ph: '5.5 - 7.0', gh: 'Suave' },
    aquarium: 'Mínimo 60 Litros. SUSTRATO DE ARENA obligatoria para que puedan enterrarse.',
    behavior: 'Nocturnos y tímidos. Deben vivir en grupos de 3 a 5 para sentirse seguros.',
    compatibility: 'Gambas, Rasboras, Bettas. Totalmente pacíficos.',
    engineerTip: 'Riesgo de Fuga: Son maestros del escape. Pueden meterse por las ranuras del filtro. Cubre la entrada del filtro con una malla fina o esponja.'
  }

];