import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: "مایکروفون لازم نیست. آن را بلند بگویید، بعد ادامه بدهید.",
    micRetry: "مایکروفون را دوباره امتحان کنید",
    micFailed: "مایکروفون کار نکرد. آن را بلند بگویید، بعد ادامه بدهید.",
    micRefused: "اپ اجازه ندارد از مایکروفون شما استفاده کند. می‌توانید آن را روشن کنید.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    micTurnOn: "مایکروفون را روشن کنید", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    micStepsIos: "در نوار آدرس روی «•••» یا «aA» بزنید › تنظیمات وب‌سایت › میکروفون › اجازه. یا: تنظیمات › برنامه‌ها › Safari › میکروفون. بعد دکمهٔ پایین را بزنید.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: "روی نشانهٔ سمت چپ آدرس ویب بزنید › مجوزها › میکروفون › اجازه دادن. یا: تنظیمات › برنامه‌ها › {app} › میکروفون. بعد دکمهٔ پایین را بزنید.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: "روی نشانهٔ سمت چپ آدرس ویب بزنید › مجوزها › میکروفون › اجازه دادن. بعد دکمهٔ پایین را بزنید.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: "نشانهٔ Vloertaal را در صفحهٔ اصلی نگه دارید › معلومات برنامه › مجوزها › میکروفون › اجازه دادن. بعد دکمهٔ پایین را بزنید.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: "روی نشانهٔ سمت چپ آدرس ویب کلیک کنید › میکروفون › اجازه دادن. بعد روی دکمهٔ پایین کلیک کنید.", // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "کدام عکس است؟",
    sayAloudInstead: "به عوضش بلند بگویید",
    wordsPractised: "کلمه‌های تمرین‌شده",
    reviewComplete: "مرور خلاص شد!",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "هالندی بیشتر، بیرون از اپ", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: "هر روز کمی تمرین کنید، بیرون از اپ هم.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: "کتابخانه: در مورد کافهٔ زبان بپرسید. در آنجا با مردم دیگر هالندی گپ می‌زنید. یا یک همراه زبان بخواهید: کسی که با شما تمرین می‌کند.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: "در این ویب‌سایت فعالیت‌هایی در فلاندر پیدا می‌کنید. با هم قدم می‌زنید، آشپزی می‌کنید یا گپ می‌زنید. این‌طور هالندی تمرین می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: "موسیقی: به آهنگ‌های هالندی گوش بدهید. با آن‌ها بخوانید، حتی اگر همه‌چیز را نمی‌فهمید.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: "فلم و سریال: زیرنویس هالندی را روشن کنید. این‌طور کلمه‌ها را هم‌زمان می‌شنوید و می‌خوانید.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: "کتاب اطفال: یک کتاب برای اطفال بخوانید. جمله‌ها کوتاه و کلمه‌ها آسان هستند.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: "یک اپ رایگان برای نامه‌های مشکل. از نامه عکس می‌گیرید. اپ با کلمه‌های ساده می‌گوید که در نامه چه نوشته است. اول نام و آدرس خود را بپوشانید.", // nieuw, nalezen // nagelezen AI 15 dec
  },
  gloss: {
    'c.hello.a.why': "به خداحافظی با خداحافظی جواب می‌دهند.",
    'c.people.a.why': "سوال نام را می‌پرسد. این جواب یک نام را می‌گوید.",
    'c.arrive.a.why': "پرسیده شد که چرا آمده‌اید: این جواب می‌گوید که شما نو هستید و امروز شروع می‌کنید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.understand.a.why': "نفهمیدید؟ عادی است که بخواهید دوباره بگویند.",
    'c.translate.a.why': "یادداشت هنوز روشن نیست، پس اول ترجمه می‌شود.",
    'c.understood.a.why': "با دوباره گفتن کار، کنترول می‌کنید که هدایت را درست فهمیده‌اید.",
    'c.keeplearning.a.why': "هالندی خواستن مشکلی نیست: تمرین کمک می‌کند.",
    'c.gear.a.why': "سوال دربارهٔ کلاه ایمنی است: بلی، کلاه سرش است.",
    'c.danger.a.why': "در وقت حادثه، اول به ۱۱۲ زنگ می‌زنند.",
    'c.alarm.a.why': "پرسیده‌اند که همه بیرون شده‌اند یا نه: این جواب می‌گوید چه کسی هنوز نیامده.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.a.why': "پرسیده شد چه شده: این جواب می‌گوید چه شده و حالش چطور است.",
    'c.notyet.a.why': "وقتی گفته می‌شود «فقط امتحان کنید»، جواب مصئون این است که بخواهید اول برای شما نشان بدهند.",
    'c.things.a.why': "سوال «کجا» است. این جواب یک جا را نام می‌برد.",
    'c.directions.a.why': "چپ یا راست؟ این جواب یکی را انتخاب می‌کند و می‌گوید کجا.",
    'c.shift.a.why': "نوبت کاری چه وقت شروع می‌شود؟ این جواب روز و ساعت را می‌گوید.",
    'c.sick.a.why': "مریض بودن یعنی در خانه ماندن و خبر دادن.",
    'd.speakup.a.why': "وقتی می‌پرسند که مشکلی هست، یک «بلی» صادقانه خوب است.",
    'd.agree.a.why': "«نی» گفتن اجازه است. پیشنهاد یک روز دیگر کمک می‌کند.",
    'd.task.a.why': "پرسیدند که کار خلاص شده یا نی: این جواب می‌گوید «نزدیک است» و چقدر وقت دیگر.",
    'd.clear.a.why': "پرسیدند که واضح است یا نی: اول «بلی»، بعد همان یک سوال.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "معرف، آمر قبلی است که دربارهٔ کار شما گفته می‌تواند.",
    'c.interview.a.why': "در مصاحبهٔ کاری، تجربهٔ کاری مهم است.",
    'c.findwork.a.why': "سوال نوع کار را می‌پرسد. این جواب آن را نام می‌برد.",
    'c.contract.a.why': "یک «بلی» همراه با سوال دربارهٔ ساعت، روشن است و نشان می‌دهد که علاقه دارید.",
    'c.agency.a.why': "سوال دربارهٔ ساعت‌ها است: بلی، و می‌گوید چه وقت و چطور.",
    'c.bsn.a.why': "کارفرما اجازه دارد سند هویت شما، مثلاً پاسپورت، را ببیند.",
    'c.housing.a.why': "پولی که از معاش کم می‌شود، باید بالای کاغذ موافقه شود.",
    'c.payslip.a.why': "اگر در ورق معاش ساعت‌ها کم باشد، باید خبر بدهید.",
    'c.extra.a.why': "اضافه‌کاری یادداشت می‌شود تا بتوان آن را در ورق معاش کنترول کرد.",
    'c.phone.a.why': "نزدیک ماشین تیلفون نی: پیام‌ها تا وقت تفریح صبر می‌کنند.",
    'c.smoking.a.why': "تفریح وقت معین دارد، پیش از آن نی.",
    'c.clock.a.why': "ثبت حاضری به جای کس دیگر اجازه نیست.",
    'c.hygiene.a.why': "جالی موی به سر، زیورات کشیده: این‌ها مقررات حفظ‌الصحهٔ غذا است.",
    'c.smalltalk.a.why': "سوال دربارهٔ آخر هفته است: گفتن یک چیز کافی است.",
    'c.mistakes.a.why': "به تعریف با تشکر جواب می‌دهند.",
    'c.respect.a.why': "آزار و اذیت را باید گفت تا کسی کمک کرده بتواند.",
    'c.gossip.a.why': "سهم نگرفتن در غیبت، اعتماد را در تیم نگه می‌دارد.",
    'c.boundaries.a.why': "شوخی‌ای را که آزار می‌دهد، می‌توانید به روشنی بس کنید.",
    'c.health.a.why': "تفریح از صحت محافظت می‌کند، پس گرفته می‌شود.",
    'c.rights.a.why': "ورق برطرفی را هیچ وقت فوراً امضا نکنید. اول مشوره بگیرید.",
    'c.mustmay.a.why': "داوطلبانه یعنی خود تان انتخاب می‌کنید: کار روز شنبه لازم نیست.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.leave.a.why': "چه وقت؟ این جواب ماه و مدت را می‌گوید.",
    'c.illness.a.why': "جزئیات صحی برای داکتر کمپنی است، برای آمر نی.",
    'c.warning.a.why': "کارفرما می‌تواند از پاسپورت کاپی بگیرد، اما نمی‌تواند آن را نگه دارد.",
    'c.gethelp.a.why': "وقتی مشکل را روشن بگویید، آن‌ها کمک کرده می‌توانند.",
    'c.callin.a.why': "چه وقت برمی‌گردید؟ این جواب یک روز را می‌گوید.",
    'c.texting.a.why': "جواب زود در اپ به پلان کار کمک می‌کند.",
    'c.certs.a.why': "یک «نی» صادقانه همراه با علاقه به یاد گرفتن: این جواب خوب است.",
    'c.diploma.a.why': "«بلی» گفتن به آموزش و پرسیدن این‌که پولش را کی می‌دهد، عادی است.",
    'c.doctor.a.why': "مرکز داکتر خانوادگی باید بداند کی مریض است و چه مشکل دارد.",
    'c.insurance.a.why': "نام کمپنی بیمه بالای کارت بیمهٔ صحی نوشته است.",
    'c.letters.a.why': "اظهارنامهٔ مالیه باید تا اول ماه مِی داده شود.",
    'c.scams.a.why': "بانک هیچ وقت رمز کارت شما را نمی‌پرسد. قطع کردن تیلفون درست است.",
    'c.bike.a.why': "چطور؟ این جواب وسیله و وقت را می‌گوید.",
    'c.transit.a.why': "ریل نی: این جواب می‌گوید که با بس می‌آید.",
    'c.ww.a.why': "برای کمک‌پول بیکاری (WW) باید فوراً درخواست بدهید.",
    'c.newjob.a.why': "با نمبر تیلفون، آن‌ها دوباره زنگ زده می‌توانند.",
    'c.tools.a.why': "کجا؟ این جواب جا را می‌گوید: در موتر.",
    'c.site.a.why': "بالای بام، وسیلهٔ ضد افتادن همیشه اول است.",
    'c.line.a.why': "چطور پیش می‌رود؟ این جواب می‌گوید چطور، و مشکل را نام می‌برد.",
    'c.quality.a.why': "چرا یک طرف گذاشته شده؟ این جواب عیب را می‌گوید.",
    'c.client.a.why': "مراجع کمک می‌خواهد: یک «بلی» با ادب، با «u».",
    'c.privacy.a.why': "دواها کار کارمندان آموزش‌دیده است: نرس آن‌ها را می‌دهد.",
    'c.kitchen.a.why': "حساسیت جدی است: سرآشپز باید بداند.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.service.a.why': "بل را خواستند: یک «البته» کوتاه و «می‌آیم».",
    'c.cleaning.a.why': "خلاص شد؟ این جواب می‌گوید نزدیک است، و چند تا مانده.",
    'c.cleansafe.a.why': "زمین تر لشم است: هوشدار کمک می‌کند.",
    'c.shelves.a.why': "سوال «کجا» است: این جواب راهرو را می‌گوید و کمک می‌کند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkout.a.why': "سوال دربارهٔ پرداخت با کارت است: یک «بلی» کوتاه و مهربان.",
    'c.counting.a.why': "پرسیده‌اند چند تا: این جواب عدد را می‌گوید و آن را رقم به رقم چک می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours.a.why': "سوال دربارهٔ ساعت است: این جواب یک ساعت را می‌گوید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.measures.a.why': "سوال دربارهٔ درازی است: این جواب یک اندازه را می‌گوید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.aihelp.a.why': "سوال این است که کی نوشته: یک «بلی» صادقانه که کمک را هم می‌گوید.",
    'c.aiprivate.a.why': "از شما می‌خواهند نام‌ها را در چت‌بات بگذارید: این جواب «نی» می‌گوید و دلیل آن را.",
    'c.aifake.a.why': "یک نمبر نو پول می‌خواهد: این جواب اول کنترول می‌کند.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.aiplan.a.why': "تقسیم اوقات را اپ ساخته: این جواب یک انسان می‌خواهد.",
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': "می‌پرسند چند قطار: این جواب یک عدد می‌گوید، و اینکه چقدر مانده.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': "تازه دواپاشی شده: این جواب می‌گوید هنوز نی، و چرا.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': "تخلص را می‌پرسند: این جواب آن را می‌گوید و پیشنهاد می‌کند که هجی کند.", // nagelezen AI 22 nov
    'c.dates.a.why': "تاریخ را می‌پرسند: این جواب روز و تاریخ را می‌گوید.", // nagelezen AI 22 nov
    'c.permit.a.why': "«نی» گفتن با یک دلیل مشکلی ندارد. پیشنهاد یک روز دیگر کمک می‌کند.", // nagelezen AI 22 nov
    'c.kids.a.why': "می‌پرسند چرا: این جواب دلیل را می‌گوید، از کودکستان زنگ زدند.", // nagelezen AI 22 nov
    'c.body.a.why': "می‌پرسند کجا درد می‌کند: این جواب جا و علت را می‌گوید.", // nagelezen AI 22 nov
    'c.jobends.a.why': "خانه به کار بسته است: این جواب مهلت خبر دادن را می‌پرسد.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "کلمه‌ای روشن نیست: پرسیدن پیش از شروع جواب درست است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "پرسیده‌اند همه چیز تمام است یا نی: این جواب می‌گوید چه تمام نشده، و چرا.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.workshop.a.why': "پرسیده‌اند چرا: این جواب دلیل را می‌گوید، چشم باید محافظت شود.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "کار روی چراغ: این جواب اول می‌پرسد که برق قطع است یا نی.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.garage.a.why': "خواسته‌اند تایرها عوض شود: یک بلی، و یک سوال که تایرها کجاست.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "کار اضافی: مشتری باید اول موافقه کند، پس این جواب از سرپرست می‌پرسد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "پرسیده‌اند چه وقت: این جواب روز را می‌گوید، و قرارداد اول است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "نظر هنوز روشن نیست: خواستن اینکه نشان بدهند جواب خوب است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "دربارهٔ رأی دادن: یک بلی، و دو چیزی که باید همراه برد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "پولیس سند هویت می‌خواهد: نشانش بدهید و بپرسید چه گپ است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "پرسیده‌اند ورود کار می‌کند یا نی: این جواب نی می‌گوید، و چرا.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.phish.a.why': "دربارهٔ لینک: یک بلی صادقانه، و یک تماس با بخش IT.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.a.why': "پرسیده‌اند نقطهٔ قوت چیست: این جواب یکی را با مثال می‌گوید.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.a.why': "پرسیده‌اند پلان چیست: این جواب bbl را می‌گوید و معنایش را.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "پرسیده‌اند فرستاده شده یا نی: هنوز نی، اول کنترول می‌شود.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.budget.a.why': "پیشنهاد «بعداً بپردازید»: یک «نی» با ادب، با دلیل.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'c.healthy.a.why': "پیشنهاد تابلیت: یک «نی» با ادب، با دلیل.", // nieuw, nalezen // nagelezen AI ronde 3 // nagelezen AI 22 nov
    'd.newcolleague.a.why': "«فکر می‌کنم» یعنی هنوز مطمئن نیست: وقتی بخواهید نشان بدهد، معلوم می‌شود که درست است یا نی.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "پرسیده‌اند چرا خط پاک می‌شود: محصول بعدی مغزیات ندارد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "پرسیده‌اند که بسته از اوست یا نی: بلی، و بعد امضا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "یک دور دیگر خواسته‌اند: نی، چون اول وقت تفریح است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "پرسیده‌اند حال تان چطور است: یک بلی کوتاه، و اینکه آهسته آهسته پیش می‌روید.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "پرسیده‌اند حال تان چطور است: یک «زیاد خوب نی» صادقانه مشکلی ندارد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "پرسیده‌اند بر آن چقدر است: یک عدد با واحدش، و نوشته کردن آن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "پرسیده‌اند چوب کجا برود: یک جای، و اینکه آن کجاست.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "پرسیده‌اند چه شد: بلی، و چه، و چقدر وقت.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "پرسیده‌اند حالش چطور است: چیزی که می‌بینید، و اینکه این نو است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "خواسته‌اند یک نفر را بلند کنید: به تنهایی نی، اول لیفت.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "گیلاس پاک خواسته‌اند: بلی، و اینکه چه وقت می‌آید.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "یک فرمایش از سرآشپز: دوباره گفتن، تا بداند که شنیدید.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "پرسیده‌اند دفتر پاک شده یا نی: نی، با دلیلش.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "دربارهٔ یک تکه پرسیده‌اند: نی، چون سرخ برای تشناب است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "شیر خواسته‌اند: نه یک «نی»، بلکه دیدن در گدام.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "یک مشتری قهر: کلمه‌های آرام، و یک همکار می‌آید.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "پرسیده‌اند کدام را بچینند: رنگ می‌گوید که کدام پخته است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "رعد و برق می‌آید: بس کردن کار و داخل رفتن انتخاب مصئون است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "پرسیده‌اند جور می‌آید یا نی: نی، و دوباره اندازه کردن پیش از زور زدن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "خواسته‌اند آن را بردارند: هنوز نی، فلز داغ اول باید سرد شود.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "پرسیده‌اند چه می‌شنوید: کدام پرزه، و چه می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "خواسته‌اند کار را شروع کنند: هنوز نی، چون موتر برقی است.", // nieuw, nalezen // nagelezen AI 22 nov
    // Goed communiceren en Feedback en overleg (5 nov 2026)
    'd.explain.a.why': "پرسیده‌اند که چه مشکل است: این جواب می‌گوید چه شده، و به چه ضرورت است.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': "مطمئن نیستید که شوخی است یا نی: پرسیدن از حدس زدن بهتر است.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "پرسیده‌اند که قهر هستید یا نی: نی، و اینکه روی جدی چه معنی دارد.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "پرسیده‌اند کدام اشاره‌ها: مهم‌ترین آن حالا، باقی بعداً.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': "پرسیده‌اند چرا تمام نشده: یک دلیل آرام، و اینکه اول چه کار است.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': "کسی کمی وقت می‌خواهد: یک بلی، و یک سوال تا بتواند قصه کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': "دوباره زنگ زدن بعد از یک زنگ بی‌جواب: یک سلام، و اینکه چرا زنگ می‌زنید.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': "پیشنهاد نظر دربارهٔ کار: یک بلی، و اینکه می‌خواهید کار را خوب انجام بدهید.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': "پرسیده‌اند که کار چطور است: اول چیزی که خوب است، بعد چیزی که می‌تواند بهتر شود.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': "پرسیده‌اند که سوالی هست: این جواب یک سوال می‌پرسد، دربارهٔ تقسیم اوقات کار.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "پرسیده‌اند کدام موقعیت: راهرو و خانهٔ رف.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "پرسیده‌اند پالت آماده است یا نی: نی، و اینکه هنوز به چه ضرورت دارد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "پرسیده‌اند موتر خوب است یا نی: نی، و اینکه چه خراب است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "پرسیده‌اند کجا هستید: جای، و اینکه چقدر ناوقت می‌رسید.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "پرسیده‌اند می‌دانید چطور یا نی: نی، هنوز نی، و راست گفته شده.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mayask.a.why': "پرسیده‌اند سوال دارید یا نی: بلی، و اول اینکه وقت هست یا نی.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.whereis.a.why': "پرسیده‌اند پیدا کرده می‌توانید یا نی: نی، و خواهش اینکه نشان بدهند.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "خواستند که چیزی را بگیرد: بلی، و می‌پرسد کجا بگذارد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "پرسیدند که دروازه بسته است یا نی: نی، و حالا آن را بسته می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "پرسیدند که پر شده یا نی: بلی، و آن را خالی می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "خواستند که حالا انجامش بدهد: بلی، و می‌پرسد بعد از آن چه.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "پرسیده‌اند مکسر کجاست: یک جای، و چیزی که نزدیک آن است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "پرسیده‌اند از کجا شروع کند: در وسط، بالای خط وسط.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "پرسیده‌اند دیوار خشک شده یا نی: نی، و چقدر صبر کند.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "پرسیده‌اند که مربع است یا نی: نی، مستطیل، و چرا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "پرسیده‌اند چند درجه است: عدد، و نیم چه چیز است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "پرسیده‌اند فرش چقدر کلان است: حساب، و جواب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "پرسیده‌اند کدام برس: پهن برای دیوار، خورد برای کنج‌ها.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "پرسیده‌اند رنگ کرده می‌تواند یا نی: نی، و اول چه کار است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "پرسیده‌اند چند خشت مانده: یک پالت، و اینکه بس است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "پرسیده‌اند ردیف چقدر بلند باشد: جایی که آن را دیده می‌تواند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "پرسیده‌اند کدام اره: ارهٔ پشت‌دار، و چرا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "پرسیده‌اند زاویه راست است یا نی: بلی، و از کجا می‌داند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "پرسیده‌اند برمه کجاست: یک جای، و اینکه تقریباً پر است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "پرسیده‌اند رف را چطور محکم کند: با چه چیز، و چند تا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "پرسیده‌اند چرا ایستاد می‌شود: سنسور، و چه چیز را نمی‌بیند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "پرسیده‌اند چند وقت یک بار: ساعتی یک بار، و کجا نوشته کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "پرسیده‌اند در هر قطی چند تا: عدد، و کجا نوشته است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "پرسیده‌اند کی: روز هفته، و وقت آن در همان روز.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "پرسیده‌اند کدام سیم کجا می‌رود: هر رنگ به همان رنگ.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "پرسیده‌اند اجازه دارد آن را باز کند یا نی: نی، و چه کسی این کار را می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "پرسیده‌اند هنوز چکه می‌کند یا نی: کمی، و چه کاری برایش می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "پرسیده‌اند چرا تیز است: هنوز پلیسه دارد.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "پرسیده‌اند کدام مرحله: نمبر آن، و کجا نگاه کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "پرسیده‌اند چقدر محکم: تا وقتی آچار کلیک کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "پرسیده‌اند اجازه دارد آنجا ایستاد شود یا نی: نی، هیچ وقت، و چرا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "پرسیده‌اند خوب است یا نی: نی، و چه عیبی دارد.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "پرسیده‌اند چقدر عمیق: اندازه‌اش، و نه عمیق‌تر.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "پرسیده‌اند پخته است یا نی: نی، زیاد سبز است، و چه باید کرد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "پرسیده‌اند چرا گرم است: پرده و کلکین‌ها بسته است.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "پرسیده‌اند اجازه دارد آن را بکشد یا نی: نی، و چرا کمک می‌کند.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "پرسیده‌اند باید کشیده شوند یا نی: بلی، و چرا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "پرسیده‌اند چقدر: چند لیتر، و طریقهٔ کنترول آن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "پرسیده‌اند باید نو شود یا نی: بلی، و چرا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "پرسیده‌اند چه کار باید شود: نگاه کردن به ورقهٔ کار.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "پرسیده‌اند اجازه دارد آن را بگیرد یا نی: بلی، و اول چه کار کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "پرسیده‌اند کدام شاخه‌ها: فقط شاخه‌های خشک.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "پرسیده‌اند چقدر بلند: تا خط، نه پایین‌تر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "پرسیده‌اند اجازه دارد یا نی: هنوز نی، و اول چه می‌آید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "پرسیده‌اند علف هرزه است یا نی: نی، و با آن چه کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "پرسیده‌اند کجا می‌رود: جای آن در کرد گل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "پرسیده‌اند از سرک تیر شده می‌تواند یا نی: نی، صبر، و چرا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "یک باشنده می‌پرسد چه وقت: نمی‌دانید، و چه کسی می‌داند.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.reception.a.why': "یک مراجعه‌کننده وقت ملاقات دارد: یک لحظه، شما زنگ می‌زنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.visitors.a.why': "پرسیده‌اند کرتی کجا برود: جای آن، و کجاست.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "پرسیده‌اند برای کیست: شعبه، و منزل آن.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "پرسیده‌اند چه وقت: ساعت آن، و چه باید شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "پرسیده‌اند چرا سرد است: چه خراب است، و کمک کی می‌آید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "پرسیده‌اند بیپ می‌زند یا نی: بلی، و چرا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "پرسیده‌اند کجا می‌رود: اتاق آن، و کجا نگاه کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "پرسیده‌اند کسی داخل است یا نی: نی، و حالا چه می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.patrol.a.why': "پرسیده‌اند چیزی دیده‌اید یا نی: بلی، چه چیز، و کجا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.access.a.why': "پرسیده‌اند بدون کارت داخل شده می‌تواند یا نی: ببخشید، بدون کارت نی.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "پرسیده‌اند چه می‌بینید: چه کسی، کجا، و چه می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.report.a.why': "پرسیده‌اند در گزارش چه برود: چه، کجا و کی.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "پرسیده‌اند همه بیرون هستند یا نی: نی، چند نفر کم است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "پرسیده‌اند AED کجاست: جای آن، و پهلوی چه است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "پرسیده‌اند اجازه دارد بکس را تلاشی کند یا نی: نی، و چه کسی این کار را می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "پرسیده‌اند چرا نی: دلیل آن، آرام گفته شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "پرسیده‌اند دربارهٔ ساعت: نی، و قاعدهٔ پشت آن.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "پرسیده‌اند یک جا شده می‌تواند یا نی: نی، و چرا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "پرسیده‌اند چرا بیپ می‌زند: علت آن، و چه باید کرد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "پرسیده‌اند چه کند: به چه کسی نشانش بدهد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "پرسیده‌اند چقدر: وزن آن، و کجا نگاه کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "پرسیده‌اند کدام تاریخ: کی، و کجا نگاه کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "پرسیده‌اند پاک است یا نی: هنوز نی، و چه کار باقی مانده.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "پرسیده‌اند چرا: تا بدانیم که غذا مصئون است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "پرسیده‌اند اجازه دارد در عقب سوار شود یا نی: نی، و کجا سوار شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "از شما کمک خواسته‌اند: بلی، کجا ایستاده‌اید، و چه باید کرد.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.wastesorting.a.why': "پرسیده‌اند کجا می‌رود: سطل آن، و چرا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "پرسیده‌اند بعد از بریدگی چه کند: آن را بشوید، و بگوید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "پرسیده‌اند کجا می‌رود: کانتینر آن، و کجاست.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "پرسیده‌اند در داخل چه است: نمی‌دانید، پس آن را یک طرف می‌گذارید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.baler.a.why': "پرسیده‌اند اجازه دارد نگاه کند یا نی: نی، و اول چه می‌آید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "پرسیده‌اند اجازه دارد تیر شود یا نی: فقط وقتی راننده او را ببیند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a.why': "پرسیده‌اند کی: ساعت آن، و کجا نوشته شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "پرسیده‌اند او اجازه دارد آن را بخورد یا نی: نی، چرا، و کجا نگاه شود.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "پرسیده‌اند خواب است یا نی: بلی، از چه وقت، و اینکه باز نگاه می‌کنید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.playtime.a.why': "پرسیده‌اند طفل اجازه دارد بازی کند یا نی: بلی، کجا، و بعد چه.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "پرسیده‌اند چه کسی می‌برد: آن نفر، و اینکه او در لست است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "پرسیده‌اند افتاده یا نی: بلی، چه شده، و به چه کسی زنگ می‌زنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickchild.a.why': "پرسیده‌اند حالش چطور است: چه می‌بینید، و چه می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.grouprules.a.why': "پرسیده‌اند اجازه دارد تنها برود یا نی: بلی، اما اول به یک همکار بگوید.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "پرسیده‌اند خلاص شده یا نی: هنوز نی، و چرا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "پرسیده‌اند چند تا مانده: تعداد، و چه وقت خلاص می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dosing.a.why': "گفته‌اند بیشتر بریزید: نی، بیشتر بهتر نیست، و از چه استفاده می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.officenight.a.why': "پرسیده‌اند تنها کار می‌کنید یا نی: بلی، و پیام می‌فرستید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knives.a.why': "از شما خواسته‌اند ببرید: بلی آشپز صاحب، و یک سوال دربارهٔ اینکه چطور.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.rawcooked.a.why': "پرسیده‌اند بدون گلوتن است یا نی: مطمئن نیستید، پس لست را می‌بینید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pass.a.why': "پرسیده‌اند غذا کجاست: بالای پاس، و حالا آن را می‌آورید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.bill.a.why': "خواسته‌اند جدا پول بدهند: بلی، و ماشین کارت را می‌آورید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.washing.a.why': "مراجع نی می‌گوید: خیر است، و چیز دیگری پیشنهاد می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.observing.a.why': "پرسیده‌اند چیز خاصی است یا نی: بلی، و دقیقاً چه.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "پرسیده‌اند کیست: سلام، اینکه شما کی هستید، و اجازه برای داخل آمدن.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.liftaids.a.why': "از شما خواسته‌اند تنها بکنید: بلی، با روجایی لشم، و آن را می‌آورید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.returns.a.why': "خواسته‌اند آن را پس بیاورند: بلی، و یک سوال دربارهٔ رسید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "پرسیده‌اند کار تان خلاص شده یا نی: نزدیک است، و چه چیز مانده.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.shrink.a.why': "خواسته‌اند داخل بکس تان را ببینند: بلی، و رسید را نشان می‌دهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.shopclose.a.why': "خواسته‌اند داخل بیایند: ببخشید، بسته است، و چه وقت دوباره باز می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hirer.a.why': "از شما خواسته‌اند در جای نو شروع کنید: بلی، و یک سوال دربارهٔ ساعت.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.phases.a.why': "گفته‌اند کار ختم می‌شود: خوب، و کار دیگر می‌خواهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.deductions.a.why': "از یک کسر خبر داده‌اند: می‌پرسید که اجازه است یا نی، و کنترول می‌کنید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.breaking.a.why': "می‌پرسند چه شده است: صادقانه می‌گویید چه افتاد، و اینکه خراب شده است.", // nieuw, nalezen
    'c.agencyhome.a.why': "گفته‌اند زود از خانه بروید: این زود است، و اول مشوره می‌گیرید.", // nieuw, nalezen // nagelezen AI 15 dec
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "گفته‌اند تقسیم اوقات تغییر کرده: خوب، و کدام روز.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "دربارهٔ وقت نان چاشت پرسیده شد: ساعت آن، و چقدر وقت.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "نزدیک است بیهوش شود: بگذارید دراز بکشد، و کمک بیاورید.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a.why': "پرسیده شد که واکنش نشان می‌دهد یا نی: نی، واکنش نشان نمی‌دهد.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "می‌پرسد که با هم بلند کنید یا نی: بلی، و تا سه می‌شمارید که همزمان بلند کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "می‌پرسد که کسی زخمی شده یا نی: نی، مگر نزدیک بود.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "پرسیده شد چرا زنگ زده‌اید: اعلان کار، و آیا هنوز جای خالی است؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.result.a.why': "جواب رد داده‌اند: یک جواب آرام، و می‌پرسید که چرا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.residence.a.why': "گفته‌اند اجازهٔ اقامت تقریباً ختم شده: فوراً درخواست می‌دهید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.newhome.a.why': "پرسیده شد کجا زندگی می‌کنید: یک خانهٔ نو، و آدرس نو.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.payparts.a.why': "نمبر کارمند پرسیده شد: جای آن در ورق معاش.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "گفته‌اند پول بعداً می‌آید: آن را به شکل نوشته‌شده می‌خواهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.holiday.a.why': "از شما خواسته‌اند در ماه می بروید: ترجیح می‌دهید در جولای بروید، و دلیل آن.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.special.a.why': "دربارهٔ رخصتی تولد پرسیده شد: بلی، و چه وقت.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "پرسیده شد که خوب هستید: نی، و آیا به خانه رفته می‌توانید؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.injury.a.why': "اظهارنامه خواسته‌اند: بلی، و یک کاپی برای خود تان.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.debt.a.why': "گفته‌اند تا پرداخت قرض بمانید: اجازه نیست، کمک بگیرید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.inspection.a.why': "پرسیده شد که می‌خواهید گپ بزنید: بلی، اما نه جایی که آمر بشنود.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carpool.a.why': "پرسیده شد کی موتر می‌راند: خود تان، و چه وقت آن‌ها را می‌گیرید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.train.a.why': "پرسیده شد چرا ناوقت آمدید: ریل، و پیام فرستاده‌اید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checklist.a.why': "پرسیده شد که چیزی را فراموش کرده‌اید: یک نگاه دیگر به لست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.leavesite.a.why': "پرسیده شد که نفر آخر هستید: بلی، همه چیز خاموش و دروازه قفل.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stagedays.a.why': "پرسیده شد چرا نبودید: مریض بودید، و به هر دو زنگ زدید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stageend.a.why': "دربارهٔ پلان‌ها پرسیده شد: اول دیپلوم، بعد کار.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a.why': "یک همسایهٔ نو سلام می‌دهد: از آشنایی خوشحال هستید، و نام تان.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.join.a.why': "از شما خواسته‌اند که بیایید: بلی، و می‌خواهید با معلم گپ بزنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.workphotos.a.why': "برای انترنت عکس خواسته‌اند: یک «نی» با احترام.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "دربارهٔ یک اپ نو پرسیده شد: اول از بخش IT بپرسید.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "پرسیده شد که یک تابلو چه معنی دارد: هوش کنید، خطر چیست، و چه کاری نباید کرد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "پرسیده شد که زهری است یا نی: حدس نمی‌زنید، آن را معلوم می‌کنید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.firefight.a.why': "گفته شد که آتش است: کوچک است، پس کپسول را می‌آورید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.permitwork.a.why': "پرسیده شد که کی بیرون می‌ماند: خود تان، و وظیفهٔ تان.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "خواسته شد که زینه را بگیرید: بلی، و تا چه وقت.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "دربارهٔ VOG تان پرسیده شد: هنوز نی، و منتظر چه هستید.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "دربارهٔ آلارم پرسیده شد: چه چیز خیلی بلند است، و کجا.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "پرسیده شد که آیا اجازه دارد روشن کند: نی، هنوز یک قفل بالای آن است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "پرسیده شد که چه شد: خرابی، و اینکه کجا نوشته شده.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "دربارهٔ تیلفون پرسیده شد: نی، به خاطر خطر اینجا.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "گفته شد که بل پرداخته نشده: بلی، و پرداخت قسطی می‌خواهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.taxes.a.why': "گفته شد که یک پاکت آبی آمده: تشکر، و آن را فوراً باز می‌کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.discrimination.a.why': "پرسیده شد که خوب هستید یا نی: نی، و آن را گزارش می‌دهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.union.a.why': "پرسیده شد که چرا عضو هستید: از شما دفاع می‌کنند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kiln.a.why': "دربارهٔ جمع کردن تکه‌های شکسته با دست پرسیده شد: نی، با جاروی دستی و خاک‌انداز.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "پرسیده شد که بچ تأیید شده یا نی: هنوز نی، لابراتوار آن را آزمایش می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "دربارهٔ گشت معرفی پرسیده شد: تقریباً همه چیز، و یک سوال.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "از شما خواسته شد که با ریچ‌تراک کار کنید: نی، برای آن آموزش ندارید.", // nieuw, nalezen // nagelezen AI 15 dec
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "دربارهٔ هدف تان پرسیده شد: یک چیز واضح که می‌خواهید یاد بگیرید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.forms.a.why': "دربارهٔ فورم پرسیده شد: تقریباً، و اینکه کجا امضا کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.voicemail.a.why': "نام و نمبر تان خواسته شد: نام تان، و خواهش دوباره زنگ زدن.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dentist.a.why': "دربارهٔ آخرین مراجعه پرسیده شد: چه وقت، و یک معاینه می‌خواهید.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': "جای کار خود را جمع و جور کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': "به آمر گفته‌ام که کارم تمام است.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': "همه چیز را در چک‌لست نشانی کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': "سامان را آماده گذاشته‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': "هر بسته را سکن کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': "خرابی را گزارش داده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': "از حادثه یک گزارش نوشته‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.observing.3.past': "آن را در دوسیهٔ مراقبت نوشته‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.privacy.2.past': "به نرس خبر داده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': "به داکتر زنگ زده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': "زنگ زده‌ام که مریض هستم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': "میز را جمع کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': "صابون را دوباره پر کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': "مقدار را یادداشت کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': "امروز هشت ساعت کار کرده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': "با بایسکل به کار رفته‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carpool.3.past': "در ایستگاه پایین شده‌ام.", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': "ساعت هفت و نیم (۷:۳۰) شروع کردم.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "پرسیده شد که کار زمین خلاص شده: بلی، و دیگر چه کردید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "پرسیده شد که چه کسی دید: شما، و قبلاً خبر داده‌اید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "پرسیده شد که کجا بودید: مریض، و ساعت هفت زنگ زدید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "پرسیده شد که چطور گذشت: خوب، و چه کردید.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "پرسیده شد که چرا زنگ می‌زنید: ناوقت‌تر می‌آیید، و دلیل آن.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "پرسیده شد که چرا دروازه بسته است: زمین تر است.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "پرسیده شد که چرا دهلیز بسته است: آب، پس از راه دیگر بروید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "پرسیده شد که چرا واسکت می‌پوشید: تا راننده شما را ببیند.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "یک خداحافظی گرم در روز آخر.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "مشکل چیست: گفته شده، و با عکس نشان داده شده.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "راه پرسیده شد: منزل، و جایی که باید دور خورد.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "مطمئن نیستید: وعده نمی‌دهید، اما از سرپرست می‌پرسید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "یک مشتری قهر: یک گپ مهربان، و سرپرست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a.why': "پرسیده شد که چقدر وقت می‌گیرد: تقریباً یک ساعت، و یک ختم مرتب.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "پرسیده شد که غذا داده شده: بلی، و آبخورها هم کنترول شده.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "پرسیده شد که چرا دروازه‌ها باز است: مخلوط کردن پارو گاز می‌دهد، پس بیرون بمانید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "پرسیده شد که کدام گاو: نمبر، و اینکه شیرش بیرون می‌ماند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "پرسیده شد که یک دوست نگاه کرده می‌تواند: نی، و چرا.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.kennel.a.why': "پرسیده شد که کدام سگ: نام، و کدام ریسمان را بگیرید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "پرسیده شد که نوازشش کرده می‌توانید: بهتر است نه، و چرا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "پرسیده شد که چه شده: آنچه دیدید، و یادداشت شده.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "پرسیده شد که چطور گذشت: غذا خورد و بازی کرد.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "پرسیده شد که قهوه است: بلی، و فوراً یک قوری نو.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "پرسیده شد که چرا: داغ دارد، و این برای مهمان نیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "خواسته شد که بعداً بیایید: البته، و چه وقت.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "دربارهٔ چارجر پرسیده شد: کدام اتاق، و تسلیم می‌شود.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a.why': "دربارهٔ کثافات پرسیده شد: کجا، و همراه رفتن.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.themepark.a.why': "خواسته شد که قانون نرم شود: یک «نی» مهربان، و چرا.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.festival.a.why': "خواسته شد که به هر صورت داخل شود: تصمیم شما نیست، و کجا برود.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "یک پدر یا مادر پریشان: آرامی، یک سوال، و یک خبر.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "پرسیده شد که آیا نو آمده‌اند: بلی، و ما با آن‌ها کمک می‌کنیم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "یک لحظه وقت خواسته شد: حالا نی، با احترام.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "پرسیده شد که آیا سه نفر هستید: نی، و عدد درست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "کمک خواسته شد: بلی، و اینکه چه باید بکنید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.fivetoeight.a.why': "پرسیده شد چند نفر: یک عدد، و این که کی‌ها هستند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "پرسیده شد که آیا ساعت ده شروع می‌کنید: نی، و ساعت درست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "سن شما پرسیده شد: این جواب یک عدد می‌گوید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "پرسیده شد که آیا کار زیاد است: بلی، مگر سخت نیست.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "می‌پرسند چه کار می‌کنید: قدم اول، و اینکه توضیح می‌دهید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "می‌خواهند بایلر را باز کنید: نی، این کار تخنیکر است.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "دربارهٔ چراغ سرخ می‌پرسند: خرابی است، و به کی زنگ می‌زنید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "کسی می‌خواهد تنها بالا برود: نی، هرگز، و اول هارنس.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "می‌خواهند یک سیم نارنجی را باز کنید: نی، شما صلاحیت ندارید.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "می‌پرسند قبول شد یا نی: نی، و چرا رد شد.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.carready.a.why': "می‌پرسند موتر آماده است: تقریباً، و چه کار مانده.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "می‌خواهند پنچری تایر را بگیرید: بلی، و قدم‌های اول.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "دربارهٔ محمولهٔ گرم می‌پرسند: نی، پس فرستاده می‌شود.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "می‌خواهند پتنوس را بگیرند: نی، داغ است، و چرا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "می‌گویند ماشین قیمه گیر کرده: اول خاموش کردن، هرگز دست داخلش.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a.why': "می‌پرسند اول کدام کارتن: کهنه‌ترین، و کجاست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "دربارهٔ بوت‌های پوشیده‌شده می‌پرسند: به ذخیره پس نمی‌روند، و کی فیصله می‌کند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "می‌پرسند چند تا: عدد، و فرق با لست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "می‌پرسند چرا فرمایش باز است: از چه تیر شدید، و چرا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "از یک چکه خبر می‌دهند: دست نزنید، و فوراً گزارش می‌دهید.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "می‌پرسند خوب هستید یا نه: سرچرخ، پس در سایه خنک شدن.", // nieuw, nalezen
    'c.coldwork.a.why': "می‌پرسند چرا این‌قدر آهسته: لشم است، و چرا مهم است.", // nieuw, nalezen
    'c.windrain.a.why': "می‌پرسند کار ادامه دارد یا نه: نه، پناه بردن تا تمام شود.", // nieuw, nalezen
    'c.weatheralert.a.why': "می‌پرسند کار انجام می‌شود یا نه: نه، لغو شده، و چرا.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "می‌پرسند حالا چه می‌کنید: اول تفریح، بعد کار بعدی.", // nieuw, nalezen
    'c.nextweek.a.why': "می‌پرسند هفتهٔ آینده کار می‌کنید: بلی، و کدام روزها.", // nieuw, nalezen
    'c.compare.a.why': "می‌پرسند کدام زینه: زینهٔ کلان، و چرا.", // nieuw, nalezen
    'c.prefer.a.why': "می‌پرسند کدام نوبت: چیزی که ترجیح می‌دهید، و چرا.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "می‌پرسند چطور بچینند: آهسته، چرخاندن، و کش نکردن.", // nieuw, nalezen
    'c.vegetables.a.why': "می‌پرسند چقدر: عدد، و اینکه چرا آهسته است.", // nieuw, nalezen
    'c.fieldbody.a.why': "می‌پرسند نوبتی کار کنند یا نه: بلی، و چرا کمک می‌کند.", // nieuw, nalezen
    'c.season.a.why': "می‌پرسند چطور برسند: مینی‌بس، وقت و جا.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "می‌پرسند می‌توانید حرکت کنید: هنوز نی، اول تسمه‌ها.", // nieuw, nalezen
    'c.drivetimes.a.why': "می‌خواهند یک سفر دیگر هم بروید: نی، وقت دریوری شما تمام است.", // nieuw, nalezen
    'c.timeslot.a.why': "می‌گویند ناوقت آمده‌اید: ببخشید، دلیل، و یک سوال.", // nieuw, nalezen
    'c.breakdown.a.why': "می‌پرسند کجا هستید: جای دقیق، و چراغ‌ها.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "می‌پرسند چه مشکلی دارد: تب، و وقتی جور شد زنگ می‌زنید.", // nieuw, nalezen
    'c.schoolapp.a.why': "می‌پرسند چرا به تیلفون نگاه می‌کنید: پیامی از مکتب، و اینکه چه می‌گوید.", // nieuw, nalezen
    'c.teachertalk.a.why': "می‌پرسند سوالی دارید: بلی، چطور در خانه کمک کنید.", // nieuw, nalezen
    'c.schooltimes.a.why': "می‌خواهند وقت‌تر شروع کنید: هنوز معلوم نیست، اول نگهداری اطفال.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "می‌پرسند در روز رخصتی کار می‌کنید: بلی، ولی روز بعد آن رخصت.", // nieuw, nalezen
    'c.ownfeast.a.why': "می‌پرسند چرا نان نمی‌خورید: روزه هستید، و بعد از غروب آفتاب نان می‌خورید.", // nieuw, nalezen
    'c.faithwork.a.why': "می‌خواهند ساعت یک شروع کنید: بهتر یک و نیم، بعد از مسجد.", // nieuw, nalezen
    'c.colleagueparty.a.why': "شما را به محفل نوشیدنی دعوت می‌کنند: بلی، برای کمی وقت، و بدون الکول.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': "پرسیده‌اند که چرا نبودید: مریض بودید، و وقت ملاقات را لغو کردید.", // nieuw, nalezen
    'c.langroute.a.why': "پرسیده‌اند که درس چطور پیش می‌رود: چیزی که خوب است، و چیزی که مشکل است.", // nieuw, nalezen
    'c.towork.a.why': "پرسیده‌اند که در کدام رشتهٔ کاری: کار تخنیکی، و وظیفه‌ای که پیش از این داشتید.", // nieuw, nalezen
    'c.passon.a.why': "پرسیده‌اند که آیا چیزی تغییر کرده: بلی، حالا کار می‌کنید، و چند ساعت.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "می‌پرسند از کجا هستید: کشور شما، و حالا کجا زندگی می‌کنید.", // nieuw, nalezen
    'c.myfamily.a.why': "از خواهر و برادر تان می‌پرسند: بلی، و چند نفر.", // nieuw, nalezen
    'c.together.a.why': "از آخر هفتهٔ تان می‌پرسند: پیش کی می‌روید، و خبر نو.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "می‌پرسند چه می‌خورید: می‌گویید و همان را می‌پرسید.", // nieuw, nalezen
    'c.supermarket.a.why': "می‌پرسند رسید می‌خواهید: بلی، و یک خریطه می‌خواهید.", // nieuw, nalezen
    'c.clothes.a.why': "می‌پرسند کمک می‌خواهید: بلی، و چه می‌پالید.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "می‌پرسند ساعت چند شروع می‌کنید: ساعت، و چطور می‌آیید.", // nieuw, nalezen
    'c.months1.a.why': "از سالگرهٔ تان می‌پرسند: ماه، و همان را می‌پرسید.", // nieuw, nalezen
    'c.months2.a.why': "می‌پرسند رخصتی تان چه وقت است: ماه، و چقدر وقت.", // nieuw, nalezen
    'c.bignumbers.a.why': "می‌پرسند چند تا است: عدد، و این که دوباره حساب کرده‌اید.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': "می‌پرسند او کی است: با شما چه نسبت دارد، و نامش.", // nieuw, nalezen
    'c.feelings.a.why': "می‌پرسند چرا خنده می‌کنید: دلیلش را می‌گویید.", // nieuw, nalezen
    'c.headtotoe.a.why': "می‌پرسند شکسته است یا نه: نه، ولی می‌گویید درد می‌کند.", // nieuw, nalezen
    'c.howitlooks.a.why': "می‌پرسند به اندازهٔ کافی دبل است: نه، و چرا.", // nieuw, nalezen
    'c.whatcolour.a.why': "رنگ را می‌پرسند: رنگ را می‌گویید.", // nieuw, nalezen
    'c.daynight.a.why': "دربارهٔ شب می‌پرسند: نه، و چه وقت کار می‌کنید.", // nieuw, nalezen
    'c.seasons.a.why': "دربارهٔ زمستان می‌پرسند: بلی، و کمی بیشتر.", // nieuw, nalezen
    'c.intown.a.why': "می‌پرسند کجا: جایش را می‌گویید.", // nieuw, nalezen
    'c.lunchtime.a.why': "می‌پرسند بوره می‌خواهید: نه، با احترام.", // nieuw, nalezen
    'c.freetime.a.why': "ورزش تان را می‌پرسند: آن را می‌گویید، و یک چیز دیگر هم.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "می‌پرسند از چه وقت: چند روز، و این که بدتر می‌شود.", // nieuw, nalezen
    'c.gpvisit.a.why': "از دوا می‌پرسند: بلی، چند تا و چه وقت.", // nieuw, nalezen
    'c.pregnancy.a.why': "می‌پرسند طفل چه وقت به دنیا می‌آید: ماه، و این که اولی است.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "می‌پرسند در لست هستید: بلی، و از چه وقت.", // nieuw, nalezen
    'c.rentproblem.a.why': "می‌پرسند مشکل چیست: چه می‌بینید و کجا، با عکس.", // nieuw, nalezen
    'c.energybill.a.why': "می‌پرسند چرا بل زیاد است: دلیلش را می‌گویید.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "DigiD شما را می‌خواهند: نه، چون تنها از خود شماست.", // nieuw, nalezen
    'c.childmoney.a.why': "از عاید تان می‌پرسند: دقیق نمی‌دانید، پس تخمین می‌کنید.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "می‌پرسند وضع خانه چطور است: خوب نیست، و می‌خواهید گپ بزنید.", // nieuw, nalezen
    'c.safehelp.a.why': "می‌پرسند کسی همرای تان برود: بلی، نمی‌خواهید تنها بروید.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "می‌پرسند این صدا چیست: هشدار، و حالا چه باید کرد.", // nieuw, nalezen
    'c.emergencykit.a.why': "از بستهٔ عاجل می‌پرسند: بلی، و چه چیز در آن است.", // nieuw, nalezen
  },
};

export default t;
