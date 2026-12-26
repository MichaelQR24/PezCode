import { seriouslyFish, type SpeciesGuide } from './types';

export const LIVEBEARER_GUIDES: Record<string, SpeciesGuide> = {
  platy: {
    lead: 'El platy es un pez pequeño, tranquilo y de muchos colores que pare crías ya formadas. Es una buena primera especie si el agua de tu casa es dura. En agua blanda y ácida se debilita, aunque el acuario esté limpio.',
    adultSize: 'Hasta 5 cm',
    group: 'Más hembras que machos',
    diet: 'Come de todo, con parte vegetal',
    fits: ['Tienes agua dura y con pH por encima de 7.', 'Buscas un pez pacífico para un acuario comunitario.', 'Aceptas que habrá crías si juntas machos y hembras.'],
    avoid: ['Tu agua es blanda o mantienes peces de agua ácida, como el neón verde.', 'No tienes dónde poner las crías.'],
    sections: [
      { title: 'El agua decide más que el tamaño del acuario', text: [
        'Los platys vienen de arroyos y ríos de la costa atlántica de México y Centroamérica, donde el agua lleva muchos minerales. Por eso conviene medir la dureza (GH) antes de comprarlos. Si sale por debajo de 10, elige otro pez o prepara el agua con sales minerales para acuario.',
        'No necesitan una decoración especial. Un acuario con plantas y una zona libre para nadar les va bien, y las plantas densas dan refugio a las hembras y a las crías.',
      ] },
      { title: 'Machos, hembras y descanso', text: [
        'El macho es más pequeño y tiene la aleta anal en forma de varilla, que se llama gonopodio. La hembra es más ancha y conserva la aleta en forma de abanico.',
        'Los machos se toleran entre ellos, pero persiguen a las hembras sin parar. Con varias hembras por cada macho, la atención se reparte. Si no quieres crías, compra solo machos o solo hembras. Una hembra adulta puede llegar ya preñada de la tienda.',
      ] },
      { title: 'Qué hacer cuando hay crías', text: [
        'La gestación dura entre cuatro y seis semanas, y una camada puede llegar a 80 crías. Los adultos se comen muchas. Para salvarlas, pasa a la hembra a otro acuario antes del parto y devuélvela después. Las cajitas de cría dentro del acuario la estresan.',
        'Las crías comen desde el primer día escamas molidas o artemia recién nacida. Dales poca cantidad, dos o tres veces al día.',
      ] },
      { title: 'Cómo elegirlo en la tienda', text: [
        'Muchos platys de criadero son menos resistentes que antes por la cría entre parientes. Elige los que nadan con las aletas abiertas y se acercan a comer. Evita los que tienen el vientre hundido o se quedan quietos temblando, incluso si el resto del acuario se ve bien.',
      ] },
    ],
    faqs: [
      { question: '¿Puedo juntar platys con colas de espada?', answer: 'Pueden vivir juntos, pero son parientes cercanos y se cruzan. Si quieres mantener una variedad, no los mezcles.' },
      { question: '¿Necesitan sal en el agua?', answer: 'No. Lo que necesitan son minerales, sobre todo calcio y magnesio. La sal común no sube la dureza.' },
      { question: '¿Qué hago con tantas crías?', answer: 'Pregunta antes en una tienda o en un club si las aceptan. Nunca las sueltes en un río o un lago.' },
    ],
    sources: [seriouslyFish('xiphophorus-maculatus', 'Xiphophorus maculatus')],
  },
  molly: {
    lead: 'El molly es más grande y más exigente que el guppy o el platy. Necesita agua dura, espacio para nadar y bastante comida vegetal. Cuando se mece sin avanzar o tiene las aletas pegadas, lo primero que hay que medir es el agua.',
    adultSize: 'Hasta 8 cm',
    group: 'Varias hembras por macho',
    diet: 'Mucho vegetal, además de alimento seco',
    fits: ['Tu agua es dura, con GH de 15 o más.', 'Tienes un acuario largo, no solo alto.', 'Quieres un pez que picotee algas todo el día.'],
    avoid: ['Tu agua es blanda o ácida: ahí enferma con más facilidad.', 'Buscas un pez para un acuario pequeño.'],
    sections: [
      { title: 'Por qué el molly enferma en agua blanda', text: [
        'En la naturaleza vive en aguas cargadas de calcio y magnesio, desde México hasta el norte de Sudamérica. En agua blanda gasta mucha energía para mantener sus sales y se vuelve más propenso a las enfermedades.',
        'La sal no es obligatoria. Los mollys suelen ir mejor en agua un poco salobre, pero muchas plantas y peces de fondo no la soportan. En un acuario comunitario, lo importante es que el agua sea dura.',
      ] },
      { title: 'Un pez que pasta', text: [
        'Ofrece escamas con espirulina, obleas de algas y espinaca o calabacín escaldados. El alimento de proteína sirve de complemento, no de base. Un molly que solo come escamas corrientes puede engordar y tener problemas de digestión.',
        'También raspa algas de las piedras y las hojas. Ayuda a mantenerlas a raya, pero no limpia el acuario por ti.',
      ] },
      { title: 'Compañeros que beben la misma agua', text: [
        'Es pacífico, así que el límite no es el carácter sino el agua. Combina con platys, guppys, algunos peces arcoíris y otros peces que aceptan agua dura. No lo pongas con neones verdes, ramirezis o discos, que piden lo contrario.',
      ] },
      { title: 'Crías y cruces', text: [
        'El macho es más pequeño y tiene gonopodio. La gestación puede durar unas ocho semanas y dar hasta 120 crías. Los adultos se las comen si no hay plantas densas.',
        'El molly común se cruza con facilidad con el molly de vela. De ahí vienen muchas variedades de tienda, y por eso su tamaño adulto cambia de un ejemplar a otro.',
      ] },
    ],
    faqs: [
      { question: 'Mi molly se balancea en el mismo sitio, ¿qué le pasa?', answer: 'Suele ser una señal de que el agua no le va bien. Mide temperatura, amoniaco, nitritos y dureza ese mismo día.' },
      { question: '¿Es buena idea comprar mollys «balón»?', answer: 'No la recomendamos. Su cuerpo corto es una malformación que puede darle problemas para nadar y digerir.' },
      { question: '¿Vale para principiantes?', answer: 'Sí, si tu agua es dura. Con agua blanda es más fácil empezar con otra especie.' },
    ],
    sources: [seriouslyFish('poecilia-sphenops', 'Poecilia sphenops')],
  },
  swordtail: {
    lead: 'El cola de espada es un pez activo y saltador que necesita un acuario largo. La «espada» es una prolongación de la cola que solo tienen los machos. Dos machos en poco espacio se pasan el día discutiendo quién manda.',
    adultSize: 'Hasta 14 cm, sin contar la espada',
    group: 'Un macho con varias hembras',
    diet: 'Come de todo',
    fits: ['Tienes un acuario de un metro o más de largo.', 'Tu agua es entre media y dura.', 'Quieres un pez grande pero sociable.'],
    avoid: ['Solo puedes poner un acuario pequeño.', 'Tienes el acuario sin tapa.'],
    sections: [
      { title: 'Espacio para correr', text: [
        'Los adultos viven en las zonas con más corriente de ríos y arroyos, y los jóvenes en las orillas tranquilas. En casa agradecen un acuario largo, agua en movimiento y una zona despejada delante. Las plantas del fondo y los troncos cortan la vista entre los machos.',
        'Saltan. Una tapa bien cerrada evita la mayoría de los accidentes, sobre todo en los primeros días.',
      ] },
      { title: 'La jerarquía de los machos', text: [
        'Varios machos en un espacio cerrado forman un orden de mando y gastan mucho tiempo en mantenerlo. El que pierde se esconde y come menos. Lo más sencillo es tener un solo macho con tres o más hembras.',
        'Si quieres varios machos, piensa en un acuario mucho mayor, con escondites repartidos y suficientes hembras.',
      ] },
      { title: 'Distinguir macho y hembra', text: [
        'El macho tiene la espada en la parte baja de la cola y el gonopodio bajo el vientre. La hembra es más grande y ancha. Un joven sin espada todavía puede ser macho, así que mira la aleta anal antes de elegir.',
        'La hembra guarda esperma durante meses. Puede tener varias camadas aunque ya no haya ningún macho.',
      ] },
      { title: 'Comida', text: [
        'Acepta casi todo: escamas o gránulos de calidad como base, y dafnia, artemia o larva roja congeladas algunas veces por semana. Añade algo vegetal. La espada crece con la edad y depende de la herencia; ningún alimento hace milagros.',
      ] },
    ],
    faqs: [
      { question: '¿Las hembras se convierten en machos?', answer: 'Algunos machos se desarrollan tarde y antes parecen hembras. De ahí viene gran parte de esa creencia.' },
      { question: '¿Puede vivir con platys?', answer: 'Sí por agua y carácter, pero se cruzan entre ellos y las crías serán mezcla.' },
      { question: '¿Necesita calentador?', answer: 'Aguanta agua más fresca que otros peces tropicales. En una casa con cambios bruscos entre el día y la noche, el calentador evita sobresaltos.' },
    ],
    sources: [seriouslyFish('xiphophorus-hellerii', 'Xiphophorus hellerii')],
  },
  'guppy-endler': {
    lead: 'El endler es un pariente pequeño del guppy. El macho mide poco más de dos centímetros y brilla como una chispa verde y naranja. Se reproduce muy rápido y se cruza con los guppys, así que conviene tenerlos separados.',
    adultSize: 'Unos 2,5 cm; las hembras, algo más',
    group: 'Grupo, con más hembras que machos',
    diet: 'Come de todo, con algo vegetal',
    fits: ['Tienes agua dura y un acuario pequeño y con plantas.', 'Quieres un pez vistoso solo o con gambas.', 'Puedes mantener solo machos si no quieres crías.'],
    avoid: ['Ya tienes guppys en ese acuario.', 'Tus otros peces son grandes o muy rápidos.'],
    sections: [
      { title: 'De una laguna de Venezuela', text: [
        'Se conoció por los peces de la Laguna de Patos, en el noreste de Venezuela. Se cree que allí ya desapareció por la contaminación. También vive en las lagunas cercanas de Campoma y Buena Vista.',
        'Por eso algunos aficionados guardan líneas puras y apuntan de dónde vienen sus peces. Si te interesa ayudar, compra a un criador que lo pueda decir.',
      ] },
      { title: '¿Endler puro o híbrido?', text: [
        'El endler y el guppy tienen crías fértiles juntos. Muchos peces que se venden como endler son mezcla. No es un problema para tenerlos en casa, pero no los presentes como puros ni los mezcles con una línea cuidada.',
        'Una cola muy grande, en abanico, suele indicar mezcla con guppy.',
      ] },
      { title: 'Un acuario pequeño, pero estable', text: [
        'Ensucian poco y les basta un filtro suave, como uno de esponja, que además no se traga a las crías. Las plantas flotantes y el musgo dan sombra y escondites.',
        'Un acuario pequeño se calienta y se ensucia más rápido que uno grande. Cambia parte del agua cada semana y no pases de unos pocos adultos al empezar.',
      ] },
      { title: 'Crías cada tres semanas', text: [
        'La hembra pare entre 5 y 25 crías cada 23 o 24 días. Con dos o tres parejas, en pocos meses el acuario estará lleno. La forma fácil de evitarlo es tener solo machos, que conviven bien y son los de más color.',
      ] },
    ],
    faqs: [
      { question: '¿Puede vivir con gambas?', answer: 'Con las adultas, sí. Puede comerse alguna cría de gamba, así que añade musgo denso.' },
      { question: '¿Y con un betta?', answer: 'No lo aconsejamos. El movimiento y el brillo de los machos pueden hacer que el betta los persiga.' },
      { question: '¿Cómo sé si es una hembra?', answer: 'Es más grande, plateada y redonda, y casi siempre está preñada.' },
    ],
    sources: [seriouslyFish('poecilia-wingei', 'Poecilia wingei')],
  },
};
