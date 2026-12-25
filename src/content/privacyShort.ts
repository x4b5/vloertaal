import type { LangCode } from '../i18n/types';

/**
 * The short privacy text in the help languages (vloertaal.nl/pl/privacy/ …, src/lib/privacyShortPage.ts;
 * the owner's request, 24 December 2026). Only what the About page's "Your privacy" (a.free.b) does
 * not say yet: who counts, what the counter sees by itself, the first tap, and your rights.
 * The Dutch statement (src/lib/privacyPage.ts) is the whole text: change both together.
 */
export interface PrivacyShort {
  /** The heading above `counter`. */
  counterTitle: string;
  /** GoatCounter: no cookies, IP and browser, country and device, totals only. */
  counter: string;
  /** The first use is counted at the first tap; how to stop that (Do Not Track). */
  first: string;
  rightsTitle: string;
  /** Question, objection, complaint. The authorities' names stay in Dutch. */
  rights: string;
}

const AP = 'Autoriteit Persoonsgegevens';
const GBA = 'Gegevensbeschermingsautoriteit';

export const PRIVACY_SHORT: Record<LangCode | 'en', PrivacyShort> = {
  en: {
    counterTitle: 'The counter',
    counter: 'The app counts with GoatCounter, a counter without cookies. Like every website, GoatCounter sees your IP address and your browser. From these it works out which country you are in, which browser you use and what kind of phone or computer you have. We only see totals, not who you are.',
    first: 'The app counts your first use at your first tap on the screen, before you can turn counting off. Does your browser ask not to be tracked (Do Not Track)? Then the app counts nothing.',
    rightsTitle: 'Your rights',
    rights: `Do you have a question, an objection or a complaint? Email us. You can also complain to the privacy authority: ${AP} (Netherlands) or ${GBA} (Belgium).`,
  },
  // All languages below: nieuw, nalezen (24 dec 2026).
  ar: {
    counterTitle: 'العدّاد',
    counter: 'يستخدم التطبيق GoatCounter للعدّ، وهو عدّاد بدون ملفات تعريف الارتباط (cookies). مثل كل موقع، يرى GoatCounter عنوان IP والمتصفّح. ومنهما يعرف البلد ونوع المتصفّح ونوع الهاتف أو الكمبيوتر. نحن نرى المجاميع فقط، ولا نرى من أنت.',
    first: 'يعدّ التطبيق أول استخدام لك عند أول نقرة على الشاشة، قبل أن يمكن إيقاف العدّ. هل يطلب المتصفّح عدم التتبّع (Do Not Track)؟ عندها لا يعدّ التطبيق شيئًا.',
    rightsTitle: 'حقوقك',
    rights: `لديك سؤال أو اعتراض أو شكوى؟ راسلنا بالبريد الإلكتروني. ويمكن أيضًا تقديم شكوى إلى هيئة حماية الخصوصية: ${AP} (هولندا) أو ${GBA} (بلجيكا).`,
  },
  ti: {
    counterTitle: 'መቑጸሪ',
    counter: 'እቲ ኣፕ ንምቑጻር GoatCounter ይጥቀም፡ ንሱ ብዘይ cookies ዝሰርሕ መቑጸሪ እዩ። ከም ኩሉ መርበብ ሓበሬታ፡ GoatCounter ኣድራሻ IPን ብራውዘርን ይርኢ። ካብኡ ኣበየናይ ሃገር ከም ዘለኹም፡ ኣየናይ ብራውዘር ከም እትጥቀሙን እንታይ ዓይነት ተሌፎን ወይ ኮምፒተር ከም ዘለኩምን ይፈልጥ። ንሕና ጠቕላላ ቁጽርታት ጥራይ ንርኢ፡ መን ምዃንኩም ኣይንርእን።',
    first: 'እቲ ኣፕ ንመጀመርታ ግዜ ነቲ ስክሪን ምስ ጠወቕኩም ይቖጽሮ፡ ቅድሚ ነቲ ምቑጻር ከተጥፍእዎ ምኽኣልኩም። ብራውዘርኩም ምክትታል ከይግበር ይሓትት ዶ (Do Not Track)? ሽዑ እቲ ኣፕ ዋላ ሓንቲ ኣይቖጽርን።',
    rightsTitle: 'መሰላትኩም',
    rights: `ሕቶ፡ ተቓውሞ ወይ ጥርዓን ኣለኩም ዶ? ኢመይል ስደዱልና። ናብ በዓል መዚ ምክልኻል ውልቃዊ ሓበሬታ እውን ጥርዓን ከተቕርቡ ትኽእሉ ኢኹም፡ ${AP} (ሆላንድ) ወይ ${GBA} (ቤልጁም)።`,
  },
  fa: {
    counterTitle: 'شمارنده',
    counter: 'برنامه با GoatCounter می‌شمارد؛ شمارنده‌ای بدون کوکی. GoatCounter مثل هر وب‌سایتی نشانی IP و مرورگر شما را می‌بیند. از روی آن‌ها می‌فهمد در کدام کشور هستید، از چه مرورگری استفاده می‌کنید و چه نوع گوشی یا کامپیوتری دارید. ما فقط جمع کل را می‌بینیم، نه این‌که شما چه کسی هستید.',
    first: 'برنامه اولین استفادهٔ شما را با اولین لمس صفحه می‌شمارد، پیش از آن‌که بتوانید شمارش را خاموش کنید. مرورگر شما درخواست می‌کند که ردیابی نشوید (Do Not Track)؟ در این صورت برنامه چیزی نمی‌شمارد.',
    rightsTitle: 'حقوق شما',
    rights: `سؤال، اعتراض یا شکایتی دارید؟ به ما ایمیل بزنید. می‌توانید به نهاد حفاظت از حریم خصوصی هم شکایت کنید: ${AP} (هلند) یا ${GBA} (بلژیک).`,
  },
  prs: {
    counterTitle: 'شمارنده',
    counter: 'اپ با GoatCounter می‌شمارد؛ شمارنده‌ای بدون کوکی. GoatCounter مانند هر ویب‌سایت آدرس IP و مرورگر شما را می‌بیند. از روی آن‌ها می‌فهمد که در کدام کشور هستید، از کدام مرورگر استفاده می‌کنید و چه نوع تیلفون یا کمپیوتر دارید. ما تنها مجموع را می‌بینیم، نه این‌که شما کی هستید.',
    first: 'اپ اولین استفادهٔ شما را با اولین لمس صفحه می‌شمارد، پیش از آن‌که بتوانید شمارش را خاموش کنید. مرورگر شما می‌خواهد که تعقیب نشوید (Do Not Track)؟ در این صورت اپ هیچ چیز را نمی‌شمارد.',
    rightsTitle: 'حقوق شما',
    rights: `سوال، اعتراض یا شکایت دارید؟ به ما ایمیل بفرستید. می‌توانید به ادارهٔ حفاظت از حریم شخصی هم شکایت کنید: ${AP} (هالند) یا ${GBA} (بلجیم).`,
  },
  so: {
    counterTitle: 'Tiriyaha',
    counter: 'App-ku wuxuu wax ku tiriyaa GoatCounter, oo ah tiriye aan lahayn cookies. Sida website kasta, GoatCounter wuxuu arkaa cinwaankaaga IP iyo browser-kaaga. Taas wuxuu ka ogaadaa dalka aad joogto, browser-ka aad isticmaasho iyo nooca taleefanka ama kombiyuutarka aad haysato. Annagu waxaan aragnaa wadarta oo keliya, ma aragno qofka aad tahay.',
    first: 'App-ku wuxuu isticmaalkaaga ugu horreeya tiriyaa marka ugu horreysa ee aad shaashadda taabato, ka hor inta aanad tirinta damin karin. Browser-kaagu ma codsadaa in aan lagu raadraacin (Do Not Track)? Markaas app-ku waxba ma tiriyo.',
    rightsTitle: 'Xuquuqdaada',
    rights: `Ma qabtaa su'aal, diidmo ama cabasho? Email noo soo dir. Waxaad sidoo kale u caban kartaa hay'adda ilaalinta asturnaanta: ${AP} (Nederland) ama ${GBA} (Belgium).`,
  },
  uk: {
    counterTitle: 'Лічильник',
    counter: 'Застосунок рахує за допомогою GoatCounter — це лічильник без cookies. Як і кожен сайт, GoatCounter бачить твою IP-адресу і твій браузер. З цього він визначає, у якій ти країні, який у тебе браузер і який телефон чи компʼютер. Ми бачимо тільки загальні числа, а не те, хто ти.',
    first: 'Перше користування застосунок рахує, коли ти вперше торкаєшся екрана, ще до того, як ти можеш вимкнути підрахунок. Твій браузер просить не стежити за тобою (Do Not Track)? Тоді застосунок нічого не рахує.',
    rightsTitle: 'Твої права',
    rights: `Маєш питання, заперечення чи скаргу? Напиши нам. Також можна подати скаргу до органу із захисту даних: ${AP} (Нідерланди) або ${GBA} (Бельгія).`,
  },
  tr: {
    counterTitle: 'Sayaç',
    counter: 'Uygulama GoatCounter ile sayar; bu, çerez kullanmayan bir sayaçtır. Her web sitesi gibi GoatCounter da IP adresini ve tarayıcını görür. Bunlardan hangi ülkede olduğunu, hangi tarayıcıyı kullandığını ve ne tür bir telefonun ya da bilgisayarın olduğunu çıkarır. Biz sadece toplamları görürüz, kim olduğunu görmeyiz.',
    first: 'Uygulama ilk kullanımını ekrana ilk dokunuşunda sayar, yani sen saymayı kapatamadan önce. Tarayıcın takip edilmemeyi mi istiyor (Do Not Track)? O zaman uygulama hiçbir şey saymaz.',
    rightsTitle: 'Hakların',
    rights: `Bir sorun, itirazın ya da şikâyetin mi var? Bize e-posta gönder. Veri koruma kurumuna da şikâyette bulunabilirsin: ${AP} (Hollanda) ya da ${GBA} (Belçika).`,
  },
  pl: {
    counterTitle: 'Licznik',
    counter: 'Aplikacja liczy za pomocą GoatCounter, licznika bez plików cookie. Jak każda strona internetowa, GoatCounter widzi twój adres IP i twoją przeglądarkę. Na tej podstawie ustala, w jakim kraju jesteś, jakiej przeglądarki używasz i jaki masz telefon albo komputer. My widzimy tylko sumy, a nie to, kim jesteś.',
    first: 'Pierwsze użycie aplikacja liczy, gdy pierwszy raz dotkniesz ekranu, zanim możesz wyłączyć liczenie. Twoja przeglądarka prosi, żeby cię nie śledzić (Do Not Track)? Wtedy aplikacja niczego nie liczy.',
    rightsTitle: 'Twoje prawa',
    rights: `Masz pytanie, sprzeciw albo skargę? Napisz do nas e-mail. Możesz też złożyć skargę do urzędu ochrony danych: ${AP} (Holandia) albo ${GBA} (Belgia).`,
  },
  ro: {
    counterTitle: 'Contorul',
    counter: 'Aplicația numără cu GoatCounter, un contor fără cookie-uri. Ca orice site, GoatCounter vede adresa ta IP și browserul tău. Din acestea află în ce țară ești, ce browser folosești și ce fel de telefon sau calculator ai. Noi vedem doar totaluri, nu cine ești.',
    first: 'Aplicația numără prima utilizare la prima ta atingere a ecranului, înainte să poți opri numărarea. Browserul tău cere să nu fii urmărit (Do Not Track)? Atunci aplicația nu numără nimic.',
    rightsTitle: 'Drepturile tale',
    rights: `Ai o întrebare, o obiecție sau o plângere? Scrie-ne un e-mail. Poți depune o plângere și la autoritatea pentru protecția datelor: ${AP} (Țările de Jos) sau ${GBA} (Belgia).`,
  },
  bg: {
    counterTitle: 'Броячът',
    counter: 'Приложението брои с GoatCounter, брояч без бисквитки. Като всеки сайт, GoatCounter вижда твоя IP адрес и твоя браузър. От тях разбира в коя държава си, кой браузър използваш и какъв телефон или компютър имаш. Ние виждаме само общия брой, а не кой си ти.',
    first: 'Приложението брои първото използване при първото ти докосване на екрана, преди да можеш да изключиш броенето. Браузърът ти иска да не те следят (Do Not Track)? Тогава приложението не брои нищо.',
    rightsTitle: 'Твоите права',
    rights: `Имаш въпрос, възражение или оплакване? Пиши ни имейл. Можеш да подадеш жалба и до органа за защита на данните: ${AP} (Нидерландия) или ${GBA} (Белгия).`,
  },
  es: {
    counterTitle: 'El contador',
    counter: 'La app cuenta con GoatCounter, un contador sin cookies. Como cualquier web, GoatCounter ve tu dirección IP y tu navegador. Con eso deduce en qué país estás, qué navegador usas y qué tipo de teléfono u ordenador tienes. Nosotros solo vemos totales, no quién eres.',
    first: 'La app cuenta tu primer uso cuando tocas la pantalla por primera vez, antes de que puedas desactivar el contador. ¿Tu navegador pide que no te rastreen (Do Not Track)? Entonces la app no cuenta nada.',
    rightsTitle: 'Tus derechos',
    rights: `¿Tienes una pregunta, una objeción o una queja? Escríbenos un correo. También puedes reclamar ante la autoridad de protección de datos: ${AP} (Países Bajos) o ${GBA} (Bélgica).`,
  },
  pt: {
    counterTitle: 'O contador',
    counter: 'A app conta com o GoatCounter, um contador sem cookies. Como qualquer site, o GoatCounter vê o teu endereço IP e o teu navegador. A partir daí, descobre em que país estás, que navegador usas e que tipo de telemóvel ou computador tens. Nós só vemos totais, não quem és.',
    first: 'A app conta a tua primeira utilização no teu primeiro toque no ecrã, antes de poderes desligar a contagem. O teu navegador pede para não seres seguido (Do Not Track)? Então a app não conta nada.',
    rightsTitle: 'Os teus direitos',
    rights: `Tens uma pergunta, uma objeção ou uma queixa? Envia-nos um e-mail. Também podes apresentar queixa à autoridade de proteção de dados: ${AP} (Países Baixos) ou ${GBA} (Bélgica).`,
  },
  fr: {
    counterTitle: 'Le compteur',
    counter: 'L’appli compte avec GoatCounter, un compteur sans cookies. Comme tout site web, GoatCounter voit ton adresse IP et ton navigateur. Il en déduit dans quel pays tu es, quel navigateur tu utilises et quel type de téléphone ou d’ordinateur tu as. Nous voyons seulement des totaux, pas qui tu es.',
    first: 'L’appli compte ta première utilisation la première fois que tu touches l’écran, avant que tu puisses désactiver le compteur. Ton navigateur demande de ne pas te suivre (Do Not Track) ? Alors l’appli ne compte rien.',
    rightsTitle: 'Tes droits',
    rights: `Tu as une question, une objection ou une plainte ? Envoie-nous un e-mail. Tu peux aussi porter plainte auprès de l’autorité de protection des données : ${AP} (Pays-Bas) ou ${GBA} (Belgique).`,
  },
  de: {
    counterTitle: 'Der Zähler',
    counter: 'Die App zählt mit GoatCounter, einem Zähler ohne Cookies. Wie jede Website sieht GoatCounter deine IP-Adresse und deinen Browser. Daraus leitet GoatCounter ab, in welchem Land du bist, welchen Browser du benutzt und was für ein Handy oder was für einen Computer du hast. Wir sehen nur Summen, nicht wer du bist.',
    first: 'Deine erste Nutzung zählt die App, wenn du zum ersten Mal auf den Bildschirm tippst, also bevor du das Zählen ausschalten kannst. Bittet dein Browser darum, dich nicht zu verfolgen (Do Not Track)? Dann zählt die App nichts.',
    rightsTitle: 'Deine Rechte',
    rights: `Hast du eine Frage, einen Einwand oder eine Beschwerde? Schreib uns eine E-Mail. Du kannst dich auch bei der Datenschutzbehörde beschweren: ${AP} (Niederlande) oder ${GBA} (Belgien).`,
  },
};
