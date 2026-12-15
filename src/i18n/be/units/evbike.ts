import type { Gloss } from '../types';

// The translations of the Belgian version of u.evbike (src/content/taalBe/units/evbike.ts), one
// object per help language (6 December 2026, in the same round as the Dutch unit): be.l.apk,
// be.w.apk, be.w.keurmeester, be.w.knipperlicht, be.s.apk.1, be.s.apk.2 and the tip be.c.apk (.b, .p,
// .s, .o1-3, .w). The Belgian terms the tip quotes (de keuring, keuringscentrum, de keurder,
// keuringsbewijs, herkeuring) stay Dutch in the help text. "// nieuw, nalezen": a new translation, not
// yet read by a native speaker. "// = <id>": the same text as the Dutch translation of that id
// (src/i18n), unchanged.

export const ar: Gloss = {
    'be.l.apk': "الفحص الفني للسيارة", // = l.apk
    'be.w.apk': "الفحص الفني (de keuring: فحص رسمي للتأكّد من أن السيارة آمنة على الطريق، في keuringscentrum)", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'be.w.keurmeester': "الفاحص (de keurder: يقوم بالفحص الفني)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "الغمّاز (الضوء الذي يومض عند الانعطاف)", // = w.knipperlicht
    'be.s.apk.1': "هذه السيارة تذهب إلى الفحص غداً.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "الغمّاز الأيمن لا يعمل.", // = s.apk.2
    'be.c.apk': "الفاحص يقرّر، لا الزبون", // = c.apk
    'be.c.apk.b': { m: "في بلجيكا لا يتمّ الفحص الفني (de keuring) في الكراج، بل في keuringscentrum. قبل الـkeuring تفحص السيارة: كل الأضواء، والإطارات، والفرامل، والمسّاحات، والزمّور. اكتب ما فيه خلل، ولا تصلحه إلا إذا وافق الزبون. في الـkeuringscentrum، الفاحص (de keurder) يقرّر هل تنجح السيارة. لا تُخفِ عيباً أبداً، ولا تقم أبداً بتصليح يصلح للـkeuring فقط: الـkeuring موجود حتى تكون السيارات على الطريق آمنة. هل رسبت السيارة؟ الـkeuringsbewijs (ورقة الـkeuring) يقول ما يجب تصليحه، وبعد التصليح ترجع السيارة لـherkeuring. القواعد تختلف من شركة لأخرى: اسأل مشرفك عن القواعد في مكان عملك.", f: "في بلجيكا لا يتمّ الفحص الفني (de keuring) في الكراج، بل في keuringscentrum. قبل الـkeuring تفحصين السيارة: كل الأضواء، والإطارات، والفرامل، والمسّاحات، والزمّور. اكتبي ما فيه خلل، ولا تصلحيه إلا إذا وافق الزبون. في الـkeuringscentrum، الفاحص (de keurder) يقرّر هل تنجح السيارة. لا تُخفي عيباً أبداً، ولا تقومي أبداً بتصليح يصلح للـkeuring فقط: الـkeuring موجود حتى تكون السيارات على الطريق آمنة. هل رسبت السيارة؟ الـkeuringsbewijs (ورقة الـkeuring) يقول ما يجب تصليحه، وبعد التصليح ترجع السيارة لـherkeuring. القواعد تختلف من شركة لأخرى: اسألي مشرفك عن القواعد في مكان عملك.", x: "في بلجيكا لا يتمّ الفحص الفني (de keuring) في الكراج، بل في keuringscentrum. قبل الـkeuring يتمّ فحص السيارة: كل الأضواء، والإطارات، والفرامل، والمسّاحات، والزمّور. كتابة ما فيه خلل، وعدم التصليح إلا إذا وافق الزبون. في الـkeuringscentrum، الفاحص (de keurder) يقرّر هل تنجح السيارة. إخفاء أي عيب ممنوع دائماً، وكذلك التصليح الذي يصلح للـkeuring فقط: الـkeuring موجود حتى تكون السيارات على الطريق آمنة. هل رسبت السيارة؟ الـkeuringsbewijs (ورقة الـkeuring) يقول ما يجب تصليحه، وبعد التصليح ترجع السيارة لـherkeuring. القواعد تختلف من شركة لأخرى: السؤال عن قواعد مكان العمل يكون عند المشرف." }, // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "ماذا تقول ورقة الفحص؟", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': { m: "قبل الـkeuring يقول زبون: «فقط اجعلها تنجح. لن يرى أحد». ماذا تفعل؟", f: "قبل الـkeuring يقول زبون: «فقط اجعليها تنجح. لن يرى أحد». ماذا تفعلين؟", x: "قبل الـkeuring يقول زبون: «المهم أن تنجح. لن يرى أحد». ما التصرف الصحيح؟" }, // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "الرفض، وإخبار المشرف.", // = c.apk.o1
    'be.c.apk.o2': "إخفاء العيب، فقط من أجل الـkeuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "القيام بذلك: الزبون يدفع.", // = c.apk.o3
    'be.c.apk.w': "الـkeuring يتأكّد أن السيارة آمنة. العيب المخفي يعرّض السائق والناس الآخرين للخطر.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const bg: Gloss = {
    'be.l.apk': "Техническият преглед на колата", // = l.apk
    'be.w.apk': "техническият преглед (de keuring: официалната проверка, че колата е безопасна на пътя, в keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "инспекторът (de keurder: той прави техническия преглед)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "мигачът (светлината, която мига, когато завиваш)", // = w.knipperlicht
    'be.s.apk.1': "Тази кола утре отива на технически преглед.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Десният мигач не работи.", // = s.apk.2
    'be.c.apk': "Решава инспекторът, не клиентът", // = c.apk
    'be.c.apk.b': "В Белгия техническият преглед (de keuring) не се прави в сервиза, а в keuringscentrum. Преди keuring проверяваш колата: всички светлини, гумите, спирачките, чистачките и клаксона. Запиши какво не е наред и поправяй само ако клиентът е съгласен. В keuringscentrum инспекторът (de keurder) решава дали колата минава. Никога не крий повреда и никога не прави ремонт, който държи само за keuring: keuring съществува, за да са безопасни колите на пътя. Колата не мина? В keuringsbewijs (документа от keuring) пише какво трябва да се поправи, а след ремонта колата се връща за herkeuring. Правилата са различни във всяка фирма: питай началника си какви са правилата там, където работиш.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Какво пише в документа от прегледа?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Преди keuring клиент казва: „Просто направете така, че да мине. Никой няма да види“. Какво правиш?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Откажи и кажи на началника си.", // = c.apk.o1
    'be.c.apk.o2': "Скрий повредата, само за keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Направи го: клиентът плаща.", // = c.apk.o3
    'be.c.apk.w': "Keuring проверява дали колата е безопасна. Скритата повреда излага на опасност шофьора и други хора.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const de: Gloss = {
    'be.l.apk': "Die Fahrzeugprüfung", // = l.apk
    'be.w.apk': "die Fahrzeugprüfung (de keuring: die offizielle Prüfung, ob ein Auto auf der Straße sicher ist, in einem keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "der Prüfer (de keurder: er macht die Fahrzeugprüfung)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "der Blinker (das Licht, das blinkt, wenn du abbiegst)", // = w.knipperlicht
    'be.s.apk.1': "Dieses Auto muss morgen zur Prüfung.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Der rechte Blinker geht nicht.", // = s.apk.2
    'be.c.apk': "Der Prüfer entscheidet, nicht der Kunde", // = c.apk
    'be.c.apk.b': "In Belgien wird die Fahrzeugprüfung (de keuring) nicht in der Werkstatt gemacht, sondern in einem keuringscentrum. Vor der keuring kontrollierst du das Auto: alle Lichter, die Reifen, die Bremsen, die Scheibenwischer und die Hupe. Schreib auf, was nicht in Ordnung ist, und repariere es nur, wenn der Kunde einverstanden ist. Im keuringscentrum entscheidet der Prüfer (de keurder), ob das Auto besteht. Versteck nie einen Mangel, und mach nie eine Reparatur, die nur für die keuring hält: Die keuring gibt es, damit Autos auf der Straße sicher sind. Hat das Auto nicht bestanden? Auf dem keuringsbewijs (dem Papier der keuring) steht, was repariert werden muss, und nach der Reparatur muss das Auto zur herkeuring zurück. Die Regeln sind in jeder Firma anders: Frag deinen Vorgesetzten, welche Regeln bei dir gelten.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Was steht auf dem Prüfbericht?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Vor der keuring sagt ein Kunde: „Sorgen Sie einfach dafür, dass er durchkommt. Das sieht doch keiner.“ Was machst du?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Sag nein, und sag es deinem Vorgesetzten.", // = c.apk.o1
    'be.c.apk.o2': "Versteck den Mangel, nur für die keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Mach es: Der Kunde bezahlt.", // = c.apk.o3
    'be.c.apk.w': "Die keuring kontrolliert, ob ein Auto sicher ist. Ein versteckter Mangel bringt den Fahrer und andere Menschen in Gefahr.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const es: Gloss = {
    'be.l.apk': "La inspección técnica del coche", // = l.apk
    'be.w.apk': "la inspección técnica (de keuring: la prueba oficial de que un coche es seguro en la carretera, en un keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "el inspector (de keurder: hace la inspección técnica)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "el intermitente (la luz que parpadea cuando giras)", // = w.knipperlicht
    'be.s.apk.1': "Este coche va mañana a la inspección.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "El intermitente derecho no funciona.", // = s.apk.2
    'be.c.apk': "Decide el inspector, no el cliente", // = c.apk
    'be.c.apk.b': "En Bélgica, la inspección técnica (de keuring) no se hace en el taller, sino en un keuringscentrum. Antes de la keuring, revisas el coche: todas las luces, los neumáticos, los frenos, los limpiaparabrisas y el claxon. Apunta lo que está mal, y arréglalo solo si el cliente está de acuerdo. En el keuringscentrum, el inspector (de keurder) decide si el coche pasa. Nunca escondas un fallo, y nunca hagas un arreglo que solo sirve para la keuring: la keuring existe para que los coches en la carretera sean seguros. ¿El coche no ha pasado? El keuringsbewijs (el papel de la keuring) dice qué hay que arreglar, y después del arreglo el coche vuelve para una herkeuring. Las normas cambian de una empresa a otra: pregunta a tu encargado cuáles son las normas en tu trabajo.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "¿Qué pone en el papel de la inspección?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Antes de la keuring, un cliente dice: “Haga que pase y ya. Nadie lo va a ver.” ¿Qué haces?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Dices que no, y avisas a tu encargado.", // = c.apk.o1
    'be.c.apk.o2': "Escondes el fallo, solo para la keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Lo haces: el cliente paga.", // = c.apk.o3
    'be.c.apk.w': "La keuring comprueba que un coche es seguro. Un fallo escondido pone en peligro al conductor y a otras personas.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const fa: Gloss = {
    'be.l.apk': "معاینهٔ فنی خودرو", // = l.apk
    'be.w.apk': "معاینهٔ فنی (de keuring: بازرسی رسمی که نشان می‌دهد خودرو در جاده ایمن است، در یک keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "بازرس (de keurder: معاینهٔ فنی را انجام می‌دهد)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "راهنما (چراغی که موقع پیچیدن چشمک می‌زند)", // = w.knipperlicht
    'be.s.apk.1': "این خودرو فردا به معاینهٔ فنی می‌رود.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "راهنمای سمت راست کار نمی‌کند.", // = s.apk.2
    'be.c.apk': "بازرس تصمیم می‌گیرد، نه مشتری", // = c.apk
    'be.c.apk.b': "در بلژیک معاینهٔ فنی (de keuring) در تعمیرگاه انجام نمی‌شود، بلکه در یک keuringscentrum. قبل از keuring، خودرو را بررسی می‌کنی: همهٔ چراغ‌ها، لاستیک‌ها، ترمزها، برف‌پاک‌کن‌ها و بوق. هر چه خراب است یادداشت کن، و فقط وقتی مشتری موافق است تعمیر کن. در keuringscentrum، بازرس (de keurder) تصمیم می‌گیرد که خودرو قبول شود یا نه. هرگز یک ایراد را پنهان نکن، و هرگز تعمیری نکن که فقط برای keuring کار کند: keuring برای این است که خودروهای توی جاده ایمن باشند. خودرو رد شد؟ در keuringsbewijs (برگهٔ keuring) نوشته چه چیزی باید تعمیر شود، و بعد از تعمیر خودرو برای herkeuring برمی‌گردد. قانون‌ها در هر شرکت فرق دارد: از سرپرستت بپرس قانون‌های محل کارت چیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "در برگهٔ معاینه چه نوشته؟", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "قبل از keuring، یک مشتری می‌گوید: «شما فقط کاری کنید که قبول شود. کسی نمی‌بیند». چه کار می‌کنی؟", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "می‌گویی نه، و به سرپرستت خبر می‌دهی.", // = c.apk.o1
    'be.c.apk.o2': "ایراد را پنهان می‌کنی، فقط برای keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "انجامش می‌دهی: مشتری پول می‌دهد.", // = c.apk.o3
    'be.c.apk.w': "keuring بررسی می‌کند که خودرو ایمن باشد. یک ایراد پنهان، راننده و دیگران را در خطر می‌اندازد.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const fr: Gloss = {
    'be.l.apk': "Le contrôle technique", // = l.apk
    'be.w.apk': "le contrôle technique (de keuring : le contrôle officiel qui vérifie qu’une voiture est sûre sur la route, dans un keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "le contrôleur (de keurder : il fait le contrôle technique)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "le clignotant (la lumière qui clignote quand tu tournes)", // = w.knipperlicht
    'be.s.apk.1': "Cette voiture va au contrôle technique demain.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Le clignotant droit ne marche pas.", // = s.apk.2
    'be.c.apk': "C’est le contrôleur qui décide, pas le client", // = c.apk
    'be.c.apk.b': "En Belgique, le contrôle technique (de keuring) ne se fait pas au garage, mais dans un keuringscentrum. Avant la keuring, tu vérifies la voiture : toutes les lumières, les pneus, les freins, les essuie-glaces et le klaxon. Note ce qui ne va pas, et répare seulement si le client est d’accord. Au keuringscentrum, c’est le contrôleur (de keurder) qui décide si la voiture passe. Ne cache jamais un défaut, et ne fais jamais une réparation qui marche seulement pour la keuring : la keuring existe pour que les voitures sur la route soient sûres. La voiture est refusée ? Le keuringsbewijs (le papier de la keuring) dit ce qu’il faut réparer, et après la réparation la voiture retourne pour une herkeuring. Les règles changent d’une entreprise à l’autre : demande à ton responsable quelles sont les règles là où tu travailles.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Qu’est-ce qui est écrit sur le papier du contrôle ?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Avant la keuring, un client dit : “Faites juste en sorte qu’elle passe. Personne ne le verra.” Que fais-tu ?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Tu dis non, et tu préviens ton responsable.", // = c.apk.o1
    'be.c.apk.o2': "Tu caches le défaut, juste pour la keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Tu le fais : c’est le client qui paie.", // = c.apk.o3
    'be.c.apk.w': "La keuring vérifie qu’une voiture est sûre. Un défaut caché met en danger le conducteur et les autres.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const pl: Gloss = {
    'be.l.apk': "Przegląd techniczny samochodu", // = l.apk
    'be.w.apk': "przegląd techniczny (de keuring: oficjalne badanie, czy samochód jest bezpieczny na drodze, w keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "diagnosta (de keurder: robi przegląd techniczny)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "kierunkowskaz (światło, które miga, kiedy skręcasz)", // = w.knipperlicht
    'be.s.apk.1': "Ten samochód jedzie jutro na przegląd.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Prawy kierunkowskaz nie działa.", // = s.apk.2
    'be.c.apk': "Decyduje diagnosta, nie klient", // = c.apk
    'be.c.apk.b': "W Belgii przegląd techniczny (de keuring) nie odbywa się w warsztacie, tylko w keuringscentrum. Przed keuring sprawdzasz samochód: wszystkie światła, opony, hamulce, wycieraczki i klakson. Zapisz, co jest nie tak, i naprawiaj tylko wtedy, gdy klient się zgadza. W keuringscentrum diagnosta (de keurder) decyduje, czy samochód przejdzie. Nigdy nie ukrywaj usterki i nigdy nie rób naprawy, która działa tylko na keuring: keuring jest po to, żeby samochody na drodze były bezpieczne. Samochód nie przeszedł? W keuringsbewijs (papierze z keuring) jest napisane, co trzeba naprawić, a po naprawie samochód wraca na herkeuring. Zasady są różne w każdej firmie: zapytaj przełożonego, jakie zasady obowiązują u ciebie w pracy.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Co jest napisane na papierze z przeglądu?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Przed keuring klient mówi: „Proszę po prostu zrobić tak, żeby przeszedł. Nikt tego nie zobaczy”. Co robisz?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Odmów i powiedz przełożonemu.", // = c.apk.o1
    'be.c.apk.o2': "Ukryj usterkę, tylko na keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Zrób to: klient płaci.", // = c.apk.o3
    'be.c.apk.w': "Keuring sprawdza, czy samochód jest bezpieczny. Ukryta usterka naraża kierowcę i innych ludzi.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const prs: Gloss = {
    'be.l.apk': "معاینهٔ تخنیکی موتر", // = l.apk
    'be.w.apk': "معاینهٔ تخنیکی (de keuring: بررسی رسمی که نشان می‌دهد موتر در سرک مصئون است، در یک keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "مفتش (de keurder: معاینهٔ تخنیکی را انجام می‌دهد)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "اشارهٔ موتر (چراغی که وقت دور خوردن چشمک می‌زند)", // = w.knipperlicht
    'be.s.apk.1': "این موتر فردا به معاینهٔ تخنیکی می‌رود.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "اشارهٔ طرف راست کار نمی‌کند.", // = s.apk.2
    'be.c.apk': "مفتش فیصله می‌کند، نه مشتری", // = c.apk
    'be.c.apk.b': "در بلجیم معاینهٔ تخنیکی (de keuring) در ورکشاپ انجام نمی‌شود، بلکه در یک keuringscentrum. پیش از keuring، موتر را چک می‌کنید: همهٔ چراغ‌ها، تایرها، بریک‌ها، وایپرها و هارن. هر چه خراب است یادداشت کنید، و تنها وقتی مشتری موافق است ترمیم کنید. در keuringscentrum، مفتش (de keurder) فیصله می‌کند که موتر قبول می‌شود یا نه. هرگز یک عیب را پنهان نکنید، و هرگز ترمیمی نکنید که فقط برای keuring کار کند: keuring برای این است که موترهای سرک مصئون باشند. موتر رد شد؟ در keuringsbewijs (ورق keuring) نوشته است که چه چیز باید ترمیم شود، و بعد از ترمیم موتر برای herkeuring دوباره می‌رود. مقررات در هر کمپنی فرق می‌کند: از سرپرست خود بپرسید که مقررات جای کار شما چیست.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "در ورق معاینه چه نوشته است؟", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "پیش از keuring، یک مشتری می‌گوید: «شما فقط کاری کنید که قبول شود. کسی نمی‌بیند». چه می‌کنید؟", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "نی بگویید، و به سرپرست خود خبر بدهید.", // = c.apk.o1
    'be.c.apk.o2': "عیب را پنهان کنید، فقط برای keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "انجامش بدهید: مشتری پول می‌دهد.", // = c.apk.o3
    'be.c.apk.w': "keuring چک می‌کند که موتر مصئون باشد. یک عیب پنهان، دریور و مردم دیگر را به خطر می‌اندازد.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const pt: Gloss = {
    'be.l.apk': "A inspeção técnica do carro", // = l.apk
    'be.w.apk': "a inspeção técnica (de keuring: o teste oficial de que um carro é seguro na estrada, num keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "o inspetor (de keurder: faz a inspeção técnica)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "o pisca (a luz que pisca quando viras)", // = w.knipperlicht
    'be.s.apk.1': "Este carro vai à inspeção amanhã.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "O pisca da direita não funciona.", // = s.apk.2
    'be.c.apk': "Quem decide é o inspetor, não o cliente", // = c.apk
    'be.c.apk.b': "Na Bélgica, a inspeção técnica (de keuring) não se faz na oficina, mas num keuringscentrum. Antes da keuring, verificas o carro: todas as luzes, os pneus, os travões, as escovas e a buzina. Escreve o que está mal, e repara só se o cliente concordar. No keuringscentrum, é o inspetor (de keurder) que decide se o carro passa. Nunca escondas uma avaria, e nunca faças uma reparação que só funciona para a keuring: a keuring existe para que os carros na estrada sejam seguros. O carro foi reprovado? O keuringsbewijs (o papel da keuring) diz o que tem de ser reparado, e depois da reparação o carro volta para uma herkeuring. As regras são diferentes em cada empresa: pergunta ao teu chefe quais são as regras onde trabalhas.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "O que diz o papel da inspeção?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Antes da keuring, um cliente diz: \"Faça só com que passe. Ninguém vai ver.\" O que fazes?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Dizes que não, e avisas o teu chefe.", // = c.apk.o1
    'be.c.apk.o2': "Escondes a avaria, só para a keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Fazes: o cliente paga.", // = c.apk.o3
    'be.c.apk.w': "A keuring verifica se um carro é seguro. Uma avaria escondida põe em perigo o condutor e outras pessoas.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const ro: Gloss = {
    'be.l.apk': "Inspecția tehnică a mașinii", // = l.apk
    'be.w.apk': "inspecția tehnică (de keuring: testul oficial că o mașină e sigură pe drum, la un keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "inspectorul (de keurder: face inspecția tehnică)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "semnalizarea (lumina care clipește când faci la stânga sau la dreapta)", // = w.knipperlicht
    'be.s.apk.1': "Mașina asta merge mâine la inspecție.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Semnalizarea din dreapta nu merge.", // = s.apk.2
    'be.c.apk': "Decide inspectorul, nu clientul", // = c.apk
    'be.c.apk.b': "În Belgia, inspecția tehnică (de keuring) nu se face la service, ci la un keuringscentrum. Înainte de keuring, verifici mașina: toate luminile, anvelopele, frânele, ștergătoarele și claxonul. Notează ce nu e în regulă, și repară doar dacă clientul e de acord. La keuringscentrum, inspectorul (de keurder) decide dacă mașina trece. Nu ascunde niciodată un defect, și nu face niciodată o reparație care ține doar pentru keuring: keuring există ca mașinile de pe drum să fie sigure. Mașina a fost respinsă? Keuringsbewijs (hârtia de la keuring) spune ce trebuie reparat, și după reparație mașina se întoarce pentru o herkeuring. Regulile diferă de la o firmă la alta: întreabă-l pe șef care sunt regulile acolo unde lucrezi.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Ce scrie pe hârtia de la inspecție?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Înainte de keuring, un client spune: „Faceți cumva să treacă. Nu vede nimeni.” Ce faci?", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'be.c.apk.o1': "Spui nu și îi spui șefului.", // = c.apk.o1
    'be.c.apk.o2': "Ascunzi defectul, doar pentru keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "O faci: clientul plătește.", // = c.apk.o3
    'be.c.apk.w': "Keuring verifică dacă o mașină e sigură. Un defect ascuns îl pune în pericol pe șofer și pe alți oameni.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const so: Gloss = {
    'be.l.apk': "Baaritaanka farsamada baabuurka", // = l.apk
    'be.w.apk': "baaritaanka farsamada baabuurka (de keuring: baaritaanka rasmiga ah ee hubiya in baabuurku waddada ku ammaan yahay, oo lagu sameeyo keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "baaraha (de keurder: wuxuu sameeyaa baaritaanka baabuurka)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "nalka isbeddelka (nalka libiqsada marka aad leexanayso)", // = w.knipperlicht
    'be.s.apk.1': "Baabuurkan berri ayaa baaritaanka la geynayaa.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Nalka isbeddelka midig ma shaqaynayo.", // = s.apk.2
    'be.c.apk': "Baaraha ayaa go’aamiya, ma aha macmiilka", // = c.apk
    'be.c.apk.b': "Beljiyam, baaritaanka baabuurka (de keuring) laguma sameeyo garaashka, laakiin waxaa lagu sameeyaa keuringscentrum. Keuring ka hor, baabuurka ayaad hubisaa: nalalka oo dhan, taayirada, bareegyada, masaxayaasha iyo hoonka. Qor waxa khaldan, oo hagaaji kaliya marka macmiilku ogolaado. Keuringscentrum-ka, baaraha (de keurder) ayaa go’aamiya in baabuurku gudbo. Weligaa cillad ha qarin, weligaana ha samayn dayactir kaliya keuring u shaqeeya: keuring wuxuu u jiraa in baabuurta waddada ku jirta ay ammaan ahaadaan. Baabuurka ma la diiday? Keuringsbewijs (warqadda keuring) ayaa sheegaysa waxa la hagaajinayo, dayactirka kadibna baabuurku wuxuu dib ugu noqdaa herkeuring. Xeerarku way ku kala duwan yihiin shirkad kasta: weydii madaxaaga waxa ay yihiin xeerarka meesha aad ka shaqeyso.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'be.c.apk.p': "Maxay warqadda baaritaanku sheegaysaa?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Keuring ka hor, macmiil ayaa yidhi: “Kaliya hubi inuu gudbo. Cidna ma arki doonto.” Maxaad samaynaysaa?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Maya dheh, oo u sheeg madaxaaga.", // = c.apk.o1
    'be.c.apk.o2': "Qari cilladda, kaliya keuring darteed.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Samee: macmiilka ayaa lacagta bixinaya.", // = c.apk.o3
    'be.c.apk.w': "Keuring wuxuu hubiyaa in baabuurku ammaan yahay. Cillad la qariyay waxay khatar gelisaa darawalka iyo dadka kale.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const ti: Gloss = {
    'be.l.apk': "ቴክኒካዊ ምርመራ መኪና", // = l.apk
    'be.w.apk': "ቴክኒካዊ ምርመራ መኪና (de keuring: መኪና ኣብ ጽርግያ ውሕስቲ ምዃና ዘረጋግጽ ወግዓዊ ምርመራ፡ ኣብ keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "መርማሪ (de keurder: ቴክኒካዊ ምርመራ መኪና ዝገብር)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "ፍሬቻ (መኪና ክትጥውይ ከላ ዝበልጭ መብራህቲ)", // = w.knipperlicht
    'be.s.apk.1': "እዛ መኪና ጽባሕ ናብ ምርመራ ትኸይድ።", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "የማናይ ፍሬቻ ኣይሰርሕን እዩ።", // = s.apk.2
    'be.c.apk': "መርማሪ እዩ ዝውስን፡ ዓሚል ኣይኮነን", // = c.apk
    'be.c.apk.b': { m: "ኣብ ቤልጅዩም ቴክኒካዊ ምርመራ መኪና (de keuring) ኣብ ጋራጅ ኣይኮነን ዝግበር፡ ኣብ keuringscentrum እዩ። ቅድሚ keuring ነታ መኪና ትፍትሻ፡ ኩሎም መብራህቲ፡ ጎማታት፡ ፍሬናት፡ መጽረዪ መስትያትን ጥሩምባን። ዝተበላሸወ ጽሓፍ፡ ዓሚል እንተ ተሰማሚዑ ጥራይ ድማ ጽገን። ኣብ keuringscentrum፡ መኪና ትሓልፍ እንተ ኾይና መርማሪ (de keurder) እዩ ዝውስን። ጉድለት ፈጺምካ ኣይትሕባእ፡ ንkeuring ጥራይ ዝሰርሕ ጽገና ድማ ፈጺምካ ኣይትግበር፡ keuring ዘሎ መካይን ኣብ ጽርግያ ውሑሳት ምእንቲ ክኾና እዩ። መኪና ወዲቓ ዶ? ኣብ keuringsbewijs (ወረቐት keuring) እንታይ ክጽገን ከም ዘለዎ ተጻሒፉ ኣሎ፡ ድሕሪ ጽገና ድማ መኪና ንherkeuring ትምለስ። ሕግታት ካብ ትካል ናብ ትካል ይፈላለ፡ ኣብ ቦታ ስራሕካ እንታይ ሕግታት ከም ዘለዉ ንተቖጻጻሪኻ ሕተት።", f: "ኣብ ቤልጅዩም ቴክኒካዊ ምርመራ መኪና (de keuring) ኣብ ጋራጅ ኣይኮነን ዝግበር፡ ኣብ keuringscentrum እዩ። ቅድሚ keuring ነታ መኪና ትፍትሽያ፡ ኩሎም መብራህቲ፡ ጎማታት፡ ፍሬናት፡ መጽረዪ መስትያትን ጥሩምባን። ዝተበላሸወ ጽሓፊ፡ ዓሚል እንተ ተሰማሚዑ ጥራይ ድማ ጽገኒ። ኣብ keuringscentrum፡ መኪና ትሓልፍ እንተ ኾይና መርማሪ (de keurder) እዩ ዝውስን። ጉድለት ፈጺምኪ ኣይትሕብኢ፡ ንkeuring ጥራይ ዝሰርሕ ጽገና ድማ ፈጺምኪ ኣይትግበሪ፡ keuring ዘሎ መካይን ኣብ ጽርግያ ውሑሳት ምእንቲ ክኾና እዩ። መኪና ወዲቓ ዶ? ኣብ keuringsbewijs (ወረቐት keuring) እንታይ ክጽገን ከም ዘለዎ ተጻሒፉ ኣሎ፡ ድሕሪ ጽገና ድማ መኪና ንherkeuring ትምለስ። ሕግታት ካብ ትካል ናብ ትካል ይፈላለ፡ ኣብ ቦታ ስራሕኪ እንታይ ሕግታት ከም ዘለዉ ንተቖጻጻሪኺ ሕተቲ።", x: "ኣብ ቤልጅዩም ቴክኒካዊ ምርመራ መኪና (de keuring) ኣብ ጋራጅ ኣይኮነን ዝግበር፡ ኣብ keuringscentrum እዩ። ቅድሚ keuring ነታ መኪና ትፍትሽዋ፡ ኩሎም መብራህቲ፡ ጎማታት፡ ፍሬናት፡ መጽረዪ መስትያትን ጥሩምባን። ዝተበላሸወ ጽሓፉ፡ ዓሚል እንተ ተሰማሚዑ ጥራይ ድማ ጽገኑ። ኣብ keuringscentrum፡ መኪና ትሓልፍ እንተ ኾይና መርማሪ (de keurder) እዩ ዝውስን። ጉድለት ፈጺምኩም ኣይትሕብኡ፡ ንkeuring ጥራይ ዝሰርሕ ጽገና ድማ ፈጺምኩም ኣይትግበሩ፡ keuring ዘሎ መካይን ኣብ ጽርግያ ውሑሳት ምእንቲ ክኾና እዩ። መኪና ወዲቓ ዶ? ኣብ keuringsbewijs (ወረቐት keuring) እንታይ ክጽገን ከም ዘለዎ ተጻሒፉ ኣሎ፡ ድሕሪ ጽገና ድማ መኪና ንherkeuring ትምለስ። ሕግታት ካብ ትካል ናብ ትካል ይፈላለ፡ ኣብ ቦታ ስራሕኩም እንታይ ሕግታት ከም ዘለዉ ንተቖጻጻሪኹም ሕተቱ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "ኣብ ወረቐት ምርመራ እንታይ ተጻሒፉ ኣሎ?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': { m: "ቅድሚ keuring ሓደ ዓሚል «ክትሓልፍ ጥራይ ግበሩ። ዝርኢ የለን።» ይብለካ። እንታይ ትገብር?", f: "ቅድሚ keuring ሓደ ዓሚል «ክትሓልፍ ጥራይ ግበሩ። ዝርኢ የለን።» ይብለኪ። እንታይ ትገብሪ?", x: "ቅድሚ keuring ሓደ ዓሚል «ክትሓልፍ ጥራይ ግበሩ። ዝርኢ የለን።» ይብለኩም። እንታይ ትገብሩ?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': { m: "ኣይፋል በል፡ ንተቖጻጻሪኻ ድማ ንገር።", f: "ኣይፋል በሊ፡ ንተቖጻጻሪኺ ድማ ንገሪ።", x: "ኣይፋል በሉ፡ ንተቖጻጻሪኹም ድማ ንገሩ።" }, // = c.apk.o1
    'be.c.apk.o2': { m: "ነቲ ጉድለት ሕባእ፡ ንkeuring ጥራይ።", f: "ነቲ ጉድለት ሕብኢ፡ ንkeuring ጥራይ።", x: "ነቲ ጉድለት ሕብኡ፡ ንkeuring ጥራይ።" }, // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': { m: "ግበሮ፡ ዓሚል እዩ ዝኸፍል።", f: "ግበርዮ፡ ዓሚል እዩ ዝኸፍል።", x: "ግበርዎ፡ ዓሚል እዩ ዝኸፍል።" }, // = c.apk.o3
    'be.c.apk.w': "keuring መኪና ውሕስቲ ምዃና የረጋግጽ። ዝተሓብአ ጉድለት ንመራሒ መኪናን ንኻልኦት ሰባትን ኣብ ሓደጋ የእቱ።", // nieuw, nalezen // nagelezen AI 15 dec
};

export const tr: Gloss = {
    'be.l.apk': "Araç muayenesi", // = l.apk
    'be.w.apk': "araç muayenesi (de keuring: bir arabanın yolda güvenli olduğunu gösteren resmî kontrol, bir keuringscentrum’da)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "muayene uzmanı (de keurder: araç muayenesini yapar)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "sinyal lambası (dönerken yanıp sönen ışık)", // = w.knipperlicht
    'be.s.apk.1': "Bu araba yarın muayeneye gidiyor.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Sağ sinyal lambası çalışmıyor.", // = s.apk.2
    'be.c.apk': "Karar muayene uzmanının, müşterinin değil", // = c.apk
    'be.c.apk.b': "Belçika’da araç muayenesi (de keuring) serviste değil, bir keuringscentrum’da yapılır. Keuring’den önce arabayı kontrol edersin: bütün ışıkları, lastikleri, frenleri, silecekleri ve kornayı. Neyin bozuk olduğunu not et ve sadece müşteri kabul ederse onar. Keuringscentrum’da arabanın geçip geçmediğine muayene uzmanı (de keurder) karar verir. Bir arızayı asla saklama ve sadece keuring için işe yarayan bir tamir asla yapma: keuring, yoldaki arabalar güvenli olsun diye vardır. Araba kaldı mı? Keuringsbewijs’de (keuring belgesinde) neyin onarılması gerektiği yazar ve onarımdan sonra araba herkeuring için geri gider. Kurallar şirketten şirkete değişir: çalıştığın yerde kuralların ne olduğunu amirine sor.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Muayene belgesinde ne yazıyor?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Keuring’den önce bir müşteri diyor ki: “Siz geçmesini sağlayın yeter. Kimse görmez.” Ne yaparsın?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Hayır der, amirine söylersin.", // = c.apk.o1
    'be.c.apk.o2': "Arızayı saklarsın, sadece keuring için.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Yaparsın: parayı müşteri ödüyor.", // = c.apk.o3
    'be.c.apk.w': "Keuring bir arabanın güvenli olup olmadığını kontrol eder. Saklanan bir arıza sürücüyü ve başka insanları tehlikeye atar.", // nieuw, nalezen // nagelezen AI 15 dec
};

export const uk: Gloss = {
    'be.l.apk': "Техогляд авто", // = l.apk
    'be.w.apk': "техогляд (de keuring: офіційна перевірка, що авто безпечне на дорозі, у keuringscentrum)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.keurmeester': "інспектор (de keurder: він проводить техогляд)", // nieuw, nalezen // nagelezen AI 15 dec
    'be.w.knipperlicht': "поворотник (вогник, що блимає, коли ти повертаєш)", // = w.knipperlicht
    'be.s.apk.1': "Це авто завтра їде на техогляд.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.s.apk.2': "Правий поворотник не працює.", // = s.apk.2
    'be.c.apk': "Вирішує інспектор, а не клієнт", // = c.apk
    'be.c.apk.b': "У Бельгії техогляд (de keuring) роблять не в автосервісі, а в keuringscentrum. Перед keuring ти перевіряєш авто: усі фари й ліхтарі, шини, гальма, двірники й сигнал. Запиши, що не так, і ремонтуй тільки тоді, коли клієнт згоден. У keuringscentrum інспектор (de keurder) вирішує, чи авто пройде. Ніколи не приховуй несправність і ніколи не роби ремонт, який тримається тільки на keuring: keuring існує, щоб авто на дорозі були безпечні. Авто не пройшло? У keuringsbewijs (папері з keuring) написано, що треба відремонтувати, і після ремонту авто їде назад на herkeuring. У кожній фірмі свої правила: запитай керівника, які правила там, де ти працюєш.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.p': "Що написано в папері з техогляду?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.s': "Перед keuring клієнт каже: «Просто зробіть так, щоб пройшло. Ніхто не побачить». Що ти робиш?", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o1': "Відмов і скажи керівнику.", // = c.apk.o1
    'be.c.apk.o2': "Прихови несправність, тільки на keuring.", // nieuw, nalezen // nagelezen AI 15 dec
    'be.c.apk.o3': "Зроби: клієнт платить.", // = c.apk.o3
    'be.c.apk.w': "Keuring перевіряє, що авто безпечне. Прихована несправність наражає на небезпеку водія та інших людей.", // nieuw, nalezen // nagelezen AI 15 dec
};
