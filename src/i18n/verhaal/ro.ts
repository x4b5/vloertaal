import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Romanian (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Povestea', // nieuw, nalezen
    'v.u.deel': 'Partea {n} din {m}', // nieuw, nalezen
    'v.u.vorige': 'Data trecută', // nieuw, nalezen
    'v.u.morgen': 'Mâine povestea continuă.', // nieuw, nalezen
    'v.u.uit': 'Povestea s-a terminat. Bravo!', // nieuw, nalezen
    'v.u.schrijf': 'Ce scrii?', // nieuw, nalezen
    'v.1.t': 'Biletul', // nieuw, nalezen
    'v.1.1': 'Bună dimineața! Bine ai venit în echipă.', // nieuw, nalezen
    'v.1.2': 'Acesta e dulapul tău, numărul șapte.', // nieuw, nalezen
    'v.1.3': 'Bine ai venit! Uită-te mâine în cantină.', // nieuw, nalezen
    'v.1.4': 'Un bilet? Cine a scris asta?', // nieuw, nalezen
    'v.1.a': 'Nu știu.', // nieuw, nalezen
    'v.1.b': 'Pe mâine.', // nieuw, nalezen
    'v.1.c': 'Nu, mulțumesc.', // nieuw, nalezen
    'v.1.r': 'Ce interesant! Mâine ne uităm în cantină.', // nieuw, nalezen
    'v.2.t': 'Cafeaua', // nieuw, nalezen
    'v.2.1': 'Uite, e o ceașcă pe masă.', // nieuw, nalezen
    'v.2.2': 'Asta e pentru tine. O zi bună!', // nieuw, nalezen
    'v.2.3': 'Cafeaua asta e pentru tine?', // nieuw, nalezen
    'v.2.a': 'Nu, e luni.', // nieuw, nalezen
    'v.2.b': 'Da, asta e pentru mine.', // nieuw, nalezen
    'v.2.c': 'Da, vin mâine.', // nieuw, nalezen
    'v.2.r': 'Cafeaua e încă fierbinte. Cine a fost aici adineauri?', // nieuw, nalezen
    'v.3.t': 'E Bram?', // nieuw, nalezen
    'v.3.1': 'Cred că e Bram.', // nieuw, nalezen
    'v.3.2': 'Eu? Nu, eu nu scriu niciodată bilete.', // nieuw, nalezen
    'v.3.3': 'Uite, cineva scrie cu un pix albastru.', // nieuw, nalezen
    'v.3.4': 'Ai un pix albastru?', // nieuw, nalezen
    'v.3.a': 'Nu, pixul meu e negru.', // nieuw, nalezen
    'v.3.b': 'Nu, merg cu autobuzul.', // nieuw, nalezen
    'v.3.c': 'Da, până la ora cinci.', // nieuw, nalezen
    'v.3.r': 'Stai! Acolo e un pix albastru. Al cui e?', // nieuw, nalezen
    'v.4.t': 'Pixul albastru', // nieuw, nalezen
    'v.4.1': 'Hei, acela e pixul meu!', // nieuw, nalezen
    'v.4.2': 'Tu scrii biletele, Amina?', // nieuw, nalezen
    'v.4.3': 'Nu. Cineva a luat pixul meu cu împrumut.', // nieuw, nalezen
    'v.4.4': 'Ce vrei s-o întrebi pe Amina?', // nieuw, nalezen
    'v.4.a': 'La ce oră e pauza?', // nieuw, nalezen
    'v.4.b': 'Unde e ieșirea?', // nieuw, nalezen
    'v.4.c': 'Cine a luat pixul tău cu împrumut?', // nieuw, nalezen
    'v.4.r': 'Amina zice: cineva cu ochelari!', // nieuw, nalezen
    'v.5.t': 'Cineva cu ochelari', // nieuw, nalezen
    'v.5.1': 'Jada, tu ai ochelari!', // nieuw, nalezen
    'v.5.2': 'Aceștia sunt ochelari de protecție. Nu am fost eu.', // nieuw, nalezen
    'v.5.3': 'Vino mâine la ușa mare. La ora zece.', // nieuw, nalezen
    'v.5.4': 'La ce oră trebuie să fii acolo?', // nieuw, nalezen
    'v.5.a': 'La ora două.', // nieuw, nalezen
    'v.5.b': 'La ora zece.', // nieuw, nalezen
    'v.5.c': 'La ora douăsprezece.', // nieuw, nalezen
    'v.5.r': 'Bine. Atunci vin cu tine.', // nieuw, nalezen
    'v.6.t': 'La ușa mare', // nieuw, nalezen
    'v.6.1': 'E ora zece. Nu văd pe nimeni.', // nieuw, nalezen
    'v.6.2': 'Ce faceți aici?', // nieuw, nalezen
    'v.6.3': 'E o cutie aici. E a ta?', // nieuw, nalezen
    'v.6.a': 'Nu știu. Mă uit imediat.', // nieuw, nalezen
    'v.6.b': 'Da, mi-e foame.', // nieuw, nalezen
    'v.6.c': 'Nu, afară plouă.', // nieuw, nalezen
    'v.6.r': 'Uite, numele tău e pe cutie!', // nieuw, nalezen
    'v.7.t': 'Cutia', // nieuw, nalezen
    'v.7.1': 'Hai, deschide cutia!', // nieuw, nalezen
    'v.7.2': 'Mănuși! Sunt frumoase.', // nieuw, nalezen
    'v.7.3': 'Ți se potrivesc bine?', // nieuw, nalezen
    'v.7.a': 'Da, vin mâine.', // nieuw, nalezen
    'v.7.b': 'Nu, e vineri.', // nieuw, nalezen
    'v.7.c': 'Da, mi se potrivesc foarte bine.', // nieuw, nalezen
    'v.7.r': 'Exact mărimea ta? Atunci cine știe ce mărime ai?', // nieuw, nalezen
    'v.8.t': 'Cine știe ce mărime am?', // nieuw, nalezen
    'v.8.1': 'Henk are o listă cu toate mărimile.', // nieuw, nalezen
    'v.8.2': 'Și Henk are ochelari!', // nieuw, nalezen
    'v.8.3': 'Uite-l că vine. Ce îl întrebi pe Henk?', // nieuw, nalezen
    'v.8.a': 'Și tu ești nou, Henk?', // nieuw, nalezen
    'v.8.b': 'Tu scrii biletele, Henk?', // nieuw, nalezen
    'v.8.c': 'Unde e autobuzul, Henk?', // nieuw, nalezen
    'v.8.r': 'Vino mâine devreme. Atunci povestesc tot.', // nieuw, nalezen
    'v.9.t': 'Povestea lui Henk', // nieuw, nalezen
    'v.9.1': 'Da, eu scriu biletele.', // nieuw, nalezen
    'v.9.2': 'Acum treizeci de ani eram nou aici.', // nieuw, nalezen
    'v.9.3': 'Nimeni nu vorbea cu mine. A fost greu.', // nieuw, nalezen
    'v.9.4': 'Atunci am primit un bilet de la un coleg.', // nieuw, nalezen
    'v.9.a': 'Ce frumos. Mulțumesc, Henk.', // nieuw, nalezen
    'v.9.b': 'Ce păcat. Nu am timp.', // nieuw, nalezen
    'v.9.c': 'Ce scump. Nu, mulțumesc.', // nieuw, nalezen
    'v.9.r': 'Mâine vine cineva nou aici. Mă ajuți?', // nieuw, nalezen
    'v.10.t': 'Biletul tău', // nieuw, nalezen
    'v.10.1': 'Astăzi începe Sara. E nouă.', // nieuw, nalezen
    'v.10.2': 'Iată pixul albastru.', // nieuw, nalezen
    'v.10.3': 'Scrii tu biletul astăzi?', // nieuw, nalezen
    'v.10.a': 'Îmi pare rău! Mâine nu pot.', // nieuw, nalezen
    'v.10.b': 'Atenție! Podeaua e udă.', // nieuw, nalezen
    'v.10.c': 'Bine ai venit! Uită-te mâine în cantină.', // nieuw, nalezen
    'v.10.r': 'Foarte bine! Acum tu scrii biletele.', // nieuw, nalezen
  },
};

export default t;
