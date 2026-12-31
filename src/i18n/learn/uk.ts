import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: "Мікрофон не потрібен. Скажи це вголос, потім продовжуй.",
    micRetry: "Спробуй мікрофон ще раз",
    micFailed: "Мікрофон не спрацював. Скажи це вголос, потім продовжуй.",
    micRefused: "Застосунок не має доступу до мікрофона. Ти можеш його увімкнути.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    micTurnOn: "Увімкни мікрофон", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIos: "Торкнися «•••» або «aA» в адресному рядку › Параметри вебсайту › Мікрофон › Дозволити. Або: Параметри › Програми › Safari › Мікрофон. Потім торкнися кнопки нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: "Торкнися значка ліворуч від вебадреси › Дозволи › Мікрофон › Дозволити. Або: Параметри › Програми › {app} › Мікрофон. Потім торкнися кнопки нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: "Торкнися значка ліворуч від вебадреси › Дозволи › Мікрофон › Дозволити. Потім торкнися кнопки нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: "Утримуй значок Vloertaal на головному екрані › Про додаток › Дозволи › Мікрофон › Дозволити. Потім торкнися кнопки нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: "Клацни значок ліворуч від вебадреси › Мікрофон › Дозволити. Потім клацни кнопку нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "Яка це картинка?",
    sayAloudInstead: "Натомість скажи вголос",
    wordsPractised: "Повторені слова",
    reviewComplete: "Повторення завершено!",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "Більше нідерландської, поза застосунком", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: "Практикуйся трохи щодня, і поза застосунком теж.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: "Бібліотека: запитай про мовне кафе. Там ти говориш нідерландською з іншими людьми. Або попроси мовного партнера: людину, яка практикується з тобою.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: "На цьому сайті ти знайдеш заходи у Фландрії. Ви разом гуляєте, готуєте або розмовляєте. Так ти практикуєш нідерландську.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: "Музика: слухай пісні нідерландською. Співай разом, навіть якщо розумієш не все.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: "Фільми та серіали: увімкни нідерландські субтитри. Тоді ти чуєш і читаєш слова одночасно.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: "Дитячі книжки: читай книжку для дітей. Речення короткі, а слова прості.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: "Безкоштовний застосунок для складних листів. Ти фотографуєш лист. Застосунок простими словами пояснює, що там написано. Спершу закрий своє ім’я та адресу.", // nieuw, nalezen (AI-correctie 15 dec 2026)
  },
  gloss: {
    'c.hello.a.why': "На прощання відповідають прощанням.",
    'c.people.a.why': "Питають імʼя. Ця відповідь його називає.",
    'c.arrive.a.why': "Питають, чому ти тут: ця відповідь каже, що ти тут уперше й починаєш сьогодні.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.understand.a.why': "Щось незрозуміло? Попросити повторити — це нормально.",
    'c.translate.a.why': "Записка ще незрозуміла, тому спершу її перекладають.",
    'c.understood.a.why': "Повторення завдання перевіряє, чи зрозумілий порядок дій.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.keeplearning.a.why': "Просити говорити нідерландською — нормально: практика допомагає.",
    'c.gear.a.why': "Питання про каску: так, вона на голові.",
    'c.danger.a.why': "У разі нещасного випадку спершу дзвонять 112.",
    'c.alarm.a.why': "Питають, чи всі вийшли: ця відповідь каже, кого ще немає.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.a.why': "Питають, що сталося: ця відповідь каже, що сталося і як він.",
    'c.notyet.a.why': "Коли кажуть «просто спробуй», безпечна відповідь — попросити спершу показати.",
    'c.things.a.why': "Питання «куди». Ця відповідь називає місце.",
    'c.directions.a.why': "Ліворуч чи праворуч? Ця відповідь вибирає одне й каже, де.",
    'c.shift.a.why': "Коли починається зміна? Ця відповідь називає день і годину.",
    'c.sick.a.why': "Хвороба означає залишитися вдома й повідомити про це.",
    'd.speakup.a.why': "На питання, чи щось не так, чесне «так» — добре.",
    'd.agree.a.why': "Відмовити можна. Запропонувати інший день — корисно.",
    'd.task.a.why': "Питання, чи вже готово: ця відповідь каже «майже» і скільки ще.",
    'd.clear.a.why': "Питання, чи зрозуміло: спершу «так», потім одне питання.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "Рекомендація — це колишній керівник, який може розповісти про роботу.",
    'c.interview.a.why': "На співбесіді важить досвід роботи.",
    'c.findwork.a.why': "Питають, яку роботу. Ця відповідь її називає.",
    'c.contract.a.why': "«Так» і питання про час — чітко й з бажанням.",
    'c.agency.a.why': "Питають про години: «так», а ще коли і як.",
    'c.bsn.a.why': "Роботодавець може попросити показати посвідчення особи, наприклад паспорт.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.housing.a.why': "Утримання із зарплати мають бути погоджені письмово.",
    'c.payslip.a.why': "Про відсутні години в розрахунковому листі треба повідомити.",
    'c.extra.a.why': "Понаднормові години записують, щоб їх можна було перевірити в розрахунковому листі.",
    'c.phone.a.why': "Без телефону біля машин: повідомлення чекають перерви.",
    'c.smoking.a.why': "Перерви — у визначений час, не раніше.",
    'c.clock.a.why': "Реєструвати прихід за когось іншого заборонено.",
    'c.hygiene.a.why': "Сіточка для волосся — так, прикраси — ні: такі правила гігієни для роботи з їжею.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.smalltalk.a.why': "Питання про вихідні: однієї речі досить.",
    'c.mistakes.a.why': "На комплімент відповідають подякою.",
    'c.respect.a.why': "Про цькування треба сказати, щоб хтось міг допомогти.",
    'c.gossip.a.why': "Неучасть у плітках зберігає довіру в команді.",
    'c.boundaries.a.why': "Жарт, який ранить, можна чітко зупинити.",
    'c.health.a.why': "Перерва береже здоровʼя, тому її беруть.",
    'c.rights.a.why': "Звільнення ніколи не підписують одразу. Спершу порада.",
    'c.mustmay.a.why': "Добровільно означає, що ти можеш вибрати: працювати в суботу не потрібно.",
    'c.leave.a.why': "Коли? Ця відповідь називає місяць і тривалість.",
    'c.illness.a.why': "Медичні подробиці — для лікаря компанії, не для керівника.",
    'c.warning.a.why': "Роботодавець може зробити копію паспорта, але не тримати його.",
    'c.gethelp.a.why': "Чітко сказати, що не так, — тоді вони можуть допомогти.",
    'c.callin.a.why': "Коли повернешся? Ця відповідь називає день.",
    'c.texting.a.why': "Швидка відповідь у застосунку допомагає з графіком.",
    'c.certs.a.why': "Чесне «ні» і бажання вчитися — добра відповідь.",
    'c.diploma.a.why': "«Так» навчанню і питання, хто платить, — це нормально.",
    'c.doctor.a.why': "Чергова служба лікарів має знати, хто хворий і що з ним.",
    'c.insurance.a.why': "Назва страховика є на картці медичного страхування.",
    'c.letters.a.why': "Податкову декларацію подають до 1 травня.",
    'c.scams.a.why': "Банк ніколи не питає PIN-код. Покласти слухавку — правильно.",
    'c.bike.a.why': "Як? Ця відповідь називає транспорт і час.",
    'c.transit.a.why': "Не поїзд: ця відповідь називає автобус.",
    'c.ww.a.why': "Заяву на допомогу з безробіття (WW) треба подати одразу.",
    'c.newjob.a.why': "Номер телефону дає змогу передзвонити.",
    'c.tools.a.why': "Де? Ця відповідь називає місце: у фургоні.",
    'c.site.a.why': "На даху страховка від падіння завжди на першому місці.",
    'c.line.a.why': "Як справи? Ця відповідь каже, як справи, і називає проблему.",
    'c.quality.a.why': "Чому окремо? Ця відповідь називає дефект.",
    'c.client.a.why': "Клієнт просить допомоги: ввічливе «так», з «u».",
    'c.privacy.a.why': "Ліки — для навченого персоналу: їх дає медсестра.",
    'c.kitchen.a.why': "Алергія — це серйозно: шеф-кухар має знати.",
    'c.service.a.why': "Попросили рахунок: коротке «так» — і вже йдуть.",
    'c.cleaning.a.why': "Готово? Ця відповідь каже «майже» і скільки лишилося.",
    'c.cleansafe.a.why': "Мокра підлога слизька: попередження допомагає.",
    'c.shelves.a.why': "Питають «де»: ця відповідь називає прохід і пропонує допомогу.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkout.a.why': "Питають, чи можна платити карткою: коротке привітне «так».",
    'c.counting.a.why': "Питають, скільки: ця відповідь називає число і перевіряє його цифра за цифрою.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours.a.why': "Питають про час: ця відповідь називає час.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.measures.a.why': "Питають про довжину: ця відповідь називає довжину.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.aihelp.a.why': "Питають, хто це написав: чесне «так», яке називає помічника.",
    'c.aiprivate.a.why': "Просять вставити імена в чат-бот: ця відповідь каже «ні» і пояснює чому.",
    'c.aifake.a.why': "Новий номер просить грошей: ця відповідь спершу перевіряє.",
    'c.aiplan.a.why': "Графік склав застосунок: ця відповідь просить про розмову з людиною.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': "Питають, скільки рядів: ця відповідь називає число і те, що залишилося.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': "Щойно обприскали: ця відповідь каже «ще ні» і чому.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': "Питають прізвище: ця відповідь його називає і пропонує сказати по літерах.", // nagelezen AI 22 nov
    'c.dates.a.why': "Питають дату: ця відповідь називає день і дату.", // nagelezen AI 22 nov
    'c.permit.a.why': "Відмова з причиною — це нормально. Запропонувати інший день — це допомагає.", // nagelezen AI 22 nov
    'c.kids.a.why': "Питають чому: ця відповідь називає причину — дзвонили з садка.", // nagelezen AI 22 nov
    'c.body.a.why': "Питають, де болить: ця відповідь називає місце і причину.", // nagelezen AI 22 nov
    'c.jobends.a.why': "Житло пов’язане з роботою: ця відповідь питає про строк попередження.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "Незрозуміле слово: запитати до початку — правильна відповідь.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "Питання, чи все готово: ця відповідь каже, що не готово і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.a.why': "Питання «чому»: ця відповідь дає причину — очі треба захищати.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "Робота з лампою: ця відповідь спершу питає, чи вимкнено струм.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.a.why': "Просять поміняти шини: «так» і питання, де вони.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "Додаткова робота: клієнт має спершу погодитися, тому ця відповідь — питання до начальника.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "Питання «коли»: ця відповідь називає день, а договір іде першим.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "Відгук ще незрозумілий: попросити показати — добра відповідь.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "Питання про вибори: «так» і дві речі, які треба взяти.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "Поліція просить документ: показати його й запитати, що сталося.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "Питання, чи вдається увійти: ця відповідь каже «ні» і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.a.why': "Питання про посилання: чесне «так» і дзвінок в IT-відділ.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.a.why': "Питання про сильні сторони: ця відповідь називає одну, з прикладом.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.a.why': "Питання про план: ця відповідь називає bbl і що це означає.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "Питання, чи лист надіслано: ще ні, його спершу перевіряють.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.a.why': "Пропонують «купи зараз, заплати потім»: ввічливе «ні», з причиною.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a.why': "Пропонують пігулку: ввічливе «ні», з причиною.", // nieuw, nalezen // nagelezen AI 22 nov
    // Vertaalronde 5 november 2026.
    'd.newcolleague.a.why': "«Здається» — це ще не впевненість: попросити показати — значить перевірити, що все виходить.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "Питають, чому чистять лінію: наступний продукт без горіхів.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "Питають, чи посилка для них: так, а потім підпис.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "Просять ще один рейс: ні, бо спершу перерва.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "Питають, якої ширини: число з одиницею, і його записано.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "Питають, куди покласти дерево: місце і де воно.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "Питають, що сталося: так, що саме і як довго.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "Питають, як він: що ти бачиш і що це нове.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "Просять підняти людину: не самотужки, спершу підйомник.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "Питають про чисті склянки: так, і коли вони будуть.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "Доручення від шефа: відповідь, щоб він знав, що його почули.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "Питають, чи офіс прибрано: ні, і причина.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "Питають про серветку: ні, бо червона — для туалету.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "Питають про молоко: не «ні», а подивитися на складі.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "Сердитий покупець: спокійні слова, і приходить колега.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "Питають, які збирати: колір показує, що стигле.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "Насувається гроза: зупинитися й піти всередину — безпечний вибір.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "Питають, чи підходить: ні, і ще раз поміряти, перш ніж застосовувати силу.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "Питають, чи можна брати: ще ні, гарячий метал має охолонути.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "Питають, що ти чуєш: яка частина і що вона робить.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "Питають, чи можна починати: ще ні, бо це електромобіль.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "Питають, як ти: коротке «так» і що ти не поспішаєш.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "Питають, як ти: чесне «не дуже» — це нормально.", // nieuw, nalezen // nagelezen AI 22 nov
    // u.communicate en u.feedback (5 november 2026).
    'd.explain.a.why': "Питають, що не так: ця відповідь каже, що сталося і що потрібно.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': "Незрозуміло, чи це жарт: краще запитати, ніж гадати.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "Питають, чи ти сердишся: ні, і що означає серйозне обличчя.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "Питають про жести: зараз найважливіший, решту пізніше.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': "Питають, чому не готово: спокійна причина і що робити спершу.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': "Хтось просить хвилинку: «так» і запитання, щоб людина могла розповісти.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': "Передзвонюєш після пропущеного дзвінка: привітання і чому ти дзвониш.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': "Пропонують зворотний звʼязок: «так» і що ти хочеш робити все добре.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': "Питають про роботу: спершу що добре, потім що може бути краще.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': "Питають, чи є запитання: ця відповідь ставить одне, про графік.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "Питають, яка локація: ряд і комірка.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "Питають, чи піддон готовий: ні, і що ще треба зробити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "Питають, чи з фургоном усе гаразд: ні, і що зламано.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "Питають, де ти: місце і на скільки запізнишся.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "Питають, чи ти знаєш, як: ні, ще ні, сказано чесно.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mayask.a.why': "Питають, чи є питання: так, а спершу — чи є час.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.whereis.a.why': "Питають, чи можеш ти це знайти: ні, і прохання показати, де це.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "Просять потримати: «так» і питання, куди це поставити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "Питають, чи двері зачинені: «ні», і їх зачиняють зараз.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "Питають, чи він уже повний: «так», і його спорожняють.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "Просять зробити це зараз: «так» і питання, що потім.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "Питають, де міксер: місце і що поруч із ним.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "Питають, звідки починати: посередині, на осьовій лінії.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "Питають, чи стіна суха: «ні», і скільки чекати.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "Питають, чи це квадрат: «ні», прямокутник, і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "Питають, скільки градусів: число і половина чого це.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "Питають, яка велика підлога: розрахунок і відповідь.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "Питають, яку кисть: широку для стіни, маленьку для кутів.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "Питають, чи можна фарбувати: «ні», і що спочатку.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "Питають, скільки цеглин залишилося: один піддон, і що цього досить.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "Питають, якої висоти має бути ряд: де це можна побачити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "Питають, яку пилку: пилку з обушком, і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "Питають, чи кут прямий: «так», і звідки це відомо.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "Питають, де дриль: місце, і що він майже заряджений.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "Питають, як закріпити полицю: чим і скільки.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "Питають, чому машина зупиняється: датчик, і що він не бачить.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "Питають, як часто: раз на годину, і де це записати.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "Питають, скільки в коробку: число, і де це написано.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "Питають, коли: день тижня і момент того дня.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "Питають, який провід куди: однаковий колір до однакового кольору.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "Питають, чи можна відкрити: «ні», і хто це робить.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "Питають, чи ще протікає: трохи, і що з цим зробити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "Питають, чому гострий: на ньому ще є задирка.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "Питають, який крок: номер, і куди дивитися.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "Питають, як туго: поки ключ не клацне.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "Питають, чи можна там стояти: ні, ніколи, і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "Питають, чи він хороший: ні, і що з ним не так.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "Питають, як глибоко: глибина, і не глибше.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "Питають, чи він стиглий: ні, ще зелений, і що робити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "Питають, чому тепло: екран і кватирки закриті.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "Питають, чи можна її вбити: ні, і чому вона допомагає.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "Питають, чи треба їх знімати: так, і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "Питають, скільки: літри, і як перевірити.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "Питають, чи треба новий: так, і чому.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "Питають, що треба зробити: подивитися в наряд.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "Питають, чи можна взяти: так, і що зробити спершу.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "Питають, які гілки: лише сухі.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "Питають, якої висоти: до мотузки, не нижче.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "Питають, чи можна: ще ні, і що спершу.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "Питають, чи це бур’ян: ні, і що з ним робити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "Питають, куди: місце на клумбі.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "Питають, чи можна перейти: ні, зачекати, і чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "Мешканець питає, коли: ти не знаєш, і хто знає.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a.why': "У відвідувача зустріч: хвилинку, ти дзвониш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a.why': "Питають, куди пальто: місце, і де воно.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "Питають, для кого: відділ і поверх.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "Питають, о котрій: година, і що треба зробити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "Питають, чому холодно: що зламалося, і коли прийде допомога.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "Питають, чи пищить: так, і чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "Питають, куди: кімната, і куди дивитися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "Питають, чи хтось усередині: ні, і що ти робиш зараз.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a.why': "Питають, чи щось було видно: так, що і де.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a.why': "Просять зайти без картки: вибачте, без картки не можна.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "Питають, що видно: хто, де, і що ти робиш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a.why': "Питають, що писати у звіті: що, де і коли.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "Питають, чи всі вийшли: ні, скількох бракує.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "Питають, де дефібрилятор: місце, і що поруч.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "Питають, чи можна обшукати сумку: ні, і хто це робить.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "Питають, чому не можна: причина, сказана спокійно.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "Питають про годинник: ні, і правило за цим.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "Питають, чи можна разом: ні, і чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "Питають, чому пищить: причина, і що робити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "Питають, що робити: кому це показати.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "Питають, скільки: вага, і куди дивитися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "Питають, яку дату: коли, і куди дивитися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "Питають, чи чисто: ще ні, і що залишилося.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "Питають, навіщо: щоб знати, що їжа безпечна.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "Питають, чи можна їхати ззаду: ні, і де їхати.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "Просять допомогти: так, де ти стоїш, і що робити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a.why': "Питають, куди: бак, і чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "Питають, що робити після порізу: промити й сказати.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "Питають, куди: контейнер, і де він.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "Питають, що всередині: ти не знаєш, тож відстав окремо.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a.why': "Питають, чи можна подивитися: ні, і що спершу.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "Питають, чи можна пройти: лише коли водій тебе бачить.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a.why': "Питають, коли: час, і де це записано.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "Питають, чи йому можна: ні, чому, і куди дивитися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "Питають, чи вона спить: так, з якого часу, і що ти перевіряєш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a.why': "Питають, чи дитині можна гратися: так, де, і що потім.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "Питають, хто забирає: людина, і що вона є в списку.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "Питають, чи вона впала: так, що в неї, і кому ти дзвониш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a.why': "Питають, як він: що ти бачиш, і що ти робиш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a.why': "Питають, чи можна без колег: так, але спершу сказати колезі.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "Питають, чи все готово: ще ні, і чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "Питають, скільки лишилося: число, і коли кінець.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a.why': "Кажуть налити більше: ні, більше не означає краще, і чим ти міряєш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.officenight.a.why': "Питають, чи ти працюєш наодинці: так, і ти напишеш повідомлення.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knives.a.why': "Просять нарізати: так, шефе, і запитання, як саме.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a.why': "Питають, чи без глютену: точно невідомо, тому ти перевіряєш список.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pass.a.why': "Питають, де їжа: на роздачі, і ти її вже несеш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.bill.a.why': "Просять заплатити окремо: так, і ти несеш термінал.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.washing.a.why': "Клієнт каже ні: це нормально, і пропозиція чогось іншого.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a.why': "Питають, чи є щось особливе: так, і що саме.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "Питають, хто там: привітання, хто прийшов, і чи можна зайти.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a.why': "Питають, чи можна без допомоги: так, з ковзним простирадлом, і ти його принесеш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.returns.a.why': "Хочуть повернути товар: можна, і запитання про чек.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "Питають, чи все готово: майже, і що ще лишилося.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a.why': "Просять заглянути в сумку: так, і ти показуєш чек.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.shopclose.a.why': "Просять зайти: вибачте, зачинено, і коли магазин знову відчиниться.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hirer.a.why': "Пропонують почати на новому місці: так, і запитання про час.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a.why': "Кажуть, що робота закінчується: гаразд, і прохання про іншу роботу.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a.why': "Кажуть про утримання: запитання, чи це дозволено, і перевірка.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaking.a.why': "Питають, що сталося: чесна відповідь, що впало і що воно зламане.", // nieuw, nalezen
    'c.agencyhome.a.why': "Кажуть скоро виїхати: це мало часу, і спершу порада.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "Графік змінився: добре, і питання, який день.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "Питають про обідню перерву: час і скільки вона триває.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "Колега ось-ось знепритомніє: хай полежить, і поклич допомогу.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.callhelp.a.why': "Питають, чи він реагує: ні, не реагує.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "Питають, чи піднімати разом: так, і ти рахуєш, щоб піднімати одночасно.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "Питають, чи хтось поранений: ні, але ледь не сталася біда.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "Питають, чому ти дзвониш: вакансія і чи вона ще відкрита.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a.why': "Відмова: спокійна відповідь і питання чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.a.why': "Дозвіл майже закінчився: ти одразу подаєш заяву на новий.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a.why': "Питають, де ти живеш: нове житло і нова адреса.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a.why': "Питають табельний номер: де він у розрахунковому листі.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "Гроші прийдуть пізніше: ти хочеш це письмово.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a.why': "Пропонують відпустку в травні: ти хочеш у липні й кажеш чому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a.why': "Питають про відпустку у зв’язку з народженням дитини: так, і коли.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "Питають, чи все гаразд: ні, і чи можна піти додому.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a.why': "Просять написати пояснення: так, і копію для тебе.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a.why': "Кажуть залишатися, поки борг не сплачено: так не можна, шукай допомоги.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a.why': "Пропонують поговорити: так, але там, де начальник не чує.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a.why': "Питають, хто за кермом: ти, і коли ти їх забираєш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a.why': "Питають, чому ти пізно: потяг, і повідомлення вже надіслане.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a.why': "Питають, чи нічого не забуто: ще один погляд у список.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a.why': "Питають, чи ти йдеш після всіх: так, усе вимкнено й двері замкнені.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a.why': "Питають, чому тебе не було: хвороба, і дзвінок і школі, і фірмі.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a.why': "Питають про плани: спершу диплом, потім робота.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a.why': "Нова сусідка вітається: приємно познайомитися, і твоє ім’я.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a.why': "Запрошують прийти: так, і ти хочеш поговорити з учителем.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a.why': "Просять фото для інтернету: ввічливе «ні».", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "Питають про новий застосунок: спершу запитай IT-відділ.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "Питають, що означає знак: обережно, яка небезпека і чого не робити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "Питають, чи це отруйне: ти не вгадуєш, а перевіряєш.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a.why': "Кажуть про пожежу: вона невелика, тож ти береш вогнегасник.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a.why': "Питають, хто залишається зовні: ти, і твоє завдання.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "Просять потримати драбину: так, і до якого часу.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "Питають про твій VOG: ще ні, і на що ти чекаєш.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "Питають про тривогу: що занадто високе і де.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "Питають, чи можна запускати: ні, ще висить замок.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "Питають, що сталося: несправність, і де це записано.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "Питають про телефон: ні, через небезпеку тут.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "Кажуть, що рахунок не сплачено: так, і прохання про розстрочку.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a.why': "Кажуть про синій конверт: подяка, і ти одразу його відкриваєш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.discrimination.a.why': "Питають, чи все гаразд: ні, і ти про це повідомиш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.union.a.why': "Питають, чому ти в профспілці: там заступаються за тебе.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a.why': "Питають, чи можна збирати уламки рукою: ні, щіткою й совком.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "Питають, чи схвалили партію: ще ні, лабораторія її перевіряє.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "Питають про екскурсію: майже все, і одне питання.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "Просять сісти за кермо річтрака: ні, мене цього не навчали.", // nieuw, nalezen // nagelezen AI 15 dec
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "Питають про мету: одна чітка річ, якої хочеш навчитися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a.why': "Питають про форму: майже, і де підписатися.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a.why': "Просять імʼя й номер: імʼя і прохання передзвонити.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a.why': "Питають про останній візит: коли, і прохання про огляд.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': { m: "Я прибрав своє місце.", f: "Я прибрала своє місце.", x: "Моє місце прибране." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': { m: "Я доповів начальнику, що закінчив роботу.", f: "Я доповіла начальнику, що закінчила роботу.", x: "Начальник знає від мене, що роботу закінчено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': { m: "Я відмітив усе в чек-листі.", f: "Я відмітила все в чек-листі.", x: "У чек-листі все відмічено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': { m: "Я підготував матеріали.", f: "Я підготувала матеріали.", x: "Матеріали підготовлено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': { m: "Я відсканував кожну посилку.", f: "Я відсканувала кожну посилку.", x: "Кожну посилку відскановано." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': { m: "Я повідомив про несправність.", f: "Я повідомила про несправність.", x: "Про несправність повідомлено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': { m: "Я написав звіт про інцидент.", f: "Я написала звіт про інцидент.", x: "Звіт про інцидент написано." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.observing.3.past': { m: "Я записав це в карту догляду.", f: "Я записала це в карту догляду.", x: "Це записано в карту догляду." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.privacy.2.past': { m: "Я передав це медсестрі.", f: "Я передала це медсестрі.", x: "Це передано медсестрі." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': { m: "Я подзвонив лікарю.", f: "Я подзвонила лікарю.", x: "Дзвінок лікарю зроблено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': { m: "Я повідомив, що хворий.", f: "Я повідомила, що хвора.", x: "Про хворобу повідомлено." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': { m: "Я прибрав зі столу.", f: "Я прибрала зі столу.", x: "Стіл прибрано." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': { m: "Я долив мило.", f: "Я долила мило.", x: "Мило долито." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': { m: "Я записав значення.", f: "Я записала значення.", x: "Значення записано." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': { m: "Сьогодні я працював вісім годин.", f: "Сьогодні я працювала вісім годин.", x: "Сьогодні в мене було вісім годин роботи." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': { m: "Я приїхав на роботу велосипедом.", f: "Я приїхала на роботу велосипедом.", x: "Дорога на роботу була на велосипеді." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.carpool.3.past': { m: "Я вийшов біля вокзалу.", f: "Я вийшла біля вокзалу.", x: "Моя зупинка була біля вокзалу." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': { m: "Я почав о пів на восьму (7:30).", f: "Я почала о пів на восьму (7:30).", x: "Початок роботи був о пів на восьму (7:30)." }, // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "Питають, чи підлога готова: так, і що ще зроблено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "Питають, хто це бачив: ти, і про це вже повідомлено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "Питають, чому тебе не було: хвороба, і дзвінок о сьомій.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "Питають, як усе пройшло: добре, і що ви робили.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "Питають, чому ти дзвониш: ти будеш пізніше, і причина.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "Питають, чому двері зачинені: мокра підлога.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "Питають, чому коридор загороджено: вода, тож треба обійти.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "Питають, навіщо жилет: щоб водій тебе бачив.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "Тепле прощання в останній день.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "Що не так: сказано й показано на фото.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "Питають дорогу: поверх і куди повернути.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "Не знаєш напевно: без обіцянки, але з питанням до керівника.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "Сердитий клієнт: добре слово і керівник.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a.why': "Питають, скільки ще: приблизно година, і наприкінці все прибрано.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "Питають, чи телят нагодовано: так, і напувалки перевірено.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "Питають, чому двері відчинені: від перемішування йде газ, тож залишайся надворі.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "Питають, яка корова: номер, і її молоко не йде в танк.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "Питають, чи можна другові подивитися: ні, і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a.why': "Питають, який собака: імʼя і який повідець узяти.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "Питають, чи можна її погладити: краще ні, і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "Питають, що не так: що помічено, і все записано.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "Питають, як усе пройшло: вона їла й гралася.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "Питають про каву: так, і одразу новий кавник.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "Питають чому: пляма, а це не для гостя.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "Просять прийти пізніше: звісно, і о котрій.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "Питають про зарядку: який номер, і ти її здаєш.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.campsite.a.why': "Питають про сміття: де, і ти проводиш туди.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a.why': "Просять порушити правило: ввічливе «ні», і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a.why': "Просять пустити все одно: не тобі вирішувати, і куди йти.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "Батьки хвилюються: спокій, запитання й повідомлення.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "Питають, чи вони нові: так, і ми їм допомагаємо.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "Просять хвилинку: не зараз, сказано ввічливо.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "Питають, чи вас троє: ні, і правильне число.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "Просять допомогти: так, і що треба робити.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a.why': "Питають, скільки: число, і хто це.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "Питають, чи ти починаєш о десятій: ні, і правильний час.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "Питають про вік: ця відповідь називає число.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "Питають, чи це багато роботи: так, але не важко.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "Питання, що ти робитимеш: перший крок і те, що ти поясниш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "Прохання відкрити котел: ні, це робить майстер.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "Питання про червоний вогник: несправність і кому ти дзвониш.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "Хтось хоче лізти наодинці: ні, ніколи, і спершу обв’язка.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "Прохання від’єднати помаранчевий кабель: ні, у тебе немає допуску.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "Питання, чи пройшло: ні, і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a.why': "Питання, чи авто готове: майже, і що ще лишилося.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "Прохання заклеїти колесо: так, і перші кроки.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "Питання про теплу поставку: ні, вона їде назад.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "Питання, чи можна взяти деко: ні, воно гаряче, і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "Повідомлення, що м’ясорубка застрягла: спершу вимкнути, ніколи рукою туди.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a.why': "Питання, яку коробку першою: найстарішу, і де вона.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "Питання про ношені черевики: не назад на склад, і хто вирішує.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "Питання, скільки: число і різниця зі списком.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "Питання, чому замовлення відкрите: що пропущено і чому.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "Повідомлення про витік: не чіпати й зараз же повідомити.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "Питають, чи все гаразд: паморочиться голова, тому треба охолонути в тіні.", // nieuw, nalezen
    'c.coldwork.a.why': "Питають, чому так повільно: слизько, і чому це важливо.", // nieuw, nalezen
    'c.windrain.a.why': "Питають, чи працюють далі: ні, треба сховатися, поки все не мине.", // nieuw, nalezen
    'c.weatheralert.a.why': "Питають, чи буде робота: ні, скасовано, і чому.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "Питання, що ти зараз робиш: спершу перерва, потім наступне завдання.", // nieuw, nalezen
    'c.nextweek.a.why': "Питання, чи працюєш наступного тижня: так, і в які дні.", // nieuw, nalezen
    'c.compare.a.why': "Питання, яку драбину: велику, і чому.", // nieuw, nalezen
    'c.prefer.a.why': "Питання, яку зміну: що тобі більше підходить, і чому.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "Питання, як збирати: обережно, прокрутити, не тягнути.", // nieuw, nalezen
    'c.vegetables.a.why': "Питання, скільки: число і чому йде повільно.", // nieuw, nalezen
    'c.fieldbody.a.why': "Питання, чи мінятися: так, і чому це допомагає.", // nieuw, nalezen
    'c.season.a.why': "Питання, як туди доїхати: мікроавтобус, час і місце.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "Питають, чи можна їхати: ще ні, спершу ремені.", // nieuw, nalezen
    'c.drivetimes.a.why': "Просять ще один рейс: ні, час керування закінчується.", // nieuw, nalezen
    'c.timeslot.a.why': "Кажуть про запізнення: вибачення, причина і питання.", // nieuw, nalezen
    'c.breakdown.a.why': "Питають, де ти: точне місце й аварійка.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "Питають, що з ним: температура, і ти подзвониш, коли йому стане краще.", // nieuw, nalezen
    'c.schoolapp.a.why': "Питають, чому ти дивишся в телефон: повідомлення зі школи і що в ньому.", // nieuw, nalezen
    'c.teachertalk.a.why': "Питають, чи є питання: так, як допомогти вдома.", // nieuw, nalezen
    'c.schooltimes.a.why': "Просять почати рано: ще не знаєш, спершу догляд за дитиною.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "Питають, чи ти працюєш у свято: так, але наступного дня вихідний.", // nieuw, nalezen
    'c.ownfeast.a.why': "Питають, чому ти не їси: ти постиш і їси після заходу сонця.", // nieuw, nalezen
    'c.faithwork.a.why': "Просять почати о першій: краще о пів на другу, після мечеті.", // nieuw, nalezen
    'c.colleagueparty.a.why': "Запрошують на посиденьки: так, ненадовго, і без алкоголю.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': "Питають, чому тебе не було: хвороба, і зустріч скасовано.", // nieuw, nalezen
    'c.langroute.a.why': "Питають, як справи в школі: що йде добре, а що важко.", // nieuw, nalezen
    'c.towork.a.why': "Питають, у якій галузі: у технічній, і яка в тебе була професія.", // nieuw, nalezen
    'c.passon.a.why': "Питають, чи щось змінилося: так, тепер ти працюєш, і скільки годин.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "Питають, звідки ти: твоя країна і де ти живеш тепер.", // nieuw, nalezen
    'c.myfamily.a.why': "Питають про братів і сестер: так, і скільки.", // nieuw, nalezen
    'c.together.a.why': "Питають про твої вихідні: до кого ти йдеш і яка новина.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "Питають, що ти їси: кажеш і питаєш те саме.", // nieuw, nalezen
    'c.supermarket.a.why': "Питають, чи потрібен чек: так, і просиш пакет.", // nieuw, nalezen
    'c.clothes.a.why': "Питають, чи потрібна допомога: так, і що ти шукаєш.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "Питають, о котрій ти починаєш: година і як ти приїдеш.", // nieuw, nalezen
    'c.months1.a.why': "Питають про твій день народження: місяць, і питаєш те саме.", // nieuw, nalezen
    'c.months2.a.why': "Питають, коли твоя відпустка: місяць і як довго.", // nieuw, nalezen
    'c.bignumbers.a.why': "Питають, скільки їх: число, і що ти його перевіряєш.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': "Питають, хто вона: ким вона є для тебе і як її звати.", // nieuw, nalezen
    'c.feelings.a.why': "Питають, чому ви смієтеся: ти називаєш причину.", // nieuw, nalezen
    'c.headtotoe.a.why': "Питають, чи зламана: ні, але ти кажеш, що болить.", // nieuw, nalezen
    'c.howitlooks.a.why': "Питають, чи достатньо товстий: ні, і чому.", // nieuw, nalezen
    'c.whatcolour.a.why': "Питають про колір: ти називаєш колір.", // nieuw, nalezen
    'c.daynight.a.why': "Питають про ніч: ні, і коли ти працюєш.", // nieuw, nalezen
    'c.seasons.a.why': "Питають про зиму: так, і ще трохи.", // nieuw, nalezen
    'c.intown.a.why': "Питають де: ти називаєш місце.", // nieuw, nalezen
    'c.lunchtime.a.why': "Питають, чи хочеш цукор: ні, сказано ввічливо.", // nieuw, nalezen
    'c.freetime.a.why': "Питають про твій спорт: ти називаєш його і додаєш ще щось.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "Питають, відколи: скільки днів, і що стає гірше.", // nieuw, nalezen
    'c.gpvisit.a.why': "Питають, чи приймаєш ти ліки: так, скільки й коли.", // nieuw, nalezen
    'c.pregnancy.a.why': "Питають, коли народиться дитина: місяць, і що вона перша.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "Питають, чи ти в списку: так, і відколи.", // nieuw, nalezen
    'c.rentproblem.a.why': "Питають, яка проблема: що ти бачиш і де, з фото.", // nieuw, nalezen
    'c.energybill.a.why': "Питають, чому рахунок високий: ти називаєш причину.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "Просять твій DigiD: ні, бо він лише твій.", // nieuw, nalezen
    'c.childmoney.a.why': "Питають про твій дохід: точно не знаєш, тож кажеш приблизно.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "Питають, як удома: не добре, і ти хочеш поговорити.", // nieuw, nalezen
    'c.safehelp.a.why': "Питають, чи хтось має піти з тобою: так, краще піти з кимось.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "Питають, що це за шум: попередження, і що робити зараз.", // nieuw, nalezen
    'c.emergencykit.a.why': "Питають про аварійний набір: так, і що в ньому є.", // nieuw, nalezen
  },
};

export default t;
