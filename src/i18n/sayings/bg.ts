import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Така казват',
    tagSaying: 'Поговорка',
    literally: 'Буквално:',
    itMeans: 'Означава:',
  },
  gloss: {
    'u.sayings': 'Поговорки и изрази',
    'l.easy': 'Когато работата върви добре',
    'w.eitje': 'много лесно',
    'w.eitje.lit': 'яйчице',
    'w.alseentrein': 'много добре, без проблеми',
    'w.alseentrein.lit': 'като влак',
    'w.mouwen': 'започвам да работя здраво',
    'w.mouwen.lit': 'ръцете вън от ръкавите',
    'w.handje': 'помагам малко',
    'w.handje.lit': 'помагам с ръчичка',
    'w.knie': 'знам как да го правя добре',
    'w.knie.lit': 'имам го под коляното',
    'w.bakker': 'готово, уредено',
    'w.bakker.lit': 'за хлебаря',
    's.easy.1': 'Тази малка задача е много лесна.',
    's.easy.2': 'Работата върви много добре.',
    's.easy.3': 'Хайде, да се залавяме за работа.',
    'c.easy.q': 'Можеш ли да помогнеш за малко?',
    'c.easy.a': 'Да, разбира се, идвам.',
    'c.easy.a.why': '„Een handje helpen“ е молба за помощ: казваш „да“ и отиваш.',
    'l.plain': 'Да кажеш както е',
    'w.aandebel': 'предупреждавам другите, че нещо не е наред',
    'w.aandebel.lit': 'дърпам звънеца',
    'w.tandvlees': 'много съм уморен',
    'w.tandvlees.lit': 'ходя по венците си',
    'w.deur': 'казвам го веднага, без дълъг увод',
    'w.deur.lit': 'падам в къщата с вратата',
    'w.blad': 'казвам честно какво мисля',
    'w.blad.lit': 'не слагам лист пред устата си',
    'w.pijpenstelen': 'вали много силно',
    'w.pijpenstelen.lit': 'валят дръжки на лули',
    'w.hart': 'мили думи, които дават кураж',
    'w.hart.lit': 'сърце под колана',
    's.plain.1': 'Кажи, когато не е безопасно.',
    's.plain.2': { m: 'Наистина съм много уморен.', f: 'Наистина съм много уморена.', x: 'Наистина вече нямам сили.' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.3': 'Ще кажа направо.',
    'c.plain.q': 'Вали много силно!',
    'c.plain.a': 'Тогава днес ще взема автобуса.',
    'c.plain.a.why': 'Много силен дъжд: автобусът те пази от дъжда.',
    'c.easy': 'Поговорки: думите значат друго',
    'c.easy.b': 'Тук хората често използват поговорки, и на работа също. Думите казват едно, но значат друго. „Een eitje“ е яйчице, но означава: много лесно. Не е нужно и ти да използваш поговорки. Не разбираш някоя поговорка? Тогава просто попитай какво значи.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Какво искаш да кажеш с това?',
    'c.easy.s': 'Колегата ти поглежда новата задача и казва: „Dat is een eitje!“ Какво иска да каже?',
    'c.easy.o1': 'Задачата е много лесна.',
    'c.easy.o2': 'Иска да изяде едно яйце.',
    'c.easy.o3': 'Задачата е много трудна.',
    'c.easy.w': '„Een eitje“ означава: много лесно. Колегата ти смята, че задачата ще стане бързо.',
    'c.plain': 'Да го кажеш направо',
    'c.plain.b': 'Колегите в Нидерландия често казват направо какво мислят. Понякога започват с поговорка: „Ik neem geen blad voor de mond.“ Това означава: ще кажа честно какво мисля. Не го казват, за да са груби. Можеш и ти да кажеш честно какво мислиш, по спокоен начин.',
    'c.plain.p': 'Мога ли да кажа честно какво мисля?',
    'c.plain.s': 'Началничката ти казва: „Ik neem geen blad voor de mond.“ Какво иска да каже?',
    'c.plain.o1': 'Ще каже честно какво мисли.',
    'c.plain.o2': 'Не иска да говори.',
    'c.plain.o3': 'Яде лист.',
    'c.plain.w': '„Geen blad voor de mond nemen“ означава: да кажеш честно и направо какво мислиш. За много хора в Нидерландия това е нормално на работа.',
    'zg.zeil.lit': 'Ще държиш ли едно оченце на платното?',
    'zg.zeil.m': 'Ще внимаваш ли всичко да върви добре и безопасно?',
    'zg.zeil.s': 'Началничката ти трябва да излезе за малко. Тя казва: „Hou je een oogje in het zeil?“ Какво иска да каже?',
    'zg.zeil.o1': "Пази, докато я няма.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Иди да видиш една лодка.',
    'zg.zeil.o3': 'Затвори очи за малко.',
    'zg.zeil.w': '„Een oogje in het zeil houden“ означава: да внимаваш всичко да върви добре. Не знаеш за какво да внимаваш? Попитай я, преди да тръгне.',
    'zg.lekker.lit': 'Не се чувствам вкусно.',
    'zg.lekker.m': 'Чувствам се малко зле.',
    'zg.lekker.s': 'Сутринта ти звъни колега: „Ik voel me niet lekker.“ Какво иска да каже?',
    'zg.lekker.o1': 'Болен е.',
    'zg.lekker.o2': 'Закуската не му е харесала.',
    'zg.lekker.o3': 'Много е щастлив.',
    'zg.lekker.w': '„Lekker“ е и за храна, но „niet lekker“ тук означава: малко зле. Можеш и ти да го кажеш, когато се обаждаш на работа заради болест.',
    'zg.batterij.lit': 'Отивам да заредя батерията си.',
    'zg.batterij.m': 'Отивам да почивам, за да имам пак енергия.',
    'zg.batterij.s': 'Преди почивните си дни колежката ти казва: „Ik ga even mijn batterij opladen.“ Какво иска да каже?',
    'zg.batterij.o1': 'Ще почива.',
    'zg.batterij.o2': 'Батерията на телефона ѝ е празна.',
    'zg.batterij.o3': 'Ще работи допълнителни часове.',
    'zg.batterij.w': 'В тази поговорка хората са като телефони: след почивка пак имаш енергия. Затова са почивните дни.',
    'zg.pluis.lit': 'Нещо не е пухкаво.',
    'zg.pluis.m': 'Нещо не е наред или не може да му се вярва.',
    'zg.pluis.s': 'Разказваш на приятел за една работа: без договор, плащане в брой и трябва да дадеш паспорта си. Приятелят ти казва: „Er is iets niet pluis.“ Какво иска да каже?',
    'zg.pluis.o1': 'Нещо с тази работа не е наред.',
    'zg.pluis.o2': 'Работата е мека и приятна.',
    'zg.pluis.o3': 'Трябва да си купиш нови дрехи.',
    'zg.pluis.w': '„Niet pluis“ означава: не е наред, не може да му се вярва. Работа без договор и да дадеш паспорта си са предупредителни знаци.',
    'zg.oefening.lit': 'Упражнението ражда изкуство.',
    'zg.oefening.m': 'Ако се упражняваш много, накрая го можеш добре.',
    'zg.oefening.s': 'Курсът ти е труден. Учителката ти казва: „Oefening baart kunst.“ Какво иска да каже?',
    'zg.oefening.o1': 'Упражнявай се още, тогава ще го можеш добре.',
    'zg.oefening.o2': 'Трябва да отидеш на урок по изкуство.',
    'zg.oefening.o3': 'Спри, много е трудно за теб.',
    'zg.oefening.w': 'Това е пословица: с упражнения всичко става по-добре. Това важи и за ученето на нидерландски.',
    'zg.zwartwit.lit': "Погрижи се да го имаш черно на бяло.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Погрижи се да го имаш на хартия, писмено.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Шефът ти обещава по-висока заплата. Колежката ти казва: „Zorg dat je het zwart op wit hebt.“ Какво иска да каже?',
    'zg.zwartwit.o1': 'Поискай обещанието писмено.',
    'zg.zwartwit.o2': 'Поискай черна и бяла хартия.',
    'zg.zwartwit.o3': 'Не питай нищо.',
    'zg.zwartwit.w': 'Написаното е доказателство. За заплатата, часовете и договора си го искай „zwart op wit“.',
    'zg.temooi.lit': 'Това е твърде хубаво, за да е истина.',
    'zg.temooi.m': 'Звучи толкова добре, че вероятно не е истина.',
    'zg.temooi.s': 'Получаваш съобщение: „Спечелихте 1000 евро! Изпратете данните на банковата си сметка.“ Съседката ти казва: „Dat is te mooi om waar te zijn.“ Какво иска да каже?',
    'zg.temooi.o1': 'Вероятно е измама.',
    'zg.temooi.o2': 'Имаш късмет: изпрати ги бързо.',
    'zg.temooi.o3': 'Съобщението е много красиво.',
    'zg.temooi.w': 'Оферти, които звучат твърде добре, често са измама. Никога не изпращай данните на банковата си сметка.',
    'zg.haast.lit': 'Бързата бързина рядко е добра.',
    'zg.haast.m': 'Когато бързаш, нещата често се объркват.',
    'zg.haast.s': 'Закъсняваш и искаш да минеш с колелото на червено. Колегата ти казва: „Haastige spoed is zelden goed.“ Какво иска да каже?',
    'zg.haast.o1': 'Не бързай: не е безопасно.',
    'zg.haast.o2': 'Карай колелото по-бързо.',
    'zg.haast.o3': 'Следващия път вземи влака.',
    'zg.haast.w': 'Тази пословица означава: когато бързаш, често нещо се обърква. По-добре няколко минути закъснение, отколкото злополука.',
    'zg.waagt.lit': 'Който не се осмелява, не печели.',
    'zg.waagt.m': 'Трябва да опиташ, иначе никога няма да успееш.',
    'zg.waagt.s': 'Виждаш обява за работа, но мислиш, че нидерландският ти не е достатъчно добър. Наставничката ти казва: „Wie niet waagt, die niet wint.“ Какво иска да каже?',
    'zg.waagt.o1': 'Просто кандидатствай: можеш да получиш работата само ако опиташ.',
    'zg.waagt.o2': 'Не кандидатствай за тази работа.',
    'zg.waagt.o3': 'Трябва да играеш игра, за да спечелиш.',
    'zg.waagt.w': 'Тази пословица те подканя да опитваш. Кандидатстването струва малко и от всеки опит научаваш нещо.',
    'zg.koning.lit': 'Клиентът е цар.',
    'zg.koning.m': 'Клиентът е много важен: помагай му добре и любезно.',
    'zg.koning.s': 'Един клиент е малко неучтив. Началникът ти казва: „De klant is koning.“ Какво иска да каже?',
    'zg.koning.o1': 'Говори любезно и помогни добре на клиента.',
    'zg.koning.o2': 'Клиентът е истински цар.',
    'zg.koning.o3': 'Помоли клиента да си тръгне.',
    'zg.koning.w': 'В магазина клиентът е на първо място, затова говориш учтиво. Клиентът е груб или заплашва? Тогава повикай началника си.',
    'zg.tijdgeld.lit': 'Времето е пари.',
    'zg.tijdgeld.m': 'Времето е ценно: не го губи.',
    'zg.tijdgeld.s': 'Шефът ти иска камионът да се натовари бързо. Той казва: „Tijd is geld.“ Какво иска да каже?',
    'zg.tijdgeld.o1': "Работи бързо, не губи време.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Получаваш пари, когато закъсняваш.',
    'zg.tijdgeld.o3': 'Часовникът е много скъп.',
    'zg.tijdgeld.w': 'Тази поговорка означава, че времето е ценно. Но това никога не е причина за опасна работа или за часове без заплащане.',
    'zg.eindjes.lit': 'Трудно е да вържеш краищата един за друг.',
    'zg.eindjes.m': 'Трудно е да платиш всичко с парите, които имаш.',
    'zg.eindjes.s': 'Една колежка казва: „Het is moeilijk om de eindjes aan elkaar te knopen.“ Какво иска да каже?',
    'zg.eindjes.o1': 'Няма достатъчно пари за всичко.',
    'zg.eindjes.o2': 'Не може да си върже обувките.',
    'zg.eindjes.o3': 'Учи се да шие.',
    'zg.eindjes.w': 'Много хора познават това. Имаш проблеми с парите? Потърси помощ навреме, например в общината (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Когато има много работа", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "работя малко по-бързо", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "добавям зъбче (на зъбно колело)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "излиза извън контрол", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "излиза от ръката", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "бързо се приспособявам към нещо ново", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "бързо сменям скоростта", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "върви гладко", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "върви на колелца", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "работя възможно най-малко", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "обхождам ръбчетата му", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "работя ден и нощ, без спиране", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "работя часовника в кръг", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Трябва да работим малко по-бързо.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Излиза извън контрол. Имам нужда от помощ.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "За щастие, всичко пак върви гладко.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Графикът се промени. Можеш ли бързо да се пренастроиш?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Да, разбира се. Какво да направя първо сега?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Поговорки, когато има много работа", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Когато има много работа, често чуваш поговорки за скоростта. „Een tandje bijzetten“ означава: да работиш малко по-бързо. „Het loopt uit de hand“ означава: излиза извън контрол. Твърде много ли ти е? Кажи го навреме. По-бързата работа никога не бива да е по-малко безопасна.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Става твърде много. Можеш ли да ми помогнеш?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Началничката ти казва: „We moeten een tandje bijzetten.“ Какво иска да каже?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Трябва да работим малко по-бързо.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Трябва да поправим една машина.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Можем да си тръгнем по-рано.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "„Een tandje bijzetten“ вероятно идва от зъбните колела на машина или велосипед. Означава: малко по-бързо.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Съгласяваш се на промяната и питаш какво е първо.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Когато нещо се обърка", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "правя малка грешка", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "изпускам бримчица", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "да го забравим, простено е", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "пясък отгоре", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "разкриват ме (лъжа или номер)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "падам през кошницата", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "говорим заедно, за да намерим решение", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "слагаме главите заедно", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "правя повече, отколкото ми е позволено", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "излизам извън книжката си", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "оправям бъркотия (често чужда)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "разчиствам развалините", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "Извинявай, направих малка грешка.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Нека поговорим заедно и да намерим решение.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Това не го решавам аз. Това би било повече, отколкото ми е позволено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Всичко се оправи. Да го забравим!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Благодаря. Следващия път ще внимавам повече.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "След грешка: „zand erover“", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Всеки прави грешки на работа. Кажи го веднага и се извини. Често отговорът е поговорка: „Zand erover.“ Това означава: простено е, да го забравим. „Een steekje laten vallen“ означава: да направиш малка грешка. Тук не е нужно да се срамуваш от грешка. По-лошо е да я скриеш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Извинявай, това беше моя грешка.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': { m: "Направил си грешка и си се извинил. Началничката ти казва: „Zand erover.“ Какво иска да каже?", f: "Направила си грешка и си се извинила. Началничката ти казва: „Zand erover.“ Какво иска да каже?", x: "Правиш грешка и се извиняваш. Началничката ти казва: „Zand erover.“ Какво иска да каже?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Простено е, да го забравим.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Трябва да изметеш пода.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Още ти се сърди.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "„Zand erover“ означава: вече не говорим за това. Грешката ти е простена.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Благодариш и обещаваш да внимаваш повече.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
