import type { CultureTranslation } from '../culture/types';

/** Sayings and expressions (src/content/sayings.ts): the unit, its tips, and the sayings in later lessons. */
const t: CultureTranslation = {
  ui: {
    sayingBadge: 'Tak się mówi',
    tagSaying: 'Powiedzenie',
    literally: 'Dosłownie:',
    itMeans: 'To znaczy:',
  },
  gloss: {
    'u.sayings': 'Powiedzenia i wyrażenia',
    'l.easy': 'Gdy praca idzie dobrze',
    'w.eitje': 'bardzo łatwe',
    'w.eitje.lit': 'małe jajko',
    'w.alseentrein': 'bardzo dobrze, bez problemów',
    'w.alseentrein.lit': 'jak pociąg',
    'w.mouwen': 'zabrać się do ciężkiej pracy',
    'w.mouwen.lit': 'ręce z rękawów',
    'w.handje': 'trochę pomóc',
    'w.handje.lit': 'pomóc małą rączką',
    'w.knie': 'umieć coś dobrze robić',
    'w.knie.lit': 'mieć to pod kolanem',
    'w.bakker': 'gotowe, załatwione',
    'w.bakker.lit': 'dla piekarza',
    's.easy.1': 'Ta drobna robota jest bardzo łatwa.',
    's.easy.2': 'Praca idzie bardzo dobrze.',
    's.easy.3': 'Chodź, bierzmy się do pracy.',
    'c.easy.q': 'Pomożesz na chwilę?',
    'c.easy.a': 'Tak, jasne, już idę.',
    'c.easy.a.why': '„Een handje helpen” to prośba o pomoc: mówisz „tak” i podchodzisz.',
    'l.plain': 'Mówić, jak jest',
    'w.aandebel': 'ostrzec innych, że coś jest nie tak',
    'w.aandebel.lit': 'pociągnąć za dzwonek',
    'w.tandvlees': 'być bardzo zmęczonym',
    'w.tandvlees.lit': 'chodzić na dziąsłach',
    'w.deur': 'powiedzieć coś od razu, bez długiego wstępu',
    'w.deur.lit': 'wpaść do domu razem z drzwiami',
    'w.blad': 'szczerze mówić, co się myśli',
    'w.blad.lit': 'nie kłaść liścia przed ustami',
    'w.pijpenstelen': 'bardzo mocno pada deszcz',
    'w.pijpenstelen.lit': 'pada rurkami od fajek',
    'w.hart': 'miłe słowa, które dodają odwagi',
    'w.hart.lit': 'serce pod paskiem',
    's.plain.1': 'Powiedz, gdy nie jest bezpiecznie.',
    's.plain.2': { m: 'Jestem naprawdę bardzo zmęczony.', f: 'Jestem naprawdę bardzo zmęczona.', x: 'Naprawdę nie mam już sił.' }, // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 28 nov
    's.plain.3': 'Powiem od razu, o co chodzi.',
    'c.plain.q': 'Bardzo mocno pada!',
    'c.plain.a': 'To dziś pojadę autobusem.',
    'c.plain.a.why': 'Bardzo mocny deszcz: w autobusie nie zmokniesz.',
    'c.easy': 'Powiedzenia: słowa znaczą coś innego',
    'c.easy.b': 'Tutaj ludzie często używają powiedzeń, także w pracy. Słowa mówią jedno, ale znaczą coś innego. „Een eitje” to małe jajko, ale znaczy: bardzo łatwe. Ty nie musisz używać powiedzeń. Nie rozumiesz jakiegoś powiedzenia? To po prostu zapytaj, co ono znaczy.', // nieuw, nalezen // nagelezen AI 22 nov
    'c.easy.p': 'Co masz na myśli?',
    'c.easy.s': 'Kolega patrzy na nowe zadanie i mówi: „Dat is een eitje!” Co ma na myśli?',
    'c.easy.o1': 'Zadanie jest bardzo łatwe.',
    'c.easy.o2': 'Chce zjeść jajko.',
    'c.easy.o3': 'Zadanie jest bardzo trudne.',
    'c.easy.w': '„Een eitje” znaczy: bardzo łatwe. Kolega myśli, że zadanie pójdzie szybko.',
    'c.plain': 'Mówić prosto z mostu',
    'c.plain.b': 'Holenderscy koledzy często mówią wprost, co myślą. Czasem zaczynają od powiedzenia: „Ik neem geen blad voor de mond.” To znaczy: powiem szczerze, co myślę. Nie chcą przez to być niegrzeczni. Ty też możesz szczerze powiedzieć, co myślisz, spokojnie.',
    'c.plain.p': 'Czy mogę szczerze powiedzieć, co myślę?',
    'c.plain.s': 'Twoja przełożona mówi: „Ik neem geen blad voor de mond.” Co ma na myśli?',
    'c.plain.o1': 'Powie szczerze, co myśli.',
    'c.plain.o2': 'Nie chce rozmawiać.',
    'c.plain.o3': 'Je liść.',
    'c.plain.w': '„Geen blad voor de mond nemen” znaczy: mówić szczerze i wprost, co się myśli. Wielu Holendrów uważa to w pracy za normalne.',
    'zg.zeil.lit': 'Będziesz trzymać oczko na żaglu?',
    'zg.zeil.m': 'Popilnujesz, żeby wszystko szło dobrze i bezpiecznie?',
    'zg.zeil.s': 'Twoja przełożona musi na chwilę wyjść. Mówi: „Hou je een oogje in het zeil?” Co ma na myśli?',
    'zg.zeil.o1': "Pilnuj, kiedy jej nie ma.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.zeil.o2': 'Idź popatrzeć na łódź.',
    'zg.zeil.o3': 'Zamknij na chwilę oczy.',
    'zg.zeil.w': '„Een oogje in het zeil houden” znaczy: uważać, żeby wszystko szło dobrze. Nie wiesz, czego pilnować? Zapytaj ją, zanim wyjdzie.',
    'zg.lekker.lit': 'Nie czuję się smacznie.',
    'zg.lekker.m': 'Trochę źle się czuję.',
    'zg.lekker.s': 'Rano dzwoni do ciebie kolega: „Ik voel me niet lekker.” Co ma na myśli?',
    'zg.lekker.o1': 'Czuje się chory.',
    'zg.lekker.o2': 'Nie smakowało mu śniadanie.',
    'zg.lekker.o3': 'Jest bardzo szczęśliwy.',
    'zg.lekker.w': '„Lekker” mówi się też o jedzeniu, ale tutaj „niet lekker” znaczy: trochę chory. Ty też możesz tak powiedzieć, gdy zgłaszasz chorobę.',
    'zg.batterij.lit': 'Idę naładować baterię.',
    'zg.batterij.m': 'Idę odpocząć, żeby znowu mieć energię.',
    'zg.batterij.s': 'Przed dniami wolnymi koleżanka mówi: „Ik ga even mijn batterij opladen.” Co ma na myśli?',
    'zg.batterij.o1': 'Idzie odpocząć.',
    'zg.batterij.o2': 'Jej telefon jest rozładowany.',
    'zg.batterij.o3': 'Będzie pracować w nadgodzinach.',
    'zg.batterij.w': 'W tym powiedzeniu ludzie są jak telefony: po odpoczynku znowu masz energię. Do tego są dni wolne.',
    'zg.pluis.lit': 'Coś nie jest puszyste.',
    'zg.pluis.m': 'Coś jest nie tak albo nie można temu ufać.',
    'zg.pluis.s': 'Opowiadasz koledze o pracy: bez umowy, płacą gotówką i musisz oddać paszport. Kolega mówi: „Er is iets niet pluis.” Co ma na myśli?',
    'zg.pluis.o1': 'Coś w tej pracy jest nie tak.',
    'zg.pluis.o2': 'Ta praca jest miękka i miła.',
    'zg.pluis.o3': 'Musisz kupić nowe ubrania.',
    'zg.pluis.w': '„Niet pluis” znaczy: nie w porządku, nie można temu ufać. Brak umowy i oddanie paszportu to sygnały ostrzegawcze.',
    'zg.oefening.lit': 'Ćwiczenie rodzi sztukę.',
    'zg.oefening.m': 'Kto dużo ćwiczy, ten robi to coraz lepiej.',
    'zg.oefening.s': 'Kurs jest dla ciebie trudny. Nauczycielka mówi: „Oefening baart kunst.” Co ma na myśli?',
    'zg.oefening.o1': { m: 'Ćwicz dalej, a będziesz w tym dobry.', f: 'Ćwicz dalej, a będziesz w tym dobra.', x: 'Ćwicz dalej, a będzie ci szło coraz lepiej.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.oefening.o2': 'Musisz iść na lekcję sztuki.',
    'zg.oefening.o3': 'Przestań, to dla ciebie za trudne.',
    'zg.oefening.w': 'To przysłowie: dzięki ćwiczeniu robisz coś coraz lepiej. To dotyczy też nauki niderlandzkiego.',
    'zg.zwartwit.lit': "Postaraj się mieć to czarno na białym.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.m': "Postaraj się mieć to na papierze, na piśmie.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken)
    'zg.zwartwit.s': 'Szef obiecuje ci wyższą pensję. Koleżanka mówi: „Zorg dat je het zwart op wit hebt.” Co ma na myśli?',
    'zg.zwartwit.o1': 'Poproś o tę obietnicę na piśmie.',
    'zg.zwartwit.o2': 'Poproś o czarny i biały papier.',
    'zg.zwartwit.o3': 'O nic nie proś.',
    'zg.zwartwit.w': 'Coś na piśmie to dowód. Przy pensji, godzinach i umowie proś o to „zwart op wit”.',
    'zg.temooi.lit': 'To zbyt piękne, żeby było prawdziwe.',
    'zg.temooi.m': 'Brzmi tak dobrze, że to pewnie nieprawda.',
    'zg.temooi.s': { m: 'Dostajesz wiadomość: „Wygrałeś 1000 euro! Wyślij dane swojego konta.” Sąsiadka mówi: „Dat is te mooi om waar te zijn.” Co ma na myśli?', f: 'Dostajesz wiadomość: „Wygrałaś 1000 euro! Wyślij dane swojego konta.” Sąsiadka mówi: „Dat is te mooi om waar te zijn.” Co ma na myśli?', x: 'Dostajesz wiadomość: „Wygrywasz 1000 euro! Wyślij dane swojego konta.” Sąsiadka mówi: „Dat is te mooi om waar te zijn.” Co ma na myśli?' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.temooi.o1': 'To pewnie oszustwo.',
    'zg.temooi.o2': 'Masz szczęście: szybko wyślij dane.',
    'zg.temooi.o3': 'Wiadomość jest bardzo ładna.',
    'zg.temooi.w': 'Oferty, które brzmią za dobrze, to często oszustwa. Nigdy nie wysyłaj danych swojego konta.',
    'zg.haast.lit': 'Pospieszny pośpiech rzadko jest dobry.',
    'zg.haast.m': 'Gdy się spieszysz, często coś idzie źle.',
    'zg.haast.s': 'Spóźniasz się i chcesz przejechać rowerem na czerwonym świetle. Kolega mówi: „Haastige spoed is zelden goed.” Co ma na myśli?',
    'zg.haast.o1': 'Nie spiesz się: to nie jest bezpieczne.',
    'zg.haast.o2': 'Jedź szybciej rowerem.',
    'zg.haast.o3': 'Następnym razem jedź pociągiem.',
    'zg.haast.w': 'To przysłowie znaczy: pośpiech często kończy się źle. Lepiej spóźnić się kilka minut niż mieć wypadek.',
    'zg.waagt.lit': 'Kto się nie odważy, ten nie wygrywa.',
    'zg.waagt.m': 'Musisz spróbować, bo inaczej nigdy ci się nie uda.',
    'zg.waagt.s': 'Widzisz ofertę pracy, ale myślisz, że twój niderlandzki nie jest dość dobry. Twoja doradczyni mówi: „Wie niet waagt, die niet wint.” Co ma na myśli?',
    'zg.waagt.o1': 'Po prostu złóż podanie: dostaniesz tę pracę tylko, jeśli spróbujesz.',
    'zg.waagt.o2': 'Nie składaj podania o tę pracę.',
    'zg.waagt.o3': 'Musisz zagrać w grę, żeby wygrać.',
    'zg.waagt.w': 'To przysłowie mówi ci: spróbuj. Podanie kosztuje niewiele, a z każdej próby czegoś się uczysz.',
    'zg.koning.lit': 'Klient jest królem.',
    'zg.koning.m': 'Klient jest bardzo ważny: pomagaj mu dobrze i uprzejmie.',
    'zg.koning.s': 'Klient jest trochę nieuprzejmy. Twój przełożony mówi: „De klant is koning.” Co ma na myśli?',
    'zg.koning.o1': { m: 'Bądź uprzejmy i dobrze pomóż klientowi.', f: 'Bądź uprzejma i dobrze pomóż klientowi.', x: 'Mów uprzejmie i dobrze pomóż klientowi.' }, // x: nieuw, nalezen // nagelezen AI 22 nov
    'zg.koning.o2': 'Klient jest prawdziwym królem.',
    'zg.koning.o3': 'Poproś klienta, żeby wyszedł.',
    'zg.koning.w': 'W sklepie klient jest najważniejszy, więc zachowujesz się uprzejmie. Klient jest niegrzeczny albo grozi? Wtedy zawołaj przełożonego.',
    'zg.tijdgeld.lit': 'Czas to pieniądz.',
    'zg.tijdgeld.m': 'Czas jest cenny: nie marnuj go.',
    'zg.tijdgeld.s': 'Szef chce, żeby ciężarówkę szybko załadować. Mówi: „Tijd is geld.” Co ma na myśli?',
    'zg.tijdgeld.o1': "Pracuj szybko, nie trać czasu.", // nagelezen (2e lezing) (controle/uitdrukkingen-klanken) // nagelezen AI 22 nov
    'zg.tijdgeld.o2': 'Dostajesz pieniądze za spóźnienie.',
    'zg.tijdgeld.o3': 'Zegar jest bardzo drogi.',
    'zg.tijdgeld.w': 'To powiedzenie znaczy, że czas jest cenny. To nigdy nie jest powód do niebezpiecznej pracy ani do godzin bez zapłaty.',
    'zg.eindjes.lit': 'Trudno związać ze sobą małe końce.',
    'zg.eindjes.m': 'Trudno za wszystko zapłacić pieniędzmi, które masz.',
    'zg.eindjes.s': 'Koleżanka mówi: „Het is moeilijk om de eindjes aan elkaar te knopen.” Co ma na myśli?',
    'zg.eindjes.o1': 'Ma za mało pieniędzy na wszystko.',
    'zg.eindjes.o2': 'Nie umie zawiązać butów.',
    'zg.eindjes.o3': 'Uczy się szyć.',
    'zg.eindjes.w': 'Wiele osób to zna. Masz problemy z pieniędzmi? Poproś wcześnie o pomoc, na przykład w swojej gminie (gemeente).',
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'l.busyday': "Kiedy jest dużo pracy", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje': "pracować trochę szybciej", // nieuw, nalezen // nagelezen AI 15 dec
    'w.tandje.lit': "dodać ząbek (koła zębatego)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand': "wymknąć się spod kontroli", // nieuw, nalezen // nagelezen AI 15 dec
    'w.uitdehand.lit': "wyjść z ręki", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen': "szybko dostosować się do czegoś nowego", // nieuw, nalezen // nagelezen AI 15 dec
    'w.schakelen.lit': "szybko zmienić bieg", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes': "iść gładko", // nieuw, nalezen // nagelezen AI 15 dec
    'w.rolletjes.lit': "jechać na małych kółkach", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes': "pracować jak najmniej", // nieuw, nalezen // nagelezen AI 15 dec
    'w.kantjes.lit': "zbiegać z tego małe brzegi", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond': "pracować dzień i noc, bez przerwy", // nieuw, nalezen // nagelezen AI 15 dec
    'w.klokrond.lit': "pracować zegar dookoła", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.1': "Musimy pracować trochę szybciej.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.2': "To wymyka się spod kontroli. Potrzebuję pomocy.", // nieuw, nalezen // nagelezen AI 15 dec
    's.busyday.3': "Na szczęście wszystko znowu idzie gładko.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.q': "Plan się zmienił. Możesz szybko się przestawić?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a': "Tak, jasne. Co mam teraz zrobić najpierw?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday': "Powiedzenia, gdy jest dużo pracy", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.b': "Kiedy jest dużo pracy, często słychać powiedzenia o tempie. „Een tandje bijzetten” znaczy: pracować trochę szybciej. „Het loopt uit de hand” znaczy: to wymyka się spod kontroli. To dla ciebie za dużo? Powiedz o tym w porę. Szybsza praca nigdy nie może być mniej bezpieczna.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.p': "Robi się tego za dużo. Pomożesz mi?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.s': "Twoja przełożona mówi: „We moeten een tandje bijzetten.” Co ma na myśli?", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o1': "Musimy pracować trochę szybciej.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o2': "Musimy naprawić maszynę.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.o3': "Możemy wcześniej iść do domu.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.w': "„Een tandje bijzetten” pochodzi prawdopodobnie od kół zębatych maszyny albo roweru. Znaczy: trochę przyspieszyć.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.busyday.a.why': "Zgadzasz się na zmianę i pytasz, co zrobić najpierw.", // nieuw, nalezen // nagelezen AI 15 dec
    'l.oops': "Kiedy coś pójdzie nie tak", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje': "zrobić mały błąd", // nieuw, nalezen // nagelezen AI 15 dec
    'w.steekje.lit': "upuścić oczko", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand': "zapomnijmy o tym, to wybaczone", // nieuw, nalezen // nagelezen AI 15 dec
    'w.zand.lit': "piasek na to", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand': "zostać przyłapanym (na kłamstwie albo sztuczce)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.mand.lit': "wpaść przez kosz", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen': "razem rozmawiać, żeby znaleźć rozwiązanie", // nieuw, nalezen // nagelezen AI 15 dec
    'w.koppen.lit': "złożyć głowy razem", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje': "robić więcej, niż ci wolno", // nieuw, nalezen // nagelezen AI 15 dec
    'w.boekje.lit': "wyjść poza swoją książeczkę", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen': "naprawiać bałagan (często cudzy)", // nieuw, nalezen // nagelezen AI 15 dec
    'w.puinruimen.lit': "sprzątać gruz", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.1': { m: "Przepraszam, zrobiłem mały błąd.", f: "Przepraszam, zrobiłam mały błąd.", x: "Przepraszam, wyszedł mi mały błąd." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.2': "Porozmawiajmy razem i znajdźmy rozwiązanie.", // nieuw, nalezen // nagelezen AI 15 dec
    's.oops.3': "To nie ja o tym decyduję. To byłoby więcej, niż mi wolno.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.q': "Wszystko dobrze się skończyło. Zapomnijmy o tym!", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a': "Dziękuję. Następnym razem będę bardziej uważać.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops': "Po błędzie: „zand erover”", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.b': "Każdy robi błędy w pracy. Powiedz o tym od razu i przeproś. Często odpowiedzią jest powiedzenie: „Zand erover.” To znaczy: to wybaczone, zapomnijmy o tym. „Een steekje laten vallen” znaczy: zrobić mały błąd. Tutaj nie musisz się wstydzić błędu. Ukrywanie go jest gorsze.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.p': "Przepraszam, to był mój błąd.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.s': { m: "Popełniłeś błąd i przeprosiłeś. Twoja przełożona mówi: „Zand erover.” Co ma na myśli?", f: "Popełniłaś błąd i przeprosiłaś. Twoja przełożona mówi: „Zand erover.” Co ma na myśli?", x: "Robisz błąd i przepraszasz. Twoja przełożona mówi: „Zand erover.” Co ma na myśli?" }, // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o1': "To wybaczone, zapomnijmy o tym.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o2': "Musisz zamieść podłogę.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.o3': "Nadal jest na ciebie zła.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.w': "„Zand erover” znaczy: już o tym nie rozmawiamy. Twój błąd jest wybaczony.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.oops.a.why': "Dziękujesz i obiecujesz bardziej uważać.", // nieuw, nalezen // nagelezen AI 15 dec
  },
};
export default t;
