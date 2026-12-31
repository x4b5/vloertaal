import type { CultureTranslation } from '../culture/types';

/** "Het verhaal" in Arabic (src/content/verhaal.ts): the ten parts and the few texts of its screens. */
const t: CultureTranslation = {
  ui: {},
  gloss: {
    'v.u.titel': 'القصة', // nieuw, nalezen
    'v.u.deel': 'الجزء {n} من {m}', // nieuw, nalezen
    'v.u.vorige': 'في المرة الماضية', // nieuw, nalezen
    'v.u.morgen': 'غداً تستمر القصة.', // nieuw, nalezen
    'v.u.uit': 'انتهت القصة. أحسنت!', // nieuw, nalezen
    'v.u.schrijf': { m: 'ماذا تكتب؟', f: 'ماذا تكتبين؟' }, // nieuw, nalezen
    'v.1.t': 'الورقة الصغيرة', // nieuw, nalezen
    'v.1.1': 'صباح الخير! أهلاً بك في الفريق.', // nieuw, nalezen
    'v.1.2': 'هذه خزانتك، رقم سبعة.', // nieuw, nalezen
    'v.1.3': { m: 'أهلاً بك! انظر غداً في المقصف.', f: 'أهلاً بك! انظري غداً في المقصف.' }, // nieuw, nalezen
    'v.1.4': 'ورقة صغيرة؟ من كتب هذا؟', // nieuw, nalezen
    'v.1.a': 'لا أعرف.', // nieuw, nalezen
    'v.1.b': 'إلى الغد.', // nieuw, nalezen
    'v.1.c': 'لا، شكراً.', // nieuw, nalezen
    'v.1.r': 'يا للتشويق! غداً ننظر في المقصف.', // nieuw, nalezen
    'v.2.t': 'القهوة', // nieuw, nalezen
    'v.2.1': { m: 'انظر، هناك فنجان على الطاولة.', f: 'انظري، هناك فنجان على الطاولة.' }, // nieuw, nalezen
    'v.2.2': 'هذا لك. نهارك سعيد!', // nieuw, nalezen
    'v.2.3': 'هل هذه القهوة لك؟', // nieuw, nalezen
    'v.2.a': 'لا، اليوم الاثنين.', // nieuw, nalezen
    'v.2.b': 'نعم، هذه لي.', // nieuw, nalezen
    'v.2.c': 'نعم، سآتي غداً.', // nieuw, nalezen
    'v.2.r': 'القهوة ما زالت ساخنة. من كان هنا قبل قليل؟', // nieuw, nalezen
    'v.3.t': 'هل هو Bram؟', // nieuw, nalezen
    'v.3.1': 'أظن أنه Bram.', // nieuw, nalezen
    'v.3.2': 'أنا؟ لا، أنا لا أكتب أوراقاً أبداً.', // nieuw, nalezen
    'v.3.3': { m: 'انظر، شخص ما يكتب بقلم أزرق.', f: 'انظري، شخص ما يكتب بقلم أزرق.' }, // nieuw, nalezen
    'v.3.4': 'هل عندك قلم أزرق؟', // nieuw, nalezen
    'v.3.a': 'لا، قلمي أسود.', // nieuw, nalezen
    'v.3.b': 'لا، أذهب بالحافلة.', // nieuw, nalezen
    'v.3.c': 'نعم، حتى الساعة الخامسة.', // nieuw, nalezen
    'v.3.r': { m: 'انتظر! هناك قلم أزرق. لمن هو؟', f: 'انتظري! هناك قلم أزرق. لمن هو؟' }, // nieuw, nalezen
    'v.4.t': 'القلم الأزرق', // nieuw, nalezen
    'v.4.1': 'مهلاً، هذا قلمي!', // nieuw, nalezen
    'v.4.2': 'هل أنتِ من تكتب الأوراق يا Amina؟', // nieuw, nalezen
    'v.4.3': 'لا. شخص ما استعار قلمي.', // nieuw, nalezen
    'v.4.4': { m: 'ماذا تريد أن تسأل Amina؟', f: 'ماذا تريدين أن تسألي Amina؟' }, // nieuw, nalezen
    'v.4.a': 'متى الاستراحة؟', // nieuw, nalezen
    'v.4.b': 'أين المخرج؟', // nieuw, nalezen
    'v.4.c': 'من استعار قلمك؟', // nieuw, nalezen
    'v.4.r': 'Amina تقول: شخص يلبس نظارة!', // nieuw, nalezen
    'v.5.t': 'شخص يلبس نظارة', // nieuw, nalezen
    'v.5.1': 'Jada، أنتِ عندك نظارة!', // nieuw, nalezen
    'v.5.2': 'هذه نظارة واقية. لم أكن أنا.', // nieuw, nalezen
    'v.5.3': { m: 'تعال غداً إلى الباب الكبير. الساعة العاشرة.', f: 'تعالي غداً إلى الباب الكبير. الساعة العاشرة.' }, // nieuw, nalezen
    'v.5.4': { m: 'في أي ساعة يجب أن تكون هناك؟', f: 'في أي ساعة يجب أن تكوني هناك؟' }, // nieuw, nalezen
    'v.5.a': 'الساعة الثانية.', // nieuw, nalezen
    'v.5.b': 'الساعة العاشرة.', // nieuw, nalezen
    'v.5.c': 'الساعة الثانية عشرة.', // nieuw, nalezen
    'v.5.r': 'جيد. إذن سأذهب معك.', // nieuw, nalezen
    'v.6.t': 'عند الباب الكبير', // nieuw, nalezen
    'v.6.1': 'الساعة العاشرة. لا أرى أحداً.', // nieuw, nalezen
    'v.6.2': 'ماذا تفعلون هنا؟', // nieuw, nalezen
    'v.6.3': 'هنا صندوق. هل هو لك؟', // nieuw, nalezen
    'v.6.a': 'لا أعرف. سأنظر الآن.', // nieuw, nalezen
    'v.6.b': 'نعم، أشعر بالجوع.', // nieuw, nalezen
    'v.6.c': 'لا، المطر ينزل في الخارج.', // nieuw, nalezen
    'v.6.r': { m: 'انظر، اسمك على الصندوق!', f: 'انظري، اسمك على الصندوق!' }, // nieuw, nalezen
    'v.7.t': 'الصندوق', // nieuw, nalezen
    'v.7.1': { m: 'هيا، افتح الصندوق!', f: 'هيا، افتحي الصندوق!' }, // nieuw, nalezen
    'v.7.2': 'قفازات! إنها جميلة.', // nieuw, nalezen
    'v.7.3': 'هل مقاسها مناسب؟', // nieuw, nalezen
    'v.7.a': 'نعم، ستأتي غداً.', // nieuw, nalezen
    'v.7.b': 'لا، اليوم الجمعة.', // nieuw, nalezen
    'v.7.c': 'نعم، مقاسها مناسب جداً.', // nieuw, nalezen
    'v.7.r': 'مناسب تماماً؟ إذن من يعرف مقاسك؟', // nieuw, nalezen
    'v.8.t': 'من يعرف مقاسي؟', // nieuw, nalezen
    'v.8.1': 'عند Henk قائمة بكل المقاسات.', // nieuw, nalezen
    'v.8.2': 'و Henk يلبس نظارة!', // nieuw, nalezen
    'v.8.3': { m: 'ها هو قادم. ماذا تسأل Henk؟', f: 'ها هو قادم. ماذا تسألين Henk؟' }, // nieuw, nalezen
    'v.8.a': 'هل أنت جديد أيضاً يا Henk؟', // nieuw, nalezen
    'v.8.b': 'هل أنت من يكتب الأوراق يا Henk؟', // nieuw, nalezen
    'v.8.c': 'أين الحافلة يا Henk؟', // nieuw, nalezen
    'v.8.r': { m: 'تعال غداً مبكراً. عندها سأحكي كل شيء.', f: 'تعالي غداً مبكراً. عندها سأحكي كل شيء.' }, // nieuw, nalezen
    'v.9.t': 'قصة Henk', // nieuw, nalezen
    'v.9.1': 'نعم، أنا أكتب الأوراق.', // nieuw, nalezen
    'v.9.2': 'قبل ثلاثين سنة كنت أنا الجديد هنا.', // nieuw, nalezen
    'v.9.3': 'لم يتكلم معي أحد. كان ذلك صعباً.', // nieuw, nalezen
    'v.9.4': 'ثم وصلتني ورقة صغيرة من زميل.', // nieuw, nalezen
    'v.9.a': 'ما أجمل هذا. شكراً يا Henk.', // nieuw, nalezen
    'v.9.b': 'يا للأسف. ليس عندي وقت.', // nieuw, nalezen
    'v.9.c': 'هذا غالٍ. لا، شكراً.', // nieuw, nalezen
    'v.9.r': { m: 'غداً يأتي شخص جديد. هل تساعدني؟', f: 'غداً يأتي شخص جديد. هل تساعدينني؟' }, // nieuw, nalezen
    'v.10.t': 'ورقتك الصغيرة', // nieuw, nalezen
    'v.10.1': 'اليوم تبدأ سارة. هي جديدة.', // nieuw, nalezen
    'v.10.2': 'هذا هو القلم الأزرق.', // nieuw, nalezen
    'v.10.3': { m: 'هل تكتب الورقة اليوم؟', f: 'هل تكتبين الورقة اليوم؟' }, // nieuw, nalezen
    'v.10.a': { m: 'آسف! لا أستطيع غداً.', f: 'آسفة! لا أستطيع غداً.' }, // nieuw, nalezen
    'v.10.b': { m: 'انتبه! الأرض مبللة.', f: 'انتبهي! الأرض مبللة.' }, // nieuw, nalezen
    'v.10.c': { m: 'أهلاً بك! انظر غداً في المقصف.', f: 'أهلاً بك! انظري غداً في المقصف.' }, // nieuw, nalezen
    'v.10.r': { m: 'ممتاز! الآن أنت من يكتب الأوراق.', f: 'ممتاز! الآن أنتِ من تكتب الأوراق.' }, // nieuw, nalezen
  },
};

export default t;
