/**
 * The work rules' key lines in Polish (docs/sporen.md, fase 2): each rule card's title and each
 * lesson's "Onthoud", keyed by the Dutch as it is written in src/content/regels. A Dutch line that
 * changes loses its translation until it is translated again (tests/regelHulp.test.ts lists them).
 * Written with AI and checked by a back translation; NOT checked by a native speaker or a lawyer
 * yet: shown only with "Eén app" on (src/lib/oneApp.ts). Nieuw, nalezen.
 */
const lines: Record<string, string> = {
  'AI helpt, maar maakt fouten. Check belangrijke dingen bij een mens.': 'AI pomaga, ale popełnia błędy. Ważne rzeczy sprawdź u człowieka.',
  'Afspraak is afspraak. Lukt het niet? Zeg het op tijd.': 'Umowa to umowa. Nie dasz rady? Powiedz o tym na czas.',
  'Allergie? Raad nooit. Vraag het na in de keuken.': 'Alergia? Nigdy nie zgaduj. Zapytaj w kuchni.',
  'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.': 'Obsługuj atrakcję tylko po instruktażu. W razie zagrożenia: zatrzymaj ją i zgłoś to.', // nieuw, nalezen
  'Beschermende spullen krijg je gratis van je werkgever.': 'Sprzęt ochronny dostajesz od pracodawcy za darmo.',
  'Bewaar je diploma\'s en certificaten goed. Maak er ook een foto van.': 'Dobrze przechowuj swoje dyplomy i certyfikaty. Zrób im też zdjęcie.',
  'Bruto is vóór belasting. Netto krijg je op je rekening.': 'Brutto to kwota przed podatkiem. Netto dostajesz na swoje konto.',
  'De bedrijfsarts vertelt je baas niet wat je hebt.': 'Lekarz zakładowy (bedrijfsarts) nie mówi twojemu szefowi, co ci jest.',
  'De wet geldt voor iedereen. Oneens met een besluit? Maak op tijd bezwaar.': 'Prawo obowiązuje wszystkich. Nie zgadzasz się z decyzją? Złóż sprzeciw (bezwaar) na czas.',
  'Direct zeggen is hier normaal. Het gaat over het werk, niet over jou.': 'Mówienie wprost jest tu normalne. Chodzi o pracę, nie o ciebie.',
  'Discriminatie is verboden. Schrijf het op en meld het.': 'Dyskryminacja jest zabroniona. Zapisz to i zgłoś.',
  'Door de sluis, elke keer. Ziek of een wond? Meld het voor je begint.': 'Przez śluzę higieniczną, za każdym razem. Choroba albo rana? Zgłoś to przed rozpoczęciem pracy.', // nieuw, nalezen
  'Drink op tijd. Een bespoten kas ga je pas in als het mag.': 'Pij regularnie. Do opryskanej szklarni wchodzisz dopiero wtedy, gdy wolno.',
  'Een brief van de Belastingdienst, UWV of de gemeente: altijd openmaken.': 'List od Belastingdienst, UWV albo z gminy (gemeente): zawsze go otwórz.',
  'Een cv is kort en eerlijk. Ook zorg en vrijwilligerswerk tellen.': 'CV jest krótkie i uczciwe. Opieka nad kimś i wolontariat też się liczą.',
  'Een lint in de grond, een nest of een naald? Stop, en meld het.': 'Taśma w ziemi, gniazdo albo igła? Przerwij pracę i zgłoś to.', // nieuw, nalezen
  'Een sollicitatiemail: onderwerp, nette groet, waarom jij, en je cv erbij.': 'Mail z podaniem o pracę: temat, grzeczne powitanie, dlaczego ty, i twoje CV w załączniku.',
  'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.': 'Chore albo ranne zwierzę? Zgłoś to od razu. Nigdy nie podawaj leków sam.', // nieuw, nalezen
  'Eerst checken, dan pas doorsturen. Wie zegt het, en waar staat het nog meer?': 'Najpierw sprawdź, dopiero potem przesyłaj dalej. Kto to mówi i gdzie jeszcze o tym piszą?',
  'Eerst de POK tekenen. Dan pas beginnen met je stage.': 'Najpierw podpisz POK. Dopiero potem zaczynasz praktykę.',
  'Eerst een VOG en het register. Er kijkt of luistert altijd iemand mee.': 'Najpierw zaświadczenie o niekaralności (VOG) i wpis do rejestru (personenregister). Zawsze ktoś może cię widzieć lub słyszeć.', // nieuw, nalezen
  'Eerst iets goeds. Dan rustig en concreet wat beter kan.': 'Najpierw coś dobrego. Potem spokojnie i konkretnie: co można zrobić lepiej.',
  'Eerst je vaste lasten. Dan een beetje sparen. Dan pas de rest.': 'Najpierw stałe opłaty. Potem trochę oszczędzaj. Dopiero potem reszta.',
  'Eerst kijken, dan beginnen. Loop nooit onder een hangende last.': 'Najpierw patrz, potem zaczynaj. Nigdy nie chodź pod wiszącym ładunkiem.',
  'Eerst lezen, dan tekenen.': 'Najpierw przeczytaj, potem podpisz.',
  'Eerst lezen, vragen en klaarleggen. Dan pas beginnen.': 'Najpierw przeczytaj, zapytaj i przygotuj wszystko. Dopiero potem zaczynaj.',
  'Elke bezoeker meldt zich. Gegevens van collega\'s geef je niet zomaar.': 'Każdy gość się zgłasza. Danych kolegów nie podajesz tak po prostu.', // nieuw, nalezen
  'Extra werk? Eerst moet de klant ja zeggen.': 'Dodatkowa praca? Najpierw klient musi się zgodzić.',
  'Gaat het niet goed op stage? Praat erover: eerst op je werk, dan met school.': 'Coś nie idzie dobrze na praktyce? Porozmawiaj o tym: najpierw w pracy, potem ze szkołą.',
  'Gedetacheerd? Vraag je werkgever om je A1-verklaring.': 'Pracujesz tu jako pracownik delegowany? Poproś pracodawcę o zaświadczenie A1 (A1-verklaring).',
  'Gedronken of drugs gebruikt? Dan werk je niet.': 'Po alkoholu albo narkotykach? Wtedy nie pracujesz.',
  'Geen opleiding? Dan rijd je niet op de heftruck.': 'Nie masz szkolenia? Wtedy nie jeździsz wózkiem widłowym.',
  'Geldzorgen? Vraag op tijd hulp. Hulp van de gemeente is gratis.': 'Kłopoty z pieniędzmi? Poproś o pomoc na czas. Pomoc od gminy (gemeente) jest darmowa.',
  'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.': 'Znalezione rzeczy zawsze oddajesz. Gość cię nęka? Powiedz o tym.', // nieuw, nalezen
  'Grijp nooit in een draaiende machine. Eerst moet hij stil.': 'Nigdy nie wkładaj rąk do pracującej maszyny. Najpierw musi się zatrzymać.',
  'Groet, wat je wilt, wanneer, en je naam. Lees het na voor je verstuurt.': 'Powitanie, czego chcesz, kiedy, i twoje imię. Przeczytaj jeszcze raz, zanim wyślesz.',
  'Haast en een knop? Niet klikken. Ga zelf naar de echte app.': 'Pośpiech i przycisk? Nie klikaj. Samodzielnie otwórz prawdziwą aplikację.',
  'Helm en schoenen verplicht? Draag ze altijd, ook als niemand kijkt.': 'Kask i buty są obowiązkowe? Noś je zawsze, także gdy nikt nie patrzy.',
  'Het gaat om hoe het voor jou voelt, niet om de grap.': 'Liczy się to, jak ty to odczuwasz, a nie żart.',
  'Het oneens zijn mag. Zeg het rustig, met een reden.': 'Możesz się nie zgadzać. Powiedz to spokojnie i podaj powód.',
  'Hooguit 12 uur per dienst. Ben je jonger dan 18? Dan minder.': 'Najwyżej 12 godzin na jedną zmianę. Masz mniej niż 18 lat? Wtedy mniej.',
  'Iedereen heeft dezelfde rechten. Discriminatie mag niet, ook niet buiten je werk.': 'Wszyscy mają takie same prawa. Dyskryminacja jest zakazana, także poza pracą.',
  'Iets kapot? Meld het. Repareer alleen wat je geleerd hebt.': 'Coś jest zepsute? Zgłoś to. Naprawiaj tylko to, czego się nauczyłeś.', // nieuw, nalezen
  'Jarig? Dan trakteer je zelf.': 'Masz urodziny? Wtedy to ty częstujesz innych.',
  'Je DigiD is alleen van jou. Geef hem aan niemand.': 'Twój DigiD należy tylko do ciebie. Nikomu go nie dawaj.',
  'Je paspoort en je bankpas geef je nooit af.': 'Paszportu i karty bankowej nigdy nikomu nie oddajesz.',
  'Je werk stopt? Check je laatste loon. Regel je huis en je zorgverzekering.': 'Twoja praca się kończy? Sprawdź ostatnią wypłatę. Załatw sprawy mieszkania i ubezpieczenia zdrowotnego (zorgverzekering).',
  'Je werktijd is: eindtijd min begintijd, min je pauze.': 'Twój czas pracy to: godzina końca minus godzina początku, minus przerwa.',
  'Klaar? Ruim op en laat het nakijken. Zeg wat klaar is en wat niet.': 'Gotowe? Posprzątaj i daj to do sprawdzenia. Powiedz, co jest gotowe, a co nie.',
  'Loop nooit achter een wagen die achteruitrijdt. Zorg dat de chauffeur je ziet.': 'Nigdy nie chodź za pojazdem, który cofa. Upewnij się, że kierowca cię widzi.', // nieuw, nalezen
  'Maaien of zagen? Draag je beschermende spullen, en houd mensen op afstand.': 'Koszenie albo piłowanie? Załóż sprzęt ochronny i trzymaj ludzi z daleka.', // nieuw, nalezen
  'Medicijnen alleen met toestemming op papier. Zorgen over een kind? Volg de meldcode.': 'Leki tylko za pisemną zgodą. Martwisz się o dziecko? Postępuj według procedury (meldcode).', // nieuw, nalezen
  'Meer dan 5,5 uur werken? Dan heb je recht op pauze.': 'Pracujesz dłużej niż 5,5 godziny? Wtedy masz prawo do przerwy.',
  'Meld elk ongeluk, ook een klein ongeluk.': 'Zgłaszaj każdy wypadek, także mały wypadek.',
  'Meng nooit schoonmaakmiddelen. Lees eerst het etiket.': 'Nigdy nie mieszaj środków czystości. Najpierw przeczytaj etykietę.',
  'Mest geeft gevaarlijk gas. Ga nooit in een mestkelder of silo.': 'Obornik wydziela niebezpieczny gaz. Nigdy nie wchodź do zbiornika na gnojowicę (mestkelder) ani do silosu.', // nieuw, nalezen
  'Minder dan 4 dagen van tevoren opgeroepen? Je mag nee zeggen.': 'Wezwanie do pracy mniej niż 4 dni wcześniej? Możesz powiedzieć „nie”.',
  'Na Entree: ga door naar niveau 2, of werk en leer tegelijk.': 'Po Entree: idź dalej na poziom 2 albo pracuj i ucz się jednocześnie.',
  'Na een nachtdienst heb je recht op lange rust.': 'Po nocnej zmianie masz prawo do długiego odpoczynku.',
  'Nieuw werk? Geef het meteen door: aan de gemeente of UWV, en bij toeslagen.': 'Nowa praca? Zgłoś to od razu: w gminie (gemeente) lub w UWV, i w urzędzie od dodatków (toeslagen).',
  'Of je mag stemmen, hangt af van de verkiezing en je nationaliteit. Vraag het de gemeente.': 'To, czy możesz głosować, zależy od rodzaju wyborów i twojego obywatelstwa. Zapytaj w gminie (gemeente).',
  'Onbekend afval? Niet openmaken, niet ruiken. Grijp nooit in een pers.': 'Nieznany odpad? Nie otwieraj, nie wąchaj. Nigdy nie wkładaj ręki do prasy.', // nieuw, nalezen
  'Onder een auto? Alleen als hij goed vaststaat, op de brug of op bokken.': 'Pod samochód? Tylko gdy stoi stabilnie: na podnośniku albo na kobyłkach.',
  'Online gekocht? Dan heb je meestal 14 dagen bedenktijd. Bewaar je bonnetje.': 'Zakupy przez internet? Wtedy masz zwykle 14 dni na namysł. Zachowaj paragon.',
  'Onveilig? Zeg het meteen. Bij groot gevaar mag je stoppen.': 'Niebezpiecznie? Powiedz to od razu. Przy dużym zagrożeniu możesz przerwać pracę.',
  'Ook bij stukloon krijg je minstens het minimumloon per uur.': 'Także przy pracy na akord (stukloon) dostajesz co najmniej płacę minimalną za godzinę.',
  'Op het werk zeg je meestal "jij", ook tegen de baas.': 'W pracy zwykle mówisz „jij” (na ty), także do szefa.',
  'Oud naar voren, nieuw naar achteren. Houd de paden vrij.': 'Stare do przodu, nowe do tyłu. Nie zastawiaj przejść.',
  'Overwerk? Schrijf de uren op, met datum en tijd.': 'Nadgodziny? Zapisz je, z datą i godziną.',
  'Pijn door je werk? Wacht niet. Zeg het op tijd.': 'Ból przez pracę? Nie czekaj. Powiedz o tym na czas.',
  'Scheid je afval. Gevaarlijk afval nooit bij het gewone afval.': 'Segreguj odpady. Niebezpieczne odpady nigdy do zwykłych odpadów.',
  'Schone handen voor en na elke cliënt. Geen sieraden aan handen en polsen.': 'Czyste ręce przed i po każdym podopiecznym. Żadnej biżuterii na dłoniach i nadgarstkach.',
  'Schrijf je uren op. Check elke loonstrook.': 'Zapisuj swoje godziny pracy. Sprawdzaj każdy pasek wypłaty (loonstrook).',
  'Slijpen, boren of zagen? Eerst je bril en gehoorbescherming op.': 'Szlifowanie, wiercenie albo cięcie piłą? Najpierw załóż okulary i ochronniki słuchu.',
  'Snap je het niet? Vraag het. Zeg terug wat je hebt begrepen.': 'Nie rozumiesz? Zapytaj. Powtórz, co rozumiesz.',
  'Te hoog tempo? Vraag hoe de norm werkt. Sla je pauze niet over.': 'Za szybkie tempo? Zapytaj, jak działa norma. Nie pomijaj przerwy.',
  'Te laat? Bel of app vóór je dienst begint.': 'Spóźnisz się? Zadzwoń albo napisz, zanim zacznie się twoja zmiana.',
  'Te moe om veilig te werken? Zeg het, vóór je begint.': 'Zmęczenie nie pozwala ci bezpiecznie pracować? Powiedz to, zanim zaczniesz.',
  'Teken nooit iets over ontslag zonder advies.': 'Nigdy nie podpisuj niczego o zwolnieniu bez porady.',
  'Tel slim: één laag, keer het aantal lagen. Meet af, en gok niet.': 'Licz sprytnie: jedna warstwa razy liczba warstw. Odmierzaj, nie zgaduj.',
  'Tijdelijk contract? Vraag op tijd of je mag blijven.': 'Umowa na czas określony? Zapytaj odpowiednio wcześnie, czy możesz zostać.',
  'Weet je de leeftijd niet zeker bij alcohol of tabak? Vraag altijd een ID.': 'Nie wiesz na pewno, ile ktoś ma lat, przy alkoholu lub tytoniu? Zawsze poproś o dowód tożsamości.',
  'Uit als het mag, dicht als het kan. Meld een lek meteen.': 'Wyłącz, gdy wolno, zamknij, gdy się da. Od razu zgłoś wyciek.',
  'Uren keer uurloon is je bruto loon. Reken het na.': 'Godziny razy stawka godzinowa to twoja płaca brutto. Przelicz to.',
  'Vakantiegeld is jouw recht: minstens 8 procent van je loon.': 'Dodatek urlopowy (vakantiegeld) to twoje prawo: co najmniej 8 procent twojej płacy.',
  'Voor echt werk hoef jij zelf niet te betalen.': 'Za prawdziwą pracę nie musisz nic płacić.',
  'Vraag vrij op tijd, en altijd op papier of in de app.': 'O wolne proś odpowiednio wcześnie, i zawsze na papierze albo w aplikacji.',
  'Vraag zelf om feedback. Vraag om een voorbeeld.': 'Z własnej inicjatywy proś o informację zwrotną. Poproś o przykład.',
  'Vragen over kinderen, geloof of gezondheid hoef je niet te beantwoorden.': 'Na pytania o dzieci, wiarę albo zdrowie nie musisz odpowiadać.',
  'WW meenemen? Vraag eerst het formulier U2 aan bij UWV.': 'Chcesz zabrać WW ze sobą? Najpierw złóż w UWV wniosek o formularz U2.',
  'Wat je over cliënten weet, blijft op je werk.': 'To, co wiesz o podopiecznych, zostaje w pracy.',
  'Wat op papier staat, telt. Bewaar je contract goed.': 'Liczy się to, co jest na papierze. Dobrze przechowuj swoją umowę.',
  'Weet je het niet? Zeg het eerlijk, en haal iemand die het weet.': 'Nie wiesz? Powiedz to szczerze i zawołaj kogoś, kto wie.',
  'Weet wat je kunt en wat je wilt. Ga kijken voor je kiest.': 'Wiedz, co umiesz i czego chcesz. Idź i zobacz, zanim wybierzesz.',
  'Werk kwijt? Vraag binnen 1 week WW aan.': 'Utrata pracy? Złóż wniosek o WW w ciągu 1 tygodnia.',
  'Werk nooit aan iets onder stroom. Eerst moet de stroom eraf, door iemand die dat mag.': 'Nigdy nie pracuj przy czymś pod napięciem. Najpierw ktoś z uprawnieniami musi wyłączyć prąd.',
  'Werk schoon, koel goed, en zet de datum erop.': 'Pracuj czysto, dobrze schładzaj i oznacz to datą.',
  'Wissel nooit een ingrediënt. Schrijf op wat je echt meet.': 'Nigdy nie zamieniaj składnika. Zapisuj to, co naprawdę zmierzysz.', // nieuw, nalezen
  'Wonen via het bureau? Check het keurmerk en je loonstrook.': 'Mieszkanie przez agencję pracy (bureau)? Sprawdź znak jakości (keurmerk) i pasek wypłaty (loonstrook).',
  'Zie je diefstal? Bel de politie. Fouilleer niemand, en gebruik geen grof geweld.': 'Widzisz kradzież? Zadzwoń na policję. Nikogo nie przeszukuj i nie używaj brutalnej siły.', // nieuw, nalezen
  'Zie je inbraak of gevaar op je ronde? Ga niet alleen naar binnen. Meld het.': 'Widzisz włamanie albo zagrożenie podczas obchodu? Nie wchodź sam do środka. Zgłoś to.', // nieuw, nalezen
  'Ziek en naar huis? Vraag het eerst, en blijf bereikbaar.': 'Choroba i chcesz iść do domu? Najpierw o to zapytaj i bądź pod telefonem.',
  'Ziek? Bel zelf, vóór je dienst begint.': 'Choroba? Zadzwoń osobiście, zanim zacznie się twoja zmiana.',
  'Ziek? Je krijgt meestal minstens 70 procent van je loon.': 'Choroba? Zwykle dostajesz co najmniej 70 procent swojej płacy.',
  'Zwanger, een baby of een ziek kind? Vraag op tijd welk verlof je hebt.': 'Ciąża, niemowlę albo chore dziecko? Zapytaj na czas, jaki urlop ci przysługuje.',
  'Zzp betekent: geen loon als je ziek bent, en geen WW.': 'Zzp oznacza: brak wypłaty, gdy chorujesz, i brak WW.',
};
export default lines;
