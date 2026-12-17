/**
 * The work rules' key lines in Bulgarian (docs/sporen.md, fase 2): each rule card's title and each
 * lesson's "Onthoud", keyed by the Dutch as it is written in src/content/regels. A Dutch line that
 * changes loses its translation until it is translated again (tests/regelHulp.test.ts lists them).
 * Written with AI and checked by a back translation; NOT checked by a native speaker or a lawyer
 * yet: shown only with "Eén app" on (src/lib/oneApp.ts). Nieuw, nalezen.
 */
const lines: Record<string, string> = {
  'AI helpt, maar maakt fouten. Check belangrijke dingen bij een mens.': 'AI помага, но прави грешки. Проверявай важните неща с човек.',
  'Afspraak is afspraak. Lukt het niet? Zeg het op tijd.': 'Уговорката си е уговорка. Не успяваш? Кажи навреме.',
  'Allergie? Raad nooit. Vraag het na in de keuken.': 'Алергия? Никога не гадай. Питай в кухнята.',
  'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.': 'Работи с атракцион само след инструктаж. При опасност: спри го и съобщи.', // nieuw, nalezen
  'Beschermende spullen krijg je gratis van je werkgever.': 'Предпазните средства получаваш безплатно от работодателя си.',
  'Bewaar je diploma\'s en certificaten goed. Maak er ook een foto van.': 'Пази добре дипломите и сертификатите си. Снимай ги също.',
  'Bruto is vóór belasting. Netto krijg je op je rekening.': 'Бруто е преди данъците. Нето е това, което получаваш по сметката си.',
  'De bedrijfsarts vertelt je baas niet wat je hebt.': 'Фирменият лекар (bedrijfsarts) не казва на шефа ти какво ти е.',
  'De wet geldt voor iedereen. Oneens met een besluit? Maak op tijd bezwaar.': 'Законът важи за всички. Несъгласие с решение? Подай възражение навреме.',
  'Direct zeggen is hier normaal. Het gaat over het werk, niet over jou.': 'Тук е нормално да се говори направо. Става дума за работата, не за теб.',
  'Discriminatie is verboden. Schrijf het op en meld het.': 'Дискриминацията е забранена. Запиши го и го съобщи.',
  'Door de sluis, elke keer. Ziek of een wond? Meld het voor je begint.': 'През хигиенния шлюз, всеки път. Болен или с рана? Съобщи, преди да започнеш.', // nieuw, nalezen
  'Drink op tijd. Een bespoten kas ga je pas in als het mag.': 'Пий вода навреме. В пръскана оранжерия влизаш само когато е разрешено.',
  'Een brief van de Belastingdienst, UWV of de gemeente: altijd openmaken.': 'Писмо от Belastingdienst, UWV или общината: винаги го отваряй.',
  'Een cv is kort en eerlijk. Ook zorg en vrijwilligerswerk tellen.': 'CV-то е кратко и честно. Грижата за близки и доброволната работа също се броят.',
  'Een lint in de grond, een nest of een naald? Stop, en meld het.': 'Лента в земята, гнездо или игла? Спри и съобщи.', // nieuw, nalezen
  'Een sollicitatiemail: onderwerp, nette groet, waarom jij, en je cv erbij.': 'Имейл за кандидатстване: тема, учтив поздрав, защо точно ти, и приложи CV-то си.',
  'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.': 'Болно или ранено животно? Съобщи веднага. Никога не давай сам лекарства.', // nieuw, nalezen
  'Eerst checken, dan pas doorsturen. Wie zegt het, en waar staat het nog meer?': 'Първо провери, после препращай. Кой го казва и къде другаде го пише?',
  'Eerst de POK tekenen. Dan pas beginnen met je stage.': 'Първо подпиши договора за практика (POK). Чак после започни стажа си.',
  'Eerst een VOG en het register. Er kijkt of luistert altijd iemand mee.': 'Първо свидетелство за съдимост (VOG) и вписване в регистъра (personenregister). Винаги някой може да те види или чуе.', // nieuw, nalezen
  'Eerst iets goeds. Dan rustig en concreet wat beter kan.': 'Първо кажи нещо хубаво. После спокойно и конкретно какво може да е по-добре.',
  'Eerst je vaste lasten. Dan een beetje sparen. Dan pas de rest.': 'Първо плащай постоянните си разходи. После спестявай малко. Чак след това – останалото.',
  'Eerst kijken, dan beginnen. Loop nooit onder een hangende last.': 'Първо огледай, после започвай. Никога не минавай под висящ товар.',
  'Eerst lezen, dan tekenen.': 'Първо прочети, после подпиши.',
  'Eerst lezen, vragen en klaarleggen. Dan pas beginnen.': 'Първо прочети, питай и приготви всичко. Чак тогава започвай.',
  'Elke bezoeker meldt zich. Gegevens van collega\'s geef je niet zomaar.': 'Всеки посетител се регистрира. Данните на колегите не ги даваш просто така.', // nieuw, nalezen
  'Extra werk? Eerst moet de klant ja zeggen.': 'Допълнителна работа? Първо клиентът трябва да каже „да“.',
  'Gaat het niet goed op stage? Praat erover: eerst op je werk, dan met school.': 'Стажът не върви добре? Говори за това: първо на работното място, после с училището.',
  'Gedetacheerd? Vraag je werkgever om je A1-verklaring.': 'Работиш тук чрез командироване? Поискай от работодателя си удостоверение A1 (A1-verklaring).',
  'Gedronken of drugs gebruikt? Dan werk je niet.': 'Има алкохол или наркотици в кръвта ти? Тогава не работиш.',
  'Geen opleiding? Dan rijd je niet op de heftruck.': 'Нямаш обучение? Тогава не караш мотокар.',
  'Geldzorgen? Vraag op tijd hulp. Hulp van de gemeente is gratis.': 'Проблеми с парите? Потърси помощ навреме. Помощта от общината е безплатна.',
  'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.': 'Намерените вещи винаги ги предаваш. Гост те тормози? Кажи го.', // nieuw, nalezen
  'Grijp nooit in een draaiende machine. Eerst moet hij stil.': 'Никога не бъркай в машина, която работи. Първо тя трябва да спре.',
  'Groet, wat je wilt, wanneer, en je naam. Lees het na voor je verstuurt.': 'Поздрав, какво искаш, кога, и името ти. Прочети го пак, преди да изпратиш.',
  'Haast en een knop? Niet klikken. Ga zelf naar de echte app.': 'Някой те кара да бързаш и има бутон? Не натискай. Отвори истинското приложение самостоятелно.',
  'Helm en schoenen verplicht? Draag ze altijd, ook als niemand kijkt.': 'Каска и обувки са задължителни? Носи ги винаги, дори когато никой не гледа.',
  'Het gaat om hoe het voor jou voelt, niet om de grap.': 'Важно е как го усещаш ти, а не дали е било шега.',
  'Het oneens zijn mag. Zeg het rustig, met een reden.': 'Може да имаш друго мнение. Кажи го спокойно и обясни защо.',
  'Hooguit 12 uur per dienst. Ben je jonger dan 18? Dan minder.': 'Най-много 12 часа на смяна. Под 18 години ли си? Тогава по-малко.',
  'Iedereen heeft dezelfde rechten. Discriminatie mag niet, ook niet buiten je werk.': 'Всички имат еднакви права. Дискриминацията е забранена, и извън работата също.',
  'Iets kapot? Meld het. Repareer alleen wat je geleerd hebt.': 'Нещо е повредено? Съобщи. Поправяй само това, на което си обучен.', // nieuw, nalezen
  'Jarig? Dan trakteer je zelf.': 'Имаш рожден ден? Тогава ти черпиш.',
  'Je DigiD is alleen van jou. Geef hem aan niemand.': 'Твоят DigiD е само твой. Не го давай на никого.',
  'Je paspoort en je bankpas geef je nooit af.': 'Никога не давай на други паспорта и банковата си карта.',
  'Je werk stopt? Check je laatste loon. Regel je huis en je zorgverzekering.': 'Работата ти свършва? Провери последната си заплата. Уреди жилището и здравната си застраховка (zorgverzekering).',
  'Je werktijd is: eindtijd min begintijd, min je pauze.': 'Работното ти време е: час на край минус час на начало, минус почивката.',
  'Klaar? Ruim op en laat het nakijken. Zeg wat klaar is en wat niet.': 'Свърши ли? Подреди и дай да го проверят. Кажи какво е готово и какво не.',
  'Loop nooit achter een wagen die achteruitrijdt. Zorg dat de chauffeur je ziet.': 'Никога не минавай зад превозно средство, което дава на заден ход. Увери се, че шофьорът те вижда.', // nieuw, nalezen
  'Maaien of zagen? Draag je beschermende spullen, en houd mensen op afstand.': 'Косиш или режеш? Носи предпазните средства и дръж хората на разстояние.', // nieuw, nalezen
  'Medicijnen alleen met toestemming op papier. Zorgen over een kind? Volg de meldcode.': 'Лекарства само с писмено съгласие. Тревожиш се за дете? Следвай процедурата (meldcode).', // nieuw, nalezen
  'Meer dan 5,5 uur werken? Dan heb je recht op pauze.': 'Работиш повече от 5,5 часа? Тогава имаш право на почивка.',
  'Meld elk ongeluk, ook een klein ongeluk.': 'Съобщавай за всяка злополука, дори за малка.',
  'Meng nooit schoonmaakmiddelen. Lees eerst het etiket.': 'Никога не смесвай почистващи препарати. Първо прочети етикета.',
  'Mest geeft gevaarlijk gas. Ga nooit in een mestkelder of silo.': 'Торът отделя опасен газ. Никога не влизай в торовата яма (mestkelder) или в силоз.', // nieuw, nalezen
  'Minder dan 4 dagen van tevoren opgeroepen? Je mag nee zeggen.': 'Повикаха те за работа по-малко от 4 дни предварително? Можеш да кажеш „не“.',
  'Na Entree: ga door naar niveau 2, of werk en leer tegelijk.': 'След Entree: продължи на ниво 2 или работи и учи едновременно.',
  'Na een nachtdienst heb je recht op lange rust.': 'След нощна смяна имаш право на дълга почивка.',
  'Nieuw werk? Geef het meteen door: aan de gemeente of UWV, en bij toeslagen.': 'Нова работа? Съобщи веднага: на общината или на UWV, и в службата за помощи (toeslagen).',
  'Of je mag stemmen, hangt af van de verkiezing en je nationaliteit. Vraag het de gemeente.': 'Дали можеш да гласуваш, зависи от изборите и от гражданството ти. Попитай общината.',
  'Onbekend afval? Niet openmaken, niet ruiken. Grijp nooit in een pers.': 'Непознат отпадък? Не отваряй, не помирисвай. Никога не бъркай в пресата.', // nieuw, nalezen
  'Onder een auto? Alleen als hij goed vaststaat, op de brug of op bokken.': 'Под кола? Само ако тя стои здраво, на подемника или на стойки.',
  'Online gekocht? Dan heb je meestal 14 dagen bedenktijd. Bewaar je bonnetje.': 'Покупка онлайн? Тогава обикновено имаш 14 дни за размисъл. Пази касовата бележка.',
  'Onveilig? Zeg het meteen. Bij groot gevaar mag je stoppen.': 'Не е безопасно? Кажи веднага. При голяма опасност можеш да спреш.',
  'Ook bij stukloon krijg je minstens het minimumloon per uur.': 'И при заплащане на бройка получаваш поне минималната заплата на час.',
  'Op het werk zeg je meestal "jij", ook tegen de baas.': 'На работа обикновено казваш „jij“ (ти), дори на шефа.',
  'Oud naar voren, nieuw naar achteren. Houd de paden vrij.': 'Старото – отпред, новото – отзад. Пази пътеките свободни.',
  'Overwerk? Schrijf de uren op, met datum en tijd.': 'Извънреден труд? Записвай часовете, с дата и час.',
  'Pijn door je werk? Wacht niet. Zeg het op tijd.': 'Болка заради работата? Не чакай. Кажи навреме.',
  'Scheid je afval. Gevaarlijk afval nooit bij het gewone afval.': 'Разделяй отпадъците си. Никога не слагай опасни отпадъци при обикновените.',
  'Schone handen voor en na elke cliënt. Geen sieraden aan handen en polsen.': 'Чисти ръце преди и след всеки клиент. Без бижута на ръцете и китките.',
  'Schrijf je uren op. Check elke loonstrook.': 'Записвай часовете си. Проверявай всеки фиш за заплата (loonstrook).',
  'Slijpen, boren of zagen? Eerst je bril en gehoorbescherming op.': 'Шлифоване, пробиване или рязане? Първо сложи очилата и защитата за слуха.',
  'Snap je het niet? Vraag het. Zeg terug wat je hebt begrepen.': 'Не разбираш? Питай. Повтори какво разбра.',
  'Te hoog tempo? Vraag hoe de norm werkt. Sla je pauze niet over.': 'Темпото е твърде високо? Попитай как работи нормата. Не пропускай почивката си.',
  'Te laat? Bel of app vóór je dienst begint.': 'Закъсняваш? Обади се или пиши съобщение, преди да започне смяната ти.',
  'Te moe om veilig te werken? Zeg het, vóór je begint.': 'Умората ти пречи да работиш безопасно? Кажи го, преди да започнеш.',
  'Teken nooit iets over ontslag zonder advies.': 'Никога не подписвай нищо за уволнение без съвет.',
  'Tel slim: één laag, keer het aantal lagen. Meet af, en gok niet.': 'Смятай умно: един слой, умножен по броя на слоевете. Мери точно и не гадай.',
  'Tijdelijk contract? Vraag op tijd of je mag blijven.': 'Временен договор? Попитай навреме дали можеш да останеш.',
  'Weet je de leeftijd niet zeker bij alcohol of tabak? Vraag altijd een ID.': 'Не си сигурен за възрастта при алкохол или тютюн? Винаги искай документ за самоличност.',
  'Uit als het mag, dicht als het kan. Meld een lek meteen.': 'Изключвай, когато е разрешено, затваряй, когато е възможно. Съобщи за теч веднага.',
  'Uren keer uurloon is je bruto loon. Reken het na.': 'Часовете по заплатата на час са твоята бруто заплата. Провери сметката.',
  'Vakantiegeld is jouw recht: minstens 8 procent van je loon.': 'Ваканционните пари (vakantiegeld) са твое право: поне 8 процента от заплатата ти.',
  'Voor echt werk hoef jij zelf niet te betalen.': 'За истинска работа ти не трябва да плащаш.',
  'Vraag vrij op tijd, en altijd op papier of in de app.': 'Искай отпуск навреме и винаги писмено или в приложението.',
  'Vraag zelf om feedback. Vraag om een voorbeeld.': 'Ти поискай обратна връзка. Поискай пример.',
  'Vragen over kinderen, geloof of gezondheid hoef je niet te beantwoorden.': 'Не е нужно да отговаряш на въпроси за деца, вяра или здраве.',
  'WW meenemen? Vraag eerst het formulier U2 aan bij UWV.': 'Искаш да вземеш WW със себе си? Първо поискай формуляр U2 от UWV.',
  'Wat je over cliënten weet, blijft op je werk.': 'Това, което знаеш за клиентите, остава на работа.',
  'Wat op papier staat, telt. Bewaar je contract goed.': 'Важи това, което е написано на хартия. Пази добре договора си.',
  'Weet je het niet? Zeg het eerlijk, en haal iemand die het weet.': 'Не знаеш? Кажи го честно и доведи някого, който знае.',
  'Weet wat je kunt en wat je wilt. Ga kijken voor je kiest.': 'Знай какво можеш и какво искаш. Отиди да видиш, преди да избереш.',
  'Werk kwijt? Vraag binnen 1 week WW aan.': 'Загуби работата си? Подай заявление за WW до 1 седмица.',
  'Werk nooit aan iets onder stroom. Eerst moet de stroom eraf, door iemand die dat mag.': 'Никога не работи по нещо под напрежение. Първо токът трябва да се изключи от човек, който има право на това.',
  'Werk schoon, koel goed, en zet de datum erop.': 'Работи чисто, охлаждай добре и напиши датата отгоре.',
  'Wissel nooit een ingrediënt. Schrijf op wat je echt meet.': 'Никога не заменяй съставка. Записвай това, което наистина измерваш.', // nieuw, nalezen
  'Wonen via het bureau? Check het keurmerk en je loonstrook.': 'Живееш в жилище от агенцията? Провери знака за качество (keurmerk) и фиша за заплата (loonstrook).',
  'Zie je diefstal? Bel de politie. Fouilleer niemand, en gebruik geen grof geweld.': 'Виждаш кражба? Обади се на полицията. Не претърсвай никого и не използвай груба сила.', // nieuw, nalezen
  'Zie je inbraak of gevaar op je ronde? Ga niet alleen naar binnen. Meld het.': 'Виждаш взлом или опасност по време на обиколката? Не влизай сам. Съобщи.', // nieuw, nalezen
  'Ziek en naar huis? Vraag het eerst, en blijf bereikbaar.': 'Разболяваш се и искаш да си отидеш вкъщи? Първо попитай и остани на връзка.',
  'Ziek? Bel zelf, vóór je dienst begint.': 'Разболя ли се? Обади се лично, преди да започне смяната ти.',
  'Ziek? Je krijgt meestal minstens 70 procent van je loon.': 'При болест обикновено получаваш поне 70 процента от заплатата си.',
  'Zwanger, een baby of een ziek kind? Vraag op tijd welk verlof je hebt.': 'Бременност, бебе или болно дете? Попитай навреме какъв отпуск имаш.',
  'Zzp betekent: geen loon als je ziek bent, en geen WW.': 'Zzp (самостоятелна заетост) означава: без заплата при болест и без WW.',
};
export default lines;
