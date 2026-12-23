import type { CultureTranslation } from '../culture/types';

/** Dutch sounds (src/content/sounds.ts): the unit, its word pairs, sentences and chats. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.sounds': 'Sunetele limbii olandeze',
    'l.shortlong': 'a sau aa, ui sau ei',
    'w.kl.man': 'bărbatul',
    'w.kl.maan': 'luna (de pe cer)',
    'w.kl.zak': 'punga, sacul',
    'w.kl.zaak': 'magazinul',
    'w.kl.ui': 'ceapa',
    'w.kl.ei': 'oul',
    's.shortlong.1': 'Bărbatul se uită la lună.',
    's.shortlong.2': 'Pune ceapa în pungă.',
    's.shortlong.3': 'Magazinul se deschide la ora nouă.',
    'c.shortlong.q': 'Vrei un ou?',
    'c.shortlong.a': 'Nu, mulțumesc. Am mâncat deja.',
    'c.shortlong.a.why': 'Se oferă un ou: un „nu” politicos, cu un motiv.',
    'l.roundsounds': 'uu, oe și eu',
    'w.kl.muur': 'peretele, zidul',
    'w.kl.moer': 'piulița (pentru șurub)',
    'w.kl.buur': 'vecinul',
    'w.kl.boer': 'fermierul',
    'w.kl.deur': 'ușa',
    'w.kl.duur': 'scump',
    's.roundsounds.1': 'Strânge bine piulița.',
    's.roundsounds.2': 'Închide ușa, te rog.',
    's.roundsounds.3': 'Geaca aceea e prea scumpă.',
    'c.roundsounds.q': 'Ușa e deschisă?',
    'c.roundsounds.a': 'Nu, e închisă.',
    'c.roundsounds.a.why': 'Întrebarea e dacă ușa e deschisă: răspunsul spune că nu.',
    'l.pbgk': "p sau b, g, k sau h", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'w.kl.pak': 'costumul',
    'w.kl.bak': 'lada, coșul de gunoi',
    'w.kl.goud': 'aurul',
    'w.kl.koud': 'rece',
    'w.kl.hoed': 'pălăria',
    'w.kl.goed': 'bun, bine',
    's.pbgk.1': 'Aruncă gunoiul în coș.',
    's.pbgk.2': 'E frig pe hol.',
    's.pbgk.3': 'Te descurci bine!',
    'c.pbgk.q': 'Ce mai faci?',
    'c.pbgk.a': 'Bine, dar mi-e frig.',
    'c.pbgk.a.why': 'Întrebarea e ce mai faci: un răspuns și cum te simți.',
    // The fourth lesson (5 December 2026): l.vowels.
    'l.vowels': "i sau ie, o sau oo, e sau ee", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vis': "peștele", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vies': "murdar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rok': "fusta", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rook': "fumul", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.pen': "pixul", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.peen': "morcovul", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.1': "Spală-te pe mâini. Sunt murdare.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.2': "Văd fum lângă utilaj.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.3': "Ai un pix pentru mine?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.q': "Ce mâncăm azi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a': "Mâncăm pește cu morcovi și cartofi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a.why': "Întrebarea e ce mâncăm azi: felul de mâncare, în câteva cuvinte.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    // "Hoe zeg je het?" (src/content/klankMond.ts): how the mouth makes each sound.
    'k.uitleg.a': 'Deschide gura, puțin mai puțin decât la „aa”. Limba merge în spate. Spune-l scurt.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.aa': 'Deschide gura larg. Buzele sunt relaxate. Limba stă jos și plată.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.e': 'Gura e pe jumătate deschisă, mai mult decât la „ee”. Buzele sunt relaxate. Spune-l scurt.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ee': 'Gura e pe jumătate deschisă. Buzele sunt întinse, ca la un zâmbet. Vârful limbii atinge dinții de jos.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.i': 'Ca la „ie”, dar gura e puțin mai deschisă și relaxată. Spune-l scurt.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ie': 'Gura e aproape închisă. Buzele sunt întinse, ca la un zâmbet. Limba e sus și în față.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.o': 'Gura e deschisă. Buzele sunt puțin rotunde. Limba e în spate. Spune-l scurt.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oo': 'Buzele sunt rotunde. Gura e pe jumătate deschisă. La sfârșit buzele devin mai mici.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.u': 'Buzele sunt puțin rotunde, nu strânse. Limba e în față. Spune-l scurt.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.uu': 'Buzele rotunde și strânse, ca pentru un sărut. Limba în față, ca la „ie”.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oe': 'Fă buzele rotunde și strânse, mult în față. Rămâne doar o gaură mică. Limba stă în spatele gurii.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.eu': 'Gura e pe jumătate deschisă. Buzele sunt rotunde, dar nu strânse. Limba în față, ca la „ee”.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ui': 'Începe cu gura pe jumătate deschisă și buzele rotunde. Apoi fă buzele mici, până la „uu”. Buzele rămân rotunde.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ij': 'Începe cu gura pe jumătate deschisă și buzele întinse. Apoi închide gura aproape de tot, până la „ie”.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ou': 'Începe cu gura deschisă. Apoi fă buzele mici și rotunde, până la „oe”.', // nieuw, nalezen // nagelezen AI 28 nov
    // The one-line tip on a word card (src/lib/wordKlank.ts); {k} is the sound's letters in that word.
    'k.tip.ui': "Atenție la „{k}”: buzele rămân rotunde până la sfârșit.", // nieuw, nalezen
    'k.tip.eu': "Atenție la „{k}”: buzele rotunde, limba în față.", // nieuw, nalezen
    'k.tip.uu': "Atenție la „{k}”: buzele ca pentru un sărut, limba în față.", // nieuw, nalezen
    'k.tip.ij': "Atenție la „{k}”: buzele întinse, ca la un zâmbet.", // nieuw, nalezen
    'k.tip.g': "Atenție la „{k}”: în spatele gurii, cu aer.", // nieuw, nalezen
  },
};
export default t;
