import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Dari (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "حالا چه کار کرده می‌توانید؟", // nieuw, nalezen // nagelezen AI 31 okt
    kunNote: "سطح کنار هر جمله فقط رهنما است، نه یک سطح رسمی.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "تعداد جمله‌های «می‌توانم …» از موضوع‌هایی که تمام کرده‌اید", // nieuw, nalezen // nagelezen AI 31 okt
    kunLuisteren: "شنیدن", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "گپ زدن", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "خواندن", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "نوشتن", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "گفتگو", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "می‌توانم خود را به یک همکار معرفی کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "می‌توانم بپرسم که نزد چه کسی خود را معرفی کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "می‌توانم بگویم که نمی‌فهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "می‌توانم از کسی بخواهم که آهسته‌تر گپ بزند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "می‌توانم عددها را تا بیست بفهمم و بگویم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "می‌توانم بگویم کی هستم و چه دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "می‌توانم بگویم چه باید بکنم، چه اجازه دارم و چه می‌خواهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "می‌توانم یک هدایت کوتاه مانند «Zet het neer» را بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "می‌توانم بگویم که کارم خلاص شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "می‌توانم از کسی بخواهم که آن را بنویسد یا نشانم بدهد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "می‌توانم یک هدایت را دوباره بگویم تا مطمئن شوم که درست فهمیده‌ام.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "می‌توانم بگویم که می‌خواهم هالندی تمرین کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "می‌توانم نام خود را حرف به حرف بگویم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "می‌توانم بگویم که در کدام روزها کار کرده می‌توانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "می‌توانم یک تاریخ را وقتی می‌شنوم، بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "می‌توانم کلمه‌هایی مانند man و maan را از هم فرق کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "می‌توانم جمله‌های کوتاه با صداهای مشکل را تکرار کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "می‌توانم هشداری مانند «Pas op!» را بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "می‌توانم بگویم که چیزی را هنوز یاد نگرفته‌ام.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "می‌توانم وقتی چیزی خیلی سنگین است کمک بخواهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "می‌توانم بپرسم که کپسول آتش‌خاموش‌کن کجاست.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.2': "می‌توانم یک حادثه را گزارش بدهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "می‌توانم بگویم که چه تجربه دارم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "می‌توانم در مصاحبهٔ کاری دربارهٔ خود گپ بزنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "می‌توانم بپرسم که در هفته چند ساعت کار می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "می‌توانم بپرسم که قراردادم موقت است یا دایمی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "می‌توانم بگویم که چه وقت کار کرده می‌توانم و چه وقت نه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "می‌توانم بگویم که چه دیپلوم‌ها و تصدیق‌نامه‌ها دارم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "می‌توانم بگویم که در چه کاری خوب هستم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "می‌توانم بگویم که قراردادم ختم می‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "می‌توانم بپرسم که پول رخصتی‌ام پرداخت می‌شود یا نه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "می‌توانم بپرسم که مربی کارآموزی‌ام در کمپنی کیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.2': "می‌توانم نظر و یک مثال بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "می‌توانم بگویم که نوبت کاری‌ام ساعت چند شروع می‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "می‌توانم بگویم که مریض هستم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "می‌توانم بگویم که ورق معاشم درست نیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "می‌توانم کلمه‌هایی مانند bruto و netto را بخوانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "می‌توانم رخصتی درخواست کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "می‌توانم بگویم که طفلم مریض است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "می‌توانم تیلفون کنم و بگویم که کی هستم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "می‌توانم از کسی بخواهم که دوباره به من تیلفون کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "می‌توانم یک پیام کوتاه به کارم بنویسم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "می‌توانم قاعده‌هایی مانند «Roken verboden» را بخوانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "می‌توانم بپرسم که سگرت را کجا کشیده می‌توانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "می‌توانم بگویم که کاری اجازه نیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "می‌توانم وقت‌هایی مانند «kwart over vier» را بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "می‌توانم بگویم که قیمت یا وزن چیزی چقدر است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "می‌توانم عددهایی مثل ۱۳ و ۳۰ را از هم فرق کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "می‌توانم از مشتری بپرسم که با کارت پول می‌دهد یا نه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "می‌توانم راه را در دکان به مشتری نشان بدهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.ai.1': "می‌توانم بپرسم که یک جواب درست است یا نه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "می‌توانم بگویم که می‌خواهم با یک انسان گپ بزنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "می‌توانم بپرسم که یک کلمه در ورق کار چه معنی دارد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "می‌توانم بگویم که چه چیز تمام شده و چه چیز نه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "می‌توانم بگویم که رمزم کار نمی‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "می‌توانم یک ایمیل مشکوک را بشناسم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "می‌توانم بگویم که یک چیز مرا ناراحت می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "می‌توانم به آرامی به کار اضافی نی بگویم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "می‌توانم بپرسم که اول چه کار کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "می‌توانم در وقت تفریح کمی گپ بزنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "می‌توانم بگویم که اشتباه کردم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "می‌توانم بگویم که یک چیز از حد من می‌گذرد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.1': "می‌توانم چند اصطلاح معمول را بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "می‌توانم بگویم که یک چیز خیلی آسان است (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "می‌توانم بگویم که حق تفریح دارم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "می‌توانم بگویم که می‌خواهم شکایت کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "می‌توانم بگویم که پاسپورتم پیش خودم می‌ماند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "می‌توانم بپرسم که یک چیز را بدون نام خود گزارش داده می‌توانم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "می‌توانم بگویم که آدرس من تغییر کرده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "می‌توانم بپرسم که کرایه چند است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "می‌توانم بگویم که کجایم درد می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "می‌توانم از داکتر خانوادگی وقت ملاقات بگیرم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "می‌توانم بگویم که یک نامه را نمی‌فهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "می‌توانم در تیلفون به یک فریب‌کار نی بگویم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "می‌توانم بگویم که چطور به کار می‌روم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "می‌توانم بپرسم که ایستگاه بس کجاست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "می‌توانم بپرسم که اجازه دارم رأی بدهم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "می‌توانم بگویم که می‌خواهم اعتراض کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "می‌توانم هدایت‌های کوتاه را در گدام بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "می‌توانم بگویم که یک چیز کجاست: طرف چپ یا طرف راست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "می‌توانم یک هشدار را در جای ساختمان‌سازی بفهمم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "می‌توانم ابزار بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "می‌توانم بگویم که یک خرابی پیش آمده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "می‌توانم بگویم که یک محصول چه نقصی دارد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "می‌توانم از یک مراجع بپرسم که کمکش کنم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.2': "می‌توانم یک چیز را به نرس خبر بدهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "می‌توانم از مهمان‌ها بپرسم که چه می‌نوشند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "می‌توانم بگویم که از آشپز پرسان می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "می‌توانم بپرسم که سامان پاک‌کاری کجاست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "می‌توانم به کسی هشدار بدهم که زمین لشم است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "می‌توانم بپرسم که از کدام قطار شروع کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "می‌توانم بپرسم که یک گلخانه دواپاشی شده یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "می‌توانم بپرسم که هنوز برق است یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "می‌توانم بگویم که یک کیبل خراب است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "می‌توانم بگویم که یک تایر پنچر است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "می‌توانم بگویم که مشتری اول باید موافقه کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.1': "می‌توانم مریضی و دوباره آمدنم به کار را اطلاع بدهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "می‌توانم بگویم که چه کاری را هنوز کرده نمی‌توانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "می‌توانم بگویم که اول نیم روز کار می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "می‌توانم بگویم که کار برایم بیش از حد شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "می‌توانم خبر بدهم که یک زخم کوچک دارم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.1': "می‌توانم بگویم که مشتری در خانه نیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "می‌توانم از همسایه‌ها بخواهم که یک بسته را بگیرند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "می‌توانم بپرسم که کی مسیر و وقت‌های کار مرا تعیین می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "می‌توانم کرندی دندانه‌دار یا کرندی را بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "می‌توانم بپرسم که با کاشی‌ها از کجا شروع کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "می‌توانم بگویم که دیوار هنوز خشک نیست.", // nieuw, nalezen // nagelezen AI 28 nov
    // Goed communiceren en Feedback en overleg (5 nov 2026)
    'kjn.u.communicate.1': "می‌توانم توضیح بدهم که چه مشکل است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "می‌توانم بگویم که چه شنیدم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "می‌توانم به وقتش وقت گفتگو بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "می‌توانم وقتی نظر دربارهٔ کار می‌گیرم، یک مثال بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "می‌توانم با مهربانی بگویم که چه چیز می‌تواند بهتر شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "می‌توانم در جلسهٔ تیم یک سوال بپرسم.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "می‌توانم ارهٔ دستی یا برمهٔ باتری‌دار را بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "می‌توانم بپرسم که یک تخته را چطور محکم کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "می‌توانم بگویم که پوش محافظ ماشین خراب است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "می‌توانم بپرسم که چند وقت یک بار نمونه بگیرم.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "می‌توانم بپرسم که اجازه دارم جعبهٔ فیوز را باز کنم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "می‌توانم بگویم که یک اتصال نل چکه می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "می‌توانم بگویم که قطی پرزه‌ها تقریباً خالی است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "می‌توانم بپرسم که یک بولت باید چقدر محکم باشد.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "می‌توانم بگویم که روی یک نبات پوپنک است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "می‌توانم بپرسم که یک بادنجان رومی به اندازهٔ کافی پخته است یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "می‌توانم بگویم که چراغ اخطار روشن است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "می‌توانم بپرسم که چقدر روغن باید انداخته شود.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "می‌توانم بگویم که علف خیلی تر است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "می‌توانم بپرسم که کدام شاخه‌ها باید بریده شوند.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "می‌توانم بگویم که شیشهٔ شکسته افتاده است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "می‌توانم بپرسم که اجازه دارم از سرک تیر شوم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "می‌توانم به یک مراجعه‌کننده سلام بدهم و کمکش کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "می‌توانم بپرسم که یک بسته برای کیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "می‌توانم یک خرابی را گزارش بدهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "می‌توانم بپرسم که یک میز کار باید کجا برود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "می‌توانم بپرسم که کارت هویت کسی را دیده می‌توانم یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "می‌توانم با مخابره بگویم که چه می‌بینم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "می‌توانم به ۱۱۲ زنگ بزنم و بگویم که چه شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "می‌توانم با یک مشتری قهر آرام گپ بزنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "می‌توانم بگویم که سردخانه خیلی گرم است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "می‌توانم بپرسم که در آن مغزیجات است یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "می‌توانم بگویم که لیبل درست نیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "می‌توانم بپرسم که در یک ظرف چقدر باید برود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "می‌توانم به راننده در عقب رفتن کمک کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "می‌توانم بگویم که یک سطل چرخ‌دار خیلی سنگین است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "می‌توانم به یک مراجعه‌کننده بگویم که کثافاتش کجا می‌رود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "می‌توانم بگویم که پرس گیر مانده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "می‌توانم بگویم که پمپرز یک طفل را تبدیل می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "می‌توانم بپرسم که یک طفل خواب رفته یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "می‌توانم به یکی از والدین بگویم که روز چطور گذشت.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "می‌توانم بپرسم که چه کسی برای بردن یک طفل می‌آید.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "می‌توانم بپرسم که در کدام مرحله هستم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "می‌توانم بپرسم که یک کسر از معاشم برای چیست.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "می‌توانم بگویم که یک تشناب بند شده است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "می‌توانم بپرسم که چقدر ماده در بالتی بریزم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "می‌توانم از آشپز بپرسم که یک چیز را چطور ببرم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "می‌توانم از یک مهمان بپرسم که می‌خواهد جدا پول بدهد یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "می‌توانم از یک مراجع بپرسم که چه می‌خواهد بپوشد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "می‌توانم به نرس بگویم که چه دیدم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "می‌توانم رسید را از یک مشتری بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "می‌توانم بگویم که دکان به زودی بسته می‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "می‌توانم چند کلمه را دربارهٔ تابلوهای مصئونیت و آتش بشناسم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "می‌توانم بپرسم که یک ماده زهری است یا نی.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "می‌توانم از یک همکار بخواهم که زینه را بگیرد.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "می‌توانم بگویم که فشار خیلی بلند است.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "می‌توانم در وقت تسلیمی بگویم که چه شده است.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "می‌توانم بگویم که با من رفتار متفاوت می‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "می‌توانم پرداخت قسطی بخواهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "می‌توانم بگویم که بدون آموزش با ریچ‌تراک کار نمی‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "می‌توانم بپرسم که چقدر از یک مادهٔ خام باید در آن برود.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "می‌توانم بگویم که چه کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "می‌توانم بگویم که چه شده است.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "می‌توانم بگویم که چرا ناوقت شده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "می‌توانم بپرسم که چرا یک کار باید انجام شود.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "می‌توانم راه را به یک مراجعه‌کننده نشان بدهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "می‌توانم وقتی یک مشتری شکایت می‌کند، آرام واکنش نشان بدهم.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "می‌توانم بگویم که یک آبخور خراب است.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "می‌توانم بپرسم که کدام گاو دوا می‌گیرد.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "می‌توانم بگویم که در یک حیوان مریض چه می‌بینم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "می‌توانم به صاحب یک حیوان بگویم که چطور گذشت.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "می‌توانم از یک مهمان بپرسم که چه وقت اتاقش را پاک کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "می‌توانم بگویم که چیزی را کجا پیدا کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "می‌توانم با مهربانی به یک بازدیدکننده توضیح بدهم که چیزی اجازه نیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "می‌توانم بگویم که یک طفل چه پوشیده است.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "می‌توانم به مشتری توضیح بدهم که چه کار می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "می‌توانم بگویم که فشار آب بسیار پایین است.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': "می‌توانم بگویم که صلاحیت ندارم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "می‌توانم بپرسم که یک موتر از معاینهٔ تخنیکی قبول شده یا نه.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "می‌توانم بپرسم که یک محموله با بارنامه برابر است یا نه.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "می‌توانم بگویم که اول باید ماشین خاموش شود.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "می‌توانم بگویم که ذخیره درست نیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "می‌توانم بپرسم که یک پیام خطا چه معنی دارد.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "می‌توانم بگویم که گرمی مرا اذیت می‌کند.", // nieuw, nalezen
    'kjn.u.weather.2': "می‌توانم بپرسم که آیا کار در هوای بد انجام می‌شود.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "می‌توانم بگویم که بعداً چه کار می‌کنم.", // nieuw, nalezen
    'kjn.u.future.2': "می‌توانم بگویم که چه کاری را ترجیح می‌دهم.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "می‌توانم بپرسم که میوه را چطور باید بچینم.", // nieuw, nalezen
    'kjn.u.field.2': "می‌توانم بپرسم که مزد فی دانه می‌گیرم یا مزد فی ساعت.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "می‌توانم بگویم که وقت دریوری من تمام است.", // nieuw, nalezen
    'kjn.u.truck.2': "می‌توانم بگویم که موترم کجا خراب شده است.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "می‌توانم به مکتب خبر بدهم که طفلم مریض است.", // nieuw, nalezen
    'kjn.u.parent.2': "می‌توانم از معلم بپرسم که طفلم چطور است.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "می‌توانم برای عید خود یک روز رخصتی بخواهم.", // nieuw, nalezen
    'kjn.u.feast.2': "می‌توانم با مهربانی به الکول نه بگویم.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "می‌توانم وقت ملاقات خود در شاروالی را تغییر بدهم.", // nieuw, nalezen
    'kjn.u.caseworker.2': "می‌توانم بگویم که در کدام رشتهٔ کاری دنبال کار هستم.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "گفته می‌توانم که از کجا هستم و کجا زندگی می‌کنم.", // nieuw, nalezen
    'kjn.u.family.2': "دربارهٔ فامیلم چیزی گفته می‌توانم.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "در دکان پرسیده می‌توانم که یک چیز کجاست.", // nieuw, nalezen
    'kjn.u.groceries.2': "یک سایز دیگر خواسته می‌توانم.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "گفته می‌توانم که ساعت چند است.", // nieuw, nalezen
    'kjn.u.clock.2': "تاریخ با روز و ماه را فهمیده می‌توانم.", // nieuw, nalezen
    'kjn.u.clock.3': "عددها را تا هزار فهمیده می‌توانم.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "می‌توانم بگویم کسی کی است.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "می‌توانم بگویم کجا درد می‌کند.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "می‌توانم بگویم چه وقت کار می‌کنم: روز، بعد از چاشت یا شب.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "می‌توانم قصه کنم در وقت آزادم چه کار را خوش دارم.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "به داکتر گفته می‌توانم که چه تکلیف دارم.", // nieuw, nalezen
    'kjn.u.doctor.2': "از داکتر خانوادگی وقت گرفته می‌توانم.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "گفته می‌توانم که چه چیز در خانه‌ام خراب است.", // nieuw, nalezen
    'kjn.u.findhome.2': "پرسیده می‌توانم که به قسط پرداخته می‌توانم یا نه.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "گفته می‌توانم که عایدم تغییر کرده است.", // nieuw, nalezen
    'kjn.u.digid.2': "گفته می‌توانم که کد خود را به کسی نمی‌دهم.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "گفته می‌توانم که کمک ضرورت دارم.", // nieuw, nalezen
    'kjn.u.safehome.2': "پرسیده می‌توانم که یک گپ محرم است یا نه.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "پرسیده می‌توانم که در هشدار چه نوشته است.", // nieuw, nalezen
    'kjn.u.alert.2': "گفته می‌توانم که در بستهٔ عاجل چه است.", // nieuw, nalezen
  },
};

export default t;
