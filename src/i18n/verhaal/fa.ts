import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Persian (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'داستان', // nieuw, nalezen
    'v.u.deel': 'قسمت {n} از {m}', // nieuw, nalezen
    'v.u.vorige': 'دفعهٔ قبل', // nieuw, nalezen
    'v.u.morgen': 'داستان فردا ادامه دارد.', // nieuw, nalezen
    'v.u.uit': 'داستان تمام شد. آفرین!', // nieuw, nalezen
    'v.u.schrijf': 'چه می‌نویسی؟', // nieuw, nalezen
    'v.1.t': 'یادداشت', // nieuw, nalezen
    'v.1.1': 'صبح بخیر! به تیم خوش آمدی.', // nieuw, nalezen
    'v.1.2': 'این کمد توست، شمارهٔ هفت.', // nieuw, nalezen
    'v.1.3': 'خوش آمدی! فردا به غذاخوری سر بزن.', // nieuw, nalezen
    'v.1.4': 'یک یادداشت؟ چه کسی این را نوشته؟', // nieuw, nalezen
    'v.1.a': 'نمی‌دانم.', // nieuw, nalezen
    'v.1.b': 'تا فردا.', // nieuw, nalezen
    'v.1.c': 'نه، ممنون.', // nieuw, nalezen
    'v.1.r': 'چه جالب! فردا به غذاخوری سر می‌زنیم.', // nieuw, nalezen
    'v.2.t': 'قهوه', // nieuw, nalezen
    'v.2.1': 'نگاه کن، یک فنجان روی میز است.', // nieuw, nalezen
    'v.2.2': 'این برای توست. روز خوبی داشته باشی!', // nieuw, nalezen
    'v.2.3': 'این قهوه برای توست؟', // nieuw, nalezen
    'v.2.a': 'نه، امروز دوشنبه است.', // nieuw, nalezen
    'v.2.b': 'بله، این برای من است.', // nieuw, nalezen
    'v.2.c': 'بله، فردا می‌آیم.', // nieuw, nalezen
    'v.2.r': 'قهوه هنوز گرم است. الان چه کسی اینجا بود؟', // nieuw, nalezen
    'v.3.t': 'Bram است؟', // nieuw, nalezen
    'v.3.1': 'فکر می‌کنم Bram است.', // nieuw, nalezen
    'v.3.2': 'من؟ نه، من هیچ‌وقت یادداشت نمی‌نویسم.', // nieuw, nalezen
    'v.3.3': 'نگاه کن، یک نفر با خودکار آبی می‌نویسد.', // nieuw, nalezen
    'v.3.4': 'تو خودکار آبی داری؟', // nieuw, nalezen
    'v.3.a': 'نه، خودکار من سیاه است.', // nieuw, nalezen
    'v.3.b': 'نه، با اتوبوس می‌روم.', // nieuw, nalezen
    'v.3.c': 'بله، تا ساعت پنج.', // nieuw, nalezen
    'v.3.r': 'صبر کن! آنجا یک خودکار آبی است. مال کیست؟', // nieuw, nalezen
    'v.4.t': 'خودکار آبی', // nieuw, nalezen
    'v.4.1': 'اِ، این خودکار من است!', // nieuw, nalezen
    'v.4.2': 'Amina، تو یادداشت‌ها را می‌نویسی؟', // nieuw, nalezen
    'v.4.3': 'نه. یک نفر خودکار مرا قرض گرفته.', // nieuw, nalezen
    'v.4.4': 'می‌خواهی از Amina چه بپرسی؟', // nieuw, nalezen
    'v.4.a': 'استراحت ساعت چند است؟', // nieuw, nalezen
    'v.4.b': 'خروجی کجاست؟', // nieuw, nalezen
    'v.4.c': 'چه کسی خودکارت را قرض گرفته؟', // nieuw, nalezen
    'v.4.r': 'Amina می‌گوید: یک نفر با عینک!', // nieuw, nalezen
    'v.5.t': 'یک نفر با عینک', // nieuw, nalezen
    'v.5.1': 'Jada، تو عینک داری!', // nieuw, nalezen
    'v.5.2': 'این عینک ایمنی است. من نبودم.', // nieuw, nalezen
    'v.5.3': 'فردا بیا کنار در بزرگ. ساعت ده.', // nieuw, nalezen
    'v.5.4': 'ساعت چند باید آنجا باشی؟', // nieuw, nalezen
    'v.5.a': 'ساعت دو.', // nieuw, nalezen
    'v.5.b': 'ساعت ده.', // nieuw, nalezen
    'v.5.c': 'ساعت دوازده.', // nieuw, nalezen
    'v.5.r': 'خوب. پس من هم با تو می‌آیم.', // nieuw, nalezen
    'v.6.t': 'کنار در بزرگ', // nieuw, nalezen
    'v.6.1': 'ساعت ده است. کسی را نمی‌بینم.', // nieuw, nalezen
    'v.6.2': 'شما اینجا چه کار می‌کنید؟', // nieuw, nalezen
    'v.6.3': 'اینجا یک جعبه است. مال توست؟', // nieuw, nalezen
    'v.6.a': 'نمی‌دانم. الان نگاه می‌کنم.', // nieuw, nalezen
    'v.6.b': 'بله، گرسنه‌ام.', // nieuw, nalezen
    'v.6.c': 'نه، بیرون باران می‌بارد.', // nieuw, nalezen
    'v.6.r': 'نگاه کن، اسم تو روی جعبه است!', // nieuw, nalezen
    'v.7.t': 'جعبه', // nieuw, nalezen
    'v.7.1': 'جعبه را باز کن!', // nieuw, nalezen
    'v.7.2': 'دستکش! قشنگ‌اند.', // nieuw, nalezen
    'v.7.3': 'خوب اندازه‌ات هستند؟', // nieuw, nalezen
    'v.7.a': 'بله، فردا می‌آیند.', // nieuw, nalezen
    'v.7.b': 'نه، امروز جمعه است.', // nieuw, nalezen
    'v.7.c': 'بله، خیلی خوب اندازه‌ام هستند.', // nieuw, nalezen
    'v.7.r': 'دقیقاً اندازه؟ پس چه کسی سایز تو را می‌داند؟', // nieuw, nalezen
    'v.8.t': 'چه کسی سایز مرا می‌داند؟', // nieuw, nalezen
    'v.8.1': 'Henk فهرستی با همهٔ سایزها دارد.', // nieuw, nalezen
    'v.8.2': 'و Henk عینک دارد!', // nieuw, nalezen
    'v.8.3': 'دارد می‌آید. از Henk چه می‌پرسی؟', // nieuw, nalezen
    'v.8.a': 'Henk، تو هم تازه‌واردی؟', // nieuw, nalezen
    'v.8.b': 'Henk، تو یادداشت‌ها را می‌نویسی؟', // nieuw, nalezen
    'v.8.c': 'Henk، اتوبوس کجاست؟', // nieuw, nalezen
    'v.8.r': 'فردا زود بیا. آن وقت همه چیز را تعریف می‌کنم.', // nieuw, nalezen
    'v.9.t': 'داستان Henk', // nieuw, nalezen
    'v.9.1': 'بله، من یادداشت‌ها را می‌نویسم.', // nieuw, nalezen
    'v.9.2': 'سی سال پیش من اینجا تازه‌وارد بودم.', // nieuw, nalezen
    'v.9.3': 'هیچ‌کس با من حرف نمی‌زد. سخت بود.', // nieuw, nalezen
    'v.9.4': 'بعد از یک همکار یادداشتی گرفتم.', // nieuw, nalezen
    'v.9.a': 'چه زیبا. ممنون، Henk.', // nieuw, nalezen
    'v.9.b': 'چه حیف. وقت ندارم.', // nieuw, nalezen
    'v.9.c': 'چه گران. نه، ممنون.', // nieuw, nalezen
    'v.9.r': 'فردا یک نفر تازه می‌آید. به من کمک می‌کنی؟', // nieuw, nalezen
    'v.10.t': 'یادداشت تو', // nieuw, nalezen
    'v.10.1': 'امروز سارا شروع می‌کند. او تازه‌وارد است.', // nieuw, nalezen
    'v.10.2': 'این هم خودکار آبی.', // nieuw, nalezen
    'v.10.3': 'امروز تو یادداشت را می‌نویسی؟', // nieuw, nalezen
    'v.10.a': 'ببخشید! فردا نمی‌توانم.', // nieuw, nalezen
    'v.10.b': 'مواظب باش! زمین خیس است.', // nieuw, nalezen
    'v.10.c': 'خوش آمدی! فردا به غذاخوری سر بزن.', // nieuw, nalezen
    'v.10.r': 'خیلی خوب! حالا تو یادداشت‌ها را می‌نویسی.', // nieuw, nalezen
  },
};

export default t;
