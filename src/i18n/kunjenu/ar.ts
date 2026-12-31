import type { CultureTranslation } from '../culture/types';

/** "Wat kun je nu?" in Arabic (src/content/kunJeNu.ts): the heading, the note, the coach card's line and
 *  the can-do sentences of all eight themes. */
const t: CultureTranslation = {
  ui: {
    kunJeNu: "ماذا أستطيع الآن؟", // nieuw, nalezen // nagelezen AI 28 nov
    kunNote: "المستوى بجانب كل جملة إرشاد فقط، وليس مستوى رسميًا.", // nieuw, nalezen // nagelezen AI 28 nov
    coachCanDo: "عدد جمل «أستطيع…» من المواضيع المنتهية", // nieuw, nalezen // nagelezen AI 28 nov
    kunLuisteren: "الاستماع", // nieuw, nalezen // nagelezen AI 28 nov
    kunSpreken: "التحدث", // nieuw, nalezen // nagelezen AI 28 nov
    kunLezen: "القراءة", // nieuw, nalezen // nagelezen AI 28 nov
    kunSchrijven: "الكتابة", // nieuw, nalezen // nagelezen AI 28 nov
    kunGesprekken: "المحادثة", // nieuw, nalezen // nagelezen AI 28 nov
  },
  gloss: {
    'kjn.u.firstday.1': "أستطيع أن أعرّف بنفسي لزميل في العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.firstday.2': "أستطيع أن أسأل إلى من يجب أن أتوجه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.1': "أستطيع أن أقول إنني لا أفهم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.help.2': "أستطيع أن أطلب من شخص أن يتكلم ببطء أكثر.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.basis.1': "أستطيع أن أفهم الأعداد حتى العشرين وأن أقولها.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.2': "أستطيع أن أقول من أنا وماذا عندي.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.basis.3': "أستطيع أن أقول ما يجب عليّ وما يُسمح لي وما أريد.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.do.1': "أستطيع أن أفهم تعليمات قصيرة مثل «Zet het neer».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.do.2': "أستطيع أن أقول إنني انتهيت من مهمة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.1': "أستطيع أن أطلب من شخص أن يكتبه أو يريني إياه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tools.2': "أستطيع أن أكرر التعليمات لأتأكد من أنني فهمتها.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    'kjn.u.tools.3': "أستطيع أن أقول إنني أريد التدرب على الهولندية.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.1': "أستطيع أن أتهجى اسمي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.2': "أستطيع أن أقول في أي أيام أستطيع العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.data.3': "أستطيع أن أفهم تاريخًا عندما أسمعه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.1': "أستطيع أن أميز بين كلمات مثل man و maan.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sounds.2': "أستطيع أن أكرر جملًا قصيرة فيها أصوات صعبة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.1': "أستطيع أن أفهم تحذيرًا مثل «Pas op!».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safety.2': "أستطيع أن أقول إنني لم أتعلم هذا الشيء بعد.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'kjn.u.safety.3': "أستطيع أن أطلب المساعدة عندما يكون شيء ما ثقيلاً جداً.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.emergency.1': "أستطيع أن أسأل أين طفاية الحريق.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.emergency.2': "أستطيع أن أبلغ عن حادث.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.1': "أستطيع أن أقول ما هي خبرتي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.apply.2': "أستطيع أن أتحدث عن نفسي في مقابلة عمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.1': "أستطيع أن أسأل كم ساعة أعمل في الأسبوع.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.2': "أستطيع أن أسأل هل عقدي مؤقت أم دائم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contract.3': "أستطيع أن أقول متى أستطيع العمل ومتى لا أستطيع.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.1': "أستطيع أن أقول ما لدي من شهادات ودبلومات.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.grow.2': "أستطيع أن أقول ما أجيده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.1': "أستطيع أن أقول إن عقدي سينتهي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.lost.2': "أستطيع أن أسأل هل سيُدفع لي بدل العطلة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.stage.1': "أستطيع أن أسأل من هو مدرّبي في الشركة.", // nieuw, nalezen // nagelezen AI 31 okt
    'kjn.u.stage.2': "أستطيع أن أطلب ملاحظات ومثالًا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.1': "أستطيع أن أقول متى تبدأ نوبتي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.time.2': "أستطيع أن أبلغ عن مرضي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.1': "أستطيع أن أقول إن قسيمة راتبي غير صحيحة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.pay.2': "أستطيع أن أقرأ كلمات مثل bruto و netto.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.1': "أستطيع أن أطلب إجازة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.leave.2': "أستطيع أن أقول إن طفلي مريض.", // nieuw, nalezen (5 nov 2026: nieuwe zin; de oude staat nu bij kjn.u.sick.1) // nagelezen AI 28 nov
    'kjn.u.sick.1': "أستطيع أن أبلغ عن مرضي وعن عودتي إلى العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.2': "أستطيع أن أقول ما لا أستطيع فعله بعد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sick.3': "أستطيع أن أقول إنني أعمل أنصاف أيام في البداية.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.1': "أستطيع أن أتصل وأقول من أنا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.2': "أستطيع أن أطلب من شخص أن يعاود الاتصال بي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.contact.3': "أستطيع أن أكتب رسالة قصيرة إلى العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.1': "أستطيع أن أقرأ قواعد مثل «Roken verboden».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.2': "أستطيع أن أسأل أين يُسمح بالتدخين.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.house.3': "أستطيع أن أقول إن شيئًا غير مسموح.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.1': "أستطيع أن أفهم أوقاتًا مثل «kwart over vier».", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.2': "أستطيع أن أقول كم سعر شيء أو كم وزنه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.numbers.3': "أستطيع أن أميّز بين أعداد مثل 13 و30.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.1': "أستطيع أن أسأل زبونًا هل يريد الدفع بالبطاقة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shop.2': "أستطيع أن أدل زبونًا على الطريق في المتجر.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.1': "أستطيع أن أسأل هل الجواب صحيح.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ai.2': "أستطيع أن أقول إنني أريد التحدث مع إنسان.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.1': "أستطيع أن أسأل ما معنى كلمة في أمر العمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.finish.2': "أستطيع أن أقول ما الذي انتهى وما الذي لم ينتهِ.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.1': "أستطيع أن أقول إن كلمة المرور لا تعمل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.online.2': "أستطيع أن أتعرف على بريد إلكتروني مشبوه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.1': "أستطيع أن أقول إن هناك شيئًا يزعجني.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.2': "أستطيع أن أرفض العمل الإضافي بهدوء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.teamwork.3': "أستطيع أن أسأل ماذا يجب أن أفعل أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.1': "أستطيع أن أدردش قليلًا في الاستراحة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.2': "أستطيع أن أقول إنني ارتكبت خطأ.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.social.3': "أستطيع أن أقول إن شيئًا يتجاوز حدّي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.1': "أستطيع أن أفهم بعض التعابير الشائعة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.sayings.2': "أستطيع أن أقول إن شيئًا سهل جدًا (een eitje).", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.1': "أستطيع أن أقول إن من حقي أن آخذ استراحة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.rights.2': "أستطيع أن أقول إنني أريد أن أقدّم شكوى.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.1': "أستطيع أن أقول إن جواز سفري يبقى معي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.exploit.2': "أستطيع أن أسأل هل أستطيع أن أبلغ عن شيء بدون اسمي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.1': "أستطيع أن أقول إن عنواني تغيّر.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.papers.2': "أستطيع أن أسأل كم الإيجار.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.1': "أستطيع أن أقول أين أشعر بالألم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.2': "أستطيع أن أطلب موعدًا مع طبيب العائلة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.health.3': "أستطيع أن أقول إن العمل أصبح أكثر من طاقتي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.1': "أستطيع أن أقول إنني لا أفهم رسالة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.2': "أستطيع أن أقول لا لمحتال على الهاتف.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.1': "أستطيع أن أقول كيف أذهب إلى عملي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.travel.2': "أستطيع أن أسأل أين موقف الحافلة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.1': "أستطيع أن أسأل هل يحق لي أن أصوّت.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.society.2': "أستطيع أن أقول إنني أريد أن أقدّم اعتراضًا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.1': "أستطيع أن أفهم تعليمات قصيرة في المستودع.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.2': "أستطيع أن أقول أين يوجد شيء: على اليسار أم على اليمين.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.1': "أستطيع أن أفهم تحذيرًا في موقع البناء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.build.2': "أستطيع أن أطلب أدوات.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.1': "أستطيع أن أقول إن هناك عطلًا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.2': "أستطيع أن أقول ما المشكلة في منتج.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.factory.3': "أستطيع أن أبلغ أن عندي جرحاً صغيراً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.1': "أستطيع أن أسأل المستفيد من الرعاية هل يمكنني مساعدته.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.care.2': "أستطيع أن أنقل شيئًا إلى الممرّضة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.1': "أستطيع أن أسأل الضيوف ماذا يحبون أن يشربوا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.horeca.2': "أستطيع أن أقول إنني سأسأل الطاهي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.1': "أستطيع أن أسأل أين أدوات التنظيف.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.clean.2': "أستطيع أن أنبّه شخصًا إلى أن الأرض زلقة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.1': "أستطيع أن أسأل في أي صف أبدأ.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kas.2': "أستطيع أن أسأل هل رُشّت الدفيئة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.1': "أستطيع أن أسأل هل ما زالت هناك كهرباء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.tech.2': "أستطيع أن أقول إن الكابل معطّل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.1': "أستطيع أن أقول إن الإطار مثقوب.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.garage.2': "أستطيع أن أقول إن الزبون يجب أن يوافق أولاً.", // nieuw, nalezen // nagelezen AI 28 nov
    // Vervoer en bezorging (5 nov 2026)
    'kjn.u.delivery.1': "أستطيع أن أقول إن الزبون ليس في البيت.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.2': "أستطيع أن أطلب من الجيران أن يستلموا طرداً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.delivery.3': "أستطيع أن أسأل من يقرّر مساري وأوقاتي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.1': "أستطيع أن أطلب المسطرين المسنّن أو المسطرين.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.2': "أستطيع أن أسأل من أين أبدأ بالبلاط.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.afbouw.3': "أستطيع أن أقول إن الحائط لم يجفّ بعد.", // nieuw, nalezen // nagelezen AI 28 nov
    // Goed communiceren en Feedback en overleg (5 nov 2026)
    'kjn.u.communicate.1': "أستطيع أن أشرح ما المشكلة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.2': "أستطيع أن أقول ما سمعته.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.communicate.3': "أستطيع أن أطلب حديثاً في الوقت المناسب.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.1': "أستطيع أن أطلب مثالاً عندما أتلقى ملاحظات.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.2': "أستطيع أن أقول بلطف ما يمكن أن يكون أفضل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.feedback.3': "أستطيع أن أطرح سؤالاً في اجتماع الفريق.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Metselen, hout en vastmaken" and "Machines en gereedschap" (20-21 November 2026).
    'kjn.u.ruwbouw.1': "أستطيع أن أطلب المنشار اليدوي أو المثقاب اللاسلكي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.ruwbouw.2': "أستطيع أن أسأل كيف أثبّت لوحاً خشبياً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.1': "أستطيع أن أقول إن الغطاء الواقي مكسور.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.machines.2': "أستطيع أن أسأل كم مرة آخذ عيّنة.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Elektra, leidingen en metaal" (21 November 2026).
    'kjn.u.install.1': "أستطيع أن أسأل هل يمكنني أن أفتح لوحة الكهرباء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.install.2': "أستطيع أن أقول إن وصلة تسرّب.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Assemblage en montage" (21 November 2026).
    'kjn.u.montage.1': "أستطيع أن أقول إن صندوق القطع شبه فارغ.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.montage.2': "أستطيع أن أسأل كم يجب أن يكون المسمار الملولب مشدوداً.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Kweken, sorteren en de kas" and "Banden, olie en remmen" (22 November 2026).
    'kjn.u.kweek.1': "أستطيع أن أقول إن على نبتة عفناً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.kweek.2': "أستطيع أن أسأل هل حبة الطماطم ناضجة بما يكفي.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.1': "أستطيع أن أقول إن ضوء التحذير مضاء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carservice.2': "أستطيع أن أسأل كم من الزيت يجب أن يدخل.", // nieuw, nalezen // nagelezen AI 28 nov
    // The new sectors (23 November 2026).
    'kjn.u.mowing.1': "أستطيع أن أقول إن العشب مبلّل جداً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.mowing.2': "أستطيع أن أسأل أيّ أغصان يجب أن تُقطع.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.1': "أستطيع أن أقول إن هناك زجاجاً مكسوراً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.planting.2': "أستطيع أن أسأل هل يُسمح لي أن أعبر الطريق.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.1': "أستطيع أن أرحّب بزائر وأساعده.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.frontdesk.2': "أستطيع أن أسأل لمن الطرد.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.1': "أستطيع أن أبلّغ عن عطل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.maintenance.2': "أستطيع أن أسأل إلى أين يجب أن يذهب مكتب.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.1': "أستطيع أن أطلب رؤية هوية شخص.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.guarding.2': "أستطيع أن أقول عبر جهاز اللاسلكي ما أراه.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.1': "أستطيع أن أتصل بـ112 وأقول ماذا حدث.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.incidents.2': "أستطيع أن أكلّم زبوناً غاضباً بهدوء.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.1': "أستطيع أن أقول إن غرفة التبريد حارّة جداً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodhygiene.2': "أستطيع أن أسأل هل فيه مكسّرات.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.1': "أستطيع أن أقول إن الملصق غير صحيح.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.foodline.2': "أستطيع أن أسأل كم يجب أن يكون في العلبة.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.1': "أستطيع أن أساعد السائق في الرجوع إلى الخلف.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.collection.2': "أستطيع أن أقول إن حاوية النفايات ثقيلة جداً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.1': "أستطيع أن أقول لزائر أين تذهب نفاياته.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.recycling.2': "أستطيع أن أقول إن المكبس عالق.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.1': "أستطيع أن أقول إنني سأغيّر حفاض طفل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.toddlers.2': "أستطيع أن أسأل هل نام الطفل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.1': "أستطيع أن أخبر أحد الوالدين كيف كان اليوم.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.daycare.2': "أستطيع أن أسأل من سيأتي ليأخذ الطفل.", // nieuw, nalezen // nagelezen AI 28 nov
    // Five new units (23 November 2026).
    'kjn.u.uitzend.1': "أستطيع أن أسأل في أي مرحلة أنا.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.uitzend.2': "أستطيع أن أسأل لماذا يوجد خصم من أجري.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.1': "أستطيع أن أقول إن المرحاض مسدود.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.housekeeping.2': "أستطيع أن أسأل كم من المادة توضع في الدلو.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.1': "أستطيع أن أسأل الشيف كيف أقطّع شيئاً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.cooking.2': "أستطيع أن أسأل ضيفاً هل يريد أن يدفع بشكل منفصل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.1': "أستطيع أن أسأل المستفيد من الرعاية ماذا يريد أن يلبس.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.carework.2': "أستطيع أن أخبر الممرّضة بما رأيته.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.1': "أستطيع أن أطلب الإيصال من العميل.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.shopfloor.2': "أستطيع أن أقول إن المتجر سيغلق قريباً.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'kjn.u.safework.1': "أستطيع أن أتعرّف على بعض الكلمات عن لافتات السلامة والحريق.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.safework.2': "أستطيع أن أسأل هل المادة سامّة.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'kjn.u.safework.3': "أستطيع أن أطلب من زميل أن يمسك السلّم.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Operator in de procesindustrie" (23 November 2026).
    'kjn.u.process.1': "أستطيع أن أقول إن الضغط مرتفع جداً.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.2': "أستطيع أن أحكي عند التسليم ما الذي حدث.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'kjn.u.rights.3': "أستطيع أن أقول إنني أُعامَل بشكل مختلف.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.money.3': "أستطيع أن أطلب خطة تقسيط.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.warehouse.3': "أستطيع أن أقول إنني لا أقود رافعة reachtruck بدون تدريب.", // nieuw, nalezen // nagelezen AI 28 nov
    'kjn.u.process.3': "أستطيع أن أسأل كم يجب أن نضع من مادة خام.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'kjn.u.past.1': "أستطيع أن أقول ما فعلتُه.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.past.2': "أستطيع أن أحكي ما حدث.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'kjn.u.reason.1': "أستطيع أن أقول لماذا تأخّرتُ.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.reason.2': "أستطيع أن أسأل لماذا يجب فعل شيء ما.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'kjn.u.customers.1': "أستطيع أن أدلّ زائراً على الطريق.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.customers.2': "أستطيع أن أردّ بهدوء عندما يشتكي زبون.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'kjn.u.livestock.1': "أستطيع أن أقول إن حوض الشرب مكسور.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.livestock.2': "أستطيع أن أسأل أي بقرة تأخذ دواءً.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.1': "أستطيع أن أقول ما أراه على حيوان مريض.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.animalcare.2': "أستطيع أن أخبر المالك كيف كان الحال.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'kjn.u.hotel.1': "أستطيع أن أسأل ضيفاً متى أنظّف غرفته.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.hotel.2': "أستطيع أن أقول أين وجدتُ شيئاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.1': "أستطيع أن أشرح لزائر بلطف أن شيئاً غير مسموح.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.recreation.2': "أستطيع أن أقول ماذا يلبس طفل.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'kjn.u.homeinstall.1': "أستطيع أن أشرح لزبون ماذا سأفعل.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.homeinstall.2': "أستطيع أن أقول إن ضغط الماء منخفض جداً.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.1': { m: "أستطيع أن أقول إنني لست مخوَّلاً.", f: "أستطيع أن أقول إنني لست مخوَّلة.", x: "أستطيع أن أقول إنه ليس عندي تصريح." }, // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.evbike.2': "أستطيع أن أسأل هل نجحت سيارة في الفحص الفني.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'kjn.u.foodintake.1': "أستطيع أن أسأل هل الشحنة مطابقة لورقة التسليم.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.foodintake.2': "أستطيع أن أقول إن الآلة يجب أن تُطفأ أولاً.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.1': "أستطيع أن أقول إن المخزون غير صحيح.", // nieuw, nalezen // nagelezen AI 15 dec
    'kjn.u.stock.2': "أستطيع أن أسأل ماذا تعني رسالة خطأ.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'kjn.u.weather.1': "أستطيع أن أقول إن الحرّ يتعبني.", // nieuw, nalezen
    'kjn.u.weather.2': "أستطيع أن أسأل هل يتمّ العمل في الطقس السيئ.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'kjn.u.future.1': "أستطيع أن أقول ماذا سأفعل لاحقاً.", // nieuw, nalezen
    'kjn.u.future.2': "أستطيع أن أقول ماذا أفضّل أن أفعل.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'kjn.u.field.1': "أستطيع أن أسأل كيف يجب أن أقطف الفاكهة.", // nieuw, nalezen
    'kjn.u.field.2': "أستطيع أن أسأل هل آخذ أجراً بالقطعة أم أجراً بالساعة.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'kjn.u.truck.1': "أستطيع أن أقول إن وقت قيادتي انتهى.", // nieuw, nalezen
    'kjn.u.truck.2': "أستطيع أن أقول أين توقّفت بسبب عطل.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'kjn.u.parent.1': "أستطيع أن أُخبر المدرسة أن طفلي مريض.", // nieuw, nalezen
    'kjn.u.parent.2': "أستطيع أن أسأل المعلّمة كيف حال طفلي.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'kjn.u.feast.1': "أستطيع أن أطلب يوم إجازة لعيدي.", // nieuw, nalezen
    'kjn.u.feast.2': "أستطيع أن أقول لا للكحول بلطف.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'kjn.u.caseworker.1': "أستطيع أن أغيّر وقت موعد في البلدية.", // nieuw, nalezen
    'kjn.u.caseworker.2': "أستطيع أن أقول في أي قطاع أبحث عن عمل.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'kjn.u.family.1': "أستطيع أن أقول من أي بلد أنا وأين أسكن.", // nieuw, nalezen
    'kjn.u.family.2': "أستطيع أن أحكي شيئًا عن عائلتي.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'kjn.u.groceries.1': "أستطيع أن أسأل في المتجر عن مكان شيء.", // nieuw, nalezen
    'kjn.u.groceries.2': "أستطيع أن أطلب مقاسًا آخر.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'kjn.u.clock.1': "أستطيع أن أقول كم الساعة.", // nieuw, nalezen
    'kjn.u.clock.2': "أستطيع أن أفهم تاريخًا فيه اليوم والشهر.", // nieuw, nalezen
    'kjn.u.clock.3': "أستطيع أن أفهم الأرقام حتى الألف.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'kjn.u.peoplebody.1': "أستطيع أن أقول من هو شخص ما.", // nieuw, nalezen
    'kjn.u.peoplebody.2': "أستطيع أن أقول أين الألم.", // nieuw, nalezen
    'kjn.u.dayandtown.1': "أستطيع أن أقول متى أعمل: نهارًا أو بعد الظهر أو ليلًا.", // nieuw, nalezen
    'kjn.u.dayandtown.2': "أستطيع أن أتحدث عما أحب فعله في وقت الفراغ.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'kjn.u.doctor.1': "أستطيع أن أقول للطبيب ما المشكلة.", // nieuw, nalezen
    'kjn.u.doctor.2': "أستطيع أن أطلب موعدًا مع طبيب العائلة.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'kjn.u.findhome.1': "أستطيع أن أقول ما المعطل في بيتي.", // nieuw, nalezen
    'kjn.u.findhome.2': "أستطيع أن أسأل عن الدفع بالتقسيط.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'kjn.u.digid.1': "أستطيع أن أقول إن دخلي تغيّر.", // nieuw, nalezen
    'kjn.u.digid.2': "أستطيع أن أقول إنني لا أشارك الرمز الخاص بي.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'kjn.u.safehome.1': "أستطيع أن أقول إنني أحتاج إلى مساعدة.", // nieuw, nalezen
    'kjn.u.safehome.2': "أستطيع أن أسأل هل الحديث سري.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'kjn.u.alert.1': "أستطيع أن أسأل ماذا يقول التحذير.", // nieuw, nalezen
    'kjn.u.alert.2': "أستطيع أن أقول ماذا يوجد في حقيبة الطوارئ.", // nieuw, nalezen
  },
};

export default t;
