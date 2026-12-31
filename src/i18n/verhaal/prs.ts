import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Dari (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'قصه', // nieuw, nalezen
    'v.u.deel': 'قسمت {n} از {m}', // nieuw, nalezen
    'v.u.vorige': 'دفعهٔ گذشته', // nieuw, nalezen
    'v.u.morgen': 'قصه فردا ادامه دارد.', // nieuw, nalezen
    'v.u.uit': 'قصه خلاص شد. آفرین!', // nieuw, nalezen
    'v.u.schrijf': 'چه می‌نویسی؟', // nieuw, nalezen
    'v.1.t': 'یادداشت', // nieuw, nalezen
    'v.1.1': 'صبح بخیر! به تیم خوش آمدی.', // nieuw, nalezen
    'v.1.2': 'این الماری توست، نمبر هفت.', // nieuw, nalezen
    'v.1.3': 'خوش آمدی! فردا طعام‌خانه را ببین.', // nieuw, nalezen
    'v.1.4': 'یک یادداشت؟ این را کی نوشته کرده؟', // nieuw, nalezen
    'v.1.a': 'نمی‌دانم.', // nieuw, nalezen
    'v.1.b': 'تا فردا.', // nieuw, nalezen
    'v.1.c': 'نی، تشکر.', // nieuw, nalezen
    'v.1.r': 'چه جالب! فردا طعام‌خانه را می‌بینیم.', // nieuw, nalezen
    'v.2.t': 'قهوه', // nieuw, nalezen
    'v.2.1': 'ببین، یک پیاله سر میز است.', // nieuw, nalezen
    'v.2.2': 'این برای توست. روز خوش!', // nieuw, nalezen
    'v.2.3': 'این قهوه از توست؟', // nieuw, nalezen
    'v.2.a': 'نی، امروز دوشنبه است.', // nieuw, nalezen
    'v.2.b': 'بلی، این از من است.', // nieuw, nalezen
    'v.2.c': 'بلی، فردا می‌آیم.', // nieuw, nalezen
    'v.2.r': 'قهوه هنوز گرم است. همین حالا کی اینجا بود؟', // nieuw, nalezen
    'v.3.t': 'Bram است؟', // nieuw, nalezen
    'v.3.1': 'فکر می‌کنم Bram است.', // nieuw, nalezen
    'v.3.2': 'من؟ نی، من هیچ وقت یادداشت نمی‌نویسم.', // nieuw, nalezen
    'v.3.3': 'ببین، یک نفر با قلم آبی می‌نویسد.', // nieuw, nalezen
    'v.3.4': 'تو قلم آبی داری؟', // nieuw, nalezen
    'v.3.a': 'نی، قلم من سیاه است.', // nieuw, nalezen
    'v.3.b': 'نی، با بس می‌روم.', // nieuw, nalezen
    'v.3.c': 'بلی، تا ساعت پنج.', // nieuw, nalezen
    'v.3.r': 'صبر کن! آنجا یک قلم آبی است. از کی است؟', // nieuw, nalezen
    'v.4.t': 'قلم آبی', // nieuw, nalezen
    'v.4.1': 'او، این قلم من است!', // nieuw, nalezen
    'v.4.2': 'Amina، تو یادداشت‌ها را می‌نویسی؟', // nieuw, nalezen
    'v.4.3': 'نی. یک نفر قلم مرا قرض گرفته.', // nieuw, nalezen
    'v.4.4': 'از Amina چه می‌خواهی پرسان کنی؟', // nieuw, nalezen
    'v.4.a': 'تفریح ساعت چند است؟', // nieuw, nalezen
    'v.4.b': 'راه خروج کجاست؟', // nieuw, nalezen
    'v.4.c': 'کی قلمت را قرض گرفته؟', // nieuw, nalezen
    'v.4.r': 'Amina می‌گوید: یک نفر با عینک!', // nieuw, nalezen
    'v.5.t': 'یک نفر با عینک', // nieuw, nalezen
    'v.5.1': 'Jada، تو عینک داری!', // nieuw, nalezen
    'v.5.2': 'این عینک ایمنی است. من نبودم.', // nieuw, nalezen
    'v.5.3': 'فردا پیش دروازهٔ کلان بیا. ساعت ده.', // nieuw, nalezen
    'v.5.4': 'ساعت چند باید آنجا باشی؟', // nieuw, nalezen
    'v.5.a': 'ساعت دو.', // nieuw, nalezen
    'v.5.b': 'ساعت ده.', // nieuw, nalezen
    'v.5.c': 'ساعت دوازده.', // nieuw, nalezen
    'v.5.r': 'خوب. پس من همرایت می‌آیم.', // nieuw, nalezen
    'v.6.t': 'پیش دروازهٔ کلان', // nieuw, nalezen
    'v.6.1': 'ساعت ده است. هیچ کس را نمی‌بینم.', // nieuw, nalezen
    'v.6.2': 'شما اینجا چه می‌کنید؟', // nieuw, nalezen
    'v.6.3': 'اینجا یک قطی است. از توست؟', // nieuw, nalezen
    'v.6.a': 'نمی‌دانم. حالی می‌بینم.', // nieuw, nalezen
    'v.6.b': 'بلی، گرسنه هستم.', // nieuw, nalezen
    'v.6.c': 'نی، بیرون باران می‌بارد.', // nieuw, nalezen
    'v.6.r': 'ببین، نام تو سر قطی است!', // nieuw, nalezen
    'v.7.t': 'قطی', // nieuw, nalezen
    'v.7.1': 'قطی را باز کن!', // nieuw, nalezen
    'v.7.2': 'دستکش! مقبول است.', // nieuw, nalezen
    'v.7.3': 'درست برابر است؟', // nieuw, nalezen
    'v.7.a': 'بلی، فردا می‌آیند.', // nieuw, nalezen
    'v.7.b': 'نی، امروز جمعه است.', // nieuw, nalezen
    'v.7.c': 'بلی، بسیار خوب برابر است.', // nieuw, nalezen
    'v.7.r': 'بیخی برابر؟ پس کی اندازهٔ تو را می‌داند؟', // nieuw, nalezen
    'v.8.t': 'کی اندازهٔ مرا می‌داند؟', // nieuw, nalezen
    'v.8.1': 'Henk یک لست با همهٔ اندازه‌ها دارد.', // nieuw, nalezen
    'v.8.2': 'و Henk عینک دارد!', // nieuw, nalezen
    'v.8.3': 'اینه، می‌آید. از Henk چه پرسان می‌کنی؟', // nieuw, nalezen
    'v.8.a': 'Henk، تو هم نو آمده‌ای؟', // nieuw, nalezen
    'v.8.b': 'Henk، تو یادداشت‌ها را می‌نویسی؟', // nieuw, nalezen
    'v.8.c': 'Henk، بس کجاست؟', // nieuw, nalezen
    'v.8.r': 'فردا وقت بیا. باز همه چیز را قصه می‌کنم.', // nieuw, nalezen
    'v.9.t': 'قصهٔ Henk', // nieuw, nalezen
    'v.9.1': 'بلی، من یادداشت‌ها را می‌نویسم.', // nieuw, nalezen
    'v.9.2': 'سی سال پیش من اینجا نو بودم.', // nieuw, nalezen
    'v.9.3': 'هیچ کس همرایم گپ نمی‌زد. سخت بود.', // nieuw, nalezen
    'v.9.4': 'باز از یک همکار یادداشت گرفتم.', // nieuw, nalezen
    'v.9.a': 'چه خوب. تشکر، Henk.', // nieuw, nalezen
    'v.9.b': 'چه حیف. وقت ندارم.', // nieuw, nalezen
    'v.9.c': 'چه قیمت. نی، تشکر.', // nieuw, nalezen
    'v.9.r': 'فردا یک نفر نو می‌آید. همرایم کمک می‌کنی؟', // nieuw, nalezen
    'v.10.t': 'یادداشت تو', // nieuw, nalezen
    'v.10.1': 'امروز سارا شروع می‌کند. او نو است.', // nieuw, nalezen
    'v.10.2': 'این هم قلم آبی.', // nieuw, nalezen
    'v.10.3': 'امروز تو یادداشت را می‌نویسی؟', // nieuw, nalezen
    'v.10.a': 'ببخشید! فردا نمی‌توانم.', // nieuw, nalezen
    'v.10.b': 'احتیاط کن! زمین تر است.', // nieuw, nalezen
    'v.10.c': 'خوش آمدی! فردا طعام‌خانه را ببین.', // nieuw, nalezen
    'v.10.r': 'بسیار خوب! حالی تو یادداشت‌ها را می‌نویسی.', // nieuw, nalezen
  },
};

export default t;
