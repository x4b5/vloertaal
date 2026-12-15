import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Așa se spune',
    tagSaying: 'Expresie',
    literally: 'Cuvânt cu cuvânt:',
    itMeans: 'Înseamnă:',
  },
  gloss: {
    'u.sayings': 'Expresii și zicători',
    'l.easy': 'Când munca merge bine',
    'w.eitje': 'foarte ușor',
    'w.eitje.lit': 'un ou mic',
    'w.alseentrein': 'foarte bine, fără probleme',
    'w.alseentrein.lit': 'ca un tren',
    'w.mouwen': 'a te apuca serios de muncă',
    'w.mouwen.lit': 'mâinile afară din mâneci',
    'w.handje': 'a ajuta puțin',
    'w.handje.lit': 'a ajuta cu o mânuță',
    'w.knie': 'a ști să faci ceva bine',
    'w.knie.lit': 'a avea ceva sub genunchi',
    'w.bakker': 'gata, rezolvat',
    'w.bakker.lit': 'pentru brutar',
    's.easy.1': 'Treaba asta mică e foarte ușoară.',
    's.easy.2': 'Munca merge foarte bine.',
    's.easy.3': 'Hai, să ne apucăm de treabă.',
    'c.easy.q': 'Poți să ajuți puțin?',
    'c.easy.a': 'Da, sigur, vin acum.',
    'c.easy.a.why': '„Een handje helpen” e o cerere de ajutor: spui da și vii.',
    'l.plain': 'Să spui cum e',
    'w.aandebel': 'a-i avertiza pe ceilalți că ceva nu e în regulă',
    'w.aandebel.lit': 'a trage clopotul',
    'w.tandvlees': 'a fi foarte obosit',
    'w.tandvlees.lit': 'a merge pe gingii',
    'w.deur': 'a spune ceva direct, fără un început lung',
    'w.deur.lit': 'a cădea în casă cu ușa',
    'w.blad': 'a spune sincer ce crezi',
    'w.blad.lit': 'a nu pune nicio frunză în fața gurii',
    'w.pijpenstelen': 'plouă foarte tare',
    'w.pijpenstelen.lit': 'plouă cu țevi de pipă',
    'w.hart': 'vorbe bune care dau curaj',
    'w.hart.lit': 'o inimă sub curea',
    's.plain.1': 'Avertizează-i pe ceilalți când ceva nu e sigur.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.2': { m: 'Sunt foarte, foarte obosit.', f: 'Sunt foarte, foarte obosită.', x: 'Chiar nu mai pot de oboseală.' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.3': 'Spun direct despre ce e vorba.',
    'c.plain.q': 'Plouă foarte tare!',
    'c.plain.a': 'Atunci azi iau autobuzul.',
    'c.plain.a.why': 'Plouă foarte tare: în autobuz nu te uzi.',
    'c.easy': 'Expresii: cuvintele înseamnă altceva',
    'c.easy.b': 'Aici, oamenii folosesc des expresii, și la muncă. Cuvintele spun un lucru, dar înseamnă altceva. „Een eitje” e un ou mic, dar înseamnă: foarte ușor. Tu nu trebuie să folosești expresii. Nu înțelegi o expresie? Atunci întreabă pur și simplu ce înseamnă.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Ce vrei să spui cu asta?',
    'c.easy.s': 'Colegul tău se uită la sarcina nouă și spune: „Dat is een eitje!” Ce vrea să spună?',
    'c.easy.o1': 'Sarcina e foarte ușoară.',
    'c.easy.o2': 'Vrea să mănânce un ou.',
    'c.easy.o3': 'Sarcina e foarte grea.',
    'c.easy.w': '„Een eitje” înseamnă: foarte ușor. Colegul tău crede că sarcina va merge repede.',
    'c.plain': 'Să spui lucrurile direct',
    'c.plain.b': 'Colegii olandezi spun des direct ce cred. Uneori încep cu o expresie: „Ik neem geen blad voor de mond.” Asta înseamnă: o să spun sincer ce cred. Nu vor să fie nepoliticoși. Și tu poți spune sincer ce crezi, într-un mod calm.',
    'c.plain.p': 'Pot să spun sincer ce cred?',
    'c.plain.s': 'Șefa ta spune: „Ik neem geen blad voor de mond.” Ce vrea să spună?',
    'c.plain.o1': 'O să spună sincer ce crede.',
    'c.plain.o2': 'Nu vrea să vorbească.',
    'c.plain.o3': 'Mănâncă o frunză.',
    'c.plain.w': '„Geen blad voor de mond nemen” înseamnă: să spui sincer și direct ce crezi. Mulți olandezi cred că asta e normal la muncă.',
    'zg.zeil.lit': 'Ții un ochișor pe velă?',
    'zg.zeil.m': 'Ai grijă ca totul să meargă bine și în siguranță?',
    'zg.zeil.s': 'Șefa ta trebuie să plece puțin. Ea spune: „Hou je een oogje in het zeil?” Ce vrea să spună?',
    'zg.zeil.o1': "Ai grijă cât timp ea lipsește.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Du-te și uită-te la o barcă.',
    'zg.zeil.o3': 'Închide ochii puțin.',
    'zg.zeil.w': { m: '„Een oogje in het zeil houden” înseamnă: să ai grijă ca totul să meargă bine. Nu ești sigur la ce să fii atent? Întreab-o înainte să plece.', f: '„Een oogje in het zeil houden” înseamnă: să ai grijă ca totul să meargă bine. Nu ești sigură la ce să fii atentă? Întreab-o înainte să plece.', x: '„Een oogje in het zeil houden” înseamnă: să ai grijă ca totul să meargă bine. Nu știi sigur la ce trebuie să ai grijă? Întreab-o înainte să plece.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.lit': 'Nu mă simt gustos.',
    'zg.lekker.m': 'Mă simt puțin rău.',
    'zg.lekker.s': 'Un coleg te sună dimineața: „Ik voel me niet lekker.” Ce vrea să spună?',
    'zg.lekker.o1': 'Se simte bolnav.',
    'zg.lekker.o2': 'Nu i-a plăcut micul dejun.',
    'zg.lekker.o3': 'E foarte fericit.',
    'zg.lekker.w': { m: '„Lekker” se spune și despre mâncare, dar aici „niet lekker” înseamnă: puțin bolnav. Poți să spui și tu asta când suni să anunți că ești bolnav.', f: '„Lekker” se spune și despre mâncare, dar aici „niet lekker” înseamnă: puțin bolnav. Poți să spui și tu asta când suni să anunți că ești bolnavă.', x: '„Lekker” se spune și despre mâncare, dar aici „niet lekker” înseamnă: te simți puțin rău. Poți să spui și tu asta când suni să anunți că te-ai îmbolnăvit.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.lit': 'Mă duc să-mi încarc bateria.',
    'zg.batterij.m': 'Mă duc să mă odihnesc, ca să am din nou energie.',
    'zg.batterij.s': 'Înainte de zilele ei libere, colega ta spune: „Ik ga even mijn batterij opladen.” Ce vrea să spună?',
    'zg.batterij.o1': 'Se duce să se odihnească.',
    'zg.batterij.o2': 'Telefonul ei e descărcat.',
    'zg.batterij.o3': 'Va lucra ore în plus.',
    'zg.batterij.w': 'În expresia asta, oamenii sunt ca telefoanele: după odihnă ai din nou energie. Pentru asta sunt zilele libere.',
    'zg.pluis.lit': 'Ceva nu e pufos.',
    'zg.pluis.m': 'Ceva nu e în regulă sau nu e de încredere.',
    'zg.pluis.s': 'Îi spui unui prieten despre un loc de muncă: fără contract, plata în numerar și trebuie să-ți dai pașaportul. Prietenul tău spune: „Er is iets niet pluis.” Ce vrea să spună?',
    'zg.pluis.o1': 'Ceva nu e în regulă cu locul ăsta de muncă.',
    'zg.pluis.o2': 'Munca e moale și plăcută.',
    'zg.pluis.o3': 'Trebuie să-ți cumperi haine noi.',
    'zg.pluis.w': '„Niet pluis” înseamnă: nu e în regulă, nu e de încredere. Lipsa contractului și pașaportul dat altcuiva sunt semne de pericol.',
    'zg.oefening.lit': 'Exercițiul naște artă.',
    'zg.oefening.m': 'Dacă exersezi mult, ajungi să o faci bine.',
    'zg.oefening.s': 'Cursul ți se pare greu. Profesoara ta spune: „Oefening baart kunst.” Ce vrea să spună?',
    'zg.oefening.o1': { m: 'Exersează în continuare, așa o să devii bun la asta.', f: 'Exersează în continuare, așa o să devii bună la asta.', x: 'Exersează în continuare, așa o să-ți iasă tot mai bine.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o2': 'Trebuie să mergi la o lecție de artă.',
    'zg.oefening.o3': 'Oprește-te, e prea greu pentru tine.',
    'zg.oefening.w': 'Acesta e un proverb: cu exercițiu faci totul tot mai bine. E adevărat și când înveți olandeză.',
    'zg.zwartwit.lit': "Ai grijă s-o ai negru pe alb.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Ai grijă s-o ai pe hârtie, în scris.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Șeful tău îți promite un salariu mai mare. Colega ta spune: „Zorg dat je het zwart op wit hebt.” Ce vrea să spună?',
    'zg.zwartwit.o1': 'Cere promisiunea în scris.',
    'zg.zwartwit.o2': 'Cere hârtie neagră și albă.',
    'zg.zwartwit.o3': 'Nu cere nimic.',
    'zg.zwartwit.w': 'Ceva scris e o dovadă. Pentru salariu, ore și contractul tău, cere-le „zwart op wit”.',
    'zg.temooi.lit': 'E prea frumos ca să fie adevărat.',
    'zg.temooi.m': 'Sună atât de bine, încât probabil nu e adevărat.',
    'zg.temooi.s': 'Primești un mesaj: „Ai câștigat 1.000 de euro! Trimite datele tale bancare.” Vecina ta spune: „Dat is te mooi om waar te zijn.” Ce vrea să spună?',
    'zg.temooi.o1': 'Probabil e o înșelătorie.',
    'zg.temooi.o2': 'Ai noroc: trimite-le repede.',
    'zg.temooi.o3': 'Mesajul e foarte frumos.',
    'zg.temooi.w': 'Ofertele care sună prea bine sunt des înșelătorii. Nu trimite niciodată datele tale bancare.',
    'zg.haast.lit': 'Viteza grăbită e rareori bună.',
    'zg.haast.m': 'Când te grăbești, des iese prost.',
    'zg.haast.s': 'Ai întârziat și vrei să treci cu bicicleta pe roșu. Colegul tău spune: „Haastige spoed is zelden goed.” Ce vrea să spună?',
    'zg.haast.o1': 'Nu te grăbi: nu e sigur.',
    'zg.haast.o2': 'Pedalează mai repede.',
    'zg.haast.o3': 'Data viitoare ia trenul.',
    'zg.haast.w': 'Proverbul ăsta înseamnă: graba iese des prost. Mai bine câteva minute întârziere decât un accident.',
    'zg.waagt.lit': 'Cine nu îndrăznește, nu câștigă.',
    'zg.waagt.m': 'Trebuie să încerci, altfel nu poți reuși niciodată.',
    'zg.waagt.s': 'Vezi un loc de muncă, dar crezi că olandeza ta nu e destul de bună. Consiliera ta spune: „Wie niet waagt, die niet wint.” Ce vrea să spună?',
    'zg.waagt.o1': 'Aplică: îl poți obține doar dacă încerci.',
    'zg.waagt.o2': 'Nu aplica la locul ăsta de muncă.',
    'zg.waagt.o3': 'Trebuie să joci un joc ca să câștigi.',
    'zg.waagt.w': 'Proverbul ăsta îți spune să încerci. O aplicare costă puțin, și înveți ceva din fiecare încercare.',
    'zg.koning.lit': 'Clientul e rege.',
    'zg.koning.m': 'Clientul e foarte important: ajută-l bine și prietenos.',
    'zg.koning.s': 'Un client e puțin nepoliticos. Șeful tău spune: „De klant is koning.” Ce vrea să spună?',
    'zg.koning.o1': { m: 'Rămâi prietenos și ajută-l bine pe client.', f: 'Rămâi prietenoasă și ajută-l bine pe client.', x: 'Vorbește prietenos și ajută-l bine pe client.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o2': 'Clientul e un rege adevărat.',
    'zg.koning.o3': 'Roagă-l pe client să plece.',
    'zg.koning.w': { m: 'Într-un magazin clientul e pe primul loc, așa că rămâi politicos. Un client e nepoliticos sau amenință? Atunci cheamă-l pe șeful tău.', f: 'Într-un magazin clientul e pe primul loc, așa că rămâi politicoasă. Un client e nepoliticos sau amenință? Atunci cheamă-l pe șeful tău.', x: 'Într-un magazin clientul e pe primul loc, așa că vorbește politicos. Un client e nepoliticos sau amenință? Atunci cheamă-l pe șeful tău.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.lit': 'Timpul e bani.',
    'zg.tijdgeld.m': 'Timpul e prețios: nu-l pierde.',
    'zg.tijdgeld.s': 'Șeful tău vrea ca camionul să fie încărcat repede. El spune: „Tijd is geld.” Ce vrea să spună?',
    'zg.tijdgeld.o1': "Lucrează repede, nu pierde timpul.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Primești bani pentru că vii târziu.',
    'zg.tijdgeld.o3': 'Ceasul e foarte scump.',
    'zg.tijdgeld.w': 'Expresia asta înseamnă că timpul e prețios. Nu e niciodată un motiv pentru muncă nesigură sau ore neplătite.',
    'zg.eindjes.lit': 'E greu să legi capetele mici unul de altul.',
    'zg.eindjes.m': 'E greu să plătești totul cu banii pe care îi ai.',
    'zg.eindjes.s': 'O colegă spune: „Het is moeilijk om de eindjes aan elkaar te knopen.” Ce vrea să spună?',
    'zg.eindjes.o1': 'Are prea puțini bani pentru toate.',
    'zg.eindjes.o2': 'Nu-și poate lega pantofii.',
    'zg.eindjes.o3': 'Învață să coasă.',
    'zg.eindjes.w': 'Mulți oameni cunosc asta. Ai probleme cu banii? Cere ajutor din timp, de exemplu la primăria ta (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Când e multă treabă", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "a lucra puțin mai repede", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "a pune un dințișor (al unei roți dințate)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "a scăpa de sub control", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "a ieși mergând din mână", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "a te adapta repede la ceva nou", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "a schimba repede viteza", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "a merge fără probleme", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "a merge pe rotițe", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "a munci cât mai puțin", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "a alerga mărginuțele de pe ceva", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "a munci zi și noapte, fără oprire", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "a munci ceasul împrejur", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Trebuie să lucrăm puțin mai repede.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Scapă de sub control. Am nevoie de ajutor.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Din fericire, totul merge iar fără probleme.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Programul s-a schimbat. Poți să te adaptezi repede?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Da, sigur. Ce trebuie să fac acum mai întâi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Expresii când e multă treabă", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Când e multă treabă, auzi des expresii despre viteză. „Een tandje bijzetten” înseamnă: a lucra puțin mai repede. „Het loopt uit de hand” înseamnă: scapă de sub control. E prea mult pentru tine? Spune la timp. Munca mai rapidă nu trebuie să fie niciodată mai puțin sigură.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Devine prea mult. Poți să mă ajuți?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Șefa ta spune: „We moeten een tandje bijzetten.” Ce vrea să spună?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Trebuie să lucrăm puțin mai repede.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Trebuie să reparăm un utilaj.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Putem pleca mai devreme acasă.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "„Een tandje bijzetten” vine probabil de la roțile dințate ale unui utilaj sau ale unei biciclete. Înseamnă: puțin mai repede.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Ești gata să te adaptezi și întrebi ce e de făcut mai întâi.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'l.oops': "Când ceva nu merge bine", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "a face o mică greșeală", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "a scăpa un ochiuleț (la tricotat)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "hai să uităm, e iertat", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "nisip peste asta", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "a fi prins (cu o minciună sau un truc)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "a cădea prin coș", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "a vorbi împreună ca să găsiți o soluție", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "a pune capetele laolaltă", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "a face mai mult decât ai voie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "a ieși din cărticica ta", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "a repara o încurcătură (des făcută de altcineva)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "a strânge molozul", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Scuze, am făcut o mică greșeală.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Hai să vorbim împreună ca să găsim o soluție.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Nu decid eu asta. Ar fi mai mult decât am voie să fac.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "S-a terminat cu bine. Hai să uităm!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Mulțumesc. Data viitoare o să am mai multă grijă.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "După o greșeală: „zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Toată lumea face greșeli la muncă. Spune imediat și cere-ți scuze. Des, răspunsul e o expresie: „Zand erover.” Asta înseamnă: e iertat, hai să uităm. „Een steekje laten vallen” înseamnă: a face o mică greșeală. Aici nu trebuie să-ți fie rușine de o greșeală. Să o ascunzi e mai rău.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Scuze, a fost greșeala mea.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': "Ai făcut o greșeală și ți-ai cerut scuze. Șefa ta spune: „Zand erover.” Ce vrea să spună?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "E iertat, hai să uităm.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Trebuie să mături pe jos.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Încă e supărată pe tine.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "„Zand erover” înseamnă: nu mai vorbim despre asta. Greșeala ta e iertată.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Mulțumești și promiți că o să ai mai multă grijă.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
