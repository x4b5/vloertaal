import type { CultureTranslation } from '../culture/types';

/** Learning mechanics (G4 r1): speaking without a microphone, picture choice, build feedback, and why a chat reply fits (src/content/chatWhy.ts). */
const t: CultureTranslation = {
  ui: {
    sayAloud: "Mikrofon nie jest potrzebny. Powiedz to na głos, potem idź dalej.",
    micRetry: "Spróbuj jeszcze raz z mikrofonem",
    micFailed: "Mikrofon nie zadziałał. Powiedz to na głos, potem idź dalej.",
    micRefused: "Aplikacja nie może używać mikrofonu. Możesz go włączyć.", // nieuw, nalezen // nagelezen AI 28 nov
    micTurnOn: "Włącz mikrofon", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIos: "Stuknij „•••” lub „aA” na pasku adresu › Ustawienia witryny › Mikrofon › Zezwalaj. Albo: Ustawienia › Aplikacje › Safari › Mikrofon. Potem stuknij przycisk poniżej.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsIosOther: "Stuknij ikonę po lewej stronie adresu › Uprawnienia › Mikrofon › Zezwalaj. Albo: Ustawienia › Aplikacje › {app} › Mikrofon. Potem stuknij przycisk poniżej.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroid: "Stuknij ikonę po lewej stronie adresu › Uprawnienia › Mikrofon › Zezwalaj. Potem stuknij przycisk poniżej.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsAndroidApp: "Przytrzymaj ikonę Vloertaal na ekranie głównym › Informacje o aplikacji › Uprawnienia › Mikrofon › Zezwalaj. Potem stuknij przycisk poniżej.", // nieuw, nalezen // nagelezen AI 28 nov
    micStepsDesktop: "Kliknij ikonę po lewej stronie adresu › Mikrofon › Zezwalaj. Potem kliknij przycisk poniżej.", // nieuw, nalezen // nagelezen AI 28 nov
    whichPicture: "Który to obrazek?",
    sayAloudInstead: "Zamiast tego powiedz to na głos",
    wordsPractised: "Powtórzone słowa",
    reviewComplete: "Powtórka skończona!",
    // "Meer Nederlands, buiten de app" (src/content/moreDutch.ts), 14 December 2026.
    moreDutch: "Więcej niderlandzkiego, poza aplikacją", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchHint: "Ćwicz codziennie trochę, także poza aplikacją.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLibrary: "Biblioteka: zapytaj o kawiarnię językową. Tam rozmawiasz po niderlandzku z innymi ludźmi. Albo zapytaj o partnera językowego: kogoś, kto ćwiczy z tobą.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchIkdoemee: "Na tej stronie znajdziesz zajęcia we Flandrii. Razem spacerujecie, gotujecie albo rozmawiacie. Tak ćwiczysz niderlandzki.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchMusic: "Muzyka: słuchaj piosenek po niderlandzku. Śpiewaj z nimi, nawet jeśli nie wszystko rozumiesz.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchFilms: "Filmy i seriale: włącz niderlandzkie napisy. Wtedy słyszysz i czytasz słowa jednocześnie.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchBooks: "Książki dla dzieci: przeczytaj książkę dla dzieci. Zdania są krótkie, a słowa łatwe.", // nieuw, nalezen // nagelezen AI 15 dec
    moreDutchLetters: "Darmowa aplikacja do trudnych listów. Robisz zdjęcie listu. Aplikacja mówi prostymi słowami, co w nim jest. Najpierw zakryj swoje imię, nazwisko i adres.", // nieuw, nalezen // nagelezen AI 15 dec
  },
  gloss: {
    'c.hello.a.why': "Na pożegnanie odpowiada się pożegnaniem.",
    'c.people.a.why': "Pytanie dotyczy imienia. Ta odpowiedź je podaje.",
    'c.arrive.a.why': "Pytanie, w jakiej sprawie: ta odpowiedź mówi, że to nowa osoba, która zaczyna dzisiaj.",
    'c.understand.a.why': "Czegoś nie rozumiesz? Prośba o powtórzenie jest normalna.",
    'c.translate.a.why': "Karteczka jest jeszcze niezrozumiała, więc najpierw się ją tłumaczy.",
    'c.understood.a.why': "Powtórzenie zadania sprawdza, czy polecenie jest jasne.",
    'c.keeplearning.a.why': "Prośba o mówienie po niderlandzku jest w porządku: ćwiczenie pomaga.",
    'c.gear.a.why': "Pytanie dotyczy kasku: tak, jest na głowie.",
    'c.danger.a.why': "W razie wypadku najpierw dzwoni się pod 112.",
    'c.alarm.a.why': "Pytanie, czy wszyscy wyszli: ta odpowiedź mówi, kogo jeszcze brakuje.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.accident.a.why': "Pytanie, co się stało: ta odpowiedź mówi, co się stało i w jakim on jest stanie.",
    'c.notyet.a.why': "Gdy ktoś mówi „po prostu spróbuj”, bezpieczna odpowiedź to poprosić, żeby najpierw pokazał.",
    'c.things.a.why': "Pytanie brzmi „gdzie”. Ta odpowiedź podaje miejsce.",
    'c.directions.a.why': "W lewo czy w prawo? Ta odpowiedź wybiera jedno i mówi, gdzie.",
    'c.shift.a.why': "Kiedy zaczyna się zmiana? Ta odpowiedź podaje dzień i godzinę.",
    'c.sick.a.why': "Kto jest chory, zostaje w domu i daje o tym znać.",
    'd.speakup.a.why': "Pytanie, czy coś jest nie tak: szczere „tak” jest dobre.",
    'd.agree.a.why': "Wolno odmówić. Propozycja innego dnia pomaga.",
    'd.task.a.why': "Pytanie, czy już gotowe: ta odpowiedź mówi „prawie” i ile jeszcze to potrwa.",
    'd.clear.a.why': "Pytanie, czy jasne: najpierw „tak”, potem to jedno pytanie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.cv.a.why': "Referencja to były szef, który może opowiedzieć o pracy.",
    'c.interview.a.why': "Na rozmowie o pracę liczy się doświadczenie zawodowe.",
    'c.findwork.a.why': "Pytanie dotyczy rodzaju pracy. Ta odpowiedź ją nazywa.",
    'c.contract.a.why': "„Tak” i pytanie o godzinę to jasna i chętna odpowiedź.",
    'c.agency.a.why': "Pytanie o godziny: tak, a do tego kiedy i jak.",
    'c.bsn.a.why': "Pracodawca może poprosić o pokazanie dokumentu tożsamości, np. paszportu.", // nieuw, nalezen (AI-correctie 2 nov 2026) // nagelezen AI 22 nov
    'c.housing.a.why': "Potrącenia z wypłaty muszą być uzgodnione na piśmie.",
    'c.payslip.a.why': "Brakujące godziny na pasku wypłaty trzeba zgłosić.",
    'c.extra.a.why': "Nadgodziny się zapisuje, żeby można je było sprawdzić na pasku wypłaty.",
    'c.phone.a.why': "Bez telefonu przy maszynach: wiadomości czekają do przerwy.",
    'c.smoking.a.why': "Przerwy są o stałych porach, nie wcześniej.",
    'c.clock.a.why': "Odbijanie karty za kogoś innego jest zabronione.",
    'c.hygiene.a.why': "Siatka na włosach, biżuteria zdjęta: zasady higieny żywności.",
    'c.smalltalk.a.why': "Pytanie dotyczy weekendu: jedna rzecz wystarczy.",
    'c.mistakes.a.why': "Na komplement odpowiada się podziękowaniem.",
    'c.respect.a.why': "O nękaniu trzeba powiedzieć, żeby ktoś mógł pomóc.",
    'c.gossip.a.why': "Unikanie plotek chroni zaufanie w zespole.",
    'c.boundaries.a.why': "Żart, który rani, można wyraźnie przerwać.",
    'c.health.a.why': "Przerwa chroni zdrowie, więc się ją bierze.",
    'c.rights.a.why': "Papieru o zwolnieniu nigdy nie podpisuje się od razu. Najpierw porada.",
    'c.mustmay.a.why': "Dobrowolne znaczy, że możesz wybrać: praca w sobotę nie jest potrzebna.",
    'c.leave.a.why': "Kiedy? Ta odpowiedź podaje miesiąc i jak długo.",
    'c.illness.a.why': "Szczegóły medyczne są dla lekarza zakładowego, nie dla szefa.",
    'c.warning.a.why': "Pracodawca może skopiować paszport, ale nie może go zatrzymać.",
    'c.gethelp.a.why': "Jasno powiedzieć, co jest nie tak: wtedy mogą pomóc.",
    'c.callin.a.why': "Kiedy powrót? Ta odpowiedź podaje dzień.",
    'c.texting.a.why': "Szybka odpowiedź w aplikacji pomaga w planowaniu.",
    'c.certs.a.why': "Szczere „nie” i chęć nauki: dobra odpowiedź.",
    'c.diploma.a.why': "„Tak” dla szkolenia i pytanie, kto płaci, to normalne.",
    'c.doctor.a.why': "Dyżur lekarski musi wiedzieć, kto jest chory i co mu jest.",
    'c.insurance.a.why': "Nazwa ubezpieczyciela jest na karcie ubezpieczenia zdrowotnego.",
    'c.letters.a.why': "Zeznanie podatkowe składa się do 1 maja.",
    'c.scams.a.why': "Bank nigdy nie pyta o PIN. Rozłączenie się jest słuszne.",
    'c.bike.a.why': "Jak? Ta odpowiedź podaje środek transportu i czas.",
    'c.transit.a.why': "Nie pociąg: ta odpowiedź podaje autobus.",
    'c.ww.a.why': "O zasiłek dla bezrobotnych (WW) trzeba wystąpić od razu.",
    'c.newjob.a.why': "Numer telefonu pozwala oddzwonić.",
    'c.tools.a.why': "Gdzie? Ta odpowiedź podaje miejsce: w busie.",
    'c.site.a.why': "Na dachu zabezpieczenie przed upadkiem jest zawsze najważniejsze.",
    'c.line.a.why': "Jak idzie? Ta odpowiedź mówi, jak idzie, i nazywa problem.",
    'c.quality.a.why': "Dlaczego odłożone? Ta odpowiedź podaje wadę.",
    'c.client.a.why': "Podopieczny prosi o pomoc: grzeczne „tak”, z „u”.",
    'c.privacy.a.why': "Leki są dla przeszkolonego personelu: podaje je pielęgniarka.",
    'c.kitchen.a.why': "Alergia to poważna sprawa: szef kuchni musi wiedzieć.",
    'c.service.a.why': "Prośba o rachunek: krótkie „tak” i już się idzie.",
    'c.cleaning.a.why': "Gotowe? Ta odpowiedź mówi „prawie” i ile zostało.",
    'c.cleansafe.a.why': "Mokra podłoga jest śliska: ostrzeżenie pomaga.",
    'c.shelves.a.why': "Pytanie brzmi „gdzie”: ta odpowiedź podaje alejkę i oferuje pomoc.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkout.a.why': "Pytanie o płatność kartą: krótkie, miłe „tak”.",
    'c.counting.a.why': "Pytanie, ile: ta odpowiedź podaje liczbę i sprawdza ją cyfra po cyfrze.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.hours.a.why': "Pytanie o godzinę: ta odpowiedź podaje godzinę.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.measures.a.why': "Pytanie o długość: ta odpowiedź podaje długość.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.aihelp.a.why': "Pytanie, kto to napisał: szczere „tak”, które mówi, kto pomógł.",
    'c.aiprivate.a.why': "Prośba o wpisanie nazwisk do chatbota: ta odpowiedź mówi „nie” i dlaczego.",
    'c.aifake.a.why': "Nowy numer prosi o pieniądze: ta odpowiedź najpierw to sprawdza.",
    'c.aiplan.a.why': "Grafik zrobiła aplikacja: ta odpowiedź prosi o człowieka.",
    // In de kas (u.kas, 30 okt 2026): nagelezen (2e lezing).
    'c.harvest.a.why': "Pytanie, ile rzędów: ta odpowiedź podaje liczbę i to, co zostało.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    'c.greensafe.a.why': "Dopiero co opryskana: ta odpowiedź mówi „jeszcze nie” i dlaczego.", // nagelezen (2e lezing) // nagelezen AI 22 nov
    // nagelezen (2e lezing): why the chat replies of the new lessons fit (30 October 2026).
    'c.details.a.why': "Pytanie o nazwisko: ta odpowiedź je podaje i proponuje przeliterowanie.", // nagelezen AI 22 nov
    'c.dates.a.why': "Pytanie o datę: ta odpowiedź podaje dzień i datę.", // nagelezen AI 22 nov
    'c.permit.a.why': "Odmowa jest w porządku, jeśli podasz powód. Zaproponowanie innego dnia pomaga.", // nagelezen AI 22 nov
    'c.kids.a.why': "Pytanie „dlaczego”: ta odpowiedź podaje powód, dzwonili ze żłobka.", // nagelezen AI 22 nov
    'c.body.a.why': "Pytanie, gdzie boli: ta odpowiedź mówi, gdzie i dlaczego.", // nagelezen AI 22 nov
    'c.jobends.a.why': "Mieszkanie jest związane z pracą: ta odpowiedź pyta o okres wypowiedzenia.", // nagelezen AI 22 nov
    // Entree in the Taal track (30 October 2026), why the chat replies fit: nieuw, nalezen.
    'c.workorder.a.why': "Niepewne słowo: zapytać przed rozpoczęciem to dobra odpowiedź.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handover.a.why': "Pytanie, czy wszystko gotowe: ta odpowiedź mówi, co nie jest gotowe i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.workshop.a.why': "Pytanie „dlaczego”: ta odpowiedź podaje powód, oczy trzeba chronić.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.power.a.why': "Praca przy lampie: ta odpowiedź najpierw pyta, czy prąd jest wyłączony.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.garage.a.why': "Prośba o zmianę opon: „tak” i pytanie, gdzie one są.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carjob.a.why': "Dodatkowa praca: klient musi się najpierw zgodzić, więc ta odpowiedź pyta szefa.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.placement.a.why': "Pytanie „kiedy”: ta odpowiedź podaje dzień, a umowa jest najpierw.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.review.a.why': "Uwaga nie jest jeszcze jasna: prośba o pokazanie to dobra odpowiedź.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.council.a.why': "Pytanie o głosowanie: „tak” i dwie rzeczy, które trzeba zabrać.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.police.a.why': "Policja prosi o dokument: pokazać go i zapytać, co się dzieje.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.login.a.why': "Pytanie, czy logowanie działa: ta odpowiedź mówi „nie” i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.phish.a.why': "Pytanie o link: szczere „tak” i telefon do działu IT.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mychoice.a.why': "Pytanie o mocne strony: ta odpowiedź podaje jedną, z przykładem.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.nextstep.a.why': "Pytanie o plan: ta odpowiedź nazywa bbl i mówi, co to znaczy.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.email.a.why': "Pytanie, czy mail poszedł: jeszcze nie, najpierw jest sprawdzany.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.budget.a.why': "Propozycja „kup teraz, zapłać później”: grzeczne „nie”, z powodem.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.healthy.a.why': "Propozycja tabletki: grzeczne „nie”, z powodem.", // nieuw, nalezen // nagelezen AI 22 nov
    // Vertaalronde 5 november 2026.
    'd.newcolleague.a.why': "„Chyba” to jeszcze nie pewność: kiedy prosisz, żeby pokazał, sprawdzasz, czy to działa.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.food.a.why': "Pytanie, dlaczego czyści się linię: następny produkt jest bez orzechów.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.parcel.a.why': "Pytanie, czy paczka jest dla tej osoby: tak, a potem podpis.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.road.a.why': "Prośba o jeszcze jeden kurs: nie, bo najpierw jest przerwa.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.measure.a.why': "Pytanie, jak szerokie: liczba z jednostką i zapisana.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.siteday.a.why': "Pytanie, gdzie ma trafić drewno: miejsce i gdzie ono jest.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shifts.a.why': "Pytanie, co się stało: tak, co i jak długo.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.signals.a.why': "Pytanie, jak on się czuje: co widzisz i że to coś nowego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.transfer.a.why': "Prośba o podniesienie człowieka: nie w pojedynkę, najpierw podnośnik.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.dishes.a.why': "Pytanie o czyste szklanki: tak i kiedy będą.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rush.a.why': "Polecenie szefa kuchni: powtórzone, żeby wiedział, że słyszysz.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.rounds.a.why': "Pytanie, czy biuro jest zrobione: nie, z powodem.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.colours.a.why': "Pytanie o ściereczkę: nie, bo czerwona jest do toalety.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shophelp.a.why': "Pytanie o mleko: nie samo „nie”, tylko sprawdzenie w magazynie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.shoptrouble.a.why': "Zdenerwowany klient: spokojne słowa i przychodzi kolega.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plantcare.a.why': "Pytanie, które zbierać: kolor mówi, co jest dojrzałe.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.outdoors.a.why': "Idzie burza: przerwać pracę i iść do środka to bezpieczny wybór.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.drawing.a.why': "Pytanie, czy pasuje: nie, i ponowny pomiar zamiast siły.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.weld.a.why': "Pytanie, czy można to wziąć: jeszcze nie, gorący metal musi ostygnąć.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carparts.a.why': "Pytanie, co słyszysz: która część i co robi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.carsafe.a.why': "Pytanie, czy można zacząć pracę: jeszcze nie, bo samochód jest elektryczny.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.backtowork.a.why': "Pytanie, jak się czujesz: krótkie „tak” i że robisz wszystko powoli.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.feelwell.a.why': "Pytanie, jak się czujesz: szczere „nie bardzo” jest w porządku.", // nieuw, nalezen // nagelezen AI 22 nov
    // Goed communiceren en Feedback en overleg (5 november 2026).
    'd.explain.a.why': "Pytanie, co jest nie tak: ta odpowiedź mówi co i czego potrzeba.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.listen.a.why': "Nie wiadomo, czy to żart: lepiej zapytać, niż zgadywać.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.bodylang.a.why': "Pytanie, czy się złościsz: nie, i co znaczy poważna mina.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.handsigns.a.why': "Pytanie o gesty: teraz najważniejszy, reszta później.", // nieuw, nalezen // nagelezen AI 15 dec
    'd.calm.a.why': "Pytanie, dlaczego to nie jest gotowe: spokojny powód i co zrobić najpierw.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.talkintime.a.why': "Ktoś prosi o chwilę: „tak” i pytanie, żeby ta osoba mogła opowiedzieć.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.reachable.a.why': "Oddzwaniasz po nieodebranym połączeniu: powitanie i powód telefonu.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.getfeedback.a.why': "Propozycja feedbacku: „tak” i że chcesz to robić dobrze.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.givefeedback.a.why': "Pytanie o pracę: najpierw co jest dobre, potem co może być lepsze.", // nieuw, nalezen // nagelezen AI 22 nov
    'd.meeting.a.why': "Pytanie, czy są pytania: ta odpowiedź zadaje jedno, o grafik.", // nieuw, nalezen // nagelezen AI 22 nov
    // Logistiek at four lessons per unit (14 November 2026).
    'c.picking.a.why': "Pytanie, która lokalizacja: alejka i przegródka.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.loading.a.why': "Pytanie, czy paleta jest gotowa: nie, i czego jeszcze potrzebuje.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.vancheck.a.why': "Pytanie, czy z busem wszystko w porządku: nie, i co jest zepsute.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.delay.a.why': "Pytanie, gdzie jesteś: miejsce i ile się spóźnisz.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Hulp vragen" at four lessons (14 November 2026).
    'c.howto.a.why': "Pytanie, czy wiesz, jak: nie, jeszcze nie, powiedziane szczerze.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.mayask.a.why': "Pytanie, czy masz pytanie: tak, a najpierw, czy jest czas.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.whereis.a.why': "Pytanie, czy możesz to znaleźć: nie, i prośba o wskazanie.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Instructies", a new basis unit (u.do, 14 November 2026).
    'c.putdown.a.why': "Prośba o potrzymanie: tak, i pytanie, gdzie to postawić.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.onoff.a.why': "Pytanie, czy drzwi są zamknięte: nie, i właśnie się je zamyka.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fillempty.a.why': "Pytanie, czy jest już pełny: tak, i właśnie się go opróżnia.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.order.a.why': "Prośba, żeby zrobić to teraz: tak, i pytanie, co potem.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Tegels, stuc en verf", a new sector unit of Bouw (u.afbouw, 20 November 2026).
    'c.tiletools.a.why': "Pytanie, gdzie jest mieszadło: miejsce i co jest blisko.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tiling.a.why': "Pytanie, gdzie zacząć: pośrodku, na linii środkowej.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.plaster.a.why': "Pytanie, czy ściana jest sucha: nie, i jak długo czekać.", // nieuw, nalezen // nagelezen AI 22 nov
    // l.paint, l.prep, "Metselen, hout en vastmaken", three lessons of Rekenen and "Machines en gereedschap" (20-21 November 2026).
    'c.shapes.a.why': "Pytanie, czy to kwadrat: nie, prostokąt, i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.angles.a.why': "Pytanie, ile stopni: liczba i czego to połowa.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.size.a.why': "Pytanie, jak duża jest podłoga: obliczenie i wynik.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.paint.a.why': "Pytanie, który pędzel: szeroki do ściany, mały do rogów.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.prep.a.why': "Pytanie, czy można malować: nie, i co jest najpierw.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brick.a.why': "Pytanie, ile zostało cegieł: jedna paleta i że to wystarczy.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wall.a.why': "Pytanie, jak wysoka ma być warstwa: gdzie można to zobaczyć.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.wood.a.why': "Pytanie, która piła: grzbietnica, i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.square.a.why': "Pytanie, czy kąt jest prosty: tak, i skąd to wiadomo.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.screw.a.why': "Pytanie, gdzie jest wkrętarka: miejsce i że jest prawie naładowana.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fix.a.why': "Pytanie, jak przymocować półkę: czym i ile.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.atmachine.a.why': "Pytanie, dlaczego się zatrzymuje: czujnik i czego nie widzi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.inspect.a.why': "Pytanie, jak często: raz na godzinę, i gdzie to zapisać.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.packing.a.why': "Pytanie, ile do kartonu: liczba i gdzie to jest napisane.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.upkeep.a.why': "Pytanie, kiedy: dzień tygodnia i pora tego dnia.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Elektra, leidingen en metaal" (u.install, 21 November 2026).
    'c.wiring.a.why': "Pytanie, który przewód gdzie: ten sam kolor do tego samego koloru.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.testing.a.why': "Pytanie, czy można to otworzyć: nie, i kto to robi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pipes.a.why': "Pytanie, czy jeszcze cieknie: trochę, i co się z tym robi.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.metalwork.a.why': "Pytanie, dlaczego jest ostra: jest na niej jeszcze zadzior.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Assemblage en montage" (u.montage, 21 November 2026).
    'c.assembly.a.why': "Pytanie, który krok: numer i gdzie patrzeć.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.fastening.a.why': "Pytanie, jak mocno: aż klucz kliknie.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.handling.a.why': "Pytanie, czy można tam stać: nie, nigdy, i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.finalcheck.a.why': "Pytanie, czy jest dobry: nie, i co jest z nim nie tak.", // nieuw, nalezen // nagelezen AI 22 nov
    // "Kweken, sorteren en de kas" (u.kweek) and "Banden, olie en remmen" (u.carservice), 22 November 2026.
    'c.sowing.a.why': "Pytanie, jak głęboko: głębokość, i nie głębiej.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.sorting.a.why': "Pytanie, czy jest dojrzały: nie, za zielony, i co robić.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.greenhouse.a.why': "Pytanie, dlaczego jest ciepło: ekran i wietrzniki są zamknięte.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.pests.a.why': "Pytanie, czy można ją zabić: nie, i dlaczego pomaga.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.tyres.a.why': "Pytanie, czy trzeba je zdjąć: tak, i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.oilchange.a.why': "Pytanie, ile: litry, i jak to sprawdzić.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.brakes.a.why': "Pytanie, czy musi być nowa: tak, i dlaczego.", // nieuw, nalezen // nagelezen AI 22 nov
    'c.diagnosis.a.why': "Pytanie, co trzeba zrobić: spojrzeć na zlecenie.", // nieuw, nalezen // nagelezen AI 22 nov
    // The new sectors Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
    'c.mowing.a.why': "Pytanie, czy można ją wziąć: tak, i co zrobić najpierw.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pruning.a.why': "Pytanie, które gałęzie: tylko martwe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hedge.a.why': "Pytanie, jak wysoko: do linki, nie niżej.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.chainsaw.a.why': "Pytanie, czy można: jeszcze nie, i co jest najpierw.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.weeding.a.why': "Pytanie, czy to chwast: nie, i co z nim zrobić.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.planting.a.why': "Pytanie, gdzie ma iść: miejsce na rabacie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.roadside.a.why': "Pytanie, czy można przejść: nie, czekać, i dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.litter.a.why': "Mieszkaniec pyta, kiedy: odpowiedź, że nie wiadomo, i kto to wie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reception.a.why': "Gość jest umówiony: chwileczkę, i telefon do tej osoby.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.visitors.a.why': "Pytanie, gdzie zostawić kurtkę: miejsce, i gdzie ono jest.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mailroom.a.why': "Pytanie, dla kogo to jest: dział i piętro.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.meetingroom.a.why': "Pytanie, o której: godzina, i co trzeba zrobić.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.faults.a.why': "Pytanie, dlaczego jest zimno: co jest zepsute i kiedy przyjdzie pomoc.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.repairs.a.why': "Pytanie, czy piszczy: tak, i dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.moving.a.why': "Pytanie, gdzie ma iść: pokój, i gdzie patrzeć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.closing.a.why': "Pytanie, czy ktoś jest w środku: nie, i co się teraz robi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.patrol.a.why': "Pytanie, czy coś było widać: tak, co, i gdzie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.access.a.why': "Prośba o wejście bez karty: przykro mi, bez karty nie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cameras.a.why': "Pytanie, co widać: kogo, gdzie, i co się robi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.report.a.why': "Pytanie, co jest w raporcie: co, gdzie i kiedy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.evacuation.a.why': "Pytanie, czy wszyscy wyszli: nie, i ilu osób brakuje.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstaid.a.why': "Pytanie, gdzie jest AED: miejsce, i co jest obok.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shoplifting.a.why': "Pytanie, czy można przeszukać torbę: nie, i kto to robi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.aggression.a.why': "Pytanie, dlaczego nie: powód, powiedziany spokojnie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hygienelock.a.why': "Pytanie o zegarek: nie, i zasada, która za tym stoi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.allergens.a.why': "Pytanie, czy może iść razem: nie, i dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.coldroom.a.why': "Pytanie, dlaczego piszczy: przyczyna, i co zrobić.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.foreignbody.a.why': "Pytanie, co zrobić: komu to pokazać.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.cutting.a.why': "Pytanie, ile: waga, i gdzie patrzeć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.labels.a.why': "Pytanie, jaka data: kiedy, i gdzie patrzeć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.linecleaning.a.why': "Pytanie, czy jest czysta: jeszcze nie, i co zostało do zrobienia.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.haccp.a.why': "Pytanie, dlaczego: żeby wiedzieć, że jedzenie jest bezpieczne.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.binlorry.a.why': "Pytanie, czy można jechać z tyłu: nie, i gdzie się jedzie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.reversing.a.why': "Prośba o pomoc: tak, gdzie się stoi, i co robić.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesorting.a.why': "Pytanie, gdzie to idzie: pojemnik, i dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wastesafety.a.why': "Pytanie, co robić po skaleczeniu: umyć ranę i powiedzieć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.yard.a.why': "Pytanie, gdzie to idzie: kontener, i gdzie on jest.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hazardous.a.why': "Pytanie, co jest w środku: nie wiadomo, więc odstawić na bok.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.baler.a.why': "Pytanie, czy można zajrzeć: nie, i co jest najpierw.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shovel.a.why': "Pytanie, czy można przejść: tylko kiedy kierowca cię widzi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nappies.a.why': "Pytanie, kiedy: godzina, i gdzie to jest zapisane.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mealtime.a.why': "Pytanie, czy może to dostać: nie, dlaczego, i gdzie patrzeć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.naptime.a.why': "Pytanie, czy śpi: tak, od kiedy, i że zaraz sprawdzisz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.playtime.a.why': "Dziecko pyta, czy może się bawić: tak, gdzie, i co potem.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pickup.a.why': "Pytanie, kto odbiera: osoba, i że jest na liście.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.childsafety.a.why': "Pytanie, czy się przewróciła: tak, co jej jest, i do kogo się dzwoni.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.sickchild.a.why': "Pytanie, jak się czuje: co widać, i co się robi.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.grouprules.a.why': "Pytanie, czy można wyjść w pojedynkę: tak, ale najpierw powiedzieć koledze.", // nieuw, nalezen // nagelezen AI 28 nov
    // Second units for Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
    'c.sanitary.a.why': "Pytanie, czy już gotowe: jeszcze nie, i dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hotelroom.a.why': "Pytanie, ile zostało: liczba, i kiedy będzie koniec.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dosing.a.why': "Prośba, żeby dać więcej: nie, więcej nie znaczy lepiej, i czego się używa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.officenight.a.why': "Pytanie o pracę w pojedynkę: tak, i że przyjdzie wiadomość.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.knives.a.why': "Prośba o pokrojenie: tak, szefie, i pytanie jak.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.rawcooked.a.why': "Pytanie, czy jest bez glutenu: nie wiadomo na pewno, więc sprawdza się listę.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.pass.a.why': "Pytanie, gdzie jest jedzenie: na wydawce, i że już idzie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.bill.a.why': "Prośba o osobne płacenie: tak, i terminal już idzie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.washing.a.why': "Podopieczny mówi nie: to w porządku, i propozycja czegoś innego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.observing.a.why': "Pytanie, czy jest coś szczególnego: tak, i co dokładnie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.homecare.a.why': "Pytanie, kto tam: powitanie, kto to jest, i czy można wejść.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.liftaids.a.why': "Pytanie, czy da się w pojedynkę: tak, z matą ślizgową, i że już się ją bierze.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.returns.a.why': "Prośba o zwrot: tak, i pytanie o paragon.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.facing.a.why': "Pytanie, czy już gotowe: prawie, i co jeszcze zostało.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shrink.a.why': "Prośba o zajrzenie do torby: tak, i pokazanie paragonu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shopclose.a.why': "Prośba o wejście: przepraszam, zamknięte, i kiedy znowu otwarte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.hirer.a.why': "Pytanie o start w nowym miejscu: tak, i pytanie o godzinę.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.phases.a.why': "Wiadomość, że praca się kończy: dobrze, i prośba o inną pracę.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.deductions.a.why': "Wiadomość o potrąceniu: pytanie, czy to dozwolone, i sprawdzenie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaking.a.why': "Pytanie, co się stało: uczciwa odpowiedź, co spadło i że jest zepsute.", // nieuw, nalezen
    'c.agencyhome.a.why': "Polecenie szybkiej wyprowadzki: to krótko, i najpierw rada.", // nieuw, nalezen // nagelezen AI 28 nov
    // The basis units at four lessons (23 November 2026).
    'c.roster.a.why': "Wiadomość o zmianie w grafiku: zgoda i pytanie o dzień.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.breaks.a.why': "Pytanie o przerwę obiadową: godzina i jak długo trwa.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.wound.a.why': "Ktoś zaraz zemdleje: niech się położy, a ty idziesz po pomoc.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.callhelp.a.why': "Pytanie, czy reaguje: nie, nie reaguje.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid" at five lessons (5 December 2026): l.lift and l.nearmiss.
    'c.lift.a.why': "Pytanie, czy podnosić razem: tak, i liczysz, żeby podnieść jednocześnie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.nearmiss.a.why': "Pytanie, czy ktoś jest ranny: nie, ale mało brakowało.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vacancy.a.why': "Pytanie, w jakiej sprawie dzwonisz: oferta pracy i czy jest jeszcze aktualna.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.result.a.why': "Odmowa: spokojna odpowiedź i pytanie dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.residence.a.why': "Zezwolenie prawie wygasło: od razu składasz wniosek o nowe.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.newhome.a.why': "Pytanie, gdzie mieszkasz: nowe mieszkanie i nowy adres.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.payparts.a.why': "Pytanie o numer pracownika: gdzie jest na pasku wypłaty.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.latepay.a.why': "Pieniądze przyjdą później: chcesz to mieć na piśmie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.holiday.a.why': "Prośba o urlop w maju: wolisz lipiec i mówisz dlaczego.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.special.a.why': "Pytanie o urlop z powodu narodzin dziecka: tak, i od kiedy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.unwell.a.why': "Pytanie, czy wszystko w porządku: nie, i prośba o pójście do domu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.injury.a.why': "Prośba o oświadczenie: tak, i kopia dla ciebie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.debt.a.why': "Masz zostać, aż spłacisz dług: tak nie wolno, szukasz pomocy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.inspection.a.why': "Pytanie o rozmowę: tak, ale tam, gdzie szef nie słyszy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.carpool.a.why': "Pytanie, kto prowadzi: ty, i o której ich odbierasz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.train.a.why': "Pytanie, dlaczego tak późno: pociąg, a wiadomość już wysłana.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.checklist.a.why': "Pytanie, czy niczego nie brakuje: jeszcze jedno spojrzenie na listę.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.leavesite.a.why': "Pytanie, czy wychodzisz na końcu: tak, wszystko wyłączone i drzwi zamknięte.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stagedays.a.why': "Pytanie o nieobecność: choroba i telefon do szkoły i do firmy.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.stageend.a.why': "Pytanie o plany: najpierw dyplom, potem praca.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.neighbours.a.why': "Nowa sąsiadka się wita: miło cię poznać i twoje imię.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.join.a.why': "Zaproszenie: tak, i chcesz porozmawiać z nauczycielem.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.workphotos.a.why': "Prośba o zdjęcie do internetu: grzeczne nie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.device.a.why': "Pytanie o nową aplikację: najpierw zapytaj dział IT.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" and the VOG (23 November 2026).
    'c.safetysigns.a.why': "Pytanie, co oznacza znak: uwaga, jakie jest zagrożenie i czego nie robić.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.substances.a.why': "Pytanie, czy to toksyczne: nie zgadujesz, tylko sprawdzasz.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firefight.a.why': "Wiadomość o pożarze: jest mały, więc bierzesz gaśnicę.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.permitwork.a.why': "Pytanie, kto zostaje na zewnątrz: ty i twoje zadanie.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Veiligheid op het werk" at five lessons (5 December 2026): l.height.
    'c.height.a.why': "Prośba o przytrzymanie drabiny: tak i do kiedy.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.vog.a.why': "Pytanie o twój VOG: jeszcze nie, i na co czekasz.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Operator in de procesindustrie" (23 November 2026).
    'c.plantround.a.why': "Pytanie o alarm: co jest za wysokie i gdzie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.plantfault.a.why': "Pytanie, czy wolno uruchomić: nie, kłódka jest jeszcze założona.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.shiftwork.a.why': "Pytanie, co się stało: awaria i gdzie to jest zapisane.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.heatdust.a.why': "Pytanie o telefon: nie, z powodu zagrożenia w tym miejscu.", // nieuw, nalezen // nagelezen AI 28 nov
    // eight new lessons (26 November 2026).
    'c.debthelp.a.why': "Informacja, że rachunek nie jest zapłacony: tak, i prośba o plan spłaty.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.taxes.a.why': "Informacja o niebieskiej kopercie: podziękowanie i otwarcie jej od razu.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.discrimination.a.why': "Pytanie, czy wszystko w porządku: nie, i zgłaszasz to.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.union.a.why': "Pytanie, dlaczego należysz do związku: stają w twojej obronie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.kiln.a.why': "Pytanie o zbieranie odłamków ręką: nie, zmiotką i szufelką.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.mixlab.a.why': "Pytanie, czy partia jest zatwierdzona: jeszcze nie, laboratorium ją bada.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.firstweeks.a.why': "Pytanie o oprowadzanie: prawie wszystko i jedno pytanie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.orderpick.a.why': "Prośba o jazdę wózkiem wysokiego składowania: nie, brak szkolenia.", // nieuw, nalezen // nagelezen AI 28 nov
    // four new lessons (27 November 2026).
    'd.appraisal.a.why': "Pytanie o cel: jedna jasna rzecz, której chcesz się nauczyć.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.forms.a.why': "Pytanie o formularz: prawie, i gdzie się podpisać.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.voicemail.a.why': "Prośba o imię i numer: imię i prośba o oddzwonienie.", // nieuw, nalezen // nagelezen AI 28 nov
    'c.dentist.a.why': "Pytanie o ostatnią wizytę: kiedy, i prośba o przegląd.", // nieuw, nalezen // nagelezen AI 28 nov
    // "Zeg dat het klaar is" (src/content/patterns.ts PAST_LINES): the course lines said as done.
    's.handover.1.past': { m: "Posprzątałem swoje miejsce.", f: "Posprzątałam swoje miejsce.", x: "Moje miejsce jest posprzątane." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.handover.3.past': { m: "Zgłosiłem szefowi koniec pracy.", f: "Zgłosiłam szefowi koniec pracy.", x: "Koniec pracy zgłoszony szefowi." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.checklist.1.past': { m: "Odhaczyłem wszystko na liście kontrolnej.", f: "Odhaczyłam wszystko na liście kontrolnej.", x: "Wszystko na liście kontrolnej jest odhaczone." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.workorder.3.past': { m: "Przygotowałem materiały.", f: "Przygotowałam materiały.", x: "Materiały są przygotowane." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.parcel.1.past': { m: "Zeskanowałem każdą paczkę.", f: "Zeskanowałam każdą paczkę.", x: "Każda paczka jest zeskanowana." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.faults.1.past': { m: "Zgłosiłem usterkę.", f: "Zgłosiłam usterkę.", x: "Usterka jest zgłoszona." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.report.1.past': { m: "Napisałem raport z incydentu.", f: "Napisałam raport z incydentu.", x: "Raport z incydentu jest napisany." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.observing.3.past': { m: "Zapisałem to w dokumentacji opieki.", f: "Zapisałam to w dokumentacji opieki.", x: "To jest zapisane w dokumentacji opieki." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.privacy.2.past': { m: "Przekazałem to pielęgniarce.", f: "Przekazałam to pielęgniarce.", x: "To jest przekazane pielęgniarce." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.sick.3.past': { m: "Zadzwoniłem do lekarza.", f: "Zadzwoniłam do lekarza.", x: "Lekarz jest już powiadomiony telefonicznie." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.illness.1.past': { m: "Zgłosiłem, że jestem chory.", f: "Zgłosiłam, że jestem chora.", x: "Choroba jest zgłoszona." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.service.3.past': { m: "Sprzątnąłem ze stołu.", f: "Sprzątnęłam ze stołu.", x: "Stół jest sprzątnięty." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.rounds.3.past': { m: "Uzupełniłem mydło.", f: "Uzupełniłam mydło.", x: "Mydło jest uzupełnione." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.plantround.3.past': { m: "Zapisałem wartość.", f: "Zapisałam wartość.", x: "Wartość jest zapisana." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.2.past': { m: "Dzisiaj przepracowałem osiem godzin.", f: "Dzisiaj przepracowałam osiem godzin.", x: "Dzisiaj było osiem godzin pracy." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.bike.1.past': { m: "Przyjechałem do pracy rowerem.", f: "Przyjechałam do pracy rowerem.", x: "Droga do pracy przejechana rowerem." }, // nieuw, nalezen (AI-correctie 15 dec 2026)
    's.carpool.3.past': { m: "Wysiadłem przy dworcu.", f: "Wysiadłam przy dworcu.", x: "Wysiadka była przy dworcu." }, // nieuw, nalezen // nagelezen AI 15 dec
    's.hours.1.past': { m: "Zacząłem o wpół do ósmej (7:30).", f: "Zaczęłam o wpół do ósmej (7:30).", x: "Początek pracy był o wpół do ósmej (7:30)." }, // nieuw, nalezen // nagelezen AI 15 dec
    // "Wat is er gebeurd?" (u.past, 4 December 2026).
    'c.donetoday.a.why': "Pytanie, czy podłoga jest zrobiona: tak, i co jeszcze jest zrobione.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.happened.a.why': "Pytanie, kto to widział: ty, i sprawa jest już zgłoszona.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.yesterday.a.why': "Pytanie o wczorajszą nieobecność: choroba i telefon o siódmej.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.howwasit.a.why': "Pytanie, jak poszło: dobrze, i co robiliście.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Waarom? Een reden geven" (u.reason, 4 December 2026).
    'c.because.a.why': "Pytanie, dlaczego dzwonisz: będziesz później i powód.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.safereason.a.why': "Pytanie, dlaczego drzwi są zamknięte: mokra podłoga.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.thatswhy.a.why': "Pytanie, dlaczego korytarz jest odgrodzony: woda, więc trzeba obejść.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.askwhy.a.why': "Pytanie, po co kamizelka: żeby kierowca cię widział.", // nieuw, nalezen // nagelezen AI 15 dec
    // The four new lessons of 4 December 2026 (laatste werkdag, foto, two lessons of sayings).
    'c.lastday.a.why': "Serdeczne pożegnanie w ostatni dzień.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.photo.a.why': "Co jest nie tak: powiedziane i pokazane na zdjęciu.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Klanten helpen" (u.customers, 4 December 2026).
    'c.greetvisitor.a.why': "Pytanie o drogę: piętro i gdzie skręcić.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.checkfirst.a.why': "Brak pewności: bez obietnicy, ale z pytaniem do przełożonego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.complaint.a.why': "Zdenerwowany klient: miłe słowo i przełożony.", // nieuw, nalezen (AI-correctie 15 dec 2026)
    'c.athome.a.why': "Pytanie, jak długo: około godziny i porządek na koniec.", // nieuw, nalezen // nagelezen AI 15 dec
    // Dieren: "Werken met vee" (u.livestock) and "Dierverzorging" (u.animalcare), 4 December 2026.
    'c.feeding.a.why': "Pytanie, czy są nakarmione: tak, i poidła sprawdzone.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mucking.a.why': "Pytanie, dlaczego drzwi są otwarte: mieszanie uwalnia gaz, więc zostań na zewnątrz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.milking.a.why': "Pytanie, która krowa: numer i jej mleko nie trafia do zbiornika.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.farmhygiene.a.why': "Pytanie, czy przyjaciel może zajrzeć: nie i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.kennel.a.why': "Pytanie, który pies: imię i jaką smycz wziąć.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.animalsafe.a.why': "Pytanie, czy można ją pogłaskać: lepiej nie i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.sickanimal.a.why': "Pytanie, co się dzieje: co widać, i to zapisane.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.petowner.a.why': "Pytanie, jak było: jadła i się bawiła.", // nieuw, nalezen // nagelezen AI 15 dec
    // Hotel en recreatie: "Werken in een hotel" (u.hotel) and "Recreatie en evenementen" (u.recreation), 4 December 2026.
    'c.buffet.a.why': "Pytanie o kawę: tak, i od razu nowy dzbanek.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.linen.a.why': "Pytanie dlaczego: plama, a to nie dla gościa.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.knock.a.why': "Prośba o przyjście później: oczywiście, i o której.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostfound.a.why': "Pytanie o ładowarkę: z którego pokoju i oddana w recepcji.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.campsite.a.why': "Pytanie o śmieci: gdzie, i odprowadzenie na miejsce.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.themepark.a.why': "Prośba o złamanie zasady: miłe „nie” i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.festival.a.why': "Prośba o wejście mimo to: to nie twoja decyzja, i dokąd iść.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.lostchild.a.why': "Zaniepokojony rodzic: spokój, pytanie i zgłoszenie.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Basis" (u.basis, 5 December 2026).
    'c.pronouns.a.why': "Pytanie, czy są nowi: tak, i my im pomagamy.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.haveandbe.a.why': "Prośba o chwilę: nie teraz, powiedziane grzecznie.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.onetofour.a.why': "Pytanie, czy jest was trzech: nie, i właściwa liczba.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.mustcan.a.why': "Prośba o pomoc: tak, i co masz zrobić.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fivetoeight.a.why': "Pytanie, ilu: liczba, i kto to jest.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ninetotwelve.a.why': "Pytanie, czy zaczynasz o dziesiątej: nie, i właściwa godzina.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fourteen.a.why': "Pytanie o wiek: ta odpowiedź podaje liczbę.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.twenty.a.why': "Pytanie, czy to dużo pracy: tak, ale nie jest trudne.", // nieuw, nalezen // nagelezen AI 15 dec
    // Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" (u.homeinstall) and "Elektrisch, APK en de fiets" (u.evbike), 6 December 2026.
    'c.housecall.a.why': "Pytanie, co będziesz robić: pierwszy krok i to, że wyjaśnisz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.boiler.a.why': "Prośba o otwarcie pieca: nie, to robi serwisant.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.solar.a.why': "Pytanie o czerwoną lampkę: awaria i do kogo dzwonisz.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.roof.a.why': "Ktoś chce wejść w pojedynkę: nie, nigdy, i najpierw szelki.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.evcar.a.why': "Prośba o odłączenie pomarańczowego kabla: nie, nie masz uprawnień.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.apk.a.why': "Pytanie, czy przeszedł: nie, i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.carready.a.why': "Pytanie, czy samochód jest gotowy: prawie, i co jeszcze zostało.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.ebike.a.why': "Prośba o załatanie opony: tak, i pierwsze kroki.", // nieuw, nalezen // nagelezen AI 15 dec
    // Voedingsindustrie and Logistiek: "Ontvangst, bakken en vlees" (u.foodintake) and "Voorraad, retouren en de koelcel" (u.stock), 6 December 2026.
    'c.goodsin.a.why': "Pytanie o ciepłą dostawę: nie, wraca.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.dough.a.why': "Pytanie, czy wziąć blachę: nie, jest gorąca, i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.meat.a.why': "Wiadomość, że maszynka się zablokowała: najpierw wyłączyć, nigdy ręka w środku.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.fifo.a.why': "Pytanie, który karton najpierw: najstarszy, i gdzie stoi.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.restock.a.why': "Pytanie o używane buty: nie z powrotem na stan, i kto decyduje.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.stockcount.a.why': "Pytanie, ile jest: liczba i różnica z listą.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.handscanner.a.why': "Pytanie, dlaczego zamówienie jest otwarte: co jest pominięte i dlaczego.", // nieuw, nalezen // nagelezen AI 15 dec
    'c.freezer.a.why': "Wiadomość o wycieku: nie dotykać i od razu zgłosić.", // nieuw, nalezen // nagelezen AI 15 dec
    // "Weer en werk" (u.weather, 19 December 2026).
    'c.heatwork.a.why': "Pytanie, czy wszystko w porządku: kręci się w głowie, więc ochłodzenie się w cieniu.", // nieuw, nalezen
    'c.coldwork.a.why': "Pytanie, dlaczego tak wolno: jest ślisko, i dlaczego to ważne.", // nieuw, nalezen
    'c.windrain.a.why': "Pytanie, czy praca trwa dalej: nie, schronienie się, aż to minie.", // nieuw, nalezen
    'c.weatheralert.a.why': "Pytanie, czy praca się odbędzie: nie, odwołana, i dlaczego.", // nieuw, nalezen
    // "Straks en morgen" (u.future, 19 December 2026).
    'c.goingto.a.why': "Pytanie, co teraz robisz: najpierw przerwa, potem następne zadanie.", // nieuw, nalezen
    'c.nextweek.a.why': "Pytanie, czy pracujesz w przyszłym tygodniu: tak, i w które dni.", // nieuw, nalezen
    'c.compare.a.why': "Pytanie, którą drabinę: tę dużą, i dlaczego.", // nieuw, nalezen
    'c.prefer.a.why': "Pytanie, którą zmianę: co wolisz, i dlaczego.", // nieuw, nalezen
    // "Op het land" (u.field, 19 December 2026).
    'c.fruitpick.a.why': "Pytanie, jak zrywać: delikatnie, przekręcić, nie ciągnąć.", // nieuw, nalezen
    'c.vegetables.a.why': "Pytanie, ile: liczba i dlaczego idzie powoli.", // nieuw, nalezen
    'c.fieldbody.a.why': "Pytanie, czy się zmieniać: tak, i dlaczego to pomaga.", // nieuw, nalezen
    'c.season.a.why': "Pytanie, jak tam dojechać: bus, godzina i miejsce.", // nieuw, nalezen
    // "Op de vrachtwagen" (u.truck, 19 December 2026).
    'c.truckload.a.why': "Pytanie, czy możesz jechać: jeszcze nie, najpierw pasy.", // nieuw, nalezen
    'c.drivetimes.a.why': "Prośba o jeszcze jeden kurs: nie, twój czas jazdy się kończy.", // nieuw, nalezen
    'c.timeslot.a.why': "Informacja, że się spóźniasz: przeprosiny, powód i pytanie.", // nieuw, nalezen
    'c.breakdown.a.why': "Pytanie, gdzie jesteś: dokładne miejsce i światła.", // nieuw, nalezen
    // "Ouder en werk" (u.parent, 21 December 2026).
    'c.callschool.a.why': "Pytanie, co mu jest: gorączka, i zadzwonisz, kiedy wyzdrowieje.", // nieuw, nalezen
    'c.schoolapp.a.why': "Pytanie, dlaczego patrzysz w telefon: wiadomość ze szkoły i co w niej jest.", // nieuw, nalezen
    'c.teachertalk.a.why': "Pytanie, czy masz pytania: tak, jak pomóc w domu.", // nieuw, nalezen
    'c.schooltimes.a.why': "Prośba, żeby zacząć wcześnie: jeszcze nie wiesz, najpierw opieka dla dziecka.", // nieuw, nalezen
    // "Feestdagen en geloof" (u.feast, 21 December 2026).
    'c.feastdays.a.why': "Pytanie, czy pracujesz w święto: tak, ale dzień później wolne.", // nieuw, nalezen
    'c.ownfeast.a.why': "Pytanie, dlaczego nie jesz: pościsz i jesz po zachodzie słońca.", // nieuw, nalezen
    'c.faithwork.a.why': "Prośba, żeby zacząć o pierwszej: lepiej wpół do drugiej, po meczecie.", // nieuw, nalezen
    'c.colleagueparty.a.why': "Zaproszenie na drinka: tak, na chwilę, i bez alkoholu.", // nieuw, nalezen
    // "De klantmanager" (u.caseworker, 21 December 2026).
    'c.citytalk.a.why': "Pytanie, dlaczego cię nie było: choroba, i wizyta odwołana.", // nieuw, nalezen
    'c.langroute.a.why': "Pytanie, jak idzie w szkole: co idzie dobrze, a co jest trudne.", // nieuw, nalezen
    'c.towork.a.why': "Pytanie, w jakiej branży: technicznej, i jaki był twój zawód.", // nieuw, nalezen
    'c.passon.a.why': "Pytanie, czy coś się zmieniło: tak, teraz pracujesz, i ile godzin.", // nieuw, nalezen
    // "Jezelf en je familie" (u.family, 23 December 2026).
    'c.aboutme.a.why': "Pytają, skąd jesteś: twój kraj i gdzie teraz mieszkasz.", // nieuw, nalezen
    'c.myfamily.a.why': "Pytają o rodzeństwo: tak, i ile osób.", // nieuw, nalezen
    'c.together.a.why': "Pytają o twój weekend: kogo odwiedzasz i jaka jest nowina.", // nieuw, nalezen
    // "Boodschappen en kleren" (u.groceries, 23 December 2026).
    'c.foodday.a.why': "Pytają, co jesz: mówisz to i pytasz o to samo.", // nieuw, nalezen
    'c.supermarket.a.why': "Pytają, czy chcesz paragon: tak, i prosisz o reklamówkę.", // nieuw, nalezen
    'c.clothes.a.why': "Pytają, czy potrzebujesz pomocy: tak, i czego szukasz.", // nieuw, nalezen
    // "Tijd, maanden en getallen" (u.clock, 23 December 2026).
    'c.clocktime.a.why': "Pytają, o której zaczynasz: godzina i jak przyjedziesz.", // nieuw, nalezen
    'c.months1.a.why': "Pytają o twoje urodziny: miesiąc, i pytasz o to samo.", // nieuw, nalezen
    'c.months2.a.why': "Pytają, kiedy masz urlop: miesiąc i jak długo.", // nieuw, nalezen
    'c.bignumbers.a.why': "Pytają, ile ich jest: liczba, i że to sprawdzone.", // nieuw, nalezen
    // "Gewone woorden" (u.peoplebody and u.dayandtown, 24 December 2026).
    'c.peoplearound.a.why': "Pytają, kim ona jest: kim jest dla ciebie i jak ma na imię.", // nieuw, nalezen
    'c.feelings.a.why': "Pytają, dlaczego się śmiejecie: podajesz powód.", // nieuw, nalezen
    'c.headtotoe.a.why': "Pytają, czy jest złamana: nie, ale mówisz, że boli.", // nieuw, nalezen
    'c.howitlooks.a.why': "Pytają, czy jest dość gruby: nie, i dlaczego.", // nieuw, nalezen
    'c.whatcolour.a.why': "Pytają o kolor: mówisz, jaki to kolor.", // nieuw, nalezen
    'c.daynight.a.why': "Pytają o noc: nie, i kiedy pracujesz.", // nieuw, nalezen
    'c.seasons.a.why': "Pytają o zimę: tak, i coś jeszcze.", // nieuw, nalezen
    'c.intown.a.why': "Pytają gdzie: mówisz, w jakim miejscu.", // nieuw, nalezen
    'c.lunchtime.a.why': "Pytają, czy chcesz cukier: nie, powiedziane grzecznie.", // nieuw, nalezen
    'c.freetime.a.why': "Pytają o twój sport: mówisz jaki i dodajesz coś jeszcze.", // nieuw, nalezen
    // "Bij de dokter" (u.doctor, 23 December 2026).
    'c.symptoms.a.why': "Pytają, od kiedy: ile dni, i że jest coraz gorzej.", // nieuw, nalezen
    'c.gpvisit.a.why': "Pytają, czy bierzesz leki: tak, ile i kiedy.", // nieuw, nalezen
    'c.pregnancy.a.why': "Pytają, kiedy urodzi się dziecko: miesiąc, i że to pierwsze.", // nieuw, nalezen
    // "Een huis zoeken en houden" (u.findhome, 23 December 2026).
    'c.homesearch.a.why': "Pytają, czy jesteś na liście: tak, i od kiedy.", // nieuw, nalezen
    'c.rentproblem.a.why': "Pytają, jaki jest problem: co widzisz i gdzie, ze zdjęciami.", // nieuw, nalezen
    'c.energybill.a.why': "Pytają, dlaczego rachunek jest wysoki: podajesz powód.", // nieuw, nalezen
    // "DigiD en toeslagen" (u.digid, 23 December 2026).
    'c.digidlogin.a.why': "Proszą o twoje DigiD: nie, bo jest tylko twoje.", // nieuw, nalezen
    'c.childmoney.a.why': "Pytają o twój dochód: nie wiesz dokładnie, więc szacujesz.", // nieuw, nalezen
    // "Veilig thuis" (u.safehome, 23 December 2026).
    'c.homesafe.a.why': "Pytają, jak jest w domu: niedobrze, i chcesz porozmawiać.", // nieuw, nalezen
    'c.safehelp.a.why': "Pytają, czy ktoś ma iść z tobą: tak, wolisz iść z kimś.", // nieuw, nalezen
    // "Noodsituaties" (u.alert, 23 December 2026).
    'c.nlalert.a.why': "Pytają, co to za hałas: ostrzeżenie, i co teraz robić.", // nieuw, nalezen
    'c.emergencykit.a.why': "Pytają o zestaw awaryjny: tak, i co w nim jest.", // nieuw, nalezen
  },
};

export default t;
