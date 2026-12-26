import { seriouslyFish, type SpeciesGuide } from './types';

export const SCHOOLING_GUIDES: Record<string, SpeciesGuide> = {
  'neon-verde': {
    lead: 'El neón verde es más pequeño que el neón común y su línea azul verdosa llega hasta la cola. Es un pez de aguas negras: muy blandas, ácidas y del color del té. Con agua dura del grifo no suele ir bien.',
    adultSize: 'Hasta 2,5 cm',
    group: 'Ocho o diez como mínimo',
    diet: 'Alimento muy pequeño y variado',
    fits: ['Tu agua es muy blanda o usas agua de ósmosis.', 'Quieres un acuario oscuro, con hojas y raíces.', 'Tus otros peces son diminutos y tranquilos.'],
    avoid: ['Tu agua es dura.', 'Tienes escalares u otros peces que puedan comérselo.', 'Es tu primer acuario.'],
    sections: [
      { title: 'Tres neones que se confunden', text: [
        'En el neón común el rojo ocupa la mitad trasera y la línea azul termina antes de la cola. En el neón verde la línea es más verdosa y llega hasta la base de la cola, con poco rojo. El cardenal tiene el rojo de punta a punta y es el más grande de los tres.',
        'Importa distinguirlos porque el neón verde es el que pide el agua más ácida y blanda.',
      ] },
      { title: 'Cómo preparar un agua así', text: [
        'Vive solo en aguas negras, en las cabeceras de los ríos de selva. El agua lleva casi cero minerales y mucho color de hojas.',
        'En casa se consigue mezclando agua de ósmosis con agua del grifo tratada, y añadiendo hojas secas para acuario. Ve despacio y mide el pH y el GH cada semana. El agua muy blanda cambia de pH con facilidad.',
      ] },
      { title: 'Boca pequeña, comida pequeña', text: [
        'Los gránulos normales no le caben. Usa alimento en polvo fino o escamas trituradas, y completa con artemia recién nacida, dafnia pequeña o larvas de mosquito picadas. Mejor dos tomas pequeñas que una grande.',
      ] },
      { title: 'Con quién ponerlo', text: [
        'Lo más seguro es un acuario solo para ellos. También encajan corydoras pequeñas y otros tetras diminutos. En grupo de diez o más dejan de esconderse, y es entonces cuando se ve el reflejo verde.',
      ] },
    ],
    faqs: [
      { question: '¿Lo puedo juntar con neones comunes?', answer: 'Se toleran, pero el neón común prefiere agua más fresca. Es mejor elegir una de las dos especies.' },
      { question: '¿Se reproduce en casa?', answer: 'Hay muy poca información fiable. La mayoría de los que se venden son capturados.' },
      { question: '¿Por qué pierden color por la noche?', answer: 'Es normal en los neones. El color vuelve un rato después de encender la luz.' },
    ],
    sources: [seriouslyFish('paracheirodon-simulans', 'Paracheirodon simulans')],
  },
  borrachito: {
    lead: 'El borrachito tiene la nariz roja y la cola a rayas blancas y negras. Nada tan junto a los suyos que el grupo parece un solo animal. Ese rojo sirve de aviso: cuando se apaga, algo en el agua no va bien.',
    adultSize: 'Hasta 5 cm',
    group: 'Diez o más',
    diet: 'Alimento seco fino y congelado pequeño',
    fits: ['Tienes un acuario de 90 cm o más de largo.', 'Quieres ver un cardumen de verdad.', 'Tu agua es de blanda a media.'],
    avoid: ['Tu agua es alcalina: pierde el color.', 'Solo tienes sitio para cuatro o cinco.'],
    sections: [
      { title: 'El rojo como termómetro', text: [
        'La cara roja palidece con el estrés, el agua alcalina, los nitritos o un traslado. Si todo el grupo pierde el rojo a la vez, mide el agua antes de cambiar nada. Si solo lo pierde uno, obsérvalo aparte: puede estar enfermo.',
        'Recién llegado de la tienda es normal verlo pálido. Suele recuperarse en unos días.',
      ] },
      { title: 'Tres peces casi iguales', text: [
        'Con el nombre de borrachito se venden tres especies. En esta, el rojo no pasa mucho de la cabeza y hay una línea oscura fina que sale de la cola hacia el cuerpo. En el borrachito verdadero el rojo llega más allá de las branquias y casi no hay línea.',
        'El tercero, Petitella georgiae, tiene esa línea ancha y no tiene mancha en la parte baja de la base de la cola.',
      ] },
      { title: 'Un pasillo para nadar', text: [
        'Viene de ríos de aguas negras del Orinoco y del bajo Amazonas. Nada de lado a lado, así que cuenta más el largo que la altura. Planta los lados y el fondo, y deja libre el centro.',
        'No compite bien con peces mucho más grandes o muy inquietos.',
      ] },
      { title: 'Cría para quien quiera intentarlo', text: [
        'Necesita un acuario aparte, casi a oscuras, con agua blanda y ácida a unos 27 o 28 °C. Desova al anochecer y los huevos nacen en 24 a 36 horas. Los adultos se los comen, así que hay que retirarlos.',
      ] },
    ],
    faqs: [
      { question: '¿Cuántos hacen falta para que naden juntos?', answer: 'A partir de diez se nota. Con quince o veinte el efecto es mucho mayor.' },
      { question: '¿Puede vivir con discos?', answer: 'Es una compañía habitual, porque aceptan agua blanda y cálida. No pases de 28 °C de forma continua.' },
      { question: '¿Es buen pez para empezar?', answer: 'Mejor como segundo pez, cuando el acuario ya lleva unos meses estable.' },
    ],
    sources: [seriouslyFish('hemigrammus-rhodostomus', 'Petitella rhodostoma')],
  },
  'borrachito-verdadero': {
    lead: 'En este borrachito el rojo es más intenso y pasa de las branquias. Forma cardúmenes muy apretados y es el que más se vende con ese nombre. Hoy su nombre científico es Petitella bleheri; antes era Hemigrammus bleheri.',
    adultSize: 'Hasta 5 cm',
    group: 'Diez o más',
    diet: 'Alimento seco fino y congelado pequeño',
    fits: ['Quieres el borrachito de rojo más llamativo.', 'Tienes un acuario largo y maduro.', 'Tus otros peces son tranquilos y sudamericanos.'],
    avoid: ['Tu agua es dura y alcalina.', 'Tu acuario es nuevo.'],
    sections: [
      { title: 'La forma rápida de identificarlo', text: [
        'Mira dónde termina el rojo. Aquí cubre toda la cabeza y sigue un poco por el cuerpo. En el otro borrachito se corta antes. Fíjate solo en peces sanos y tranquilos, porque uno estresado pierde el rojo y engaña.',
        'Después mira la cola: en este casi no hay línea negra que avance por el cuerpo.',
      ] },
      { title: 'Por qué cambió de nombre', text: [
        'Los estudios de parentesco juntaron a los tres borrachitos en un mismo género, Petitella. En las tiendas y en muchos libros sigue apareciendo Hemigrammus bleheri. Es el mismo pez.',
      ] },
      { title: 'Aguas de té en Colombia y Brasil', text: [
        'Vive en afluentes del río Meta y del río Negro, con agua muy ácida y marrón por las hojas. En casa le va bien el agua blanda, con luz suave, raíces y fondo oscuro.',
        'Lo que más le afecta es la falta de estabilidad. Haz cambios de agua pequeños y frecuentes en vez de uno enorme al mes.',
      ] },
      { title: 'Llegar a casa sin perder peces', text: [
        'Es sensible a los traslados. Apaga la luz, deja flotar la bolsa y mezcla agua del acuario poco a poco. No añadas en la misma semana otros peces. Dale comida fina al día siguiente, no el mismo día.',
      ] },
    ],
    faqs: [
      { question: '¿Puedo mezclar los dos borrachitos?', answer: 'Nadan juntos y se cuidan igual. Si quieres criarlos, sepáralos.' },
      { question: '¿Cómo distingo a las hembras?', answer: 'Las adultas son claramente más redondas. No hay diferencia de color.' },
      { question: '¿Cuánto tardan en nacer las crías?', answer: 'Los huevos nacen en 24 a 36 horas y las crías nadan tres o cuatro días después.' },
    ],
    sources: [seriouslyFish('hemigrammus-bleheri', 'Petitella bleheri')],
  },
  'pez-hacha': {
    lead: 'El pez hacha mármol vive pegado a la superficie. Su pecho profundo le da la fuerza para saltar fuera del agua cuando se asusta. La tapa cerrada no es un consejo: es lo que decide si vive o no.',
    adultSize: 'Hasta 3,5 cm',
    group: 'Diez o más',
    diet: 'Insectos y alimento que flota',
    fits: ['Tu acuario tiene tapa sin huecos.', 'Quieres dar vida a la zona de arriba.', 'Tu agua es blanda y con plantas flotantes.'],
    avoid: ['Tu acuario es abierto.', 'Tienes peces que empujan o persiguen en la superficie.'],
    sections: [
      { title: 'Un pez que salta de verdad', text: [
        'En la naturaleza salta para escapar. En casa lo hace al encender la luz de golpe, al dar un golpe en el cristal o al abrir la tapa. Cubre también los pasos de los tubos y los cables.',
        'Las plantas flotantes ayudan mucho: con techo encima se siente protegido y salta menos. Enciende primero la luz de la habitación y después la del acuario.',
      ] },
      { title: 'Solo come arriba', text: [
        'Su boca mira hacia arriba. No baja a por lo que se hunde. Usa alimento seco que flote, y añade dafnia, artemia o moscas de la fruta sin alas.',
        'El filtro no debe hundir la comida al instante. Apágalo unos minutos mientras comen, y acuérdate de volver a encenderlo.',
      ] },
      { title: 'Río Negro en casa', text: [
        'Parece vivir solo en aguas negras de la cuenca del río Negro, en arroyos y bosques inundados con ramas sobre el agua. Un fondo oscuro, hojas secas y poca luz le quitan el miedo.',
      ] },
      { title: 'Un acuario por pisos', text: [
        'Como no baja nunca, deja libres el centro y el fondo. Combina con tetras tranquilos en el medio y corydoras abajo. También sirve para que los cíclidos enanos tímidos se sientan seguros y salgan más.',
      ] },
    ],
    faqs: [
      { question: '¿Vuela?', answer: 'Salta y puede recorrer un tramo corto por el aire, pero no vuela como un ave.' },
      { question: '¿Por qué se quedan quietos en un rincón?', answer: 'Suele ser miedo. Aumenta el grupo, baja la luz y añade plantas flotantes.' },
      { question: '¿Se cría en acuario?', answer: 'No hay registros fiables de esta especie en acuarios de aficionados.' },
    ],
    sources: [seriouslyFish('carnegiella-strigata', 'Carnegiella strigata')],
  },
  'killi-payaso': {
    lead: 'El killi payaso es una joya de tres centímetros con bandas negras y una cola que parece una llama. Vive justo bajo la superficie. Se ve mejor en un acuario pequeño pensado para él que perdido en uno comunitario.',
    adultSize: 'Hasta 3,5 cm',
    group: 'Ocho o diez',
    diet: 'Presas pequeñas, vivas o congeladas',
    fits: ['Puedes darle alimento vivo o congelado pequeño a diario.', 'Quieres un acuario maduro, plantado y con poca luz.', 'Tu agua es blanda y ácida.'],
    avoid: ['Tu agua cambia mucho de un día a otro.', 'Tus peces son grandes o rápidos.'],
    sections: [
      { title: 'Un pez de pantano', text: [
        'Vive en pantanos y arroyos lentos de Guinea, Sierra Leona y Liberia, siempre entre plantas. Las flotantes con raíces largas son su lugar favorito. Añade musgo, anubias y hojas en el fondo.',
        'El filtro debe mover poco el agua. Uno de esponja es suficiente.',
      ] },
      { title: 'Comer bien es lo difícil', text: [
        'Acepta algo de alimento seco, pero con eso solo se apaga. Necesita cada día algo de artemia recién nacida, dafnia o gusanos pequeños. Si no puedes darle ese tipo de comida, es mejor otro pez.',
        'Preparar artemia en casa es barato: basta un recipiente con agua salada, aire y un día de espera.',
      ] },
      { title: 'Machos y hembras', text: [
        'El macho es más grande y colorido, y tiene las aletas más largas. En un grupo de ocho con más hembras que machos, los machos se muestran las aletas sin hacerse daño.',
      ] },
      { title: 'Huevos entre las raíces', text: [
        'Pone los huevos entre el musgo o las raíces flotantes. A 24 o 25 °C tardan de nueve a doce días en nacer. Las crías mayores se comen a las pequeñas, así que sepáralas por tamaño.',
        'Si quieres criarlo, no pongas caracoles ni gambas en ese acuario, porque se comen los huevos.',
      ] },
    ],
    faqs: [
      { question: '¿Es de los killis que viven solo un año?', answer: 'No. No depende de charcas que se secan, como los killis anuales.' },
      { question: '¿Salta?', answer: 'Sí. Usa una tapa sin huecos y baja un poco el nivel del agua.' },
      { question: '¿Puede vivir con un betta?', answer: 'No lo aconsejamos. Los dos usan la superficie y el killi sale perdiendo.' },
    ],
    sources: [seriouslyFish('epiplatys-annulatus', 'Epiplatys annulatus')],
  },
  arlequin: {
    lead: 'La rasbora arlequín se reconoce por su triángulo negro sobre un cuerpo cobrizo. Es tranquila, dura muchos años y acepta aguas distintas. Es de los mejores peces de cardumen para empezar.',
    adultSize: 'Hasta 4,5 cm',
    group: 'Ocho o diez',
    diet: 'Alimento seco pequeño y congelado',
    fits: ['Es tu primer cardumen.', 'Tienes un acuario plantado de 60 cm.', 'Quieres compañía para un gourami tranquilo.'],
    avoid: ['Tu agua es muy dura.', 'Tienes peces grandes que puedan comérsela.'],
    sections: [
      { title: 'Arroyos de bosque', text: [
        'Vive en arroyos lentos de Malasia, Tailandia y otras zonas del sudeste asiático, entre plantas del género Cryptocoryne. El agua es blanda, algo ácida y con poca luz.',
        'Un fondo oscuro y plantas en los lados hacen que el cobre de su cuerpo se vea mucho más. Bajo una luz muy fuerte y con arena blanca se pone pálida.',
      ] },
      { title: 'El triángulo dice si es macho', text: [
        'En el macho el triángulo negro tiene el borde recto y bien marcado. En la hembra la esquina de abajo es más redondeada, y su vientre es más ancho. Se ve bien cuando comparas varias juntas.',
      ] },
      { title: 'Una puesta poco común', text: [
        'La mayoría de peces parecidos suelta los huevos al azar. La arlequín los pega debajo de una hoja ancha, con el cuerpo boca abajo. Nacen en 24 a 48 horas. Los padres no los cuidan y se los comen, de modo que en el acuario comunitario casi nunca salen adelante.',
      ] },
      { title: 'Comida y compañía', text: [
        'En la naturaleza caza bichos muy pequeños. Dale escamas trituradas o gránulos finos, y dafnia o artemia un par de veces por semana. Convive con corydoras, gouramis tranquilos, kuhlis y otras rasboras.',
      ] },
    ],
    faqs: [
      { question: '¿Es lo mismo que la rasbora espei?', answer: 'No. La espei es más delgada, más naranja y tiene una marca fina en vez de un triángulo ancho.' },
      { question: '¿Puede vivir con un betta?', answer: 'Suele ser de las mejores opciones en un acuario de 60 litros o más, pero depende del betta. Ten un plan para separarlos.' },
      { question: '¿Cuántas pongo en 60 litros?', answer: 'Un grupo de ocho, si es el único cardumen.' },
    ],
    sources: [seriouslyFish('trigonostigma-heteromorpha', 'Trigonostigma heteromorpha')],
  },
  zebra: {
    lead: 'El pez cebra es rayado, rápido y muy resistente. Es pequeño, pero nada como si fuera grande, y por eso necesita un acuario largo. Vive bien en agua fresca, sin el calor que piden otros tropicales.',
    adultSize: 'Hasta 5 cm',
    group: 'Ocho o diez',
    diet: 'Come de todo, sobre todo arriba',
    fits: ['Tu casa es templada y el acuario no pasa de 25 °C.', 'Tienes un acuario de 80 o 90 cm de largo.', 'Es tu primer acuario con cardumen.'],
    avoid: ['Tienes peces lentos o de aletas largas.', 'Tu acuario es de agua caliente, con discos o ramirezis.'],
    sections: [
      { title: 'Largo antes que alto', text: [
        'Viene de charcas, arrozales y arroyos lentos del noreste de la India y de Bangladés. En casa pasa el día haciendo carreras de un lado a otro.',
        'En un cubo de 40 cm no puede hacerlo y paga con persecuciones. Un acuario de 80 litros largo le sirve mejor que uno de 100 alto.',
      ] },
      { title: 'Un grupo pequeño se pelea', text: [
        'Con tres o cuatro, uno manda y persigue a los demás. Con ocho o más las carreras se reparten y nadie recibe todo. Si ves a uno siempre escondido, añade compañeros antes de separarlo.',
      ] },
      { title: 'Huevos sin cuidados', text: [
        'La hembra es más redonda y algo menos amarilla. Sueltan los huevos al amanecer y se los comen enseguida. Quien quiere criarlos pone una malla o canicas en el fondo, para que los huevos caigan donde los adultos no llegan.',
        'Las crías son diminutas y al principio necesitan alimento líquido o infusorios.',
      ] },
      { title: 'Delgadez que no se pasa', text: [
        'Un pez cebra que come pero sigue adelgazando puede tener una infección interna por parásitos muy pequeños, común en la especie. Sepáralo del grupo y consulta. No compres peces de un acuario donde veas varios flacos.',
      ] },
    ],
    faqs: [
      { question: '¿Puede vivir sin calentador?', answer: 'Si el agua se queda entre 18 y 24 °C todo el año, sí. Lo que le daña son los cambios bruscos.' },
      { question: '¿Es buena compañía para un goldfish?', answer: 'Comparten el agua fresca, pero un goldfish grande puede tragárselo. Solo con espacio y vigilancia.' },
      { question: '¿Muerde aletas?', answer: 'Puede hacerlo con peces lentos, sobre todo si el grupo es pequeño.' },
    ],
    sources: [seriouslyFish('danio-rerio', 'Danio rerio')],
  },
};
