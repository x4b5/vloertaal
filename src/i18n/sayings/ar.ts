import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'هكذا يقولونها',
    tagSaying: 'تعبير',
    literally: 'حرفياً:',
    itMeans: 'يعني:',
  },
  gloss: {
    'u.sayings': 'الأمثال والتعابير',
    'l.easy': 'عندما يسير العمل جيداً',
    'w.eitje': 'سهل جداً',
    'w.eitje.lit': 'بيضة صغيرة',
    'w.alseentrein': 'جيد جداً، بدون مشاكل',
    'w.alseentrein.lit': 'مثل القطار',
    'w.mouwen': 'يبدأ العمل بجد',
    'w.mouwen.lit': 'الأيدي خارج الأكمام',
    'w.handje': 'يساعد قليلاً',
    'w.handje.lit': 'يساعد بيد صغيرة',
    'w.knie': 'يعرف كيف يفعله جيداً',
    'w.knie.lit': 'يكون الشيء عنده تحت الركبة',
    'w.bakker': 'تمّ، انتهى الأمر',
    'w.bakker.lit': 'للخبّاز',
    's.easy.1': 'هذا العمل الصغير سهل جداً.',
    's.easy.2': 'العمل يسير بشكل جيد جداً.',
    's.easy.3': 'هيا، لنبدأ العمل.',
    'c.easy.q': { m: 'هل يمكنك أن تساعد لحظة؟', f: 'هل يمكنك أن تساعدي لحظة؟' },
    'c.easy.a': 'نعم، طبعاً، سآتي حالاً.',
    'c.easy.a.why': '«Een handje helpen» طلب للمساعدة: الرد هو نعم، ثم الذهاب للمساعدة.',
    'l.plain': 'قول الأمور كما هي',
    'w.aandebel': 'يحذّر الآخرين أن هناك مشكلة',
    'w.aandebel.lit': 'يشدّ الجرس',
    'w.tandvlees': 'يكون متعباً جداً',
    'w.tandvlees.lit': 'يمشي على لثته',
    'w.deur': 'يقول الأمر مباشرة، بدون مقدمة طويلة',
    'w.deur.lit': 'يقع في البيت مع الباب',
    'w.blad': 'يقول بصراحة ما يفكر فيه',
    'w.blad.lit': 'لا يضع ورقة شجر أمام فمه',
    'w.pijpenstelen': 'المطر شديد جداً',
    'w.pijpenstelen.lit': 'إنها تمطر عيدان غلايين',
    'w.hart': 'كلمات لطيفة تعطي الشجاعة',
    'w.hart.lit': 'قلب تحت الحزام',
    's.plain.1': { m: 'تكلّم عندما يكون الوضع غير آمن.', f: 'تكلّمي عندما يكون الوضع غير آمن.' },
    's.plain.2': { m: 'أنا متعب جداً حقاً.', f: 'أنا متعبة جداً حقاً.' },
    's.plain.3': 'سأدخل في الموضوع مباشرة.',
    'c.plain.q': 'المطر شديد جداً!',
    'c.plain.a': 'إذن سآخذ الحافلة اليوم.',
    'c.plain.a.why': 'مطر شديد جداً: الحافلة تحميك من المطر.',
    'c.easy': 'الأمثال: الكلمات تعني شيئاً آخر',
    'c.easy.b': { m: 'الناس هنا يستخدمون الأمثال كثيراً، في العمل أيضاً. الكلمات تقول شيئاً، لكنها تعني شيئاً آخر. «Een eitje» هي بيضة صغيرة، لكنها تعني: سهل جداً. لست مضطراً أن تستخدم الأمثال بنفسك. لا تفهم تعبيراً؟ إذن اسأل ببساطة ماذا يعني.', f: 'الناس هنا يستخدمون الأمثال كثيراً، في العمل أيضاً. الكلمات تقول شيئاً، لكنها تعني شيئاً آخر. «Een eitje» هي بيضة صغيرة، لكنها تعني: سهل جداً. لست مضطرة أن تستخدمي الأمثال بنفسك. لا تفهمين تعبيراً؟ إذن اسألي ببساطة ماذا يعني.' }, // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'ماذا تقصد بذلك؟',
    'c.easy.s': 'زميلك ينظر إلى المهمة الجديدة ويقول: «Dat is een eitje!». ماذا يقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'c.easy.o1': 'المهمة سهلة جداً.',
    'c.easy.o2': 'يريد أن يأكل بيضة.',
    'c.easy.o3': 'المهمة صعبة جداً.',
    'c.easy.w': '«Een eitje» يعني: سهل جداً. زميلك يظن أن المهمة ستنتهي بسرعة.',
    'c.plain': 'قول الأشياء مباشرة',
    'c.plain.b': { m: 'الزملاء الهولنديون يقولون غالباً ما يفكرون فيه بشكل مباشر. أحياناً يبدؤون بمثل: «Ik neem geen blad voor de mond.» (لا أضع ورقة أمام فمي). هذا يعني: سأقول بصراحة ما أفكر فيه. هم لا يقصدون بذلك قلة الأدب. يمكنك أنت أيضاً أن تقول بصراحة ما تفكر فيه، بهدوء.', f: 'الزملاء الهولنديون يقولون غالباً ما يفكرون فيه بشكل مباشر. أحياناً يبدؤون بمثل: «Ik neem geen blad voor de mond.» (لا أضع ورقة أمام فمي). هذا يعني: سأقول بصراحة ما أفكر فيه. هم لا يقصدون بذلك قلة الأدب. يمكنك أنت أيضاً أن تقولي بصراحة ما تفكرين فيه، بهدوء.' },
    'c.plain.p': 'هل يمكنني أن أقول بصراحة ما أفكر فيه؟',
    'c.plain.s': 'مشرفتك تقول: «Ik neem geen blad voor de mond». ماذا تقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'c.plain.o1': 'ستقول بصراحة ما تفكر فيه.',
    'c.plain.o2': 'لا تريد أن تتكلم.',
    'c.plain.o3': 'هي تأكل ورقة شجر.',
    'c.plain.w': '«Geen blad voor de mond nemen» يعني: أن يقول الشخص بصراحة وبشكل مباشر ما يفكر فيه. كثير من الهولنديين يرون ذلك أمراً عادياً في العمل.',
    'zg.zeil.lit': { m: 'هل تُبقي عيناً صغيرة على الشراع؟', f: 'هل تُبقين عيناً صغيرة على الشراع؟' },
    'zg.zeil.m': { m: 'هل تنتبه أن كل شيء يسير جيداً وبأمان؟', f: 'هل تنتبهين أن كل شيء يسير جيداً وبأمان؟' },
    'zg.zeil.s': 'مشرفتك يجب أن تذهب لحظة. تقول: «Hou je een oogje in het zeil?». ماذا تقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.zeil.o1': { m: "راقب وهي غائبة.", f: "راقبي وهي غائبة." }, // nagelezen (2e lezing) // nagelezen AI 22 nov
    'zg.zeil.o2': { m: 'اذهب وانظر إلى قارب.', f: 'اذهبي وانظري إلى قارب.' },
    'zg.zeil.o3': { m: 'أغمض عينيك لحظة.', f: 'أغمضي عينيك لحظة.' },
    'zg.zeil.w': { m: '«Een oogje in het zeil houden» يعني: الانتباه أن كل شيء يسير جيداً. لست متأكداً ماذا تراقب؟ اسألها قبل أن تذهب.', f: '«Een oogje in het zeil houden» يعني: الانتباه أن كل شيء يسير جيداً. لست متأكدة ماذا تراقبين؟ اسأليها قبل أن تذهب.' },
    'zg.lekker.lit': { m: 'لا أشعر أنني لذيذ.', f: 'لا أشعر أنني لذيذة.' },
    'zg.lekker.m': { m: 'أشعر أنني مريض قليلاً.', f: 'أشعر أنني مريضة قليلاً.' },
    'zg.lekker.s': 'زميل يتصل بك في الصباح: «Ik voel me niet lekker». ماذا يقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.lekker.o1': 'يشعر أنه مريض.',
    'zg.lekker.o2': 'لم يعجبه فطوره.',
    'zg.lekker.o3': 'هو سعيد جداً.',
    'zg.lekker.w': { m: '«Lekker» تُقال عن الطعام أيضاً، لكن «niet lekker» هنا تعني: مريض قليلاً. يمكنك أن تقولها بنفسك عندما تبلّغ أنك مريض.', f: '«Lekker» تُقال عن الطعام أيضاً، لكن «niet lekker» هنا تعني: مريض قليلاً. يمكنك أن تقوليها بنفسك عندما تبلّغين أنك مريضة.' },
    'zg.batterij.lit': 'سأشحن بطاريتي.',
    'zg.batterij.m': 'سأرتاح، حتى تعود لي الطاقة.',
    'zg.batterij.s': 'قبل أيام إجازتها تقول زميلتك: «Ik ga even mijn batterij opladen». ماذا تقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.batterij.o1': 'ستأخذ راحة.',
    'zg.batterij.o2': 'بطارية هاتفها فارغة.',
    'zg.batterij.o3': 'ستعمل ساعات إضافية.',
    'zg.batterij.w': 'في هذا التعبير الناس مثل الهواتف: بعد الراحة تعود الطاقة. أيام الإجازة هي لذلك.',
    'zg.pluis.lit': 'هناك شيء غير زغبي.',
    'zg.pluis.m': 'هناك شيء غير صحيح، أو لا يمكن الوثوق به.',
    'zg.pluis.s': { m: 'تحكي لصديق عن عمل: بدون عقد، والأجر نقداً، ويجب أن تعطي جواز سفرك. صديقك يقول: «Er is iets niet pluis». ماذا يقصد؟', f: 'تحكين لصديق عن عمل: بدون عقد، والأجر نقداً، ويجب أن تعطي جواز سفرك. صديقك يقول: «Er is iets niet pluis». ماذا يقصد؟' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.pluis.o1': 'هناك شيء غير صحيح في هذا العمل.',
    'zg.pluis.o2': 'العمل ناعم ولطيف.',
    'zg.pluis.o3': 'يجب أن تشتري ملابس جديدة.',
    'zg.pluis.w': '«Niet pluis» تعني: غير صحيح، لا يمكن الوثوق به. عدم وجود عقد وإعطاء جواز سفرك علامات تحذير.',
    'zg.oefening.lit': 'التمرين يلد الفن.',
    'zg.oefening.m': 'من يتمرن كثيراً يصبح جيداً فيه.',
    'zg.oefening.s': { m: 'تجد الدورة صعبة. معلمتك تقول: «Oefening baart kunst». ماذا تقصد؟', f: 'تجدين الدورة صعبة. معلمتك تقول: «Oefening baart kunst». ماذا تقصد؟' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.oefening.o1': { m: 'استمر في التمرين، وستصبح جيداً فيه.', f: 'استمري في التمرين، وستصبحين جيدة فيه.' },
    'zg.oefening.o2': { m: 'يجب أن تذهب إلى درس فن.', f: 'يجب أن تذهبي إلى درس فن.' },
    'zg.oefening.o3': { m: 'توقف، إنه صعب جداً عليك.', f: 'توقفي، إنه صعب جداً عليك.' },
    'zg.oefening.w': { m: 'هذا مثل: بالتمرين تصبح أفضل. وهذا صحيح لتعلم الهولندية أيضاً.', f: 'هذا مثل: بالتمرين تصبحين أفضل. وهذا صحيح لتعلم الهولندية أيضاً.' },
    'zg.zwartwit.lit': { m: "تأكّد أن يكون عندك أسود على أبيض.", f: "تأكّدي أن يكون عندكِ أسود على أبيض." }, // nagelezen (2e lezing)
    'zg.zwartwit.m': { m: "تأكّد أن يكون عندك على ورق، مكتوباً.", f: "تأكّدي أن يكون عندكِ على ورق، مكتوباً." }, // nagelezen (2e lezing)
    'zg.zwartwit.s': 'مديرك يعدك بأجر أكثر. زميلتك تقول: «Zorg dat je het zwart op wit hebt». ماذا تقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.zwartwit.o1': { m: 'اطلب الوعد مكتوباً.', f: 'اطلبي الوعد مكتوباً.' },
    'zg.zwartwit.o2': { m: 'اطلب ورقاً أسود وأبيض.', f: 'اطلبي ورقاً أسود وأبيض.' },
    'zg.zwartwit.o3': { m: 'لا تسأل عن شيء.', f: 'لا تسألي عن شيء.' },
    'zg.zwartwit.w': { m: 'الشيء المكتوب دليل. للأجر وساعات العمل وعقدك، اطلبه «zwart op wit».', f: 'الشيء المكتوب دليل. للأجر وساعات العمل وعقدك، اطلبيه «zwart op wit».' },
    'zg.temooi.lit': 'هذا أجمل من أن يكون حقيقياً.',
    'zg.temooi.m': 'يبدو جيداً جداً، لذلك على الأرجح ليس حقيقياً.',
    'zg.temooi.s': { m: 'تصلك رسالة: «ربحت 1000 يورو! أرسل بياناتك البنكية». جارتك تقول: «Dat is te mooi om waar te zijn». ماذا تقصد؟', f: 'تصلك رسالة: «ربحتِ 1000 يورو! أرسلي بياناتك البنكية». جارتك تقول: «Dat is te mooi om waar te zijn». ماذا تقصد؟' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.temooi.o1': 'على الأرجح هي خدعة.',
    'zg.temooi.o2': { m: 'أنت محظوظ: أرسلها بسرعة.', f: 'أنت محظوظة: أرسليها بسرعة.' },
    'zg.temooi.o3': 'الرسالة جميلة جداً.',
    'zg.temooi.w': { m: 'العروض التي تبدو جيدة جداً تكون غالباً احتيالاً. لا ترسل بياناتك البنكية أبداً.', f: 'العروض التي تبدو جيدة جداً تكون غالباً احتيالاً. لا ترسلي بياناتك البنكية أبداً.' },
    'zg.haast.lit': 'السرعة المستعجلة نادراً ما تكون جيدة.',
    'zg.haast.m': 'عند الاستعجال، غالباً ما تسوء الأمور.',
    'zg.haast.s': { m: 'أنت متأخر وتريد أن تعبر الإشارة الحمراء بالدراجة. زميلك يقول: «Haastige spoed is zelden goed». ماذا يقصد؟', f: 'أنت متأخرة وتريدين أن تعبري الإشارة الحمراء بالدراجة. زميلك يقول: «Haastige spoed is zelden goed». ماذا يقصد؟' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.haast.o1': { m: 'لا تستعجل: هذا ليس آمناً.', f: 'لا تستعجلي: هذا ليس آمناً.' },
    'zg.haast.o2': { m: 'اركب الدراجة بسرعة أكبر.', f: 'اركبي الدراجة بسرعة أكبر.' },
    'zg.haast.o3': { m: 'خذ القطار في المرة القادمة.', f: 'خذي القطار في المرة القادمة.' },
    'zg.haast.w': 'هذا المثل يعني: الاستعجال يسبب الأخطاء غالباً. التأخر بضع دقائق أفضل من حادث.',
    'zg.waagt.lit': 'من لا يجرؤ، لا يربح.',
    'zg.waagt.m': { m: 'يجب أن تحاول، وإلا لن تنجح أبداً.', f: 'يجب أن تحاولي، وإلا لن تنجحي أبداً.' },
    'zg.waagt.s': { m: 'ترى وظيفة، لكنك تظن أن لغتك الهولندية ليست جيدة بما يكفي. مدرّبتك تقول: «Wie niet waagt, die niet wint». ماذا تقصد؟', f: 'ترين وظيفة، لكنك تظنين أن لغتك الهولندية ليست جيدة بما يكفي. مدرّبتك تقول: «Wie niet waagt, die niet wint». ماذا تقصد؟' }, // nieuw, nalezen // nagelezen AI 15 dec
    'zg.waagt.o1': { m: 'قدّم طلبك: لا يمكنك أن تحصل عليها إلا إذا حاولت.', f: 'قدّمي طلبك: لا يمكنك أن تحصلي عليها إلا إذا حاولت.' },
    'zg.waagt.o2': { m: 'لا تقدّم طلباً لهذه الوظيفة.', f: 'لا تقدّمي طلباً لهذه الوظيفة.' },
    'zg.waagt.o3': { m: 'يجب أن تلعب لعبة لتربح.', f: 'يجب أن تلعبي لعبة لتربحي.' },
    'zg.waagt.w': { m: 'هذا المثل يقول لك أن تحاول. تقديم الطلب لا يكلّف كثيراً، وتتعلم شيئاً من كل محاولة.', f: 'هذا المثل يقول لك أن تحاولي. تقديم الطلب لا يكلّف كثيراً، وتتعلمين شيئاً من كل محاولة.' },
    'zg.koning.lit': 'الزبون ملك.',
    'zg.koning.m': { m: 'الزبون مهم جداً: ساعده جيداً وبلطف.', f: 'الزبون مهم جداً: ساعديه جيداً وبلطف.' },
    'zg.koning.s': 'زبون غير لطيف قليلاً. مشرفك يقول: «De klant is koning». ماذا يقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.koning.o1': { m: 'ابقَ لطيفاً وساعد الزبون جيداً.', f: 'ابقَي لطيفة وساعدي الزبون جيداً.' },
    'zg.koning.o2': 'الزبون ملك حقيقي.',
    'zg.koning.o3': { m: 'اطلب من الزبون أن يغادر.', f: 'اطلبي من الزبون أن يغادر.' },
    'zg.koning.w': { m: 'في المتجر الزبون أولاً، لذلك تبقى مؤدباً. هل الزبون وقح أو يهدد؟ إذن نادِ مشرفك.', f: 'في المتجر الزبون أولاً، لذلك تبقين مؤدبة. هل الزبون وقح أو يهدد؟ إذن نادي مشرفك.' },
    'zg.tijdgeld.lit': 'الوقت مال.',
    'zg.tijdgeld.m': { m: 'الوقت ثمين: لا تضيّعه.', f: 'الوقت ثمين: لا تضيّعيه.' },
    'zg.tijdgeld.s': 'مديرك يريد أن تُحمَّل الشاحنة بسرعة. يقول: «Tijd is geld». ماذا يقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.tijdgeld.o1': { m: "اعمل بسرعة، لا تضيّع الوقت.", f: "اعملي بسرعة، لا تضيّعي الوقت." }, // nagelezen (2e lezing) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': { m: 'تحصل على مال لأنك تأتي متأخراً.', f: 'تحصلين على مال لأنك تأتين متأخرة.' },
    'zg.tijdgeld.o3': 'الساعة غالية جداً.',
    'zg.tijdgeld.w': 'هذا التعبير يعني أن الوقت ثمين. لكنه ليس أبداً سبباً لعمل غير آمن أو لساعات بدون أجر.',
    'zg.eindjes.lit': 'من الصعب ربط الأطراف الصغيرة ببعضها.',
    'zg.eindjes.m': 'من الصعب دفع ثمن كل شيء بالمال الموجود.',
    'zg.eindjes.s': 'زميلة تقول: «Het is moeilijk om de eindjes aan elkaar te knopen». ماذا تقصد؟', // nieuw, nalezen // nagelezen AI 15 dec
    'zg.eindjes.o1': 'ليس عندها مال كافٍ لكل شيء.',
    'zg.eindjes.o2': 'لا تستطيع أن تربط حذاءها.',
    'zg.eindjes.o3': 'هي تتعلم الخياطة.',
    'zg.eindjes.w': { m: 'كثير من الناس يعرفون هذا. عندك مشاكل مالية؟ اطلب المساعدة مبكراً، مثلاً من البلدية (gemeente).', f: 'كثير من الناس يعرفون هذا. عندك مشاكل مالية؟ اطلبي المساعدة مبكراً، مثلاً من البلدية (gemeente).' },
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "عندما يزيد ضغط العمل", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "يعمل أسرع قليلاً", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "يضيف سنّاً صغيرة (من ترس)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "يخرج عن السيطرة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "يمشي خارج اليد", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "يتكيّف بسرعة مع شيء جديد", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "يبدّل الغيار بسرعة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "يسير بسلاسة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "يمشي على عجلات صغيرة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "يعمل أقل ما يمكن", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "يمشي الحوافّ الصغيرة عنه", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "يعمل ليلاً ونهاراً، بدون توقّف", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'w.klokrond.lit': "يعمل الساعة دورةً كاملة", // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.busyday.1': "يجب أن نعمل أسرع قليلاً.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "الوضع يخرج عن السيطرة. أحتاج إلى مساعدة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "لحسن الحظ، كل شيء يسير بسلاسة من جديد.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': { m: "تغيّر جدول العمل. هل يمكنك أن تتكيّف بسرعة؟", f: "تغيّر جدول العمل. هل يمكنك أن تتكيّفي بسرعة؟", x: "تغيّر جدول العمل. هل التكيّف بسرعة ممكن؟" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "نعم، طبعاً. ماذا يجب أن أفعل أولاً الآن؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "أمثال لأوقات الضغط", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': { m: "عندما يكون العمل كثيراً، تسمع غالباً أمثالاً عن السرعة. «Een tandje bijzetten» يعني: العمل أسرع قليلاً. «Het loopt uit de hand» يعني: الوضع يخرج عن السيطرة. هل الأمر كثير عليك؟ قل ذلك في الوقت المناسب. العمل الأسرع يجب ألّا يجعل العمل أقل أماناً أبداً.", f: "عندما يكون العمل كثيراً، تسمعين غالباً أمثالاً عن السرعة. «Een tandje bijzetten» يعني: العمل أسرع قليلاً. «Het loopt uit de hand» يعني: الوضع يخرج عن السيطرة. هل الأمر كثير عليكِ؟ قولي ذلك في الوقت المناسب. العمل الأسرع يجب ألّا يجعل العمل أقل أماناً أبداً.", x: "عندما يكون العمل كثيراً، تُسمع غالباً أمثال عن السرعة. «Een tandje bijzetten» يعني: العمل أسرع قليلاً. «Het loopt uit de hand» يعني: الوضع يخرج عن السيطرة. هل الأمر أكثر من اللازم؟ يجب قول ذلك في الوقت المناسب. العمل الأسرع يجب ألّا يجعل العمل أقل أماناً أبداً." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "صار الأمر كثيراً جداً. هل يمكنك أن تساعدني؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "مشرفتك تقول: «We moeten een tandje bijzetten.» (حرفياً: يجب أن نضيف سنّاً صغيرة.) ماذا تقصد؟", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "يجب أن نعمل أسرع قليلاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "يجب أن نصلح آلة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "يمكننا أن نذهب إلى البيت مبكراً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "«Een tandje bijzetten» يأتي على الأرجح من تروس الآلة أو الدراجة. يعني: الإسراع قليلاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "استعداد للتغيير، وسؤال عمّا يأتي أولاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "عندما يحدث خطأ", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "يرتكب خطأً صغيراً", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "يُسقط غرزة صغيرة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "لننسَ الأمر، هو مغفور", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "رمل فوقه", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "يُكشف أمره (كذبة أو حيلة)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "يسقط من خلال السلّة", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "يتكلّمون معاً ليجدوا حلاً", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "يضعون الرؤوس معاً", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "يفعل أكثر مما يُسمح له", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "يخرج خارج دفتره الصغير", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "يصلح الفوضى (غالباً فوضى سبّبها شخص آخر)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "يزيل الركام", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': "عذراً، ارتكبت خطأً صغيراً.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "لنتكلّم معاً لنجد حلاً.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "لا أقرّر ذلك بنفسي. هذا سيكون أكثر مما يُسمح لي به.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "انتهى الأمر على خير. لننسَ الأمر!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "شكراً. في المرة القادمة سأنتبه أكثر.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "بعد الخطأ: «zand erover»", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': { m: "الجميع يخطئون في العمل. قل ذلك فوراً، واعتذر. غالباً يكون الجواب مثلاً: «Zand erover.» (رمل فوقه.) هذا يعني: الأمر مغفور، لننسَه. «Een steekje laten vallen» يعني: ارتكاب خطأ صغير. لا داعي لأن تخجل من الخطأ هنا. إخفاؤه أسوأ.", f: "الجميع يخطئون في العمل. قولي ذلك فوراً، واعتذري. غالباً يكون الجواب مثلاً: «Zand erover.» (رمل فوقه.) هذا يعني: الأمر مغفور، لننسَه. «Een steekje laten vallen» يعني: ارتكاب خطأ صغير. لا داعي لأن تخجلي من الخطأ هنا. إخفاؤه أسوأ.", x: "الجميع يخطئون في العمل. الأفضل قول ذلك فوراً، والاعتذار. غالباً يكون الجواب مثلاً: «Zand erover.» (رمل فوقه.) هذا يعني: الأمر مغفور، لننسَه. «Een steekje laten vallen» يعني: ارتكاب خطأ صغير. لا داعي للخجل من الخطأ هنا. إخفاؤه أسوأ." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "عذراً، كان هذا خطئي.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': { m: "أخطأتَ واعتذرتَ. مشرفتك تقول: «Zand erover.» (حرفياً: رمل فوقه.) ماذا تقصد؟", f: "أخطأتِ واعتذرتِ. مشرفتك تقول: «Zand erover.» (حرفياً: رمل فوقه.) ماذا تقصد؟", x: "حدث خطأ، وتمّ الاعتذار. المشرفة تقول: «Zand erover.» (حرفياً: رمل فوقه.) ماذا تقصد؟" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "الأمر مغفور، لننسَه.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': { m: "يجب أن تكنس الأرض.", f: "يجب أن تكنسي الأرض.", x: "يجب كنس الأرض." }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "ما زالت غاضبة منك.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "«Zand erover» يعني: لن نتكلّم عن الأمر بعد الآن. خطؤك مغفور.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "شكر، ووعد بالانتباه أكثر.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
