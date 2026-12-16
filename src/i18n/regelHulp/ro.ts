/**
 * The work rules' key lines in Romanian (docs/sporen.md, fase 2): each rule card's title and each
 * lesson's "Onthoud", keyed by the Dutch as it is written in src/content/regels. A Dutch line that
 * changes loses its translation until it is translated again (tests/regelHulp.test.ts lists them).
 * Written with AI and checked by a back translation; NOT checked by a native speaker or a lawyer
 * yet: shown only with "Eén app" on (src/lib/oneApp.ts). Nieuw, nalezen.
 */
const lines: Record<string, string> = {
  'AI helpt, maar maakt fouten. Check belangrijke dingen bij een mens.': 'AI te ajută, dar face greșeli. Verifică lucrurile importante cu un om.',
  'Afspraak is afspraak. Lukt het niet? Zeg het op tijd.': 'O înțelegere e o înțelegere. Nu reușești? Spune din timp.',
  'Allergie? Raad nooit. Vraag het na in de keuken.': 'Alergie? Nu ghici niciodată. Întreabă la bucătărie.',
  'Bedien een attractie alleen na instructie. Bij gevaar: stop hem, en meld het.': 'Folosește o atracție doar după instruire. Dacă e pericol: oprește-o și anunță.', // nieuw, nalezen
  'Beschermende spullen krijg je gratis van je werkgever.': 'Echipamentul de protecție îl primești gratuit de la angajator.',
  'Bewaar je diploma\'s en certificaten goed. Maak er ook een foto van.': 'Păstrează bine diplomele și certificatele. Fă-le și o poză.',
  'Bruto is vóór belasting. Netto krijg je op je rekening.': 'Salariul brut (bruto) este înainte de impozit. Salariul net (netto) îl primești în cont.',
  'De bedrijfsarts vertelt je baas niet wat je hebt.': 'Medicul firmei (bedrijfsarts) nu-i spune șefului ce problemă de sănătate ai.',
  'De wet geldt voor iedereen. Oneens met een besluit? Maak op tijd bezwaar.': 'Legea este pentru toți. Nu ești de acord cu o decizie? Fă contestație (bezwaar) la timp.',
  'Direct zeggen is hier normaal. Het gaat over het werk, niet over jou.': 'Aici e normal să spui lucrurile direct. E vorba despre muncă, nu despre tine.',
  'Discriminatie is verboden. Schrijf het op en meld het.': 'Discriminarea este interzisă. Scrie ce s-a întâmplat și raportează.',
  'Door de sluis, elke keer. Ziek of een wond? Meld het voor je begint.': 'Prin filtrul sanitar, de fiecare dată. Te-ai îmbolnăvit sau ai o rană? Anunță înainte să începi.', // nieuw, nalezen (AI-correctie 28 nov 2026)
  'Drink op tijd. Een bespoten kas ga je pas in als het mag.': 'Bea apă la timp. Într-o seră stropită cu pesticide intri doar când ai voie.',
  'Een brief van de Belastingdienst, UWV of de gemeente: altijd openmaken.': 'O scrisoare de la Belastingdienst, UWV sau primărie (gemeente): deschide-o mereu.',
  'Een cv is kort en eerlijk. Ook zorg en vrijwilligerswerk tellen.': 'Un CV este scurt și sincer. Contează și îngrijirea cuiva și voluntariatul.',
  'Een lint in de grond, een nest of een naald? Stop, en meld het.': 'O bandă în pământ, un cuib sau un ac? Oprește-te și anunță.', // nieuw, nalezen // nagelezen AI 28 nov
  'Een sollicitatiemail: onderwerp, nette groet, waarom jij, en je cv erbij.': 'Un e-mail pentru un job: subiect, salut politicos, de ce tu, și CV-ul atașat.',
  'Een ziek of gewond dier? Meld het meteen. Geef nooit zelf medicijnen.': 'Un animal bolnav sau rănit? Anunță imediat. Nu da niciodată singur medicamente.', // nieuw, nalezen
  'Eerst checken, dan pas doorsturen. Wie zegt het, en waar staat het nog meer?': 'Întâi verifici, abia apoi trimiți mai departe. Cine spune asta și unde mai scrie?',
  'Eerst de POK tekenen. Dan pas beginnen met je stage.': 'Întâi semnezi POK (contractul de practică). Abia apoi începi stagiul.',
  'Eerst een VOG en het register. Er kijkt of luistert altijd iemand mee.': 'Întâi certificatul de bună conduită (VOG) și înscrierea în registru (personenregister). Mereu te poate vedea sau auzi cineva.', // nieuw, nalezen (AI-correctie 28 nov 2026)
  'Eerst iets goeds. Dan rustig en concreet wat beter kan.': 'Întâi spui ceva bun. Apoi, calm și concret, ce se poate face mai bine.',
  'Eerst je vaste lasten. Dan een beetje sparen. Dan pas de rest.': 'Întâi plătești cheltuielile fixe. Apoi economisești puțin. Abia apoi restul.',
  'Eerst kijken, dan beginnen. Loop nooit onder een hangende last.': 'Întâi te uiți, apoi începi. Nu trece niciodată pe sub o încărcătură care atârnă.',
  'Eerst lezen, dan tekenen.': 'Întâi citești, apoi semnezi.',
  'Eerst lezen, vragen en klaarleggen. Dan pas beginnen.': 'Întâi citești, întrebi și pregătești totul. Abia apoi începi.',
  'Elke bezoeker meldt zich. Gegevens van collega\'s geef je niet zomaar.': 'Fiecare vizitator se înregistrează. Datele colegilor nu le dai oricui.', // nieuw, nalezen // nagelezen AI 28 nov
  'Extra werk? Eerst moet de klant ja zeggen.': 'Muncă în plus? Întâi clientul trebuie să spună da.',
  'Gaat het niet goed op stage? Praat erover: eerst op je werk, dan met school.': 'Nu merge bine la stagiu? Vorbește despre asta: întâi la locul de muncă, apoi cu școala.',
  'Gedetacheerd? Vraag je werkgever om je A1-verklaring.': 'Lucrezi aici prin detașare? Cere-i angajatorului formularul A1 (A1-verklaring).',
  'Gedronken of drugs gebruikt? Dan werk je niet.': 'Ai băut alcool sau ai luat droguri? Atunci nu lucrezi.',
  'Geen opleiding? Dan rijd je niet op de heftruck.': 'N-ai făcut cursul? Atunci nu conduci motostivuitorul.',
  'Geldzorgen? Vraag op tijd hulp. Hulp van de gemeente is gratis.': 'Ai probleme cu banii? Cere ajutor din timp. Ajutorul de la primărie (gemeente) este gratuit.',
  'Gevonden spullen geef je altijd af. Valt een gast je lastig? Zeg het.': 'Lucrurile găsite le predai mereu. Te deranjează un oaspete? Spune.', // nieuw, nalezen
  'Grijp nooit in een draaiende machine. Eerst moet hij stil.': 'Nu băga niciodată mâna într-un utilaj care merge. Întâi trebuie să se oprească de tot.',
  'Groet, wat je wilt, wanneer, en je naam. Lees het na voor je verstuurt.': 'Salutul, ce vrei, când, și numele tău. Citește din nou înainte să trimiți.',
  'Haast en een knop? Niet klikken. Ga zelf naar de echte app.': 'Grabă și un buton? Nu apăsa. Deschide tu aplicația adevărată.',
  'Helm en schoenen verplicht? Draag ze altijd, ook als niemand kijkt.': 'Casca și încălțămintea de protecție sunt obligatorii? Poartă-le mereu, chiar dacă nu se uită nimeni.',
  'Het gaat om hoe het voor jou voelt, niet om de grap.': 'Contează cum te simți tu, nu dacă a fost o glumă.',
  'Het oneens zijn mag. Zeg het rustig, met een reden.': 'Ai voie să nu fii de acord. Spune asta calm, cu un motiv.',
  'Hooguit 12 uur per dienst. Ben je jonger dan 18? Dan minder.': 'Cel mult 12 ore pe tură. Ai sub 18 ani? Atunci mai puțin.',
  'Iedereen heeft dezelfde rechten. Discriminatie mag niet, ook niet buiten je werk.': 'Toți oamenii au aceleași drepturi. Discriminarea este interzisă, și în afara muncii.',
  'Iets kapot? Meld het. Repareer alleen wat je geleerd hebt.': 'Ceva stricat? Anunță. Repară doar ce ai învățat să repari.', // nieuw, nalezen // nagelezen AI 28 nov
  'Jarig? Dan trakteer je zelf.': 'E ziua ta? Atunci tu le aduci colegilor ceva bun de mâncare.',
  'Je DigiD is alleen van jou. Geef hem aan niemand.': 'DigiD-ul tău este doar al tău. Nu-l da nimănui.',
  'Je paspoort en je bankpas geef je nooit af.': 'Pașaportul și cardul bancar nu le dai niciodată altcuiva.',
  'Je werk stopt? Check je laatste loon. Regel je huis en je zorgverzekering.': 'Ți se termină munca? Verifică ultimul salariu. Rezolvă locuința și asigurarea de sănătate (zorgverzekering).',
  'Je werktijd is: eindtijd min begintijd, min je pauze.': 'Timpul tău de lucru este: ora de final minus ora de început, minus pauza.',
  'Klaar? Ruim op en laat het nakijken. Zeg wat klaar is en wat niet.': 'Ai terminat? Fă ordine și cere să fie verificat. Spune ce e gata și ce nu.',
  'Loop nooit achter een wagen die achteruitrijdt. Zorg dat de chauffeur je ziet.': 'Nu merge niciodată în spatele unui vehicul care dă înapoi. Asigură-te că șoferul te vede.', // nieuw, nalezen // nagelezen AI 28 nov
  'Maaien of zagen? Draag je beschermende spullen, en houd mensen op afstand.': 'Cosești sau tai? Poartă echipamentul de protecție și ține oamenii la distanță.', // nieuw, nalezen // nagelezen AI 28 nov
  'Medicijnen alleen met toestemming op papier. Zorgen over een kind? Volg de meldcode.': 'Medicamente doar cu acord în scris. Îți faci griji pentru un copil? Urmează procedura (meldcode).', // nieuw, nalezen // nagelezen AI 28 nov
  'Meer dan 5,5 uur werken? Dan heb je recht op pauze.': 'Lucrezi mai mult de 5,5 ore? Atunci ai dreptul la pauză.',
  'Meld elk ongeluk, ook een klein ongeluk.': 'Raportează orice accident, chiar și unul mic.',
  'Meng nooit schoonmaakmiddelen. Lees eerst het etiket.': 'Nu amesteca niciodată produse de curățenie. Citește întâi eticheta.',
  'Mest geeft gevaarlijk gas. Ga nooit in een mestkelder of silo.': 'Gunoiul de grajd scoate gaz periculos. Nu intra niciodată în bazinul de dejecții (mestkelder) sau într-un siloz.', // nieuw, nalezen
  'Minder dan 4 dagen van tevoren opgeroepen? Je mag nee zeggen.': 'Te cheamă la muncă cu mai puțin de 4 zile înainte? Ai voie să spui nu.',
  'Na Entree: ga door naar niveau 2, of werk en leer tegelijk.': 'După Entree: continuă cu nivelul 2, sau lucrează și învață în același timp.',
  'Na een nachtdienst heb je recht op lange rust.': 'După o tură de noapte ai dreptul la o odihnă lungă.',
  'Nieuw werk? Geef het meteen door: aan de gemeente of UWV, en bij toeslagen.': 'Ai un loc de muncă nou? Anunță imediat: la primărie (gemeente) sau UWV, și la alocații (toeslagen).',
  'Of je mag stemmen, hangt af van de verkiezing en je nationaliteit. Vraag het de gemeente.': 'Dacă ai voie să votezi depinde de alegeri și de cetățenia ta. Întreabă la primărie (gemeente).',
  'Onbekend afval? Niet openmaken, niet ruiken. Grijp nooit in een pers.': 'Deșeu necunoscut? Nu-l deschide, nu-l mirosi. Nu băga niciodată mâna în presă.', // nieuw, nalezen // nagelezen AI 28 nov
  'Onder een auto? Alleen als hij goed vaststaat, op de brug of op bokken.': 'Sub o mașină? Doar dacă stă bine fixată, pe elevator sau pe capre.',
  'Online gekocht? Dan heb je meestal 14 dagen bedenktijd. Bewaar je bonnetje.': 'Ai cumpărat online? De obicei ai 14 zile să te răzgândești. Păstrează bonul.',
  'Onveilig? Zeg het meteen. Bij groot gevaar mag je stoppen.': 'Nu e sigur? Spune imediat. Dacă e un pericol mare, ai voie să te oprești.',
  'Ook bij stukloon krijg je minstens het minimumloon per uur.': 'Și la plata pe bucată (stukloon) primești cel puțin salariul minim pe oră.',
  'Op het werk zeg je meestal "jij", ook tegen de baas.': 'La muncă spui de obicei „jij” (tu), chiar și șefului.',
  'Oud naar voren, nieuw naar achteren. Houd de paden vrij.': 'Produsele vechi în față, cele noi în spate. Ține culoarele libere.',
  'Overwerk? Schrijf de uren op, met datum en tijd.': 'Ore suplimentare? Notează orele, cu data și ora.',
  'Pijn door je werk? Wacht niet. Zeg het op tijd.': 'Te doare ceva din cauza muncii? Nu aștepta. Spune din timp.',
  'Scheid je afval. Gevaarlijk afval nooit bij het gewone afval.': 'Sortează deșeurile. Deșeurile periculoase nu se pun niciodată la gunoiul obișnuit.',
  'Schone handen voor en na elke cliënt. Geen sieraden aan handen en polsen.': 'Mâini curate înainte și după fiecare client. Fără bijuterii pe mâini și la încheieturi.',
  'Schrijf je uren op. Check elke loonstrook.': 'Notează-ți orele. Verifică fiecare fluturaș de salariu (loonstrook).',
  'Slijpen, boren of zagen? Eerst je bril en gehoorbescherming op.': 'Lucrezi cu polizorul, bormașina sau fierăstrăul? Întâi pune ochelarii de protecție și protecția pentru urechi.',
  'Snap je het niet? Vraag het. Zeg terug wat je hebt begrepen.': 'Nu înțelegi? Întreabă. Repetă ce ai înțeles.',
  'Te hoog tempo? Vraag hoe de norm werkt. Sla je pauze niet over.': 'Ritmul e prea mare? Întreabă cum funcționează norma. Nu sări peste pauză.',
  'Te laat? Bel of app vóór je dienst begint.': 'Întârzii? Sună sau trimite un mesaj înainte să înceapă tura.',
  'Te moe om veilig te werken? Zeg het, vóór je begint.': 'Oboseala e prea mare ca să lucrezi în siguranță? Spune asta înainte să începi.',
  'Teken nooit iets over ontslag zonder advies.': 'Nu semna niciodată nimic despre concediere fără să ceri sfat.',
  'Tel slim: één laag, keer het aantal lagen. Meet af, en gok niet.': 'Numără inteligent: un strat, înmulțit cu numărul de straturi. Măsoară și nu ghici.',
  'Tijdelijk contract? Vraag op tijd of je mag blijven.': 'Contract temporar? Întreabă din timp dacă poți rămâne.',
  'Weet je de leeftijd niet zeker bij alcohol of tabak? Vraag altijd een ID.': 'Nu știi sigur vârsta cuiva, la alcool sau tutun? Cere mereu un act de identitate.',
  'Uit als het mag, dicht als het kan. Meld een lek meteen.': 'Oprește când ai voie, închide când se poate. Anunță imediat o scurgere.',
  'Uren keer uurloon is je bruto loon. Reken het na.': 'Orele înmulțite cu salariul pe oră fac salariul brut. Fă și tu calculul.',
  'Vakantiegeld is jouw recht: minstens 8 procent van je loon.': 'Banii de vacanță (vakantiegeld) sunt dreptul tău: cel puțin 8 la sută din salariu.',
  'Voor echt werk hoef jij zelf niet te betalen.': 'Pentru o muncă adevărată nu trebuie să plătești tu.',
  'Vraag vrij op tijd, en altijd op papier of in de app.': 'Cere liber din timp, și mereu în scris sau în aplicație.',
  'Vraag zelf om feedback. Vraag om een voorbeeld.': 'Cere tu feedback. Cere un exemplu.',
  'Vragen over kinderen, geloof of gezondheid hoef je niet te beantwoorden.': 'La întrebări despre copii, religie sau sănătate nu trebuie să răspunzi.',
  'WW meenemen? Vraag eerst het formulier U2 aan bij UWV.': 'Vrei să iei WW cu tine în altă țară? Cere întâi formularul U2 de la UWV.',
  'Wat je over cliënten weet, blijft op je werk.': 'Ce știi despre clienți rămâne la locul de muncă.',
  'Wat op papier staat, telt. Bewaar je contract goed.': 'Contează ce scrie pe hârtie. Păstrează bine contractul.',
  'Weet je het niet? Zeg het eerlijk, en haal iemand die het weet.': 'Nu știi? Spune sincer și cheamă pe cineva care știe.',
  'Weet wat je kunt en wat je wilt. Ga kijken voor je kiest.': 'Să știi ce poți face și ce vrei. Mergi să vezi înainte să alegi.',
  'Werk kwijt? Vraag binnen 1 week WW aan.': 'Ți-ai pierdut munca? Cere WW în cel mult 1 săptămână.',
  'Werk nooit aan iets onder stroom. Eerst moet de stroom eraf, door iemand die dat mag.': 'Nu lucra niciodată la ceva care e sub curent. Întâi trebuie oprit curentul, de cineva care are voie să facă asta.',
  'Werk schoon, koel goed, en zet de datum erop.': 'Lucrează curat, păstrează bine la rece și scrie data pe produs.',
  'Wissel nooit een ingrediënt. Schrijf op wat je echt meet.': 'Nu înlocui niciodată un ingredient. Notează ce măsori cu adevărat.', // nieuw, nalezen // nagelezen AI 28 nov
  'Wonen via het bureau? Check het keurmerk en je loonstrook.': 'Locuiești prin agenție? Verifică marca de calitate (keurmerk) și fluturașul de salariu (loonstrook).',
  'Zie je diefstal? Bel de politie. Fouilleer niemand, en gebruik geen grof geweld.': 'Vezi un furt? Sună la poliție. Nu percheziționa pe nimeni și nu folosi forță brutală.', // nieuw, nalezen // nagelezen AI 28 nov
  'Zie je inbraak of gevaar op je ronde? Ga niet alleen naar binnen. Meld het.': 'Vezi o spargere sau un pericol în timpul rundei? Nu intra fără un coleg. Anunță.', // nieuw, nalezen (AI-correctie 28 nov 2026)
  'Ziek en naar huis? Vraag het eerst, en blijf bereikbaar.': 'Te-ai îmbolnăvit și vrei să pleci acasă? Întreabă întâi și rămâi de găsit.',
  'Ziek? Bel zelf, vóór je dienst begint.': 'Te-ai îmbolnăvit? Sună tu, înainte să înceapă tura.',
  'Ziek? Je krijgt meestal minstens 70 procent van je loon.': 'Te-ai îmbolnăvit? De obicei primești cel puțin 70 la sută din salariu.',
  'Zwanger, een baby of een ziek kind? Vraag op tijd welk verlof je hebt.': 'Sarcină, un bebeluș sau un copil bolnav? Întreabă din timp ce concediu ai.',
  'Zzp betekent: geen loon als je ziek bent, en geen WW.': 'Zzp (lucru pe cont propriu) înseamnă: fără salariu când te îmbolnăvești, și fără WW.',
};
export default lines;
