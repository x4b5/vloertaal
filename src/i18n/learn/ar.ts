import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: { m: "لا حاجة للميكروفون. قلها بصوت عالٍ، ثم تابع.", f: "لا حاجة للميكروفون. قوليها بصوت عالٍ، ثم تابعي." },
    micRetry: { m: "جرّب الميكروفون مرة أخرى", f: "جرّبي الميكروفون مرة أخرى" },
    micFailed: { m: "لم يعمل الميكروفون. قلها بصوت عالٍ، ثم تابع.", f: "لم يعمل الميكروفون. قوليها بصوت عالٍ، ثم تابعي." },
    micRefused: { m: "لا يُسمح للتطبيق باستخدام الميكروفون. يمكنك تشغيله.", f: "لا يُسمح للتطبيق باستخدام الميكروفون. يمكنكِ تشغيله.", x: "لا يُسمح للتطبيق باستخدام الميكروفون. يمكن تشغيله." }, // nieuw, nalezen // nagelezen AI 28 nov
    micTurnOn: { m: "شغّل الميكروفون", f: "شغّلي الميكروفون", x: "تشغيل الميكروفون" }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIos: { m: "اضغط على «•••» أو «aA» في شريط العنوان › إعدادات موقع الويب › الميكروفون › سماح. أو: الإعدادات › التطبيقات › Safari › الميكروفون. ثم اضغط على الزر في الأسفل.", f: "اضغطي على «•••» أو «aA» في شريط العنوان › إعدادات موقع الويب › الميكروفون › سماح. أو: الإعدادات › التطبيقات › Safari › الميكروفون. ثم اضغطي على الزر في الأسفل.", x: "الخطوات: «•••» أو «aA» في شريط العنوان › إعدادات موقع الويب › الميكروفون › سماح. أو: الإعدادات › التطبيقات › Safari › الميكروفون. ثم الزر في الأسفل." }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: { m: "اضغط على الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. أو: الإعدادات › التطبيقات › {app} › الميكروفون. ثم اضغط على الزر في الأسفل.", f: "اضغطي على الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. أو: الإعدادات › التطبيقات › {app} › الميكروفون. ثم اضغطي على الزر في الأسفل.", x: "الخطوات: الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. أو: الإعدادات › التطبيقات › {app} › الميكروفون. ثم الزر في الأسفل." }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: { m: "اضغط على الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. ثم اضغط على الزر في الأسفل.", f: "اضغطي على الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. ثم اضغطي على الزر في الأسفل.", x: "الخطوات: الرمز بجانب عنوان الموقع › الأذونات › الميكروفون › السماح. ثم الزر في الأسفل." }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: { m: "اضغط مطولاً على رمز Vloertaal في الشاشة الرئيسية › معلومات التطبيق › الأذونات › الميكروفون › السماح. ثم اضغط على الزر في الأسفل.", f: "اضغطي مطولاً على رمز Vloertaal في الشاشة الرئيسية › معلومات التطبيق › الأذونات › الميكروفون › السماح. ثم اضغطي على الزر في الأسفل.", x: "الخطوات: ضغط مطوّل على رمز Vloertaal في الشاشة الرئيسية › معلومات التطبيق › الأذونات › الميكروفون › السماح. ثم الزر في الأسفل." }, // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: { m: "انقر على الرمز بجانب عنوان الموقع › الميكروفون › السماح. ثم انقر على الزر في الأسفل.", f: "انقري على الرمز بجانب عنوان الموقع › الميكروفون › السماح. ثم انقري على الزر في الأسفل.", x: "الخطوات: الرمز بجانب عنوان الموقع › الميكروفون › السماح. ثم الزر في الأسفل." }, // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "أيّ صورة هي؟",
    sayAloudInstead: { m: "قلها بصوت عالٍ بدلاً من ذلك", f: "قوليها بصوت عالٍ بدلاً من ذلك" },
    wordsPractised: "كلمات تم التدرّب عليها",
    reviewComplete: "انتهت المراجعة!",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "المزيد من الهولندية، خارج التطبيق", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: { m: "تدرّب قليلاً كل يوم، خارج التطبيق أيضاً.", f: "تدرّبي قليلاً كل يوم، خارج التطبيق أيضاً.", x: "التدرّب قليلاً كل يوم، خارج التطبيق أيضاً." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: { m: "المكتبة: اسأل عن مقهى اللغة. هناك تتكلم الهولندية مع أشخاص آخرين. أو اسأل عن شريك لغة: شخص يتدرّب معك.", f: "المكتبة: اسألي عن مقهى اللغة. هناك تتكلمين الهولندية مع أشخاص آخرين. أو اسألي عن شريكة لغة: شخص يتدرّب معكِ.", x: "المكتبة: يمكن السؤال عن مقهى اللغة. هناك يمكن التكلم بالهولندية مع أشخاص آخرين. أو طلب شريك لغة للتدرّب معه." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: { m: "في هذا الموقع تجد أنشطة في فلاندرز. تمشي أو تطبخ أو تتكلم مع الآخرين. هكذا تتدرّب على الهولندية.", f: "في هذا الموقع تجدين أنشطة في فلاندرز. تمشين أو تطبخين أو تتكلمين مع الآخرين. هكذا تتدرّبين على الهولندية.", x: "في هذا الموقع أنشطة في فلاندرز: المشي أو الطبخ أو الكلام مع الآخرين. هكذا يكون التدرّب على الهولندية." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: { m: "الموسيقى: استمع إلى أغانٍ بالهولندية. غنِّ معها، حتى لو لم تفهم كل شيء.", f: "الموسيقى: استمعي إلى أغانٍ بالهولندية. غنّي معها، حتى لو لم تفهمي كل شيء.", x: "الموسيقى: الاستماع إلى أغانٍ بالهولندية والغناء معها، حتى من دون فهم كل شيء." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: { m: "الأفلام والمسلسلات: شغّل الترجمة الهولندية على الشاشة. هكذا تسمع الكلمات وتقرؤها في الوقت نفسه.", f: "الأفلام والمسلسلات: شغّلي الترجمة الهولندية على الشاشة. هكذا تسمعين الكلمات وتقرئينها في الوقت نفسه.", x: "الأفلام والمسلسلات: تشغيل الترجمة الهولندية على الشاشة. هكذا تُسمع الكلمات وتُقرأ في الوقت نفسه." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: { m: "كتب الأطفال: اقرأ كتاباً للأطفال. الجمل قصيرة والكلمات سهلة.", f: "كتب الأطفال: اقرئي كتاباً للأطفال. الجمل قصيرة والكلمات سهلة.", x: "كتب الأطفال: قراءة كتاب للأطفال. الجمل قصيرة والكلمات سهلة." }, // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: { m: "تطبيق مجاني للرسائل الصعبة. تلتقط صورة للرسالة. يشرح التطبيق بكلمات بسيطة ما فيها. غطِّ اسمك وعنوانك أولاً.", f: "تطبيق مجاني للرسائل الصعبة. تلتقطين صورة للرسالة. يشرح التطبيق بكلمات بسيطة ما فيها. غطّي اسمكِ وعنوانكِ أولاً.", x: "تطبيق مجاني للرسائل الصعبة. التقاط صورة للرسالة. يشرح التطبيق بكلمات بسيطة ما فيها. تغطية الاسم والعنوان أولاً." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
  },
  gloss: {
    'c.hello.a.why': "يُرَدّ على الوداع بالوداع.",
    'c.people.a.why': "السؤال عن الاسم. هذا الرد يذكر اسماً.",
    'c.arrive.a.why': "السؤال عن سبب المجيء: هذا الرد يقول إن اليوم أول يوم عمل.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.understand.a.why': "شيء غير مفهوم؟ طلب التكرار أمر عادي.",
    'c.translate.a.why': "الورقة غير واضحة بعد، لذلك تُترجم أولاً.",
    'c.understood.a.why': "بإعادة قول المهمة يُتأكَّد من أن التعليمات واضحة.",
    'c.keeplearning.a.why': "طلب الهولندية لا بأس به: التمرين يساعد.",
    'c.gear.a.why': "السؤال عن الخوذة: نعم، هي على الرأس.",
    'c.danger.a.why': "عند وقوع حادث يُتصل بالرقم 112 أولاً.",
    'c.alarm.a.why': "السؤال عن خروج الجميع: هذا الرد يقول من لا يزال غائباً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.accident.a.why': "السؤال عمّا حدث: هذا الرد يقول ما حدث وكيف حاله.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.notyet.a.why': "عند «جرّب فقط»، الرد الآمن هو طلبُ أن يُعرَض العمل أولاً.",
    'c.things.a.why': "السؤال «إلى أين». هذا الرد يذكر مكاناً.",
    'c.directions.a.why': "يسار أم يمين؟ هذا الرد يختار واحداً ويقول أين.",
    'c.shift.a.why': "متى تبدأ النوبة؟ هذا الرد يذكر اليوم والساعة.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.sick.a.why': "المرض يعني البقاء في البيت والإبلاغ بذلك.",
    'd.speakup.a.why': "عند السؤال إن كانت هناك مشكلة، فـ«نعم» الصادقة جيدة.",
    'd.agree.a.why': "الرفض مسموح. واقتراح يوم آخر يساعد.",
    'd.task.a.why': "عند السؤال إن كان العمل قد انتهى، يقول هذا الرد «تقريباً» وكم بقي.",
    'd.clear.a.why': "عند السؤال إن كان الأمر واضحاً: «نعم» أولاً، ثم السؤال الوحيد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "المرجع مدير سابق يستطيع أن يتحدث عن العمل.",
    'c.interview.a.why': "في مقابلة العمل، الخبرة في العمل هي المهمة.",
    'c.findwork.a.why': "السؤال عن نوع العمل. هذا الرد يذكره.",
    'c.contract.a.why': "«نعم» مع سؤال عن الوقت رد واضح ويدل على الحماس.",
    'c.agency.a.why': "السؤال عن الساعات: نعم، ومتى وكيف.",
    'c.bsn.a.why': "يجوز لصاحب العمل أن يطلب رؤية إثبات هوية مثل جواز السفر.",
    'c.housing.a.why': "المال المقتطع من الأجر يجب الاتفاق عليه كتابةً.",
    'c.payslip.a.why': "الساعات الناقصة في قسيمة الراتب يجب الإبلاغ عنها.",
    'c.extra.a.why': "العمل الإضافي يُسجَّل حتى يمكن التحقّق منه في قسيمة الراتب.",
    'c.phone.a.why': "لا هاتف قرب الآلات: الرسائل تنتظر الاستراحة.",
    'c.smoking.a.why': "الاستراحات في أوقات محددة، وليس قبلها.",
    'c.clock.a.why': "تسجيل الحضور نيابةً عن شخص آخر غير مسموح.",
    'c.hygiene.a.why': "شبكة الشعر على الرأس والحُليّ منزوعة: قواعد الطعام النظيف.",
    'c.smalltalk.a.why': "السؤال عن عطلة نهاية الأسبوع: شيء واحد يكفي.",
    'c.mistakes.a.why': "يُرَدّ على المديح بالشكر.",
    'c.respect.a.why': "يجب الإبلاغ عن التنمّر، حتى يستطيع أحد أن يساعد.",
    'c.gossip.a.why': "عدم المشاركة في النميمة يحفظ الثقة في الفريق.",
    'c.boundaries.a.why': "المزحة الجارحة يمكن إيقافها بوضوح.",
    'c.health.a.why': "الاستراحة تحمي الصحة، لذلك تُؤخذ.",
    'c.rights.a.why': "ورقة الفصل من العمل لا تُوقَّع فوراً أبداً. الاستشارة أولاً.",
    'c.mustmay.a.why': "اختياري يعني أن لك الخيار: العمل يوم السبت غير ضروري.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.leave.a.why': "متى؟ هذا الرد يذكر شهراً والمدة.",
    'c.illness.a.why': "التفاصيل الطبية لطبيب الشركة، لا للمدير.",
    'c.warning.a.why': "يجوز لصاحب العمل نسخ جواز السفر، لا الاحتفاظ به.",
    'c.gethelp.a.why': "قول المشكلة بوضوح يسمح لهم بالمساعدة.",
    'c.callin.a.why': "موعد العودة؟ هذا الرد يذكر يوماً.",
    'c.texting.a.why': "الرد السريع في التطبيق يساعد التخطيط.",
    'c.certs.a.why': "«لا» صادقة مع الرغبة في التعلّم: جواب جيد.",
    'c.diploma.a.why': "«نعم» للتدريب والسؤال عمّن يدفع أمر عادي.",
    'c.doctor.a.why': "خدمة طبيب العائلة تحتاج أن تعرف من المريض وما مشكلته.",
    'c.insurance.a.why': "اسم شركة التأمين مكتوب على بطاقة التأمين الصحي.",
    'c.letters.a.why': "التصريح الضريبي يُقدَّم حتى 1 مايو.",
    'c.scams.a.why': "البنك لا يطلب الرقم السري أبداً. إنهاء المكالمة هو الصواب.",
    'c.bike.a.why': "كيف؟ هذا الرد يذكر وسيلة النقل والوقت.",
    'c.transit.a.why': "ليس القطار: هذا الرد يذكر الحافلة.",
    'c.ww.a.why': "يجب طلب إعانة البطالة (WW) فوراً.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.newjob.a.why': "رقم الهاتف يسمح لهم بمعاودة الاتصال.",
    'c.tools.a.why': "أين؟ هذا الرد يذكر المكان: في الشاحنة الصغيرة.",
    'c.site.a.why': "على السطح، معدات الحماية من السقوط تأتي أولاً دائماً.",
    'c.line.a.why': "كيف تسير الأمور؟ هذا الرد يقول كيف ويذكر المشكلة.",
    'c.quality.a.why': "لماذا وُضع جانباً؟ هذا الرد يذكر العيب.",
    'c.client.a.why': "المستفيد من الرعاية يطلب المساعدة: «نعم» مهذبة، مع «u».",
    'c.privacy.a.why': "الأدوية للموظفين المدرَّبين: الممرّضة تعطيها.",
    'c.kitchen.a.why': "الحساسية أمر خطير: يجب أن يعرف الطاهي.",
    'c.service.a.why': "طُلبت الفاتورة: موافقة قصيرة، ثم إحضارها.",
    'c.cleaning.a.why': "انتهى؟ هذا الرد يقول تقريباً، وكم بقي.",
    'c.cleansafe.a.why': "الأرضية المبللة زلقة: التحذير يساعد.",
    'c.shelves.a.why': "السؤال «أين»: هذا الرد يذكر الممر ويعرض المساعدة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkout.a.why': "السؤال عن الدفع بالبطاقة: «نعم» قصيرة ولطيفة.",
    'c.counting.a.why': "السؤال عن العدد: هذا الرد يعطي العدد، ويتحقق منه رقماً رقماً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.hours.a.why': "السؤال عن الوقت: هذا الرد يذكر وقتاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.measures.a.why': "السؤال عن الطول: هذا الرد يذكر طولاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.aihelp.a.why': "السؤال عمّن كتبه: «نعم» صادقة تذكر المساعدة.",
    'c.aiprivate.a.why': "يُطلب وضع أسماء في روبوت دردشة: هذا الرد يقول «لا» ويذكر السبب.",
    'c.aifake.a.why': "رقم جديد يطلب مالاً: هذا الرد يتحقق أولاً.",
    'c.aiplan.a.why': "التطبيق وضع جدول العمل: هذا الرد يطلب إنساناً.",
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': "السؤال عن عدد الصفوف: هذا الرد يعطي رقماً، وما بقي.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': "رُشّت للتو: هذا الرد يقول ليس بعد، ولماذا.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': "السؤال عن اسم العائلة: هذا الرد يعطيه ويعرض تهجئته.", // nagelezen AI 22 nov
    'c.dates.a.why': "السؤال عن التاريخ: هذا الرد يعطي اليوم والتاريخ.", // nagelezen AI 22 nov
    'c.permit.a.why': "الرفض مع سبب أمر مقبول. اقتراح يوم آخر يساعد.", // nagelezen AI 22 nov
    'c.kids.a.why': "السؤال لماذا: هذا الرد يعطي السبب، الحضانة اتصلت.", // nagelezen AI 22 nov
    'c.body.a.why': "السؤال أين الألم: هذا الرد يذكر المكان والسبب.", // nagelezen AI 22 nov
    'c.jobends.a.why': "السكن مرتبط بالعمل: هذا الرد يسأل عن مدة الإشعار.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "كلمة غير واضحة: السؤال قبل البدء هو الرد الصحيح.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "السؤال هل انتهى كل شيء: هذا الرد يقول ما لم ينتهِ، ولماذا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.a.why': "السؤال لماذا: هذا الرد يذكر السبب، العين تحتاج إلى حماية.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "عمل على مصباح: هذا الرد يسأل أولاً هل فُصلت الكهرباء.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.a.why': "طلب تغيير الإطارات: نعم، وسؤال عن مكانها.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "عمل إضافي: يجب أن يوافق الزبون أولاً، لذلك هذا الرد يسأل المسؤول.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "السؤال متى: هذا الرد يذكر اليوم، والعقد يأتي أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "الملاحظة غير واضحة بعد: طلب الشرح بالعرض رد جيد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "السؤال عن التصويت: نعم، والشيئان اللازم أخذهما.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "الشرطة تطلب الهوية: إظهارها والسؤال عمّا يحدث.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "السؤال هل ينجح الدخول: هذا الرد يقول لا، ولماذا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.a.why': "السؤال عن الرابط: نعم صادقة، واتصال بقسم تقنية المعلومات.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.a.why': "السؤال عن نقاط القوة: هذا الرد يذكر واحدة، مع مثال.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.a.why': "السؤال عن الخطة: هذا الرد يذكر bbl ومعناها.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "السؤال هل أُرسل: ليس بعد، يُراجَع أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.a.why': "عرض «ادفع لاحقاً»: رفض مهذّب، مع السبب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a.why': "عرض حبة: رفض مهذّب، مع السبب.", // nieuw, nalezen // nagelezen AI 22 nov
    // 5 nov 2026
    'd.newcolleague.a.why': "«أظن» يعني أنه ليس متأكداً بعد: طلب أن يُريك يتحقّق من أن الأمر يعمل.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "السؤال عن سبب تنظيف الخط: المنتج التالي بدون مكسّرات.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "السؤال هل الطرد له: نعم، ثم التوقيع.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "طلب جولة أخرى: لا، لأن الاستراحة أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "السؤال عن العرض: رقم مع وحدته، ومكتوب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "السؤال أين يوضع الخشب: مكان، وأين هو.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "السؤال عمّا حدث: نعم، وماذا، ولأي مدة.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "السؤال عن حاله: هذا الرد يقول ما يُرى، وأن الأمر جديد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "طلب رفع شخص: ليس بدون مساعدة، الرافعة أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "السؤال عن كؤوس نظيفة: نعم، ومتى تأتي.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "طلب من الشيف: تكراره يبيّن له أنه سُمع.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "السؤال هل نُظّف المكتب: لا، مع السبب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "السؤال عن قطعة قماش: لا، لأن الحمراء للمرحاض.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "السؤال عن الحليب: ليس «لا»، بل نظرة في المخزن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "زبون غاضب: كلمات هادئة، وزميل يأتي.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "السؤال ماذا يُقطف: اللون يبيّن ما هو ناضج.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "عاصفة رعدية قادمة: التوقّف والدخول هو الاختيار الآمن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "السؤال هل يناسب: لا، والقياس من جديد قبل استعمال القوة.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "السؤال هل يمكن أخذه: ليس بعد، المعدن الساخن يجب أن يبرد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "السؤال عمّا يُسمع: أي قطعة، وماذا تفعل.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "السؤال عن بدء العمل: ليس بعد، لأن السيارة كهربائية.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "السؤال عن الحال: «نعم» قصيرة، وأخذ الأمور بهدوء.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "السؤال عن الحال: «ليس جيداً» بصدق أمر مقبول.", // nieuw, nalezen // nagelezen AI 22 nov
    // Goed communiceren en Feedback en overleg (5 nov 2026)
    'd.explain.a.why': "السؤال عن المشكلة: هذا الرد يقول ما هي، وما المطلوب.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': "عدم التأكد من المزحة: السؤال أفضل من التخمين.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "سؤال عن الغضب: النفي، وشرح معنى الوجه الجادّ.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "سؤال عن الإشارات: الأهم الآن، والباقي لاحقاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': "السؤال لماذا لم ينتهِ العمل: سبب هادئ، وما يأتي أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': "شخص يطلب لحظة: «نعم»، وسؤال حتى يستطيع أن يحكي.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': "معاودة الاتصال بعد مكالمة فائتة: تحية، وسبب الاتصال.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': "عرض ملاحظات: «نعم»، والرغبة في أداء العمل جيداً.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': "السؤال عن العمل: أولاً ما هو جيد، ثم ما يمكن أن يكون أفضل.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': "السؤال عن الأسئلة: هذا الرد يطرح سؤالاً، عن جدول العمل.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "السؤال عن الموقع: الممر والخانة.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "السؤال هل المنصة جاهزة: لا، وما ينقصها بعد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "السؤال هل الشاحنة بخير: لا، وما هو المكسور.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "السؤال عن المكان: المكان، ومدة التأخير.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "السؤال عن معرفة الطريقة، وهذا الرد يقول بصدق: لا، ليس بعد.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mayask.a.why': "السؤال عن وجود سؤال: هذا الرد يقول نعم، ويسأل أولاً إن كان هناك وقت.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.whereis.a.why': "السؤال عن إمكانية إيجاده: هذا الرد يقول لا، ويطلب الإشارة إليه.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "طلب الإمساك بشيء: نعم، وأين يوضع.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "السؤال هل الباب مغلق: لا، وإغلاقه الآن.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "السؤال هل صار ممتلئاً: نعم، وإفراغه.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "طلب فعله الآن: نعم، وماذا يأتي بعده.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "السؤال أين الخلّاط: مكان، وما هو قريب منه.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "السؤال من أين البداية: في الوسط، على الخط الأوسط.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "السؤال هل جفّ الحائط: لا، وكم مدة الانتظار.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "السؤال هل هو مربّع: لا، مستطيل، ولماذا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "السؤال كم درجة: العدد، ونصف ماذا هو.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "السؤال كم حجم الأرضية: الحساب، والجواب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "السؤال أيّ فرشاة: العريضة للحائط، والصغيرة للزوايا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "السؤال هل يمكن الطلاء: لا، وما الذي يأتي أولاً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "السؤال كم طوبة بقيت: منصة خشبية واحدة، وأنها تكفي.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "السؤال كم يجب أن يكون ارتفاع الصف: أين يمكن رؤية ذلك.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "السؤال أيّ منشار: منشار الظهر، ولماذا.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "السؤال هل الزاوية قائمة: نعم، وكيف يُعرف ذلك.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "السؤال أين المثقاب: مكان، وأنه ممتلئ تقريباً.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "السؤال كيف يُثبَّت الرفّ: بماذا، وكم.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "السؤال لماذا تتوقّف: الحسّاس، وما الذي لا يراه.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "السؤال كم مرة: مرة كل ساعة، وأين تُكتب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "السؤال كم في الصندوق: العدد، وأين هو مكتوب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "السؤال متى: يوم الأسبوع، والوقت في ذلك اليوم.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "السؤال أيّ سلك يذهب إلى أين: كل لون مع اللون نفسه.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "السؤال هل يُسمح بفتحها: لا، ومن يفعل ذلك.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "السؤال هل ما زالت تسرّب: قليلاً، وما العمل.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "السؤال لماذا هي حادّة: ما زالت عليها زائدة حادّة.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "السؤال أيّ خطوة: الرقم، وأين يُنظر.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "السؤال كم يُشدّ: حتى يُصدر المفتاح طقّته.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "السؤال هل يُسمح بالوقوف هناك: لا، أبداً، والسبب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "السؤال هل هو جيد: لا، وما الخطأ فيه.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "السؤال عن العمق: العمق، وليس أعمق.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "السؤال هل هي ناضجة: لا، خضراء جداً، وما العمل.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "السؤال لماذا الجو حار: الستارة والفتحات مغلقة.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "السؤال هل يُسمح بقتله: لا، ولماذا يساعد.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "السؤال هل يجب نزعها: نعم، والسبب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "السؤال كم: اللترات، وطريقة الفحص.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "السؤال هل يجب تغييره: نعم، والسبب.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "السؤال ماذا يجب أن يُعمل: النظر في أمر العمل.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "السؤال هل يُسمح بأخذها: نعم، وما الذي يأتي أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "السؤال أيّ أغصان: الميتة فقط.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "السؤال كم الارتفاع: حتى الخطّ، لا أقلّ.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "السؤال هل يُسمح: ليس بعد، وما الذي يأتي أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "السؤال هل هي عشبة ضارّة: لا، وماذا يُفعل بها.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "السؤال أين توضع: المكان في حوض الزهور.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "السؤال هل يمكن العبور: لا، الانتظار، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "ساكن يسأل متى: الجواب غير معروف، ومن يعرفه.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a.why': "زائر عنده موعد: لحظة، والاتصال به.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a.why': "السؤال أين يوضع المعطف: المكان، وأين هو.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "السؤال لمن هو: القسم، والطابق.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "السؤال في أي ساعة: الوقت، وما يجب عمله.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "السؤال لماذا الجو بارد: ما المعطّل، ومتى تأتي المساعدة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "السؤال هل يصفّر: نعم، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "السؤال إلى أين يذهب: الغرفة، وأين يُنظر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "السؤال هل بقي أحد في الداخل: لا، وما يحدث الآن.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a.why': "السؤال هل كان هناك شيء: نعم، ماذا، وأين.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a.why': "طلب الدخول بدون بطاقة: عذراً، ليس بدون بطاقة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "السؤال ماذا يظهر: من، وأين، وما العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a.why': "السؤال ماذا يكون في التقرير: ماذا، وأين، ومتى.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "السؤال هل الجميع في الخارج: لا، وكم شخصاً ناقصاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "السؤال أين جهاز AED: المكان، وما بجانبه.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "السؤال هل يُسمح بتفتيش حقيبة: لا، ومن يفعل ذلك.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "السؤال لماذا لا: السبب، بهدوء.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "السؤال عن الساعة: لا، والقاعدة وراء ذلك.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "السؤال هل يمكن وضعهما معاً: لا، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "السؤال لماذا تصفّر: السبب، وما العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "السؤال ما العمل: لمن تُعرض.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "السؤال كم: الوزن، وأين يُنظر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "السؤال أي تاريخ: متى، وأين يُنظر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "السؤال هل هو نظيف: ليس بعد، وما الذي بقي.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "السؤال لماذا: حتى نعرف أن الطعام آمن.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "السؤال هل يُسمح بالركوب في الخلف: لا، وأين يكون الركوب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "طلب المساعدة: نعم، مكان الوقوف، وما العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a.why': "السؤال أين تذهب: الحاوية، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "السؤال ما العمل بعد الجرح: الغسل، والإخبار.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "السؤال أين تذهب: الحاوية، وأين هي.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "السؤال ماذا في الداخل: غير معروف، لذلك توضع جانباً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a.why': "السؤال هل يُسمح بالنظر: لا، وما الذي يأتي أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "السؤال هل يُسمح بالمرور: فقط عندما يرى السائق المارّ.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.nappies.a.why': "السؤال متى: الوقت، وأين هو مكتوب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "السؤال هل يُسمح له: لا، والسبب، وأين يُنظر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "السؤال هل نامت: نعم، منذ متى، وأن هناك نظرة أخرى.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.playtime.a.why': "طفل يسأل هل يُسمح له أن يلعب: نعم، أين، وماذا بعد ذلك.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "السؤال من يأخذه: الشخص، وأن اسمها في القائمة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "السؤال هل سقطت: نعم، ما عندها، وبمن يكون الاتصال.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a.why': "السؤال كيف حاله: ما يُرى، وما العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a.why': "السؤال هل يُسمح بالخروج بشكل فردي: نعم، لكن بعد إخبار زميل.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "السؤال هل انتهى العمل: ليس بعد، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "السؤال كم بقي: العدد، ومتى ينتهي العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a.why': "طلب وضع مادة أكثر: لا، الأكثر ليس أفضل، وما يُستعمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a.why': "السؤال هل العمل بدون أحد آخر: نعم، وستُرسل رسالة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a.why': "طلب التقطيع: نعم يا شيف، وسؤال عن الطريقة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a.why': "السؤال هل هي خالية من الغلوتين: لا يقين، لذلك النظر في القائمة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.a.why': "السؤال أين الطعام: على منضدة التقديم، وسيُحضر الآن.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.a.why': "طلب الدفع بشكل منفصل: نعم، وإحضار جهاز الدفع.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.a.why': "المستفيد من الرعاية يقول لا: لا بأس، وعرض شيء آخر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a.why': "السؤال هل هناك شيء خاص: نعم، وما هو بالضبط.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "السؤال من هناك: تحية، ومن القادم، وطلب الإذن بالدخول.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a.why': "طلب القيام بذلك بدون مساعدة: نعم، مع ملاءة الانزلاق، وإحضارها.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a.why': "طلب إرجاع منتج: نعم، وسؤال عن الإيصال.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "السؤال هل انتهى العمل: تقريباً، وما بقي.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a.why': "طلب النظر في الحقيبة: نعم، وإظهار الإيصال.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.a.why': "طلب الدخول: عذراً، مغلق، ومتى يفتح المتجر من جديد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a.why': "طلب البدء في مكان جديد: نعم، وسؤال عن الوقت.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a.why': "خبر توقّف العمل: حسناً، وطلب عمل آخر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a.why': "خبر عن خصم: السؤال هل هو مسموح، والتحقّق.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaking.a.why': "السؤال عمّا حدث: الجواب بصدق عمّا وقع، وأنه مكسور.", // nieuw, nalezen
    'c.agencyhome.a.why': "طلب المغادرة قريباً: هذا قصير، وطلب النصيحة أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "خبر تغيّر الجدول: حسناً، وأي يوم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "السؤال عن استراحة الغداء: الوقت، وكم تدوم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "شخص سيُغمى عليه: جعله يستلقي، وإحضار المساعدة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a.why': "السؤال هل يستجيب: لا، لا يتفاعل.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "السؤال عن الرفع معاً: نعم، والعدّ للرفع في الوقت نفسه.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "السؤال إن كان أحد مصاباً: لا، لكن الأمر كاد أن يقع.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "السؤال عن سبب الاتصال: الوظيفة الشاغرة، وهل ما زالت متاحة؟", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a.why': "خبر الرفض: رد هادئ، وسؤال عن السبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.a.why': "خبر قرب انتهاء التصريح: طلب تصريح جديد فوراً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a.why': "السؤال عن السكن: مسكن جديد، والعنوان الجديد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a.why': "السؤال عن الرقم الوظيفي: مكانه في قسيمة الراتب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "خبر أن المال يأتي لاحقاً: طلب ذلك على ورق.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a.why': "طلب الإجازة في مايو: تفضيل يوليو، والسبب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a.why': "السؤال عن إجازة الولادة: نعم، ومتى.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "السؤال عن الحال: لا، وطلب الذهاب إلى البيت.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a.why': "طلب إفادة: نعم، ونسخة شخصية.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a.why': "طلب البقاء حتى دفع الدَّين: غير مسموح، وطلب المساعدة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a.why': "عرض الكلام: نعم، لكن بعيداً عن سمع المدير.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a.why': "السؤال عمّن يقود: أنا، ووقت المرور لأخذ الآخر.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a.why': "السؤال عن سبب التأخير: القطار، ورسالة أُرسلت.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a.why': "السؤال عن نسيان شيء: نظرة أخرى في القائمة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a.why': "السؤال عن آخر من يغادر: نعم، كل شيء مطفأ والباب مقفل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a.why': "السؤال عن سبب الغياب: مرض، واتصال بالجهتين.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a.why': "السؤال عن الخطط: الشهادة أولاً، ثم العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a.why': "جارة جديدة تسلّم: سعادة بالتعارف، وذكر الاسم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a.why': "السؤال عن الحضور: نعم، ورغبة في الكلام مع المعلّم.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a.why': "طلب صورة للإنترنت: رفض مهذّب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "السؤال عن تطبيق جديد: سؤال قسم تقنية المعلومات أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "السؤال عن معنى لافتة: انتباه، وما الخطر، وما لا يجوز فعله.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "السؤال هل هي سامّة: لا تخمين، بل بحث عن الجواب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a.why': "خبر عن حريق: إنه صغير، لذلك إحضار الطفاية.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a.why': "السؤال عمّن يبقى في الخارج: أنا، والمهمّة.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "طُلب إمساك السلّم: نعم، وإلى متى.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "السؤال عن VOG: ليس بعد، وما الذي يُنتظر.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "السؤال عن الإنذار: ما المرتفع جداً، وأين.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "السؤال هل يمكن التشغيل: لا، ما زال عليه قفل.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "السؤال عمّا حدث: العطل، وأين هو مكتوب.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "السؤال عن الهاتف: لا، بسبب الخطر هنا.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "خبر أن الفاتورة لم تُدفع: نعم، وطلب خطة تقسيط.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a.why': "خبر عن ظرف أزرق: شكر، وفتحه فوراً.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a.why': "السؤال عن الحال: لا، وسيتمّ التبليغ.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.union.a.why': "السؤال عن سبب العضوية: النقابة تدافع عن العضو.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a.why': "السؤال عن التقاط الشظايا باليد: لا، بالفرشاة والمجرفة الصغيرة.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "السؤال هل تمّت الموافقة على الدفعة: ليس بعد، المختبر يفحصها.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "السؤال عن الجولة التعريفية: تقريباً كل شيء، وسؤال واحد.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "طلب قيادة رافعة reachtruck: لا، لا تدريب عليها.", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "السؤال عن الهدف: شيء واضح واحد يُراد تعلّمه.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a.why': "السؤال عن الاستمارة: تقريباً، وأين التوقيع.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a.why': "طلب الاسم والرقم: الاسم، وطلب معاودة الاتصال.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a.why': "السؤال عن آخر زيارة: متى، وطلب فحص دوري.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': "رتّبتُ مكان عملي.", // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': "أبلغتُ المدير بأنني أنهيت العمل.", // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': "وضعتُ علامة على كل شيء في قائمة التحقّق.", // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': "جهّزتُ المواد.", // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': "مسحتُ كل طرد بالماسح الضوئي.", // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': "أبلغتُ عن العطل.", // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': "كتبتُ تقريراً عن الحادثة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.observing.3.past': "كتبتُ ذلك في ملف الرعاية.", // nieuw, nalezen // nagelezen AI 15 dec
    's.privacy.2.past': "نقلتُ ذلك إلى الممرّضة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': "اتصلتُ بالطبيب.", // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': { m: "أبلغتُ أنني مريض.", f: "أبلغتُ أنني مريضة.", x: "أبلغتُ عن مرضي." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': "رفعتُ الأطباق عن الطاولة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': "أعدتُ تعبئة الصابون.", // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': "سجّلتُ القيمة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': "عملتُ اليوم ثماني ساعات.", // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': "ذهبتُ إلى عملي بالدراجة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.carpool.3.past': "نزلتُ عند المحطة.", // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': "بدأتُ في الساعة السابعة والنصف (7:30).", // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "السؤال هل الأرضية جاهزة: نعم، وما تمّ أيضاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "السؤال مَن رأى ذلك: أنا، والإبلاغ تمّ بالفعل.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "السؤال عن الغياب أمس: مرض، مع اتصال في الساعة السابعة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "السؤال كيف سار العمل: جيداً، وما تمّ فعله.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "السؤال عن سبب الاتصال: تأخير، مع ذكر السبب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "السؤال عن سبب إغلاق الباب: الأرضية المبلّلة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "السؤال عن سبب إغلاق الممرّ: ماء، لذلك طريق آخر.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "السؤال عن سبب لبس السترة: لكي يرانا السائق.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "وداع دافئ في يومك الأخير.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "ما المشكلة: تُقال بالكلام، وتُعرض بصورة.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "سؤال عن الطريق: الطابق، وأين يكون الانعطاف.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "عدم التأكد: لا وعد، بل سؤال المشرف.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "زبون غاضب: كلمة لطيفة، والمشرف.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.athome.a.why': "سؤال عن المدة: ساعة تقريباً، وترتيب في النهاية.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "السؤال عن الإطعام: نعم، وفحص الأحواض أيضاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "السؤال عن الأبواب المفتوحة: الخلط يُخرج غازاً، لذلك البقاء في الخارج.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "السؤال عن البقرة: الرقم، وحليبها يبقى خارج الخزان.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "السؤال إن كان يُسمح للصديق أن ينظر: لا، والسبب.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.kennel.a.why': "السؤال عن الكلب: الاسم، وأي رسن يؤخذ.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "السؤال عن المسح على القطة: الأفضل لا، والسبب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "السؤال عمّا به: ما تمّت ملاحظته، مكتوباً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "السؤال كيف كان الحال: أكلت ولعبت.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "السؤال عن القهوة: نعم، وإبريق جديد فوراً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "السؤال عن السبب: بقعة، وهذا ليس لضيف.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "طلب الرجوع لاحقاً: طبعاً، وفي أي ساعة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "السؤال عن الشاحن: أي غرفة، والتسليم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a.why': "السؤال عن القمامة: أين، والمشي مع الضيف.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a.why': "طلب كسر القاعدة: رفض لطيف، والسبب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a.why': "طلب الدخول رغم ذلك: القرار ليس للموظف، وإلى أين يذهب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "والد قلق: هدوء، وسؤال، وتبليغ.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "السؤال إن كانوا جدداً: نعم، ونحن نساعدهم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "طلب قليل من الوقت: ليس الآن، بأدب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "السؤال إن كنتم ثلاثة: لا، والعدد الصحيح.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "طلب المساعدة: نعم، وما يجب فعله.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a.why': "السؤال عن العدد: رقم، ومن هم.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "السؤال إن كان البدء في العاشرة: لا، والوقت الصحيح.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "السؤال عن العمر: هذا الجواب يعطي رقماً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "السؤال إن كان العمل كثيراً: نعم، لكنه ليس صعباً.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "السؤال عمّا سيتمّ: الخطوة الأولى، ووعد بالشرح.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "طلب فتح الغلّاية: لا، هذا عمل فنّي الصيانة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "سؤال عن ضوء أحمر: عطل، ومن سيتمّ الاتّصال به.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "شخص يريد الصعود وحده: لا، أبداً، والحزام أولاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "طلب فكّ كابل برتقالي: لا، لا يوجد تخويل.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "السؤال هل نجحت: لا، وسبب الرسوب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a.why': "السؤال هل السيارة جاهزة: تقريباً، وما الذي بقي.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "طلب ترقيع إطار: نعم، والخطوات الأولى.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "السؤال عن شحنة دافئة: لا، ترجع.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "السؤال عن أخذ صينية: لا، إنها ساخنة، والسبب.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "خبر أن الفرّامة عالقة: الإطفاء أولاً، ولا يد فيها أبداً.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.fifo.a.why': "السؤال أيّ صندوق أولاً: الأقدم، وأين هو.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "السؤال عن حذاء مستعمَل: لا يرجع إلى المخزون، ومن يقرّر.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "السؤال كم: العدد، والفرق مع القائمة.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "السؤال لماذا الطلبية مفتوحة: ما الذي تمّ تخطّيه، ولماذا.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "خبر عن تسرّب: لا لمس، والتبليغ فوراً.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "السؤال هل كل شيء بخير: دوار، لذلك التبريد في الظلّ.", // nieuw, nalezen
    'c.coldwork.a.why': "السؤال لماذا ببطء: الأرض زلقة، ولماذا هذا مهمّ.", // nieuw, nalezen
    'c.windrain.a.why': "السؤال هل يستمرّ العمل: لا، الاحتماء حتى ينتهي.", // nieuw, nalezen
    'c.weatheralert.a.why': "السؤال هل يتمّ العمل: لا، أُلغي، والسبب.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "السؤال ماذا الآن: استراحة أولاً، ثم المهمّة التالية.", // nieuw, nalezen
    'c.nextweek.a.why': "السؤال عن العمل الأسبوع القادم: نعم، وأيّ أيام.", // nieuw, nalezen
    'c.compare.a.why': "السؤال أيّ سلّم: الكبير، ولماذا.", // nieuw, nalezen
    'c.prefer.a.why': "السؤال أيّ نوبة: المفضّلة، ولماذا.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "السؤال كيف يُقطف التفاح: الطريقة، وما يجب تجنّبه.", // nieuw, nalezen
    'c.vegetables.a.why': "السؤال كم: العدد، ولماذا العمل بطيء.", // nieuw, nalezen
    'c.fieldbody.a.why': "اقتراح التناوب: الموافقة، والسبب.", // nieuw, nalezen
    'c.season.a.why': "السؤال كيف الوصول: الحافلة، والوقت، والمكان.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "السؤال هل يمكن الانطلاق: ليس بعد، الأحزمة أولاً.", // nieuw, nalezen
    'c.drivetimes.a.why': "طلب رحلة أخرى: لا، وقت القيادة انتهى.", // nieuw, nalezen
    'c.timeslot.a.why': "الإخبار بالتأخير: اعتذار، والسبب، وسؤال.", // nieuw, nalezen
    'c.breakdown.a.why': "السؤال أين المكان: المكان بالضبط، والأضواء.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "السؤال ماذا عنده: حرارة، والاتصال عندما يتحسّن.", // nieuw, nalezen
    'c.schoolapp.a.why': "السؤال لماذا النظر إلى الهاتف: رسالة من المدرسة، وماذا تقول.", // nieuw, nalezen
    'c.teachertalk.a.why': "السؤال هل توجد أسئلة: نعم، كيف المساعدة في البيت.", // nieuw, nalezen
    'c.schooltimes.a.why': "طلب البدء مبكراً: ليس مؤكداً بعد، ترتيب رعاية الأطفال أولاً.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "السؤال عن العمل في يوم عطلة: نعم، لكن إجازة في اليوم التالي.", // nieuw, nalezen
    'c.ownfeast.a.why': "السؤال لماذا لا أكل: صيام، والأكل بعد غروب الشمس.", // nieuw, nalezen
    'c.faithwork.a.why': "طلب البدء في الواحدة: الأفضل في الواحدة والنصف، بعد المسجد.", // nieuw, nalezen
    'c.colleagueparty.a.why': "الدعوة إلى جلسة المشروبات: نعم، لبعض الوقت، وبدون كحول.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': "السؤال عن سبب الغياب: المرض، والموعد أُلغي.", // nieuw, nalezen
    'c.langroute.a.why': "السؤال كيف تسير المدرسة: ما يسير جيداً، وما هو صعب.", // nieuw, nalezen
    'c.towork.a.why': "السؤال عن القطاع: العمل التقني، والمهنة السابقة.", // nieuw, nalezen
    'c.passon.a.why': "السؤال هل تغيّر شيء: نعم، يوجد عمل الآن، وكم ساعة.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "سؤال عن البلد الأصلي: البلد، ومكان السكن الآن.", // nieuw, nalezen
    'c.myfamily.a.why': "سؤال عن الإخوة والأخوات: نعم، وكم العدد.", // nieuw, nalezen
    'c.together.a.why': "سؤال عن عطلة نهاية الأسبوع: الزيارة، والخبر الجديد.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "سؤال عن الطعام: الجواب، ثم السؤال نفسه.", // nieuw, nalezen
    'c.supermarket.a.why': "سؤال عن الفاتورة: نعم، وطلب كيس.", // nieuw, nalezen
    'c.clothes.a.why': "سؤال عن الحاجة إلى مساعدة: نعم، وما المطلوب.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "سؤال عن وقت البداية: الساعة، وطريقة المجيء.", // nieuw, nalezen
    'c.months1.a.why': "سؤال عن عيد الميلاد: الشهر، ثم السؤال نفسه.", // nieuw, nalezen
    'c.months2.a.why': "سؤال عن وقت الإجازة: الشهر، والمدة.", // nieuw, nalezen
    'c.bignumbers.a.why': "سؤال عن العدد: الرقم، وأن العدد مؤكد.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': "سؤال عمن هي: ما صلتها بك، واسمها.", // nieuw, nalezen
    'c.feelings.a.why': "سؤال عن سبب الضحك: ذكر السبب.", // nieuw, nalezen
    'c.headtotoe.a.why': "سؤال إن كانت مكسورة: لا، لكنها تؤلم.", // nieuw, nalezen
    'c.howitlooks.a.why': "سؤال إن كانت سميكة بما يكفي: لا، والسبب.", // nieuw, nalezen
    'c.whatcolour.a.why': "سؤال عن اللون: ذكر اللون.", // nieuw, nalezen
    'c.daynight.a.why': "سؤال عن الليل: لا، ومتى يكون العمل.", // nieuw, nalezen
    'c.seasons.a.why': "سؤال عن الشتاء: نعم، ومعلومة أخرى.", // nieuw, nalezen
    'c.intown.a.why': "سؤال عن المكان: ذكر المكان.", // nieuw, nalezen
    'c.lunchtime.a.why': "سؤال عن السكر: لا، بطريقة مهذبة.", // nieuw, nalezen
    'c.freetime.a.why': "سؤال عن الرياضة المفضلة: ذكرها، مع إضافة شيء آخر.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "سؤال عن بداية الأعراض: كم يومًا، وأن الحالة تسوء.", // nieuw, nalezen
    'c.gpvisit.a.why': "سؤال عن الأدوية: نعم، وكم ومتى.", // nieuw, nalezen
    'c.pregnancy.a.why': "سؤال عن موعد الولادة: الشهر، وأنه الطفل الأول.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "سؤال عن قائمة الانتظار: نعم، ومنذ متى.", // nieuw, nalezen
    'c.rentproblem.a.why': "سؤال عن المشكلة: ما هي وأين، مع صور.", // nieuw, nalezen
    'c.energybill.a.why': "سؤال عن سبب ارتفاع الفاتورة: ذكر السبب.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "طلب استخدام DigiD الخاص بك: لا، لأنه لك وحدك.", // nieuw, nalezen
    'c.childmoney.a.why': "سؤال عن الدخل: المبلغ غير معروف بالضبط، لذلك يُقدَّر.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "سؤال عن الوضع في البيت: ليس بخير، والرغبة في الحديث.", // nieuw, nalezen
    'c.safehelp.a.why': "سؤال عن مرافقة شخص: نعم، من الأفضل عدم الذهاب دون مرافق.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "سؤال عن الصوت: إنه تحذير، وما المطلوب الآن.", // nieuw, nalezen
    'c.emergencykit.a.why': "سؤال عن حقيبة الطوارئ: نعم، وماذا فيها.", // nieuw, nalezen
  },
};

export default t;
