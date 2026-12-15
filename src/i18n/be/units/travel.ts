import type { Gloss } from '../types';

// The translations of the Belgian version of u.travel (src/content/taalBe/units/travel.ts), one
// object per help language. "// nieuw, nalezen": a new translation, not yet read by a native speaker.
// "// = <id>": the same text as the Dutch translation of that id (src/i18n), unchanged.

export const ar: Gloss = {
    "be.w.inchecken": "التذكرة", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "الاشتراك (تذكرة لمدة طويلة)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "البطاقة البنكية", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "تعويض التنقل إلى العمل (من صاحب العمل)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "أدفع في الحافلة ببطاقتي البنكية.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "لدي اشتراك للقطار.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "لا، بحافلة De Lijn. إنها تتوقف عند الباب.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "الحافلة والقطار وتكاليف السفر", // = c.transit
    "be.c.transit.b": { m: 'في فلاندرن تُركب حافلة أو ترام De Lijn، وقطار NMBS. في الحافلة لا يمكن الدفع نقداً: تُشترى التذكرة في التطبيق، أو يُدفع بالبطاقة البنكية في الحافلة. السفر إلى العمل كل يوم؟ عندها يكون الاشتراك (abonnement) غالباً أرخص. الذهاب إلى العمل بالقطار؟ عندها يدفع صاحب العمل جزءاً من اشتراك القطار. للحافلة أو الترام أو الدراجة، يعتمد ذلك على القطاع: الأفضل السؤال عن ذلك. معلومات عامة. لوضعك أنت: اسأل صاحب العمل أو النقابة أو justitiehuis (استشارة قانونية مجانية).', f: 'في فلاندرن تُركب حافلة أو ترام De Lijn، وقطار NMBS. في الحافلة لا يمكن الدفع نقداً: تُشترى التذكرة في التطبيق، أو يُدفع بالبطاقة البنكية في الحافلة. السفر إلى العمل كل يوم؟ عندها يكون الاشتراك (abonnement) غالباً أرخص. الذهاب إلى العمل بالقطار؟ عندها يدفع صاحب العمل جزءاً من اشتراك القطار. للحافلة أو الترام أو الدراجة، يعتمد ذلك على القطاع: الأفضل السؤال عن ذلك. معلومات عامة. لوضعك أنت: اسألي صاحب العمل أو النقابة أو justitiehuis (استشارة قانونية مجانية).', x: 'في فلاندرن تُركب حافلة أو ترام De Lijn، وقطار NMBS. في الحافلة لا يمكن الدفع نقداً: تُشترى التذكرة في التطبيق، أو يُدفع بالبطاقة البنكية في الحافلة. السفر إلى العمل كل يوم؟ عندها يكون الاشتراك (abonnement) غالباً أرخص. الذهاب إلى العمل بالقطار؟ عندها يدفع صاحب العمل جزءاً من اشتراك القطار. للحافلة أو الترام أو الدراجة، يعتمد ذلك على القطاع: الأفضل السؤال عن ذلك. معلومات عامة. للوضع الشخصي: يمكن سؤال صاحب العمل أو النقابة أو justitiehuis (استشارة قانونية مجانية).' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.p": "هل أحصل على مال لتكاليف سفري؟", // = c.transit.p
    "be.c.transit.s": { m: 'تذهب إلى العمل بالقطار كل يوم. زميل يحصل على مال لاشتراك القطار، وأنت لا. ماذا تفعل؟', f: 'تذهبين إلى العمل بالقطار كل يوم. زميل يحصل على مال لاشتراك القطار، وأنتِ لا. ماذا تفعلين؟', x: 'الذهاب إلى العمل بالقطار كل يوم. زميل يحصل على مال لاشتراك القطار، وهنا لا يأتي هذا المال. ما التصرف الصحيح؟' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o1": { m: 'اسأل صاحب العمل عن المال للقطار.', f: 'اسألي صاحب العمل عن المال للقطار.', x: 'سؤال صاحب العمل عن المال للقطار.' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": { m: "لا تقل شيئاً، لأنه على الأغلب ليس لك.", f: "لا تقولي شيئاً، لأنه على الأغلب ليس لك." }, // = c.transit.o2
    "be.c.transit.o3": { m: 'انتظر: فقط العمال بعقد طويل يحصلون عليه.', f: 'انتظري: فقط العمال بعقد طويل يحصلون عليه.', x: 'الانتظار: فقط العمال بعقد طويل يحصلون عليه.' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "للقطار، يجب على صاحب العمل دفع جزء من الاشتراك. لطرق السفر الأخرى، يعتمد ذلك على القطاع. السؤال عن ذلك أمر عادي.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const ti: Gloss = {
    "be.w.inchecken": "ትኬት", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "ኣባልነት ጉዕዞ (ንነዊሕ ግዜ ዝኸውን ትኬት)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "ካርድ ባንክ", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "ገንዘብ ጉዕዞ ናብ ስራሕ (ካብ ኣስራሒ)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "ኣብ ኣውቶቡስ ብካርድ ባንከይ እኸፍል።", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "ናይ ባቡር ኣባልነት ጉዕዞ ኣለኒ።", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "ኣይፋል፡ ብኣውቶቡስ De Lijn። ኣብ ማዕጾ ደው ትብል።", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "ኣውቶቡስ፡ ባቡርን ወጻኢ መጓዓዝያን", // = c.transit
    "be.c.transit.b": { m: 'ኣብ ፍላንደርስ ኣውቶቡስ ወይ ትራም ናይ De Lijn፡ ባቡር ድማ ናይ NMBS ትወስድ። ኣብ ኣውቶቡስ ብጥረ ገንዘብ ክትከፍል ኣይከኣልን፡ ኣብ ኣፕ ትኬት ግዛእ፡ ወይ ኣብ ኣውቶቡስ ብካርድ ባንክ ክፈል። መዓልቲ መዓልቲ ናብ ስራሕ ትጓዓዝ ዲኻ? ሽዑ ኣባልነት ጉዕዞ (abonnement) ብዙሕ ግዜ ሕሱር እዩ። ብባቡር ናብ ስራሕ ትኸይድ ዲኻ? ሽዑ ኣስራሒኻ ክፋል ናይ ኣባልነት ባቡር ይኸፍል። ንኣውቶቡስ፡ ትራም ወይ ብሽግለታ፡ ኣብ ዘርፍኻ ይምርኮስ፡ ሕተት። ሓፈሻዊ ሓበሬታ እዩ። ብዛዕባ ኩነታትካ፡ ንኣስራሒኻ፡ ንማሕበር ሰራሕተኛታት ወይ ንjustitiehuis (ናጻ ሕጋዊ ምኽሪ) ሕተት።', f: 'ኣብ ፍላንደርስ ኣውቶቡስ ወይ ትራም ናይ De Lijn፡ ባቡር ድማ ናይ NMBS ትወስዲ። ኣብ ኣውቶቡስ ብጥረ ገንዘብ ክትከፍሊ ኣይከኣልን፡ ኣብ ኣፕ ትኬት ግዝኢ፡ ወይ ኣብ ኣውቶቡስ ብካርድ ባንክ ክፈሊ። መዓልቲ መዓልቲ ናብ ስራሕ ትጓዓዚ ዲኺ? ሽዑ ኣባልነት ጉዕዞ (abonnement) ብዙሕ ግዜ ሕሱር እዩ። ብባቡር ናብ ስራሕ ትኸዲ ዲኺ? ሽዑ ኣስራሒኺ ክፋል ናይ ኣባልነት ባቡር ይኸፍል። ንኣውቶቡስ፡ ትራም ወይ ብሽግለታ፡ ኣብ ዘርፍኺ ይምርኮስ፡ ሕተቲ። ሓፈሻዊ ሓበሬታ እዩ። ብዛዕባ ኩነታትኪ፡ ንኣስራሒኺ፡ ንማሕበር ሰራሕተኛታት ወይ ንjustitiehuis (ናጻ ሕጋዊ ምኽሪ) ሕተቲ።', x: 'ኣብ ፍላንደርስ ኣውቶቡስ ወይ ትራም ናይ De Lijn፡ ባቡር ድማ ናይ NMBS ትወስዱ። ኣብ ኣውቶቡስ ብጥረ ገንዘብ ክትከፍሉ ኣይከኣልን፡ ኣብ ኣፕ ትኬት ግዝኡ፡ ወይ ኣብ ኣውቶቡስ ብካርድ ባንክ ክፈሉ። መዓልቲ መዓልቲ ናብ ስራሕ ትጓዓዙ ዲኹም? ሽዑ ኣባልነት ጉዕዞ (abonnement) ብዙሕ ግዜ ሕሱር እዩ። ብባቡር ናብ ስራሕ ትኸዱ ዲኹም? ሽዑ ኣስራሒኹም ክፋል ናይ ኣባልነት ባቡር ይኸፍል። ንኣውቶቡስ፡ ትራም ወይ ብሽግለታ፡ ኣብ ዘርፍኹም ይምርኮስ፡ ሕተቱ። ሓፈሻዊ ሓበሬታ እዩ። ብዛዕባ ኩነታትኩም፡ ንኣስራሒኹም፡ ንማሕበር ሰራሕተኛታት ወይ ንjustitiehuis (ናጻ ሕጋዊ ምኽሪ) ሕተቱ።' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.p": "ንወጻኢ መጓዓዝያይ ገንዘብ እረኽብ ድየ?", // = c.transit.p
    "be.c.transit.s": "መዓልቲ መዓልቲ ብባቡር ናብ ስራሕ ትኸዱ። ሓደ መሳርሕቲ ንኣባልነት ባቡሩ ገንዘብ ይረክብ፡ ንስኹም ግን ኣይትረኽቡን። እንታይ ትገብሩ?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": { m: 'ንኣስራሒኻ ብዛዕባ ገንዘብ ባቡር ሕተቶ።', f: 'ንኣስራሒኺ ብዛዕባ ገንዘብ ባቡር ሕተትዮ።', x: 'ንኣስራሒኹም ብዛዕባ ገንዘብ ባቡር ሕተትዎ።' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": { m: "ምናልባት ንዓኻ ስለ ዘይኮነ፡ ገለ ኣይትበል።", f: "ምናልባት ንዓኺ ስለ ዘይኮነ፡ ገለ ኣይትበሊ።", x: "ምናልባት ንዓኹም ስለ ዘይኮነ፡ ገለ ኣይትበሉ።" }, // = c.transit.o2
    "be.c.transit.o3": { m: 'ተጸበ፡ ነዊሕ ውዕል ዘለዎም ሰራሕተኛታት ጥራይ እዮም ዝረኽብዎ።', f: 'ተጸበዪ፡ ነዊሕ ውዕል ዘለዎም ሰራሕተኛታት ጥራይ እዮም ዝረኽብዎ።', x: 'ተጸበዩ፡ ነዊሕ ውዕል ዘለዎም ሰራሕተኛታት ጥራይ እዮም ዝረኽብዎ።' }, // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": 'ንባቡር፡ ኣስራሒ ክፋል ናይ ኣባልነት ክኸፍል ኣለዎ። ንካልእ መገዲ ጉዕዞ፡ ኣብ ዘርፍኹም ይምርኮስ። ብዛዕባኡ ምሕታት ልሙድ እዩ።', // nieuw, nalezen // nagelezen AI ronde 3
};

export const fa: Gloss = {
    "be.w.inchecken": "بلیت", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "آبونمان (بلیت برای مدت طولانی)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "کارت بانکی", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "پول رفت‌وآمد به کار (از طرف کارفرما)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "در اتوبوس با کارت بانکی‌ام پرداخت می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "آبونمان قطار دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "نه، با اتوبوس De Lijn. جلوی در نگه می‌دارد.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "اتوبوس، قطار و هزینهٔ رفت‌وآمد", // = c.transit
    "be.c.transit.b": "در فلاندر سوار اتوبوس یا ترام De Lijn و قطار NMBS می‌شوی. در اتوبوس نمی‌توانی نقدی پرداخت کنی: بلیت را در اپ بخر، یا در اتوبوس با کارت بانکی پرداخت کن. هر روز به سر کار می‌روی؟ آن وقت آبونمان (abonnement) اغلب ارزان‌تر است. با قطار به سر کار می‌روی؟ آن وقت کارفرما بخشی از آبونمان قطارت را می‌پردازد. برای اتوبوس، ترام یا دوچرخه، به رشتهٔ کاری‌ات بستگی دارد: درباره‌اش بپرس. اطلاعات کلی. برای وضعیت خودت: از کارفرما، اتحادیهٔ کارگری یا justitiehuis (مشاورهٔ حقوقی رایگان) بپرس.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    "be.c.transit.p": "برای هزینهٔ رفت‌وآمدم پول می‌گیرم؟", // = c.transit.p
    "be.c.transit.s": "هر روز با قطار سر کار می‌روی. یک همکار برای آبونمان قطارش پول می‌گیرد، تو نه. چه کار می‌کنی؟", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "از کارفرما دربارهٔ پول قطار بپرس.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "چیزی نگو، چون احتمالاً برای تو نیست.", // = c.transit.o2
    "be.c.transit.o3": "صبر کن: فقط کارگرانی با قرارداد طولانی آن را می‌گیرند.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "برای قطار، کارفرما باید بخشی از آبونمانت را بپردازد. برای راه‌های دیگر رفت‌وآمد، به رشتهٔ کاری‌ات بستگی دارد. پرسیدن درباره‌اش عادی است.", // nieuw, nalezen (AI-correctie 15 dec 2026)
};

export const prs: Gloss = {
    "be.w.inchecken": "تکت", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "اشتراک (تکت برای مدت طولانی)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "کارت بانکی", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "پول رفت‌وآمد به کار (از طرف کارفرما)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "در بس با کارت بانکی خود پرداخت می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "برای ریل اشتراک دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "نی، با بس De Lijn. پیش دروازه ایستاد می‌شود.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit": "بس، ریل و مصرف راه", // = c.transit
    "be.c.transit.b": "در فلاندر سوار بس یا ترام De Lijn و ریل NMBS می‌شوید. در بس نمی‌توانید نقد پرداخت کنید: تکت را در اپ بخرید، یا در بس با کارت بانکی پرداخت کنید. هر روز به کار می‌روید؟ آن وقت آبونمان (abonnement) اکثراً ارزان‌تر است. با ریل به کار می‌روید؟ آن وقت کارفرما بخشی از آبونمان ریل شما را می‌پردازد. برای بس، ترام یا بایسکل، به بخش کاری شما بستگی دارد: در این باره بپرسید. معلومات عمومی. برای وضعیت خود تان: از کارفرما، اتحادیهٔ کارگری یا justitiehuis (مشورهٔ حقوقی رایگان) بپرسید.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "برای مصرف راه خود پول می‌گیرم؟", // = c.transit.p
    "be.c.transit.s": "هر روز با ریل به کار می‌روید. یک همکار برای آبونمان ریلش پول می‌گیرد، شما نه. چه می‌کنید؟", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "از کارفرما در بارهٔ پول ریل بپرسید.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o2": "چیزی نگویید، چون شاید برای شما نیست.", // = c.transit.o2
    "be.c.transit.o3": "صبر کنید: تنها کارگرانی با قرارداد طولانی آن را می‌گیرند.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.w": "برای ریل، کارفرما باید بخشی از آبونمان شما را بپردازد. برای راه‌های دیگر رفت‌وآمد، به بخش کاری شما بستگی دارد. پرسیدن در این باره عادی است.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const uk: Gloss = {
    "be.w.inchecken": "квиток", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "проїзний (абонемент)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "банківська картка", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "компенсація проїзду на роботу (від роботодавця)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "В автобусі я плачу своєю банківською карткою.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "У мене є проїзний на поїзд.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Ні, автобусом De Lijn. Він зупиняється біля дверей.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Автобус, поїзд і витрати на дорогу", // = c.transit
    "be.c.transit.b": "У Фландрії ти їздиш автобусом або трамваєм De Lijn і поїздом NMBS. В автобусі не можна платити готівкою: купи квиток у застосунку або заплати банківською карткою в автобусі. Їздиш на роботу щодня? Тоді проїзний (abonnement) часто дешевший. Їздиш на роботу поїздом? Тоді роботодавець оплачує частину твого проїзного на поїзд. Щодо автобуса, трамвая чи велосипеда — це залежить від твоєї галузі: запитай про це. Це загальна інформація. Щодо твоєї ситуації запитай роботодавця, профспілку або justitiehuis (безкоштовна юридична порада).", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.p": "Я отримую гроші за дорогу?", // = c.transit.p
    "be.c.transit.s": "Ти щодня їздиш на роботу поїздом. Колега отримує гроші за проїзний на поїзд, а ти ні. Що ти зробиш?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Запитаєш роботодавця про гроші за поїзд.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Нічого не скажеш, бо це, мабуть, не для тебе.", // = c.transit.o2
    "be.c.transit.o3": "Чекатимеш: це отримують тільки працівники з довгим договором.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "За поїзд роботодавець мусить оплатити частину твого проїзного. Щодо інших способів доїзду — це залежить від галузі. Запитати про це — нормально.", // nieuw, nalezen // nagelezen AI ronde 3
};

export const tr: Gloss = {
    "be.w.inchecken": "bilet", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "abonman (uzun süreli bilet)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "banka kartı", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "işe gidiş geliş ödeneği (işverenden)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "Otobüste banka kartımla ödüyorum.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Tren abonmanım var.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Hayır, De Lijn otobüsüyle. Kapının önünde duruyor.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Otobüs, tren ve yol masrafları", // = c.transit
    "be.c.transit.b": "Flandra’da De Lijn’in otobüsüne veya tramvayına ve NMBS’nin trenine binersin. Otobüste nakit ödeyemezsin: bileti uygulamadan al ya da otobüste banka kartınla öde. Her gün işe mi gidiyorsun? O zaman abonman (abonnement) çoğu zaman daha ucuzdur. İşe trenle mi gidiyorsun? O zaman işveren tren abonmanının bir kısmını öder. Otobüs, tramvay veya bisiklet için bu sektörüne bağlıdır: bunu sor. Genel bilgi. Kendi durumun için işverenine, sendikaya veya justitiehuis’e (ücretsiz hukuki danışmanlık) sor.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Yol masraflarım için para alıyor muyum?", // = c.transit.p
    "be.c.transit.s": "Her gün işe trenle gidiyorsun. Bir iş arkadaşın tren abonmanı için para alıyor, sen almıyorsun. Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "İşverene tren parasını sorarsın.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Muhtemelen senin için olmadığından hiçbir şey söylemezsin.", // = c.transit.o2
    "be.c.transit.o3": "Beklersin: bunu sadece uzun sözleşmesi olanlar alır.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Tren için işveren abonmanının bir kısmını ödemek zorundadır. Diğer yolculuk şekilleri için bu sektörüne bağlıdır. Bunu sormak normaldir.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const pl: Gloss = {
    "be.w.inchecken": "bilet", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "bilet okresowy (abonament)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "karta bankowa", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "zwrot kosztów dojazdu do pracy (od pracodawcy)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "W autobusie płacę kartą bankową.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Mam bilet okresowy na pociąg.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Nie, autobusem De Lijn. Zatrzymuje się pod drzwiami.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Autobus, pociąg i koszty dojazdu", // = c.transit
    "be.c.transit.b": "We Flandrii jeździsz autobusem albo tramwajem De Lijn i pociągiem NMBS. W autobusie nie zapłacisz gotówką: kup bilet w aplikacji albo zapłać kartą bankową w autobusie. Jeździsz do pracy codziennie? Wtedy bilet okresowy (abonnement) jest często tańszy. Jeździsz do pracy pociągiem? Wtedy pracodawca płaci część twojego biletu okresowego na pociąg. Przy autobusie, tramwaju albo rowerze zależy to od twojej branży: zapytaj o to. To ogólne informacje. W twojej sytuacji zapytaj pracodawcę, związek zawodowy albo justitiehuis (bezpłatna porada prawna).", // nieuw, nalezen (AI-correctie 15 dec 2026)
    "be.c.transit.p": "Czy dostanę pieniądze za dojazd?", // = c.transit.p
    "be.c.transit.s": "Codziennie jeździsz do pracy pociągiem. Kolega dostaje pieniądze na bilet okresowy, a ty nie. Co robisz?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Pytasz pracodawcę o pieniądze na pociąg.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Nic nie mówisz, bo to pewnie nie dla ciebie.", // = c.transit.o2
    "be.c.transit.o3": "Czekasz: dostają to tylko pracownicy z długą umową.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Za pociąg pracodawca musi zapłacić część twojego biletu okresowego. Przy innych sposobach dojazdu zależy to od branży. Pytanie o to jest normalne.", // nieuw, nalezen (AI-correctie 15 dec 2026)
};

export const ro: Gloss = {
    "be.w.inchecken": "biletul", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "abonamentul", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "cardul bancar", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "banii pentru drumul la muncă (de la angajator)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "În autobuz plătesc cu cardul bancar.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Am abonament la tren.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Nu, cu autobuzul De Lijn. Oprește la ușă.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Autobuz, tren și costuri de drum", // = c.transit
    "be.c.transit.b": "În Flandra iei autobuzul sau tramvaiul De Lijn și trenul NMBS. În autobuz nu poți plăti cash: cumpără biletul din aplicație sau plătește cu cardul bancar în autobuz. Mergi la muncă în fiecare zi? Atunci un abonament (abonnement) e des mai ieftin. Mergi la muncă cu trenul? Atunci angajatorul plătește o parte din abonamentul tău de tren. Pentru autobuz, tramvai sau bicicletă, depinde de sectorul tău: întreabă. Informații generale. Pentru situația ta: întreabă angajatorul, sindicatul sau justitiehuis (sfat juridic gratuit).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Primesc bani pentru drum?", // = c.transit.p
    "be.c.transit.s": "Mergi la muncă în fiecare zi cu trenul. Un coleg primește bani pentru abonamentul de tren, tu nu. Ce faci?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Îl întrebi pe angajator de banii pentru tren.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Nu spui nimic, pentru că probabil nu e pentru tine.", // = c.transit.o2
    "be.c.transit.o3": "Aștepți: doar cei cu contract lung primesc banii.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Pentru tren, angajatorul trebuie să plătească o parte din abonament. Pentru alte feluri de a călători, depinde de sector. E normal să întrebi.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const bg: Gloss = {
    "be.w.inchecken": "билетът", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "абонаментът (карта за дълъг период)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "банковата карта", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "парите за пътя до работата (от работодателя)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "В автобуса плащам с банковата си карта.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Имам абонамент за влака.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Не, с автобуса на De Lijn. Спира пред вратата.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Автобус, влак и пътни разходи", // = c.transit
    "be.c.transit.b": "Във Фландрия се возиш на автобус или трамвай на De Lijn и на влак на NMBS. В автобуса не може да платиш в брой: купи билет в приложението или плати с банкова карта в автобуса. Пътуваш до работа всеки ден? Тогава абонаментът (abonnement) често е по-евтин. Пътуваш до работа с влак? Тогава работодателят плаща част от абонамента ти за влака. За автобус, трамвай или колело зависи от сектора ти: попитай. Това е обща информация. За твоя случай питай работодателя, синдиката или justitiehuis (безплатен правен съвет).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Получавам ли пари за пътните разходи?", // = c.transit.p
    "be.c.transit.s": "Всеки ден пътуваш до работа с влак. Колега получава пари за абонамента си за влака, а ти не. Какво правиш?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Питаш работодателя за парите за влака.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Не казваш нищо, защото сигурно не е за теб.", // = c.transit.o2
    "be.c.transit.o3": "Чакаш: получават го само работниците с дълъг договор.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "За влака работодателят трябва да плати част от абонамента ти. За другите начини на пътуване зависи от сектора. Нормално е да попиташ.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const es: Gloss = {
    "be.w.inchecken": "el billete", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "el abono (un billete para un periodo)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "la tarjeta bancaria", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "el dinero para el viaje al trabajo (de tu empresa)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "En el autobús pago con mi tarjeta bancaria.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Tengo un abono de tren.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "No, en el autobús de De Lijn. Para en la puerta.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Autobús, tren y gastos de viaje", // = c.transit
    "be.c.transit.b": "En Flandes coges el autobús o el tranvía de De Lijn, y el tren de la NMBS. En el autobús no puedes pagar en efectivo: compra el billete en la app, o paga con tu tarjeta bancaria en el autobús. ¿Vas al trabajo cada día? Entonces un abono (abonnement) muchas veces sale más barato. ¿Vas al trabajo en tren? Entonces tu empresa paga una parte de tu abono de tren. Para el autobús, el tranvía o la bici, depende de tu sector: pregunta. Es información general. Para tu situación: pregunta a tu empresa, al sindicato o al justitiehuis (consejo legal gratis).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "¿Recibo una compensación por mis gastos de viaje?", // = c.transit.p
    "be.c.transit.s": "Vas al trabajo en tren cada día. Un compañero recibe dinero para su abono de tren, tú no. ¿Qué haces?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Preguntas a tu empresa por el dinero del tren.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "No dices nada, porque seguramente no es para ti.", // = c.transit.o2
    "be.c.transit.o3": "Esperas: solo lo reciben los que tienen un contrato largo.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Para el tren, la empresa tiene que pagar una parte de tu abono. Para otras formas de viajar, depende de tu sector. Preguntar por ello es normal.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const pt: Gloss = {
    "be.w.inchecken": "o bilhete", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "o passe (assinatura)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "o cartão bancário", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "o dinheiro para a viagem para o trabalho (do empregador)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "No autocarro pago com o meu cartão bancário.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Tenho um passe de comboio.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Não, no autocarro da De Lijn. Para à porta.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Autocarro, comboio e custos de viagem", // = c.transit
    "be.c.transit.b": "Na Flandres apanhas o autocarro ou o elétrico da De Lijn, e o comboio da NMBS. No autocarro não podes pagar em dinheiro: compra o bilhete na app, ou paga com o cartão bancário no autocarro. Vais trabalhar todos os dias? Então um passe (abonnement) é muitas vezes mais barato. Vais trabalhar de comboio? Então o teu empregador paga uma parte do teu passe de comboio. Para o autocarro, o elétrico ou a bicicleta, depende do teu setor: pergunta. Informação geral. Para a tua situação: pergunta ao teu empregador, ao sindicato ou ao justitiehuis (conselho jurídico grátis).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Recebo dinheiro pelos meus custos de viagem?", // = c.transit.p
    "be.c.transit.s": "Vais trabalhar de comboio todos os dias. Um colega recebe dinheiro para o passe de comboio, tu não. O que fazes?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Perguntas ao empregador pelo dinheiro do comboio.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Não dizes nada, porque provavelmente não é para ti.", // = c.transit.o2
    "be.c.transit.o3": "Esperas: só o recebem os trabalhadores com contrato longo.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Para o comboio, o empregador tem de pagar uma parte do teu passe. Para outras formas de viajar, depende do teu setor. Perguntar é normal.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const fr: Gloss = {
    "be.w.inchecken": "le ticket", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "l’abonnement", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "la carte bancaire", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "l’indemnité pour le trajet domicile-travail (de l’employeur)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "Dans le bus, je paie avec ma carte bancaire.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "J’ai un abonnement de train.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Non, en bus De Lijn. Il s’arrête devant la porte.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Bus, train et frais de trajet", // = c.transit
    "be.c.transit.b": "En Flandre, tu prends le bus ou le tram De Lijn, et le train de la NMBS (SNCB). Dans le bus, tu ne peux pas payer en espèces : achète un ticket dans l’appli, ou paie par carte bancaire dans le bus. Tu vas au travail tous les jours ? Alors un abonnement est souvent moins cher. Tu vas au travail en train ? Alors ton employeur paie une partie de ton abonnement de train. Pour le bus, le tram ou le vélo, ça dépend de ton secteur : renseigne-toi. Informations générales. Pour ta situation : demande à ton employeur, au syndicat ou au justitiehuis (maison de justice : conseil juridique gratuit).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Est-ce que mes frais de trajet sont remboursés ?", // = c.transit.p
    "be.c.transit.s": "Tu vas au travail en train tous les jours. Un collègue reçoit de l’argent pour son abonnement de train, toi non. Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Demande à ton employeur l’argent pour le train.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Ne dis rien, parce que ce n’est sûrement pas pour toi.", // = c.transit.o2
    "be.c.transit.o3": "Attends : seuls ceux qui ont un long contrat la reçoivent.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Pour le train, l’employeur doit payer une partie de ton abonnement. Pour les autres façons de voyager, ça dépend de ton secteur. C’est normal de poser la question.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const de: Gloss = {
    "be.w.inchecken": "das Ticket", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "das Abo (die Zeitkarte)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "die Bankkarte", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "das Fahrgeld für den Weg zur Arbeit (vom Arbeitgeber)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "Im Bus zahle ich mit meiner Bankkarte.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Ich habe ein Zug-Abo.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Nein, mit dem Bus von De Lijn. Der hält vor der Tür.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Bus, Bahn und Fahrtkosten", // = c.transit
    "be.c.transit.b": "In Flandern fährst du mit Bus oder Straßenbahn von De Lijn und mit dem Zug der NMBS. Im Bus kannst du nicht bar zahlen: Kauf ein Ticket in der App oder zahl im Bus mit deiner Bankkarte. Fährst du jeden Tag zur Arbeit? Dann ist ein Abo (abonnement) oft billiger. Fährst du mit dem Zug zur Arbeit? Dann zahlt dein Arbeitgeber einen Teil deines Zug-Abos. Bei Bus, Straßenbahn oder Fahrrad hängt es von deiner Branche ab: Frag danach. Allgemeine Informationen. Für deine Situation: Frag deinen Arbeitgeber, die Gewerkschaft oder das Justitiehuis (kostenlose Rechtsberatung).", // nieuw, nalezen (AI-correctie 15 dec 2026)
    "be.c.transit.p": "Bekomme ich Geld für meine Fahrtkosten?", // = c.transit.p
    "be.c.transit.s": "Du fährst jeden Tag mit dem Zug zur Arbeit. Ein Kollege bekommt Geld für sein Zug-Abo, du nicht. Was machst du?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Frag den Arbeitgeber nach dem Geld für den Zug.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.o2": "Sag nichts, das ist wahrscheinlich nicht für dich.", // = c.transit.o2
    "be.c.transit.o3": "Warte: Nur wer einen langen Vertrag hat, bekommt es.", // nieuw, nalezen // nagelezen AI ronde 3
    "be.c.transit.w": "Beim Zug muss der Arbeitgeber einen Teil deines Abos bezahlen. Bei anderen Wegen zur Arbeit hängt es von deiner Branche ab. Danach zu fragen ist normal.", // nieuw, nalezen (AI-correctie 15 dec 2026)
};

/** Somali (so): to be translated, like `de` above. */
export const so: Gloss = {
    "be.w.inchecken": "tigidhka", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.uitchecken": "tigidhka muddada ah (abonnement)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.bankpas": "kaarka bangiga", // nieuw, nalezen // nagelezen AI 15 dec
    "be.w.reiskosten": "lacagta safarka shaqada (oo uu bixiyo loo-shaqeeyahaagu)", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.1": "Baska waxaan ku bixiyaa kaarka bangigayga.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.s.transit.2": "Waxaan haystaa tigidh tareen oo muddo ah.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.a": "Maya, baska De Lijn. Albaabka hortiisa ayuu ku istaagaa.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit": "Bas, tareen iyo kharashka safarka", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.b": "Flanders waxaad raacdaa baska ama taraamka De Lijn, iyo tareenka NMBS. Baska lacag caddaan ah kuma bixin kartid: tigidh ka iibso app-ka, ama baska gudihiisa ku bixi kaarka bangigaaga. Ma maalin kasta ayaad u safartaa shaqada? Markaas tigidh muddo ah (abonnement) inta badan wuu ka jaban yahay. Ma tareen ayaad ku tagtaa shaqada? Markaas loo-shaqeeyahaagu wuxuu bixiyaa qayb ka mid ah tigidhkaaga tareenka ee muddada ah. Baska, taraamka ama baaskiilka, waxay ku xiran tahay qaybta shaqadaada (sector): wax ka weydii. Macluumaad guud. Xaaladdaada gaarka ah: weydii loo-shaqeeyahaaga, ururka shaqaalaha ama justitiehuis (talo sharci oo bilaash ah).", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.p": "Ma helayaa lacag kharashka safarkayga ah?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.s": "Maalin kasta tareen ayaad ku tagtaa shaqada. Saaxiib shaqo ayaa lacag u hela tigidhkiisa tareenka ee muddada ah, adiguse ma helid. Maxaad samaynaysaa?", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o1": "Weydii loo-shaqeeyahaaga lacagta tareenka.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o2": "Waxba ha odhan, maxaa yeelay malaha adiga laguuma talagelin.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.o3": "Sug: shaqaalaha qandaraas dheer haysta oo keliya ayaa hela.", // nieuw, nalezen // nagelezen AI 15 dec
    "be.c.transit.w": "Tareenka, loo-shaqeeyuhu waa inuu bixiyaa qayb ka mid ah tigidhkaaga muddada ah. Siyaabaha kale ee safarka, waxay ku xiran tahay qaybta shaqadaada. In wax laga weydiiyo waa caadi.", // nieuw, nalezen // nagelezen AI 15 dec
};
