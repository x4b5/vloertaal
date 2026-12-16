import type { CultureTranslation } from '../culture/types';

/** Somali (so): sayings and expressions (src/content/sayings.ts): the unit, what the words say and mean, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: "Sida loo dhaho", // nieuw, nalezen // nagelezen AI 28 nov
    tagSaying: "Oraah", // nieuw, nalezen // nagelezen AI 28 nov
    literally: "Erey ahaan:", // nieuw, nalezen // nagelezen AI 28 nov
    itMeans: "Macnaheedu waa:", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'u.sayings': "Oraahyo iyo maahmaahyo", // nieuw, nalezen // nagelezen AI 28 nov
    'l.easy': "Marka shaqadu si fiican u socoto", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eitje': "aad u fudud", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eitje.lit': "ukun yar", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alseentrein': "aad u fiican, dhib la'aan", // nieuw, nalezen // nagelezen AI 28 nov
    'w.alseentrein.lit': "sida tareen", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mouwen': "inaad si adag shaqada u bilowdo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.mouwen.lit': "gacmaha oo laga soo saaro gacmaha shaatiga", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handje': "inaad wax yar caawiso", // nieuw, nalezen // nagelezen AI 28 nov
    'w.handje.lit': "inaad gacan yar ku caawiso", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knie': "inaad si fiican u taqaan sida loo sameeyo", // nieuw, nalezen // nagelezen AI 28 nov
    'w.knie.lit': "inaad jilibka hoostiisa ku hayso", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bakker': "dhammaaday, la xalliyay", // nieuw, nalezen // nagelezen AI 28 nov
    'w.bakker.lit': "loogu talagalay rootiilaha", // nieuw, nalezen // nagelezen AI 28 nov
    's.easy.1': "Shaqadaas yar aad bay u fudud tahay.", // nieuw, nalezen // nagelezen AI 28 nov
    's.easy.2': "Shaqadu si aad u fiican ayay u socotaa.", // nieuw, nalezen // nagelezen AI 28 nov
    's.easy.3': "Kaalay, aan shaqada bilowno.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.easy.q': "Wax yar ma i caawin kartaa?", // nieuw, nalezen // nagelezen AI 28 nov
    'c.easy.a': "Haa, dabcan, waan imanayaa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.easy.a.why': "“Een handje helpen” waa codsi caawimo: haa, iyo inaad u timaado.", // nieuw, nalezen // nagelezen AI 22 nov
    'l.plain': "Sheeg sida ay tahay", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aandebel': "inaad kuwa kale uga digto in wax qaldan yihiin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aandebel.lit': "inaad jiidato jaraska", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandvlees': "inaad aad u daallan tahay", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tandvlees.lit': "inaad ku socoto ciridka", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deur': "inaad isla markiiba sheegto, adigoon bilow dheer samayn", // nieuw, nalezen // nagelezen AI 28 nov
    'w.deur.lit': "inaad guriga ugu dhacdo albaabka", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blad': "inaad si daacad ah u sheegto waxaad ka fikirayso", // nieuw, nalezen // nagelezen AI 28 nov
    'w.blad.lit': "inaadan caleen afkaaga hor dhigin", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijpenstelen': "roob aad u xoog badan ayaa da'aya", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pijpenstelen.lit': "waxaa da'aya ulaha qaliyuunka", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hart': "ereyo naxariis leh oo geesinimo ku siiya", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hart.lit': "wadne la geliyo suunka hoostiisa", // nieuw, nalezen // nagelezen AI 28 nov
    's.plain.1': "Sheeg marka aysan ammaan ahayn.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plain.2': "Run ahaantii aad baan u daallanahay.", // nieuw, nalezen // nagelezen AI 28 nov
    's.plain.3': "Si toos ah ayaan arrinta ugu gelayaa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plain.q': "Roob aad u xoog badan ayaa da'aya!", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plain.a': "Markaas maanta baska ayaan raacayaa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plain.a.why': "Roob aad u xoog badan: baska dhexdiisa waad engegnaanaysaa.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy': "Oraahyo: ereyadu waxay macnayaan wax kale", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.b': "Halkan dadku inta badan waxay isticmaalaan oraahyo, xitaa shaqada. Ereyadu waxay sheegaan hal shay, laakiin waxay macnayaan wax kale. “Een eitje” waa ukun yar, laakiin macnaheedu waa: aad u fudud. Adigu uma baahnid inaad oraahyo isticmaasho. Oraah ma fahmin? Markaas iska weydii waxay macnaheedu yahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': "Maxaad taas uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.s': "Saaxiibkaaga shaqadu wuxuu eegay hawsha cusub oo wuxuu yiri: “Dat is een eitje!” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.o1': "Hawshu aad bay u fudud tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.o2': "Wuxuu rabaa inuu ukun cuno.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.o3': "Hawshu aad bay u adag tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.w': "“Een eitje” macnaheedu waa: aad u fudud. Saaxiibkaaga shaqadu wuxuu u malaynayaa in hawshu si dhakhso ah u dhammaan doonto.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain': "Si toos ah u sheeg", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.b': "Saaxiibada shaqada ee reer Holland inta badan si toos ah ayay u sheegaan waxay ka fikirayaan. Mararka qaar waxay ku bilaabaan oraah: “Ik neem geen blad voor de mond.” Taas macnaheedu waa: si daacad ah ayaan u sheegayaa waxaan ka fikirayo. Looma jeedo edeb darro. Adiguna si daacad ah ayaad u sheegi kartaa waxaad ka fikirayso, si deggan.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.p': "Ma si daacad ah u sheegi karaa waxaan ka fikirayo?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.s': "Madaxaagu waxay tiri: “Ik neem geen blad voor de mond.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.o1': "Waxay si daacad ah u sheegi doontaa waxay ka fikirayso.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.o2': "Ma rabto inay hadasho.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.o3': "Waxay cunaysaa caleen.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plain.w': "“Geen blad voor de mond nemen” macnaheedu waa: inaad si daacad ah oo toos ah u sheegto waxaad ka fikirayso. Dad badan oo reer Holland ah waxay u arkaan inay taasi caadi tahay shaqada.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.lit': "Il yar ma ku hayn doontaa shiraaca?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.m': "Ma ilaalin doontaa in wax walba si fiican oo ammaan ah u socdaan?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.s': "Madaxaagu waa inay in yar baxdo. Waxay tiri: “Hou je een oogje in het zeil?” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.o1': "Ilaali inta ay maqan tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.o2': "Tag oo doon eeg.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.o3': "Indhaha in yar isku qabo.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zeil.w': "“Een oogje in het zeil houden” macnaheedu waa: inaad fiiro u yeelato in wax walba si fiican u socdaan. Ma hubtid waxaad ilaalinayso? Weydii ka hor inta aysan bixin.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.lit': "Ma dareemayo inaan macaanahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.m': "Waxaan dareemayaa inaan in yar xanuunsanahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.s': "Saaxiibkaaga shaqada ayaa subaxdii ku soo wacay: “Ik voel me niet lekker.” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.o1': "Wuxuu dareemayaa inuu xanuunsan yahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.o2': "Quraacdiisa ma uu jeclayn.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.o3': "Aad buu u faraxsan yahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.lekker.w': "“Lekker” sidoo kale waxaa loo isticmaalaa cuntada, laakiin “niet lekker” halkan macnaheedu waa: in yar xanuunsan. Adiguna waad dhihi kartaa marka aad sheegayso inaad xanuunsan tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.lit': "Waxaan dallacayaa baytarigayga.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.m': "Waxaan nasanayaa, si aan mar kale tamar u yeesho.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.s': "Ka hor maalmaheeda fasaxa, saaxiibtaada shaqadu waxay tiri: “Ik ga even mijn batterij opladen.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.o1': "Waxay nasanaysaa.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.o2': "Taleefankeedu waa dhammaaday.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.o3': "Waxay shaqaynaysaa saacado dheeraad ah.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.batterij.w': "Oraahdan dadku waxay la mid yihiin taleefannada: nasasho kadib mar kale ayaad tamar yeelanaysaa. Maalmaha fasaxa ayaa taas loogu talagalay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.lit': "Wax uun ma jilicsana.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.m': "Wax baa qaldan, ama lama aamini karo.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.s': "Waxaad saaxiib u sheegtay shaqo: qandaraas ma jiro, mushaharka waa lacag caddaan ah, waana inaad baasaboorkaaga bixiso. Saaxiibkaa wuxuu yiri: “Er is iets niet pluis.” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.o1': "Shaqadan wax baa ka qaldan.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.o2': "Shaqadu waa jilicsan tahay oo fiican.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.o3': "Waa inaad dhar cusub iibsato.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.pluis.w': "“Niet pluis” macnaheedu waa: aan sax ahayn, aan la aamini karin. Qandaraas la'aan iyo inaad baasaboorkaaga bixiso waa calaamado digniin ah.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.lit': "Tababarku wuxuu dhalaa farshaxan.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.oefening.m': "Haddii aad wax badan ku tababarto, waad ku fiicnaanaysaa.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.oefening.s': "Koorsada waad u aragtaa inay adag tahay. Macallimaddaadu waxay tiri: “Oefening baart kunst.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o1': "Sii wad tababarka, markaas waad ku fiicnaan doontaa.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o2': "Waa inaad aaddo cashar farshaxan.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o3': "Jooji, aad bay kuugu adag tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.w': "Tani waa maahmaah: tababar ayaad ku fiicnaanaysaa. Sidoo kale waa run marka aad baranayso Af-Holandiis.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.lit': "Hubi inaad u haysato madow ku qoran caddaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.zwartwit.m': "Hubi inaad ku haysato warqad, qoraal ahaan.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.zwartwit.s': "Madaxaagu wuxuu kuu ballanqaaday mushahar badan. Saaxiibtaada shaqadu waxay tiri: “Zorg dat je het zwart op wit hebt.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.o1': "Ballanqaadka qoraal ahaan u weydii.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.o2': "Weydii warqad madow iyo caddaan ah.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.o3': "Waxba ha weydiin.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.zwartwit.w': "Wax qoran waa caddayn. Mushaharka, saacadaha iyo qandaraaskaaga, weydii “zwart op wit”.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.lit': "Taasi aad bay u qurux badan tahay si ay run u noqoto.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.temooi.m': "Aad bay u wanaagsan tahay oo malaha run ma aha.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.temooi.s': "Waxaa kuu yimid fariin: “Waxaad ku guulaysatay 1,000 euro! Soo dir macluumaadka bangigaaga.” Deriskaagu waxay tiri: “Dat is te mooi om waar te zijn.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.o1': "Malaha waa khiyaano.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.o2': "Nasiib baad leedahay: dhakhso u dir.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.o3': "Fariintu aad bay u qurux badan tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.w': "Dalabyada u muuqda kuwo aad u wanaagsan inta badan waa khiyaano. Weligaa ha dirin macluumaadka bangigaaga.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.lit': "Degdeg la isku dhakhsiiyo dhif buu wanaagsan yahay.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.haast.m': "Marka aad degdegto, inta badan wax baa qaldama.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.haast.s': "Waad soo daahday oo waxaad rabtaa inaad baaskiil ku dhex marto nalka casaanka. Saaxiibkaaga shaqadu wuxuu yiri: “Haastige spoed is zelden goed.” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.o1': "Ha degdegin: ammaan ma aha.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.o2': "Baaskiilka si dhakhso ah u wad.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.o3': "Marka xigta tareenka raac.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.haast.w': "Maahmaahdan macnaheedu waa: degdeggu inta badan wuu qaldamaa. Waxaa ka wanaagsan inaad dhowr daqiiqo soo daahdo intii shil dhici lahaa.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.lit': "Kii aan geesinimo yeelan, ma guulaysto.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.m': "Waa inaad isku daydo, haddii kale weligaa ma guulaysan kartid.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.s': "Waxaad aragtay shaqo, laakiin waxaad u malaynaysaa in Af-Holandiiskaagu aanu ku filnayn. Tababaraddaadu (coach) waxay tiri: “Wie niet waagt, die niet wint.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.o1': "Iska codso: waxaad heli kartaa oo keliya haddii aad isku daydo.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.o2': "Ha u codsan shaqadan.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.o3': "Waa inaad ciyaar ciyaarto si aad u guulaysato.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.waagt.w': "Maahmaahdani waxay kuu sheegaysaa inaad isku daydo. Codsigu wax yar buu ku kacaa, isku day kastana wax baad ka baranaysaa.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.lit': "Macmiilku waa boqor.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.koning.m': "Macmiilku aad buu muhiim u yahay: si fiican oo naxariis leh u caawi.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.koning.s': "Macmiil ayaa in yar edeb daran. Madaxaagu wuxuu yiri: “De klant is koning.” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o1': "Naxariis ku sii jir oo macmiilka si fiican u caawi.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o2': "Macmiilku waa boqor dhab ah.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o3': "Macmiilka ka codso inuu baxo.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.w': "Dukaanka macmiilka ayaa ka horreeya, sidaas darteed edeb ku sii jir. Macmiil ma edeb daran yahay ama ma ku hanjabayaa? Markaas u yeer madaxaaga.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.lit': "Waqtigu waa lacag.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.tijdgeld.m': "Waqtigu qiimo badan buu leeyahay: ha khasaarin.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.tijdgeld.s': "Madaxaagu wuxuu rabaa in gaariga xamuulka si dhakhso ah loo raro. Wuxuu yiri: “Tijd is geld.” Muxuu uga jeedaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o1': "Si dhakhso ah u shaqee, waqti ha khasaarin.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o2': "Lacag baad u helaysaa inaad soo daahdo.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.o3': "Saacaddu aad bay qaali u tahay.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.tijdgeld.w': "Oraahdani waxay ka dhigan tahay in waqtigu qiimo leeyahay. Weligeed sabab uma aha shaqo aan ammaan ahayn ama saacado aan mushahar lahayn.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.eindjes.lit': "Way adag tahay in darafyada yar la isku xiro.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.eindjes.m': "Way adag tahay inaad wax walba ku bixiso lacagta aad haysato.", // nieuw, nalezen // nagelezen AI 28 nov
    'zg.eindjes.s': "Saaxiibad shaqo ayaa tiri: “Het is moeilijk om de eindjes aan elkaar te knopen.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.eindjes.o1': "Lacag ku filan uma hayso wax walba.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.eindjes.o2': "Ma xiri karto kabaheeda.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.eindjes.o3': "Waxay baranaysaa tolidda.", // nieuw, nalezen // nagelezen AI 22 nov
    'zg.eindjes.w': "Dad badan ayaa tan garanaya. Dhibaato lacageed? Hore u weydiiso caawimo, tusaale ahaan dowladda hoose ee deegaankaaga (gemeente).", // nieuw, nalezen // nagelezen AI 22 nov
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Marka shaqadu badato", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "inaad xoogaa si dhakhso ah u shaqayso", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "inaad ku darto ilig yar (giirka)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "inuu xakamaynta ka baxo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "inuu gacanta ka soo socdo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "inaad si dhakhso ah ula qabsato wax cusub", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "inaad si dhakhso ah u bedesho giirka", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "inuu si fudud u socdo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "inuu ku socdo giraangiraha yaryar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "inaad samayso shaqada ugu yar ee suurtogal ah", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "inaad geesaha yaryar ka socoto", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "shaqayn maalin iyo habeen oo dhan, joogsi la'aan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "shaqayn saacadda wareeggeeda", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Waa inaan xoogaa si dhakhso ah u shaqaynaa.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Waxay ka baxaysaa xakamaynta. Waxaan u baahanahay caawimo.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Nasiib wanaag, wax walba mar kale si fudud ayay u socdaan.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Qorshaha shaqadu wuu is beddelay. Si dhakhso ah ma ula qabsan kartaa?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.busyday.a': "Haa, dabcan. Maxaan hadda marka hore sameeyaa?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Oraahyo marka shaqadu badato", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Marka shaqadu badan tahay, inta badan waxaad maqashaa oraahyo ku saabsan xawaaraha. “Een tandje bijzetten” macnaheedu waa: xoogaa si dhakhso ah u shaqee. “Het loopt uit de hand” macnaheedu waa: xakamaynta ayay ka baxaysaa. Ma kugu badan tahay? Goor hore sheeg. Si dhakhso ah u shaqayntu waa inaysan waligeed shaqada ka dhigin mid aan ammaan ahayn.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Way igu badanaysaa. Ma i caawin kartaa?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Madaxaagu waxay tiri: “We moeten een tandje bijzetten.” Maxay uga jeeddaa?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Waa inaan xoogaa ka dhakhsaynaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Waa inaan mashiin dayactirnaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Guriga goor hore ayaan u bixi karnaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "“Een tandje bijzetten” waxay u badan tahay inay ka timid giirarka mashiinka ama baaskiilka. Macnaheedu waa: xoogaa dhakhso u soco.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Diyaar u ah isbedelka, oo weydiinaya waxa ugu horreeya.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Marka wax khaldamaan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "inaad samayso qalad yar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "inaad ridato tolmo yar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "aan iska illowno, waa la cafiyay", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "ciid korkeeda", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "in lagu ogaado (been ama khiyaano)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "inaad dambiisha ka dhex dhacdo", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "inaad wada hadashaan si aad xal u heshaan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "inaad madaxyada isu keentaan", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "inaad samayso wax ka badan inta lagu oggol yahay", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "inaad ka baxdo buuggaaga yar", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "inaad hagaajiso qas (inta badan mid uu qof kale sameeyay)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "inaad nadiifiso burburka dhismaha", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Raali ahow, qalad yar ayaan sameeyay.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Aan wada hadalno si aan xal u helno.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Taas anigu kaligay ma go'aamiyo. Taasi waxay noqon lahayd wax ka badan inta la ii oggol yahay.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Si fiican ayay ku dhammaatay. Aan iska illowno!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Mahadsanid. Marka xigta si fiican ayaan u fiirsan doonaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Qalad kadib: “zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Qof walba shaqada wuu ku qaldamaa. Isla markiiba sheeg, oo raalli-gelin bixi. Inta badan jawaabtu waa oraah: “Zand erover.” Taas macnaheedu waa: waa la cafiyay, aan iska illowno. “Een steekje laten vallen” macnaheedu waa: inaad samayso qalad yar. Halkan uma baahnid inaad qalad ka xishooto. Qarintiisu way ka sii xun tahay.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.oops.p': "Raalli ahow, taasi waxay ahayd qaladkayga.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.oops.s': "Qalad ayaad samaysay oo raalli-gelin ayaad bixisay. Madaxaagu waxay tiri: “Zand erover.” Maxay uga jeeddaa?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.oops.o1': "Waa la cafiyay, aan iska illowno.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Waa inaad dhulka xaaqdo.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Weli way kaa xanaaqsan tahay.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "“Zand erover” macnaheedu waa: mar dambe kama hadlayno. Qaladkaaga waa la cafiyay.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Mahadnaq, iyo ballan ah in si fiican loo fiirsado.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
