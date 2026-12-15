import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Так кажуть',
    tagSaying: 'Приказка',
    literally: 'Дослівно:',
    itMeans: 'Це означає:',
  },
  gloss: {
    'u.sayings': 'Приказки й вирази',
    'l.easy': 'Коли робота йде добре',
    'w.eitje': 'дуже легко',
    'w.eitje.lit': 'яєчко',
    'w.alseentrein': 'дуже добре, без проблем',
    'w.alseentrein.lit': 'як поїзд',
    'w.mouwen': 'почати старанно працювати',
    'w.mouwen.lit': 'руки з рукавів',
    'w.handje': 'трохи допомогти',
    'w.handje.lit': 'допомогти маленькою ручкою',
    'w.knie': 'добре вміти це робити',
    'w.knie.lit': 'мати це під коліном',
    'w.bakker': 'готово, вирішено',
    'w.bakker.lit': 'для пекаря',
    's.easy.1': 'Ця маленька робота дуже легка.',
    's.easy.2': 'Робота йде дуже добре.',
    's.easy.3': 'Давайте, беремося до роботи.',
    'c.easy.q': 'Можеш на хвилинку допомогти?',
    'c.easy.a': 'Так, звісно, вже йду.',
    'c.easy.a.why': '«Een handje helpen» — це прохання про допомогу: кажеш «так» і підходиш.',
    'l.plain': 'Казати, як є',
    'w.aandebel': 'попередити інших, що щось не так',
    'w.aandebel.lit': 'смикнути за дзвоник',
    'w.tandvlees': 'бути дуже втомленим',
    'w.tandvlees.lit': 'ходити на своїх яснах',
    'w.deur': 'сказати одразу, без довгого вступу',
    'w.deur.lit': 'упасти в дім разом із дверима',
    'w.blad': 'чесно сказати, що думаєш',
    'w.blad.lit': 'не класти листок перед ротом',
    'w.pijpenstelen': 'іде дуже сильний дощ',
    'w.pijpenstelen.lit': 'іде дощ із цибухів від люльок',
    'w.hart': 'добрі слова, які додають сміливості',
    'w.hart.lit': 'серце під ременем',
    's.plain.1': 'Скажи про це, коли небезпечно.',
    's.plain.2': { m: 'Я справді дуже втомлений.', f: 'Я справді дуже втомлена.', x: 'У мене справді вже немає сил.' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.3': 'Скажу одразу, по суті.',
    'c.plain.q': 'Іде дуже сильний дощ!',
    'c.plain.a': 'Тоді сьогодні я поїду автобусом.',
    'c.plain.a.why': 'Дуже сильний дощ: в автобусі ти не намокнеш.',
    'c.easy': 'Приказки: слова означають щось інше',
    'c.easy.b': 'Тут люди часто вживають приказки, і на роботі теж. Слова кажуть одне, а означають інше. «Een eitje» — це яєчко, але означає: дуже легко. Тобі не обовʼязково вживати приказки. Не розумієш приказку? Тоді просто запитай, що вона означає.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Що ти маєш на увазі?',
    'c.easy.s': 'Твій колега дивиться на нове завдання й каже: «Dat is een eitje!» Що він має на увазі?',
    'c.easy.o1': 'Завдання дуже легке.',
    'c.easy.o2': 'Він хоче зʼїсти яйце.',
    'c.easy.o3': 'Завдання дуже важке.',
    'c.easy.w': '«Een eitje» означає: дуже легко. Твій колега думає, що завдання займе мало часу.',
    'c.plain': 'Казати прямо',
    'c.plain.b': 'Нідерландські колеги часто прямо кажуть, що думають. Іноді вони починають із приказки: «Ik neem geen blad voor de mond.» Це означає: я чесно скажу, що думаю. Вони не хочуть бути грубими. Ти теж можеш чесно сказати, що думаєш, але спокійно.',
    'c.plain.p': 'Можна я чесно скажу, що думаю?',
    'c.plain.s': 'Твоя керівниця каже: «Ik neem geen blad voor de mond.» Що вона має на увазі?',
    'c.plain.o1': 'Вона чесно скаже, що думає.',
    'c.plain.o2': 'Вона не хоче розмовляти.',
    'c.plain.o3': 'Вона їсть листок.',
    'c.plain.w': '«Geen blad voor de mond nemen» означає: чесно й прямо казати, що думаєш. Багато нідерландців вважають це нормальним на роботі.',
    'zg.zeil.lit': 'Потримаєш оченятко на вітрилі?',
    'zg.zeil.m': 'Простежиш, щоб усе йшло добре й безпечно?',
    'zg.zeil.s': 'Твоя керівниця має ненадовго піти. Вона каже: «Hou je een oogje in het zeil?» Що вона має на увазі?',
    'zg.zeil.o1': "Пильнуй, поки її немає.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Піди подивися на човен.',
    'zg.zeil.o3': 'Заплющ очі на хвилинку.',
    'zg.zeil.w': '«Een oogje in het zeil houden» означає: стежити, щоб усе йшло добре. Не знаєш, за чим стежити? Запитай її, поки вона не пішла.',
    'zg.lekker.lit': 'Я почуваюся не смачно.',
    'zg.lekker.m': 'Мені трохи погано.',
    'zg.lekker.s': 'Зранку тобі телефонує колега: «Ik voel me niet lekker.» Що він має на увазі?',
    'zg.lekker.o1': 'Він хворий.',
    'zg.lekker.o2': 'Йому не сподобався сніданок.',
    'zg.lekker.o3': 'Він дуже щасливий.',
    'zg.lekker.w': '«Lekker» — це також про їжу, але «niet lekker» тут означає: трохи нездужати. Ти теж можеш так сказати, коли телефонуєш, що хворієш.',
    'zg.batterij.lit': 'Я йду заряджати свою батарейку.',
    'zg.batterij.m': 'Я йду відпочивати, щоб знову мати сили.',
    'zg.batterij.s': 'Перед вихідними твоя колега каже: «Ik ga even mijn batterij opladen.» Що вона має на увазі?',
    'zg.batterij.o1': 'Вона йде відпочивати.',
    'zg.batterij.o2': 'У неї розрядився телефон.',
    'zg.batterij.o3': 'Вона працюватиме понаднормово.',
    'zg.batterij.w': 'У цій приказці люди як телефони: після відпочинку в тебе знову є сили. Для цього й існують вихідні.',
    'zg.pluis.lit': 'Щось не пухнасте.',
    'zg.pluis.m': 'Щось не так, або цьому не можна довіряти.',
    'zg.pluis.s': 'Ти розповідаєш другові про роботу: без контракту, оплата готівкою, і треба віддати паспорт. Твій друг каже: «Er is iets niet pluis.» Що він має на увазі?',
    'zg.pluis.o1': 'З цією роботою щось не так.',
    'zg.pluis.o2': 'Робота мʼяка й приємна.',
    'zg.pluis.o3': 'Ти маєш купити новий одяг.',
    'zg.pluis.w': '«Niet pluis» означає: щось не так, цьому не можна довіряти. Немає контракту, треба віддати паспорт — це тривожні знаки.',
    'zg.oefening.lit': 'Вправа народжує мистецтво.',
    'zg.oefening.m': 'Якщо багато вправляєшся, у тебе добре виходить.',
    'zg.oefening.s': 'Тобі важко на курсі. Твоя вчителька каже: «Oefening baart kunst.» Що вона має на увазі?',
    'zg.oefening.o1': 'Вправляйся далі, тоді в тебе добре вийде.',
    'zg.oefening.o2': 'Тобі треба піти на урок мистецтва.',
    'zg.oefening.o3': 'Зупинись, для тебе це надто важко.',
    'zg.oefening.w': 'Це прислівʼя: з практикою все виходить краще. Це правда й для вивчення нідерландської.',
    'zg.zwartwit.lit': "Подбай, щоб це було в тебе чорним по білому.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Подбай, щоб це було в тебе на папері, письмово.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Твій начальник обіцяє тобі більшу зарплату. Твоя колега каже: «Zorg dat je het zwart op wit hebt.» Що вона має на увазі?',
    'zg.zwartwit.o1': 'Попроси цю обіцянку письмово.',
    'zg.zwartwit.o2': 'Попроси чорно-білий папір.',
    'zg.zwartwit.o3': 'Нічого не питай.',
    'zg.zwartwit.w': 'Те, що написано, — це доказ. Про зарплату, години й контракт проси «zwart op wit».',
    'zg.temooi.lit': 'Це надто гарно, щоб бути правдою.',
    'zg.temooi.m': 'Це звучить так добре, що, мабуть, це неправда.',
    'zg.temooi.s': 'Ти отримуєш повідомлення: «Ви виграли 1000 євро! Надішліть свої банківські дані.» Твоя сусідка каже: «Dat is te mooi om waar te zijn.» Що вона має на увазі?',
    'zg.temooi.o1': 'Мабуть, це обман.',
    'zg.temooi.o2': 'Тобі пощастило: швидко надішли їх.',
    'zg.temooi.o3': 'Повідомлення дуже гарне.',
    'zg.temooi.w': 'Пропозиції, які звучать надто добре, часто є шахрайством. Ніколи не надсилай свої банківські дані.',
    'zg.haast.lit': 'Поспішний поспіх рідко буває добрим.',
    'zg.haast.m': 'Коли поспішаєш, часто щось іде не так.',
    'zg.haast.s': 'Ти запізнюєшся й хочеш проїхати на велосипеді на червоне світло. Твій колега каже: «Haastige spoed is zelden goed.» Що він має на увазі?',
    'zg.haast.o1': 'Не поспішай: це небезпечно.',
    'zg.haast.o2': 'Їдь на велосипеді швидше.',
    'zg.haast.o3': 'Наступного разу їдь поїздом.',
    'zg.haast.w': 'Це прислівʼя означає: поспіх часто закінчується погано. Краще запізнитися на кілька хвилин, ніж потрапити в аварію.',
    'zg.waagt.lit': 'Хто не ризикує, той не виграє.',
    'zg.waagt.m': 'Треба пробувати, інакше ніколи не досягнеш успіху.',
    'zg.waagt.s': 'Ти бачиш вакансію, але думаєш, що твоя нідерландська недостатньо добра. Твоя наставниця каже: «Wie niet waagt, die niet wint.» Що вона має на увазі?',
    'zg.waagt.o1': 'Просто подавайся: ти можеш отримати цю роботу, тільки якщо спробуєш.',
    'zg.waagt.o2': 'Не подавайся на цю роботу.',
    'zg.waagt.o3': 'Треба зіграти в гру, щоб виграти.',
    'zg.waagt.w': 'Це прислівʼя каже тобі пробувати. Подати заявку коштує мало, і з кожної спроби ти чогось навчишся.',
    'zg.koning.lit': 'Клієнт — король.',
    'zg.koning.m': 'Клієнт дуже важливий: допомагай йому добре й привітно.',
    'zg.koning.s': 'Клієнт трохи неввічливий. Твій керівник каже: «De klant is koning.» Що він має на увазі?',
    'zg.koning.o1': 'Говори привітно й добре допоможи клієнтові.',
    'zg.koning.o2': 'Клієнт — справжній король.',
    'zg.koning.o3': 'Попроси клієнта піти.',
    'zg.koning.w': 'У магазині клієнт на першому місці, тому говори ввічливо. Клієнт грубий або погрожує? Тоді поклич керівника.',
    'zg.tijdgeld.lit': 'Час — це гроші.',
    'zg.tijdgeld.m': 'Час цінний: не витрачай його даремно.',
    'zg.tijdgeld.s': 'Твій начальник хоче, щоб вантажівку швидко завантажили. Він каже: «Tijd is geld.» Що він має на увазі?',
    'zg.tijdgeld.o1': "Працюй швидко, не гай часу.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Ти отримуєш гроші за запізнення.',
    'zg.tijdgeld.o3': 'Годинник дуже дорогий.',
    'zg.tijdgeld.w': 'Ця приказка означає, що час цінний. Але це ніколи не причина для небезпечної роботи чи годин без оплати.',
    'zg.eindjes.lit': 'Важко звʼязати кінчики між собою.',
    'zg.eindjes.m': 'Важко за все заплатити тими грошима, які маєш.',
    'zg.eindjes.s': 'Колега каже: «Het is moeilijk om de eindjes aan elkaar te knopen.» Що вона має на увазі?',
    'zg.eindjes.o1': 'Їй не вистачає грошей на все.',
    'zg.eindjes.o2': 'Вона не може завʼязати шнурки.',
    'zg.eindjes.o3': 'Вона вчиться шити.',
    'zg.eindjes.w': 'Багато людей це знають. Проблеми з грошима? Проси допомоги вчасно, наприклад, у муніципалітеті (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Коли багато роботи", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "працювати трохи швидше", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "додати зубчик (шестерні)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "вийти з-під контролю", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "вийти з руки", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "швидко пристосуватися до нового", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "швидко перемкнути передачу", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "іти гладко", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "їхати на маленьких коліщатках", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "працювати якомога менше", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "збігати краєчки з цього", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "працювати день і ніч, без зупинки", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "працювати годинник по колу", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Нам треба працювати трохи швидше.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "Це виходить з-під контролю. Мені потрібна допомога.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "На щастя, усе знову йде гладко.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Графік змінився. Можеш швидко перелаштуватися?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Так, звісно. Що мені тепер робити спершу?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Приказки, коли багато роботи", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Коли багато роботи, часто чути приказки про швидкість. «Een tandje bijzetten» означає: працювати трохи швидше. «Het loopt uit de hand» означає: це виходить з-під контролю. Тобі забагато? Скажи про це вчасно. Швидша робота ніколи не має ставати менш безпечною.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Це вже забагато. Можеш мені допомогти?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Твоя керівниця каже: «We moeten een tandje bijzetten.» Що вона має на увазі?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Нам треба працювати трохи швидше.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Нам треба полагодити машину.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Нам можна раніше піти додому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "«Een tandje bijzetten», мабуть, походить від шестерень машини чи велосипеда. Це означає: трохи пришвидшитися.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Ти погоджуєшся перелаштуватися й питаєш, що робити спершу.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Коли щось пішло не так", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "зробити маленьку помилку", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "упустити петельку", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "забудьмо, це прощено", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "пісок на це", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "бути викритим (про брехню чи хитрість)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "провалитися крізь кошик", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "разом шукати рішення", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "скласти голови разом", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "робити більше, ніж тобі дозволено", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "вийти за межі своєї книжечки", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "виправляти безлад (часто чужий)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "прибирати уламки", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': { m: "Вибач, я зробив маленьку помилку.", f: "Вибач, я зробила маленьку помилку.", x: "Вибач, у мене вийшла маленька помилка." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Давайте разом пошукаємо рішення.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "Це вирішую не я. Це було б більше, ніж мені дозволено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Усе закінчилося добре. Забудьмо про це!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Дякую. Наступного разу я працюватиму уважніше.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Після помилки: «zand erover»", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "На роботі всі помиляються. Скажи про це одразу й попроси вибачення. Часто у відповідь кажуть приказку: «Zand erover.» Це означає: це прощено, забудьмо. «Een steekje laten vallen» означає: зробити маленьку помилку. Тут не треба соромитися помилки. Приховувати її гірше.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Вибач, це була моя помилка.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': { m: "Ти зробив помилку й попросив вибачення. Твоя керівниця каже: «Zand erover.» Що вона має на увазі?", f: "Ти зробила помилку й попросила вибачення. Твоя керівниця каже: «Zand erover.» Що вона має на увазі?", x: "У тебе вийшла помилка, і ти просиш вибачення. Твоя керівниця каже: «Zand erover.» Що вона має на увазі?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "Це прощено, забудьмо.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Тобі треба підмести підлогу.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Вона ще сердиться на тебе.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "«Zand erover» означає: ми більше про це не говоримо. Твою помилку прощено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Ти дякуєш і обіцяєш працювати уважніше.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
