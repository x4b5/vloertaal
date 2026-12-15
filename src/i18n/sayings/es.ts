import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Así se dice',
    tagSaying: 'Expresión',
    literally: 'Literalmente:',
    itMeans: 'Quiere decir:',
  },
  gloss: {
    'u.sayings': 'Dichos y expresiones',
    'l.easy': 'Cuando el trabajo va bien',
    'w.eitje': 'muy fácil',
    'w.eitje.lit': 'un huevito',
    'w.alseentrein': 'muy bien, sin problemas',
    'w.alseentrein.lit': 'como un tren',
    'w.mouwen': 'ponerse a trabajar duro',
    'w.mouwen.lit': 'las manos fuera de las mangas',
    'w.handje': 'ayudar un poco',
    'w.handje.lit': 'ayudar con una manita',
    'w.knie': 'saber hacerlo bien',
    'w.knie.lit': 'tenerlo bajo la rodilla',
    'w.bakker': 'hecho, resuelto',
    'w.bakker.lit': 'para el panadero',
    's.easy.1': 'Esa tarea pequeña es muy fácil.',
    's.easy.2': 'El trabajo va muy bien.',
    's.easy.3': 'Vamos, pongámonos a trabajar.',
    'c.easy.q': '¿Me echas una mano un momento?',
    'c.easy.a': 'Sí, claro, ya voy.',
    'c.easy.a.why': '“Een handje helpen” es pedir ayuda: un sí, y vas.',
    'l.plain': 'Decir las cosas como son',
    'w.aandebel': 'avisar a otros de que algo va mal',
    'w.aandebel.lit': 'tirar de la campana',
    'w.tandvlees': 'estar muy cansado',
    'w.tandvlees.lit': 'caminar sobre las encías',
    'w.deur': 'decirlo enseguida, sin una larga introducción',
    'w.deur.lit': 'caer en la casa con la puerta',
    'w.blad': 'decir sinceramente lo que piensas',
    'w.blad.lit': 'no ponerse una hoja delante de la boca',
    'w.pijpenstelen': 'llueve muchísimo',
    'w.pijpenstelen.lit': 'llueven tubos de pipa',
    'w.hart': 'palabras amables que dan ánimo',
    'w.hart.lit': 'un corazón bajo el cinturón',
    's.plain.1': 'Avisa cuando no es seguro.',
    's.plain.2': { m: 'Estoy muy, muy cansado.', f: 'Estoy muy, muy cansada.', x: 'No puedo más de cansancio.' }, // nieuw, nalezen // nagelezen AI 15 dec
    's.plain.3': 'Voy directo al grano.',
    'c.plain.q': '¡Está lloviendo muchísimo!',
    'c.plain.a': 'Entonces hoy tomo el autobús.',
    'c.plain.a.why': 'Lluvia muy fuerte: en el autobús no te mojas.',
    'c.easy': 'Dichos: las palabras quieren decir otra cosa',
    'c.easy.b': 'Aquí la gente usa mucho los dichos, también en el trabajo. Las palabras dicen una cosa, pero quieren decir otra. “Een eitje” es un huevito, pero quiere decir: muy fácil. Tú no tienes que usar dichos. ¿No entiendes un dicho? Entonces pregunta qué quiere decir.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': '¿Qué quieres decir con eso?',
    'c.easy.s': 'Tu compañero mira la tarea nueva y dice: “Dat is een eitje!”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'c.easy.o1': 'La tarea es muy fácil.',
    'c.easy.o2': 'Quiere comerse un huevo.',
    'c.easy.o3': 'La tarea es muy difícil.',
    'c.easy.w': '“Een eitje” quiere decir: muy fácil. Tu compañero cree que la tarea va a ir rápido.',
    'c.plain': 'Decirlo claro',
    'c.plain.b': 'Los compañeros en los Países Bajos muchas veces dicen directamente lo que piensan. A veces empiezan con un dicho: “Ik neem geen blad voor de mond.” Quiere decir: voy a decir sinceramente lo que pienso. No es para ser maleducado. Tú también puedes decir sinceramente lo que piensas, con calma.',
    'c.plain.p': '¿Puedo decir sinceramente lo que pienso?',
    'c.plain.s': 'Tu encargada dice: “Ik neem geen blad voor de mond”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'c.plain.o1': 'Va a decir sinceramente lo que piensa.',
    'c.plain.o2': 'No quiere hablar.',
    'c.plain.o3': 'Se está comiendo una hoja.',
    'c.plain.w': '“Geen blad voor de mond nemen” quiere decir: decir de forma sincera y directa lo que piensas. Mucha gente en los Países Bajos lo ve normal en el trabajo.',
    'zg.zeil.lit': '¿Mantienes un ojito en la vela?',
    'zg.zeil.m': '¿Vigilas que todo vaya bien y de forma segura?',
    'zg.zeil.s': 'Tu encargada tiene que irse un momento. Dice: “Hou je een oogje in het zeil?”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.zeil.o1': "Vigila mientras ella no está.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Ve a mirar un barco.',
    'zg.zeil.o3': 'Cierra los ojos un momento.',
    'zg.zeil.w': '“Een oogje in het zeil houden” quiere decir: prestar atención para que todo vaya bien. ¿No sabes bien qué vigilar? Pregúntale antes de que se vaya.',
    'zg.lekker.lit': 'No me siento sabroso.',
    'zg.lekker.m': 'Me siento un poco mal.',
    'zg.lekker.s': 'Un compañero te llama por la mañana: “Ik voel me niet lekker”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.lekker.o1': 'Se siente mal, está enfermo.',
    'zg.lekker.o2': 'No le gustó su desayuno.',
    'zg.lekker.o3': 'Está muy contento.',
    'zg.lekker.w': '“Lekker” también se dice de la comida, pero aquí “niet lekker” quiere decir: un poco enfermo. Tú también puedes decirlo cuando avisas por enfermedad.',
    'zg.batterij.lit': 'Voy a cargar mi batería.',
    'zg.batterij.m': 'Voy a descansar, para tener energía otra vez.',
    'zg.batterij.s': 'Antes de sus días libres, tu compañera dice: “Ik ga even mijn batterij opladen”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.batterij.o1': 'Va a descansar.',
    'zg.batterij.o2': 'Su teléfono no tiene batería.',
    'zg.batterij.o3': 'Va a hacer horas extra.',
    'zg.batterij.w': 'En este dicho, las personas son como teléfonos: después de descansar tienes energía otra vez. Para eso son los días libres.',
    'zg.pluis.lit': 'Algo no está suave como pelusa.',
    'zg.pluis.m': 'Algo va mal, o no es de fiar.',
    'zg.pluis.s': 'Le hablas a un amigo de un trabajo: sin contrato, el pago en efectivo y tienes que dar tu pasaporte. Tu amigo dice: “Er is iets niet pluis”. ¿Qué quiere decir?', // nieuw, nalezen (AI-correctie 15 dec 2026)
    'zg.pluis.o1': 'Algo de este trabajo va mal.',
    'zg.pluis.o2': 'El trabajo es suave y agradable.',
    'zg.pluis.o3': 'Tienes que comprar ropa nueva.',
    'zg.pluis.w': '“Niet pluis” quiere decir: no está bien, no es de fiar. No tener contrato y entregar tu pasaporte son señales de alarma.',
    'zg.oefening.lit': 'La práctica da a luz al arte.',
    'zg.oefening.m': 'Si practicas mucho, te sale cada vez mejor.',
    'zg.oefening.s': 'El curso te parece difícil. Tu profesora dice: “Oefening baart kunst”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.oefening.o1': 'Sigue practicando y te va a salir bien.',
    'zg.oefening.o2': 'Tienes que ir a una clase de arte.',
    'zg.oefening.o3': 'Para, es demasiado difícil para ti.',
    'zg.oefening.w': 'Es un refrán: con práctica lo haces mejor. También vale para aprender neerlandés.',
    'zg.zwartwit.lit': "Asegúrate de tenerlo negro sobre blanco.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Asegúrate de tenerlo en papel, por escrito.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Tu jefe te promete más sueldo. Tu compañera dice: “Zorg dat je het zwart op wit hebt”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.zwartwit.o1': 'Pide la promesa por escrito.',
    'zg.zwartwit.o2': 'Pide papel negro y blanco.',
    'zg.zwartwit.o3': 'No pidas nada.',
    'zg.zwartwit.w': 'Algo por escrito es una prueba. Para el sueldo, las horas y tu contrato, pídelo “zwart op wit”.',
    'zg.temooi.lit': 'Es demasiado bonito para ser verdad.',
    'zg.temooi.m': 'Suena tan bien que seguramente no es verdad.',
    'zg.temooi.s': 'Recibes un mensaje: “¡Has ganado 1000 euros! Envía tus datos bancarios.” Tu vecina dice: “Dat is te mooi om waar te zijn”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.temooi.o1': 'Seguramente es un engaño.',
    'zg.temooi.o2': 'Tienes suerte: envíalos rápido.',
    'zg.temooi.o3': 'El mensaje es muy bonito.',
    'zg.temooi.w': 'Las ofertas que suenan demasiado bien muchas veces son estafas. Nunca envíes tus datos bancarios.',
    'zg.haast.lit': 'La prisa apurada pocas veces es buena.',
    'zg.haast.m': 'Cuando vas con prisa, muchas veces algo sale mal.',
    'zg.haast.s': 'Llegas tarde y quieres pasar en bici con el semáforo en rojo. Tu compañero dice: “Haastige spoed is zelden goed”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.haast.o1': 'No vayas con prisa: no es seguro.',
    'zg.haast.o2': 'Ve más rápido en bici.',
    'zg.haast.o3': 'La próxima vez toma el tren.',
    'zg.haast.w': 'Este refrán quiere decir: con prisa, muchas veces algo sale mal. Mejor llegar unos minutos tarde que tener un accidente.',
    'zg.waagt.lit': 'Quien no se atreve, no gana.',
    'zg.waagt.m': 'Tienes que intentarlo, si no, nunca lo vas a conseguir.',
    'zg.waagt.s': 'Ves un trabajo, pero crees que tu neerlandés no es lo bastante bueno. Tu orientadora dice: “Wie niet waagt, die niet wint”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.waagt.o1': 'Presenta tu solicitud: solo puedes conseguirlo si lo intentas.',
    'zg.waagt.o2': 'No te presentes a este trabajo.',
    'zg.waagt.o3': 'Tienes que jugar a un juego para ganar.',
    'zg.waagt.w': 'Este refrán te dice que lo intentes. Presentar una solicitud cuesta poco, y de cada intento aprendes algo.',
    'zg.koning.lit': 'El cliente es rey.',
    'zg.koning.m': 'El cliente es muy importante: ayúdalo bien y con amabilidad.',
    'zg.koning.s': 'Un cliente es un poco antipático. Tu encargado dice: “De klant is koning”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.koning.o1': 'Sé amable y ayuda bien al cliente.',
    'zg.koning.o2': 'El cliente es un rey de verdad.',
    'zg.koning.o3': 'Pide al cliente que se vaya.',
    'zg.koning.w': 'En una tienda, el cliente va primero, así que siempre tratas al cliente con educación. ¿Un cliente es grosero o amenaza? Entonces llama a tu encargado.',
    'zg.tijdgeld.lit': 'El tiempo es dinero.',
    'zg.tijdgeld.m': 'El tiempo vale mucho: no lo pierdas.',
    'zg.tijdgeld.s': 'Tu jefe quiere que el camión se cargue rápido. Dice: “Tijd is geld”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.tijdgeld.o1': "Trabaja rápido, no pierdas tiempo.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Te dan dinero por llegar tarde.',
    'zg.tijdgeld.o3': 'El reloj es muy caro.',
    'zg.tijdgeld.w': 'Este dicho quiere decir que el tiempo vale mucho. Nunca es una razón para un trabajo peligroso ni para horas sin pagar.',
    'zg.eindjes.lit': 'Es difícil atar los extremitos unos con otros.',
    'zg.eindjes.m': 'Es difícil pagarlo todo con el dinero que tienes.',
    'zg.eindjes.s': 'Una compañera dice: “Het is moeilijk om de eindjes aan elkaar te knopen”. ¿Qué quiere decir?', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.eindjes.o1': 'Tiene muy poco dinero para todo.',
    'zg.eindjes.o2': 'No sabe atarse los zapatos.',
    'zg.eindjes.o3': 'Está aprendiendo a coser.',
    'zg.eindjes.w': 'Mucha gente conoce esto. ¿Problemas de dinero? Pide ayuda pronto, por ejemplo en tu ayuntamiento (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Cuando hay mucho trabajo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "trabajar un poco más rápido", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "añadir un dientecito (de un engranaje)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "descontrolarse", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "caminar fuera de la mano", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "adaptarse rápido a algo nuevo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "cambiar de marcha rápido", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "ir bien, sin problemas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "correr sobre ruedecitas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "trabajar lo menos posible", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "quitarle los bordecitos andando", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "trabajar día y noche, sin parar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "trabajar el reloj alrededor", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Tenemos que trabajar un poco más rápido.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Esto se está descontrolando. Necesito ayuda.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Por suerte todo va bien otra vez.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "La planificación ha cambiado. ¿Puedes adaptarte rápido?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Sí, claro. ¿Qué hago primero ahora?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Dichos para cuando hay mucho trabajo", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Cuando hay mucho trabajo, muchas veces oyes dichos sobre la velocidad. “Een tandje bijzetten” quiere decir: trabajar un poco más rápido. “Het loopt uit de hand” quiere decir: se está descontrolando. ¿Es demasiado para ti? Dilo a tiempo. Trabajar más rápido nunca debe hacer el trabajo menos seguro.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.busyday.p': "Esto es demasiado. ¿Me puedes ayudar?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Tu encargada dice: “We moeten een tandje bijzetten.” ¿Qué quiere decir?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Tenemos que trabajar un poco más rápido.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Tenemos que arreglar una máquina.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Podemos irnos a casa antes.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "“Een tandje bijzetten” viene probablemente de los engranajes de una máquina o de una bici. Quiere decir: ir un poco más rápido.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Aceptas el cambio, y preguntas qué va primero.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Cuando algo sale mal", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "cometer un pequeño error", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "dejar caer un puntito", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "olvidémoslo, está perdonado", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "arena encima", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "quedar al descubierto (una mentira o un truco)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "caerse a través de la cesta", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "hablar juntos para buscar una solución", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "poner las cabezas juntas", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "hacer más de lo que te está permitido", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "salirse de tu librito", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "arreglar un desastre (muchas veces de otra persona)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "quitar escombros", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Perdón, he cometido un pequeño error.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Vamos a hablar juntos para buscar una solución.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Eso no lo decido yo. Sería más de lo que me está permitido.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Al final salió bien. ¡Olvidémoslo!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Gracias. La próxima vez presto más atención.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Después de un error: “zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Todo el mundo comete errores en el trabajo. Dilo enseguida, y pide perdón. Muchas veces la respuesta es un dicho: “Zand erover.” Quiere decir: está perdonado, olvidémoslo. “Een steekje laten vallen” quiere decir: cometer un pequeño error. Aquí no tienes que sentir vergüenza por un error. Esconderlo es peor.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Perdón, el error fue mío.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Has cometido un error y has pedido perdón. Tu encargada dice: “Zand erover.” ¿Qué quiere decir?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Está perdonado, olvidémoslo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Tienes que barrer el suelo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Todavía está enfadada contigo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "“Zand erover” quiere decir: ya no hablamos más de ello. Tu error está perdonado.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Das las gracias, y prometes prestar más atención.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
