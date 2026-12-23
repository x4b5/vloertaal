import type { CultureTranslation } from '../culture/types';

/** Dutch sounds (src/content/sounds.ts): the unit, its word pairs, sentences and chats. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.sounds': 'Нидерландските звуци',
    'l.shortlong': 'a или aa, ui или ei',
    'w.kl.man': 'мъжът',
    'w.kl.maan': 'луната',
    'w.kl.zak': 'торбата, чувалът',
    'w.kl.zaak': 'магазинът',
    'w.kl.ui': 'лукът',
    'w.kl.ei': 'яйцето',
    's.shortlong.1': 'Мъжът гледа луната.',
    's.shortlong.2': 'Сложи лука в торбата.',
    's.shortlong.3': 'Магазинът отваря в девет часа.',
    'c.shortlong.q': 'Искаш ли яйце?',
    'c.shortlong.a': 'Не, благодаря. Вече ядох.',
    'c.shortlong.a.why': 'Предлагат яйце: учтиво „не“ с причина.',
    'l.roundsounds': 'uu, oe и eu',
    'w.kl.muur': 'стената',
    'w.kl.moer': 'гайката (за болт)',
    'w.kl.buur': 'съседът',
    'w.kl.boer': 'фермерът',
    'w.kl.deur': 'вратата',
    'w.kl.duur': 'скъп',
    's.roundsounds.1': 'Затегни здраво гайката.',
    's.roundsounds.2': 'Затвори вратата, моля.',
    's.roundsounds.3': 'Това яке е твърде скъпо.',
    'c.roundsounds.q': 'Вратата отворена ли е?',
    'c.roundsounds.a': 'Не, затворена е.',
    'c.roundsounds.a.why': 'Питат дали вратата е отворена: този отговор казва, че не е.',
    'l.pbgk': "p или b, g, k или h", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'w.kl.pak': 'костюмът',
    'w.kl.bak': 'касетката, кошчето',
    'w.kl.goud': 'златото',
    'w.kl.koud': 'студен',
    'w.kl.hoed': 'шапката',
    'w.kl.goed': 'добър, добре',
    's.pbgk.1': 'Хвърли боклука в кошчето.',
    's.pbgk.2': 'В коридора е студено.',
    's.pbgk.3': 'Справяш се добре!',
    'c.pbgk.q': 'Как си?',
    'c.pbgk.a': 'Добре, но ми е студено.',
    'c.pbgk.a.why': 'Питат как си: отговор и как се чувстваш.',
    // The fourth lesson (5 December 2026): l.vowels.
    'l.vowels': "i или ie, o или oo, e или ee", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vis': "рибата", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vies': "мръсен", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rok': "полата", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rook': "димът", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.pen': "химикалката", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.peen': "морковът", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.1': "Измий си ръцете. Мръсни са.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.2': "Виждам дим до машината.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.3': "Имаш ли химикалка за мен?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.q': "Какво ядем днес?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a': "Ядем риба с моркови и картофи.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a.why': "Питат какво има за обяд: ястието, с няколко думи.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Hoe zeg je het?" (src/content/klankMond.ts): how the mouth makes each sound.
    'k.uitleg.a': 'Отвори уста, малко по-малко, отколкото за „aa“. Езикът отива назад. Кажи го кратко.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.aa': 'Отвори широко уста. Устните са отпуснати. Езикът лежи ниско и плоско.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.e': 'Устата е полуотворена, повече, отколкото за „ee“. Устните са отпуснати. Кажи го кратко.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ee': 'Устата е полуотворена. Устните са широки, като при усмивка. Върхът на езика докосва долните зъби.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.i': 'Като за „ie“, но устата е малко по-отворена и отпусната. Кажи го кратко.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ie': 'Устата е почти затворена. Устните са широки, като при усмивка. Езикът е високо и напред.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.o': 'Устата е отворена. Устните са леко закръглени. Езикът е отзад. Кажи го кратко.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oo': 'Устните са кръгли. Устата е полуотворена. Накрая устните стават по-малки.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.u': 'Устните са леко закръглени, не стегнати. Езикът е напред. Кажи го кратко.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.uu': 'Устните са кръгли и стегнати, като за целувка. Езикът напред, като за „ie“.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oe': 'Направи устните кръгли и стегнати, силно напред. Остава само малка дупка. Езикът стои отзад в устата.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.eu': 'Устата е полуотворена. Устните са кръгли, но не стегнати. Езикът напред, като за „ee“.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ui': 'Започни с полуотворена уста и кръгли устни. После направи устните малки, до „uu“. Устните остават кръгли.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ij': 'Започни с полуотворена уста и широки устни. После почти затвори уста, до „ie“.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ou': 'Започни с отворена уста. После направи устните малки и кръгли, до „oe“.', // nieuw, nalezen // nagelezen AI 28 nov
    // The one-line tip on a word card (src/lib/wordKlank.ts); {k} is the sound's letters in that word.
    'k.tip.ui': "Внимавай с „{k}“: устните остават кръгли до края.", // nieuw, nalezen
    'k.tip.eu': "Внимавай с „{k}“: устните кръгли, езикът напред.", // nieuw, nalezen
    'k.tip.uu': "Внимавай с „{k}“: устните като за целувка, езикът напред.", // nieuw, nalezen
    'k.tip.ij': "Внимавай с „{k}“: устните широки, като при усмивка.", // nieuw, nalezen
    'k.tip.g': "Внимавай с „{k}“: отзад в устата, с въздух.", // nieuw, nalezen
  },
};
export default t;
