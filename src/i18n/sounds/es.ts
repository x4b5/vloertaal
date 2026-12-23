import type { CultureTranslation } from '../culture/types';

/** Dutch sounds (src/content/sounds.ts): the unit, its word pairs, sentences and chats. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.sounds': 'Los sonidos del neerlandés',
    'l.shortlong': 'a o aa, ui o ei',
    'w.kl.man': 'el hombre',
    'w.kl.maan': 'la luna',
    'w.kl.zak': 'la bolsa',
    'w.kl.zaak': 'la tienda',
    'w.kl.ui': 'la cebolla',
    'w.kl.ei': 'el huevo',
    's.shortlong.1': 'El hombre mira la luna.',
    's.shortlong.2': 'Pon las cebollas en la bolsa.',
    's.shortlong.3': 'La tienda abre a las nueve.',
    'c.shortlong.q': '¿Quieres un huevo?',
    'c.shortlong.a': 'No, gracias. Ya he comido.',
    'c.shortlong.a.why': 'Te ofrecen un huevo: un no educado, con una razón.',
    'l.roundsounds': 'uu, oe y eu',
    'w.kl.muur': 'la pared',
    'w.kl.moer': 'la tuerca',
    'w.kl.buur': 'el vecino',
    'w.kl.boer': 'el granjero',
    'w.kl.deur': 'la puerta',
    'w.kl.duur': 'caro',
    's.roundsounds.1': 'Aprieta bien la tuerca.',
    's.roundsounds.2': 'Cierra la puerta, por favor.',
    's.roundsounds.3': 'Ese abrigo es demasiado caro.',
    'c.roundsounds.q': '¿Está abierta la puerta?',
    'c.roundsounds.a': 'No, está cerrada.',
    'c.roundsounds.a.why': 'Te preguntan si la puerta está abierta: esta respuesta dice que no.',
    'l.pbgk': "p o b, g, k o h", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'w.kl.pak': 'el traje',
    'w.kl.bak': 'la caja, el contenedor',
    'w.kl.goud': 'el oro',
    'w.kl.koud': 'frío',
    'w.kl.hoed': 'el sombrero',
    'w.kl.goed': 'bien, bueno',
    's.pbgk.1': 'Tira la basura al contenedor.',
    's.pbgk.2': 'Hace frío en el pasillo.',
    's.pbgk.3': '¡Lo haces bien!',
    'c.pbgk.q': '¿Qué tal?',
    'c.pbgk.a': 'Bien, pero tengo frío.',
    'c.pbgk.a.why': 'Te preguntan qué tal estás: una respuesta, y cómo te sientes.',
    // The fourth lesson (5 December 2026): l.vowels.
    'l.vowels': "i/ie, o/oo, e/ee", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vis': "el pez, el pescado", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vies': "sucio", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rok': "la falda", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rook': "el humo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.pen': "el bolígrafo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.peen': "la zanahoria", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.1': "Lávate las manos. Están sucias.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.2': "Veo humo cerca de la máquina.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.3': "¿Tienes un bolígrafo para mí?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.q': "¿Qué comemos hoy?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a': "Comemos pescado con zanahorias y patatas.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a.why': "Te preguntan qué hay para comer: el plato, en pocas palabras.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Hoe zeg je het?" (src/content/klankMond.ts): how the mouth makes each sound.
    'k.uitleg.a': 'Abre la boca, un poco menos que para «aa». La lengua va hacia atrás. Dilo corto.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.aa': 'Abre bien la boca. Los labios están relajados. La lengua está baja y plana.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.e': 'La boca está medio abierta, más que para «ee». Los labios están relajados. Dilo corto.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ee': 'La boca está medio abierta. Los labios, estirados, como en una sonrisa. La punta de la lengua toca los dientes de abajo.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.i': 'Como para «ie», pero con la boca un poco más abierta y relajada. Dilo corto.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ie': 'La boca está casi cerrada. Los labios, estirados, como en una sonrisa. La lengua está alta y adelante.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.o': 'La boca está abierta. Los labios, un poco redondos. La lengua está atrás. Dilo corto.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oo': 'Los labios están redondos. La boca, medio abierta. Al final los labios se hacen más pequeños.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.u': 'Los labios están un poco redondos, no tensos. La lengua está adelante. Dilo corto.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.uu': 'Labios redondos y tensos, como para un beso. La lengua adelante, como para «ie».', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oe': 'Pon los labios redondos y tensos, muy hacia delante. Solo queda un agujero pequeño. La lengua se queda atrás.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.eu': 'La boca está medio abierta. Los labios, redondos, pero no tensos. La lengua adelante, como para «ee».', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ui': 'Empieza con la boca medio abierta y los labios redondos. Luego haz los labios pequeños, hasta «uu». Siguen redondos.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ij': 'Empieza con la boca medio abierta y los labios estirados. Luego casi cierra la boca, hasta «ie».', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ou': 'Empieza con la boca abierta. Luego haz los labios pequeños y redondos, hasta «oe».', // nieuw, nalezen // nagelezen AI 28 nov
    // The one-line tip on a word card (src/lib/wordKlank.ts); {k} is the sound's letters in that word.
    'k.tip.ui': "Atención a «{k}»: los labios siguen redondos hasta el final.", // nieuw, nalezen
    'k.tip.eu': "Atención a «{k}»: labios redondos, la lengua adelante.", // nieuw, nalezen
    'k.tip.uu': "Atención a «{k}»: labios como para un beso, la lengua adelante.", // nieuw, nalezen
    'k.tip.ij': "Atención a «{k}»: labios estirados, como en una sonrisa.", // nieuw, nalezen
    'k.tip.g': "Atención a «{k}»: en el fondo de la boca, con aire.", // nieuw, nalezen
  },
};
export default t;
