import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Spanish (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'La historia', // nieuw, nalezen
    'v.u.deel': 'Parte {n} de {m}', // nieuw, nalezen
    'v.u.vorige': 'La última vez', // nieuw, nalezen
    'v.u.morgen': 'Mañana sigue la historia.', // nieuw, nalezen
    'v.u.uit': 'La historia ha terminado. ¡Bien hecho!', // nieuw, nalezen
    'v.u.schrijf': '¿Qué escribes?', // nieuw, nalezen
    'v.1.t': 'La nota', // nieuw, nalezen
    'v.1.1': '¡Buenos días! Te damos la bienvenida al equipo.', // nieuw, nalezen
    'v.1.2': 'Esta es tu taquilla, la número siete.', // nieuw, nalezen
    'v.1.3': '¡Hola! Mira mañana en el comedor.', // nieuw, nalezen
    'v.1.4': '¿Una nota? ¿Quién ha escrito eso?', // nieuw, nalezen
    'v.1.a': 'No lo sé.', // nieuw, nalezen
    'v.1.b': 'Hasta mañana.', // nieuw, nalezen
    'v.1.c': 'No, gracias.', // nieuw, nalezen
    'v.1.r': '¡Qué emoción! Mañana miramos en el comedor.', // nieuw, nalezen
    'v.2.t': 'El café', // nieuw, nalezen
    'v.2.1': 'Mira, hay una taza en la mesa.', // nieuw, nalezen
    'v.2.2': 'Esto es para ti. ¡Buen día!', // nieuw, nalezen
    'v.2.3': '¿Este café es para ti?', // nieuw, nalezen
    'v.2.a': 'No, es lunes.', // nieuw, nalezen
    'v.2.b': 'Sí, este es para mí.', // nieuw, nalezen
    'v.2.c': 'Sí, vengo mañana.', // nieuw, nalezen
    'v.2.r': 'El café todavía está caliente. ¿Quién estaba aquí hace un momento?', // nieuw, nalezen
    'v.3.t': '¿Es Bram?', // nieuw, nalezen
    'v.3.1': 'Creo que es Bram.', // nieuw, nalezen
    'v.3.2': '¿Yo? No, yo nunca escribo notas.', // nieuw, nalezen
    'v.3.3': 'Mira, alguien escribe con un bolígrafo azul.', // nieuw, nalezen
    'v.3.4': '¿Tienes un bolígrafo azul?', // nieuw, nalezen
    'v.3.a': 'No, mi bolígrafo es negro.', // nieuw, nalezen
    'v.3.b': 'No, voy en autobús.', // nieuw, nalezen
    'v.3.c': 'Sí, hasta las cinco.', // nieuw, nalezen
    'v.3.r': '¡Espera! Ahí hay un bolígrafo azul. ¿De quién es?', // nieuw, nalezen
    'v.4.t': 'El bolígrafo azul', // nieuw, nalezen
    'v.4.1': '¡Eh, ese es mi bolígrafo!', // nieuw, nalezen
    'v.4.2': '¿Escribes tú las notas, Amina?', // nieuw, nalezen
    'v.4.3': 'No. Alguien ha tomado prestado mi bolígrafo.', // nieuw, nalezen
    'v.4.4': '¿Qué le quieres preguntar a Amina?', // nieuw, nalezen
    'v.4.a': '¿A qué hora es la pausa?', // nieuw, nalezen
    'v.4.b': '¿Dónde está la salida?', // nieuw, nalezen
    'v.4.c': '¿Quién ha tomado prestado tu bolígrafo?', // nieuw, nalezen
    'v.4.r': 'Amina dice: ¡alguien con gafas!', // nieuw, nalezen
    'v.5.t': 'Alguien con gafas', // nieuw, nalezen
    'v.5.1': '¡Jada, tú tienes gafas!', // nieuw, nalezen
    'v.5.2': 'Son gafas de seguridad. No he sido yo.', // nieuw, nalezen
    'v.5.3': 'Ven mañana a la puerta grande. A las diez.', // nieuw, nalezen
    'v.5.4': '¿A qué hora tienes que estar allí?', // nieuw, nalezen
    'v.5.a': 'A las dos.', // nieuw, nalezen
    'v.5.b': 'A las diez.', // nieuw, nalezen
    'v.5.c': 'A las doce.', // nieuw, nalezen
    'v.5.r': 'Bien. Entonces voy contigo.', // nieuw, nalezen
    'v.6.t': 'En la puerta grande', // nieuw, nalezen
    'v.6.1': 'Son las diez. No veo a nadie.', // nieuw, nalezen
    'v.6.2': '¿Qué hacéis aquí?', // nieuw, nalezen
    'v.6.3': 'Hay una caja. ¿Es tuya?', // nieuw, nalezen
    'v.6.a': 'No lo sé. Voy a mirar.', // nieuw, nalezen
    'v.6.b': 'Sí, tengo hambre.', // nieuw, nalezen
    'v.6.c': 'No, fuera está lloviendo.', // nieuw, nalezen
    'v.6.r': '¡Mira, tu nombre está en la caja!', // nieuw, nalezen
    'v.7.t': 'La caja', // nieuw, nalezen
    'v.7.1': '¡Venga, abre la caja!', // nieuw, nalezen
    'v.7.2': '¡Guantes! Son bonitos.', // nieuw, nalezen
    'v.7.3': '¿Te quedan bien?', // nieuw, nalezen
    'v.7.a': 'Sí, vienen mañana.', // nieuw, nalezen
    'v.7.b': 'No, es viernes.', // nieuw, nalezen
    'v.7.c': 'Sí, me quedan muy bien.', // nieuw, nalezen
    'v.7.r': '¿Perfectos? Entonces, ¿quién sabe tu talla?', // nieuw, nalezen
    'v.8.t': '¿Quién sabe mi talla?', // nieuw, nalezen
    'v.8.1': 'Henk tiene una lista con todas las tallas.', // nieuw, nalezen
    'v.8.2': '¡Y Henk tiene gafas!', // nieuw, nalezen
    'v.8.3': 'Ahí viene. ¿Qué le preguntas a Henk?', // nieuw, nalezen
    'v.8.a': '¿Tú también eres nuevo, Henk?', // nieuw, nalezen
    'v.8.b': '¿Escribes tú las notas, Henk?', // nieuw, nalezen
    'v.8.c': '¿Dónde está el autobús, Henk?', // nieuw, nalezen
    'v.8.r': 'Ven mañana temprano. Entonces lo cuento todo.', // nieuw, nalezen
    'v.9.t': 'La historia de Henk', // nieuw, nalezen
    'v.9.1': 'Sí, yo escribo las notas.', // nieuw, nalezen
    'v.9.2': 'Hace treinta años yo era nuevo aquí.', // nieuw, nalezen
    'v.9.3': 'Nadie hablaba conmigo. Fue difícil.', // nieuw, nalezen
    'v.9.4': 'Entonces un compañero me dio una nota.', // nieuw, nalezen
    'v.9.a': 'Qué bonito. Gracias, Henk.', // nieuw, nalezen
    'v.9.b': 'Qué pena. No tengo tiempo.', // nieuw, nalezen
    'v.9.c': 'Qué caro. No, gracias.', // nieuw, nalezen
    'v.9.r': 'Mañana viene alguien nuevo. ¿Me ayudas?', // nieuw, nalezen
    'v.10.t': 'Tu nota', // nieuw, nalezen
    'v.10.1': 'Hoy empieza Sara. Es nueva.', // nieuw, nalezen
    'v.10.2': 'Aquí está el bolígrafo azul.', // nieuw, nalezen
    'v.10.3': '¿Escribes tú hoy la nota?', // nieuw, nalezen
    'v.10.a': '¡Lo siento! Mañana no puedo.', // nieuw, nalezen
    'v.10.b': '¡Cuidado! El suelo está mojado.', // nieuw, nalezen
    'v.10.c': '¡Hola! Mira mañana en el comedor.', // nieuw, nalezen
    'v.10.r': '¡Muy bien! Ahora las notas las escribes tú.', // nieuw, nalezen
  },
};

export default t;
