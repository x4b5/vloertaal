import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Somali (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'Sheekada', // nieuw, nalezen
    'v.u.deel': 'Qaybta {n} ee {m}', // nieuw, nalezen
    'v.u.vorige': 'Markii hore', // nieuw, nalezen
    'v.u.morgen': 'Berri sheekadu way sii socotaa.', // nieuw, nalezen
    'v.u.uit': 'Sheekadu way dhammaatay. Si fiican baad u qabatay!', // nieuw, nalezen
    'v.u.schrijf': 'Maxaad qoraysaa?', // nieuw, nalezen
    'v.1.t': 'Warqadda yar', // nieuw, nalezen
    'v.1.1': 'Subax wanaagsan! Ku soo dhowow kooxda.', // nieuw, nalezen
    'v.1.2': 'Kani waa armaajadaada, lambarka toddobaad.', // nieuw, nalezen
    'v.1.3': 'Soo dhowow! Berri ka eeg makhaayadda shaqada.', // nieuw, nalezen
    'v.1.4': 'Warqad yar? Yaa qoray?', // nieuw, nalezen
    'v.1.a': 'Ma garanayo.', // nieuw, nalezen
    'v.1.b': 'Berri aan is aragno.', // nieuw, nalezen
    'v.1.c': 'Maya, mahadsanid.', // nieuw, nalezen
    'v.1.r': 'Waa xiiso! Berri waxaan eegaynaa makhaayadda shaqada.', // nieuw, nalezen
    'v.2.t': 'Kafeega', // nieuw, nalezen
    'v.2.1': 'Eeg, koob baa miiska saaran.', // nieuw, nalezen
    'v.2.2': 'Kan adigaa leh. Maalin wanaagsan!', // nieuw, nalezen
    'v.2.3': 'Kafeegan adigaa leh?', // nieuw, nalezen
    'v.2.a': 'Maya, waa Isniin.', // nieuw, nalezen
    'v.2.b': 'Haa, kan anigaa leh.', // nieuw, nalezen
    'v.2.c': 'Haa, berri baan imanayaa.', // nieuw, nalezen
    'v.2.r': 'Kafeegu weli waa kulul yahay. Yaa halkan hadda joogay?', // nieuw, nalezen
    'v.3.t': 'Ma Bram baa?', // nieuw, nalezen
    'v.3.1': 'Waxaan u malaynayaa inuu yahay Bram.', // nieuw, nalezen
    'v.3.2': 'Aniga? Maya, weligay ma qoro warqado yaryar.', // nieuw, nalezen
    'v.3.3': 'Eeg, qof baa ku qoraya qalin buluug ah.', // nieuw, nalezen
    'v.3.4': 'Ma haysataa qalin buluug ah?', // nieuw, nalezen
    'v.3.a': 'Maya, qalinkaygu waa madow.', // nieuw, nalezen
    'v.3.b': 'Maya, bas baan raacayaa.', // nieuw, nalezen
    'v.3.c': 'Haa, ilaa shanta.', // nieuw, nalezen
    'v.3.r': 'Sug! Halkaas waxaa yaal qalin buluug ah. Yaa leh?', // nieuw, nalezen
    'v.4.t': 'Qalinka buluugga ah', // nieuw, nalezen
    'v.4.1': 'Hey, kaasi waa qalinkayga!', // nieuw, nalezen
    'v.4.2': 'Amina, ma adigaa qora warqadaha yaryar?', // nieuw, nalezen
    'v.4.3': 'Maya. Qof baa qalinkayga amaahday.', // nieuw, nalezen
    'v.4.4': 'Maxaad rabtaa inaad Amina weydiiso?', // nieuw, nalezen
    'v.4.a': 'Goorma waa nasashada?', // nieuw, nalezen
    'v.4.b': 'Xaggee bay ku taal meesha laga baxo?', // nieuw, nalezen
    'v.4.c': 'Yaa qalinkaaga amaahday?', // nieuw, nalezen
    'v.4.r': 'Amina waxay leedahay: qof ookiyaale leh!', // nieuw, nalezen
    'v.5.t': 'Qof ookiyaale leh', // nieuw, nalezen
    'v.5.1': 'Jada, adigu ookiyaale baad leedahay!', // nieuw, nalezen
    'v.5.2': 'Kani waa ookiyaalaha badbaadada. Aniga ma ahayn.', // nieuw, nalezen
    'v.5.3': 'Berri kaalay albaabka weyn. Tobanka saac.', // nieuw, nalezen
    'v.5.4': 'Saacaddee waa inaad halkaas joogtaa?', // nieuw, nalezen
    'v.5.a': 'Labada saac.', // nieuw, nalezen
    'v.5.b': 'Tobanka saac.', // nieuw, nalezen
    'v.5.c': 'Laba iyo tobanka saac.', // nieuw, nalezen
    'v.5.r': 'Waa hagaag. Markaa waan ku raacayaa.', // nieuw, nalezen
    'v.6.t': 'Albaabka weyn', // nieuw, nalezen
    'v.6.1': 'Waa tobankii. Cidna ma arko.', // nieuw, nalezen
    'v.6.2': 'Maxaad halkan ka samaynaysaan?', // nieuw, nalezen
    'v.6.3': 'Halkan kartoon baa yaal. Ma adigaa leh?', // nieuw, nalezen
    'v.6.a': 'Ma garanayo. Waan eegayaa.', // nieuw, nalezen
    'v.6.b': 'Haa, waan gaajaysanahay.', // nieuw, nalezen
    'v.6.c': 'Maya, dibadda roob baa ka da\'aya.', // nieuw, nalezen
    'v.6.r': 'Eeg, magacaagu wuxuu ku qoran yahay kartoonka!', // nieuw, nalezen
    'v.7.t': 'Kartoonka', // nieuw, nalezen
    'v.7.1': 'Kartoonka fur!', // nieuw, nalezen
    'v.7.2': 'Galoofyo! Way qurxoon yihiin.', // nieuw, nalezen
    'v.7.3': 'Si fiican ma kuu le\'eg yihiin?', // nieuw, nalezen
    'v.7.a': 'Haa, berri bay imanayaan.', // nieuw, nalezen
    'v.7.b': 'Maya, waa Jimce.', // nieuw, nalezen
    'v.7.c': 'Haa, aad bay iigu le\'eg yihiin.', // nieuw, nalezen
    'v.7.r': 'Sax baa? Haddaba yaa yaqaan cabbirkaaga?', // nieuw, nalezen
    'v.8.t': 'Yaa yaqaan cabbirkayga?', // nieuw, nalezen
    'v.8.1': 'Henk wuxuu hayaa liis cabbirrada oo dhan ah.', // nieuw, nalezen
    'v.8.2': 'Henkna ookiyaale buu leeyahay!', // nieuw, nalezen
    'v.8.3': 'Waa kaa soo socda. Maxaad Henk weydiinaysaa?', // nieuw, nalezen
    'v.8.a': 'Henk, adiguna ma cusub tahay?', // nieuw, nalezen
    'v.8.b': 'Henk, ma adigaa qora warqadaha yaryar?', // nieuw, nalezen
    'v.8.c': 'Henk, basku xaggee buu joogaa?', // nieuw, nalezen
    'v.8.r': 'Berri goor hore kaalay. Markaas wax walba waan sheegayaa.', // nieuw, nalezen
    'v.9.t': 'Sheekada Henk', // nieuw, nalezen
    'v.9.1': 'Haa, anigaa qora warqadaha yaryar.', // nieuw, nalezen
    'v.9.2': 'Soddon sano ka hor anigaa halkan ku cusbaa.', // nieuw, nalezen
    'v.9.3': 'Qofna ilama hadli jirin. Way adkayd.', // nieuw, nalezen
    'v.9.4': 'Markaas warqad yar baan ka helay qof ila shaqeeya.', // nieuw, nalezen
    'v.9.a': 'Waa wax qurux badan. Mahadsanid, Henk.', // nieuw, nalezen
    'v.9.b': 'Waa wax laga xumaado. Waqti ma hayo.', // nieuw, nalezen
    'v.9.c': 'Waa qaali. Maya, mahadsanid.', // nieuw, nalezen
    'v.9.r': 'Berri qof cusub baa imanaya. Ma i caawinaysaa?', // nieuw, nalezen
    'v.10.t': 'Warqaddaada yar', // nieuw, nalezen
    'v.10.1': 'Maanta Sara ayaa bilaabaysa. Way cusub tahay.', // nieuw, nalezen
    'v.10.2': 'Waa kan qalinka buluugga ah.', // nieuw, nalezen
    'v.10.3': 'Maanta ma adigaa qoraya warqadda yar?', // nieuw, nalezen
    'v.10.a': 'Waan ka xumahay! Berri ma awoodo.', // nieuw, nalezen
    'v.10.b': 'Iska jir! Sagxaddu way qoyan tahay.', // nieuw, nalezen
    'v.10.c': 'Soo dhowow! Berri ka eeg makhaayadda shaqada.', // nieuw, nalezen
    'v.10.r': 'Aad u fiican! Hadda adigaa qora warqadaha yaryar.', // nieuw, nalezen
  },
};

export default t;
