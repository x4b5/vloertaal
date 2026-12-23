import type { CultureTranslation } from '../culture/types';

/** Dutch sounds (src/content/sounds.ts): the unit, its word pairs, sentences and chats. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'u.sounds': 'Hollandacanın sesleri',
    'l.shortlong': 'a mı aa mı, ui mi ei mi',
    'w.kl.man': 'adam',
    'w.kl.maan': 'ay (gökyüzündeki)',
    'w.kl.zak': 'poşet, torba',
    'w.kl.zaak': 'dükkân',
    'w.kl.ui': 'soğan',
    'w.kl.ei': 'yumurta',
    's.shortlong.1': 'Adam aya bakıyor.',
    's.shortlong.2': 'Soğanları torbaya koy.',
    's.shortlong.3': 'Dükkân saat dokuzda açılıyor.',
    'c.shortlong.q': 'Yumurta ister misin?',
    'c.shortlong.a': 'Hayır, teşekkürler. Ben zaten yemek yedim.',
    'c.shortlong.a.why': 'Yumurta ikram ediliyor: kibar bir hayır ve nedeni.',
    'l.roundsounds': 'uu, oe ve eu',
    'w.kl.muur': 'duvar',
    'w.kl.moer': 'somun (cıvata için)',
    'w.kl.buur': 'komşu',
    'w.kl.boer': 'çiftçi',
    'w.kl.deur': 'kapı',
    'w.kl.duur': 'pahalı',
    's.roundsounds.1': 'Somunu sıkıca sık.',
    's.roundsounds.2': 'Kapıyı kapat, lütfen.',
    's.roundsounds.3': 'O mont çok pahalı.',
    'c.roundsounds.q': 'Kapı açık mı?',
    'c.roundsounds.a': 'Hayır, kapalı.',
    'c.roundsounds.a.why': 'Kapının açık olup olmadığı soruluyor: bu cevap açık olmadığını söylüyor.',
    'l.pbgk': "p mi b mi, g, k mı h mı", // nagelezen (2e lezing)
    'w.kl.pak': 'takım elbise',
    'w.kl.bak': 'kasa, çöp kutusu',
    'w.kl.goud': 'altın',
    'w.kl.koud': 'soğuk',
    'w.kl.hoed': 'şapka',
    'w.kl.goed': 'iyi',
    's.pbgk.1': 'Çöpü çöp kutusuna at.',
    's.pbgk.2': 'Koridor soğuk.',
    's.pbgk.3': 'Çok iyi yapıyorsun!',
    'c.pbgk.q': 'Nasılsın?',
    'c.pbgk.a': 'İyiyim ama üşüyorum.',
    'c.pbgk.a.why': 'Nasıl olduğun soruluyor: bir cevap ve nasıl hissettiğin.',
    // The fourth lesson (5 December 2026): l.vowels.
    'l.vowels': "i mi ie mi, o mu oo mu, e mi ee mi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vis': "balık", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.vies': "kirli", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rok': "etek", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.rook': "duman", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.pen': "kalem", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kl.peen': "havuç", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.1': "Ellerini yıka. Kirliler.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.2': "Makinenin yanında duman görüyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    's.vowels.3': "Bana verecek bir kalemin var mı?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.q': "Bugün ne yiyoruz?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a': "Havuçlu ve patatesli balık yiyoruz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vowels.a.why': "Bugün ne yiyeceğimiz soruluyor: yemek, birkaç kelimeyle.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    // "Hoe zeg je het?" (src/content/klankMond.ts): how the mouth makes each sound.
    'k.uitleg.a': 'Ağzını aç, “aa” sesinden biraz daha az. Dilin geriye gider. Kısa söyle.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.aa': 'Ağzını iyice aç. Dudakların gevşek. Dilin aşağıda ve düz durur.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.e': 'Ağzın yarı açık, “ee” sesinden daha fazla. Dudakların gevşek. Kısa söyle.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ee': 'Ağzın yarı açık. Dudakların gülümser gibi yayvan. Dilinin ucu alt dişlerine değer.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.i': '“ie” sesindeki gibi, ama ağzın biraz daha açık ve gevşek. Kısa söyle.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ie': 'Ağzın neredeyse kapalı. Dudakların gülümser gibi yayvan. Dilin yukarıda ve önde.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.o': 'Ağzın açık. Dudakların biraz yuvarlak. Dilin arkada. Kısa söyle.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oo': 'Dudakların yuvarlak. Ağzın yarı açık. Sonunda dudakların küçülür.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.u': 'Dudakların biraz yuvarlak, gergin değil. Dilin önde. Kısa söyle.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.uu': 'Dudaklar yuvarlak ve gergin, öpücük verir gibi. Dilin önde, “ie” sesindeki gibi.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.oe': 'Dudaklarını yuvarlak ve gergin yap, iyice öne uzat. Sadece küçük bir delik kalır. Dilin ağzının arkasında kalır.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.eu': 'Ağzın yarı açık. Dudakların yuvarlak ama gergin değil. Dilin önde, “ee” sesindeki gibi.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ui': 'Ağzın yarı açık, dudakların yuvarlak başla. Sonra dudaklarını küçült, “uu” sesine kadar. Dudakların yuvarlak kalır.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ij': 'Ağzın yarı açık, dudakların yayvan başla. Sonra ağzını neredeyse kapat, “ie” sesine kadar.', // nieuw, nalezen // nagelezen AI 28 nov
    'k.uitleg.ou': 'Ağzın açık başla. Sonra dudaklarını küçük ve yuvarlak yap, “oe” sesine kadar.', // nieuw, nalezen // nagelezen AI 28 nov
    // The one-line tip on a word card (src/lib/wordKlank.ts); {k} is the sound's letters in that word.
    'k.tip.ui': "“{k}” sesine dikkat: dudakların sonuna kadar yuvarlak kalır.", // nieuw, nalezen
    'k.tip.eu': "“{k}” sesine dikkat: dudaklar yuvarlak, dil önde.", // nieuw, nalezen
    'k.tip.uu': "“{k}” sesine dikkat: dudaklar öpücük verir gibi, dil önde.", // nieuw, nalezen
    'k.tip.ij': "“{k}” sesine dikkat: dudaklar yayvan, gülümser gibi.", // nieuw, nalezen
    'k.tip.g': "“{k}” sesine dikkat: ağzın arkasında, hava ile.", // nieuw, nalezen
  },
};
export default t;
