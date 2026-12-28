import type { HelpLanguageSource } from './types';

const lang: HelpLanguageSource = {
  code: 'fa',
  name: 'Persian (Iran)',
  nativeName: 'فارسی',
  dir: 'rtl',
  reviewed: false,
  ui: {
    theme: 'ظاهر',
    themeAuto: 'خودکار',
    themeSand: 'ماسه', // nieuw, nalezen // nagelezen AI 28 nov
    themeHarbour: 'بندر', // nieuw, nalezen // nagelezen AI 28 nov
    themeWorkwear: 'لباس کار', // nieuw, nalezen // nagelezen AI 28 nov
    themeDark: 'تیره',
    voice: 'صدای گوینده هلندی', // nieuw, nalezen (19 dec 2026: 'Geluid' en 'Stem' heetten allebei 'geluid')
    voiceAuto: 'خودکار',
    voiceHint: 'برای شنیدن 🔊 را بزنید. صداهای Vloertaal روی هر گوشی یکسان است؛ صداهای دیگر از گوشی خودتان می‌آیند.',
    voiceNone: 'این دستگاه صدای هلندی ندارد. می\u200cتوانید آن را در تنظیمات گوشی (تبدیل متن به گفتار) اضافه کنید.',
    appTagline: 'هلندی برای محیط کار',
    chooseLanguage: 'زبان خود را انتخاب کنید',
    englishOnly: 'فقط انگلیسی',
    beta: 'ترجمه هنوز بررسی نشده است', // nieuw, nalezen // nagelezen AI 28 nov
    dayStreak: 'روز پشت سر هم',
    streakStarted: 'روزهای پشت سر همِ شما شروع شد! فردا برگردید.',
    streakGrew: '{n} روز پشت سر هم! ادامه بدهید.',
    start: 'شروع',
    practice: 'دوباره تمرین کنید',
    locked: 'اول درس قبلی را تمام کنید',
    newWord: 'کلمهٔ جدید',
    tapToHear: 'برای شنیدن ضربه بزنید',
    sayItAloud: 'آن را بلند بگویید.', // nieuw, nalezen // nagelezen AI 28 nov
    speakSayInDutch: 'آن را به هلندی بگویید.', // nieuw, nalezen // nagelezen AI 15 dec
    sayItQuietly: 'آن را آرام بگویید، یا در ذهن‌تان.', // nieuw, nalezen // nagelezen AI 28 nov
    whatDoesThisMean: 'این یعنی چه؟',
    snapQuestion: 'متوجه شدید؟', // nieuw, nalezen // nagelezen AI 28 nov
    snapYes: 'بله، باشه.', // nieuw, nalezen // nagelezen AI 28 nov
    snapGoodAsk: 'خوب است که می‌پرسید!', // nieuw, nalezen // nagelezen AI 28 nov
    snapRight: 'درست فهمیدید!', // nieuw, nalezen // nagelezen AI 28 nov
    snapAskBetter: 'دیدید؟ پرسیدن بهتر بود.', // nieuw, nalezen // nagelezen AI 28 nov
    whichOneIs: 'کدام یک «{word}» است؟',
    mixLesson: 'مرور ترکیبی',
    whatDoYouHear: 'چه می‌شنوید؟',
    buildSentence: 'این جمله را به هلندی بسازید',
    typeWhatYouHear: 'چیزی را که می‌شنوید بنویسید',
    check: 'بررسی',
    continue: 'ادامه',
    correct: 'آفرین!',
    almost: 'درست است، ولی به املا دقت کنید',
    incorrect: 'نه کاملاً',
    correctAnswer: 'پاسخ درست',
    rightAnswerIs: 'پاسخ درست این است:', // nieuw, nalezen // nagelezen AI 28 nov
    bestAnswerIs: 'بهترین پاسخ این است:', // nieuw, nalezen // nagelezen AI 28 nov
    yourAnswer: 'پاسخ شما',
    inARow: '{n} پشت سر هم',
    cantListen: 'الان نمی‌توانم گوش بدهم',
    learnWriting: 'می‌خواهم نوشتن را هم یاد بگیرم',
    learnWritingHint: 'روشن: کلمه‌هایی را که می‌شنوید با حروف بنویسید. خاموش: کلمهٔ نوشته‌شده‌ای را که می‌شنوید انتخاب کنید.',
    tagRepeat: 'دوباره',
    readAloud: 'بلند بخوانید',
    lessonComplete: 'درس تمام شد!',
    phrasebook: 'جمله‌های اضطراری',
    phrasebookHint: 'روی یک جمله ضربه بزنید تا آن را بشنوید. می‌توانید صفحه را به همکارتان هم نشان بدهید.',
    whoToCall: 'مشکل در کار؟ چه کسی کمک می‌کند',
    who112: 'اورژانس: خطر جانی، آتش‌سوزی یا جرمی که همین حالا رخ می‌دهد.',
    whoLegal: 'مشاورهٔ رایگان دربارهٔ قرارداد، حقوق یا اخراج.',
    whoInspection: 'گزارش کار ناامن، حقوق خیلی کم یا استثمار. می‌توانید ناشناس بمانید.',
    whoFairwork: 'در کار از شما سوءاستفاده می‌شود، یا فکر می‌کنید این‌طور است.',
    who113: 'به پایان دادن به زندگی‌تان فکر می‌کنید، یا نگران کسی هستید. رایگان، شب و روز.', // nieuw, nalezen // nagelezen AI 28 nov
    whoVeiligThuis: 'خشونت یا بدرفتاری در خانه، علیه شما یا کس دیگری. رایگان، بدون گفتن نام هم می‌شود.', // nieuw, nalezen // nagelezen AI 28 nov
    settings: 'تنظیمات',
    helpLanguage: 'زبان کمکی',
    resetProgress: 'پاک کردن پیشرفت من',
    resetConfirm: 'همهٔ پیشرفت روی این دستگاه پاک شود؟',
    audioUnavailable: 'صدا روی این دستگاه در دسترس نیست.',
    slow: 'آهسته',
    completeChat: 'گفتگو را کامل کنید',
    meaning: 'معنی',
    navRoute: 'درس‌ها',
    navWords: 'کمک',
    rightFirstTime: 'درست در بار اول',
    newWords: 'کلمه‌های جدید',
    wordsLearnedN: '{n} کلمه یاد گرفتید',
    practiseMistakes: 'تمرین اشتباه‌ها · {n} تا مانده',
    quitHint: 'پاسخ\u200cهایتان در این درس ذخیره نمی\u200cشود.',
    keepGoing: 'ادامه بدهید',
    stopLesson: 'توقف درس',
    stopToets: 'توقف آزمون', // nieuw, nalezen
    toetsQuitHint: 'پاسخ\u200cهایتان در این آزمون ذخیره نمی\u200cشود.', // nieuw, nalezen
    fullVersion: 'نسخهٔ کامل',
    unlockFull: 'باز کردن نسخهٔ کامل',
    unlockHint: 'با کد همهٔ درس‌ها باز می‌شوند. کد رایگان است. هنوز کد ندارید؟ از معلم یا مربی‌تان بپرسید، یا به ما ایمیل بزنید:',
    codeNotFull: 'این کد نسخهٔ کامل را باز نمی‌کند. کد جدید بخواهید.',
    password: 'کد',
    enterPassword: 'کد را وارد کنید',
    wrongPassword: 'کد درست نیست. دوباره امتحان کنید.',
    unlock: 'باز کنید',
    sector: 'کار شما',
    chooseSector: 'در کدام بخش کاری کار می‌کنید؟', // nieuw, nalezen
    // nagelezen (2e lezing) (land: Nederland of België)
    countryTitle: 'در کدام کشور کار می‌کنید؟',
    countryHint: 'کلمات و نکته‌های همان کشور را می‌بینید.', // nieuw, nalezen (taal: woorden en tips, 9 nov 2026) // nagelezen AI 28 nov
    onePhoneTitle: 'آنچه یاد می‌گیرید فقط روی همین گوشی است.', // nieuw, nalezen (één telefoon, 20 nov 2026) // nagelezen AI 28 nov
    onePhoneText: 'همیشه از همین گوشی استفاده کنید.', // nieuw, nalezen (één telefoon, 20 nov 2026) // nagelezen AI 28 nov
    countryNl: 'هلند',
    countryBe: 'بلژیک (فلاندر)',
    tipsNote: 'این نکته‌ها درباره کار در هلند است. اطلاعات کلی است، نه مشاوره حقوقی.',
    sectorHint: 'درس‌های کار شما زود می‌آیند. بعداً می‌توانید این را در تنظیمات عوض کنید.',
    otherSectors: 'کارهای دیگر',
    reviewToday: 'مرور امروز',
    reviewTodayN: 'کلمه‌ها برای تمرین دوباره: {n} · چند دقیقه',
    notSureYet: 'هنوز نمی‌دانم',
    lifeChoice: 'برای زندگی روزمره یاد می‌گیرم', // nieuw, nalezen
    homeTitle: 'کجا زندگی می‌کنید؟',
    homeHint: 'درس‌های خانه، درمان و پول برای همان جا را می‌بینید.', // nieuw, nalezen
    borderNote: 'شما در یک کشور زندگی و در کشور دیگری کار می‌کنید. این موضوع شاید برای شما فرق داشته باشد. از GrensInfoPunt مشاورهٔ رایگان بگیرید.', // nieuw, nalezen
    sectorLogistics: 'انبار و لجستیک',
    sectorConstruction: 'ساختمان‌سازی',
    sectorProduction: 'تولید',
    sectorCare: 'مراقبت و پرستاری',
    sectorHospitality: 'رستوران و کافه', // nieuw, nalezen // nagelezen AI 15 dec
    sectorRetail: 'فروشگاه و سوپرمارکت', // nieuw, nalezen // nagelezen AI 28 nov
    sectorCleaning: 'نظافت',
    sectorHorticulture: 'باغبانی و گلخانه', // nagelezen (2e lezing)
    sectorTechnical: 'کارهای فنی', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    sectorGarage: 'تعمیرگاه خودرو', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    sound: 'پخش صدا', // nieuw, nalezen (19 dec 2026: 'Geluid' en 'Stem' heetten allebei 'geluid')
    soundOn: 'صدا روشن',
    withoutSound: 'بدون صدا',
    quietHint: 'بدون صدا، درس‌ها سؤال شنیداری ندارند و هیچ چیز خودکار پخش نمی‌شود. برای شنیدن یک کلمه 🔊 را بزنید، مثلاً با هدفون.',
    soundOffToast: 'بدون صدا. می‌توانید صدا را در تنظیمات روشن کنید.',
    soundOffLesson: 'بدون صدا، فقط در این درس.', // nieuw, nalezen
    noInternetSound: 'اینترنت نیست: صدا الان کار نمی‌کند.', // nieuw, nalezen // nagelezen AI 28 nov
    stillToDo: 'امروز هنوز مانده',
    streakStopped: 'روزهای پشت سر همِ شما بعد از {n} روز قطع شد. امروز دوباره شروع کنید.',
    recordN: 'بهترین رکورد شما: {n} روز',
    welcomeBack: 'خوش برگشتی!', // nieuw, nalezen
    welcomeBackLine: 'خوشحالیم که دوباره آمدی. چیزهایی که یاد گرفتی از دست نرفته‌اند.', // nieuw, nalezen
    workWeek: 'هفتهٔ کاری شما',
    freeDaysN: 'روزهای آزاد: {n}. اگر یک روز جا بیندازید، روزهای پشت سر همِ شما قطع نمی‌شود.',
    restDay: 'روز آزاد',
    tier3: '۳ روز پشت سر هم',
    tier7: '۱ هفته پشت سر هم',
    tier14: '۲ هفته پشت سر هم',
    tier30: '۱ ماه پشت سر هم',
    reviewDone: 'برای امروز تمام شد',
    tomorrowN: 'فردا: {n} کلمه',
    firstWordsTomorrow: 'فردا اولین کلمه‌های شما برمی‌گردند',
    extraRound: 'یک دور اضافه',
    reviewFirstHint: 'اول مرور کنید. این‌طور بیشتر یادتان می‌ماند.', // nieuw, nalezen // nagelezen AI 28 nov
    wordsStrongerN: '{n} کلمه قوی‌تر',
    noMistakes: 'بدون اشتباه',
    nextUp: 'بعدی',
    installTitle: 'Vloertaal را روی صفحهٔ اصلی بگذارید',
    installHint: 'آن‌وقت مثل یک برنامه باز می‌شود، حتی بدون اینترنت.',
    installAdd: 'افزودن به صفحهٔ اصلی',
    iosStep1: 'روی «اشتراک‌گذاری» بزنید',
    iosStep2: 'روی «افزودن به صفحهٔ اصلی» بزنید',
    iosStep3: 'تمام!',
    backupTitle: 'پیشرفت خود را نگه دارید',
    backupHint: 'پیشرفت شما فقط روی همین گوشی است. آن را به شکل فایل ذخیره کنید، مثلاً برای گوشی جدید.',
    backupSave: 'دانلود',
    backupLoad: 'برگرداندن',
    backupBad: 'این فایل Vloertaal نیست.',
    backupAsk: 'می‌خواهید این فایل را به پیشرفت خود اضافه کنید، یا پیشرفت خود را با آن عوض کنید؟', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    backupMerge: 'با هم جمع کنید',
    backupReplace: 'عوض کنید',
    backupBack: 'پیشرفت شما برگشت.',
    backupNothingNew: 'چیز تازه‌ای نبود: این از قبل روی گوشی شما بود.',
    cancel: 'لغو',
    myWordsTitle: 'کلمه‌های من', // nieuw, nalezen
    myWordsEmpty: 'بعد از اولین درس، کلمه‌های شما اینجا هستند.', // nieuw, nalezen
    wordNew: 'تازه', // nieuw, nalezen
    wordAlmost: 'تقریباً', // nieuw, nalezen
    wordSure: 'مطمئن', // nieuw, nalezen
    remindTitle: 'هر روز به من یادآوری کنید',
    remindEvent: 'وقت تمرین هلندی (10 دقیقه)', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    remindHint: 'تقویم گوشی به شما یادآوری می‌کند. چیزی برای ما فرستاده نمی‌شود.',
    calTitle: 'آن را در تقویم خود بگذارید', // nieuw, nalezen
    calStep1: 'تقویم باز می‌شود', // nieuw, nalezen
    calStep2: 'روی «ذخیره» بزنید', // nieuw, nalezen
    calStep3: 'به Vloertaal برگردید', // nieuw, nalezen
    calOpen: 'باز کردن تقویم من', // nieuw, nalezen
    remindBefore: 'قبل از کار',
    remindAfter: 'بعد از کار',
    remindOwn: 'زمان دیگر',
    remindAdd: 'افزودن به تقویم من',
    remindAdded: 'فایل را باز کنید تا به تقویم شما اضافه شود.',
    remindAddedAsk: 'اضافه شد؟ پس آن را در تقویم خود می‌بینید.', // nieuw, nalezen // nagelezen AI 28 nov
    navAbout: 'درباره',
    tagMeaning: 'معنی',
    tagPick: 'انتخاب کنید',
    tagListen: 'گوش کنید',
    tagType: 'بنویسید',
    tagMatch: 'جفت‌ها',
    tagBuild: 'جمله',
    tagChat: 'گفتگو',
    tagSituation: 'موقعیت',
    tagTip: 'نکته',
    more: 'بیشتر',
    less: 'کمتر',
    daysUnit: 'روز',
    wordsUnit: 'کلمه',
    countTitle: 'شمارش ناشناس',
    countHint: 'برنامه می‌شمارد که درس‌ها چند بار انجام می‌شوند و تقریباً چقدر طول می‌کشند. و اینکه آیا برنامه جایی خطا می‌دهد. بدون نام، بدون حساب، بدون ردیابی.', // fout-zin nieuw, nalezen // nagelezen AI 28 nov
    certificate: 'گواهی',
    myCertificates: 'گواهی‌های من',
    certsEmpty: 'همهٔ درس‌های یک بخش را تمام کنید. بعد یک گواهی می‌گیرید.',
    certEarned: 'گواهی گرفتید!',
    certEarnedHint: 'همهٔ درس‌های این بخش را تمام کردید.',
    certView: 'ببینید',
    certLater: 'بعداً',
    certPrint: 'چاپ کنید یا به شکل PDF ذخیره کنید',
    certSaved: 'عکس ذخیره شد.',
    certNameHint: 'فقط روی همین گوشی می‌ماند. می‌توانید خالی بگذارید.',
    certChangeName: 'تغییر نام',
    certPractice: 'گواهی تمرینی، نه مدرک رسمی',
    resumeLesson: 'ادامهٔ درس',
    restartLesson: 'از اول شروع کنید',
    restartAsk: 'مطمئن هستید؟ کاری که در این درس کردید پاک می‌شود.', // nieuw, nalezen
    reportLabel: 'گزارش یک مشکل', // nieuw, nalezen
    reportAsk: 'اشتباهی دیدید؟ برای ما ایمیل بفرستید. می‌توانید به زبان خودتان بنویسید. جای شما در درس از قبل در آن نوشته شده است.', // nieuw, nalezen
    reportWrite: 'نوشتن ایمیل', // nieuw, nalezen
    reportSwitchOn: 'دکمهٔ گزارش در درس\u200cها روشن است. برای خاموش کردن ضربه بزنید', // nieuw, nalezen
    reportSwitchOff: 'دکمهٔ گزارش خاموش است. برای روشن کردن ضربه بزنید', // nieuw, nalezen
    quitKept: 'پیشرفتتان ذخیره می‌ماند. بعداً می‌توانید ادامه بدهید.',
    bestAnswer: 'بهترین پاسخ',
    inReview: 'در حال بررسی',
    today: 'امروز',
    playAgain: 'دوباره گوش کنید',
    daysUnitOne: 'روز',
    wordsUnitOne: 'کلمه',
    wordsLearnedOne: '{n} کلمه یاد گرفتید',
    tomorrowOne: 'فردا: {n} کلمه',
    wordsStrongerOne: '{n} کلمه قوی‌تر',
    recordOne: 'بهترین رکورد شما: {n} روز',
    streakStoppedOne: 'روزهای پشت سر همِ شما بعد از {n} روز قطع شد. امروز دوباره شروع کنید.',
    letterTiles: 'حروف',
    useKeyboard: 'صفحه‌کلید',
    skippedN: '{n} رد شد، حساب نمی‌شود',
    stampLater: 'بعداً برمی‌گردد',
    stampDone: 'تمام شد',
    chooseNext: 'موضوع بعدی را انتخاب کنید',
    recommended: 'پیشنهادی',
    ownWorkLine: 'کار شما:', // nieuw, nalezen
    allTopics: 'همهٔ موضوع‌ها',
    topicsOrder: 'نمایش موضوع‌ها',
    privacyLink: 'بیانیهٔ حریم خصوصی را بخوانید (به هلندی)', // nieuw, nalezen // nagelezen AI 28 nov
    routeTitle: 'چه می‌خواهید یاد بگیرید؟', // nieuw, nalezen // nagelezen AI 28 nov
    routeLearn: 'یادگیری هلندی برای کار، و اینکه کار اینجا چطور است', // nieuw, nalezen // nagelezen AI 28 nov
    routeRules: 'هلندی بلدم: فقط قوانین کار', // nieuw, nalezen // nagelezen AI 28 nov
    routeLearnShort: 'یادگیری هلندی', // nieuw, nalezen // nagelezen AI 28 nov
    switchTitle: 'رفتن به Werkregels؟', // nieuw, nalezen // nagelezen AI 28 nov
    switchDutch: 'همه چیز هلندی می‌شود. زبان کمکی شما خاموش می‌شود.', // nieuw, nalezen // nagelezen AI 28 nov
    switchReview: 'تا وقتی برنگردید، قوانین را مرور می‌کنید، نه کلمات را.', // nieuw, nalezen // nagelezen AI 28 nov
    switchKept: 'پیشرفت شما ذخیره می‌ماند. از همین‌جا می‌توانید برگردید.', // nieuw, nalezen // nagelezen AI 28 nov
    switchGo: 'بله، به Werkregels', // nieuw, nalezen // nagelezen AI 28 nov
    byTheme: 'بر اساس بخش‌ها',
    inOrder: 'به ترتیب',
    searchTopics: 'جستجوی کلمه یا موضوع', // nieuw, nalezen
    searchNone: 'موضوعی با این کلمه نیست.', // nieuw, nalezen // nagelezen AI 28 nov
    lessonsUnit: 'درس',
    lessonsUnitOne: 'درس',
    topicsUnit: 'موضوع',
    topicsUnitOne: 'موضوع',
    allTopicsDone: 'همهٔ موضوع‌ها را تمام کردید. آفرین!',
    // Speaking practice
    tagSpeak: 'بگویید',
    speakPrompt: 'گوش کنید، بعد بگویید',
    tapToSpeak: 'بزنید و حرف بزنید',
    stopRecording: 'توقف',
    micPrivacy: "هیچ‌کس دیگری صدای شما را نمی‌شنود. چیزی فرستاده نمی‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    micUnavailable: 'میکروفون خاموش است. حالا آن را بلند بگویید، بعد ادامه بدهید.',
    cantSpeak: 'الان نمی‌توانم حرف بزنم',
    soundsSame: 'مثل هم شنیده می‌شود',
    sayAgain: 'دوباره بگویید',
    hearMine: 'صدای خودتان را بشنوید', // nieuw, nalezen // nagelezen AI 28 nov
    recordYourself: 'صدای خودتان را ضبط کنید', // nieuw, nalezen // nagelezen AI 15 dec
    thenNow: 'قبلاً و حالا', // nieuw, nalezen // nagelezen AI 28 nov
    thenNowFirst: 'بار اول شما: {date}', // nieuw, nalezen // nagelezen AI 28 nov
    sayTogether: "با هم بگویید", // nieuw, nalezen // nagelezen AI 28 nov
    chorusHint: "همزمان با صدا بگویید. چیزی ضبط نمی‌شود.", // nieuw, nalezen // nagelezen AI 28 nov
    chorusAlone: "حالا فقط خودتان", // nieuw, nalezen // nagelezen AI 28 nov
    speakBrave: "اشتباه بخشی از یادگیری است. متوجه نشدند؟ یک بار دیگر بگویید.", // nieuw, nalezen // nagelezen AI 15 dec
    speakBrave2: "استرس دارید؟ عادی است. باز هم بگویید.", // nieuw, nalezen // nagelezen AI 15 dec
    speakBrave3: "لازم نیست کامل بگویید. فقط امتحان کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    reasonTitle: "چرا هلندی یاد می‌گیرید؟", // nieuw, nalezen // nagelezen AI 15 dec
    reasonHint: "هر کدام که به شما می‌خورد انتخاب کنید.", // nieuw, nalezen // nagelezen AI 15 dec
    reasonOwnLabel: "یا دلیل خودتان را بنویسید:", // nieuw, nalezen // nagelezen AI 15 dec
    reasonDone: "تمام", // nieuw, nalezen // nagelezen AI 28 nov
    reasonWork: "کارم را خوب انجام دهم", // nieuw, nalezen // nagelezen AI 28 nov
    reasonKids: "بچه‌هایم", // nieuw, nalezen // nagelezen AI 28 nov
    reasonColleagues: "با همکاران حرف بزنم", // nieuw, nalezen // nagelezen AI 28 nov
    reasonArrange: "کارهایم را خودم انجام دهم", // nieuw, nalezen // nagelezen AI 28 nov
    reasonJob: "کار بهتر", // nieuw, nalezen // nagelezen AI 28 nov
    reasonHome: "در هلند احساس کنم در خانه‌ام هستم", // nieuw, nalezen // nagelezen AI 28 nov
    speakMe: 'من',
    speakingPractice: 'تمرین حرف زدن',
    speakingHint: "کلمه‌ها را بلند بگویید و مقایسه کنید. هیچ‌کس دیگری صدای شما را نمی‌شنود: چیزی فرستاده نمی‌شود. اولین ضبط شما از هر جمله روی گوشی‌تان می‌ماند تا بعداً مقایسه کنید.", // nieuw, nalezen // nagelezen AI 28 nov
    savingOffline: 'در حال ذخیره…',
    savedOffline: 'برای استفاده بدون اینترنت ذخیره شد',
    offlineNoSpace: 'جای کافی روی این گوشی نیست. یک موضوع ذخیره‌شده را پاک کنید یا جا باز کنید.',
    offlineFailed: 'ذخیره نشد. اینترنت را بررسی کنید و دوباره امتحان کنید.',
    pocketCard: 'کارت جیبی',
    pocketSave: 'به شکل عکس ذخیره کنید',
    textSize: 'اندازهٔ متن',
    textNormal: 'معمولی',
    textLarge: 'بزرگ',
    textXl: 'خیلی بزرگ',
    showEnglish: 'انگلیسی را هم نشان بدهید',
    genderTitle: 'زن یا مرد؟',
    genderHint: 'تا زبان شما درست با شما صحبت کند.',
    genderWoman: 'زن',
    genderMan: 'مرد',
    genderNone: 'ترجیح می‌دهم نگویم',
    langGuessYes: 'بله',
    langGuessOther: 'زبان دیگر',
    langGuessDutch: 'کمی هلندی بلدم', // nieuw, nalezen
    settingsLangMe: 'زبان و من',
    settingsLessons: 'درس‌ها',
    waybillRules: 'قوانین', // nieuw, nalezen
    waybillStreak: 'طولانی\u200cترین زنجیره', // nieuw, nalezen
    settingsPhone: 'این گوشی',
    settingOn: 'روشن',
    settingOff: 'خاموش',
    sectorGroupMake: 'ساخت و جابه‌جایی',
    sectorGroupCare: "مراقبت، کودکان و حیوانات", // nieuw, nalezen // nagelezen AI 15 dec
    sectorGroupShop: 'فروشگاه، رستوران و تفریح', // nieuw, nalezen // nagelezen AI 15 dec
    sectorGroupBuild: 'ساختمان و فنی', // nieuw (30 okt 2026), nalezen // nagelezen AI 28 nov
    voiceWoman: 'صدای زن',
    voiceMan: 'صدای مرد',
    writingPick: 'انتخاب کلمه',
    settingWriting: 'نوشتن',
    settingKeepLessons: 'نگه‌داشتن درس‌ها روی این گوشی',
    settingKeepLessonsHint: 'موضوع فعلی روی این گوشی ذخیره می‌شود تا بدون اینترنت هم کار کند. موضوع‌های تمام‌شده از گوشی پاک می‌شوند.',
    otherTopicLink: 'موضوع دیگر',
    remindAsk: 'هر روز به شما یادآوری کنیم؟',
    remindYes: 'بله، بعد از کار',
    remindNo: 'نه، ممنون',
    remindPickTime: 'چه زمانی به شما یادآوری کنیم؟',
    certSaveShare: 'ذخیره یا اشتراک‌گذاری',
    pauseTitle: 'مکث',
    back: 'بازگشت',
    quitLesson: 'خروج از درس',
    playAudio: 'گوش کنید',
    scrollDown: 'به پایین بروید',
    lessonProgress: 'پیشرفت درس',
    mainMenu: 'منوی اصلی',
    spaceKey: 'فاصله',
    langNotOnPhone: 'این زبان هنوز روی گوشی شما نیست. برای تغییر زبان، به اینترنت وصل شوید.',
    /* G4 r4b: the reminder's own time ("Kies zelf"). */
    remindChooseOwn: 'خودتان ساعت را انتخاب کنید',
    gateWho: 'کد را معلم، مربی یا کارفرمای شما به شما می‌دهد.',
    gateTrust: 'بدون حساب. بدون نام. همه‌چیز روی همین گوشی می‌ماند.',
    codeAccepted: 'کد پذیرفته شد',
    startFree: 'کد ندارید؟ با درس‌های اول شروع کنید',
    bramHello: 'از دیدن شما خوشحالم.',
    bramBack: 'خوش برگشتید. ادامه بدهیم.',
    bramRested: 'دیروز روز آزاد شما بود. روزهای پشت سر همِ شما ادامه دارد.',
    bramDueN: 'امروز {n} کلمه برای تکرار دارید.',
    bramDueOne: 'امروز {n} کلمه برای تکرار دارید.',
    bramDayN: 'روز {n} پشت سر هم.',
    bramDone: 'برای امروز تمام شد. تا فردا.',
    bramPerfect: 'خیلی خوب. این کلمه‌ها را بلدید.',
    bramGood: 'کار خوبی بود. قدم به قدم.',
    bramHard: 'خوب شد که تمرین کردید. کلمه‌های سخت دوباره می‌آیند.',
    bramReview: 'خوب است. تکرار کمک می‌کند چیزها را به خاطر بسپارید.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    bramIntro: 'من Bram هستم، همکار شما.',
    bramIntroHello: 'سلام، من Bram هستم.',
    showDutch: 'نمایش به هلندی',
    showAnswers: 'نمایش پاسخ‌ها', // nieuw, nalezen // nagelezen AI 28 nov
    lastUpdated: 'آخرین به‌روزرسانی: {date}',
    /* G4 b3 */
    buildListen: 'گوش کنید و جمله را بسازید',
    chatWhichQuestion: 'کدام سؤال با این جواب جور است؟',
    reviewWaiting: 'کلمه‌های دیگری منتظرند: {n}. در روزهای بعد برمی‌گردند.',
    factTitle: 'آیا می‌دانستید؟',
    fact3: 'شما تنها نیستید: در هلند بیش از ۳ میلیون بزرگسال در خواندن، حساب یا کار با کامپیوتر مشکل دارند. تمرین کمک می‌کند.',
    fact7: 'از هر ۱۰۰ مهاجری که هلندی را خیلی خوب صحبت می‌کنند، ۶۹ نفر کار با حقوق دارند.',
    fact14: 'خیلی از کتابخانه‌ها یک Taalhuis (خانهٔ زبان) دارند: کمک رایگان برای ادامهٔ یادگیری هلندی.',
    fact30: 'هر روز کمی تمرین، از گاهی زیاد تمرین کردن بهتر است. شما ۳۰ روز پشت سر هم تمرین کرده‌اید!',
    /* Backup, reminder and reset, a second look */
    backupFileN: 'این فایل {n} درس دارد.',
    backupFileOne: 'این فایل {n} درس دارد.',
    backupPhoneN: 'شما {n} درس دارید.',
    backupPhoneOne: 'شما {n} درس دارید.',
    backupFewer: '«عوض کنید» درس‌هایی را که در فایل نیستند پاک می‌کند. «با هم جمع کنید» همه چیز را نگه می‌دارد.',
    backupTooBig: 'این فایل خیلی بزرگ است. فایل Vloertaal خیلی کوچک‌تر است.',
    backupNewPhone: 'گوشی جدید؟ آنجا هم به کد خود نیاز دارید.',
    remindEveryDay: 'یادآوری شما: هر روز ساعت {time}',
    remindStop: 'یادآوری را خاموش کنید',
    remindStopped: 'فایل را باز کنید تا یادآوری از تقویم شما برداشته شود.',
    remindStoppedAndroid: 'یادآوری را خودتان در تقویم Google پاک کنید.',
    resetKeeps: 'درس‌ها، کلمه‌ها، روزهای پشت سر هم و گواهی‌های شما پاک می‌شوند. زبان و تنظیمات شما می‌مانند.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    /* The start screen when a file of the app did not load (src/components/Splash.tsx). */
    loadFailed: 'بارگیری نشد. اینترنت وصل است؟',
    retry: 'دوباره امتحان کنید',
    /* The start screen when the app cannot start (src/components/Splash.tsx BootFailed). */
    bootFailed: 'Vloertaal اجرا نمی‌شود.', // nieuw, nalezen // nagelezen AI 28 nov
    bootFailedHint: 'اول پیشرفت خود را نگه دارید. بعد از نو شروع کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    startOver: 'از نو شروع کنید', // nieuw, nalezen // nagelezen AI 28 nov
    crashed: 'مشکلی پیش آمد. پیشرفت شما ذخیره شده است.', // nieuw, nalezen // nagelezen AI 28 nov
    /* "Wat ken je al?" (src/components/Toets.tsx) */
    toetsTitle: 'از قبل چه می‌دانید؟', // nieuw, nalezen // nagelezen AI 31 okt
    toetsOffer: 'حدود 10 دقیقه. نمره‌ای در کار نیست. فقط برای خودتان است.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsEndOffer: 'خیلی چیزها یاد گرفته‌اید. آزمون را دوباره انجام بدهید و ببینید حالا چه می‌دانید.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsPartListen: 'شنیدن', // nieuw, nalezen // nagelezen AI 28 nov
    toetsPartWords: 'کلمه‌ها', // nieuw, nalezen // nagelezen AI 28 nov
    toetsPartSentences: 'جمله‌ها', // nieuw, nalezen // nagelezen AI 28 nov
    toetsListenAsk: 'گوش کنید. یعنی چه؟', // nieuw, nalezen // nagelezen AI 31 okt
    toetsNotSure: 'نمی‌دانید؟ روی «نمی‌دانم» بزنید. اشکالی ندارد.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsMicKeep: 'صدای ضبط‌شدهٔ شما فقط روی همین گوشی می‌ماند. بعداً می‌توانید دوباره صدای خودتان را بشنوید.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsStartDone: 'شروع خوبی بود! این‌ها را از قبل می‌دانید.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsEndDone: 'آفرین! ببینید حالا چه می‌دانید.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsYouThen: 'شما قبلاً', // nieuw, nalezen // nagelezen AI 31 okt
    toetsYouNow: 'شما حالا', // nieuw, nalezen // nagelezen AI 31 okt
    toetsKeepGoing: 'هر روز کمی تمرین کنید. این‌طوری بیشتر و بیشتر یاد می‌گیرید.', // nieuw, nalezen // nagelezen AI 31 okt
    toetsStart: 'آزمون را شروع کنید', // nieuw, nalezen // nagelezen AI 31 okt
    toetsIdk: 'نمی‌دانم', // nieuw, nalezen // nagelezen AI 28 nov
    toetsNextLater: 'آزمون بعدی بعداً می\u200cآید. آن را در صفحهٔ اصلی\u200cتان خواهید دید.', // nieuw, nalezen
    toetsMore: 'بیشتر از قبل', // nieuw, nalezen // nagelezen AI 28 nov
    toetsSame: 'تقریباً مثل قبل', // nieuw, nalezen // nagelezen AI 28 nov
    toetsMoreAll: 'همه با هم: الان بیشتر از قبل می‌دانید.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsSameAll: 'همه با هم: تقریباً مثل قبل.', // nieuw, nalezen // nagelezen AI 28 nov
    /* "Durf je dit?" (src/components/Toets.tsx DurfQuestion) */
    toetsDurfIntro: 'اول 5 سؤال درباره خودتان. درست یا غلط وجود ندارد.', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfAsk: 'جرئت می‌کنید این کار را بکنید؟', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfUnderstand: 'بگویید که چیزی را نمی‌فهمید', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfBoss: 'از مسئول‌تان چیزی بپرسید', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfHelp: 'کمک بخواهید', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfUnsafe: 'بگویید که چیزی ایمن نیست', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfBreak: 'در زمان استراحت کمی با یک همکار حرف بزنید', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfNotYet: 'هنوز نه', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfABit: 'کمی', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfYes: 'بله', // nieuw, nalezen // nagelezen AI 28 nov
    toetsDurfAgain: 'چند هفته بعد دوباره می‌پرسیم.', // nieuw, nalezen // nagelezen AI 28 nov
    tempo: 'سرعت', // nieuw, nalezen // nagelezen AI 28 nov
    tempoCalm: 'آرام', // nieuw, nalezen // nagelezen AI 28 nov
    tempoNormal: 'عادی', // nieuw, nalezen // nagelezen AI 28 nov
    tempoHint: 'آرام یعنی آهسته و واضح. عادی مثل حرف زدن همکاران است. اگر خیلی چیزها را می‌فهمید، «عادی» را انتخاب کنید.', // nieuw, nalezen // nagelezen AI 31 okt
    /* "Laat zien hoe het gaat" (src/lib/kaart.ts) */
    coachCard: 'نشان بدهید چطور پیش می‌رود', // nieuw, nalezen // nagelezen AI 31 okt
    coachCardIntro: 'این کارت پیشرفت شما را نشان می‌دهد. آن را به معلم، مربی یا رئیستان نشان بدهید. خودتان تصمیم می‌گیرید.', // nieuw, nalezen // nagelezen AI 31 okt
    coachCardNo: 'می‌توانید «نه» هم بگویید.', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardKeep: 'گوشی‌تان خودش کارت را می‌سازد. چیزی فرستاده نمی‌شود. Vloertaal چیزی نگه نمی‌دارد.', // nieuw, nalezen // nagelezen AI 31 okt
    coachCardWhat: 'روی کارت، به هلندی:', // nieuw, nalezen // nagelezen AI 28 nov
    coachTopics: 'موضوع‌های تمام‌شده', // nieuw, nalezen // nagelezen AI 28 nov
    coachDays: 'روزهای تمرین در 4 هفتهٔ گذشته', // nieuw, nalezen // nagelezen AI 28 nov
    coachLast: 'آخرین درس، با تاریخ', // nieuw, nalezen // nagelezen AI 28 nov
    coachCode: 'کد: همان عددها، کوتاه، برای خلاصهٔ گروه. بدون نام.', // nieuw, nalezen // nagelezen AI 28 nov
    // "Laat de telefoon luisteren (proef)": on-device recognition (src/lib/listen.ts).
    listenTrial: 'گوش دادن گوشی (آزمایشی)', // nieuw, nalezen // nagelezen AI 28 nov
    listenHint: 'بعد از حرف زدن، گوشی می‌گوید که حرف شما را فهمید یا نه. این کار روی خود گوشی انجام می‌شود. چیزی برای ما یا دیگران فرستاده نمی‌شود.', // nieuw, nalezen // nagelezen AI 28 nov
    listenNeedsPack: 'گوشی اول زبان هلندی لازم دارد. دانلود بزرگی است: از وای‌فای استفاده کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    listenDownload: 'دانلود هلندی', // nieuw, nalezen // nagelezen AI 28 nov
    listenNotNow: 'الان نه', // nieuw, nalezen // nagelezen AI 28 nov
    listenDownloading: 'هلندی در راه است. بعداً دوباره امتحان کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    listenFailed: 'نشد. بعداً با وای‌فای دوباره امتحان کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    listenPrivacy: 'خود گوشی گوش می‌دهد. چیزی فرستاده نمی‌شود.', // nieuw, nalezen // nagelezen AI 28 nov
    heardWait: 'گوشی گوش می‌دهد…', // nieuw, nalezen // nagelezen AI 28 nov
    heardOk: 'فهمید', // nieuw, nalezen // nagelezen AI 28 nov
    heardAlmost: 'تقریباً: {word} را دوباره بگویید', // nieuw, nalezen // nagelezen AI 28 nov
    heardNotYet: 'هنوز نفهمید', // nieuw, nalezen // nagelezen AI 28 nov
    goOnAnyway: 'با این حال ادامه', // nieuw, nalezen // nagelezen AI 28 nov
    fasterAsk: 'می‌خواهید سریع‌تر یاد بگیرید؟', // nieuw, nalezen // nagelezen AI 31 okt
    fasterHint: 'توضیح کمتر در درس‌های تازه. هلندی با سرعت عادی.', // nieuw, nalezen // nagelezen AI 28 nov
    fasterYes: 'بله', // nieuw, nalezen // nagelezen AI 28 nov
    fasterNo: 'نه', // nieuw, nalezen // nagelezen AI 28 nov
    easierNext: 'درس بعدی کمی کوتاه‌تر است.', // nieuw, nalezen // nagelezen AI 28 nov
    fasterSetting: 'سریع‌تر یاد گرفتن', // nieuw, nalezen // nagelezen AI 28 nov
    fasterSettingHint: 'روشن: توضیح کمتر در درس‌های تازه، و هلندی با سرعت عادی. خاموش: مثل قبل.', // nieuw, nalezen // nagelezen AI 28 nov
    feelAsk: 'نظرتان درباره Vloertaal چیست؟', // nieuw, nalezen // nagelezen AI 28 nov
    feelGood: 'خوب', // nieuw, nalezen // nagelezen AI 28 nov
    feelOk: 'متوسط', // nieuw, nalezen // nagelezen AI 28 nov
    feelBad: 'خوب نیست', // nieuw, nalezen // nagelezen AI 28 nov
    feelThanks: 'ممنون! این به ما کمک می‌کند Vloertaal را بهتر کنیم.', // nieuw, nalezen // nagelezen AI 28 nov
    tempoFasterHint: 'سریع‌تر یاد گرفتن: توضیح کمتر در درس‌های تازه، و هلندی با سرعت عادی.', // nieuw, nalezen // nagelezen AI 28 nov
    wordTime: 'زمان برای هر کلمه', // nieuw, nalezen
    wordTimeHint: 'برای یک کلمهٔ جدید: چقدر وقت داری که نگاه کنی، گوش کنی و خودت آن را بگویی؟', // nieuw, nalezen
    wordTimeLots: 'وقت زیاد', // nieuw, nalezen
    wordTimeMore: 'وقت بیشتر', // nieuw, nalezen
    watchAgain: 'دوباره ببینید', // nieuw, nalezen
    fromEarlier: 'از یک درس قبلی', // nieuw, nalezen
    wordTimeLess: 'وقت کمتر', // nieuw, nalezen
    wordTimeLittle: 'وقت کم', // nieuw, nalezen
    wordTimeSee: 'کلمه ظاهر می‌شود', // nieuw, nalezen
    wordTimeHear: 'صدا آن را می‌گوید', // nieuw, nalezen
    wordTimeSay: 'تو آن را می‌گویی', // nieuw, nalezen
    wordTimeHearAgain: 'صدا آن را دوباره می‌گوید', // nieuw, nalezen
    wordTimeTry: 'امتحان کن', // nieuw, nalezen
    wordTimeVoice: 'سرعت حرف زدن صدا را در «سرعت» انتخاب کن.', // nieuw, nalezen
    samenTitle: 'با هم تمرین کنید', // nieuw, nalezen // nagelezen AI 28 nov
    samenRowHint: 'دو نفر، یک گوشی', // nieuw, nalezen // nagelezen AI 28 nov
    samenIntro: 'با یک همکار، دوست یا معلم تمرین کنید. به نوبت بخوانید.', // nieuw, nalezen // nagelezen AI 31 okt
    samenHow: 'نفر 1 همکار است. نفر 2 جواب می‌دهد.', // nieuw, nalezen // nagelezen AI 28 nov
    samenNoScore: 'چیزی ضبط نمی‌شود. نمره‌ای در کار نیست.', // nieuw, nalezen // nagelezen AI 28 nov
    samenPerson: 'نفر {n}', // nieuw, nalezen // nagelezen AI 28 nov
    samenAnswer: 'جواب', // nieuw, nalezen // nagelezen AI 28 nov
    samenHear: 'گوش بدهید', // nieuw, nalezen // nagelezen AI 31 okt
    samenNext: 'بعدی', // nieuw, nalezen // nagelezen AI 28 nov
    samenTranslation: 'ترجمه', // nieuw, nalezen // nagelezen AI 28 nov
    samenEnd: 'آفرین! نقش‌ها را عوض کنید و دوباره انجام دهید؟', // nieuw, nalezen // nagelezen AI 28 nov
    samenSwap: 'نقش‌ها را عوض کنید', // nieuw, nalezen // nagelezen AI 28 nov
    samenStop: 'تمام', // nieuw, nalezen // nagelezen AI 28 nov
    gesprekTitle: 'یک گفتگو', // nieuw, nalezen
    gesprekIntro: 'حرف طرف مقابل را می‌شنوید. بعد جملهٔ خود را بلند بگویید.', // nieuw, nalezen
    gesprekAgain: 'یک بار دیگر، از حفظ', // nieuw, nalezen
    gesprekEnd: 'شما یک گفتگوی کامل به هلندی داشتید!', // nieuw, nalezen
    checkStart: 'این را بلدم: آزمون کوتاه', // nieuw, nalezen // nagelezen AI 28 nov
    checkPassed: 'این را بلدید. این موضوع را تمام‌شده علامت بزنید؟', // nieuw, nalezen // nagelezen AI 28 nov
    checkNoCert: 'آن وقت هنوز گواهی ندارید. گواهی را بعد از درس‌ها می‌گیرید.', // nieuw, nalezen // nagelezen AI 28 nov
    checkNotYet: 'درس‌ها در این موضوع به شما کمک می‌کنند.', // nieuw, nalezen // nagelezen AI 28 nov
    checkMark: 'علامت زدن', // nieuw, nalezen // nagelezen AI 28 nov
    checkVia: 'با آزمون', // nieuw, nalezen // nagelezen AI 28 nov
    checkUndo: 'با این حال درس‌ها را انجام دهید', // nieuw, nalezen // nagelezen AI 28 nov
    shareInvite: 'من با Vloertaal هلندی را برای کارم یاد می‌گیرم. رایگان است: {link}', // nieuw, nalezen // nagelezen AI 28 nov
    briefjeWhat: 'Vloertaal یک برنامهٔ رایگان برای یادگیری هلندیِ کار است.', // nieuw, nalezen // nagelezen AI 15 dec
    briefjeHow: 'درس‌های کوتاه روی گوشی خود، با توضیح به زبان خود. بدون حساب کاربری.', // nieuw, nalezen (AI-correctie 15 dec 2026)
    briefjeOpen: 'روی گوشی خود باز کنید:', // nieuw, nalezen // nagelezen AI 15 dec
    workTry: 'امروز سر کار امتحانش کنید', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    workKeep: 'این جمله را برای وقتی که لازم شد به خاطر بسپارید', // nieuw, nalezen
    briefjeCoach: 'سؤال دارید؟ از راهنمای خود بپرسید:', // nieuw, nalezen
    workTryWhen: 'وقتی:', // nieuw, nalezen // nagelezen AI 28 nov
    workTryThen: 'آن‌وقت بگویید:', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueCard: 'برای همکارتان', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueCardHint: 'این را به همکاری که هلندی صحبت می‌کند نشان دهید. در آن نوشته که چطور می‌تواند در تمرین به شما کمک کند.', // nieuw, nalezen // nagelezen AI 28 nov
    colleagueShare: 'برای همکارتان بفرستید', // nieuw, nalezen // nagelezen AI 28 nov
    forCoach: 'برای مربی شما', // nieuw, nalezen // nagelezen AI 28 nov
    rulesInDutch: 'کار اینجا چطور است، به هلندی ساده. گوشی آن را بلند می‌خواند.', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeTextOne: 'حالا هلندی زیادی بلدید. در هر موضوع می‌توانید بخوانید کار اینجا چطور است، به هلندی ساده.', // nieuw, nalezen // nagelezen AI 28 nov
    noHelpLanguage: 'هیچ: هلندی صحبت می‌کنم', // nieuw, nalezen // nagelezen AI 28 nov
    kaartSaid: 'جمله‌هایی که سر کار گفتید', // nieuw, nalezen // nagelezen AI 28 nov
    kaartHard: 'کلماتی که هنوز سخت است', // nieuw, nalezen // nagelezen AI 28 nov
    kaartRules: 'درس‌هایی درباره اینکه کار اینجا چطور است', // nieuw, nalezen // nagelezen AI 28 nov
    coachCardRights: 'موضوع‌های مربوط به حق‌های شما با نام نشان داده شود', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    speakFromMemory: 'حالا از حفظ: به هلندی چه بود؟', // nieuw, nalezen // nagelezen AI 28 nov
    keptNofM: 'واژه‌های دو هفته پیش یا قدیمی‌تر: هنوز {n} از {m} را بلد بودید.', // nieuw, nalezen // nagelezen AI 28 nov
    verbSecond: 'فعل در جای دوم است.', // nieuw, nalezen // nagelezen AI 28 nov
    verbPlaceGroup: 'کلمه‌هایی که با هم می‌آیند، یک جا حساب می‌شوند.', // nieuw, nalezen
    pastRule: 'تمام شده: heb یا ben در جای دوم، فعل در آخر.', // nieuw, nalezen // nagelezen AI 15 dec
    pastRuleBen: 'ben با رفتن، آمدن و شروع کردن (gaan, komen, beginnen)، و وقتی به جای دیگری می‌روید.', // nieuw, nalezen // nagelezen AI 15 dec
    playPoints: 'امتیاز', // nieuw, nalezen // nagelezen AI 28 nov
    playTotal: 'همهٔ امتیازهای شما', // nieuw, nalezen // nagelezen AI 28 nov
    sfeer: 'حال‌وهوا', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerCalm: 'آرام', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerGame: 'بازی', // nieuw, nalezen // nagelezen AI 28 nov
    sfeerHint: 'آرام: بدون جشن، حرکت کم. کمک برای تلفظ می‌ماند. بازی: امتیاز، صدا و حرکت زیاد.', // nieuw, nalezen
    sectorGroupService: "خدمات و نگهبانی", // nieuw, nalezen // nagelezen AI 28 nov
    sectorGroupOutdoor: "کار در فضای باز", // nieuw, nalezen // nagelezen AI 28 nov
    sectorChildcare: "مهدکودک", // nieuw, nalezen // nagelezen AI 28 nov
    sectorAnimals: "حیوانات و دام", // nieuw, nalezen // nagelezen AI 15 dec
    sectorRecreation: "هتل و تفریح", // nieuw, nalezen // nagelezen AI 15 dec
    sectorWaste: "زباله و بازیافت", // nieuw, nalezen // nagelezen AI 28 nov
    sectorFood: "صنایع غذایی", // nieuw, nalezen // nagelezen AI 28 nov
    sectorSecurity: "نگهبانی و حراست", // nieuw, nalezen // nagelezen AI 28 nov
    sectorFacility: "خدمات ساختمان", // nieuw, nalezen // nagelezen AI 28 nov
    sectorGreen: "فضای سبز و باغ‌ها", // nieuw, nalezen // nagelezen AI 28 nov
    playLevel: 'سطح', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel1: 'تازه‌کار', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel2: 'کارآموز', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel3: 'همکار', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel4: 'ماهر', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel5: 'باتجربه', // nieuw, nalezen // nagelezen AI 28 nov
    playLevel6: 'استادکار', // nieuw, nalezen // nagelezen AI 28 nov
    playLevelUp: 'سطح جدید:', // nieuw, nalezen // nagelezen AI 28 nov
    playPerfect: 'بدون اشتباه:', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoal: 'هدف امروز', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoalDone: 'به هدف امروز رسیدید!', // nieuw, nalezen // nagelezen AI 28 nov
    playDayGoalWhat: 'یک درس یا مرور امروز', // nieuw, nalezen
    infoMore: 'توضیح بیشتر', // nieuw, nalezen // nagelezen AI 28 nov
    tipsAbout: 'دربارهٔ این نکته‌ها', // nieuw, nalezen // nagelezen AI 28 nov
    voiceTip: 'صدایی نیست یا صدا اشتباه است؟ تنظیمات تلفن را باز کنید، «تبدیل متن به گفتار» را جستجو کنید و زبان خود را دانلود کنید.', // nieuw, nalezen
    tipsNotChecked: 'هنوز یک متخصص این توضیح را بررسی نکرده است.', // nieuw, nalezen // nagelezen AI 28 nov
    source: 'منبع', // nieuw, nalezen
    sourceUpdated: 'به‌روزرسانی صفحه: {date}', // nieuw, nalezen
    sourceChecked: 'بررسی ما: {date}', // nieuw, nalezen
    lawStale: 'تاریخ این توضیح: {month}. برای قوانین تازه، به Juridisch Loket یا Work in NL مراجعه کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    lawStaleBe: 'تاریخ این توضیح: {month}. برای قوانین تازه، به justitiehuis یا werk.belgie.be مراجعه کنید.', // nieuw, nalezen // nagelezen AI 28 nov
    aboutMore: 'بیشتر دربارهٔ Vloertaal', // nieuw, nalezen // nagelezen AI 28 nov
    geluktAsk: 'این را سر کار گفتید؟', // nieuw, nalezen // nagelezen AI 15 dec
    geluktYes: 'بله، شد', // nieuw, nalezen // nagelezen AI 28 nov
    geluktNotYet: 'هنوز نه', // nieuw, nalezen // nagelezen AI 28 nov
    geluktDoneN: 'آفرین! تا حالا {n} جمله سر کار موفق بوده.', // nieuw, nalezen // nagelezen AI 28 nov
    geluktDoneOne: 'آفرین! اولین جملهٔ شما سر کار موفق بود.', // nieuw, nalezen // nagelezen AI 15 dec
    geluktWhere: 'آن‌ها را در تنظیمات پیدا می‌کنید.', // nieuw, nalezen // nagelezen AI 15 dec
    geluktTitle: 'موفق سر کار', // nieuw, nalezen // nagelezen AI 28 nov
    geluktListHint: 'این جمله‌ها را سر کار گفتید.', // nieuw, nalezen // nagelezen AI 15 dec
    nextMinutesN: 'حدود {n} دقیقه', // nieuw, nalezen // nagelezen AI 28 nov
    saveFailed: 'پیشرفت شما ذخیره نشد. آیا گوشی پر است؟ کمی جا باز کنید. یا در تنظیمات: «پیشرفت خود را نگه دارید».', // nieuw, nalezen // nagelezen AI 28 nov
    bewaarNudge: 'گوشی شما ممکن است گاهی پیشرفت شما را پاک کند. پس یک نسخه نگه دارید.', // nieuw, nalezen // nagelezen AI 28 nov
    bewaarGo: 'همین حالا ذخیره کنید', // nieuw, nalezen // nagelezen AI 28 nov
    backupShare: 'برای خودتان بفرستید', // nieuw, nalezen // nagelezen AI 28 nov
    backupShareHint: 'فایل را برای خودتان بفرستید، مثلاً در واتس‌اپ یا با ایمیل.', // nieuw, nalezen // nagelezen AI 28 nov
    backupMade: 'تمام شد. این فایل را خوب نگه دارید. بعداً با آن پیشرفت خود را برمی‌گردانید.', // nieuw, nalezen // nagelezen AI 28 nov
    speakTurnPrompt: 'چه می‌گویید؟', // nieuw, nalezen // nagelezen AI 15 dec
    speakTurnExample: 'نمونه', // nieuw, nalezen // nagelezen AI 28 nov
    speakTurnReveal: 'جواب را بشنوید', // nieuw, nalezen // nagelezen AI 15 dec
    sceneTitle: 'در محل کار گوش کنید', // nieuw, nalezen // nagelezen AI 15 dec
    sceneIntro: 'مثل سر کار، سر و صدا هست. گوش کنید. بعد سؤال‌ها می‌آیند.', // nieuw, nalezen // nagelezen AI 15 dec
    buildFront: 'کلمهٔ علامت‌دار را اول بگذارید', // nieuw, nalezen // nagelezen AI 28 nov
    buildPast: 'تمام شد! بگویید که کار تمام شده است', // nieuw, nalezen // nagelezen AI 15 dec
    bridgeTitle: 'قوانین کار', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeText: 'حالا هلندی زیادی بلدید. می‌خواهید قوانین کار را هم یاد بگیرید؟ آن وقت همه‌چیز به هلندی است.', // nieuw, nalezen // nagelezen AI 28 nov
    bridgeGo: 'بله، نشان بدهید', // nieuw, nalezen // nagelezen AI 28 nov
    klankTitle: 'چطور می‌گویند؟', // nieuw, nalezen // nagelezen AI 28 nov
    klankHint: 'روی یک صدا ضربه بزنید. ببینید دهان چطور آن را می‌سازد.', // nieuw, nalezen // nagelezen AI 28 nov
    klankSpeed: 'سرعت', // nieuw, nalezen // nagelezen AI 28 nov
    klankScrub: 'کلمه، صدا به صدا', // nieuw, nalezen // nagelezen AI 28 nov
    tagSound: 'صدا', // nieuw, nalezen // nagelezen AI 28 nov
    cueMouth: 'دهان', // nieuw, nalezen // nagelezen AI 15 dec
    cueLips: 'لب\u200cها', // nieuw, nalezen // nagelezen AI 15 dec
    cueTongue: 'زبان', // nieuw, nalezen // nagelezen AI 15 dec
    cueLength: 'مدت', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawClosed: 'تقریباً بسته', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawHalf: 'نیمه\u200cباز', // nieuw, nalezen // nagelezen AI 15 dec
    cueJawOpen: 'کاملاً باز', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsForward: 'گرد، رو به جلو', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsRound: 'کمی گرد', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsWideTight: 'کشیده و سفت', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsWide: 'کشیده', // nieuw, nalezen // nagelezen AI 15 dec
    cueLipsRelaxed: 'شل', // nieuw, nalezen // nagelezen AI 15 dec
    cueHigh: 'بالا', // nieuw, nalezen // nagelezen AI 15 dec
    cueMid: 'وسط', // nieuw, nalezen // nagelezen AI 15 dec
    cueLow: 'پایین', // nieuw, nalezen // nagelezen AI 15 dec
    cueFront: 'جلو', // nieuw, nalezen // nagelezen AI 15 dec
    cueBack: 'عقب', // nieuw, nalezen // nagelezen AI 15 dec
    cueShort: 'کوتاه', // nieuw, nalezen // nagelezen AI 15 dec
    cueLong: 'بلند', // nieuw, nalezen // nagelezen AI 15 dec
    commLabel: "ارتباط", // nieuw, nalezen // nagelezen AI 28 nov
    // "Lees je makkelijk in je eigen taal?" (first run and Settings; src/lib/readAloud.ts).
    readEasyTitle: "آیا به زبان خودتان راحت می‌خوانید؟", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyHint: "اگر نه، بیشتر به زبان خودتان می‌شنوید.", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyYes: "بله، راحت می‌خوانم", // nieuw, nalezen // nagelezen AI 15 dec
    readEasyNo: "نه، برایم بخوان", // nieuw, nalezen // nagelezen AI 15 dec
  },
  gloss: {
    // Themes ("hoofdstukken"): groups of topics (src/content/themes.ts)
    'theme.start': 'قدم‌های اول',
    'theme.safe': 'کار ایمن',
    'theme.find': 'پیدا کردن کار',
    'theme.job': 'شغل شما',
    'theme.together': 'همکاری',
    'theme.rights': 'حق‌های شما',
    'theme.life': 'زندگی در هلند',
    'theme.sector': 'رشتهٔ کاری شما',
    // Units
    'u.firstday': 'روز اول کار',
    'u.help': 'کمک خواستن',
    'u.safety': 'اول ایمنی',
    'u.emergency': "وقتی مشکلی پیش می‌آید", // nieuw, nalezen // nagelezen AI 22 nov
    'u.warehouse': 'در انبار',
    'u.time': 'زمان و برنامهٔ کاری',

    // Lessons
    'l.hello': 'سلام کردن',
    'l.people': 'آدم‌ها در محل کار',
    'l.understand': 'نمی‌فهمم',
    'l.gear': 'تجهیزات ایمنی',
    'l.danger': 'خطر!',
    'l.accident': 'گزارش دادن حادثه',
    'l.things': 'وسایل انبار',
    'l.directions': 'جهت‌ها و کارها',
    'l.shift': 'شیفت من',
    'l.sick': 'خبر دادن بیماری',

    // Words
    'w.hallo': 'سلام',
    'w.goedemorgen': 'صبح بخیر',
    'w.dankjewel': 'ممنون',
    'w.ja': 'بله',
    'w.nee': 'نه',
    'w.totmorgen': 'تا فردا، خداحافظ',
    'w.collega': 'همکار',
    'w.baas': 'رئیس',
    'w.leidinggevende': 'سرپرست',
    'w.werk': 'کار',
    'w.naam': 'اسم',
    'w.nieuw': 'جدید',
    'w.begrijpniet': 'نمی‌فهمم',
    'w.nogeenkeer': 'یک بار دیگر',
    'w.langzaam': 'آهسته',
    'w.helpen': 'کمک کردن',
    'w.waar': 'کجا',
    'w.wc': 'دستشویی',
    'w.helm': 'کلاه ایمنی',
    'w.handschoenen': 'دستکش',
    'w.veiligheidsschoenen': 'کفش ایمنی',
    'w.hesje': 'جلیقهٔ ایمنی (شب‌رنگ)',
    'w.bril': 'عینک ایمنی',
    'w.dragen': 'پوشیدن',
    'w.pasop': 'مواظب باش',
    'w.stop': 'ایست',
    'w.help': 'کمک!',
    'w.brand': 'آتش‌سوزی',
    'w.nooduitgang': 'خروجی اضطراری',
    'w.ongeluk': 'حادثه',
    'w.gewond': 'زخمی',
    'w.bloeden': 'خونریزی کردن',
    'w.ehbodoos': 'جعبهٔ کمک‌های اولیه',
    'w.bhver': 'امدادگر اضطراری شرکت (کمک‌های اولیه، آتش‌سوزی، تخلیه)',
    'w.ziekenhuis': 'بیمارستان',
    'w.gebeuren': 'اتفاق افتادن',
    'w.doos': 'جعبه',
    'w.pallet': 'پالت',
    'w.heftruck': 'لیفتراک',
    'w.kar': 'چرخ‌دستی',
    'w.stelling': 'قفسه',
    'w.scanner': 'اسکنر',
    'w.links': 'چپ',
    'w.rechts': 'راست',
    'w.boven': 'بالا',
    'w.beneden': 'پایین',
    'w.tillen': 'بلند کردن',
    'w.pakken': 'برداشتن',
    'w.dienst': 'شیفت',
    'w.pauze': 'استراحت',
    'w.beginnen': 'شروع کردن',
    'w.klaar': 'تمام',
    'w.telaat': 'دیر',
    'w.morgen': 'فردا',
    'w.ziek': 'مریض',
    'w.bellen': 'زنگ زدن (تلفن)',
    'w.dokter': 'دکتر',
    'w.pijn': 'درد',
    'w.vandaag': 'امروز',
    'w.beter': 'بهتر',

    // Sentences
    's.hello.1': 'سلام، من تازه‌واردم.', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.hello.2': 'صبح بخیر، من Amina هستم.',
    's.hello.3': 'ممنون، تا فردا!',
    's.people.1': 'اسم من Henk است.',
    's.people.2': 'رئیس کیست؟',
    's.people.3': 'من همکار جدید هستم.',
    's.understand.1': 'می‌شود آن را تکرار کنید؟',
    's.understand.2': 'می‌شود آهسته صحبت کنید؟',
    's.understand.3': 'دستشویی کجاست؟',
    's.gear.1': 'همیشه کلاه ایمنی‌ات را سرت بگذار.',
    's.gear.2': 'دستکش‌ها کجا هستند؟',
    's.gear.3': 'من جلیقهٔ ایمنی‌ام را پوشیده‌ام.',
    's.danger.1': 'مواظب باش، زمین خیس است!',
    's.danger.2': 'خروجی اضطراری کجاست؟',
    's.danger.3': 'حادثه پیش آمده!',
    'l.alarm': 'آژیر آتش‌سوزی و تخلیه', // nieuw, nalezen // nagelezen AI 22 nov
    'w.alarm': 'آژیر خطر', // nieuw, nalezen // nagelezen AI 22 nov
    'w.ontruimen': 'تخلیه کردن (همه از ساختمان بیرون می‌روند)', // nieuw, nalezen // nagelezen AI 22 nov
    'w.vluchtroute': 'مسیر فرار اضطراری', // nieuw, nalezen // nagelezen AI 22 nov
    'w.trap': 'پله‌ها', // nieuw, nalezen // nagelezen AI 22 nov
    'w.verzamelplaats': 'محل تجمع (جایی که همه بیرون جمع می‌شوند)', // nieuw, nalezen // nagelezen AI 22 nov
    'w.brandblusser': 'کپسول آتش‌نشانی', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.1': 'کپسول آتش‌نشانی کجاست؟', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.2': 'باید ساختمان را تخلیه کنیم.', // nieuw, nalezen // nagelezen AI 22 nov
    's.alarm.3': 'از پله‌ها برو، نه با آسانسور.', // nieuw, nalezen // nagelezen AI 22 nov
    's.accident.1': 'همکارم زمین خورده.',
    's.accident.2': 'خودم را بریده‌ام.',
    's.accident.3': 'می‌خواهم یک حادثه را گزارش بدهم.',
    's.things.1': 'جعبه را روی پالت بگذار.',
    's.things.2': 'اسکنر کجاست؟',
    's.things.3': 'لیفتراک دارد می‌آید.',
    's.directions.1': 'جعبه سمت چپ است.',
    's.directions.2': 'با پاهایت بلند کن.',
    's.directions.3': 'برو سمت راست.',
    's.shift.1': 'شیفت من ساعت هفت شروع می‌شود.',
    's.shift.2': 'استراحت کی است؟',
    's.shift.3': 'ببخشید، دیر کردم.',
    's.sick.1': 'من امروز مریضم.',
    's.sick.2': 'کمرم درد می‌کند.',
    's.sick.3': 'دارم به دکتر زنگ می‌زنم.',
    'c.hello.q': 'شب خوبی داشته باشی!',
    'c.hello.a': 'تا فردا!',
    'c.people.q': 'اسمت چیست؟',
    'c.people.a': 'اسم من سارا است.',
    'l.arrive': 'روز اول: پیدا کردن راه',
    'w.ingang': 'ورودی',
    'w.receptie': 'پذیرش',
    'w.kantine': 'غذاخوری (سلف)',
    'w.kleedkamer': 'رختکن',
    'w.buddy': 'همراه (همکاری که اوایل کار کمکت می‌کند)',
    'w.vinden': 'پیدا کردن',
    's.arrive.1': 'باید پیش چه کسی خودم را معرفی کنم؟',
    's.arrive.2': 'رختکن را پیدا نمی‌کنم.',
    's.arrive.3': 'امروز همراهم کیست؟',
    'c.arrive.q': 'صبح بخیر، برای چه کاری آمده‌اید؟',
    'c.arrive.a': 'تازه‌واردم. امروز شروع می‌کنم.',
    'c.understand.q': 'متوجه شدی؟',
    'c.understand.a': 'نه، لطفاً یک بار دیگر.',
    'c.gear.q': 'کلاه ایمنی‌ات را داری؟',
    'c.gear.a': 'بله، سرم است.',
    'c.danger.q': 'حادثه پیش آمده؟',
    'c.danger.a': 'بله، با ۱۱۲ تماس بگیر!',
    'c.alarm.q': 'همه بیرون هستند؟', // nieuw, nalezen // nagelezen AI 22 nov
    'c.alarm.a': 'نه، همکارم هنوز نیامده.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.q': 'چه اتفاقی افتاده؟',
    'c.accident.a': 'افتاده. خونریزی دارد.',
    'l.notyet': 'این را هنوز یاد نگرفته‌ام',
    'w.nogniet': 'هنوز نه',
    'w.mogen': 'اجازه داشتن',
    'w.proberen': 'امتحان کردن، سعی کردن',
    'w.voordoen': 'عملاً نشان دادن (اول خودش انجامش می‌دهد)',
    'w.gevaarlijk': 'خطرناک',
    'w.uitleg': 'توضیح',
    's.notyet.1': 'این را هنوز یاد نگرفته‌ام.',
    's.notyet.2': 'هنوز توضیحی نگرفته‌ام.',
    's.notyet.3': 'اجازه دارم این کار را حالا تنهایی انجام بدهم؟',
    'c.notyet.q': 'امتحانش کن، آسان است.',
    'c.notyet.a': 'می‌توانی اول نشانم بدهی چطور انجامش بدهم؟', // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.things.q': 'این جعبه کجا برود؟',
    'c.things.a': 'این جعبه باید روی پالت برود.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.directions.q': 'چپ است یا راست؟', // nieuw, nalezen // nagelezen AI 15 dec
    'c.directions.a': 'راست است، کنار قفسه.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.shift.q': 'شیفتت کی شروع می‌شود؟',
    'c.shift.a': 'شیفتم فردا ساعت هفت شروع می‌شود.', // nieuw, nalezen // nagelezen AI 15 dec
    'c.sick.q': 'مریضی؟',
    'c.sick.a': 'بله، امروز خانه می‌مانم.',
    // Emergency phrases (phrasebook only)
    'p.call112': 'با 112 تماس بگیر!',
    'p.hurt': 'من زخمی شده‌ام.',
    // Logistiek at four lessons per unit (14 November 2026).
    'l.picking': "جمع کردن سفارش‌ها", // nieuw, nalezen // nagelezen AI 28 nov
    'w.artikel': "کالا (یک محصول)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vak': "خانهٔ قفسه (یک جا در قفسه)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.sticker': "استیکر، برچسب", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verzamelen': "جمع کردن، برداشتن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.ontbreken': "نبودن، کم بودن (آنجا نیست)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.locatie': "محل (کد جا، مثل A-12)", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.1': "کالاهای این سفارش را جمع می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.2': "این کالا نیست. خانهٔ قفسه خالی است.", // nieuw, nalezen // nagelezen AI 28 nov
    's.picking.3': "برچسب باید روی جعبه باشد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.picking.q': "کدام محل است؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.picking.a': "راهروی سه، خانهٔ دوازده است.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.loading': "بار زدن و خالی کردن بار", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrachtwagen': "کامیون", // nieuw, nalezen // nagelezen AI 28 nov
    'w.chauffeur': "راننده", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lossen': "خالی کردن بار (چیزها را از کامیون بیرون آوردن)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.pompwagen': "جک پالت (چرخ دستی‌ای که پالت را بلند می‌کند)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.folie': "سلفون (پلاستیک نازک دور پالت)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrachtbrief': "بارنامه (کاغذی که می‌گوید داخل کامیون چیست)", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.1': "کامیون کنار درِ چهار است.", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.2': "اول این پالت‌ها را خالی می‌کنیم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.loading.3': "راننده منتظر بارنامه است.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.loading.q': "این پالت آماده است؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.loading.a': "نه، هنوز باید دورش سلفون پیچیده شود.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'l.howto': "این را چطور انجام بدهم؟", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hoe': "چطور", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zo': "این‌طور، این‌جوری", // nieuw, nalezen // nagelezen AI 28 nov
    'w.moeilijk': "سخت", // nieuw, nalezen // nagelezen AI 28 nov
    'w.makkelijk': "آسان", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weten': "دانستن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.klopt': "درست است", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.1': "این را چطور باید انجام بدهم؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.2': "این برای من سخت است.", // nieuw, nalezen // nagelezen AI 28 nov
    's.howto.3': "این‌طور درست انجام می‌دهم؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.howto.q': "می‌دانی این چطور انجام می‌شود؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.howto.a': "نه، هنوز این را نمی‌دانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.mayask': "می‌توانم چیزی بپرسم؟", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vragen': "پرسیدن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wie': "چه کسی، کی", // nieuw, nalezen // nagelezen AI 28 nov
    'w.even': "یک لحظه", // nieuw, nalezen // nagelezen AI 28 nov
    'w.tijd': "وقت", // nieuw, nalezen // nagelezen AI 28 nov
    'w.storen': "مزاحم شدن (مزاحم کسی که سرش شلوغ است)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.twijfelen': "شک داشتن (مطمئن نیستی)", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.1': "می‌توانم چیزی بپرسم؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.2': "ببخشید که مزاحم می‌شوم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.mayask.3': "چه کسی می‌تواند به من کمک کند؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mayask.q': "سؤالی داری؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mayask.a': "بله. یک لحظه وقت داری؟", // nieuw, nalezen // nagelezen AI 28 nov
    'l.whereis': "کجاست؟", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hier': "اینجا", // nieuw, nalezen // nagelezen AI 28 nov
    'w.daar': "آنجا", // nieuw, nalezen // nagelezen AI 28 nov
    'w.kwijt': "گم‌شده (نمی‌توانی پیدایش کنی)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.uitgang': "خروجی", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanwijzen': "نشان دادن (نشان بدهی کجاست)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.naast': "کنارِ", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.1': "راه را گم کرده‌ام.", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.2': "خروجی کجاست؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.whereis.3': "دستشویی آنجاست، کنار غذاخوری.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.whereis.q': "می‌توانی پیدایش کنی؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.whereis.a': "نه. می‌توانی نشانش بدهی؟", // nieuw, nalezen // nagelezen AI 28 nov
    // "Tijd en rooster" and "Als het misgaat" at four lessons (23 November 2026): l.roster, l.breaks, l.wound and l.callhelp.
    'l.wound': "زخم‌های کوچک و سوختگی", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wond': "زخم", // nieuw, nalezen // nagelezen AI 28 nov
    'w.verband': "باند", // nieuw, nalezen // nagelezen AI 28 nov
    'w.koelen': "خنک کردن (با آب سرد)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.snee': "بریدگی (زخم کوچکی از چاقو یا چیز تیز)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.flauwvallen': "غش کردن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.oogdouche': "دوش چشم (آب برای شستن چشم‌ها)", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.1': "سوختگی را با آب خنک کن.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.2': "یک بریدگی کوچک است. روی زخم فشار بده.", // nieuw, nalezen // nagelezen AI 28 nov
    's.wound.3': "دوش چشم کجاست؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.q': "همکارم دارد غش می‌کند.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a': "بگذار کمی دراز بکشد. من کمک می‌آورم.", // nieuw, nalezen // nagelezen AI 28 nov
    'l.callhelp': "زنگ زدن به ۱۱۲", // nieuw, nalezen // nagelezen AI 28 nov
    'w.hulpdiensten': "خدمات اضطراری (آمبولانس، آتش‌نشانی، پلیس)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.straatnaam': "اسم خیابان", // nieuw, nalezen // nagelezen AI 28 nov
    'w.huisnummer': "پلاک خانه", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aanspreekbaar': "هوشیار (وقتی با او حرف می‌زنی واکنش نشان می‌دهد)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opwachten': "منتظر ماندن و استقبال کردن (از کسی کنار در)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.aandelijn': "پشت خط ماندن (قطع نمی‌کنی)", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.1': "به ۱۱۲ زنگ می‌زنم. آمبولانس لازم دارم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.2': "اسم خیابان و پلاک خانه چیست؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.callhelp.3': "کنار ورودی منتظر آمبولانس می‌مانم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.q': "وقتی با او حرف می‌زنی واکنش نشان می‌دهد؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a': "نه. واکنش نشان نمی‌دهد.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'l.lift': "بلند کردن ایمن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.knieen': "زانوها", // nieuw, nalezen // nagelezen AI 15 dec
    'w.buigen': "خم کردن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rechtop': "صاف (با کمر صاف)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.dichtbij': "نزدیک (کنار خودت)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.hulpmiddel': "وسیلهٔ کمکی (چرخ‌دستی یا بالابر که کار سنگین را انجام می‌دهد)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tegelijk': "هم‌زمان", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.1': "زانوهایت را خم کن. کمرت را صاف نگه دار.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.2': "جعبه را نزدیک بدنت نگه دار.", // nieuw, nalezen // nagelezen AI 15 dec
    's.lift.3': "این جعبه خیلی سنگین است. می‌شود یک لحظه کمک کنی؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lift.q': "با هم بلندش کنیم؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lift.a': "آره. با شمارهٔ سه هم‌زمان بلند می‌کنیم.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.nearmiss': "هشدار دادن و گزارش دادن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.onveilig': "ناایمن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.waarschuwen': "هشدار دادن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.bijnaongeluk': "شبه‌حادثه (نزدیک بود اتفاقی بیفتد، کسی آسیب ندید)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.snoer': "سیم (سیم برق دستگاه یا چراغ)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.plas': "چالهٔ آب (آب یا روغن روی زمین)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.omvallen': "افتادن، واژگون شدن", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.1': "مواظب باش، یک سیم روی زمین است.", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.2': "آن ستون بار نزدیک است بیفتد.", // nieuw, nalezen // nagelezen AI 15 dec
    's.nearmiss.3': "می‌خواهم یک شبه‌حادثه را گزارش بدهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.q': "کسی آسیب دیده؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a': "نه، ولی نزدیک بود اتفاقی بیفتد.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.roster': "برنامهٔ کاری‌ات", // nieuw, nalezen // nagelezen AI 28 nov
    'w.weekrooster': "برنامهٔ کاری هفتگی (چه کسی این هفته کی کار می‌کند)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.roosterapp': "اپ برنامهٔ کاری (شیفت‌هایت روی گوشی‌ات)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.beschikbaar': "در دسترس (آن موقع می‌توانی کار کنی)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.wijziging': "تغییر", // nieuw, nalezen // nagelezen AI 28 nov
    'w.invallen': "جای کسی کار کردن (برای کسی که نیست کار کردن)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.vrijedag': "روز تعطیل", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.1': "برنامهٔ کاری جدید در اپ است.", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.2': "شنبه در دسترسی؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.roster.3': "می‌توانی فردا جای سارا کار کنی؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roster.q': "در برنامهٔ کاری‌ات تغییری هست.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roster.a': "باشه. کدام روز باید کار کنم؟", // nieuw, nalezen // nagelezen AI 28 nov
    'l.breaks': "ساعت‌ها و استراحت‌ها", // nieuw, nalezen // nagelezen AI 28 nov
    'w.lunchpauze': "استراحت ناهار", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rusttijd': "زمان استراحت (وقت آزاد بین دو شیفت)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.werkdag': "روز کاری", // nieuw, nalezen // nagelezen AI 28 nov
    'w.urenlijst': "فهرست ساعت‌ها (جایی که ساعت‌هایی را که کار کردی می‌نویسی)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.eerderweg': "زودتر رفتن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.achterelkaar': "پشت سر هم (یکی بعد از دیگری)", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.1': "ساعت‌هایم را در فهرست ساعت‌ها می‌نویسم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.2': "می‌توانم امروز یک ساعت زودتر بروم؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.breaks.3': "شش روز پشت سر هم کار کرده‌ام.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.q': "استراحت ناهارت کی است؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a': "استراحت ناهارم ساعت دوازده است. نیم ساعت وقت دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    // eight new lessons (26 November 2026).
    'l.firstweeks': "هفته‌های اولت", // nieuw, nalezen // nagelezen AI 28 nov
    'w.rondleiding': "بازدید آشنایی (کسی ساختمان را به تو نشان می‌دهد)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.begeleider': "راهنما (همکاری که در هفته‌های اول کمکت می‌کند)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.notitieboekje': "دفترچهٔ یادداشت", // nieuw, nalezen // nagelezen AI 28 nov
    'w.meelopen': "همراه یک همکار رفتن (و دیدن اینکه چطور کار می‌کند)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.onthouden': "به خاطر سپردن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.zelfstandig': "مستقل (بدون کمک)", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.1': "می‌شود یک بار دیگر نشانم بدهی؟", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.2': "امروز همراه سارا می‌روم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.firstweeks.3': "آن را در دفترچهٔ یادداشتم می‌نویسم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.q': "همه چیزِ بازدید آشنایی یادت هست؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a': "تقریباً همه چیز. غذاخوری کجا بود؟", // nieuw, nalezen // nagelezen AI 28 nov
    'l.orderpick': "جمع‌آوری سفارش و ریچ‌تراک", // nieuw, nalezen // nagelezen AI 28 nov
    'w.orderpicker': "جمع‌کنندهٔ سفارش (کارگری که سفارش‌ها را جمع می‌کند؛ همچنین وسیلهٔ کوچکی که رویش می‌ایستی تا از بالا کالا برداری)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.reachtruck': "ریچ‌تراک (لیفتراکی برای قفسه‌های خیلی بلند؛ شاخک‌هایش جلو می‌روند)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.picklijst': "فهرست برداشت (فهرست کالاهایی که باید جمع کنی)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.scannen': "اسکن کردن", // nieuw, nalezen // nagelezen AI 28 nov
    'w.voetganger': "عابر پیاده (کسی که پیاده است)", // nieuw, nalezen // nagelezen AI 28 nov
    'w.opwarmen': "گرم شدن (در یک جای گرم، بعد از کار در سرما)", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.1': "هر کالای فهرست برداشت را اسکن می‌کنم.", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.2': "عابران پیاده روی مسیر عابر راه می‌روند.", // nieuw, nalezen // nagelezen AI 28 nov
    's.orderpick.3': "در اتاق انجماد لباس گرم می‌پوشم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.q': "می‌توانی یک لحظه با ریچ‌تراک کار کنی؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a': "نه، اجازه ندارم. برایش آموزش ندیده‌ام.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Basis" (u.basis, 5 December 2026).
    'u.basis': "(مرور) پایه‌ها", // nieuw, nalezen // nagelezen AI 15 dec
    'l.pronouns': "من، تو، ما، آن‌ها", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ik': "من", // nieuw, nalezen // nagelezen AI 15 dec
    'w.jij': "تو (همچنین: je)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.wij': "ما (همچنین: we)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ze': "آن‌ها (همچنین: ze)", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.1': "من Jada هستم. تو کی هستی؟", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.2': "ما همکاریم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.pronouns.3': "آن‌ها به من کمک می‌کنند.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pronouns.q': "آن‌ها تازه‌واردند؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.pronouns.a': "بله. ما به آن‌ها کمک می‌کنیم.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.haveandbe': "من هستم، من دارم", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikben': "من هستم (از zijn: بودن)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikheb': "من دارم (از hebben: داشتن)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.niet': "نه، نَ… (منفی)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.geen': "هیچ، ندارم (پیش از یک چیز: geen tijd = وقت ندارم)", // nieuw, nalezen // nagelezen AI 15 dec
    's.haveandbe.1': "وقت ندارم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.haveandbe.2': "من رئیس نیستم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.haveandbe.3': "من تازه شروع کرده‌ام. هنوز buddy ندارم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.q': "یک لحظه وقت داری؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a': "نه، ببخشید. الان وقت ندارم.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.onetofour': "یک تا چهار", // nieuw, nalezen // nagelezen AI 15 dec
    'w.een': "یک (1)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twee': "دو (2)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.drie': "سه (3)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vier': "چهار (4)", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.1': "دو همکار دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.2': "ما یک رئیس داریم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.onetofour.3': "یک، دو، سه، چهار: درست است.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.q': "شما سه نفرید؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a': "نه، ما چهار نفریم.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.mustcan': "باید، می‌توانم", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikmoet': "باید (از moeten)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikkan': "می‌توانم (از kunnen)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikwil': "می‌خواهم (از willen)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.ikmag': "اجازه دارم (از mogen)", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.1': "باید به دستشویی بروم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.2': "نمی‌توانم پیدایش کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.mustcan.3': "می‌خواهم کمک کنم. اجازه هست؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.q': "می‌توانی به من کمک کنی؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a': "بله، می‌توانم. چه کار باید بکنم؟", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fivetoeight': "پنج تا هشت", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vijf': "پنج (5)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zes': "شش (6)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zeven': "هفت (7)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.acht': "هشت (8)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.1': "ساعت هفت شروع می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.2': "شش و دو می‌شود هشت.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fivetoeight.3': "پنج بار دیگر.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.q': "امروز چند همکار هستند؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a': "ما هشت نفریم: هفت همکار و من.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.ninetotwelve': "نه تا دوازده", // nieuw, nalezen // nagelezen AI 15 dec
    'w.negen': "نه (9)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tien': "ده (10)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.elf': "یازده (11)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twaalf': "دوازده (12)", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.1': "ساعت دوازده اینجا هستم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.2': "یازده یا دوازده؟ لطفاً یک بار دیگر.", // nieuw, nalezen // nagelezen AI 15 dec
    's.ninetotwelve.3': "ما ده نفریم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.q': "ساعت ده شروع می‌کنی؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a': "نه، ساعت نه شروع می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.fourteen': "چهارده تا هجده", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veertien': "چهارده (14)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.vijftien': "پانزده (15)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zestien': "شانزده (16)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.achttien': "هجده (18)", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.1': "پانزده ساعت کار می‌کنم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.2': "نه، شانزده نه: چهارده.", // nieuw, nalezen // nagelezen AI 15 dec
    's.fourteen.3': "ما شانزده همکاریم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.q': "چند سالت است؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a': "هجده سالم است.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.twenty': "بیست، زیاد، بیشتر", // nieuw, nalezen // nagelezen AI 15 dec
    'w.negentien': "نوزده (19)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.twintig': "بیست (20)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.veel': "زیاد، خیلی", // nieuw, nalezen // nagelezen AI 15 dec
    'w.meerdan': "بیشتر از", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.1': "بیست بیشتر از ده است.", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.2': "خیلی سؤال دارم.", // nieuw, nalezen // nagelezen AI 15 dec
    's.twenty.3': "نوزده سالم است، نه بیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.q': "کار زیادی است؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a': "بله، زیاد. ولی سخت نیست.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};

export default lang;
