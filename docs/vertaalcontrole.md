# Vertaalcontrole

Alle bestanden in `src/i18n/` zijn met AI gemaakt. Zet `reviewed: true` pas als een moedertaalspreker
het hele bestand heeft gecontroleerd. Hieronder de punten waar de vertaler zelf twijfelde.

## Kritische controle 15 december 2026: de nieuwe teksten sinds 28 november

Per taal leest een AI-lezer alle teksten met status `nieuw, nalezen` (±1.850 per taal, in 3 of 4 stukken).
Elke voorgestelde wijziging wordt daarna door een tweede, onafhankelijke AI-lezer goedgekeurd, verbeterd
of teruggestuurd. Gelezen teksten krijgen `// nieuw, nalezen // nagelezen AI 15 dec`; veranderde teksten
`// nieuw, nalezen (AI-correctie 15 dec 2026)`. Een moedertaalspreker moet ze nog steeds nalezen.
Fout en twijfel zijn per vorm geteld: een tekst met een man-, vrouw- en neutrale vorm telt tot drie keer.

| Taal | gelezen | voorgesteld | fout (A) | twijfel/stijl (B) | tweede lezer: goed / verbeterd / terug | doorgevoerd |
|---|---|---|---|---|---|---|
| Pools | 1.844 | 52 | 4 | 48 | 48 / 3 / 1 | 51 |
| Roemeens | 1.821 | 46 | 13 | 33 | 43 / 3 / 0 | 46 |
| Oekraïens | 1.858 | 46 | 17 | 29 | 44 / 2 / 0 | 46 |
| Frans | 1.822 | 60 | 6 | 54 | 57 / 3 / 0 | 60 |
| Arabisch | 1.875 | 113 | 36 | 77 | 112 / 1 / 0 | 113 |
| Turks | 1.815 | 34 | 6 | 26 | 31 / 1 / 2 | 32 |
| Bulgaars | 1.853 | 42 | 17 | 25 | 39 / 3 / 0 | 42 |
| Spaans | 1.905 | 49 | 10 | 39 | 47 / 2 / 0 | 49 |
| Portugees | 1.844 | 43 | 5 | 37 | 41 / 1 / 1 | 42 |
| Duits | 1.824 | 49 | 8 | 41 | 47 / 2 / 0 | 49 |
| Tigrinya | 1.822 | 138 | 50 | 87 | 135 / 3 / 0 | 137 |
| Perzisch | 1.868 | 60 | 8 | 52 | 60 / 0 / 0 | 60 |
| Dari | 1.916 | 84 | 22 | 58 | 79 / 1 / 4 | 80 |
| Somalisch | 2.012 | 57 | 9 | 47 | 51 / 5 / 1 | 56 |

### Pools

**Fout (A), verbeterd:**
- `be.c.bsn`, `be.c.bsn.w`: het Nederlandse woord *rijksregisternummer* was wegvertaald; het staat er nu weer (in `.w` met de Poolse uitleg erbij).
- `be.c.payslip.w`: *loonbrief* was wegvertaald als *pasek wypłaty*.
- `c.thatswhy.a`: *trzeba* (men moet) werd *musisz* (je moet), zoals in het Nederlands.

**Wat vaak terugkwam (B):**
- **Gelijke woorden:** doos = *karton* (niet *pudło*), het vak = *przegródka* (niet *lokalizacja*, dat is de locatie), hoogwerker = *podnośnik koszowy*, sector = *branża*, *pan/pani* zonder spaties.
- **Belgische rijen gelijkgetrokken met de Nederlandse:** `be.u.society`, `be.w.boete`, `be.c.aihelp.p`, `be.c.aiprivate.*` (*nazwisko*, niet *imię* = alleen voornaam), `be.c.accident.p` (*EHBO'er* stond onvertaald in de Poolse zin).
- **Onnodig onpersoonlijk** (*trzeba*, *odpowiada się*) teruggezet naar "jij" in `be.c.council.*`, `be.c.police.w`, `be.c.payslip.s`.
- **Betekenis scherper:** `w.op` (*skończyło się*, niet *skończony* = af), `w.verdwaald` (*zagubiony*), `w.oormerk` (bij een dier, geen oorbel), `c.complaint.a.why` (boze klant, geen slechte klant), `c.checkfirst` (*Nigdy* ontbrak), `s.dough.3` (dubbelzinnig).
- `kjn.u.basis.1-3`: *Potrafię* werd *Umiem*/*Rozumiem*, zoals alle andere "Ik kan"-zinnen.
- Teruggestuurd door de tweede lezer: `c.campsite.o2` (de oude tekst was goed).

**Vragen voor een moedertaalspreker** (niet veranderd):
- `s.haveandbe.3`: 'Ik ben nieuw' is 'Dopiero zaczynam' (ik begin pas): neutraal, maar de les gaat over 'ik ben'. Liever een man- en vrouwvorm 'Jestem nowy / Jestem nowa' met 'Dopiero zaczynam' als x-vorm?
- `c.onetofour.a`: 'Jest nas czterech' (ook c.onetofour.q 'Jest was trzech?', c.onetofour.a.why en c.fivetoeight.a 'Jest nas ośmiu') is de mannelijke vorm; s.ninetotwelve.3 en s.fourteen.3 gebruiken 'dziesięcioro / szesnaścioro'. Voor een vrouw klopt 'czterech' niet. Overal de verzamelvorm (troje, czworo, ośmioro)?
- `w.kantjes.lit`: De letterlijke uitleg 'zbiegać z tego małe brzegi' is in het Pools niet te volgen. Is 'obchodzić tylko brzeżki' duidelijker als letterlijke vertaling van 'de kantjes ervan aflopen'?
- `be.c.contract.s`: 'To nie działa' zeg je in het Pools vooral over een apparaat. Is 'To się nie sprawdza' natuurlijker voor een baas die zegt dat het niet werkt met jou?
- `c.yesterday.q` (x): De x-vorm 'Czemu cię wczoraj nie było?' vraagt 'waarom was je er niet', het Nederlands vraagt 'waar was je'. Goed genoeg als neutrale vorm, of is er een neutrale zin met 'gdzie'?
- `be.c.kids.b`: 'Your partner' is 'Twoja partnerka' (vrouw). Klopt voor de meeste lezers, maar het Engels is neutraal. Laten, of 'Twoja partnerka albo żona rodzi dziecko?' / een andere neutrale zin?
- `be.c.sick.w`: 'Zgłoszenie choroby osobiście' voor 'zelf ziek melden': leest 'osobiście' als 'zelf' of als 'ter plaatse, in persoon'? Eventueel 'samodzielnie'.
- `l.injury`: 'Hurt by your work' is 'Obrażenia w pracy'. Is 'Uraz w pracy' eenvoudiger (p.hurt x gebruikt 'Mam uraz')?
- `c.ebike.q`: Het Nederlands zegt 'Kun je deze band plakken?' (je), het Pools 'Może pan/pani załatać tę oponę?' (u), net als de andere talen. Bewust beleefd gelaten, of 'Możesz załatać tę oponę?' zoals bij c.evcar.q?
- `c.handsigns.b`: 'Ręka, która macha w twoją stronę' voor 'een hand die naar je toe wenkt': leest dat als wenken (kom hier), of als zwaaien/groeten? Beter 'Ręka, która cię przywołuje'?
- `be.w.oproepkracht`: 'deeltijds' is hier 'w niepełnym wymiarze' (ook in be.s.permit.3 en be.c.findwork.b); in het Nederlandse deel is 'parttime' 'na część etatu' (w.parttime, s.vacancy.2). Gelijktrekken naar het eenvoudigere 'na część etatu'?
- `s.lostfound.1` (x): De neutrale vorm 'W pokoju 108 znalazł się portfel' kan ook lezen als 'de (verloren) portemonnee is weer terecht'. Goed genoeg voor 'Ik heb een portemonnee gevonden', of beter 'W pokoju 108 leżał portfel'?
- `c.animalsafe.a`: 'szybko drapie' voor 'krabt snel' (= krabt al gauw): leest dat goed, of beter 'łatwo drapie'?
- `l.boiler`: De lestitel 'Piec gazowy' voor 'De cv-ketel' voegt 'gas' toe (het woord w.cvketel geeft beide: 'piec gazowy, kocioł centralnego ogrzewania'). Laten, of 'Kocioł centralnego ogrzewania'?
- `c.housecall.q`: De klant spreekt hier de leerling aan met 'pan/pani' in één vorm (ook c.boiler.q, c.ebike.q), terwijl c.knock.q daarvoor m/f/x-vormen heeft (pan / pani / 'Czy można…'). Ook hier m/f/x-vormen maken?
- `s.campsite.3`: 'Domek musi być pusty o dziesiątej' volgt het Nederlandse 'om tien uur'; het Engels zegt 'by ten'. Is 'do dziesiątej' duidelijker als uiterste tijd?
- `c.healthy.s` (m): 'Kolega daje ci tabletkę' (geeft) voor 'offers you a pill' (biedt aan), in alle drie de vormen: goed genoeg, of 'proponuje ci tabletkę'?
- `s.sick.3.past` (x): De neutrale vorm 'Lekarz jest już powiadomiony telefonicznie' is correct maar deftig voor 'Ik heb de dokter gebeld'. Is 'Był już telefon do lekarza' natuurlijker en eenvoudiger?
- `s.carpool.3.past` (x): 'Wysiadka była przy dworcu' voor 'Ik ben bij het station uitgestapt': 'wysiadka' is spreektaal. Goed genoeg als neutrale vorm, of beter bv. 'Wysiadam przy dworcu' (tegenwoordige tijd)?
- `be.c.review.s`: De 'mentor' in het bedrijf heet in be.c.placement.b 'mentor' en in be.c.review.b/.s/.w 'opiekun praktyki (w firmie)'. Eén woord kiezen, en welk?
- `be.c.placement.s`: 'Firma prosi cię, żeby zacząć jutro' is spreektaal (geen onderwerp bij 'zacząć'). Laten, of m/f/x-vormen maken zoals c.placement.s ('żebyś zaczął / zaczęła', x: 'Firma prosi o rozpoczęcie jutro')?
- `be.c.aiprivate.b`: De privacywet staat er als 'prawo o prywatności (GDPR)'. Polen kennen die als RODO. 'RODO' toevoegen, bv. '(GDPR, po polsku RODO)'?
- `be.c.police.b`: 'Wtedy możesz najpierw porozmawiać z adwokatem' voor 'you may talk to a lawyer first' (een recht): leest 'możesz' duidelijk als recht, of beter 'masz prawo najpierw porozmawiać z adwokatem'?
- `be.c.aihelp.w`: 'każdy pracownik zbiera wynagrodzenie urlopowe' voor 'builds up holiday pay': leest 'zbiera' als opbouwen, of als ontvangen? Beter 'każdy pracownik wypracowuje wynagrodzenie urlopowe'?
- `be.c.mychoice.o1`: 'Co dobrze robisz w domu, na przykład opiekę nad innymi' (ook in c.mychoice.o1): klinkt 'na przykład opiekę' natuurlijk, of beter 'na przykład opiekujesz się innymi'?
- `c.complaint`: De titel 'Skarga to nie atak na ciebie' (een klacht is geen aanval op jou) voor 'A complaint is not about you': goed zo, of dichter bij de bron 'Skarga nie dotyczy ciebie'?
- `c.complaint.b`: 'You do not have to solve it yourself' is 'Nie musisz rozwiązywać tego problemu' (zonder 'zelf', om sam/sama te vermijden). Goed genoeg, of 'Nie musisz rozwiązywać tego w pojedynkę'?

### Roemeens

**Fout (A), verbeterd in 13 teksten:** `be.c.bsn`, `be.c.bsn.w`, `be.c.payslip.w`, `be.c.kids.b`, `be.c.illness.w`, `be.c.backtowork.b`, `c.checkfirst`, `c.complaint.b`, `be.c.boundaries.o1`, `be.c.aiprivate.w`, `be.c.council`, `be.c.council.w`, `be.c.police.b`.

**Wat vaak terugkwam:**
- **Nederlandse woorden weggevallen** in titels en waarom-regels: `be.c.bsn`, `be.c.bsn.w` (*rijksregisternummer*), `be.c.payslip.w` (*loonbrief*), `be.c.boundaries.o1` (*preventieadviseur*), `be.c.council*` (*gemeente*).
- **'nu trebuie' voor 'hoeft niet'** kan in het Roemeens ook 'mag niet' betekenen; waar dat verwarrend is aangepast (`c.happened.b`, `c.complaint.b`), de rest als vraag.
- **'ajutor' zonder 'de șomaj'** las als 'hulp' in plaats van werkloosheidsuitkering (`be.c.ww.*`).
- Twee Belgische tips (`be.c.kids.b`, `be.c.ww.b`) kregen van de lezer de vaste slotzin erbij; die zet de app er zelf achter. Weer weggehaald, de echte verbetering is gebleven.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `c.upkeep.a`: 'Gresăm mașina' leest als 'we smeren de auto'. De hele upkeep-les (c.upkeep.q, c.upkeep.b, c.upkeep.p) zegt 'mașina'; overal 'utilajul' maken, zoals in s.clear.1?
- `w.hoogwerker`: 'o mașină cu un coș' kan als 'een auto met een bak' gelezen worden. Liever 'un utilaj cu un coș care te ridică'?
- `c.lift.o1`: 'Step' (opstapje) is 'un taburet' (kruk). Een kruk is geen veilig opstapje; is 'o scăriță' of 'o treaptă mobilă' beter?
- `c.arrive.a.why`: De regel is onpersoonlijk ('de ce a venit cineva ... e nou'), het Engels zegt 'you'. Liever 'Te întreabă de ce ai venit: răspunsul spune că abia ai început și că începi azi'?
- `be.c.gethelp.b`: De steden staan in het Roemeens (Anvers, Bruxelles, Liège); het Engels houdt Antwerpen, Brussel, Luik. Herkent de lezer in Vlaanderen 'Anvers', of liever 'Antwerpen (Anvers)'?
- `be.c.kids.b`: 'Angajatorul nu te poate concedia din acest motiv' voor 'may not fire you': duidelijk genoeg als verbod, of liever 'nu are voie să te concedieze'?
- `be.c.illness.b`: Ziektebriefje = 'adeverință medicală'. Is 'certificat medical' het gewonere woord voor het briefje van de dokter bij ziekte?
- `w.verslapen`: 'a dormi prea mult' (te veel slapen) voor zich verslapen, ook in s.because.2. Is 'a nu se trezi la timp' duidelijker?
- `s.pronouns.2`: 'Suntem colegi.' heeft geen 'Noi', terwijl de les over wij/zij gaat. 'Noi suntem colegi.' zoals in s.pronouns.1 en c.pronouns.a?
- `be.c.ww.w`: 'Demisia te poate costa ajutorul pentru o vreme': is 'ajutorul' hier duidelijk de uitkering, of liever 'ajutorul de șomaj'?
- `w.rand`: 'planșeu' voor vloer is een vakwoord. Is 'podea' of 'etaj' beter voor een lezer met weinig scholing?
- `be.s.backtowork.3`: 'crește treptat, încet' voor 'rustig opbouwen' (zelfde tekst als s.backtowork.3, al nagelezen): begrijpt een lezer dat het om het werk gaat, of is 'reia munca treptat, fără grabă' duidelijker? Zo ja, dan in beide rijen aanpassen.
- `c.roof.q`: 'Pot să urc pe acoperiș fără nimeni?' voor 'alleen het dak op' (ook 'fără nimeni' in c.roof.a.why): klinkt dit natuurlijk? De collega zegt het, niet de leerder, dus 'singur' kan hier ook; of 'fără un coleg' zoals in c.roof.a.
- `w.koffiekan`: 'cafetiera' voor de koffiekan (ook c.buffet.a en c.buffet.a.why): denkt een hotelmedewerker hierbij aan de kan waaruit je schenkt, of aan het koffiezetapparaat? Is 'termosul de cafea' of 'cana de cafea' gewoner?
- `w.polsbandje`: 'brățara (bilet)' is erg kort; is 'brățara de acces (biletul tău)' het gewone woord op festivals?
- `be.w.identiteitsbewijs`: Verblijfskaart = 'cartea de rezidență' (ook be.c.bsn.q). Hoe noemen Roemenen in België deze kaart: 'cartea de rezidență', 'permisul de ședere' of 'cardul de rezident'?
- `c.because.b`: 'nu trebuie să spui o poveste lungă' (ook 'Nu trebuie să ai totul' in c.vacancy.b en 'nu trebuie să-ți fie rușine' in c.oops.b) voor 'je hoeft niet': door de context duidelijk, of overal 'nu e nevoie să…' om de lezing 'je mag niet' te vermijden?
- `be.s.insurance.1`: 'Sunt membru al unei case de asigurări de sănătate' heeft geen aparte vrouwvorm. Is 'membru' voor een vrouw gewoon, of liever f 'Sunt membră…' / neutraal 'Sunt la o casă de asigurări de sănătate'?
- `w.meetlat`: 'rigla de înălțime' voor de meetlat bij een attractie: begrijpelijk, of zegt men 'panoul de înălțime' / 'măsura de înălțime'?
- `be.c.review.b`: Mentor heet hier 'îndrumătorul' (ook be.c.review.s/.w), in be.c.placement.b 'mentorul (mentor)'; placement coach is hier 'coordonatorul de stagiu', in be.c.placement.b/.o1 'coordonatorul de practică'. Zelfde les: overal één woord kiezen? Welke?
- `be.c.placement.p`: De stageovereenkomst heet hier 'contractul de stagiu', in .b/.s/.w 'acordul (stageovereenkomst)'. Gelijk maken ('acordul de stagiu'), of is 'contract de stagiu' juist het gewone woord?
- `be.c.feelwell` (m): 'Nu trebuie să faci totul singur' (ook .b 'Nu trebuie să duci povara', .w 'Nu trebuie să treci prin asta') voor 'je hoeft niet': kan ook gelezen worden als 'je mag niet'. Hier past dat bijna, maar liever 'Nu e nevoie să…' volgens de huisregel? En 'totul' staat niet in het Engels.
- `c.observing.b`: 'începutul unei escare' voor 'het begin van een doorligwond': kent een zorghulp met weinig scholing 'escară', of liever 'o rană de la stat mult în pat'?
- `c.housecall.b`: Bedrijfspas heet hier 'legitimația firmei', in c.athome.b 'cardul de firmă'. Eén term kiezen?
- `c.meat.b`: 'Când tai cu mâna' voor 'als je met de hand snijdt' kan lezen als 'als je met je hand snijdt'. Duidelijker: 'Când tai cu cuțitul'?
- `be.c.council.s`: Het Engels houdt 'gemeenteraad' (.s) en 'gemeente' (.o1, be.c.police.s) in het Nederlands; het Roemeens zegt alleen 'consiliul local' / 'primărie'. Ook hier het Nederlandse woord tussen haakjes, of is één keer per tip (tekst, titel, waarom) genoeg?
- `c.goodsin.o3`: Komma vóór 'și' bij korte keuzes (c.goodsin.o3, c.restock.o1, c.freezer.o1, c.handscanner.o1, be.c.details.o1; ook 'leag-o sus, și las-o' in c.roof.b): volgens de norm hoort daar geen komma. Overal weghalen, of laten (bewust ritme)?

### Oekraïens

**Fout (A), verbeterd in 13 teksten:** `w.alleenpersoneel`, `c.safetysigns.b`, `be.c.backtowork.b`, `be.c.ww.b`, `c.arrive.a.why`, `c.festival.a`, `c.evcar.a`, `c.police.b`, `c.boiler.b`, `c.boiler.w`, `c.evcar.b`, `c.evcar.w`, `be.c.login.s`.

**Wat vaak terugkwam:**
- **'mag' als 'може' (kan)** in veiligheidstips: `c.boiler.b/.w`, `c.evcar.b/.w` zijn nu 'має право', zoals de andere tips. Nog als 'можеш' in een paar rechtenteksten (vraag).
- **'itsme-code' werd 'itsme'** (`be.c.login.s`) en *gemeente* één keer 'громада' (`be.c.letters.b`).
- **Twee soorten apostrof** (’ en ʼ) door elkaar, soms in dezelfde les. Niet veranderd: één keuze maken, dan kan het automatisch.
- Huistermen gelijkgetrokken: pallet = 'піддон', THT = 'краще спожити до' (ook `c.fifo.b` moet nog mee).

**Vragen voor een moedertaalspreker** (niet veranderd):
- `w.oordoppen`: 'Беруші' komt uit het Russisch (берегите уши). Is dit voor de lezers het gewone woord, of liever 'затички для вух'?
- `c.unwell.p` (x): 'У відпустці в мене почалася хвороба' voor 'Ik ben ziek geworden op vakantie': natuurlijk genoeg, of liever 'У відпустці мені стало погано'?
- `c.shortlong.a` (x): 'Я вже після обіду' voor 'Ik heb al gegeten': klinkt dit natuurlijk, en is 'обід' niet te smal (het kan ook ontbijt of avondeten zijn)?
- `s.yesterday.3` (x): De nieuwe x-vorm 'Фото надіслано два дні тому' noemt geen 'ik' meer. Is dat goed, net als bij 'Коридор помито'?
- `c.yesterday.q` (x): 'Чому тебе вчора не було?' vraagt 'waarom' en niet 'waar' (Waar was je gisteren?). Is er een neutrale vraag met 'де' die natuurlijk klinkt?
- `s.pronouns.1`: De naam staat in Latijns schrift ('Я Jada'). Elders staan namen buiten Nederlandse citaten in het Cyrillisch. Moet dit 'Джада' of 'Яда' worden?
- `be.c.contract.s`: 'Завтра можеш не приходити' voor 'Stop morgen maar': is duidelijk dat de baas hier ontslag bedoelt, of liever 'Завтра ти вже не працюєш'?
- `be.c.contract.o2`: Foute keuze 'керівник може звільнити тебе одразу' (may): 'може' of 'має право'? Zelfde vraag als bij c.council.o3.
- `be.c.housing.w`: 'скільки ти ще можеш жити там' en be.c.jobends.w 'як довго ти можеш жити там' voor 'how long you may stay': 'можеш' of 'маєш право'?
- `be.c.findwork.b`: 'роботодавець повідомляє про тебе соціальне страхування: це Dimona': klinkt dit natuurlijk, of liever 'реєструє тебе в системі соціального страхування'?
- `be.c.bsn`: Het Engels houdt 'rijksregisternummer' en 'loonbrief' in het Nederlands; hier en in be.c.bsn.w en be.c.payslip.w staat alleen 'номер національного реєстру' / 'розрахунковий лист' (ook in de andere talen). Bewust zo laten, of het Nederlandse woord erbij zetten?
- `s.askwhy.2`: 'Бланк' voor formulier, terwijl c.forms.b 'форма' gebruikt. Eén woord kiezen?
- `w.onveilig`: 'Не безпечний' (los geschreven) voor 'onveilig', om het verschil met 'небезпечний' (gevaarlijk) te houden: begrijpt de lezer dat, of is 'небезпечний' gewoon beter?
- `s.body.3` (x): 'У мене було падіння на руку' klinkt als een vertaalmachine. Welke neutrale zin (zonder впав/впала) zegt een moedertaalspreker hier?
- `c.cv.a`: 'Я маю рекомендацію від попереднього начальника' leest als 'ik heb een aanbevelingsbrief'; het Nederlands zegt dat de baas zelf de referentie is. Is 'Так, рекомендацію може дати мій попередній начальник' beter?
- `c.paint.a`: 'кисть' voor kwast (ook w.kwast, c.paint.q): wordt dat als russisme gevoeld? Is 'широкий пензель' of 'щітка' beter?
- `w.harnas`: 'страхувальна обв’язка' (ook s.roof.1, c.roof.a, c.roof.a.why): gangbaar op de bouw, of liever 'страхувальна привʼязь' / 'страхувальний пояс'?
- `c.kennel.a`: Diernamen Max, Bello en Luna staan in Latijns schrift (ook c.sickanimal.q, s.petowner.1, c.petowner.q), terwijl Сем en Марк in het Cyrillisch staan. Макс, Белло, Луна?
- `w.gevaarlijkestoffen`: 'gevaarlijke stoffen' is 'небезпечні вантажі' in l.freezer, w.gevaarlijkestoffen en c.freezer.q, maar 'небезпечних речовин' in w.veiligheidskast. Eén term kiezen: 'небезпечні речовини' overal?
- `c.roof.a`: 'ти ніколи не йдеш на дах наодинці': leest dit als een regel, of is de gebiedende wijs duidelijker ('ніколи не йди на дах наодинці')? En 'наодинці' of 'поодинці' voor 'zonder collega'?
- `s.campsite.3`: 'має бути звільнений о десятій': het Engels zegt 'by ten'. Is 'до десятої' duidelijker als uiterste tijd?
- `c.apk.a`: 'Протектор шин занизький': natuurlijk, of zegt een monteur 'Протектор шин надто стертий'?
- `s.linen.3`: 'Сушильна машина закінчила.' zonder lijdend voorwerp: natuurlijk, of 'закінчила роботу'?
- `be.s.placement.3`: "Договір про практику ще не підписаний" is een lijdende vorm; het Engels zegt "ik heb niet getekend". Liever m/f/x-vormen ("Я ще не підписав / підписала …", x: deze zin)?
- `c.handsigns.b`: "Рука, яка махає до тебе" voor een hand die wenkt (kom hier): leest dat als wenken, of als zwaaien/groeten? Beter "Рука, яка кличе тебе до себе"?
- `c.body.p` (x): "У мене було падіння" voor "Ik ben gevallen": natuurlijk genoeg als neutrale vorm, of is er iets beters?
- `c.phish.p` (x): De neutrale vorm "Моя помилка: натиснуто на підозріле посилання" voegt "mijn fout" toe, die niet in het Nederlands staat. Is er een neutrale zin zonder die toevoeging?
- `c.firstaid.b`: "У тебе є курс першої допомоги?" voor "Heb je een EHBO-cursus (gedaan)?": natuurlijk, of beter "Маєш сертифікат першої допомоги?"
- `c.review.b` (m): "що виходить добре, а що можна краще" (ook f en x) mist een werkwoord; beter "а що можна зробити краще"?
- `c.petowner.b`: "Щось впало тобі в око" (ook c.petowner.s x "Тобі впало в око"): duidelijk voor een lezer met weinig school, of letterlijk opgevat? Eenvoudiger "Помічаєш щось, наприклад …"?
- `be.c.illness.a`: "Я краще не казатиму" voor "Dat zeg ik liever niet": natuurlijk, of liever "Я б не хотів / хотіла про це казати" (dan m/f/x)?
- `s.bike.1.past` (x): 'Дорога на роботу була на велосипеді.' klinkt stijf. Is er een natuurlijkere neutrale vorm, bv. 'На роботу — на велосипеді.'?
- `c.linen.o1`: 'пройди двічі' voor 'twee keer gaan (twee ritten)': duidelijk, of beter 'сходи двічі' / 'зроби два заходи' (zoals in c.linen.w)?
- `be.c.join.p`: 'Можна говорити трохи повільніше?' kan ook lezen als 'mag ik langzamer praten?'. Beter 'Чи не могли б ви говорити трохи повільніше?' (zoals c.campsite.p)?
- `c.apk.w`: 'перевіряє, що авто безпечне' (ook be.c.apk.w): natuurlijk, of beter 'перевіряє, чи безпечне авто'?
- `be.c.neighbours.b`: 'будинок громади' voor buurthuis/community centre: leest dit niet als gemeentehuis, nu gemeente in BE = громада?

### Frans

**Fout (A), verbeterd in 6 teksten:** `c.haveandbe.a`, `c.vowels.a.why`, `be.c.bsn`, `be.c.bsn.w`, `be.c.payslip.w`, `be.c.letters.w`.

**Wat vaak terugkwam:**
- **Weinig echte fouten;** wel *rijksregisternummer* en *loonbrief* weggevertaald in Belgische tips (`be.c.bsn`, `be.c.bsn.w`, `be.c.payslip.w`).
- **Bezwaar maken** stond als 'faire une réclamation' (= klacht): nu 'contester la décision' (`c.police.b`, `be.c.police.p`).
- **Baas = 'patron'** (4 keer stond 'chef'); mannelijke vormen in één-vorm-teksten ('sûr', 'poli', 'désolé') neutraal gemaakt.
- Uitleg tussen haakjes aangevuld bij moeilijke woordkaarten (`w.linnenkamer`, `w.meetlat`, `w.overschoen` e.a.).

**Vragen voor een moedertaalspreker** (niet veranderd):
- `be.c.findwork.b`: 'may not' is hier 'ne peut pas te demander d’argent' (ook be.c.newjob.w 'ne peut pas te faire payer', be.c.kids.b 'ne peut pas te licencier', be.c.illness.b). Leest dat duidelijk als verbod, of is 'n’a pas le droit de' (zoals in be.c.accident.w) beter?
- `w.verbodentoegang`: 'tu ne peux pas entrer' voor 'you may not go in' (en w.alleenpersoneel 'peuvent entrer'): duidelijk genoeg als verbod, of liever 'tu n’as pas le droit d’entrer'?
- `be.c.leave.b`: Dubbelvormen in één zin: 'Nouveau ou nouvelle au travail ?' en in be.c.jobends.b 'employé ou employée', 'Ouvrier ou ouvrière', 'assuré ou assurée' (2x). Zo laten, of neutraal herschrijven (bv. 'Tu viens de commencer ?', 'ta mutuelle t’assure')?
- `c.height.o1`: Keuzes staan soms in de gebiedende wijs ('Demande…', c.lift, be.c.findwork) en soms beschrijvend ('Tu demandes…', c.height.o1-3, be.c.bsn.o1-3, be.c.housing.o1-3, be.c.payslip.o1-3, be.c.letters.o1-3, be.c.backtowork.o1-3). Gelijktrekken naar de gebiedende wijs?
- `be.c.permit.b`: 'Do they ask you to work as self-employed' is 'On te demande de travailler comme indépendant': het Engels bedoelt de werkgever. Is 'on' goed, of liever 'Ton employeur te demande…'?
- `be.c.kids.b`: 'de la RVA (ONEM)' en in be.c.ww.b 'à la RVA': welk lidwoord krijgt de Nederlandse afkorting RVA in het Frans (la RVA / le RVA)?
- `s.healthy.1` (x): De neutrale vorm 'Aujourd’hui, je ressens une grande fatigue' is vrij deftig; is 'Aujourd’hui, je n’ai plus d’énergie' (zoals s.thatswhy.3) gewoner?
- `s.ninetotwelve.1`: 'Om twaalf uur' is 'À midi' (ook c.breaks.a). Goed Frans, maar in de les over de getallen 9-12 ziet de leerder zo geen 'douze'. Liever 'À douze heures'?
- `s.lastday.2`: 'Merci pour le bon moment passé à travailler ensemble' voor 'Bedankt voor de fijne samenwerking': natuurlijk, of liever 'Merci pour cette bonne collaboration'?
- `w.bijnaongeluk`: 'le presque-accident': begrijpelijk, maar de gangbare term is 'presqu’accident' of 'quasi-accident'. Aanpassen (ook s.nearmiss.3, c.nearmiss.b/.p)?
- `w.mand`: 'être démasqué' voor 'door de mand vallen': kent de lezer dat woord, of is 'être découvert' beter?
- `s.photo.1`: 'de beschadiging' is in de zin 'le dégât', op de woordkaart (w.beschadiging) 'l’endroit abîmé, le dommage'. Eén woord kiezen?
- `w.jij`: Na de wijziging staat er 'tu, toi (en néerlandais aussi : je)'. Moeten w.wij '(aussi : we)' en w.ze '(aussi : ze)' dezelfde vorm krijgen?
- `w.goedgekeurd`: 'la voiture est en ordre' / 'n’est pas en ordre' klinkt Belgisch; deze rij is niet alleen voor België. Beter 'en bon état' of gewoon 'OK' (zoals het Engels)? Geldt ook voor w.afgekeurd.
- `be.w.uwv`: 'la RVA (ONEM : ...)': is het lidwoord 'la' goed, of zegt een Franstalige 'le RVA' / 'l’ONEM' (het Office)?
- `c.boiler.q`: 'Ma chaudière affiche une panne' voor 'geeft een storing': natuurlijk genoeg, of liever 'affiche un défaut' / 'affiche une erreur'?
- `c.festival.a`: 'Ce n’est pas à moi de décider' voor 'Dat mag ik niet beslissen' (I am not allowed): goed genoeg, of liever 'Je n’ai pas le droit de décider ça' om het 'mag niet' te behouden?
- `s.housecall.3`: 'Je peux pousser les meubles un moment ?' leest als 'even duwen'. Beter 'Je peux mettre les meubles sur le côté un moment ?'
- `be.c.police.b`: Bezwaar maken staat hier als 'répondre par écrit' (het Engels zegt 'react'). Elders is de vaste keuze 'contester'. Gelijktrekken naar 'tu peux la contester par écrit'?
- `s.carpool.3.past` (x): x-vorm 'J’ai quitté la voiture à la gare': klinkt dit natuurlijk voor 'ik ben bij het station uitgestapt', of leest het als 'ik heb de auto bij het station achtergelaten'?
- `c.feeding`: 'à chaque ronde' voor een ronde in de stal: is 'à chaque tournée' natuurlijker op een boerderij?
- `be.c.council.b`: 'tu t’inscris comme électeur' (ook be.c.council.w) is mannelijk in een tekst met één vorm. Laten als algemene term, of 'sur la liste électorale'?
- `c.themepark.b`: 'À une attraction, la sécurité passe avant…': is 'Sur une attraction' of 'Dans une attraction' natuurlijker?

### Arabisch

**Fout (A), verbeterd in 19 teksten:** `be.c.bsn`, `be.c.newjob.w`, `w.geen`, `c.farmhygiene.a.why`, `be.c.join.q`, `c.police.s`, `c.petowner.b`, `c.roof`, `c.evcar.b`, `c.meat.b`, `c.restock.b`, `c.handscanner.b`, `c.handscanner.p`, `c.freezer.w`, `be.c.respect.b`, `be.c.boundaries.b`, `be.c.feelwell.o1`, `be.c.checkout.b`, `ui.moreDutchLetters`.

**Wat vaak terugkwam:**
- **'Nooit' zonder echte ontkenning** ('أبداً بأصابعك' leest niet als 'nooit met je vingers'): `c.roof`, `c.meat.b`, `c.handscanner.b`. Veiligheidstips, dus belangrijk.
- **'mag' als 'kan'** (يمكن) in regels: `c.evcar.b`, `c.farmhygiene.a.why`; en `c.meat.b` 'مِدفع' las als 'kanon'.
- **Onpersoonlijke vormen** waar het Engels 'je' zegt, in Belgische tips (`be.c.respect.b`, `be.c.boundaries.b`, `be.c.checkout.b`) en drie x-vormen waar de opdracht helemaal wegviel (`c.howwasit.b`, `c.repairs.b`, `c.foreignbody.b`).
- De hoge telling komt deels doordat één tekst drie vormen heeft (man, vrouw, neutraal): 36 fouten zitten in 19 teksten.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `c.inspection.b` (x): "You may tell them the truth" staat als "قول الحقيقة لهم ممكن" (het is mogelijk). Is dat duidelijk genoeg als toestemming/recht, of beter "قول الحقيقة لهم حقّ" zoals "التوقّف حق" in c.debt.b?
- `c.yesterday.q` (x): "Waar was je gisteren?" staat in x als "ما سبب الغياب أمس؟" (wat was de reden van de afwezigheid). Dat is een andere vraag dan de Nederlandse zin. Accepteren, of "أين كنت أمس؟" zonder klinkertekens?
- `be.c.accident.b` (m): In de m- en f-vorm staat "يجب إخبار المشرف" (de leidinggevende moet ingelicht worden) waar het Engels "Tell your supervisor" zegt; alleen de slotzin spreekt de lezer aan. Liever direct aanspreken ("أخبر مشرفك" / "أخبري مشرفكِ")? Zelfde in be.c.bsn.b, be.c.housing.b, be.c.payslip.b.
- `be.c.illness.b`: "a control doctor to check that you are sick" staat als "للتأكد من أن العمل غير ممكن" (controleren dat werken niet kan). Klopt dat inhoudelijk genoeg, of liever "للتأكد من المرض"?
- `s.haveandbe.3`: "Ik ben nieuw" staat als "بدأتُ العمل للتوّ" (ik ben net begonnen), om جديد/جديدة te vermijden in een rij met één vorm. Is dat duidelijk genoeg als uitleg van "nieuw"?
- `c.picking.a`: "الممر ثلاثة، الخانة اثنا عشر": natuurlijk genoeg, of beter "الممر رقم ثلاثة، الخانة رقم اثني عشر"?
- `s.facing.1`: 'Doe eerst het koelvak en dan de rest' (opdracht aan jou) staat als 'نبدأ برفّ التبريد…' (wij beginnen). Goed zo als zachte opdracht, of liever m/f/x-vormen met een gebiedende wijs, zoals s.facing.2?
- `s.freezer.1` (x): De x-vorm vraagt 'Waar is de noodknop in de vriescel?' in plaats van 'Weet je waar … zit?'. Is er een natuurlijke neutrale zin die de vraag 'weet je' houdt (bv. 'هل مكان زرّ الطوارئ في غرفة التجميد معروف؟')?
- `c.roof.q`: 'Mag ik …?' staat weer overal als 'هل يمكنني …؟' (ook s.athome.1, c.animalsafe.q, s.housecall.3, c.festival.q, c.themepark.q, s.handscanner.2, c.farmhygiene.q, be.s.kids.2, be.c.bsn.q). Bij veiligheid (alleen het dak op) liever 'هل يُسمح لي …؟'? Dit is de open vraag van 22 november.
- `s.greetvisitor.1`: De u-vorm wisselt: in 'Klanten helpen' staat ـك (مساعدتك, يمكنك, شكواك), in hotel, recreatie en 'Bij de klant' staat حضرتك (s.petowner.1, c.knock.q, s.campsite.2, c.housecall.q). Eén vorm kiezen?
- `s.themepark.1`: 'حتى تسمع حضرتك صوت طقّة': het werkwoord is mannelijk terwijl حضرتك neutraal bedoeld is. Beter 'حتى يُسمَع صوت طقّة'?
- `c.hedge.a`: 'Tot het touw, niet lager' staat als 'حتى الخطّ، ليس أقلّ' (tot de lijn, niet minder). Is 'الخيط' (het touwtje) en 'ليس أدنى' duidelijker?
- `w.schakelen.lit`: 'يبدّل الغيار' voor 'schakelen (versnelling)': الغيار is Levantijns; begrijpt iedereen dat, of beter 'يغيّر السرعة (في السيارة)'?
- `w.riem`: 'الرسن' (ook in c.kennel.a en c.kennel.a.why) is eigenlijk het halster van een paard. Is voor een hondenriem alleen 'المقود' of 'حبل الكلب' beter?
- `c.evcar.a` (m): De naam staat hier in Arabisch schrift (مارك), terwijl Lisa, Max, Bello en Luna in Latijns schrift staan (elders ook سارة en Mark door elkaar). Eén schrijfwijze voor namen kiezen?
- `be.s.contract.3`: 'تحت أي لجنة مشتركة أكون؟' is letterlijk 'onder welk comité ben ik'. Natuurlijker 'أي لجنة مشتركة أتبع؟'?
- `w.kilometerstand`: 'عدّاد الكيلومترات' is de teller zelf; in s.carready.3 schrijf je 'de teller' op de werkorder. Beter 'قراءة عدّاد الكيلومترات' (de stand)?
- `c.complaint.b` (m): 'Then you may walk away' staat als 'يمكنك أن تبتعد' (je kunt), in x als 'يجوز'. Bij scheldende of dreigende klanten gaat het om een recht: liever 'يحقّ لك أن تبتعد'? Zelfde in c.askwhy.b ('يمكنك أن تسأل') en c.order.b.
- `c.lastday.b` (m): 'You may need a reference later' staat als 'مرجع'. Begrijpt een lezer met weinig school dat als een referentie van de werkgever, of is 'توصية' (aanbeveling) duidelijker?
- `c.athome` (x): De x-titel zegt 'نحن ضيوف' (wij zijn gasten) voor 'you are a guest'. Goed als neutrale vorm, of liever 'العامل ضيف' zoals in c.complaint.b x?
- `c.foreignbody.b` (m): 'Work floor' staat hier als 'أرض العمل', elders als 'مكان العمل' (c.yesterday.s, c.putdown.b). Leest 'أرض العمل' als 'de vloer' (grond)? Gelijktrekken naar 'مكان العمل' of 'قاعة الإنتاج'?
- `c.evacuation.b` (m): 'Meet the fire brigade' staat als 'استقبل الإطفاء'. Is 'رجال الإطفاء' duidelijker voor de mensen van de brandweer?
- `c.mowing.b` (m): 'Keep other people far away' staat als 'أبعِد الناس الآخرين عنك كثيراً'. Klinkt 'كثيراً' hier natuurlijk, of beter 'أبقِ الناس الآخرين بعيدين عنك'? (x: 'يبقون بعيدين كثيراً')
- `c.donetoday.w`: 'For you and for your team' staat als 'للشخص نفسه وللفريق كله' (voor de persoon zelf). Mag dit 'لك ولفريقك' worden (ـك is in schrift neutraal), of blijft de onpersoonlijke stijl van de waarom-regels?
- `s.carready.1` (m): Hier staat ook "الدوّاسات" voor vloermatten (in c.ebike.b = pedalen). In de Golf is dat gewoon, elders niet. Overal "سجّادات الأرضية"?
- `be.c.aiprivate.s`: "المطلوب أن يكتب روبوت دردشة…" leest als een opdracht van de baas, terwijl het Engels zegt "You want". Is een neutrale zin als "تريد أن…" (dan mannelijk) of iets anders beter?
- `c.housecall.w`: Waarom-zinnen zonder m/f-vorm verbergen "you" met een lijdende vorm of "الشخص" (ook c.roof.w, c.sickanimal.w, c.petowner.w, c.linen.w, be.c.task.b), terwijl andere rijen gewoon "ـك" gebruiken. Ook hier "ـك/أنت" gebruiken?
- `be.c.checkout.b` (x): De x-slotzin is "السؤال عند المشرف عن القواعد في مكان العمل." en niet de vaste zin "السؤال عن قواعد مكان العمل يكون عند المشرف." Moet die gelijk zijn?
- `ui.moreDutchLibrary` (f): De f-vorm maakt van "a language buddy" een vrouwelijke partner ("شريكة لغة"). Bewust (cultureel passend) of liever neutraal "شريك لغة"?
- `be.c.respect.o1` (m): In BE-tips staan de keuzes als gebiedende wijs per m/f (ook be.c.boundaries.o1, be.c.feelwell.o1), in NL-tips als masdar. Verraadt dat het goede antwoord als de andere keuzes masdar zijn?
- `ui.moreDutchLetters` (m): "الرسائل الصعبة" kan ook sms-berichten betekenen; w.brief is "الرسالة (بالبريد)". Hier "الرسائل الورقية الصعبة" schrijven?

### Turks

**Fout (A), verbeterd in 6 teksten:**
- `w.ikmag`: 'izinliyim' betekent in het Turks meestal 'ik heb vrij / ik ben met verlof', niet 'ik mag'.
- `be.c.bsn`: Het Engels houdt 'rijksregisternummer' in het Nederlands; de titel vertaalde het weg.
- `be.c.bsn.w`: Het Engels noemt 'rijksregisternummer' in het Nederlands; nu staat het Nederlandse woord erbij, zoals in be.c.bsn.b.
- `be.c.payslip.w`: Het Engels houdt 'loonbrief' in het Nederlands (zoals de rest van de tip); de vertaling maakte er 'maaş bordrosu' van.
- `c.arrive.a.why`: 'gelindiğini' is onpersoonlijk en verbergt dat het om 'jij' gaat.
- `c.dough.w`: "kolunu" leest als 'je arm'; de mouw (sleeve) ging verloren, zoals eerder bij c.atmachine.b.

**Teruggestuurd door de tweede lezer** (oude tekst blijft):
- `c.animalsafe.a.why`: De vraagsteller vraagt of hij/zij zelf de kat mag aaien; de 3e persoon (sevemeyeceği) klopt, 'sevemeyeceğin' zou de leerder bedoelen.
- `c.evcar.a`: 'Bunu sadece Mark yapabilir' is natuurlijk en drukt na 'yetkili değilim' al toestemming uit; de nieuwe zin herhaalt 'yetkili' zonder duidelijke winst.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `w.oordoppen`: 'kulaklı mavi yuvarlak bir işaret der ki: burada tak': natuurlijk? 'kulaklı' kan ook 'met koptelefoon' lezen; beter 'kulak resmi olan mavi yuvarlak işaret: burada tak demek'?
- `s.twenty.1`: 'Yirmi, ondan fazladır': kan 'ondan' als 'dan hem/het' gelezen worden door een beginnende lezer? Beter 'Yirmi, on sayısından fazladır' of '20, 10’dan fazladır'?
- `be.c.permit.w`: 'Uyum programı da bir görevdir' voor 'Your integration is a duty too': is 'görev' duidelijk genoeg als verplichting, of beter 'zorunluluk / yükümlülük'?
- `w.pijl`: 'ok' (pijl) kan door een leerder als het leenwoord 'OK' gelezen worden. Is 'ok (yön oku)' duidelijker?
- `c.because.a.why`: '...: geç kalacağını ve sebebini söylemek.' eindigt met een infinitief en leest als opdracht. Beter 'geç kalacaksın, bir de sebebi.' zoals de andere waarom-regels?
- `w.rechtdoor`: 'dümdüz' voor 'rechtdoor' bij de weg wijzen: natuurlijk, of liever 'düz, dosdoğru'?
- `c.festival.a.why`: 'Yine de girmek isteniyor' (en c.dough.a.why 'Bir tepsiyi almak isteniyor'): natuurlijk, of beter 'girip giremeyeceği soruluyor'?
- `s.milking.3`: 'tanka konamaz' voor 'mag niet in de tank': duidelijk als verbod, of beter 'tanka konmamalı'?
- `s.themepark.3`: 'Araç tamamen durana kadar oturun' voor 'blijf zitten': duidelijk genoeg, of 'yerinizden kalkmayın'?
- `s.themepark.2`: 'daha çok küçüksün' kan ook als 'veel kleiner' gelezen worden; beter 'henüz çok küçüksün'?
- `l.kennel`: 'kulübeler' voor kennels (hondenpension): gangbaar, of 'köpek barınakları / bölmeler'?
- `c.carready.a`: 'Koruyucu kılıfları çıkarıyorum hâlâ.': natuurlijk, of 'Sadece koruyucu kılıfları çıkarmam kaldı.'?
- `kjn.u.basis.2`: "neyim olduğunu" kan ook 'wat er met mij is' betekenen. Duidelijker: "nelerim olduğunu" of "nelere sahip olduğumu"?
- `c.evcar.b`: "akü" voor de hoogspanningsaccu van een elektrische auto: gangbaar in een Turkse garage, of liever "batarya" (zoals bij c.ebike)?
- `c.handscanner.b`: "hemen OK’e basma" voor 'do not just press OK': klopt 'hemen' (meteen), of beter "öylece OK’e basma"?
- `ui.sectorRecreation`: "Otel ve eğlence" voor 'Hotel en recreatie' (campings, vakantieparken): past 'eğlence', of beter "Otel ve tatil" / "Otel ve rekreasyon"?
- `c.meat.b`: "çelik eldiven" (tip en lestitel) naast "çelik örgü eldiven" (w.malienhandschoen): mag de korte vorm blijven of overal "çelik örgü eldiven"?

### Bulgaars

**Fout (A), verbeterd in 15 teksten:**
- `c.arrive.a.why`: Het Engels zegt "you"; de vertaling sprak over "iemand" / "hij" (derde persoon) en had een puntkomma.
- `c.donetoday.a.why`: Lijdende vorm ("wat er nog gedaan is") verbergt "you": nu "wat je nog deed" (aorist, genderneutraal).
- `c.happened.a.why`: Lijdende vorm ("is al gemeld") verbergt dat jij het meldde; nu 2e persoon, genderneutraal.
- `c.yesterday.a.why`: Alleen zelfstandige naamwoorden ("ziekte, en telefoontje") zonder "you"; nu "je belde om zeven", neutraal zoals de x-vorm "Бях в болничен".
- `be.c.bsn`: Het Engels gebruikt het Nederlandse woord rijksregisternummer; de titel had het weggelaten (in de tekst staat het wel).
- `be.c.bsn.w`: Het Nederlandse woord rijksregisternummer uit het Engels was weggevallen; nu tussen haakjes zoals in be.c.bsn.b.
- `be.c.payslip.w`: Het Engels zegt loonbrief (Nederlands); de vertaling liet het weg, terwijl titel en situatie "loonbrief" houden.
- `c.festival.a`: Het Engels zegt "not allowed" (mag niet); "не мога" is "kan niet", zoals in eerdere rondes "нямам право".
- `c.sickanimal.a.why`: Het Engels zegt "what you saw"; de vertaling verborg "je" achter een onpersoonlijke en lijdende vorm (aorist is genderneutraal).
- `c.handscanner.a.why`: Het Engels zegt "what you skipped"; de lijdende vorm verborg wie het oversloeg (aorist is genderneutraal).
- `c.thatswhy.b` (x): x-vorm gebruikt een lijdende vorm ('wat er gedaan is'), terwijl de tip juist zegt dat jij vertelt wat jij deed; de aoristus is genderneutraal.
- `c.police.b` (m): 'You may ask for a lawyer' is een recht: volgens de eerdere bg-besluiten 'имаш право', niet 'можеш' (kan).
- `c.police.b` (f): 'You may ask for a lawyer' is een recht: volgens de eerdere bg-besluiten 'имаш право', niet 'можеш' (kan).
- `c.police.b` (x): 'You may ask for a lawyer' is een recht: volgens de eerdere bg-besluiten 'имаш право', niet 'можеш' (kan).
- `be.c.police.w`: Het Engels zegt 'you react' en 'can give you'; de vertaling was onpersoonlijk ('er wordt geantwoord') en verborg wie het moet doen.
- `be.c.login.s`: 'itsme code' werd alleen 'jouw itsme' (bekend patroon: het gaat om de code, zoals in be.c.bsn 'кода ти за itsme').
- `kjn.u.basis.3`: 'may' (mag) stond als 'мога' (kan); toestemming moet anders klinken dan kunnen.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `w.bijnaongeluk`: "почти злополука" (ook in s.nearmiss.3, c.nearmiss.b, c.nearmiss.p) is letterlijk uit het Engels; in c.unsafe.b is het eerder omschreven. Natuurlijk genoeg, of overal "инцидент без пострадали" / "на косъм от злополука"?
- `c.lift.o1`: "a lift" staat hier als "повдигащо устройство", in w.hulpmiddel als "подемник". Gelijktrekken naar "подемник"?
- `be.c.contract.o2`: "шефът може да те спре веднага" voor "the boss may stop you at once" (ontslaan): is "да те спре" duidelijk, of beter "да те освободи"?
- `s.yesterday.1` (x): x-vorm "Вчера бях в болничен" (ook c.yesterday.a x) betekent eerder 'met ziekteverlof' dan 'ziek'. Goed genoeg als neutrale vorm?
- `be.c.transit.b`: "В автобуса не може да платиш в брой": is dat gewone spreektaal, of beter "не можеш да платиш" / "не може да се плаща"?
- `c.breaks.a`: "в дванадесет" naast "дванайсет" in de getallenles (w.twaalf, s.ninetotwelve.1): één vorm kiezen? (bekende open vraag)
- `be.c.contract.p`: "Колко е моето предизвестие?" voor 'Hoe lang is mijn opzegtermijn?': natuurlijk, of "Колко дълго е предизвестието ми?"?
- `s.complaint.1`: Hetzelfde Engels "I am sorry to hear that" staat hier als "Много съжалявам да го чуя" en in c.complaint.a als "Неприятно ми е да чуя това". Is "съжалявам да го чуя" natuurlijk Bulgaars of een letterlijke vertaling? Gelijktrekken?
- `w.harnas`: "предпазният колан, сбруята": is "сбруя" (ook paardentuig) gangbaar voor een veiligheidsharnas op het werk, of alleen "предпазен колан"?
- `c.evcar.a` (m): "Само Марк може да го прави" voor "Only Mark may do that": duidelijk genoeg als toestemming, of beter "Само Марк има право да го прави" (ook f en x)?
- `c.siteday.a`: Hier en in c.planting.a en c.yard.a staat "Това/Този" (dit/deze) waar het Nederlands "het/de" heeft. Natuurlijk in het gesprekje, of liever "Дървото / Растението / Матракът"?
- `c.sowing.a`: "Семето трябва да е на половин сантиметър": is "diep" duidelijk zonder "дълбочина" ("на половин сантиметър дълбочина")?
- `c.email.p`: 'Скъпа Карин' voor 'Beste Karin' in een werkmail aan de leidinggevende: is 'Скъпа' niet te persoonlijk? Beter 'Здравейте, Карин'?
- `c.police.b` (x): x-vorm 'Не се ли съгласяваш с решението в него?' (en c.police.s/.p 'Не се съгласявам'): natuurlijk, of beter 'Не приемаш ли решението?'
- `be.s.placement.3`: 'Подписът ми още липсва в договора за стаж' voor 'Ik heb de stageovereenkomst nog niet getekend': natuurlijk genoeg als neutrale vorm?
- `c.lastday.b` (x): x-vorm 'Има ли депозит (borg)?' voor 'Heb je borg betaald?': goed zo, of liever 'Плати ли депозит (borg)?' (aoristus, ook neutraal)?
- `c.busyday`: 'поговорки' voor uitdrukkingen als 'een tandje bijzetten': past 'изрази' beter, of is 'поговорки' de gekozen term in dit onderdeel?
- `be.c.boundaries.b` (m): 'you may not be punished' staat als 'не може да бъдеш наказан' (f idem, x 'никой не може да те накаже'). Sterk genoeg als recht, of liever 'нямат право да те накажат'?
- `be.c.checkout.b`: 'You may not sell … this is the law' staat als 'Не можеш да продаваш'. Duidelijk als verbod, of liever 'Нямаш право да продаваш'?
- `be.c.council`: 'who may vote' / 'You may vote' (ook .o1, .o2, .o3, .w) staat als 'може да гласува / можеш да гласуваш', terwijl be.c.council.p 'Имам ли право' heeft. Gelijktrekken naar 'има право'?
- `c.stockcount.b`: 'Count a pallet by layers' staat als 'по редове' (rijen). Is 'ред' op de werkvloer gewoon voor een laag op een pallet, of liever 'пластове'?
- `s.illness.1.past` (x): x-vorm 'Обадих се да съобщя за болест' voor 'Ik heb me ziek gemeld': natuurlijk, of beter 'Обадих се, че няма да дойда, защото се разболях'?
- `be.c.placement.b`: 'Sick?' staat als 'Болест?' (ziekte?) om het geslacht te vermijden. Natuurlijk genoeg, of 'Разболя ли се?'

### Spaans

**Fout (A), verbeterd in 10 teksten:**
- `w.geen`: Het weglatingsteken met spatie erna laat de app hier een tweede zin zien; het Engels is één zin.
- `be.c.payslip.w`: Het Engels houdt het Nederlandse woord loonbrief, net als de titel en de andere regels van deze tip; hier was het vertaald.
- `be.c.insurance.p`: 'hacerme socio' is mannelijk in een zin die ook vrouwen zeggen; 'apuntarme' is neutraal en past bij be.c.insurance.b.
- `be.c.letters.w`: 'een datum waarvoor je moet reageren' werd 'een datum om te reageren': de termijn viel weg.
- `w.tgt`: Het Engels zegt 'do not use it any more' (gebod); 'ya no se usa' is een beschrijving en kan ook 'is uit de mode' betekenen.
- `c.busyday.b`: 'must never' werd 'nunca puede' (kan nooit); het is een regel: 'nunca debe'.
- `be.s.jobends.3`: Het Engels houdt het Nederlandse woord 'ziekenfonds'; dat moet blijven staan.
- `be.s.council.1`: Het Engels houdt het Nederlandse woord 'gemeente'; dat moet blijven staan, zoals in de titel be.l.council.
- `be.w.gemeentehuis`: Het Nederlandse woord 'gemeente' uit het Engels viel weg, en 'town hall' zelf is gewoon 'el ayuntamiento'.
- `be.c.council`: Het Engels houdt het Nederlandse woord "gemeente" in de titel; het moet erin blijven.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `c.onetofour.q`: '¿Sois tres?' en ook c.onetofour.a.why, d.handsigns.q ('usáis') en c.lastday.a ('Os voy a echar de menos') gebruiken vosotros voor Nederlands 'jullie'. De afspraak is tú zonder vosotros: laten zo (Spanje als basis) of omzetten naar ustedes ('¿Son ustedes tres?')?
- `c.lift.a.why`: Waarom-regel met vosotros: 'contáis hasta tres'. Beter 'cuentas hasta tres' (tú, zoals de andere waarom-regels)? Zelfde vraag voor c.howwasit.a.why 'lo que habéis hecho'.
- `c.complaint.a`: 'Lamento oír eso.' klinkt als een vertaling van 'I am sorry to hear that'. Volgens de notities was de chat 'Lo siento mucho.'; s.complaint.1 heeft '¡Cuánto lo siento!'. Terug naar 'Lo siento mucho.'?
- `be.c.contract.s`: Hier (en in be.c.illness.s) staan «» als aanhalingstekens, in alle andere situaties “”. Gelijktrekken naar “”?
- `s.height.1`: 'los últimos peldaños' voor 'the top steps': is duidelijk dat de bovenste treden bedoeld zijn, of beter 'los peldaños de arriba del todo'? (Ook in c.height.b.)
- `be.c.findwork.b`: 'tu empresa te declara a la seguridad social' (Dimona): natuurlijk, of beter 'te da de alta en la seguridad social' (Spanje)? Ook be.c.permit.b 'declararte'.
- `be.c.jobends.b`: 'La vivienda o una furgoneta de la agencia pueden terminar al mismo tiempo': een busje 'eindigt' niet; beter 'Puedes perder al mismo tiempo la vivienda o la furgoneta de la agencia'?
- `c.boundaries.s` (x): Is 'te dice que tienes “buena pinta”' een natuurlijke neutrale vorm voor 'says you look pretty'? Het kan ook als 'je ziet er gezond/smakelijk uit' klinken. Beter bv. 'te dice cosas sobre tu físico' of 'te dice que estás “muy bien”'?
- `c.askwhy.b`: 'it shows that you think along' staat als 'muestra que piensas en el trabajo' (= je denkt aan het werk). Beter 'muestra que te implicas' of 'que aportas ideas'?
- `c.lostchild.a.why`: 'Un padre preocupado' voor 'a worried parent': begrijpt de lezer dat het ook een moeder kan zijn, of liever 'Un padre o una madre con miedo'?
- `c.lastday.b`: 'Un gracias corto deja un buen recuerdo': natuurlijk genoeg, of liever 'Dar las gracias deja un buen recuerdo'?
- `w.linnenkamer`: 'la lencería' (linnenkamer, ook l.linen 'En la lencería') betekent voor veel lezers damesondergoed. Liever 'el cuarto de la ropa (lencería)' of 'la sala de ropa blanca'?
- `be.c.boundaries.s` (x): x-vorm "te dice que tienes “buena pinta”": klinkt dat bij een persoon natuurlijk, of te grappig/vreemd? Beter iets als "te dice cosas sobre tu físico"?
- `c.festival.p`: "Manden al equipo de primeros auxilios" (ustedes) via de radio: natuurlijk in Spanje, of liever "Que venga el equipo de primeros auxilios"?
- `c.campsite.s`: "se quejan contigo" is eerder Latijns-Amerikaans; in Spanje "se te quejan" / "se quejan a ti". Laten zo (begrijpelijk voor beide)?
- `be.c.review.b`: Mentor heet in be.c.placement.b "tu mentor (mentor)" en in be.c.review.b/.s/.w "tutor de empresa". Eén term kiezen? (En "(mentor)" achter "mentor" is dubbel.)
- `c.lostfound.w`: "lost property" = "un objeto encontrado"; is "objetos perdidos" (het gewone woord in Spanje) duidelijker?

### Portugees

**Fout (A), verbeterd in 5 teksten:**
- `be.c.bsn`: Het Engels houdt 'rijksregisternummer' in het Nederlands; de vertaling had het vertaald.
- `be.c.bsn.w`: Het Nederlandse woord 'rijksregisternummer' uit het Engels was weggevallen.
- `be.c.payslip.w`: Het Nederlandse woord 'loonbrief' uit het Engels was vertaald als 'recibo de vencimento'.
- `be.s.council.1`: Het Engels noemt 'gemeente' in het Nederlands; dat woord moet blijven, zoals in be.l.council en be.c.council.b.
- `be.w.gemeentehuis`: Het Engels zegt 'the gemeente’s building'; het Nederlandse woord gemeente was weggevallen.

**Teruggestuurd door de tweede lezer** (oude tekst blijft):
- `be.c.boundaries.o1`: De oude tekst was goed: 'o que acontece' past ook bij gedrag dat steeds terugkomt.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `c.lift.o1`: 'Step' (opstapje) is nu 'um banquinho' (een krukje). Een krukje is geen veilig opstapje; is 'um escadote pequeno' of 'um estribo' beter?
- `s.haveandbe.2`: 'Boss/baas' is volgens de afspraak 'o patrão', maar hier en in s.onetofour.2, be.c.contract.s/.o2 en be.c.illness.s/.o2 staat 'o chefe' (dat ook leidinggevende is). Gelijktrekken, of is 'chefe' hier natuurlijker?
- `c.lift.a.why`: 'contam até três para levantarem' kan als 'zij tellen' gelezen worden; het Engels zegt 'you count'. Duidelijk genoeg als 'jullie', of liever 'e contas até três para levantarem ao mesmo tempo'?
- `be.s.health.3`: 'Eu denuncio isso à inspeção' voor 'I report it': elders is melden 'comunicar'. Is 'denunciar' hier goed (een overtreding melden), of te zwaar voor de lezer?
- `be.c.accident.b`: 'todos os acidentes, também os pequenos' en in be.c.gethelp.w 'também sem papéis válidos': natuurlijker als 'mesmo os pequenos' / 'mesmo sem papéis válidos'?
- `c.bike.a`: 'Vou de bicicleta' voor 'I come by bike' (op het werk gezegd): liever 'Venho de bicicleta'?
- `s.handscanner.2`: 'Posso escrevê-lo à mão?' voor 'handmatig intypen': leest dit als met een pen schrijven? Is 'Posso introduzir o código à mão?' of 'Posso teclar o código?' duidelijker?
- `be.w.waarderen`: 'fazer reconhecer (um diploma)' klinkt wat stijf; is 'pedir o reconhecimento (de um diploma)' gewoner in Portugal?
- `be.w.uitchecken`: 'o passe (assinatura)': is 'assinatura' voor een abonnement op de trein begrijpelijk, of verwart het (handtekening/tijdschrift)? Alleen 'o passe' volstaat misschien.
- `c.askwhy.b`: 'mostra que pensas no trabalho' voor 'think along' (meedenken): komt de betekenis 'je denkt mee, je doet mee' over, of is 'mostra que estás interessado' / 'que participas' beter?
- `be.s.details.3`: 'Este formulário é para FOD Financiën' zonder lidwoord: natuurlijk, of beter 'para a FOD Financiën' / 'para o FOD Financiën'?
- `c.apk.s`: 'Faça só com que passe.' voor 'Just make sure it passes': natuurlijk Europees Portugees, of beter 'Trate lá de que passe' / 'Faça com que passe, e pronto'? (ook be.c.apk.s)
- `be.c.respect.b`: Pesten staat er als 'bullying (pesten)', maar de preventieadviseur is 'especialista em assédio' (ook be.c.boundaries.b). Eén woord kiezen? 'bullying' is in Portugal vooral schooltaal, 'assédio' alleen kan als seksuele intimidatie lezen.
- `c.stockcount.o3`: 'Escreves 39, a meio.' voor 'Write 39, in the middle': duidelijk, of beter 'Escreves 39, um meio-termo'?
- `s.privacy.2.past`: 'Passei a informação à enfermeira': verpleegkundige is vrouwelijk gemaakt. Goed zo als gewone keuze, of liever neutraal (bv. 'à equipa de enfermagem')?
- `c.themepark.o2`: 'Deixas ir' (ook c.themepark.o3) zonder voorwerp: natuurlijk genoeg, of beter 'Deixa-lo ir' / 'Deixas o rapaz ir'?
- `ui.cueLipsRelaxed`: Lippen 'relaxados': in Portugal kan 'relaxado' ook 'slordig' betekenen. Is 'descontraídos' beter?

### Duits

**Fout (A), verbeterd in 8 teksten:**
- `be.c.bsn`: Het Nederlandse woord rijksregisternummer (Engels houdt het Nederlands) was wegvertaald; na de dubbele punt volgt een hele zin, dus hoofdletter.
- `be.c.bsn.w`: Het Nederlandse woord rijksregisternummer was wegvertaald (nu met Duitse uitleg erbij); "Leistungen" alleen is vaag voor uitkeringen.
- `be.c.payslip.w`: Het Nederlandse woord loonbrief (staat zo in het Engels) was wegvertaald als Lohnabrechnung.
- `be.c.extra.o3`: "13. Monatsgehalt" wordt door de zinssplitser in twee zinnen geknipt (Engels: één zin); getal uitgeschreven.
- `be.c.kids.b`: "Deshalb darf dein Arbeitgeber dir nicht kündigen" leest als: hij mag je helemaal niet ontslaan; het Engels zegt: niet ontslaan omdat je zwanger bent.
- `w.laag`: "Kartons übereinander" is een stapel, geen laag; het Engels zegt één niveau dozen.
- `c.themepark.p`: "mag niet / not allowed" werd "gaat niet" (kan niet): het verbod verdween.
- `be.c.feelwell.b`: Engels "may" (recht) werd "kannst"; bij een recht hoort "darfst".

**Vragen voor een moedertaalspreker** (niet veranderd):
- `be.c.extra.b`: 'deiner paritair comité' (ook be.c.harvest.b 'die paritair comité 145') is vrouwelijk; in het Duits is het Komitee onzijdig. Liever 'deines paritair comité' / 'das paritair comité'?
- `be.c.kids.b`: 'Bekommt deine Partnerin ein Baby?' voor 'your partner': goed zo voor de meeste lezers, of neutraal 'Bekommt dein Partner oder deine Partnerin ein Baby?' (zoals de vraag bij c.special.b)?
- `be.c.ww.b`: De RVA is in het Duits nu vrouwelijk (der/die RVA). Is onzijdig ('das RVA', zoals 'das Amt') natuurlijker? Dan ook be.c.kids.b en be.c.letters.b.
- `w.onveilig`: 'unsicher' kan ook 'onzeker' betekenen. Duidelijk genoeg voor 'onveilig', of beter 'unsicher, gefährlich'?
- `be.c.permit.w`: 'Deine Begleitung beim Agentschap' voor 'your guide': leest dat als een persoon (begeleider), of beter 'Deine Ansprechperson beim Agentschap'?
- `w.op`: "alle (nichts mehr da)" voor "op" (en "fast alle" in s.buffet.1) is spreektaal uit Noord-Duitsland en kan als "allemaal" gelezen worden. Beter "aufgebraucht, leer (nichts mehr da)"?
- `be.w.zorgtoeslag`: Is "die erhöhte Kostenerstattung" de gangbare Duitse naam in België voor de verhoogde tegemoetkoming, of is "die erhöhte Kostenbeteiligung" / "der Vorzugstarif" beter?
- `c.evcar.a.why`: "ein oranges Kabel" is spreektaal; c.evcar.q heeft "dieses orange Kabel". Gelijktrekken naar "orangefarbenes" of laten zo?
- `c.bodylang.b`: "Wenn ihr miteinander redet, stehen die Leute ..." mengt "ihr" en "die Leute". Natuurlijk genoeg, of beter "Beim Reden stehen die Leute meistens etwa eine Armlänge voneinander entfernt."?
- `c.hours.b`: De vertaling voegt toe '– wie „halb acht“ im Deutschen' (staat niet in het Engels). Handig voor Duitstaligen, zoals bij c.mustmay.b: laten staan?
- `be.c.feelwell.o1`: In de Belgische tips staan de antwoordopties vaak beschrijvend ('Du sagst es ...'), in de andere tips en in be.c.placement gebiedend ('Sag es ...'). Gelijktrekken naar de gebiedende wijs, zoals het Engels? (ook be.c.details, be.c.aihelp, be.c.aiprivate, be.c.review, be.c.login, be.c.police)
- `c.freezer.p`: 'Bleibt weg!' (meervoud) voor NL 'Blijf weg!': goed omdat je het tegen anderen roept, of liever 'Bleib weg!'?
- `c.mealtime.b`: 'Lass Kinder sitzen, während sie essen und trinken, nie gehen oder rennen.' Natuurlijk genoeg, of beter 'Lass Kinder beim Essen und Trinken sitzen, nie herumlaufen oder rennen.'?
- `c.homecare.o3`: Gebiedende wijs van klingeln: hier 'Klingel', in c.housecall.b 'Klingle'. Allebei goed; gelijktrekken?
- `be.c.doctor.b`: 'Bereitschaftsarzt (huisartsenwachtpost)': duidelijk genoeg, of beter de vaste term 'Hausarzt-Notdienst' zoals voor de Nederlandse huisartsenpost?

### Tigrinya

**Fout (A), verbeterd in 43 teksten:**
- `be.c.findwork.p`: 'Ik kan / mag ik' stond in de 3e persoon (ይኽእል = hij kan); 1e persoon is እኽእል.
- `be.c.housing.p`: 'Ik kan / mag ik' stond in de 3e persoon (ይኽእል = hij kan); 1e persoon is እኽእል.
- `l.mustcan`: 'Ik kan' stond als 'hij kan' (ይኽእል) naast 1e-persoons እየ; moet እኽእል zijn.
- `w.ikkan`: 'Ik kan' stond als 'hij kan' (ይኽእል); moet እኽእል zijn.
- `l.askwhy`: 'Ik kan / mag ik' stond in de 3e persoon (ይኽእል = hij kan); 1e persoon is እኽእል.
- `s.askwhy.1`: 'Ik kan / mag ik' stond in de 3e persoon (ይኽእል = hij kan); 1e persoon is እኽእል.
- `s.photo.1`: Werkwoord in de 3e persoon (የልዕል = hij neemt) naast 1e-persoons ኣለኹ; 'ik maak' is እልዕል.
- `s.vowels.2`: Werkwoord in de 3e persoon (ይርኢ = hij ziet) naast ኣለኹ; 'ik zie' is እርኢ.
- `be.c.bsn`: EN noemt het Nederlandse woord 'rijksregisternummer'; dat moet erin blijven staan, zoals in de andere talen.
- `c.thatswhy.a`: EN zegt 'you have to walk around'; de vertaling had een onpersoonlijke vorm ('er moet omgelopen worden').
- `s.mucking.1`: Ik-zin stond in de 3e persoon (የውጽእ = hij haalt uit); nu ኣውጽእ (ik).
- `s.kennel.1`: Ik-zin stond in de 3e persoon (የውጽኦም = hij laat uit); ook de kloktijd in cijfers zoals afgesproken.
- `s.buffet.2`: Ik-zin stond in de 3e persoon (የዳሉ = hij dekt); nu ኣዳሉ met ኣነ.
- `s.linen.2`: Tweede zin (ik leg het apart) stond in de 3e persoon (የቐምጦ).
- `s.campsite.1`: Ik-zin stond in de 3e persoon (የጽርዮ = hij maakt schoon).
- `s.boiler.2`: Ik-zin stond in de 3e persoon (የውጽእ = hij ontlucht).
- `s.athome.1`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `c.animalsafe.q`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `c.festival.q`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `s.housecall.3`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `c.roof.q`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `c.dough.q`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `s.handscanner.2`: "Mag/Kan ik" stond in de 3e persoon (ይኽእል = kan hij); moet እኽእል zijn.
- `w.inventarisatie`: ቆጸራ betekent "afspraak", niet "telling"; nu ምቑጻር (tellen).
- `c.askwhy.p`: "Mag ik vragen" stond in de 3e persoon (ይኽእል, hij kan); moet እኽእል (ik kan) zijn.
- `c.lastday.p`: "Kan ik krijgen" stond in de 3e persoon (ይኽእል, hij kan); moet እኽእል (ik kan) zijn.
- `c.checkfirst` (m): "Never" ging verloren (alleen "niet"); zoals de andere titels met ፈጺም.
- `c.checkfirst` (f): "Never" ging verloren (alleen "niet"); zoals de andere titels met ፈጺም.
- `c.checkfirst` (x): "Never" ging verloren (alleen "niet"); zoals de andere titels met ፈጺም.
- `c.mucking.b` (f): Vrouwelijke vorm had een mannelijk werkwoord (ኣይትኽእልን); moet ኣይትኽእሊን zijn.
- `c.mucking.w`: "Often" werd "meestal" (መብዛሕትኡ ግዜ): sterker dan de bron; ብዙሕ ግዜ = vaak.
- `c.checklist.o2` (f): Vrouwelijke vorm had het mannelijke ትኸውን; bij "je (v) hebt het waarschijnlijk gedaan" hoort ትኾኒ.
- `c.checklist.o2` (x): Neutrale vorm had het mannelijke ትኸውን; bij ገይርኩሞ hoort ትኾኑ.
- `c.dough.w`: "ጭሕሚ ክዳን" betekent baard; bedoeld is mouw (ኢድ ክዳን, zoals elders).
- `c.stockcount.b` (m): "unless your team leader asks you" stond als "als jij het niet vraagt"; ook gebiedende wijs (niet verplaatsen) verkeerd vervoegd.
- `c.stockcount.b` (f): "unless your team leader asks you" stond als "als jij het niet vraagt"; ook gebiedende wijs (niet verplaatsen) verkeerd vervoegd.
- `c.stockcount.b` (x): "unless your team leader asks you" stond als "als jij het niet vraagt"; ook gebiedende wijs (niet verplaatsen) verkeerd vervoegd.
- `c.evcar.b` (m): "may" (mag, bevoegd) stond als "kan" (ዝኽእል); nu ዝፍቀዶ zoals c.boiler.b.
- `c.evcar.b` (f): "may" (mag, bevoegd) stond als "kan" (ዝኽእል); nu ዝፍቀዶ zoals c.boiler.b ; f: -ክን → -ኪን.
- `c.evcar.b` (x): "may" (mag, bevoegd) stond als "kan" (ዝኽእል); nu ዝፍቀዶ zoals c.boiler.b.
- `be.c.boundaries.b` (f): ክትቕጽዒ betekent "dat jij straft"; bedoeld is "dat jij gestraft wordt" (ክትቕጻዒ).
- `be.c.mychoice.s`: "You never had a paid job" werd onpersoonlijk ("er was nooit werk"); de persoon ontbrak.
- `be.c.police.s`: Engels spreekt "you" aan; ti was onpersoonlijk ("er kwam een brief", "wat wordt gedaan?"); ook "gemeente" moet in het Nederlands blijven.
- `be.c.council`: "gemeente" staat in het Engels in het Nederlands en ontbrak; "may" stond als "kan" en "Your" ontbrak.
- `be.c.council.o1`: "gemeente" staat in het Engels in het Nederlands en moet blijven, zoals elders "(gemeente)".
- `be.c.council.w`: "gemeenteraad" staat in het Engels in het Nederlands en ontbrak.
- `be.c.aiprivate.w`: "may not" (mag niet) werd "hoort niet" (ኣይግባእን); privacyregel verzwakt.
- `ui.whoExploitBe`: Engels spreekt "you" aan; ti was onpersoonlijk ("als er uitbuiting is").
- `ui.who1813Be`: Engels spreekt "you" aan ("You think about ending your life"); ti was onpersoonlijk, bij een zelfmoordlijn moet de lezer zich aangesproken voelen.
- `ui.briefjeWhat`: Engels is één zin, ti had er twee ("... ኣፕ እዩ። ብነጻ እዩ።").

**Niet doorgevoerd:**
- `c.understood.b` (x): deze vorm bestaat niet in de tekst; niet doorgevoerd.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `c.wound.a.why`: EN: 'bijna flauwvallen: laat hem liggen'. ti zegt 'ክወድቕ ቀሪቡ' (bijna vallen) en 'ይደቅስ' (laat hem slapen?). Beter 'ክዝሕል/ክስሕት ቀሪቡ' en 'ይገምሰስ'? Dan ook c.wound.q in ti.ts aanpassen.
- `be.c.transit.s`: 'ኣባልነት ባቡሩ' voor 'zijn treinabonnement' leest als 'lidmaatschap van de trein'. Begrijpelijk, of beter bv. 'ወርሓዊ ትኬት ባቡሩ' / 'ኣቦናመንቶ'?
- `w.kl.rok`: Rok = 'ጉና'. Is in Eritrea niet 'ጎና' (uit het Italiaans gonna) de gangbare spelling?
- `be.c.letters.b`: 'ዝተመልአ ሓሳብ' voor 'een voorstel (van aangifte) dat al is ingevuld': is ሓሳብ hier duidelijk, of beter 'ዝተመልአ መግለጺ ግብሪ'?
- `c.agencyhome.b` (m): NL-tips schrijven 'ነጻ / ብነጻ' (c.agencyhome.b, c.vog.b, c.discrimination.b, c.inspection.b), de Belgische tips 'ናጻ / ብናጻ'. Eén spelling kiezen (alles ናጻ, zoals het besluit over Amhaarse vormen)?
- `s.photo.1`: Beschadiging is in w.beschadiging 'ብልሽቲ', maar in deze zin 'ጉድኣት'. Bewust (synoniemen) of één woord kiezen zodat de leerder het woord terugziet?
- `w.geen`: Gloss 'ዋላ ሓደ … የብለይን' betekent 'ik heb er geen'; geen = 'geen/niet een'. Liever neutraal bv. 'ዋላ ሓደ … የለን / ዘይብሉ'? (Het … telt in de zinsplitser ook als zinseinde.)
- `c.angles.a`: Is 'ቀጥታዊ መኣዝን' duidelijk een rechte hoek (90 graden) en niet een gestrekte hoek (180 graden)? Ook in c.angles.b.
- `w.pet`: 'ቆቢዕ' hier en in s.lostchild.2, maar 'ቆብዕ' in w.muts: welke spelling is gangbaar in Eritrea?
- `be.l.bsn` (x): Deze titel heeft alleen m en f (net als l.bsn). Moet er een neutrale x-vorm bij, bv. 'ቁጽሪ ሃገራዊ መዝገብኩምን ወረቓቕትኩምን'?
- `be.w.zorgverlof`: 'ፍቓድ ሕርሲ' voor geboorteverlof van de andere ouder: leest dat als zwangerschapsverlof van de moeder? Beter 'ፍቓድ ወሊድ'?
- `s.ebike.3` (f): Vrouwelijke gebiedende wijs 'ግበሪሉ' hier, maar 'ግበርሉ' in s.animalsafe.2: welke spelling is juist?
- `s.lostfound.2`: Receptie heet hier 'ረሰፕሽን' (ook c.lostfound.a), maar 'ቅበላ' in s.greetvisitor.3: één woord kiezen?
- `c.kennel.a`: 'Neem een korte riem' is 'ሓጺር ገመድ ይሓይሽ' (een korte riem is beter): duidelijk genoeg als aanwijzing, of liever 'ሓጺር ገመድ ውሰዱ'?
- `be.s.insurance.2`: "እዚ ይምለስ ድዩ?" kan lezen als "wordt dit teruggebracht/teruggegeven". Duidelijker als "ገንዘብ እዚ ይምለሰለይ ድዩ?" (krijg ik het geld hiervoor terug)?
- `be.w.identiteitskaart`: Identiteitskaart staat als "መንነት ወረቐት" (ook be.s.police.1, be.c.police.q, be.c.council.a). Is in Eritrea niet "ወረቐት መንነት" (of kort "መንነት") de gangbare volgorde?
- `c.observing.b` (m): "ኣብታ ሓንቲ መዓልቲ" voor "dezelfde dag": leest dat als "op dezelfde dag" of als "op één dag"? Beter "በታ መዓልቲ እቲኣ" (zoals c.roster.b)?
- `c.knives.b` (m): "ከም መጓፍሕቲ" voor "als een klauw" (vingers naar binnen buigen): begrijpt een lezer dit woord, of beter "ከም ጽፍሪ ዑፍ"?
- `c.dosing.s` (m): "ፍርያት" (product/opbrengst) voor schoonmaakmiddel, in alle c.dosing-teksten: duidelijk, of beter "መጽረዪ"?
- `c.leavesite.s` (m): "ደወል ሓደጋ ብኸመይ ከም ዝኽፈት" voor "het alarm aanzetten": leest ዝኽፈት als aanzetten, of als openen/uitzetten? Elders staat ኣላርም (c.closing.b).
- `c.photo.s` (m): Doos is hier ሳንዱቕ, in c.happened.s ካርቶን en elders in de app meestal ሳጹን. Eén woord kiezen?
- `c.handsigns.b` (m): "ኣየኖት ምልክታት ከም ዝሰርሑ" voor "welke tekens hier gebruikt worden": natuurlijk, of beter "ኣየኖት ምልክታት ከም ዝጥቀሙሉ"?
- `be.w.recht`: Woordglossen zonder m/f gebruiken soms mannelijk "je" (be.w.recht ዝፈቕደልካ, be.w.bezwaar ዘይትሰማማዕ, be.w.gemeenteraad ከተማኻ, be.w.oproepingsbrief እትድምጽ) en soms meervoud (be.w.premie ትኸፍልዎ, be.w.ww ስራሕኩም). Eén lijn kiezen (neutraal meervoud)?
- `c.understood.b` (x): De x-vorm ontbrak en is nu toegevoegd (meervoud/beleefd, zoals de andere tips). Graag nalezen.
- `be.c.boundaries.b` (m): "staring" staat als "ኣጸቢቕካ ምጥማት" (goed/aandachtig kijken). Is dat duidelijk als ongewenst staren, of beter "ኣዒንቲ ተኺልካ ምጥማት"? (ook f)
- `be.c.review.b` (m): "your mentor at the company" staat als "መሰልጠኒ" (trainer), ook in be.c.review.s/.w. Past dat voor een stagementor, of is er een beter woord?
- `c.dough.b` (m): "do not shake the bags hard" staat als "ብሓይሊ ኣይተንቀሳቕሶም" (niet hard bewegen). Duidelijk genoeg, of beter "ኣይተነቕንቖም" (schudden)?
- `c.housecall.b` (m): "the old parts" staat als "ኣረጊት ኣቑሑ" (oude spullen). Beter "ኣረጊት ክፋላት"?
- `kjn.u.basis.1`: "Ik kan ..." staat afwisselend als "... ይኽእል እየ" (basis.1-3, homeinstall, evbike) en "... እኽእል እየ" (de rest). Eén vorm kiezen?
- `be.c.mychoice.o2`: De keuzes o1-o3 zijn onpersoonlijk ("dat het nog niet bekend is"), het Engels zegt "you". Bewust (zelfstandig naamwoord-stijl), of beter met "ኢኹም"?
- `be.c.join.o2` (f): f "ኣይትኸዲ" / x "ኣይትኸዱ", maar m "ኣይትኺድ" en elders f "ኣይትኺዲ". Welke spelling?

### Perzisch

**Fout (A), verbeterd in 8 teksten:**
- `c.arrive.a.why`: Het Engels spreekt de lezer aan ("you"); de vertaling sprak in de derde persoon (آمده، است، می‌کند).
- `w.alleenpersoneel`: "may go in" (mogen) was weggevallen: er stond alleen "gaan naar binnen".
- `be.c.letters.w`: De termijn ("a date by which you must react") was verzwakt tot "een datum om te antwoorden"; "moet" ontbrak.
- `be.c.kids.b`: "may not fire you" is een verbod (recht); نمی‌تواند leest als "kan niet"; nu حق ندارد zoals in be.c.findwork.b.
- `c.checkfirst`: 'Never' ontbrak in de titel: de regel werd zwakker.
- `c.evcar.b`: "may" (toestemming) stond als "kan" (می‌تواند); nu اجازه دارد.
- `be.c.login.s`: "itsme code" zonder "code" (zelfde fout als eerder in be.s.login.3); nu کد itsme.
- `ui.moreDutchLibrary`: هم‌زبان betekent 'iemand met dezelfde taal', niet taalmaatje; nu 'gesprekspartner om te oefenen'.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `w.plas`: Plas = چالهٔ آب (eigenlijk een kuil met water), terwijl de uitleg ook olie noemt. Duidelijk, of beter 'آب یا روغنِ ریخته روی زمین'?
- `w.geen`: Geen = 'هیچ، ندارم': is ندارم ('ik heb niet') als betekenis van geen niet misleidend (bv. 'Ik ben geen baas')? Alleen 'هیچ، نه' houden?
- `c.site.s`: 'یک نرده نیست' voor 'a railing is missing': leest dat als 'er ontbreekt een stuk leuning' of als 'er is helemaal geen leuning'? Beter 'یکی از نرده‌ها نیست'?
- `c.donetoday.q`: 'Heb je de vloer al gedaan?': 'al' (dat de les leert) staat er niet in. Natuurlijk Perzisch zo, of 'تا حالا / دیگر' toevoegen?
- `be.c.housing.b`: 'Your employer may only take money off your pay when the law allows it' staat als 'فقط وقتی می‌تواند' (kan). Door 'که قانون اجازه بدهد' is het duidelijk; toch 'فقط وقتی حق دارد' zoals in c.deductions.b?
- `c.power.s`: 'یک لامپ آویزان کنی' (een peertje ophangen) voor 'hang a lamp'; ook c.power.q gebruikt لامپ. Natuurlijk, of 'یک چراغ نصب کنی'?
- `w.riem`: 'قلاده' is eigenlijk de halsband; voor de riem (lijn) zou 'بند قلاده' kunnen. Leest 'قلادهٔ کوتاه' (c.kennel.a) goed als korte lijn, of liever 'بند قلادهٔ کوتاه'?
- `s.animalsafe.3`: 'مرا گاز گرفته‌اند' (meervoud: 'ze hebben me gebeten') klinkt alsof mensen beten. Is 'گازم گرفته‌اند' of 'گاز خورده‌ام' natuurlijker voor een dierenbeet?
- `w.sieraad`: Eerder is 'جواهر' (alleen kostbare sieraden) vervangen door 'زیورآلات'. Hier staat 'جواهر، زیورآلات'. Alleen 'زیورآلات' laten staan?
- `w.kilometerstand`: 'کیلومترشمار' is de teller (het apparaat); de stand heet in Iran vaak 'کارکرد'. Is 'کیلومتر کارکرد (خودرو چند کیلومتر رفته)' duidelijker? Ook s.carready.3 'کیلومتر را ... بنویس'.
- `c.animalsafe.a`: 'بهتر است نه.' voor 'Liever niet.' (ook in .a.why): natuurlijk genoeg, of liever 'ترجیحاً نه.'?
- `s.playtime.3`: 'هر بار فقط یک بچه می‌تواند روی سرسره برود' (kan) voor 'mag': leest dit duidelijk als regel, of beter 'اجازه دارد'?
- `be.w.waarderen`: '(مدرک را) به رسمیت شناساندن' voor 'laten erkennen': begrijpelijk voor een laaggeletterde lezer, of eenvoudiger 'مدرک را رسمی تأیید کنند'?
- `c.greetvisitor`: Bezoeker in een kantoor is 'مهمان' (gast). Goed, of liever 'مراجعه‌کننده' (ook in c.greetvisitor.b/.s/.w)?
- `c.knock.p`: 'صبح بخیر، نظافت.' als 'Goedemorgen, schoonmaak/housekeeping': natuurlijk, of beter 'صبح بخیر، از بخش نظافت هستم.'?
- `c.mucking.b`: manure pit = 'مخزن کود' en manure tank = 'تانک کود' zijn bijna hetzelfde woord. Is 'چاله/چاه کود' voor de mestput duidelijker (dan ook in .p, .s, .w)?
- `be.c.feelwell.b`: 'You may also ask for a talk with the occupational doctor' staat als خودت هم می‌توانی (kunnen). Duidelijk genoeg als recht, of beter حق داری؟
- `c.roof`: 'hooked on' als قلاب‌شده: begrijpt een lezer dit (vastgehaakt aan een lijn), of beter همیشه وصل به طناب ایمنی?
- `be.c.details.o1`: BE-keuzes (be.c.details, be.c.aihelp, be.c.aiprivate, be.c.nextstep, be.c.placement) staan in de gebiedende wijs, NL-keuzes beschrijvend (می‌کنی). Een foute keuze als bevel ('صبر کن: ... خیلی پیری') kan als advies gelezen worden. Allemaal beschrijvend maken?
- `c.restock.p`: 'Hij kan niet terug' als نمی‌تواند برگردد: natuurlijk, of beter نمی‌شود برش گرداند?
- `ui.briefjeWhat`: 'app' is hier برنامه, maar in ui.moreDutch, ui.moreDutchLetters en de tips اپ. Eén woord kiezen?
- `c.freezer`: freezer = اتاق انجماد, cold room in c.goodsin.b = سردخانه. Is اتاق انجماد gewoon, of beter سردخانهٔ زیر صفر / فریزر؟

### Dari

**Fout (A), verbeterd in 22 teksten:**
- `c.arrive.a.why`: Derde persoon (آمده، نو است، شروع می‌کند) terwijl het Engels "you" zegt; nu شما zoals de andere why-regels.
- `c.mustcan.a.why`: "what you must do" werd onpersoonlijk (چه باید کرد); nu met شما.
- `w.alleenpersoneel`: "may go in" was weggevallen: er stond "alleen wie hier werkt gaat naar binnen".
- `w.verbodentoegang`: "you may not go in" stond als "u kunt niet naar binnen"; een verbod is duidelijker met اجازه ندارید.
- `w.oordoppen`: "آن‌ها را بگذارید" kan gelezen worden als "leg ze hier neer"; bedoeld is: draag ze (in je oren).
- `be.c.bsn`: Het Engels houdt "rijksregisternummer" in het Nederlands; dat woord was weggevallen.
- `be.c.bsn.w`: "rijksregisternummer" staat in het Engels in het Nederlands en was weggevallen; ook کود (mest) → کد (code), zoals besloten.
- `be.c.bsn.s`: کود betekent mest/kunstmest, niet code; besloten is کد (zoals ui.unlockHint en c.reachable.b).
- `be.c.bsn.o1`: کود betekent mest/kunstmest, niet code; besloten is کد (zoals ui.unlockHint en c.reachable.b).
- `be.c.bsn.o3`: کود betekent mest/kunstmest, niet code; besloten is کد (zoals ui.unlockHint en c.reachable.b).
- `be.c.housing.w`: "how long you may still stay" (recht) stond als "kunt"; nu اجازه دارید. Ook رایگان → مفت zoals besloten.
- `be.c.jobends.w`: "how long you may stay" (recht) stond als "kunt"; nu اجازه دارید. Ook رایگان → مفت zoals besloten.
- `w.niet`: "…" na نَ gevolgd door een spatie telt als zinseinde (2 zinnen tegen 1 in het Engels).
- `c.litter.a.why`: کی leest in het Dari als 'wie'; het Engels zegt 'wanneer' (zoals de eerdere fix in c.leave.a.why).
- `c.naptime.a.why`: 'از کی' kan als 'van wie' gelezen worden; bedoeld is 'sinds wanneer'.
- `c.hazardous.a.why`: Lijdende vorm verborg wie het wegzet; het Engels spreekt de lerende aan.
- `w.laag`: قطار is in de app 'rij' (w.rij); een laag op een pallet is طبقه.
- `s.stockcount.1`: قطار betekent rij, niet laag; vijf rijen is iets anders dan vijf lagen.
- `c.sickanimal.b`: 'از کی' leest in het Dari als 'van wie'; bedoeld is 'sinds wanneer' (zoals de eerdere fix in c.leave.a.why).
- `c.sickanimal.w`: 'از کی' leest als 'van wie'; bedoeld is 'sinds wanneer'.
- `c.boiler.b`: کود betekent mest; 'code' is کد (zoals eerder in c.reachable.b besloten).
- `c.evcar.b`: 'may' (toestemming) stond als 'kan' (می‌تواند); in een veiligheidstekst moet het 'mag' zijn.

**Teruggestuurd door de tweede lezer** (oude tekst blijft):
- `s.restock.2`: Doos is in de woordenlijst (w.doos) en in de hele les c.restock قطی; کارتن is niet consequenter en de oude tekst was goed.
- `w.verzegeling`: Doos is in de woordenlijst (w.doos) en in de les c.restock قطی; de oude tekst was goed.
- `c.carready.a`: تقریباً is gewoon Dari voor 'bijna' en staat ook in w.bijna; de nieuwe tekst is niet duidelijk beter.
- `c.carready.a.why`: تقریباً is gewoon Dari voor 'bijna' en staat ook in w.bijna; de nieuwe tekst is niet duidelijk beter.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `be.c.contract.b`: In de Belgische tips staat "gratis" als رایگان (ook in de vaste slotzin be.closing.*), maar be.w.juridischloket en de NL-teksten gebruiken مفت. Overal مفت maken (dan ook de slotzin en alle tips die hem letterlijk bevatten tegelijk)?
- `be.c.letters.p`: Zin om te zeggen tegen een collega staat in تو (می‌توانی کمکم کنی؟), de andere .p-zinnen in شما. Zo laten (Nederlands "je") of شما?
- `s.nearmiss.1`: "Pas op" is hier هوش کن (تو), in c.safetysigns.a en c.site.s هوش کنید. Eén vorm kiezen?
- `c.permitwork.a.why`: "you, and your task" is letterlijk "خود تان، و وظیفهٔ تان". Begrijpelijk, of beter "شما، و می‌گویید که وظیفهٔ تان چیست"?
- `be.c.harvest.b`: Krat is hier جعبه en stukloon "مزد کارمزدی (stukloon)"; elders krat = صندوق حاصل. Is "مزد کارمزدی" niet dubbelop, en welk woord voor krat?
- `be.c.illness.b`: "to check that you are sick" is vertaald als "om te zien dat u echt niet kunt werken". Goed genoeg, of letterlijker "تا ببیند که واقعاً مریض هستید"?
- `be.c.illness.s`: "«چه مریضی دارید؟». چه می‌کنید؟": punt na het vraagteken en het sluitende aanhalingsteken. Nodig voor de zinnentelling, maar leest het vreemd voor een Dari-lezer?
- `c.angles.a`: Rechte hoek is 'زاویهٔ راست' (ook c.angles.b, w.winkelhaak). Is 'زاویهٔ قایمه' niet het gewone woord in Afghanistan, of is 'زاویهٔ راست' duidelijk genoeg?
- `c.animalsafe.a`: 'Liever niet' = 'بهتر است نه' (ook c.animalsafe.a.why). Natuurlijk, of beter 'بهتر است که نی'?
- `s.boiler.1`: 'too low' is 'بسیار پایین' (= heel laag); ook c.apk.a 'بسیار کم'. Duidelijk genoeg dat het onder de grens is, of beter 'از حد کم'?
- `w.agressief`: 'پرخاشگر' voor agressief: begrijpt een lezer met weinig school dit, of is een gewoner woord beter (bv. 'جنگره، قهری که می‌خواهد آزار بدهد')?
- `w.uitmesten`: 'پارو کشیدن از طویله': natuurlijk voor uitmesten, of beter 'طویله را از پارو پاک کردن' (zoals s.mucking.1)?
- `w.geur`: Los woord 'بوی' voor 'de geur': gewoon in Dari, of beter 'بو'?
- `be.w.startkwalificatie`: 'تعلیمات کاهلان' voor volwassenenonderwijs: کاهل kan ook als 'lui' gelezen worden. Gangbaar Afghaans, of is 'تعلیمات بزرگسالان' duidelijker voor iemand met weinig scholing?
- `be.s.council.2`: 'May I vote' (gaat over stemrecht) staat als 'آیا می‌توانم ... رأی بدهم؟' (kan ik). Duidelijk genoeg als vraag naar het recht, of beter 'آیا حق دارم ... رأی بدهم؟'? (Zelfde bij be.s.kids.2.)
- `c.photo.b`: 'محصولات محرم' voor geheime producten: gangbaar in Afghanistan, of is 'محصولات محرمانه' / 'محصولات سری' duidelijker?
- `be.w.proeftijd`: 'جبران اطلاع قبلی' voor opzegvergoeding: begrijpelijk, of is 'پول مدت اطلاع' / 'معاش مدت اخطار' gewoner?
- `c.animalsafe.p`: 'مرا گزیده‌اند' (meervoud, 'ze hebben mij gebeten') voor 'ik ben gebeten' door een dier: natuurlijk, of beter 'مرا گزید' / 'گزیده شده‌ام'?
- `c.carready.b`: Automatten zijn hier پایدان‌ها, maar in c.ebike.b is پایدان het pedaal van de fiets. Duidelijk, of beter 'فرش موتر / پاپوش موتر'?
- `c.campsite.s`: 'موسیقی بلند می‌نوازند' klinkt als zelf een instrument bespelen. Beter 'موسیقی بلند پخش می‌کنند' (muziek aanzetten)?
- `c.themepark`: Titel 'قانون مصئونیت هرگز نرم نمی‌شود' is letterlijk 'never bends'. Begrijpelijk, of beter 'قانون مصئونیت استثنا ندارد'?
- `c.lostchild.b`: 'تا قد او پایین شوید' voor 'get down to their height': natuurlijk, of beter 'خم شوید یا بنشینید تا هم‌قد طفل شوید'?
- `c.fifo.s`: Schap is hier الماری (kast), in c.ebike.o3 رف. Is الماری goed voor een open schap in de winkel/koelcel?
- `c.handscanner.b`: 'تنها OK را فشار ندهید' kan gelezen worden als 'druk niet alleen op OK'. Duidelijker: 'بدون خواندن OK را فشار ندهید'?

### Somalisch

**Fout (A), verbeterd in 9 teksten:**
- `c.lift.b`: 'Do not twist' stond als 'buig je lichaam niet' (qalloocin = buigen, zoals w.buigen); bedoeld is niet draaien/verdraaien.
- `be.c.payslip.p`: 'Veel uren' i.p.v. 'meer uren (dan op de loonbrief)': de klacht verliest zijn betekenis.
- `be.s.agency.1`: Las als 'ik werk op een uitzendkantoor'; bedoeld is 'via een uitzendkantoor', zoals in s.agency.1.
- `be.s.neighbours.1`: Verleden tijd 'woonde' terwijl je er nog woont; nu tegenwoordige tijd, zoals s.neighbours.1.
- `c.repairs.b`: 'ha istaagin jaranjarada ugu sarreysa' leest als 'stop/zet de hoogste ladder niet'; bedoeld is: niet op de bovenste trede staan.
- `c.complaint.b`: 'ma aha inaad' kan gelezen worden als 'je mag niet'; EN zegt: je hoeft het niet zelf op te lossen.
- `c.dough.w`: 'gacan-gashi' is een handschoen (zo ook in c.dough.b), niet een mouw; 'naar binnen' ontbrak.
- `c.boiler.b`: 'laydhka' betekent stroom/licht, niet aansteker; de aansteker als vonkbron viel weg.
- `be.c.aiprivate.b`: EN zegt 'never'; 'weligaa' ontbrak, zoals elders in de app.

**Teruggestuurd door de tweede lezer** (oude tekst blijft):
- `c.greetvisitor.w`: 'Qiyaas' is vrouwelijk (qiyaasta), dus onderwerpsvorm 'qiyaasi' was juist; 'qiyaasu' is fout.

**Vragen voor een moedertaalspreker** (niet veranderd):
- `be.c.kids.b`: 'Lammaanahaaga ma ilmo ayuu dhalayaa?': klinkt 'ayuu' (hij) natuurlijk voor een partner die bevalt, of beter 'ayay dhalaysaa' of 'Ilmo ma la filaysaan?'
- `be.c.rights.b`: Werkloosheidsuitkering heet hier en in be.c.rights.w 'kaalmada shaqo la'aanta', in be.c.contract.b, be.c.ww en be.c.jobends.b 'gargaarka shaqo la'aanta'. Eén term kiezen?
- `c.angles.a`: 'Xagashani' naast 'xagal qumman' in dezelfde zin (elders ook 'xagalka'): is 'xagal' vrouwelijk (xagasha) of mannelijk (xagalka)? Overal gelijk maken.
- `c.safereason.q`: 'Maxay albaabku u xiran yahay?' (en w.waarom 'maxay'): 'maxay' bij een mannelijk onderwerp; is dit gangbare spreektaal of beter 'Muxuu albaabku u xiran yahay?'
- `c.lift.a.why`: 'oo tiri' is een gebiedende wijs (tel!); EN beschrijft 'en je telt'. Beter 'oo waad tirisaan', of is dit goed zo in een korte uitleg?
- `c.fifo.a`: 'Kan ugu da’da weyn' (de oudste) voor een doos: 'da'' is leeftijd van mensen of dieren. Natuurlijk, of beter 'kan ugu horreeyay' / 'kan ugu duugsan'? (ook c.fifo.a.why en c.fifo.b)
- `c.harvest.a`: 'Ik moet er nog twee doen' staat als 'Laba kale ayaa haray' (er zijn er nog twee over). Goed genoeg, of moet 'moeten' erin ('Laba kale ayaa ii harsan oo waa inaan sameeyo')?
- `s.solar.1`: 'De omvormer hangt op zolder' = 'wuxuu ku dheggan yahay' (zit vastgeplakt). Natuurlijk, of beter 'wuxuu ku xiran yahay' / 'wuxuu ku sudhan yahay'?
- `s.knock.3`: 'Kaarkayga furuhu kuma shaqeeyo albaabkan' (mijn sleutelkaart): klinkt 'kaarkayga furuhu' natuurlijk, of beter 'Kaarka furaha ee aan haysto'?
- `s.complaint.1`: 'Waan ka xumahay inaan taas maqlo' (ook c.complaint.a) is letterlijk 'I am sorry to hear that'. Natuurlijk Somalisch, of korter 'Waan ka xumahay taas'?
- `be.s.insurance.2`: 'Wordt dit terugbetaald?' = 'Tan dib ma loo bixiyaa (ma la daboolaa)?'. Is dit duidelijk, of beter 'Lacagta tan dib ma la iigu celinayaa?'
- `w.uitlaten`: Hond staat hier als 'eey', elders als 'ey/eyga' (w.hond, s.animalsafe.2). Eén spelling kiezen?
- `c.newhome.o3`: 'Weydiiso deriskaagii hore' tegenover 'Weydii' in de andere tips: allebei goed als gebiedende wijs, of overal 'Weydii'?
- `c.boiler.b`: Is 'shidaha sigaarka' een gewoon woord voor aansteker, of beter 'laydhar' / 'kabriid'?
- `c.milking.b`: 'boodh' voor bordje kan ook 'stof' betekenen: duidelijk genoeg, of beter 'calaamad qoran'?
- `a.what.b`: 'Kuma beddelo koorso luqadeed …': leest dit als 'vervangt geen taalcursus', of kan het omgekeerd gelezen worden? Beter 'Ma beddelo …'?
- `be.c.join.b`: 'shaqo tabarucaad ah' en 'Shaqada tabarucaaddu': juiste spelling, of 'tabarruc' zoals in be.c.mychoice.b?
- `c.evacuation.b`: 'Aad meesha isu imaatinka' (ga naar): duidelijk, of beter 'Tag …' omdat 'aad' ook 'zeer' betekent? Idem be.c.join.b en be.c.join.o1.
- `c.kennel.o2`: 'eygu wuu joogi' en in c.kennel.o3 'waad soo noqon' (toekomst zonder 'doonaa'): natuurlijk, of 'wuu joogi doonaa' / 'waad soo noqon doontaa'?
- `c.sickanimal.s`: 'Bakayle ayaan cunin' (en c.festival.p 'Qof ayaan fiicnayn'): kan 'ayaan' als 'ik' gelezen worden? Beter 'Bakayle ma cunin …'?
- `ui.sectorRecreation`: 'Hoteelka' hier, 'hudheel' in alle hoteltips: één woord kiezen?
- `be.c.nextstep.b`: duaal leren heet hier 'waxbarasho labo-geesood ah', in be.c.placement.b 'waxbarashada labada meelood': één term kiezen?

## Kritische controle 2 november 2026, ronde 2: woorden, zinnen en gesprekjes

Per taal las een AI-lezer alle woorden, zinnen, gesprekjes (met de "waarom"), lestitels en
onderwerpnamen, plus de Belgische versies waar die anders zijn: ongeveer 1.500 teksten per taal.
**383 teksten veranderd**, elk gemarkeerd `// nieuw, nalezen (AI-correctie 2 nov 2026)`:

| Taal | fout | twijfel | stijl | totaal |
|---|---|---|---|---|
| Arabisch | 5 | 24 | 5 | 34 |
| Bulgaars | 9 | 17 | 5 | 31 |
| Dari | 3 | 22 | 0 | 25 |
| Duits | 8 | 10 | 1 | 19 |
| Frans | 7 | 11 | 2 | 20 |
| Oekraïens | 18 | 22 | 0 | 40 |
| Perzisch | 4 | 14 | 1 | 19 |
| Pools | 8 | 14 | 8 | 30 |
| Portugees | 6 | 18 | 0 | 24 |
| Roemeens | 10 | 14 | 1 | 25 |
| Spaans | 6 | 31 | 0 | 37 |
| Tigrinya | 47 | 10 | 0 | 57 |
| Turks | 5 | 16 | 1 | 22 |


**Wat vaak terugkwam:**
- **"Mijn itsme-code" zonder "code"** (`be.s.login.3`: bg, fa, prs, ro, tr, uk).
- **De werkgever mag het ID "zien"**, niet opeisen (`c.bsn.a.why`: bg, fa, pl, ro, uk). Dat botste met de les over uitbuiting.
- **"Solliciteren" als "werk zoeken"** (`u.apply`: es, fr, pl). **De stempas als stembiljet** (pl, tr).
- **Engelse bron:** "Saying the task back checks that the order is clear" las als "de opdracht", terwijl de volgorde bedoeld is ("Dus ik moet eerst …?"). De bron is nu "checks what you must do first".
- **Tigrinya:**
  - "Mag ik / Kan ik …?" stond 21 keer in de 3e persoon (ይኽእል, "hij kan"); het moet እኽእል zijn.
  - 6 ik-zinnen stonden ook in de 3e persoon.
  - Amhaarse vormen vervangen: ነጻ werd ናጻ, ቀዝቃዛ werd ዝሑል, ኣገልግሎት werd ግልጋሎት.
- **Termen:**
  - doos, gemeente (uk: overal муніципалітет), cliënt in de zorg (pt utente, fr résident);
  - Belastingdienst;
  - ziekenfonds (ro: "casă de sănătate" is een kliniek).
- **Spaans:** woorden uit Spanje die in Latijns-Amerika iets anders betekenen, krijgen het tweede woord erbij (taquilla/casillero, fichar/marcar, carretilla elevadora/montacargas).
- **x-vormen:** waar een natuurlijke neutrale zin bestaat, is de schuine streep weg. In de verleden tijd van de 1e persoon (pl, uk, bg) blijft hij soms staan: daar is geen goede neutrale vorm.

**Nog open:** de lezers merkten dat in een aantal talen (es, pt, ro, pl, uk) nog oudere x-vormen
met een schuine streep staan waar het Nederlands een ik-zin heeft. Dat is een keuze per taal.
`w.bijzonderheid` ("de deur") is geen bronfout: het woord veranderde, de id bleef.

## Kritische controle 2 november 2026 (alle 13 hulptalen)

**Hoe.** Twee lagen.
1. *Automatisch, over alles* (48.881 teksten, `npm run review:export -- --alles`):
   - plekhouders, getallen en termijnen, links, mail en telefoonnummers;
   - schrift en letters per taal (Russische letters in Oekraïens of Bulgaars, Arabische ي/ك in Perzisch, ş/ţ in Roemeens, ñ in Portugees);
   - Spaanse ¿¡, vraagtekens, haakjes, weggevallen Nederlandse termen;
   - aanspreekvorm per taal, Dari tegenover Farsi, Europees tegenover Braziliaans Portugees;
   - zinnen die in één taal ontbreken (vergeleken met de andere talen en met de m/f/x-vormen).
2. *Een AI-reviewer per taal* (15 lezers, Arabisch en Tigrinya in twee delen):
   - las alle schermteksten (Scherm, Over, Wat kun je nu?) en alle tips over veiligheid, werk en contract, loon, verlof en ziekte, werk kwijt, uitbuiting, regels en rechten, wonen en papieren, gezondheid en hulp vragen, NL en BE (ongeveer 1.000 teksten per taal);
   - zocht naar betekenis, grammatica en vorm, woordkeus en onnatuurlijke zinnen.

   *Niet* door een lezer gezien: de losse woorden, zinnen en gesprekjes, en de tips van de andere onderwerpen. Die hadden alleen de automatische controle.

**Uitkomst.**
- De automatische controle vond geen kapotte plekhouders, links of telefoonnummers. Ook geen Russische letters in het Oekraïens en het Bulgaars, geen Farsi in het Dari, en geen Braziliaans in het Portugees.
- In de tips over rechten en veiligheid vond geen enkele lezer een fout getal, termijn, percentage of omgekeerde voorwaarde. Twee uitzonderingen:
  - Tigrinya `c.health.b` (x): de zin over werken onder 18 ontbrak;
  - Arabisch `be.c.newjob.w`: het werkwoord stond in de verkeerde vorm, zodat het leek alsof de leerling geld neemt, in plaats van het uitzendkantoor.

**Veranderd: 419 teksten, elk gemarkeerd `// nieuw, nalezen (AI-correctie 2 nov 2026)`**, dus terug op de lijst voor de vrijwilligers:

| Taal | fout | twijfel | stijl | totaal |
|---|---|---|---|---|
| Arabisch | 14 | 27 | 32 | 73 |
| Bulgaars | 12 | 20 | 5 | 37 |
| Dari | 14 | 1 | 0 | 15 |
| Duits | 2 | 1 | 15 | 18 |
| Frans | 13 | 11 | 27 | 51 |
| Oekraïens | 8 | 5 | 17 | 30 |
| Perzisch | 8 | 6 | 2 | 16 |
| Pools | 6 | 1 | 12 | 19 |
| Portugees | 10 | 8 | 5 | 23 |
| Roemeens | 4 | 6 | 8 | 18 |
| Spaans | 18 | 6 | 11 | 35 |
| Tigrinya | 18 | 43 | 1 | 62 |
| Turks | 7 | 7 | 8 | 22 |

Daarnaast is een verbeterde vaste slotzin onder de tips overal doorgezet:
- Arabisch, x-vorm: "يمكن سؤال …" in plaats van "السؤال عند …" (8 teksten);
- Tigrinya: "ብዛዕባ ኩነታትካ፡" in plaats van "ንኹነታትካ፡", dat las als "vraag je situatie" (93 teksten).

De slotzin moet in elke tip gelijk zijn aan `be.closing.*`, anders wisselt de app hem niet voor de Belgische versie.

Nog na te lezen (29 november 2026): de neutrale x-vorm van de Nederlandse misbruikregel
(`be.closing.abuse.nl`) in het Arabisch ("للوضع الشخصي: يمكن سؤال النقابة أو Juridisch Loket أو FairWork")
en Tigrinya ("ብዛዕባ ኩነታትኩም፡ … ሕተቱ"), en daarmee het einde van de x-vorm van zes tips
(`c.deductions`, `c.agencyhome`, `c.latepay`, `c.debt`, `c.inspection`, `c.discrimination`). Die
eindigden met de mannelijke regel.

**Wat vaak terugkwam (let hierop bij nieuwe teksten):**
- *De Engelse bron was dubbelzinnig.* "I can repeat a task" (`kjn.u.tools.2`) werd in elf talen "een taak opnieuw doen", terwijl de opdracht terugzeggen bedoeld is. "Under 18? Then you may work fewer hours" las als een keuze, niet als een grens. Beide bronnen zijn aangepast en de vertalingen ook.
- *Eén begrip, meerdere woorden.* De lezer denkt dan dat het om iets anders gaat. Voorbeelden:
  - onderwerp ↔ thema: fr thème/partie, ro temă, bg раздел, tr ünite;
  - coach: pl trener, bg коуч, es coach;
  - gemeente: uk громада;
  - zorgverzekering: bg осигуровка;
  - interimkantoor: fa/prs آژانس;
  - finiquito/liquidación (es), pré-aviso/aviso prévio (pt), série/sequência (pt).
- *Klacht en bezwaar door elkaar* (fr: beide "réclamation"). Bezwaar is nu "contester la décision".
- *x-vormen met een schuine streep* ("blessé / blessée", "ранен / ранена"): dat is niet genderneutraal. Waar het kan, staat er nu een neutrale zin.
- *Mannelijke vormen in teksten zonder m/f-vorm.* Bijvoorbeeld ar اقرأ, ti መሰላትካ, ro "ești trecut", pl "samozatrudniony".
- *Keuzes in een andere werkwoordsvorm dan de rest* (es/pt `be.c.agency.o1`, `be.c.permit.o1/o2`): de gebiedende wijs verraadde het goede antwoord.
- *Letterlijke vertalingen:*
  - "words stronger" werd "stevigere woorden" (es/pt/ar);
  - "kort" werd "en court / em curto / en corto";
  - "over mijn grens" werd letterlijk vertaald (de/es/uk/bg);
  - "par une agence" in het Frans is nu overal "via une agence".
- *Amhaarse woorden in het Tigrinya:* ተሞክሮ, ቅጂ, ቅናሽ, ጉርሻ, ተረኛ.
- *Arabisch:* in een paar Belgische tips spreken de m- en f-vorm de leerling niet direct aan (onpersoonlijk, "يجب إخبار …"), terwijl de Nederlandse versies dat wel doen. Niet veranderd; graag meenemen bij het nalezen.

**Bewust niet veranderd:**
- `ui.phrasebook`, `ui.phrasebookHint`, `ui.cultureTips(Hint)`. De Nederlandse tekst daarvan hoort bij het scherm van Werkregels ("Wie bel je?", "Alle regels"). De hulptalen volgen terecht het Engels (Noodzinnen, Werkvloer-tips).
- `a.how.b`: daar zegt elke taal "je ziet het ook in het Pools" in plaats van de zin over Engels.

**Nog open voor een moedertaalspreker:**
- Alles met de markering hierboven.
- Perzisch: de oudere schermteksten gebruiken شما, de tips en nieuwere teksten تو (`ui.workTry` staat nu gelijk aan de rest van zijn scherm).
- De losse woorden, zinnen en gesprekjes zijn alleen automatisch gecontroleerd.

## Nieuw 31 oktober 2026: "Waarom Vloertaal?", de nieuwe testversie-tekst en "Wat is er nieuw?" (alle talen)

In `src/i18n/about/*.ts`: `a.story` (het verhaal van Xavier, ik-vorm), `a.beta.b` (nieuwe "we"-tekst) en de
ui-keys `whatsNew`, `newsInDutch` en `upcomingNow`. Alles `// nieuw, nalezen`, met AI vertaald vanuit het Engels.

- **Arbeidsbemiddelaar** als gewoon beroep: ar مستشار توظيف, ti ኣማኻሪ ስራሕ, fa/prs مشاور کاریابی, uk консультант
  із працевлаштування, tr iş danışmanı, pl pośrednik pracy, ro consilier pentru locuri de muncă (twijfel: is er
  een gewoner woord?), bg трудов посредник, es orientador laboral, pt técnico de emprego, fr conseiller emploi,
  de Arbeitsvermittler.
- **Het verhaal** heeft geen gendervormen (de ik is Xavier, een man: pl "zacząłem", uk "створив", es/pt "solo/sozinho",
  fr "tout seul", bg/de "сам/allein"). **De we-tekst** spreekt de lezer aan: ar m/f, ti m/f/x (x = meervoud/beleefd);
  de andere talen zijn genderneutraal geschreven (uk/pl "Бачиш/Widzisz" in plaats van een verleden tijd).
- **Tigrinya:** "ስራሕ ጽቡቕ ኣይከይድን" voor "een baan gaat mis" en "ስራሖም ከይጠፍኦምን" voor "hun werk houden": natuurlijk?
- **Perzisch** gebruikt برنامه voor "app", **Dari** اپ, zoals elders in die bestanden. Beide in شما.
- **Turks:** "Bazen bir iş yine de kötü gidiyor" voor "Soms gaat een baan toch mis": natuurlijk?
- **Pools:** "Czasem mimo to coś w pracy idzie nie tak" is vrij vertaald.

## Spaans, Portugees, Frans en Duits (nieuw, 30 oktober 2026)

Vier nieuwe hulptalen (x4b5/vloertaal#129): met AI vertaald vanuit het Engels, daarna door een tweede
AI-lezer per taal nagelezen en verbeterd (es 32, pt 21, fr 34, de 30 veranderingen). Nog door geen
mens nagekeken: `reviewed: false`. Keuzes: Spaans neutraal (tú, geen vosotros), Portugees Europees
(pt-PT, tu), Frans uit Frankrijk (tu), Duits uit Duitsland (du, geen genderobjecten).

**Alle vier:** een themanaam mag sinds 30 oktober 4 woorden zijn (was 3), zodat "Leven in Nederland" het land
voluit noemt: "Vivir en Países Bajos", "Viver nos Países Baixos", "Vivre aux Pays-Bas", "Leben in den Niederlanden".
Spaans laat het lidwoord weg ("los Países Bajos" zou 5 woorden zijn): klopt dat zo? De letterlijke vertalingen
van gezegden (`*.lit`) zijn bewust letterlijk.

**Spaans (`es`)**
- Woorden van Spanje of van Latijns-Amerika: "nómina", "fichar", "taquilla", "computadora" (naast "ordenador"), "enfadado/enojado".
- "encargado/encargada" voor de leidinggevende; "encargo" voor een opdracht van het uitzendbureau (in Spanje "misión").
- "el cliente" in de zorg ("el usuario" of "el paciente" is gewoner).
- `c.names.p` "Soy nuevo aquí" blijft mannelijk (de spreker is Ali).

**Portugees (`pt`)**
- "o patrão / a patroa" voor de baas, "chefe" voor de leidinggevende, "missão" voor een opdracht.
- "cliente" in de zorg ("utente" is gewoner in Portugal).
- `c.names.p` "Olá, sou Ali." ("sou o Ali" is natuurlijker).
- `s.client.2`, `c.client.p` ("Eu ajudo a vestir-se") zonder voornaamwoord: het geslacht van de cliënt is niet bekend.
- `ui.byTheme` "Por capítulo".

**Frans (`fr`)**
- Aanhalingstekens “…” in plaats van « » (de code die citaten splitst kent « » met spaties niet).
- "parrain/marraine" voor buddy; "responsable" voor de leidinggevende, "patron" voor de baas.
- "Tu travailles par une agence" ("via une agence" is natuurlijker).
- `ui.wrongTapsN` "Mauvaises touches"; `c.easy.q` "Tu peux aider un moment ?" ("me donner un coup de main").
- "service de garde des médecins" voor huisartsenpost; "À plus, Ali" onder een bericht.

**Duits (`de`)**
- In zinnen alleen de mannelijke vorm ("dein Vorgesetzter", "Kollegen"); woorden voor personen met beide vormen.
- `s.people.3` "Ich bin neu im Team." (zonder genderobject kan "ein neuer Kollege / eine neue Kollegin" niet).
- Vaste termen: Zeitarbeitsfirma, Einsatz, Abrufkraft, Karenztag, Staplerschein, Notaus, Pflegefachkraft, Hausarzt-Notdienst.
- Smaak: "Dein Vertrag geht 3 Monate" ("läuft"), "Ist etwas?", "Wusstest du?", "Die Frau / Der Herr".

## Algemeen (alle talen met grammaticaal geslacht)
Zinnen als "Ik ben nieuw", "Ik ben een nieuwe collega", "Ik ben ziek" en "Ik ben te laat" staan in de
mannelijke vorm (Arabisch, Pools, Oekraïens, Roemeens, Bulgaars, Tigrinya). Op termijn: varianten per geslacht.

Beleefde vragen aan een leidinggevende ("Kunt u dat herhalen?", "Kunt u langzamer praten?") gebruiken
de beleefdheidsvorm, net als het Nederlandse "u".

## Tigrinya (`ti.ts`) — hele bestand laten nakijken
Vooral: kas (ግሪንሃውስ), helm (መከላኸሊ ርእሲ), dienst (ፈረቓ ስራሕ), paprika (ፐፐሮኒ), komkommer (ኩኩምበር),
plukken (ምቕራም), krat (ካሸታ), tomaat (ኮሚደረ), wc (ሽቓቕ), doos (ሳጹን), hesje, heftruck (ፎርክሊፍት),
te laat (ደንጒዩ). Bij "zeven uur" (s.shift.1): controleren dat dit als Europese tijd wordt gelezen,
niet als Ethiopische/Eritrese kloktijd.

## Dari (`prs.ts`)
Afghaanse woorden gebruikt (تشکر, بادنجان رومی, داکتر, تشناب, گدام, کراچی, قطی …). Controleren:
krat (صندوق حاصل), pauze (وقت استراحت), stelling (الماری), paprika (مرچ شیرین), rooster (تقسیم اوقات کار),
oogsten (حاصل‌برداری), en of ایمنی overal de beste keus is voor "veiligheid".

## Perzisch (`fa.ts`)
Krat (سبد), hesje (جلیقهٔ ایمنی).

## Arabisch (`ar.ts`)
Pallet (المنصة الخشبية), kas (البيت الزجاجي), krat (صندوق الحصاد).

## Oekraïens, Turks, Pools
"Klaar" als готово / bitti / gotowe; Turks "barkod okuyucu" voor scanner; Pools "wózek" (kar) lijkt op
"wózek widłowy" (heftruck); Turks gebruikt "Hollandaca".

## Roemeens, Bulgaars
Werkwoorden in het Bulgaars in de 1e persoon (er is geen infinitief). Heftruck: motostivuitorul / мотокарът.
Krat: lada / касетката. "Klaar": gata / готов.

## Chatgesprekken (`c.*`, alle talen)
De korte dialogen ("Wanneer begint je dienst?" → "Morgen om zeven uur.") gebruiken informeel "je", net als in het
Nederlands. "Ben je ziek?" en "Ja, ik draag hem." (de helm) staan in de mannelijke vorm waar de taal dat
vraagt. `inARow` is een sjabloon: `{n}` moet blijven staan (de test controleert dat).

## Werkvloer-tips en unit "Samenwerken" (`src/i18n/culture/*.ts`)
Ook met AI vertaald. De Nederlandse voorbeeldzinnen tussen aanhalingstekens ("je", "Zeg maar je, hoor!",
"trakteren", "Afspraak is afspraak" …) blijven bewust Nederlands. Ook de inhoud zelf graag laten checken
door iemand met NT2- of HR-ervaring (ziekmelden, beschermingsmiddelen, privacy).

- **Alle talen:** "bijna-ongeluk" is meestal omschreven, geen vaste veiligheidsterm (bv. Turks *ramak kala*,
  Roemeens *incident periculos*). Oekraïens en Pools gebruiken mannelijke vormen voor de leerling.
- **Tigrinya:** hele bestand nakijken; vooral bijna-ongeluk (ቁሩብ ተሪፉዎ ዝነበረ ሓደጋ), "dwarszitten" (ዘሸግረካ),
  uitzendbureau (ኤጀንሲ ስራሕ), overwerken, "niet fijn" (ዘየሐጉስ), "beledigd voelen".
- **Dari:** Afghaanse woorden gekozen (گپ زدن، قهر، ناوقت، نان چاشت، تفریح، دفتر کاریابی، وعده …);
  bewust geen خفه شدن (betekent in Iraans Perzisch "hou je mond").
- **Perzisch:** cijfers deels Perzisch (۱۵), tijd 7:00 in Latijnse cijfers.
- **Arabisch / Perzisch / Dari:** bij "je"/"u" en "Afspraak is afspraak" staat een korte uitleg tussen haakjes.
- **Turks:** "kar" vertaald als *araba* (vaag; *el arabası* of *transpalet* kan beter). "Mister Mark" → *Mark Bey*.
- **Pools:** veiligheidsregels als *Zasady BHP*.
- **Roemeens / Bulgaars:** "taart" als *prăjitură* / *торта*; "afspraak" ook als "afspraak bij de dokter" (*programarea*).

## Controle door AI-agents (oktober 2026)

Omdat er nog geen moedertaalsprekers beschikbaar waren, heeft per helptaal een AI-agent alle teksten
nagelopen (~1.400 per taal: app, uitleg, werkvloertips en werk-units). Methode: elke vertaling vergelijken met het
Nederlands, terugvertalen, en letten op betekenis, taalvariant, "u"/"je", eenvoud en duidelijkheid bij
veiligheid, ziekte, loon en rechten. Duidelijke fouten (A = verkeerde betekenis, B = onnatuurlijk, verkeerde
variant of vorm) zijn verbeterd; twijfel is niet aangepast maar staat hieronder als vraag. Een tweede,
onafhankelijke agent heeft alle 297 wijzigingen nagekeken: 296 goed, 1 verbeterd (Roemeens `c.newjob.p`).

**Dit vervangt geen moedertaalspreker.** `reviewed` blijft `false`. Eigen inschatting van de agents:
Roemeens, Turks, Pools, Bulgaars, Oekraïens, Perzisch, Arabisch middel-hoog; Dari middel; Tigrinya middel-laag.
Prioriteit voor een echte controle: **Tigrinya, dan Dari**.

Per taal: wat is verbeterd en welke vragen nog open staan voor een moedertaalspreker.


### `ro` — vertrouwen middel-hoog — 3 A, 27 B, ~15 C

- **A (betekenis):** vakantiegeld was "indemnizația de concediu" (= loon tijdens verlof) → "prima de vacanță"; c.extra.w "eerder van het werk weg" → "van de firma weg voor uitbetaling"; c.time.o2 dubbelzinnig fout antwoord.
- **B (vorm/woordkeus):** u-vorm in 12 zinnen (Dutch "u"), "neerlandeză"→"olandeză", calques (cutia merge, Numele meu este), "20 de zile"-grammatica via labelvorm.
- **Vragen:** meervoud "20 de zile" (code), oproepkracht "lucrătorul la chemare", aproape-accident vs incident periculos, uitkering "ajutorul social", BSN-calque, vakantiegeld bevestigen, Android-instellingsnaam TTS.

### `tr` — vertrouwen middel-hoog — 0 A, 20 B, 17 C

- **B (vorm/woordkeus):** u-vorm in 11 zinnen; sectorCare "Bakım" (=onderhoud) → "Sağlık ve bakım"; s.respect.2 "past me niet" → "vind ik niet oké"; w.vrij "boş" → "izinli"; u.contact; c.illness.p "weer beter"; doos=kutu consistent.
- **Vragen:** klaar "bitti/hazır", scanner "el terminali"?, bijna-ongeluk + "ramak kala", vertrouwenspersoon "güven danışmanı", cliënt "danışan", uitzendbureau consistent, "Aferin!" betuttelend?, "o kadar" toon, "eşkenar dörtgen" te moeilijk, "Pardon!" vs "Kusura bakma!".

### `prs` — vertrouwen middel — 1 A, 44 B, ~12 C

- **A (betekenis):** w.vrij "بی‌کار" (= werkloos) → "رخصت (کار ندارید)".
- **B (vorm/woordkeus):** 16 UI-teksten mengden tu/shoma → shoma; خفه (Iraans "hou je mond") nog in c.respect.q → غمگین; نگه کردن (leest als "kijken") → نگه داشتن (14 keys); "1 می" → "1 ماه می"; رایگان → مفت; stelling رف consistent; "vroeg" وقت → زود.
- **Vragen:** chats met Nederlands "je" staan in beleefde shoma (bewust?), veiligheid ایمنی vs مصئونیت, تفریح کردن = pauze of plezier?, چپ (stil) = چپ (links) verwarrend, iOS-deelknop naam, oproepkracht, vertrouwenspersoon, krat/paprika/rooster uit eerdere lijst.

### `pl` — vertrouwen middel-hoog — 2 A, 29 B, ~20 C

- **A (betekenis):** c.smoking.b "niet roken op het werk" miste "binnen"; c.kitchen.o3 "noten kiezen" → "zelf uit het gerecht halen".
- **B (vorm/woordkeus):** u-vorm (pan/pani) 10 zinnen; kar "wózek" (leek op heftruck) → "wózek ręczny"; klaar "gotowe" → "skończone, gotowe"; doos = karton consistent; uitchecken "wymeldować" (= adres uitschrijven) → "odbić się na wyjściu"; grammatica.
- **Vragen:** meervoud 2–4 (CODE), kar-jargon, bijna-ongeluk BHP-term, iOS-label, "pierścionek" bij man, "bójkę" vs "kłótnię", mannelijke vormen.

### `bg` — vertrouwen middel-hoog — 3 A, 30 B, 12 C

- **A (betekenis):** certEarnedHint las als opdracht "Maak alle lessen af"; c.hygiene.w "baas MAG niet weten" → "hoeft niet te weten"; c.boundaries.q "doe niet zo moeilijk" = "speel niet hard-to-get" (seksuele ondertoon) → "overdrijf niet".
- **B (vorm/woordkeus):** meer zinnen die als opdracht lazen, u-vorm, ongeluk-term consistent, "te laat", "niet oké" ≠ "oneens", overuren "worden betaald".
- **Vragen:** iOS-labels, bijna-ongeluk-term, klaar "готов", doorbetalen, Здравейте/Здравей.

### `uk` — vertrouwen middel-hoog — 2 A, 27 B, ~20 C

- **A (betekenis):** c.time.o2 fout antwoord leek goed; c.warning.w paspoort-zin draaide betekenis om (alsof terugnemen = controle).
- **B (vorm/woordkeus):** ти/ви mix, rechten "kan niet" → "mag niet" (4), "binnenroepen voor werk", DigiD "вхід" (=ingang) → "логін", pallet/beschermingsmiddelen consistent, "doe niet zo moeilijk".
- **Vragen:** meervoud 2–4 (CODE), bijna-ongeluk, iOS-label, loonheffingskorting, referentie-zin, diploma waarderen, klaar.

### `fa` — vertrouwen middel-hoog — 0 A, 47 B, 14 C

- **B (vorm/woordkeus):** UI-instructies mengden tu/shoma → shoma (16); woord/کلمه consistent; ziek بیمار → مریض (ook "ziek?" las als "ziekte?"); helm "op je hoofd zetten"; ongeluk تصادف (= botsing) → حادثه; sieraden جواهر (= alleen kostbare) → زیورآلات; diploma "zelf beoordelen" → "laten beoordelen"; afsluiting "با سلام" fout.
- **Vragen:** korte knoppen nog tu-imperatief, uitkering مستمری (= pensioen in Iran?), oproepkracht, eigen risico, bijna-ongeluk, vertrouwenspersoon, hesje.

### `ar` — vertrouwen middel-hoog — 1 A, 29 B, 22 C

- **A (betekenis):** s.newjob.3 "werk zoeken is gratis" las als "onbetaald werk zoeken" → "kost geen geld".
- **B (vorm/woordkeus):** "op tijd" في الوقت → في الوقت المحدد (consistent); identiteitsbewijs = ook paspoort; brief (post) ≠ bericht (sms); LMRA "op het laatste moment" (klonk als te laat) → "vlak voor de start"; "alleen"-fouten (paspoort, roken, reizen); "zaterdagavond" = vrijdagavond in Arabisch; "doe niet zo moeilijk".
- **Vragen:** u-vorm (يمكنك vs حضرتك), cliënt العميل in zorg, borg vs verzekering التأمين, vrouwelijke vormen, maandnamen Levant/Irak, pallet-woord, oproepkracht/eigen risico/zorgtoeslag/LMRA begrijpelijk?, meervoud vanaf 11 (CODE).

### `ti` — vertrouwen middel-laag — 3 A, 22 B, ~15 C

- **A (betekenis):** drie kloktijden uitgeschreven ("ሰዓት ሸውዓተ") → leesbaar als Ge'ez-tijd (7 = 13:00) → alleen cijfers.
- **B (vorm/woordkeus):** u-vorm 10 zinnen; Amhaars woord sieraden → ስልማት; c.je.w "liefdevol, wil dichterbij" (romantisch bij vrouwelijke leidinggevende) → "teken van vriendelijkheid"; "met liefde" voor "vriendelijk"; paspoort "alleen"; grammatica/typo.
- **Vragen:** werkwoordsvorm እ-/ይ-, dienst ፈረቓ (Amhaars?), identiteitsbewijs woordvolgorde, knikken = ja of nee schudden?, ፍቕራዊ (vriendelijk/liefdevol), ክረምቲ zomer/winter, pesten-woord, boor, helm ካስኮ, ሐ/ሓ spelling, lezen Eritreeërs "7:00" als Europese tijd?

## Blinde terugvertaling (oktober 2026)

Een tweede controle, strenger dan de eerste. Per helptaal twee stappen, door twee verschillende AI-agents:

1. **Blind terugvertalen.** Agent 1 kreeg alleen de vertaalde teksten met hun sleutel (ook alle m/v-vormen),
   zonder Nederlands of Engels. Hij vertaalde alles zo letterlijk mogelijk terug naar het Engels: wat een lezer
   echt begrijpt, met notities bij twijfel, verkeerde variant of moeilijke woorden.
2. **Vergelijken en verbeteren.** Agent 2 legde die terugvertaling naast het Nederlands en Engels. A = verkeerde
   of omgekeerde betekenis, gevaarlijke dubbelzinnigheid (veiligheid, gezondheid, rechten, loon) of verkeerd
   geslacht; B = onduidelijk, onnatuurlijk, verkeerde variant, inconsequent of ontbrekende vrouwelijke vorm.
   Alle A en bijna alle B zijn direct verbeterd in `src/i18n/**`; `tests/i18n.test.ts` slaagt. Twijfel is niet
   aangepast maar staat hieronder als vraag.

De aantallen zijn hoger dan bij de eerste controle: nu is per sleutel en per m/v-vorm geteld (1.585–2.152
teksten per taal), en de blinde terugvertaling laat dubbelzinnigheid zien die je mist als je de bron al kent.
Totaal: **88 A en ~560 B**. `reviewed` blijft `false`.

### Eerst nakijken: veiligheid

Deze vragen gaan over veiligheid en gezondheid. Een verkeerd woord kan hier echt schade doen.

- [ ] **`ti`** `s.kitchen.3`, `c.kitchen.q`, `c.kitchen.s`, `c.kitchen.o3`: "ለውዝ" voor noten: betekent dat alle noten, of alleen pinda's? Belangrijk voor allergie.
- [ ] **`ti`** `s.danger.1`, `c.cleansafe.b`, `c.cleansafe.p`, `c.cleansafe.a.why`: Natte vloer staat nu overal als "ጠሊሉ" / "ዝጠለለ" ("ርሑስ" betekent ook "gelukkig/gezegend", zie ርሑስ መዓልቲ ልደት). Is "መሬት ጠሊሉ እዩ" voor iedereen duidelijk "de vloer is nat (glad)"?
- [ ] **`ti`** `w.damp`: "ትኪ (ጋዝ)" betekent "rook". Wat is het juiste woord voor damp/dampen (bijv. van schoonmaakmiddel)?
- [ ] **`fa`/`prs`** `w.valbeveiliging`, `s.site.2`, `c.site.a`: "کمربند ایمنی/مصئونیت" kon gelezen worden als autogordel. Nu: "کمربند ضد سقوط" (fa) / "کمربند ضد افتادن" (prs), met "هارنس" bij het woord. Klopt dit op de bouwplaats?
- [ ] **`uk`** `c.phone.q`, `w.machine`, `l.line`, `c.line`, `c.understood.s`: "машина": duidelijk als fabrieksmachine, of leest het als "auto"? Beter "верстат" / "обладнання"? (Telefoon bij de machine, lopende band.)

Daarna, omdat het meteen opvalt:

- [ ] **`ar`** `c.texting.p#f`: de vrouwelijke vorm ondertekent met "(اسمك)" ("je naam") in plaats van "Ali".
  Natuurlijk, of liever een vrouwennaam? Zie ook "Nederlandse bron" hieronder.

### Algemeen

- **"Code", niet "wachtwoord".** Het toegangsscherm vraagt om een code. `ui.password`, `ui.unlockHint` en
  `ui.wrongPassword` zeggen nu in alle negen talen "code" (kod, код, کد, الرمز, ኮድ …), net als het Engels in
  `types.ts`. "Wachtwoord" staat nergens meer in `src/`.
- **Meervoud** (Pools, Oekraïens, Arabisch: 2–4, 11+ enz.) was een taak voor de code, niet voor de vertaling.
  Teksten met `{n}` kiezen nu hun vorm via `Intl.PluralRules`. Die nieuwe meervoudsvormen zijn nog niet blind
  teruggekeken: graag meenemen bij de controle door een moedertaalspreker.
- **Slotzin bij uitbuiting.** "Vraag het je werkgever" paste niet bij tips over misbruik door de werkgever.
  Daarvoor komt een aparte slotzin (vakbond, Juridisch Loket, FairWork); de vertalingen volgen het Engels.
- **Nederlandse bron:** "Ali" (man) ondertekent ook berichten van vrouwen (`c.texting.p`, `c.names.p`,
  `s.callin.1`). Lange juridische tips (`c.contract.b`, `c.bsn.b`, `c.housing.b`, `c.rights.b`) zijn zwaar voor
  laaggeletterden. Dat is de inhoud, niet de vertaling.

Per taal: aantallen, de belangrijkste verbeteringen en de open vragen.

### `ro` — 4 A, 36 B — 6 vragen

1641 teksten vergeleken (32 B verbeterd, 4 B als vraag).

**Verbeterd (belangrijkste A):**

- c.interview.b: *sarcină* (= zwangerschap én taak) in een rechtentekst → "o sarcină (dacă aștepți un copil)".
- c.privacy.b (m/f): medicijnregel draaide om ("niet geven als je niet getraind bent én geen toestemming hebt") → "alleen als je getraind bent en het mag".
- c.hygiene.w: *mașini* las als "auto's" (niet rijden of met auto's werken) → *utilaje* (machines); ook in c.phone.\*, c.understood.\*, c.translate.b.
- B: "code" i.p.v. "parola"; #f-vormen toegevoegd (c.names.p, s.rights.2, c.hygiene.\*); uitkering *ajutorul social* (bijstand) → *indemnizația*.

**Vragen voor een moedertaalspreker:**

- [ ] `ui.voiceNone`: Is "(Redare text în vorbire)" de echte menunaam op Android/iOS? Android zegt vaak "Transformarea textului în vorbire".
- [ ] `w.oproepkracht`, `c.contract`, `c.contract.b`: "lucrătorul la chemare" / "munca la chemare" voor oproepkracht: begrijpelijk, of is "la cerere" beter? (Overal hetzelfde gebruikt.)
- [ ] `w.pesten`, `c.respect.a`, `c.respect.b`, `c.respect.a.why`, `c.gossip.b`: Klinkt "hărțuire" / "mă hărțuiește" voor pesten te seksueel? Beter "mă necăjește" of "bullying"?
- [ ] `w.verpleegkundige`, `s.privacy.2`, `c.privacy.a`, `c.privacy.o1`, `c.privacy.b`: "asistenta (medicală)" is vrouwelijk, het Nederlands is neutraal. Is dat goed, of liever "asistentul/asistenta"?
- [ ] `ui.settingsLangMe`: Nieuw: "Limba și profilul tău". Past dat bij een onderdeel met hulptaal en geslacht?
- [ ] `ui.pocketCard`: Nieuw: "Fișă de buzunar" (was "Fițuică" = spiekbriefje). Natuurlijk voor een zakkaart?

### `tr` — 0 A, 38 B — 7 vragen

1585 teksten vergeleken.

**Verbeterd (belangrijkste A):**

- Geen A. Belangrijkste B: *İşte* ("hier is…" / "op het werk") → *İş yerinde* in ~15 teksten.
- LMRA *son dakika* (= "laatste nieuws" / "op het laatste moment") → "vlak voor het werk" (s.site.3, c.site.b).
- *serbest* (kan "gratis" lezen) → "mag altijd" (c.line.w, d.agree.a.why); w.uitkering *sosyal yardım* (bijstand) → *ödenek*.

**Vragen voor een moedertaalspreker:**

- [ ] `w.client`: "danışan (bakım verdiğin kişi)": "danışan" betekent meestal cliënt van een hulpverlener. Is "bakım alan kişi" beter, in de hele zorg-unit?
- [ ] `w.training`, `w.opleiding`: Beide "eğitim": in het Turks niet te onderscheiden. Helpt "kurs/eğitim" tegenover "mesleki eğitim, öğrenim"?
- [ ] `w.vertrouwenspersoon`, `s.boundaries.3`, `c.boundaries.b`, `c.boundaries.w`, `c.respect.b`: "güven danışmanı" (+ uitleg): bestaat er een gangbaardere term, zoals "güven kişisi" of "gizli danışman"?
- [ ] `w.vakantiegeld`, `c.extra`: "tatil parası (yılda bir ödenen yasal ek ücret)": is de nieuwe uitleg natuurlijk? Of "tatil ödeneği"?
- [ ] `s.cleaning.2`: "Koridoru süpüreceğim": betekent "süpürmek" hier duidelijk stofzuigen?
- [ ] `c.contract.b`, `c.bsn.b`, `c.housing.b`: Lange juridische teksten: inhoudelijk goed, maar zwaar voor laaggeletterden. Vereenvoudigen?
- [ ] `ui.dayStreak`: "günlük seri": natuurlijk voor een reeks dagen op rij?

### `prs` — 6 A, ~100 B — 14 vragen

1585 teksten vergeleken (in twee rondes).

**Verbeterd (belangrijkste A):**

- c.leave.a.why: *کی؟* leest in Dari als "wie?" → *چه وقت؟*.
- c.doctor.a.why: dienstdoende arts → *مرکز داکتر خانوادگی* (huisartsenpost), zoals in de dialoog.
- d.speakup.q: "Welk probleem?" → "Is er iets?" (*مشکلی هست؟*); c.speakup.o2: *چپ بمانید* (stil / links) → *خاموش بمانید*.
- ui.unlockHint / ui.wrongPassword: *رمز* (wachtwoord) → *کد*.
- B: hele *.a.why*-blok van Iraans Perzisch naar Afghaans Dari (سؤال→سوال, هلندی→هالندی, نه→نی …); emmer *سطل* → *بالتی*.

**Vragen voor een moedertaalspreker:**

- [ ] `w.prullenbak`, `s.cleaning.3`: "سطل کثافات": natuurlijk in Afghanistan, of is "دبهٔ کثافات" / "کثافت‌دانی" beter (emmer is nu بالتی)?
- [ ] `c.time.p`: "بسِ من ناوقت آمد": is duidelijk dat het om de bus gaat (بس = ook "genoeg"), of beter "موتر بس" / "سرویس"?
- [ ] `c.ask.b`, `c.ask.o2`, `c.understood.o2`: Knikken als "سر خود را به معنای بلی تکان بدهید": natuurlijk of te omslachtig?
- [ ] `c.hygiene.a.why`: "مقررات حفظ‌الصحهٔ غذا": juist register voor "regels voor schoon eten"?
- [ ] `c.gear.a.why`: "بلی، کلاه سرش است": natuurlijk voor "ja, hij heeft hem op"?
- [ ] `c.cleansafe.a.why`: "هوشدار": juiste spelling, of "هوشیاری" / "خبر دادن"?
- [ ] `w.lopendeband`: "خط تولید، بلت انتقال": is "بلت انتقال" het gewone Afghaanse woord voor lopende band?
- [ ] `ui.installAdd`, `ui.iosStep2`: "افزودن به صفحهٔ اصلی" is het Perzische iOS-label. Goed zo voor Dari-sprekers?
- [ ] `ui.iosStep1`: "«اشتراک‌گذاری» (شریک ساختن)": de juiste knopnaam om te noemen?
- [ ] `c.kitchen.p`: "آشپز صاحب": te formeel voor een Nederlandse keuken?
- [ ] `s.respect.3`: "بس کنید، این دیگر از حد گذشت.": natuurlijk voor "Stop, dit is mijn grens"?
- [ ] `w.rust`, `c.health.w`: "استراحت" bewust als rust (niet pauze, dat is nu تفریح). Goed in Dari?
- [ ] `w.oproepkracht`: "کارگر خواستی": wordt deze nieuwe term begrepen?
- [ ] `c.direct.w`, `c.extra.w`, `ui.certPractice`: "نه" is bewust blijven staan waar het "niet" betekent in een tegenstelling ("X، نه Y"). Goed, of overal "نی"?

### `pl` — 3 A, 38 B — 9 vragen

1683 teksten vergeleken.

**Verbeterd (belangrijkste A):**

- c.gethelp.p (m/f): *wykorzystywana* (klinkt als seksueel misbruik) → *wyzyskiwany / wyzyskiwana* (uitbuiting).
- c.respect.a (+ w.pesten): *dokucza* (plagen, klinkt licht) → *nęka* (pesten).
- B: "kod" i.p.v. "hasło" (ook de Engelse bron in `types.ts`); in-/uitchecken OV → "zbliżyć kartę"; *dzień karencji* → "dzień bez wypłaty".

**Vragen voor een moedertaalspreker:**

- [ ] `ui.gateWho`: "opiekun" voor begeleider/coach: goed, of "koordynator" / "trener"?
- [ ] `c.boundaries.a`, `c.boundaries.p`: "Chcę, żebyś przestał." spreekt alleen een man aan. Zo laten, of neutraal: "Chcę, żeby to się skończyło"?
- [ ] `ui.pocketCard`: "Ściągawka": is de bijklank "spiekbriefje" OK?
- [ ] `ui.wordsStrongerN`, `ui.wordsStrongerOne`: De meervoudsvormen zeggen nu "{n} słowo/słowa/słów lepiej utrwalone", maar ui.wordsStrongerOne nog "{n} słowo mocniej". Natuurlijk naast het ▲-getal, en welke formulering moeten beide krijgen?
- [ ] `c.hygiene.a#m`: "zdjąłem pierścionek": is "pierścionek" natuurlijk voor een ring van een man?
- [ ] `w.inklokken`, `w.uitklokken`, `s.clock.1`, `c.clock`: "odbić kartę" voor in-/uitklokken behouden, of ook "zbliżyć kartę" (zoals bij OV)?
- [ ] `s.understand.1`, `c.client`, `c.service.p`: Vormen met "pan/pani": leesbaar voor laaggeletterden?
- [ ] `c.interview.q`: "Opowiedz coś o sobie." is informeel, zoals het Nederlandse "je". OK in een sollicitatiegesprek?
- [ ] `w.klaar`: "skończone, gotowe": alleen onzijdige vormen. Is dat goed?

### `bg` — 1 A, 28 B — 6 vragen

1670 teksten vergeleken.

**Verbeterd (belangrijkste A):**

- c.gossip.b: "iets persoonlijks delen met een collega" (= pesten?) → "persoonlijke dingen over een collega rondvertellen".
- B: "код" i.p.v. "парола"; c.unsafe.b *почти злополуки* (letterlijk Engels) → "gevallen waarin bijna een ongeluk gebeurde"; ui.trialDone las als opdracht.

**Vragen voor een moedertaalspreker:**

- [ ] `c.kitchen.p`: "Шефе, има ли глутен в този сос?": leest "Шефе" als de chef-kok of als de baas? Elders staat "главния готвач".
- [ ] `d.speakup.q`: "Има ли нещо?": natuurlijk voor "Is er iets?", of "Има ли някакъв проблем?"
- [ ] `s.respect.3`: "Стоп, това е моята граница.": is "граница" natuurlijk voor een persoonlijke grens, of te boekentaal?
- [ ] `ui.inReview`: "в проверка": duidelijk als label "vertaling wordt nagekeken"?
- [ ] `c.quality.w`: "…е това, което прави добрият член на екипа.": natuurlijk, of letterlijk uit het Engels?
- [ ] `c.texting.p`, `c.callin.p`: Ali (Latijns) naast Али (Cyrillisch): overal één schrijfwijze?

### `uk` — 6 A, 75 B — 11 vragen

1688 teksten vergeleken.

**Verbeterd (belangrijkste A):**

- c.texting.b: "groet aan het eind" → "sluit af en onderteken".
- c.boundaries.a / .p: alleen mannelijke aanspreekvorm (de dader kan een vrouw zijn) → "ik wil dat dit stopt".
- c.doctor.s: *не спить* ("kan niet slapen"?) → *при тямі* (bij bewustzijn).
- c.rights.s en w.opzegtermijn: beëindiging met wederzijds goedvinden en opzegtermijn voor beide kanten duidelijk gemaakt.
- B: russicismen weg; *відмічатися* → *реєструвати(ся)* (21 teksten); eigen risico = *франшиза*; apostrof ʼ.

**Vragen voor een moedertaalspreker:**

- [ ] `u.apply`, `w.solliciteren`, `s.findwork.1`, `c.certs.o2`: "подаватися на роботу": acceptabel, of "подати заявку / резюме"?
- [ ] `c.boundaries.a`, `c.boundaries.p`: "Я хочу, щоб це припинилося": goede weergave van "Ik wil dat je stopt" zonder geslacht vast te leggen?
- [ ] `w.waarderen`: "подати на офіційну оцінку (диплом)": duidelijker als "визнання диплома"?
- [ ] `w.groet`: "прощальне побажання (в кінці повідомлення)": natuurlijk?
- [ ] `ui.pocketCard`: "Шпаргалка": te informeel, of prima?
- [ ] `w.telaat`: "із запізненням": te boekentaal?
- [ ] `c.hygiene.p`, `c.hygiene.o3`: "приймати ліки": zo laten, of "вживати"?
- [ ] `l.mistakes`, `w.feedback`: "Зауваження", "зворотний звʼязок": goede keus voor feedback?
- [ ] `c.transit.a`: "біля дверей": beter "просто біля дверей"?
- [ ] `c.names.p`, `c.gossip.q`, `c.privacy.q`: Namen buiten Nederlandse citaten nu in het Cyrillisch (Алі, Марк, Янсен). Is dat goed?
- Veiligheid (1): zie "Eerst nakijken" hierboven (`c.phone.q`, `w.machine`, `l.line`, `c.line`, `c.understood.s`).

### `fa` — 15 A, 61 B — 9 vragen

1585 teksten vergeleken.

**Verbeterd (belangrijkste A):**

- *حقوق* (= rechten én salaris) → *حق‌ها* / *حقوق قانونی* in 9 teksten (u.rights, l.rights, u.exploit, c.rights.w, a.what.b …).
- *مستمری* (= pensioen) voor uitkering → *کمک‌هزینه* (w.uitkering, w.uwv, c.ww.w, c.bsn.w).
- c.quality.b / .o2: *رد شود* (doorlaten én afkeuren, dus mogelijk het omgekeerde) → "het foute product niet laten doorgaan".
- B: UI overal beleefd شما; "کد" i.p.v. "رمز"; *آزار* (seksuele intimidatie) → *اذیت* voor pesten.

**Vragen voor een moedertaalspreker:**

- [ ] `ui.whatDoYouDo`, `c.*`, `w.*`, `s.*`: Register: de UI is nu overal beleefd (شما), de lesteksten zijn informeel (تو). Een cultuurkaart heeft dus een شما-kop ("چه کار می‌کنید؟") boven een تو-situatie. Is die splitsing goed?
- [ ] `w.oproepkracht`, `c.contract.b`: "نیروی کار آنکال": duidelijk voor laaggeletterde werkers?
- [ ] `ui.sectorLogistics`: "انبار و لجستیک": past dat op de sectorknop?
- [ ] `c.texting.p`: "با احترام، علی" is formeler dan het Nederlandse "Groet". Beter "ممنون، علی"?
- [x] ~~`ui.remindEvening`~~: niet meer in de app (weggehaald 29 oktober 2026).
- [ ] `c.leave.a`: "ژوئیه (جولای)": zijn Gregoriaanse maandnamen duidelijk voor deze lezers?
- [ ] `ui.genderHint`: Perzisch heeft geen geslachtsvormen. Wordt dit scherm voor fa wel getoond, en zo ja: klopt de tekst?
- [ ] `c.understood.q`, `c.understood.a`: "مرتب کن": leest dat als opruimen of als sorteren?
- Veiligheid (1): zie "Eerst nakijken" hierboven (`w.valbeveiliging`, `s.site.2`, `c.site.a`).

### `ar` — 24 A, ~89 B — 8 vragen

2072 teksten vergeleken (79 B verbeterd).

**Verbeterd (belangrijkste A):**

- p.call112, c.danger.a, c.doctor.o2: *اتصل بـ 112* (kan "hij belde 112" zijn) → met klinkertekens *اتَّصِلْ*.
- w.borg, s.housing.2, c.housing.\*: *التأمين* (verzekering) → *مبلغ الضمان* (borg).
- c.ask.b / .o2, c.understood.o2: *هزّ رأسك* (kan nee schudden zijn) → "knik ja".
- w.valbeveiliging: *حزام الأمان* (autogordel) → *حزام الحماية من السقوط*; w.verjaardag: *عيد الميلاد* (Kerstmis) → *يوم الميلاد*.
- c.illness.b: *يوما انتظار* (leest als één wachtdag) → "hoogstens twee wachtdagen"; #f-fouten (c.ww.w, c.texting.p met "Ali").

**Vragen voor een moedertaalspreker:**

- [ ] `c.texting.p#f`: zie "Eerst nakijken" hierboven.
- [ ] `c.findwork.b`: De slotzin "…معلومات عامة. لوضعك أنت: …" leest abrupt, ook in de andere juridische tips. Natuurlijker formuleren?
- [ ] `w.eigenrisico`, `c.insurance.b`: "التحمّل الذاتي": wordt dit begrepen, of is "المبلغ الذي تدفعه أولاً" beter?
- [ ] `c.hygiene.p#f`, `c.hygiene.s#f`, `c.hygiene.b#f`: "نعسانة" (slaperig, vrouw): standaardarabisch heeft liever "نعسى". Wat is duidelijker voor cursisten?
- [ ] `ui.certEarned`, `ui.certEarnedHint`, `ui.trialDone`: "حصلت / أنهيت" kan zonder klinkertekens "ik" of "jij" zijn. Acceptabel in de app?
- [ ] `w.veiligheidsschoenen`: "حذاء السلامة" is enkelvoud. Beter meervoud "أحذية السلامة"?
- [ ] `c.keeplearning.q`: "هل أتكلم معك بالإنجليزية؟": leest dit als aanbod ("Zal ik Engels met je praten?")?
- [ ] `c.client.b`, `c.service.b`: Uitleg bij «je»: "(أنتَ، غير رسمي)". Klinkerteken weghalen zodat het genderneutraal is?

### `ti` — 29 A, 93 B — 21 vragen

2152 teksten vergeleken (~20 B als vraag).

**Verbeterd (belangrijkste A):**

- c.cleansafe.b / .p: *ርሑብ* (breed) → *ርሑስ* (nat): "natte vloer".
- Veiligheidsopdrachten (p.call112, w.pasop, w.stop, s.danger.1, s.gear.1, s.hygiene.1) alleen mannelijk → vormen m / f / x.
- c.ask.\*, c.understood.o2: "hoofd bewegen" (kan nee schudden zijn) → "met je hoofd ja zeggen".
- c.no.p, s.agree.1, d.agree.a: verleden tijd bij weigeren ("ik kon niet") → "ik kan vandaag niet"; s.phone.2 las als "hij zet mijn telefoon uit".
- w.vakantiegeld + c.extra.\*: "pauzegeld" → "extra betaling voor de jaarlijkse vakantie"; c.contract.b: proeftijdregel (6 maanden – 2 jaar) rechtgezet.

**Vragen voor een moedertaalspreker:**

- [ ] `ui.theme`: "መልክዕ": natuurlijk voor de instelling "weergave" (licht/donker)?
- [ ] `ui.themeDark`: "ጸልማት" is een zelfstandig naamwoord ("duisternis"). Beter "ጸሊም" of een ander bijvoeglijk naamwoord?
- [ ] `ui.settingOn`, `ui.settingOff`, `ui.soundOn`, `ui.learnWritingHint`: "ክፉት / ዕጹው" ("open / dicht"): lezen laaggeletterden dit als "aan / uit" bij een schakelaar?
- [ ] `ui.backupLoad`: "ካብ ፋይል መልሶ / መልስዮ": duidelijk als "terugzetten uit bestand"?
- [ ] `ui.genderHint`: Staat in meervoud/beleefd, omdat het scherm komt vóór de keuze man/vrouw. Is dat goed?
- [ ] `w.telaat`: "ምድንጓይ": is er een beter genderneutraal woord voor "te laat"?
- [ ] `w.vakantiegeld`, `c.extra`: "ተወሳኺ ክፍሊት ዓመታዊ ዕረፍቲ": de natuurlijke term voor vakantiegeld?
- [ ] `s.phone.2`, `s.service.3`, `c.cleansafe.p`: Ik-vormen kloppen en zijn natuurlijk? "ተሌፎነይ ከጥፍኦ እየ", "ነቲ ጣውላ ኣጽርዮ ኣለኹ", "ኣቐምጦ ኣለኹ".
- [ ] `c.ask.b`, `c.ask.o2`, `c.understood.o2`: Knikken als "ብርእስኻ «እወ» ምባል" ("met je hoofd ja zeggen"): natuurlijk? (Oude tekst kon als nee schudden gelezen worden.)
- [ ] `c.respect.b`: "ርእሲ ቁሩብ ምድናን": natuurlijk voor een begroetingsknikje?
- [ ] `c.boundaries.q`, `c.gossip.o2`: "ከምኡ ኣይትተሸገር" / "ከይትሽገር" lezen als "maak je geen zorgen", maar bedoeld is "doe niet zo moeilijk". Betere formulering?
- [ ] `w.slot`: "ቁልፊ" betekent sleutel én slot. Is dat OK voor een fietsslot?
- [ ] `w.intimidatie`: "ምህሳይ፡ ምፍርራሕ": klopt dit voor intimidatie?
- [ ] `c.leave.s`: "ክረምቲ" (regenseizoen) voor zomer(vakantie): is dat goed?
- [ ] `c.direct.b`, `c.service.b`: "ሕያዋይ / ሕያወይቲ" voor vriendelijk (was "ፍቕራዊ" = liefdevol): goed?
- [ ] `c.diploma.b`: "ከም ዝግምገም ክትገብሮ": natuurlijk voor "laten beoordelen"?
- [ ] `c.names.b`: "ሰባት ንብጾት ስራሕን ንሓለፍትን ብተለምዶ ብቀዳማይ ስሞም ይጽውዕዎም": natuurlijk?
- [ ] `ui.bram*`: De nieuwe ui.bram*-teksten (mascotte Bram) zijn na deze controle toegevoegd en nog niet nagekeken.
- Veiligheid (3): zie "Eerst nakijken" hierboven (`s.kitchen.3`, `c.kitchen.q`, `c.kitchen.s`, `c.kitchen.o3`; `s.danger.1`, `c.cleansafe.b`, `c.cleansafe.p`; `w.damp`).

## Nieuwe teksten (16 oktober 2026)

Sinds commit `fb98407` (15 oktober, na de blinde terugvertaling) zijn er teksten bijgekomen of veranderd, in alle
negen hulptalen. Ze zijn met AI vertaald en door geen mens nagekeken. In `vertaalcontrole-vloertaal.xlsx` staan ze per
taal direct onder de eerdere vragen, met in kolom "Bron" **"Nieuw sinds 15 okt 2026"**. Volgorde: veiligheid (rood),
"Goed om te weten" en contact, thema-namen en knoppen, dan de lesinhoud. Blauw "vraag" = echte twijfel (hieronder);
groen "nieuw" / "gewijzigd" = gewoon nakijken.

**Wat is er nieuw of veranderd**

- **Knoppen:** 8 thema-namen (`theme.*`), `ui.topicsUnit`, `ui.showDutch`, `ui.lastUpdated`, Bram stelt zich voor
  (`ui.bramIntro`, `ui.bramIntroHello`), de regiokeuze (`ui.region*`) en de Sociale kaart (`ui.socialMap*`).
  Meegenomen: 10 oudere `ui.bram*`-teksten en `ui.buildListen`, `ui.chatWhichQuestion`, `ui.reviewWaiting`; die
  waren nooit nagekeken (niet in de blinde terugvertaling).
- **Over Vloertaal:** nieuw `a.mission`, `a.bram`, `a.disclaimer` ("Goed om te weten") en `a.contact`; `a.free`
  zegt niet meer dat de app gratis is (dat staat nu in `a.mission`).
- **Taal-units** "In de winkel" (`u.shop`) en "Rekenen: tijd, geld, maten" (`u.numbers`): 4 lessen, 24 woorden,
  12 zinnen, 4 gesprekken, 4 werkvloertips, 4 uitlegzinnen (`*.a.why`), 2 herhaallessen.
- **Regio Zuid-Limburg:** unit `rg.zl.u` (2 lessen, 12 woorden, 6 zinnen, 2 gesprekken, 2 tips) en 14 categorieën
  van de Sociale kaart (`rg.cat.*`).
- **Meervoud:** in Pools, Oekraïens, Roemeens, Bulgaars (14–16 knoppen) en Arabisch (11) hebben teksten met `{n}`
  nu echte meervoudsvormen. Elke vorm staat in de xlsx op een eigen regel, met de getallen die bij die vorm horen.
- **Slotzin:** `c.housing.b`, `c.rights.b`, `c.warning.b`, `c.gethelp.b` en `c.newjob.b` eindigen nu met "vakbond,
  Juridisch Loket of FairWork"; `c.sick.b` en `c.insurance.b` kregen de gewone slotzin.
- **Inhoud:** 112 = levensgevaar, brand of een misdrijf dat nu gebeurt (`c.doctor.b`, `c.doctor.w`); overuren "zodat
  je ze op je loonstrook kunt controleren" (`c.extra.a.why`); "als die er is" bij de vertrouwenspersoon
  (`c.boundaries.b`); valbeveiliging (`fa`/`prs`) en natte vloer (`ti`) uit de vragen hierboven.
- **Niet bijgewerkt:** `s.translate.3` is in het Nederlands veranderd ("Kunt u in mijn telefoon spreken?" → "Wilt u
  even tegen mijn telefoon praten?"), maar de vertalingen volgden in alle negen talen nog de oude zin. ✅ aangepast
  16-10, zie hieronder.

**Aantallen per taal** (sleutels; tussen haakjes alle vormen, dus m/v en meervoud apart):

| Taal | Regels | Nieuw | Gewijzigd | Nooit nagekeken | Vragen |
|---|---|---|---|---|---|
| `ar` | 210 (332) | 173 | 23 + 1 bron | 13 | 5 |
| `ti` | 203 (269) | 173 | 16 + 1 bron | 13 | 5 |
| `fa` | 203 | 173 | 16 + 1 bron | 13 | 5 |
| `prs` | 203 | 173 | 16 + 1 bron | 13 | 6 |
| `uk` | 212 (265) | 173 | 26 + 1 bron | 12 | 4 |
| `tr` | 200 | 173 | 13 + 1 bron | 13 | 4 |
| `pl` | 214 (273) | 173 | 28 + 1 bron | 12 | 5 |
| `ro` | 214 (249) | 173 | 28 + 1 bron | 12 | 4 |
| `bg` | 214 (238) | 173 | 29 + 1 bron | 11 | 5 |

"Vragen" telt ook de twee vragen voor alle talen hieronder.

**Voor alle talen**

- [x] `s.translate.3`: opnieuw vertalen (zie hierboven). ✅ aangepast 16-10 (beleefd tegen een onbekende, met
  "even"; ook de Engelse bron in `work/en.json`: "Could you talk to my phone for a moment?"):
  `ar` "لو سمحت، هل يمكنك التحدث إلى هاتفي قليلاً؟" · `ti` "በጃኹም፡ ሓንሳብ ናብ ተሌፎነይ ክትዛረቡ ትኽእሉ ዶ?" ·
  `fa` "می‌شود لطفاً یک لحظه رو به گوشی‌ام صحبت کنید؟" (was تو, nu شما) · `prs` "لطفاً یک لحظه طرف تیلفون من گپ زده
  می‌توانید؟" · `uk` "Чи не могли б ви хвилинку поговорити в мій телефон?" · `tr` "Bir saniye telefonuma konuşur
  musunuz?" · `pl` "Czy może pan/pani przez chwilę mówić do mojego telefonu?" · `ro` "Ați putea să vorbiți puțin în
  telefonul meu?" · `bg` "Бихте ли поговорили за малко в телефона ми?". Geen gesprek of uitlegzin (`learn/*`) verwijst
  naar deze zin (`c.translate.a.why` gaat over het briefje).
- [x] `ui.socialMap`: in alle talen "kaart/map van hulp" (خريطة المساعدة, Mapa pomocy, Карта допомоги, Harta
  ajutorului, Yardım haritası, نقشهٔ کمک, ካርታ ሓገዝ …). Het is een lijst met loketten en telefoonnummers, geen kaart.
  Verwachten mensen een plattegrond? ✅ aangepast 16-10: "waar vind je hulp / hulpadressen" (max. 3 woorden). Engels
  "Social map" → "Where to get help"; Nederlands blijft "Sociale kaart". `ar` "جهات المساعدة" · `ti` "ቦታታት ሓገዝ" ·
  `fa` "نشانی‌های کمک" · `prs` "آدرس‌های کمک" · `uk` "Де знайти допомогу" · `tr` "Yardım adresleri" · `pl` "Gdzie
  szukać pomocy" · `ro` "Unde găsești ajutor" · `bg` "Адреси за помощ". (Het icoon 🗺️ is nog een kaart.)

**Vragen per taal**

- **`ti`**
  - [x] `s.hours.1`, `c.hours.a`, `rg.zl.s.1.2`, `c.hours.p`, `c.hours.w`: kloktijden staan weer in woorden
    ("ሰዓት ሸውዓተን ፍርቅን", "ሰዓት ዓሰርተ"). Eerder zijn uitgeschreven tijden vervangen door cijfers, omdat ze als
    Ge'ez-tijd gelezen kunnen worden (7 = 13:00). Deze unit gaat juist over tijden. Alleen cijfers? ✅ aangepast
    16-10, alleen cijfers: "ኣብ ሰዓት 7:30 እጅምር።", "ኣብ ሰዓት 16:15።", "ሰዓት 10:00 ቆጸራ ኣለኒ።", "…ማለት ቅድሚ ሰዓት 8:00
    ፍርቂ ሰዓት?", "«Half negen» ማለት ቅድሚ ሰዓት 9:00 ፍርቂ ሰዓት፡ 8:30 እዩ። …".
  - [ ] `theme.job`, `theme.rights`, `theme.sector`: vormen m / v / x ("ስራሕካ / ስራሕኪ / ስራሕኩም"). De x-vorm
    (meervoud/beleefd) staat er zolang er geen geslacht gekozen is. Natuurlijk als titel? En de vijf andere
    thema's als werkwoordelijk naamwoord ("ብድሕንነት ምስራሕ", "ብሓባር ምስራሕ")?
  - [ ] `ui.bram*` (12 teksten): toon van Bram (rustig, volwassen, collega).
- **`prs`**
  - [ ] `theme.job`: "وظیفهٔ شما". In Dari is وظیفه een baan, in het Iraans Perzisch "plicht, taak". Natuurlijk
    voor Afghaanse lezers (ook `w.baan`)?
  - [ ] `theme.rights`: "حقوق شما". Het Perzisch (`fa`) vermijdt حقوق omdat het ook "salaris" is; Dari zegt معاش
    voor salaris. Is "حقوق شما" hier duidelijk "je rechten"?
  - [x] `rg.zl.c.2.o2`: "سر خود را تکان بدهید" kan knikken of nee schudden zijn. Elders staat nu "به معنای بلی".
    ✅ aangepast 16-10: "سر خود را به معنای بلی تکان بدهید و فقط حدس بزنید که چه کنید." (zoals `c.ask.o2`)
  - [ ] `c.checkout.o3`: "یک قطی" voor één blikje; قطی is in de cursus ook "doos". Duidelijk?
- **`fa`**
  - [x] `ui.regionTitle`, `ui.regionHint`, `ui.socialMapHint`, `ui.socialMapWrong`: nieuwe knopteksten staan in تو,
    terwijl de rest van de schermen bij de eerste controle شما is geworden (ook `ui.bramIntro`: "همکار شما"). شما maken?
    Staat bij controle op 16-10 al in شما ("کجا زندگی می‌کنید؟", "…کجا بروید…", "…ایمیل بزنید."); niets veranderd.
  - [ ] `theme.rights`: "حق‌های شما" (om حقوق = salaris te vermijden). Natuurlijk als titel?
  - [x] `rg.zl.c.2.o2`: "سر تکان بده": knikken of nee schudden? ✅ aangepast 16-10: "به نشانهٔ تأیید سر تکان بده و
    فقط حدس بزن چه کار کنی." Nog niet gedaan, zelfde twijfel: `c.ask.o2` "سر تکان بده و سعی کن حدس بزنی." (In
    `c.understood.o2` maakt «ja, ja» het duidelijk.)
- **`ar`**
  - [x] `ui.streakGrew`, `ui.recordN`, `ui.tomorrowN`, `ui.wordsStrongerN` (en de `*Unit`-labels): de vorm voor 2
    zet het getal vóór de dualis ("2 يومان", "2 كلمتان"). Dubbel, of goed? Ook 11–99 ("11 يوماً") en 0 ("0 يوم") nakijken.
    ✅ aangepast 16-10: de vorm `two` is nu de dualis zonder cijfer, zoals in standaard-Arabisch en in de CLDR:
    "يومان على التوالي! واصل/واصلي هكذا." · "أفضل نتيجة لك: يومان" · "غداً: كلمتان" · "كلمتان أقوى", en ook
    `ui.wordsLearnedN` "تعلّمت كلمتين" en `ui.streakStopped` "توقفت سلسلتك عند يومين. …". De tests staan dit alleen toe
    voor Arabisch `two` (`tests/plural.test.ts`, `tests/i18n.test.ts`). Niet veranderd: de `*Unit`-labels ("يومان"
    onder een groot cijfer, als bijschrift), 11–99 ("11 يوماً", goed) en 0 ("0 يوم"); laten nakijken.
  - [ ] `s.checkout.1`, `s.checkout.2`, `c.shelves.a`: zinnen tegen een klant ("u") in de mannelijke vorm
    (تريد، تفضّل، معك). Goed voor elke klant, of beleefder/neutraal (حضرتك)?
  - [ ] `rg.zl.s.2.2`: "هل يمكن التكلم بالهولندية؟" is onpersoonlijk ("kan er Nederlands gesproken worden?").
    Duidelijk dat je de collega vraagt Nederlands te praten?
- **`pl`**
  - [ ] `ui.wordsLearnedN`, `ui.wordsStrongerN`, `ui.practiseMistakes`, `ui.skippedN`, `ui.freeDaysN`: nieuwe
    meervoudsvormen ("1 nauczone słowo / 5 nauczonych słów", "został 1 / zostały 2 / zostało 5"). Natuurlijk op
    een knop? (Dit vervangt de vraag over `ui.wordsStrongerOne` hierboven: de meervoudsvorm voor 1 gaat nu voor.)
  - [ ] `rg.zl.w.gemeentehuis`, `rg.zl.s.1.1`, `rg.zl.l.1`, `rg.cat.gemeente`: "urząd gminy" voor de gemeente van
    een stad als Maastricht. Zegt men daar niet "urząd miasta"?
  - [ ] `s.checkout.1`, `c.shelves.a`: "pan/pani" met schuine streep in zinnen tegen een klant. Leesbaar?
- **`uk`**
  - [ ] `ui.streakStopped`, `ui.wordsStrongerN`, `ui.wordsLearnedN`, `ui.recordN`: nieuwe meervoudsvormen met 1, 2,
    5 en 21 nakijken ("зупинилася на 1 дні", "{n} слово закріплено краще").
  - [ ] `rg.zl.c.1.s`, `rg.zl.c.1.o1`, `rg.zl.c.2.b`: "Маастрихт", "Лімбург" in het Cyrillisch, maar "Heerlen" en
    "Zuid-Limburg" in Latijnse letters (`rg.zl.c.1.a`). Overal één manier?
- **`tr`**
  - [x] `rg.zl.c.2.b`: "İşte birçok kişi…": "İşte" kan "hier is…" lezen; bij de eerste controle is dat in ~15
    teksten "İş yerinde" geworden. ✅ aangepast 16-10: "İş yerinde birçok kişi Limburg lehçesiyle konuşur."
  - [ ] `c.checkout.o3`: "bir kutu" voor één blikje bier; "kutu" is in de cursus "doos". Duidelijk?
- **`ro`**
  - [ ] `ui.dayStreak`, `ui.daysUnit`, `ui.lessonsUnit`, `ui.topicsUnit`: vanaf 20 "de" ("de zile la rând",
    "de lecții"). Natuurlijk als label los van het grote getal?
  - [x] `rg.zl.c.2.o2`: "Dai din cap" kan knikken of nee schudden zijn. Beter "Aprobi din cap"? ✅ aangepast 16-10:
    "Aprobi din cap și ghicești ce ai de făcut." Nog niet gedaan, zelfde twijfel: `c.ask.o2` "Dai din cap și încerci să
    ghicești." (In `c.understood.o2` maakt „ja, ja” het duidelijk.)
- **`bg`**
  - [ ] `s.checkout.3`, `c.checkout.p`, `c.checkout.b`: "лична карта" (alleen de identiteitskaart) naast "документ"
    in de titel en de andere teksten. Het Nederlandse "ID" is elk identiteitsbewijs. Overal "документ за самоличност"?
  - [x] `rg.zl.c.2.o2`: "Кимаш" (knikken). In Bulgarije is knikken van oudsher "nee". Duidelijk dat dit "doen alsof
    je het snapt" is? ✅ aangepast 16-10: "Кимаш утвърдително и просто гадаеш какво да правиш." ("je knikt
    instemmend"); de uitleg `rg.zl.c.2.w` eindigt nu met "Тук кимането значи „да, разбрах“." Zo ook in de werkvloertip
    "Vragen stellen is goed": `c.ask.b` "Ако кимаш утвърдително, без да разбираш, …", `c.ask.o2` "Кимаш утвърдително и
    се опитваш да познаеш.", `c.ask.w` + "Тук кимането значи „да“ или „разбрах“." Niet veranderd: `c.understood.o2`
    («ja, ja» maakt het duidelijk) en `c.respect.b` (кимване als groet, geen ja/nee).
  - [ ] `rg.zl.s.1.2`: "Имам час в десет часа": twee keer "час" (afspraak en uur). Natuurlijk?

## Uitdrukkingen en gezegden (`src/i18n/sayings/*.ts`, 16 oktober 2026)

Nieuw, vertaald door AI-agents, nog niet door moedertaalsprekers nagekeken. Zie
[`uitdrukkingen.md`](uitdrukkingen.md) voor de lijst.

- [ ] **"Letterlijk"** (`w.*.lit`, `zg.*.lit`): echt woord voor woord vertaald, niet vervangen door
      een uitdrukking uit de eigen taal. De vreemde letterlijke betekenis is juist de bedoeling.
- [ ] **De betekenis** (`w.*`, `zg.*.m`): klopt die, en is hij eenvoudig genoeg?
- [ ] **De situaties** (`zg.*.s`, `c.easy.s`, `c.plain.s`): de Nederlandse zin staat er letterlijk in,
      tussen aanhalingstekens.
- [ ] **Twijfelpunten van de vertalers:**
  - fa: de uitdrukkingen gebruiken شما (beleefd). De andere fa-uitleg (tips, werk) gebruikt vaak تو. Eén lijn kiezen?
  - prs: `tagSaying` en `u.sayings` gebruiken متل (spreekwoord). Is اصطلاح beter?
  - ar: `tagSaying` is تعبير (uitdrukking), niet مثل (leest zonder klinkertekens ook als "zoals").
  - ti: `w.tandvlees.lit` (tandvlees), `w.pijpenstelen.lit` (ፒፓ), `zg.zeil.lit` (ሸራ, zeil), `zg.pluis.lit` (ልስሉስ, "zacht" voor "pluizig"), `zg.zeil.o3` en `zg.batterij.lit` (ቻርጅ).
  - pl: `w.pijpenstelen.lit` zegt "pijpbuisjes" (cybuch is te zeldzaam).
  - uk, bg, ti, pl, ro: "coach" in `zg.waagt.s` (наставниця, наставничката, ኣሰልጣኒት, doradczyni, consiliera).

## Klanken (`src/i18n/sounds/*.ts`, 16 oktober 2026)

Nieuw, vertaald door een AI-agent, nog niet door moedertaalsprekers nagekeken. Woordparen die één
klank verschillen (man – maan, pak – bak): de twee woorden van een paar moeten een duidelijk andere
vertaling hebben.

- [ ] ti: `w.kl.moer` (ዳዶ, moer van een bout), `w.kl.pak` (ሱፍ, kostuum), `w.kl.hoed` (ባርኔጣ), `w.kl.zak`
      (ከረጺት), en de vrouwelijke gebiedende wijs in `s.shortlong.2` en `s.roundsounds.2`.
- [ ] prs: de zinnen gebruiken de enkelvoudige je-vorm (بگذار), de uitdrukkingen en het werkdeel de
      beleefde vorm (بگذارید). Eén lijn kiezen? En `w.kl.koud`: سرد of خنک?
- [ ] fa, ti, ro: bij `w.kl.maan` staat "(aan de hemel)", zodat het niet als "maand" gelezen wordt.
- [ ] "de hal" (`s.pbgk.2`) is vertaald als gang/corridor.

## Nieuw 16 oktober 2026: "Wie kan helpen" op het Hulp-tabblad (alle talen)

Vijf korte regels in `src/i18n/<taal>.ts`, met AI geschreven: `whoToCall`, `who112`, `whoLegal`,
`whoInspection`, `whoFairwork`. Graag nakijken, vooral Tigrinya en Arabisch (zonder werkwoord in
de man- of vrouwvorm geschreven). Ook nieuw: `stampLater` ("Komt straks terug", het stempel bij een
fout antwoord) en de zin over uitzendwerk en het minimumloon in `c.illness.b`.
Ook nieuw (16 oktober 2026): `c.unsafe.w` eindigt nu met "je werkgever mag je er niet voor straffen"
(was: "je komt niet in de problemen", een belofte die niemand kan doen), en het gesprekje van
`l.shift` (`c.shift.q`, `c.shift.a`, `c.shift.a.why`) gaat over de dienst in plaats van koffie.
En `c.ww.b`: "binnen een week na je eerste dag zonder werk" (was: "na je laatste werkdag"), zoals UWV en Werkregels het zeggen.
En twee foute antwoorden die nu geloofwaardig zijn: `c.direct.o3` ("Niets zeggen en de doos laten staan") en `c.gethelp.o3` ("Zeg dat hij moet wachten tot zijn contract afloopt").
En `a.contact.b` (Over, "Vraag of fout?") heeft een zin erbij: in een les kun je ook bovenaan op het vlaggetje "Melden" tikken, dan staat in de mail al waar je bent. Het woord "Melden" blijft Nederlands (zo staat het op de knop).
En `startFree` (de codepagina, "Geen code? Begin met de eerste lessen"): vervangt `tryLesson` en `trialDone`. Zonder code krijg je nu de sneak preview, de eerste les van elk thema.

## Nieuw 17 oktober 2026: een code vragen, en wat de app telt (alle talen)

- `unlockHint` (de kaart "Volledige versie" bij Instellingen en bij een onderwerp op slot) is herschreven: "Met de code gaan alle lessen open. Nog geen code? Vraag het je docent of coach, of mail ons:". Het mailadres staat eronder. Het oude "alleen het eerste onderwerp is open" klopte niet meer voor de sneak preview.
- `countHint` (Instellingen, "Anoniem meetellen") zegt nu ook dat de app ongeveer telt hoe lang lessen duren.
- Ook 17 oktober: `unlockHint` heeft een zin erbij, "De code is gratis." (de criticus: "Volledige versie" klinkt als iets om te betalen). Nieuw: `codeNotFull`, "Deze code opent niet de volledige versie. Vraag een nieuwe code." (een geldige code die niet alles opent, gaf eerst "Verkeerde code").

## Nieuw 17 oktober 2026: les Een ongeluk melden (alle talen)

Een nieuwe les in Veiligheid (`u.safety`), na "Gevaar!" (`l.danger`). Alles met AI vertaald en nog
niet door een moedertaalspreker gecontroleerd. Nieuwe ids:

- Les en woorden (`src/i18n/<taal>.ts`): `l.accident`, `w.gewond`, `w.bloeden`, `w.ehbodoos`, `w.bhver`,
  `w.ziekenhuis`, `w.gebeuren`; zinnen `s.accident.1` ("Mijn collega is gevallen."), `s.accident.2`
  ("Ik heb me gesneden."), `s.accident.3` ("Ik wil een ongeluk melden."); gesprekje `c.accident.q`
  ("Wat is er gebeurd?"), `c.accident.a` ("Hij is van de ladder gevallen.").
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.accident.a.why`.
- Werkvloer-tip (`src/i18n/culture/<taal>.ts`): `c.accident`, `c.accident.b`, `c.accident.p`, `c.accident.s`,
  `c.accident.o1`, `c.accident.o2`, `c.accident.o3`, `c.accident.w`.

Graag nakijken:

- **BHV’er en EHBO** blijven in de tip Nederlands (zo heet het op het werk), met uitleg tussen haakjes.
  Als los woord (`w.bhver`) staat alleen de uitleg ("wie op het werk eerste hulp geeft"). Klopt die
  uitleg, en is hij niet te lang?
- **"Ik heb me gesneden"** (`s.accident.2`): Pools en Oekraïens in de man- en vrouwvorm (met een
  x-vorm "Skaleczyłem / skaleczyłam się"). Perzisch en Dari "خودم را بریده‌ام / خود را بریده‌ام" is
  letterlijk; misschien zegt men eerder "دستم را بریدم" (mijn hand). Tigrinya "ተቖሪጸ".
- **De collega** in `s.accident.1` en `c.accident.a` is een man (het gesprekje zegt "Hij"): overal
  mannelijk vertaald.
- **Dari**: شفاخانه (ziekenhuis), زینه (ladder), قطی کمک‌های اولیه (EHBO-doos), کمک‌رسان اولیه در
  کمپنی (BHV’er). Is dat Afghaans genoeg, en is کمک‌رسان gangbaar?
- **Tigrinya** (hele les): ቀዳማይ ረዲኤት (eerste hulp), ሳጹን ቀዳማይ ረዲኤት (EHBO-doos), ምድማይ (bloeden),
  ምኽሳት (gebeuren), ዝተጎድአ (gewond).
- **Arabisch**: مسؤول الإسعافات الأولية في الشركة voor BHV’er; de tip in man- en vrouwvorm.
- **Turks**: "ilk yardım görevlisi" voor BHV’er; "BHV’er’e" met Nederlandse naam en Turkse uitgang.
- **De juridische feiten** in `c.accident.b` en `c.accident.w` (een ernstig ongeval melden bij de
  Nederlandse Arbeidsinspectie; niet gestraft worden voor melden) laat een deskundige nakijken, zie
  `docs/juridische-check.md` (c.accident). Wordt de Engelse tekst aangepast, dan alle negen talen mee.

## Nieuw 17 oktober 2026: les Werken via een uitzendbureau (alle talen)

Een nieuwe les in Werk en contract (`u.contract`), na "Your contract" (`l.contract`). Alles met AI
vertaald en nog niet door een moedertaalspreker gecontroleerd. Nieuwe ids:

- Les en woorden (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`): `l.agency`,
  `w.uitzendkracht`, `w.intercedent`, `w.urenbriefje`, `w.opdracht`, `w.verlengen`, `w.uitbetalen`;
  zinnen `s.agency.1` ("Ik werk via een uitzendbureau."), `s.agency.2` ("Ik geef mijn uren door."),
  `s.agency.3` ("Wanneer stopt mijn opdracht?"); gesprekje `c.agency.q` ("Heb je je uren
  doorgegeven?"), `c.agency.a` ("Ja, gisteren in de app.").
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.agency.a.why`.
- Werkvloer-tip (ook in `src/i18n/work/<taal>.ts`): `c.agency`, `c.agency.b`, `c.agency.p`, `c.agency.s`,
  `c.agency.o1`, `c.agency.o2`, `c.agency.o3`, `c.agency.w`.

Graag nakijken:

- **De opdracht** (de plaatsing bij een bedrijf) is lastig: Pools "zlecenie", Oekraïens
  "направлення", Roemeens "misiunea" (zo heet het in de Roemeense wet), Bulgaars "назначение",
  Arabisch "المهمة", Tigrinya "ዕማም", Perzisch en Dari "مأموریت کاری", Turks "görevlendirme".
  Overal met uitleg tussen haakjes. Begrijpt een uitzendkracht dit, of is "het werk bij dat
  bedrijf" duidelijker?
- **De intercedent** heeft in geen taal een vast woord: overal "de contactpersoon bij het
  uitzendbureau" (Pools "osoba kontaktowa w agencji pracy", Turks "ajanstaki irtibat kişisi",
  Arabisch "مسؤول التواصل في وكالة التوظيف", Perzisch "کارمند رابط در شرکت کاریابی", Dari
  "مسئول تماس در دفتر کاریابی"). In de tip staat "intercedent" tussen haakjes erbij.
- **Het urenbriefje**: Pools "karta godzin pracy", Oekraïens "табель годин", Roemeens "fișa de ore
  (pontajul)", Bulgaars "лист за отработените часове", Turks "çalışma saatleri formu". Gangbaar?
- **Uren doorgeven** (`s.agency.2`, `c.agency.q`): Arabisch "أُرسل ساعات عملي" (sturen; met damma, anders leest het als "stuur!"), Perzisch
  "اعلام می‌کنم", Dari "خبر می‌دهم" (zoals `w.doorgeven`), Tigrinya "እሕብር", Turks "bildiriyorum".
- **Gender**: de vraag `c.agency.q` en de situatie `c.agency.s` ("je hebt 38 uur gewerkt") hebben in
  het Pools en Oekraïens een man- en vrouwvorm, in het Bulgaars alleen de situatie ("си работил /
  работила"); de vraag "Подаде ли часовете си?" is voor beiden gelijk. Arabisch: de tip, de
  situatie en de keuzes in man- en vrouwvorm; de vraag "هل أرسلت ساعاتك؟" zonder klinkertekens
  voor beiden. Tigrinya: titel, vraag, tip, situatie, keuzes en uitleg in man- en vrouwvorm. Roemeens is
  hier overal genderneutraal.
- **"Zeg het zo"** ("Op mijn loonstrook staan te weinig uren.") is in alle talen genderneutraal
  vertaald. Tigrinya "ኣብ ወረቐት ደሞዘይ ዘሎ ሰዓታት ውሑድ እዩ።": natuurlijk genoeg?
- **Uitzend-cao** blijft overal Nederlands tussen haakjes; Pools, Oekraïens, Bulgaars, Arabisch en
  Tigrinya zeggen ervoor "collectieve arbeidsovereenkomst voor uitzendkrachten", Roemeens,
  Perzisch, Dari en Turks "een cao" (zoals in `c.contract.b`).
- **Dari**: کمپنی (bedrijf), ورق معاش (loonstrook), پول رخصتی (vakantiegeld), روزهای رخصتی,
  کنترول کردن, beleefd "شما". Perzisch (Iran) houdt شرکت en "تو". Afghaans genoeg?
- **Tigrinya** (hele les): ኤጀንሲ ስራሕ (uitzendbureau), ትካል (bedrijf), ተራኺቢ ሰብ (contactpersoon),
  ምንዋሕ (verlengen), ምኽፋል (uitbetalen).
- **De juridische feiten** in `c.agency.b` (het uitzendbureau is je werkgever; er is een cao voor
  uitzendkrachten; vakantiegeld en vakantiedagen) laat een deskundige nakijken, zie
  `docs/juridische-check.md` (c.agency). Wordt de Engelse tekst aangepast, dan alle negen talen mee.

## Na de kritische ronde (17 oktober): Een ongeluk melden en Werken via een uitzendbureau (alle talen)

Na een kritische lezing zijn deze teksten veranderd, in het Engels en in alle negen talen (met AI
vertaald, nog niet door een moedertaalspreker gecontroleerd):

- `c.agency.b` heeft een zin erbij, na de cao-zin: "You have a right to the same pay as workers of
  the company who do the same work." (gelijke beloning, zie `docs/juridische-check.md`). De les
  toont nu de zinnen 0, 2 en 4 (`TIP_LEADS`): het uitzendbureau is je werkgever, hetzelfde loon,
  je eigen urenlijst.
- `c.agency.o3` (fout antwoord): "Ask the boss at the company where you work to pay the 6 hours."
  (was: "Stop going to work."). Zo toetst de vraag dat het uitzendbureau betaalt.
- `s.agency.2` is nu "Wordt mijn opdracht verlengd?" (was "Ik geef mijn uren door."), zodat
  "verlengen" in een zin staat. `c.agency.q` in het Engels: "Have you handed in your hours?".
- **De opdracht**: Pools nu "projekt (praca w danej firmie)" ("zlecenie" las als een umowa
  zlecenie, een ander soort contract), ook in `s.agency.2` en `s.agency.3`. Perzisch "کار در یک
  شرکت مشخص (پروژه)" en Dari "کار در یک کمپنی معین (پروژه)" ("مأموریت" klonk als een dienstreis);
  de zinnen zeggen "کارم در این شرکت / کمپنی" (mijn werk bij dit bedrijf). Oekraïens
  "направлення" blijft (geen contractwoord, wel ook "verwijzing" bij de dokter): goed zo?
- `c.agency.q`: Pools "Zgłosiłeś / Zgłosiłaś swoje godziny?", Oekraïens "Ти подав / подала свої
  години?" (doorgeven = opgeven, niet doorsturen).
- `c.accident.b`: na de eerste zin "Working through an agency? Tell the agency too." (zoals in
  `c.sick.b`, dezelfde vertalingen), en de meldplicht zegt nu wie meldt: "The company where the
  accident happened must report a serious accident … (also if you work through an agency)". De
  les toont de zinnen 0 tot en met 3 (leidinggevende of BHV’er, ook het uitzendbureau, 112).
  Roemeens nu "rămâne cu o vătămare permanentă" (was "rămâne rănit pe viață").
- De situatie van `c.accident` is nieuw: rugpijn na het tillen en bang zijn je werk te
  verliezen (`c.accident.s`, `c.accident.o1`–`o3`), en `c.accident.w` zegt "Your employer is not
  allowed to punish you for reporting it". Oekraïens heeft in de situatie een man- en vrouwvorm
  ("пошкодив / пошкодила"), Arabisch en Tigrinya overal; Pools, Bulgaars en Roemeens zijn
  neutraal (tegenwoordige tijd).
- `c.accident.a` is nu "Hij is gevallen. Hij bloedt." (zo staat "bloeden" in de les, en het
  onbekende "ladder" is weg), met een nieuwe uitleg `c.accident.a.why`.
- `w.bhver` (de uitleg bij het woord): "the company emergency helper (first aid, fire,
  evacuation)", in alle talen. Het plaatje blijft 🧑‍🚒: ⛑️ is al de helm (`w.helm`) en 🆘 al
  "help" (`w.help`).
- Tigrinya `w.gebeuren` nu "ምግጣም (ምኽሳት)", zoals "ኣጋጢሙ" in het gesprekje.

Graag nakijken: Tigrinya "ዕማመይ ክናዋሕ ድዩ?" (`s.agency.2`) en "ካብ ህንጻ ምውጻእ" (evacuatie, in
`w.bhver`); Arabisch "أن يدفع لك 6 ساعات" in `c.agency.o3`.

## Nieuw 17 oktober 2026: les Opdrachten van je leidinggevende (alle talen)

Een nieuwe les in Samenwerken (`u.teamwork`), na "Agreements and saying no" (`l.agree`). Alles met
AI vertaald en nog niet door een moedertaalspreker gecontroleerd. Nieuwe ids:

- Les en woorden (`src/i18n/culture/<taal>.ts`, Engelse bron in `culture/en.json`): `l.task`,
  `w.taak`, `w.eerst`, `w.daarna`, `w.afmaken`, `w.snel`, `w.bijna`; zinnen `s.task.1` ("Wat moet
  ik eerst doen?"), `s.task.2` ("Ik ben klaar met deze taak."), `s.task.3` ("Kunt u het nog een
  keer laten zien?"); gesprekje `d.task.q` ("Ben je klaar?"), `d.task.a` ("Bijna. Nog vijf minuten.").
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `d.task.a.why`.
- Werkvloer-tip (ook in `src/i18n/culture/<taal>.ts`): `c.task`, `c.task.b`, `c.task.p`, `c.task.s`,
  `c.task.o1`, `c.task.o2`, `c.task.o3`, `c.task.w`. Geen juridische tip: geen adviesregel, en
  niets voor `docs/juridische-check.md`.

Graag nakijken:

- **De taak** naast **de opdracht** (`w.opdracht`, de plaatsing via het uitzendbureau): in het
  Arabisch "المهمة" en in het Tigrinya "ዕማም" voor allebei; bij de opdracht staat de uitleg tussen
  haakjes, dus ze zijn uit elkaar te houden. Turks "görev, iş", Perzisch en Dari "کار، وظیفه",
  Pools "zadanie", Oekraïens "завдання", Roemeens "sarcina", Bulgaars "задачата".
- **Klaar zijn** (`s.task.2`, `d.task.q`, `c.task.p`): Pools en Oekraïens hebben een man-, vrouw-
  en beide-vorm voor "Ik ben klaar met deze taak." ("Skończyłem / skończyłam", "Я закінчив /
  закінчила") en een man- en vrouwvorm voor de vraag. Bulgaars bewust neutraal met de
  verleden tijd ("Приключих", "Приключи ли?") in plaats van "готов / готова". Roemeens ("Am
  terminat", "Ai terminat?") en Arabisch ("انتهيت", de vraag zonder klinkertekens) zijn voor beiden
  gelijk. Tigrinya: de vraag in man- en vrouwvorm ("ወዲእካ ዲኻ?" / "ወዲእኪ ዲኺ?"), de zin neutraal.
- **Bijna** (`w.bijna`, `d.task.a`): Dari "نزدیک است" (zoals in `c.cleaning.a`), Perzisch "تقریباً".
  Klinkt "نزدیک است. پنج دقیقهٔ دیگر." natuurlijk als antwoord?
- **De tip**: "Saying "ja" when you did not understand" is in het Pools, Oekraïens en Bulgaars
  neutraal omschreven ("choć nie wszystko rozumiesz", "хоча щось незрозуміло", "без да
  разбираш"), om geen man- en vrouwvorm nodig te hebben. Arabisch en Tigrinya: titel, tip,
  situatie en keuzes in man- en vrouwvorm. In de situatie ("je begreep maar de helft") hebben
  Pools, Oekraïens en Bulgaars een man- en vrouwvorm.
- **"Zeg het zo"** ("Klaar! Wat moet ik nu doen?") is overal genderneutraal: Pools/Oekraïens/
  Bulgaars "Gotowe! / Готово!", Arabisch "انتهيت!", Tigrinya "ወዲአ!", Turks "Bitti!", Perzisch
  "تمام شد!", Dari "خلاص شد!". Turks "Sıradaki iş ne?": goed, of liever "Sıradaki görev ne?"?
- **De Nederlandse vraag** in de beste keuze ("Kunt u het nog een keer laten zien?") en "ja" blijven
  overal Nederlands, tussen de aanhalingstekens van elke taal.
- **Dari**: "شما" overal (ook in de vraag "کار شما خلاص شد؟", terwijl het Nederlands "je" zegt),
  تیز (snel), خلاص (klaar), هدایات (instructies). Perzisch (Iran) houdt "تو", تند en تمام.
  Afghaans genoeg?
- **Tigrinya** (hele les): ዕማም (taak), ቅድም (eerst), ድሕሪኡ (daarna), ምውዳእ (afmaken), ቀልጢፉ (snel),
  ዳርጋ (bijna), ተቖጻጻሪ (leidinggevende, zoals in `w.leidinggevende`). "ክልተ ግዜ ከርእዩ ይመርጹ" (in
  `c.task.w`, "laten het liever twee keer zien"): duidelijk?
- **Arabisch** `c.task.w`: "يفضّل معظم المشرفين أن يعرضوا الأمر مرتين" ("het twee keer laten
  zien"); is "يشرحوا" (uitleggen) natuurlijker?

## Nieuw 17 oktober 2026 (avond): na de kritische ronde "eerste week"

- `bramRested` (Bram op het beginscherm): "Gisteren was je vrije dag. Je reeks gaat door." Eerst werd een vrije dag zonder woord gebruikt.
- `remindEvent`: de titel van de herinnering in de agenda, na "Vloertaal: " (sinds 24 december 2026 zonder de Nederlandse titel ervoor): "Tijd voor je Nederlands (10 minuten)".
- Dari: "code" stond op de codepagina op twee manieren (کد en کود). Nu overal کد, zoals in de oudere teksten.

## 17 oktober 2026: na de NT2-taalcontrole

Een NT2-docent las 20 lessen na: "zeer goed, kort en dicht bij de werkvloer". Verwerkt:
- Spelling: `w.ziekmelden` "ziekmelden" en `w.betermelden` "betermelden" (één woord, Woordenlijst). De opnames blijven: het klinkt hetzelfde, alleen de tekst in `public/audio-el/voices.json` is aangepast.
- Engels nauwkeuriger (de hulptalen zijn daaruit vertaald; kijk of ze mee moeten): `s.understand.2` "Could you speak more slowly?", `s.contract.3` "Which collective agreement applies to me?", `s.findwork.1` "I want to apply for a job.", `w.boven` "up, above", `s.roundsounds.1` "Tighten the nut well."
- `c.task.p` "Klaar! Wat moet ik nu doen?" (was "Wat is de volgende taak?", te schools), in 9 talen.

**Nog te doen zodra er weer opgenomen kan worden** (deze zinnen hebben nu een opname; een nieuwe tekst valt tot dan terug op de telefoonstem):
- ~~`s.boundaries.1` "Raak me niet aan, alstublieft." → "Raak me niet aan."~~ *Gedaan 4 november 2026:* "Blijf van me af." (een grens zeg je stevig, zonder "alstublieft"), met de 13 vertalingen (`// nieuw, nalezen`). De opname moet opnieuw (ook het blokje "blijf"); tot dan de telefoonstem.
- `c.texting.q/a` "Kun je zaterdag een extra dienst draaien?" → "Ja, ik reageer meteen in de app." past niet als paar. Voorstel: "Zie je de extra dienst in de app?" → "Ja, ik reageer meteen."
- Mogelijke nieuwe zinnen: "Is dit goed zo?", "Hoe zeg je dat in het Nederlands?", "Mag ik even naar de wc?", "Ik weet het niet."

## Nieuw 18 oktober 2026: lessen De eerste dag: je weg vinden en Dit heb ik nog niet geleerd (alle talen)

Twee nieuwe lessen: in Eerste werkdag (`u.firstday`), na "People at work" (`l.people`), en in Veiligheid
(`u.safety`), na "Report an accident" (`l.accident`). Daarnaast een zin erbij in twee bestaande tips.
Alles met AI vertaald en nog niet door een moedertaalspreker gecontroleerd. Nieuwe ids:

- Lessen en woorden (`src/i18n/<taal>.ts`, Engelse bron in `src/content/curriculum.ts`): `l.arrive`,
  `w.ingang`, `w.receptie`, `w.kantine`, `w.kleedkamer`, `w.buddy`, `w.vinden`; zinnen `s.arrive.1`
  ("Bij wie moet ik me melden?"), `s.arrive.2` ("Ik kan de kleedkamer niet vinden."), `s.arrive.3`
  ("Wie is mijn buddy vandaag?"); gesprekje `c.arrive.q` ("Goedemorgen, waarvoor komt u?"),
  `c.arrive.a` ("Ik ben nieuw. Ik begin vandaag."). En `l.notyet`, `w.nogniet`, `w.mogen`,
  `w.proberen`, `w.voordoen`, `w.gevaarlijk`, `w.zeker`; zinnen `s.notyet.1` ("Dit heb ik nog niet
  geleerd."), `s.notyet.2` ("Ik heb nog geen uitleg gehad."), `s.notyet.3` ("Mag ik dit al alleen
  doen?"); gesprekje `c.notyet.q` ("Probeer het maar, het is makkelijk."), `c.notyet.a` ("Kun je het
  eerst voordoen?").
- Uitleg bij de gesprekjes (`src/i18n/learn/<taal>.ts`): `c.arrive.a.why`, `c.notyet.a.why`.
- Werkvloer-tips (`src/i18n/culture/<taal>.ts`, Engelse bron in `culture/en.json`): `c.arrive`, `c.notyet`,
  elk met `.b`, `.p`, `.s`, `.o1`–`.o3` en `.w`. `c.notyet.b` noemt de plicht van de werkgever om
  uit te leggen hoe je veilig werkt (art. 8 Arbowet): zie `docs/juridische-check.md` (c.notyet).
- Gewijzigd: `c.gear.b` (een zin erbij: "Gear that does not fit does not protect you well, so ask for
  your size: "Heeft u dit in mijn maat?"") en `c.texting.b` (`src/i18n/work/<taal>.ts`, een zin voor
  de slotregel: "To swap a shift, your supervisor or the planner must agree first: "Vraag het eerst aan
  je leidinggevende.""). De opgenomen "Zeg het zo"-zinnen van beide tips bleven gelijk.

Graag nakijken:

- **Melden** is hier "je melden" (aankomen, inchecken), niet "iets melden" zoals in `w.melden`
  ("to report", `l.gethelp`). Daarom vertaalt `s.arrive.1` het aankomen: Arabisch "أسجّل حضوري",
  Tigrinya "ክቐርብ", Perzisch en Dari "خود را معرفی کنم", Oekraïens "звернутися", Turks "Geldiğimi kime
  bildirmeliyim?", Pools "zgłosić się", Roemeens "să mă prezint", Bulgaars "да се явя". Duidelijk?
- **De buddy** heeft in geen taal een vast woord: Arabisch "الزميل المرافق", Tigrinya "ሓጋዚ ብጻይ",
  Perzisch en Dari "همراه", Oekraïens "наставник, бадді", Turks "rehber iş arkadaşı", Pools "opiekun,
  buddy", Roemeens "colegul îndrumător", Bulgaars "наставникът". In de tip staat "buddy" tussen haakjes
  erbij. Is "наставник" / "opiekun" (begeleider, mentor) niet te zwaar voor een collega die helpt?
- **De ingang en de poort**: in de situatie is de poort dicht (Arabisch "البوابة", Tigrinya "ኣፍ-ደገ",
  Perzisch "در", Dari "دروازه", Oekraïens "ворота", Pools "brama", Roemeens "poarta", Bulgaars
  "портата", Turks "kapı"). In het Dari is "دروازه" ook een deur, en `w.ingang` "دروازهٔ ورود": klopt
  dat onderscheid? Turks "kapı" is zowel poort als deur.
- **De intercom**: Arabisch "جهاز اتصال داخلي", Tigrinya "ኢንተርኮም", Perzisch "آیفون" (zo heet het in
  Iran), Dari "زنگ با بلندگو (انترکام)", Oekraïens, Pools en Bulgaars "домофон / domofon", Roemeens
  "interfon", Turks "diyafon". Gangbaar?
- **De kantine**: Arabisch "المقصف، مطعم العاملين", Tigrinya "መመገቢ ሰራሕተኛታት (ካንቲን)", Perzisch
  "غذاخوری (سلف)", Dari "طعام‌خانه (کانتین)", Turks "yemekhane", Pools "stołówka", Oekraïens "їдальня",
  Roemeens "cantina", Bulgaars "столът". **De kleedkamer**: Dari "اتاق تبدیل لباس", Perzisch "رختکن".
- **"Waarvoor komt u?"** (`c.arrive.q`, aan de bezoeker) is overal beleefd en genderneutraal: Pools "w
  jakiej sprawie?", Oekraïens "ви з якого питання?", Roemeens "cu ce treabă veniți?" (te los?),
  Bulgaars "по какъв въпрос идвате?", Tigrinya meervoud "መጺእኹም", Arabisch "ما سبب حضورك؟" (zonder
  klinkertekens voor beiden). Het antwoord `c.arrive.a` heeft in het Arabisch, Tigrinya, Oekraïens,
  Pools, Roemeens en Bulgaars een man- en vrouwvorm ("nieuw").
- **De les- en tiptitel van l.notyet** zijn in het Pools, Oekraïens en Bulgaars onpersoonlijk ("Tego
  mnie jeszcze nie nauczono", "Цього мене ще не навчили", "Това още не са ме учили": "dat hebben ze me
  nog niet geleerd"), om geen man- en vrouwvorm nodig te hebben; de zin `s.notyet.1` zelf heeft die wel
  ("nauczyłem / nauczyłam", "навчився / навчилася", "научил / научила"). "Zeg het zo" (`c.notyet.p`):
  Pools met man- en vrouwvorm, Oekraïens en Bulgaars onpersoonlijk. Natuurlijk zo?
- **Alleen** in `s.notyet.3` ("Mag ik dit al alleen doen?") is in het Pools, Oekraïens, Roemeens en
  Bulgaars gegendered ("sam / sama", "самому / самій", "singur / singură", "сам / сама"). "Al" is
  vertaald als "nu / al" (Arabisch "الآن", Turks "artık", Pools "już").
- **Voordoen** (`w.voordoen`, `c.notyet.a`): Arabisch "يُري كيف (يفعله أمامك أولاً)", Turks "yaparak
  göstermek", Perzisch en Dari "عملاً نشان دادن", Pools "pokazywać (robiąc to najpierw samemu)",
  Tigrinya "ብተግባር ምርኣይ". Is het verschil met "laten zien" (`w.latenzien`) duidelijk?
- **Zeker** (`w.zeker`): Roemeens "sigur (de ceva), convins", omdat "sigur" al "veilig" (`w.veilig`)
  is. Arabisch "متأكد، أكيد", Turks "emin".
- **De situatie van c.notyet**: de leidinggevende is in alle talen een man ("Przełożony mówi",
  "Керівник каже", "مشرفك يقول"), en de app laat er nu ook een man bij zien (`speaker: 'm'`). "Je hebt
  nog nooit een heftruck bestuurd" heeft in het Arabisch, Tigrinya, Oekraïens, Pools en Bulgaars een
  man- en vrouwvorm. Pools `c.notyet.o1` zegt "dat je het nog niet kunt" ("jeszcze tego nie umiesz"),
  neutraal.
- **"nog niet geleerd"** en **"ja"** blijven in de tip en de keuzes overal Nederlands, tussen de
  aanhalingstekens van elke taal.
- **c.gear**: "Heeft u dit in mijn maat?" blijft Nederlands. Turks "beden" (kledingmaat; voor schoenen
  zeg je "numara"): goed genoeg? Pools "Niedopasowany sprzęt", Oekraïens "Засоби захисту не твого
  розміру".
- **c.texting**: "de planner" is Arabisch "مسؤول التخطيط", Tigrinya "እቲ መደብ ዘውጽእ ሰብ", Perzisch
  "برنامه‌ریز", Dari "مسئول تقسیم اوقات", Oekraïens "планувальник", Turks "planlamacı", Pools
  "planista", Roemeens "planificatorul", Bulgaars "човекът, който прави графика". In het Arabisch,
  Perzisch en Dari staat de punt van "Vraag het eerst aan je leidinggevende" na het sluitende
  aanhalingsteken, anders telt de app de zin samen met de volgende (de les toont dan andere zinnen).
- **Dari**: "شما" overal, کمپنی, دفتر کاریابی, مصئون, تعمیر (gebouw), "پیدا کرده نمی‌توانم". Perzisch
  (Iran) houdt "تو", شرکت کاریابی, ایمن. Afghaans genoeg?
- **Tigrinya** (beide lessen): ገና (nog niet), ምፍቃድ (mogen), ምፍታን (proberen), ሓደገኛ (gevaarlijk),
  ርግጸኛ (zeker), መእተዊ (ingang), መቐበሊ ኣጋይሽ (receptie), ክፍሊ ምቕያር ክዳን (kleedkamer), ምርካብ (vinden),
  "እዚ ገና ኣይተማሃርክዎን" (dit heb ik nog niet geleerd). Graag de spelling en de vrouwvormen nakijken.

### Bijgewerkt 18 oktober 2026, na een NT2-review van deze twee lessen

Een NT2-docent en een criticus lazen `l.arrive`, `l.notyet` en de tips `c.arrive`, `c.notyet`,
`c.texting` en `c.gear`. Wat er veranderde (alle talen, weer met AI vertaald en nog niet door een
moedertaalspreker gecontroleerd):

- **`c.arrive.q`** is nu "Goedemorgen, waar komt u voor?" (was "waarvoor komt u?"); de vertalingen
  bleven, behalve Roemeens "Bună dimineața, în ce problemă veniți?" (was "cu ce treabă", te los) en
  Tigrinya "ደሓን ሓዲርኩም፡ ብምንታይ ጉዳይ ኢኹም መጺእኹም?" ("voor welke zaak"). **Tigrinya graag door een
  moedertaalspreker laten nakijken.**
- **`w.zeker` is weg** (de les gebruikte het nergens); in de plaats `w.uitleg` "de uitleg" (het woord van
  `s.notyet.2`): Arabisch "الشرح", Tigrinya "መብርሂ", Perzisch en Dari "توضیح", Oekraïens "пояснення", Turks
  "açıklama", Pools "wyjaśnienie", Roemeens "explicația", Bulgaars "обяснението". Klopt het lidwoord
  (Roemeens en Bulgaars bepaald, de rest zonder)?
- **Tigrinya `w.mogen`** is nu "ፍቓድ ምርካብ (ይፍቀደኒ)" ("toestemming krijgen (het is me toegestaan)"; was
  "ምፍቃድ (ይፍቀድ)", dat is "toestaan"). **Graag door een moedertaalspreker laten nakijken.**
- **De intercom**: Arabisch nu "جرس بسمّاعة (إنترفون)" in `c.arrive.s` en, bepaald, "الجرس بالسمّاعة
  (الإنترفون)" in `c.arrive.w` (die bepaalde vorm graag nakijken); Tigrinya "ደወል ምስ መዛረቢ (ኢንተርኮም)";
  Perzisch "آیفون (زنگ در)" (in Iran heet een intercom "آیفون", maar dat lijkt op de telefoon).
- **Arabisch `c.arrive.p`**: "…إلى مَن يجب أن أذهب؟" (was "عند من": bij wie zijn, niet naar wie gaan).
- **Bulgaars `c.arrive.w`** heeft nu een vrouwvorm ("Когато кажеш коя си").
- **Pools** les `l.notyet` "Jeszcze mnie tego nie nauczyli" en tip `c.notyet` "Nikt cię jeszcze tego
  nie nauczył? Powiedz to" (minder stijf dan "nauczono"); **Roemeens** tip `c.notyet` "N-ai învățat
  încă? Spune asta".
- **Dari `c.notyet.a.why`**: "… جواب مصئون این است که بخواهید اول برای شما نشان بدهند." (de lerende vraagt
  het zelf).
- **`c.texting.b`**: de Nederlandse zin is nu die van de lerende zelf: "To swap a shift, your
  supervisor or the planner must agree first, so ask: "Mag ik mijn dienst ruilen?"" (was "Vraag het
  eerst aan je leidinggevende.", onvertaald en zonder duidelijke spreker). Per taal "dus vraag": Arabisch
  "لذلك اسأل / اسألي", Tigrinya "ስለዚ ሕተት / ሕተቲ", Perzisch "پس بپرس", Dari "پس بپرسید", Oekraïens "тож
  запитай", Turks "bu yüzden sor", Pools "więc zapytaj", Roemeens "așa că întreabă", Bulgaars "затова
  питай". De voorbeeldboodschap ("Hoi Mark, … Sorry! Groet, Ali") staat in de les nu op één regel: de
  app knipt een tekst niet meer binnen aanhalingstekens.
- **`c.gear.b`**: "Heb je dit ook in mijn maat?" (was "Heeft u dit in mijn maat?"; op de werkvloer
  zeg je "je").
- **`c.notyet.b`**: "The company where you work must explain …" (was "Your employer": een uitzendkracht
  denkt dan aan het bureau) en de hele zin "Dit heb ik nog niet geleerd" (was alleen "nog niet
  geleerd"). Arabisch "الشركة التي تعمل / تعملين فيها", Tigrinya "እቲ እትሰርሓሉ / እትሰርሕሉ ትካል", Perzisch
  "شرکتی که در آن کار می‌کنی", Dari "کمپنی‌ای که در آن کار می‌کنید", Oekraïens "Фірма, де ти працюєш",
  Turks "Çalıştığın şirket", Pools "Firma, w której pracujesz", Roemeens "Firma la care lucrezi",
  Bulgaars "Фирмата, в която работиш". **Tigrinya-vrouwvorm graag nakijken.**
- **De goede antwoorden zijn korter** (ze waren steeds het langste): `c.arrive.o1` "Ring, say your name
  and that you start today." (het bureau staat al in de tip zelf) en `c.notyet.o1` "Say you have not
  learned it. Ask for instruction."; `c.notyet.o2` is iets langer: "Drive slowly and carefully, just
  this once." In alle talen; in het Tigrinya "ደውል፡ ስምካን ሎሚ ከም እትጅምርን ንገር።", "ከም ዘይተማሃርካዮ ንገር።
  መምርሒ ሕተት።" en "… ቀስ ኢልካን ተጠንቂቕካን ዘውር።", met de vrouwvormen: **graag nakijken.**
- **De zinnen bouwen** accepteert nu ook een tweede goede volgorde: "Wie is vandaag mijn buddy?" naast
  "Wie is mijn buddy vandaag?" en "Ik heb dit nog niet geleerd." naast "Dit heb ik nog niet geleerd."
  (alleen Nederlands, geen vertaling).
- **Geen plaatje meer** bij `w.proberen` (🤞 zegt "hopen dat het goed gaat", het foute antwoord van de
  situatie) en `w.voordoen` (🧑‍🔧 lijkt "monteur").

## Nieuw 19 oktober 2026: onderwerp Slimme apps en AI (alle talen)

Een nieuw onderwerp bij Je baan (`u.ai`, "Slimme apps en AI"), achteraan in de route (na Rekenen),
alleen in de volledige versie. Vier lessen: `l.aihelp` (AI als hulp), `l.aiprivate` (wat je niet
deelt), `l.aifake` (nep of echt) en `l.aiplan` (als een app beslist). Alles met AI vertaald en nog
niet door een moedertaalspreker gecontroleerd.

- Les, woorden, zinnen en gesprekjes (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`):
  `u.ai`, `l.aihelp`, `l.aiprivate`, `l.aifake`, `l.aiplan`; woorden `w.ai`, `w.chatbot`,
  `w.antwoord`, `w.meekijken`, `w.kloppen`, `w.zeker`, `w.persoonlijk`, `w.gegevens`,
  `w.wachtwoord`, `w.typen`, `w.opslaan`, `w.inloggen`, `w.echt`, `w.stem`, `w.filmpje`,
  `w.ophangen`, `w.nummer`, `w.haast`, `w.planning`, `w.mens`, `w.computer`, `w.tempo`,
  `w.automatisch`, `w.besluit`; zinnen `s.aihelp.1-3`, `s.aiprivate.1-3`, `s.aifake.1-3`,
  `s.aiplan.1-3`; gesprekjes `c.aihelp.q/a`, `c.aiprivate.q/a`, `c.aifake.q/a`, `c.aiplan.q/a`.
- Uitleg bij de gesprekjes (`src/i18n/learn/<taal>.ts`): `c.aihelp.a.why`, `c.aiprivate.a.why`,
  `c.aifake.a.why`, `c.aiplan.a.why`.
- Werkvloer-tips (ook in `src/i18n/work/<taal>.ts`): `c.aihelp`, `c.aiprivate` (met de regel "Regels
  verschillen per bedrijf"), `c.aifake`, `c.aiplan` (met de adviesregel; zie ook
  `docs/juridische-check.md`), elk met `.b`, `.p`, `.s`, `.o1-3` en `.w`.

Graag nakijken:

- **"AI"**: Oekraïens en Bulgaars "ШІ" en "ИИ" (de gewone afkorting), Turks "yapay zekâ", Perzisch,
  Dari en Arabisch "هوش مصنوعی" / "الذكاء الاصطناعي", Tigrinya "ሰብ-ሰርሖ ኣእምሮ (AI)" (in de lessen
  verder kort "AI"), Pools en Roemeens "AI". Begrijpt een lerende dit, of liever overal "AI"?
- **De chatbot**: Turks "sohbet robotu", Arabisch "روبوت الدردشة", de rest "chatbot / чат-бот /
  чатбот / چت‌بات / ቻትቦት". Natuurlijk genoeg?
- **Vakantiegeld** (`c.aihelp.s`, `c.aihelp.w`): Pools "dodatek urlopowy", Oekraïens "відпускні",
  Bulgaars "добавка за отпуск", Roemeens "bani de concediu", Turks "tatil parası", Perzisch "پول
  تعطیلات", Dari "پول رخصتی", Arabisch "بدل العطلة", Tigrinya "ገንዘብ ዕረፍቲ"; in de situatie staat
  "(vakantiegeld)" erachter.
- **Man- en vrouwvormen**: Pools, Oekraïens, Bulgaars en Roemeens in "Heb je dit zelf geschreven?"
  (`c.aihelp.q`, "sam/sama", "сам/сама", "singur/singură") en "Ik hang op en bel zelf terug."
  (`s.aifake.2`, `c.aifake.p`; Roemeens neutraal "sun eu înapoi"). Oekraïens `c.aifake.b` "Будь
  обережним / обережною", Roemeens `c.aifake.b` "Fii atent / atentă". Arabisch en Tigrinya: tips,
  situaties, keuzes en de gesprekjes die "je" zeggen in man- en vrouwvorm. Arabisch `c.aiprivate.o3`
  in de vrouwvorm "صديقة" (een vriendin): goed, of liever overal "صديق"?
- **Het oplichtersbericht** (`c.aifake.q`, "Hoi, dit is mijn nieuwe nummer. Kun je snel geld
  sturen?"): bewust zonder "mam", zodat het voor iedereen past. Turks `c.aifake.a` "Önce eski
  numaranı arayacağım." (eerst bel ik je oude nummer); Tigrinya neutraal "ቅድም ናብቲ ናይ ቀደም ቁጽሪ
  እድውል።".
- **Dari**: "شما" overal, ook in de gesprekjes, zoals in de andere lessen. Woorden: تقسیم اوقات
  (rooster), کمپیوتر, سکنر, کود (code), تیلفون. Afghaans genoeg?
- **Tigrinya** (hele onderwerp, **graag door een moedertaalspreker laten nakijken**): ቻትቦት, መሕለፊ ቃል
  (wachtwoord), ስልኪ ምዕጻው (ophangen), መደብ ስራሕ (rooster/planning), ውሳነ (besluit), ኣውቶማቲክ, ስካነር.
- **Juridisch** (`c.aiplan`): "you may ask a person to look at it again and explain it" volgt de AVG
  (art. 22 lid 3 en art. 13–15); in alle talen even voorzichtig vertaald ("mag vragen", niet "heeft
  recht op"). Zie `docs/juridische-check.md`.

## Tweede AI-controle (29 oktober 2026)

Opnieuw zonder moedertaalspreker. Per taal zocht een agent naar **duidelijke** fouten (A = verkeerde betekenis, B = verkeerde vorm, variant of spelling); een tweede, onafhankelijke agent keurde elke wijziging. Twijfel is niet aangepast maar staat hieronder als vraag (in het Engels, zoals de agents ze schreven). `reviewed` blijft `false`.

- **Diep** (elke tekst): Tigrinya en Dari.
- **Licht** (de schermteksten en alle 241 teksten die na de controle van 16 oktober zijn toegevoegd of veranderd): de andere zeven talen.
- **Teruggedraaid vóór het doorvoeren:** 13 voorstellen voor de Over-pagina (`a.*`, Dari en Bulgaars). De agents kregen daar per vergissing de Werkregels-tekst als bron; de huidige vertalingen kloppen met de echte bron.
- **Mechanisch nagelopen** (script, alle talen): placeholders, Arabische ي/ك in Perzisch en Dari, Russische letters in het Oekraïens, Engelse resten, gelijke m/v-vormen, twee gelijke vertalingen in één les. Niets gevonden behalve bewust Nederlandse termen.

### Doorgevoerd (35 wijzigingen, plus `betermelden` als één woord in alle talen)

- **Tigrinya** (2026 teksten gelezen): `c.aifake.q` (m); `c.aiplan.b` (f); `c.aiplan.b` (m); `c.aiprivate.o3` (f); `c.bike.b` (f); `c.bike.b` (m); `c.limits.o2` (f); `c.limits.o2` (m); `c.shift.a`; `codeAccepted`.
  - `c.shift.a`: The clock time is spelled out, so it can be read as Ge'ez/Eritrean time (7 = 13:00). The October fix switched clock times to digits, and this one was missed (s.shift.1 already uses 7:00).
  - `c.limits.o2`: Without ኢኻ the clause has no 'you' and reads 'lest it seem weak to him'; it does not say that people would think the learner is weak.
  - `c.bike.b`: "ዝወር" is not a form of ዘወረ (to ride); the imperative is ዘውር (the same text uses እናዘወርካ).
  - `c.aifake.q`: A letter of the verb ሰደደ (send) is missing: "ክትሰደለይ" should be ክትሰድደለይ, matching the f form ክትሰድድለይ.
  - `c.aiplan.b`: "ንኣፕ ወይ ንኮምፒተር የዳልውዎ" says companies make the roster "for the app/computer"; EN means the app or computer makes it, so ብኣፕ ወይ ብኮምፒተር.
  - `codeAccepted`: ተቐቢሉ is active: 'the code has received (something)'. It does not mean 'was accepted'. NL says 'De code is goed'.
- **Dari** (1842 teksten gelezen): `c.accident.o3`; `c.aiprivate.a.why`; `c.aiprivate.a`; `c.aiprivate.b`; `d.task.a.why`; `w.opslaan`; `w.tandvlees.lit`.
  - `c.accident.o3`: Iranian نه for 'or not'; Dari uses نی (as in the rest of the Dari texts).
  - `d.task.a.why`: Iranian نه in a .why text; the .why block was moved to Dari نی elsewhere.
  - `c.aiprivate.a.why`: Quoted 'no' is Iranian «نه»; Dari 'no' is «نی» (as in d.agree.a.why, c.certs.a.why).
  - `w.tandvlees.lit`: بیخ دندان means the root of the teeth, not the gums (tandvlees); the literal gloss should name the gums.
  - `w.opslaan`: In Dari, نگه کردن reads as 'to look'. The October pass changed it to نگه داشتن in 14 other keys; this one was missed.
  - `c.aiprivate.a`: Here نه is the stand-alone 'no/not' (not the 'X, not Y' contrast left open as a question). In Dari that is نی, as in c.gossip.a and c.boundaries.a.
  - `c.aiprivate.b`: 'Or not' is یا نه in Iranian Persian and یا نی in Dari, as in c.boundaries.b (خوب است یا نی).
- **Arabisch** (690 teksten gelezen): `c.aiprivate.a`; `c.illness.b` (f); `c.illness.b` (m).
  - `c.aiprivate.a`: "أفضّل لا" is a calque of "I'd rather not". In MSA, أفضّل needs a following clause (ألّا أفعل).
  - `c.illness.b`: The quoted Dutch term must stay as in the source: "betermelden", not "beter melden".
- **Perzisch** (691 teksten gelezen): `c.illness.b`; `whoFairwork`; `whoInspection`.
  - `whoInspection`: Screen text uses informal تو; since the October check all UI screens use polite شما (the other who* lines use it too).
  - `whoFairwork`: Screen text uses informal تو; the UI uses polite شما everywhere else.
  - `c.illness.b`: The quoted Dutch term must stay exactly as in the source and in the course word w.betermelden: 'betermelden', not 'beter melden'.
- **Oekraïens** (520 teksten gelezen): `c.illness.b` (f); `c.illness.b` (m); `sectorHint`.
  - `c.illness.b`: The Dutch term in brackets must match the source, which now writes it as one word, 'betermelden' (NT2 review); the Ukrainian still has the old 'beter melden'.
  - `sectorHint`: 'йдуть рано' is a word-for-word copy of 'come early' and reads as 'the lessons leave/happen early (in the day)'; the meaning is that they come near the start of the course.
- **Pools** (560 teksten gelezen): `c.direct.o3`; `c.illness.b` (f); `c.illness.b` (m); `whoFairwork`.
  - `whoFairwork`: "wykorzystywać" can sound like sexual abuse. In October c.gethelp.p was changed to "wyzyskiwany" (exploitation) for this reason, and ui.whoInspection already says "wyzysk". This is a rights text, so the word should be unmistakable and consistent.
  - `c.illness.b`: The Dutch term has to stay as it is in the source: the EN source and the NT2 review write "betermelden" as one word, but the Polish splits it into "beter melden".
  - `c.direct.o3`: The same tip's option o1 and the rest of the app call the box "karton" (made consistent in October). "pudło" here can read as a different object.
- **Roemeens** (400 teksten gelezen): `bramDueOne`; `c.illness.b` (f); `c.illness.b` (m).
  - `c.illness.b`: The quoted Dutch word must stay as in the source: 'betermelden' is one word (the app fixed this spelling deliberately), not 'beter melden'.
  - `bramDueOne`: This is the singular (n = 1) form, but it uses the plural 'Cuvinte'; the 'one' form of bramDueN already has the correct singular.
- **Bulgaars** (520 teksten gelezen): `c.illness.b` (f); `c.illness.b` (m).
  - `c.illness.b`: Quoted Dutch term must stay as in the source: 'betermelden' (one word), not 'beter melden'.

### Nieuwe teksten (alle talen, door twee agents vertaald en gekeurd)

`retry` ("Opnieuw proberen" op het foutscherm, ook in `src/i18n/meta.ts`), `remindStoppedAndroid` ("Haal de herinnering zelf weg in Google Agenda."), `backupNothingNew` ("Niets nieuws: dit stond al op je telefoon."). Graag nakijken, vooral Tigrinya en Arabisch (man- en vrouwvorm).

### Vragen voor een moedertaalspreker

(10 vragen weggelaten: ze vergeleken schermteksten met de Nederlandse Werkregels-teksten of de Werkregels-versie van de Over-pagina, niet met de echte bron.)

**Tigrinya**

- `c.hello.a.why`: Is ንሰናብት ብሰናብት ይምለስ natural for 'a goodbye is answered with a goodbye'? Would ስንብታ or መሰናበቲ be the usual word?
- `c.notyet.a.why`: Does ቅድም ክርአ ምሕታት clearly mean 'asking to be shown first'? Or would ቅድም ከርእዩኻ ምሕታት be clearer?
- `c.arrive.s`: Does ቀዳመይቲ መዓልትኻ ሰዓት 6:45 እዩ read naturally as 'it is 6:45 on your first day'? Or should it be ቀዳመይቲ መዓልትኻ እያ፡ ሰዓት 6:45 እዩ?
- `d.agree.a.why`: EN says 'offering another day'. ካልእ መዓልቲ ምሕባር means 'announcing another day'. Is ምቕራብ better here?
- `w.juridischloket, w.vrij, s.leave.2 (and ~25 other places)`: 'Free' is written ነጻ (Amharic-style) here but ናጻ in other ti texts (e.g. rg.zl.c.1.b, rg.zl.c.2.b). Is ነጻ fine in Eritrean Tigrinya, or should it be ናጻ everywhere for consistency?
- `s.findwork.1`: 'Ik wil solliciteren' is 'ነዚ ስራሕ ክሓትት እደሊ' ('I want to apply for THIS job'). Is the added 'this' OK, or is 'ስራሕ ክሓትት እደሊ' better?
- `s.letters.1`: Spelling 'ኣይተረድኣንን' vs 'ኣይተረደኣንን' (other texts use ኣይተረደኣካን). Which spelling is standard?
- `s.texting.1`: 'Ik ben tien minuten te laat' is 'ዓሰርተ ደቓይቕ ክድንጒ እየ' ('I will be ten minutes late'). Fits a text message, but please confirm it reads naturally.
- `gloss.w.nooit`: "ፈጺሙ (ዋላ ሓንሳብ)": without a negative verb, ፈጺሙ can read as "completely". Is this clear as a gloss for "never", or should it be shown with the negative, e.g. "ፈጺሙ ኣይ… / ዋላ ሓንሳብ ኣይ…"?
- `gloss.w.noodstop`: "ናይ ህጹጽ መጠጠዊ": is መጠጠዊ a real, understood word for a stop button? Alternatives: "ናይ ህጹጽ ግዜ መጠፍኢ" or "መቖጸሪ ህጹጽ".
- `gloss.c.extra.b`: "ደሞዝካ ፈጺሙ ካብ ሕጋዊ ዝተሓተ ደሞዝ ክትሕት የብሉን": ደሞዝ is masculine. Is "ክትሕት" right here, or should it be "ክሕት" (or "ክትሓት")? Same in the f text.
- `gloss.c.clock.b / gloss.c.texting.s`: The f form "ክትድንጊ" sits next to the m form "ክትድንጒ". Is the female form right, or should it be "ክትድንጒዪ"?
- `gloss.c.illness.b`: The m text has "ትረክብ" and the f text has "ትረኽቢ"; everywhere else the file writes ትረኽብ. Is this only a spelling variant, or should it be made the same?
- `gloss.c.phone.p`: "ተሌፎነይ ክውላዕ ይኽእል ዶ?" is meant as "may my phone stay on". Is ክውላዕ natural for a phone (or does it sound like "be lit")? A possible alternative is "ተሌፎነይ ተኸፊቱ ክጸንሕ ይኽእል ዶ?".
- `gloss.c.transit.b`: "ብሓደ ካርድ ኣንክእ" for check in/out with the card (tap): is ኣንክእ a real, clear word? Would ብሓደ ካርድ ተንክፍ / ኣርእይ be better?
- `gloss.c.line.b / c.line.p / c.line.o1`: "ናይ ህጹጽ መጠጠዊ" for emergency stop: is this a known term, or would "ናይ ህጹጽ ደው መበሊ (መጠወቒ)" be clearer?
- `gloss.c.translate.b / c.translate.o1 / c.translate.o3 / c.aihelp.b`: The forms of ተርጐመ are spelled ክትትርጕም, ክትትርጕሞ, ክትርጕምዎ, ክትርጉሙ. Expected: ክትተርጕም, ክትተርጕሞ, ክተርጕምዎ, ክተርጕሙ (imperfect ይተርጕም). Please confirm the spelling.
- `gloss.c.measures / c.measures.b`: "ልክዕ" / "ልክዒ" is used as the imperative "measure!". ልክዕ usually means "exact". Should it be ልከዕ / ልከዒ, or a clearer verb like "ዕቀን"?
- `gloss.c.measures.q`: "እቲ ጣውላ" for "plank": ጣውላ is also used for "table" (e.g. c.service.s). Is it clear as plank/board here?
- `gloss.c.keeplearning.p`: "ምሳይ ሆላንድኛ ጥራይ ተዛረብ" says "speak ONLY Dutch with me". NL "Praat maar Nederlands" means "just go ahead and speak Dutch". Is this OK, or is a softer wording better?

**Dari**

- `c.limits.w`: 'یک کمر زخمی' (injured back): زخمی sounds like an open wound. Would 'کمر آسیب‌دیده' be clearer for a lifting injury?
- `ui.whoLegal, ui.unlockHint, ui.fact14`: These still say 'رایگان' (free); the October pass moved other texts to Afghan 'مفت'. Should they be the same everywhere?
- `s.leave.3`: 'Ik heb een noodgeval thuis' is now 'در خانه یک کار عاجل دارم' (an urgent matter/task at home). Is that strong enough for 'emergency', or is 'در خانه یک حالت عاجل پیش آمده' clearer?
- `w.tandvlees.lit`: Proposed لثه for gums; is the Afghan word بیره (بیرهٔ دندان) more natural for Dari speakers?
- `c.easy.b`: 'Then just ask what it means' is rendered 'پس به آسانی بپرسید' (ask easily). Fine, or better 'پس فقط بپرسید'?
- `rg.cat.uitzend / w.uitzendbureau`: Temp agency is 'دفتر کاریابی' in work texts but 'دفترهای کار موقت' in the regional help category. Pick one term?
- `c.aifake.b, c.aifake.o3`: These two use کود (کودهای شما، کود بانکی) for 'code', but c.scams.b and the UI use کد. کود also means 'fertilizer'. Should they say کد, to be clear and consistent?
- `c.aifake.*, c.aihelp.b, c.aiprivate.b`: The newer AI texts say رئیس / رییس, مانند, هیچ‌گاه and هرگز, while the rest of the file says آمر, مثل and هیچ وقت. Should these be made the same as the rest, in everyday Afghan Dari?
- `s.aiprivate.3`: 'Mijn wachtwoord is geheim' is now رمز من پنهان است ('hidden'). Is محرم / راز clearer for 'secret'?
- `c.diploma.b`: 'You can have it assessed at IDW' is now می‌توانید آن را در IDW ارزیابی کنید, which reads as 'you can assess it yourself'. Is ارزیابی کنانید / بدهید که ارزیابی شود better?
- `c.illness.b`: The Dari text writes '(beter melden)', but the English source has the Dutch term as one word: 'betermelden'. Should it match the source?
- `c.newjob.b, c.newjob.p`: 'Reference' is translated as معرف (a person who vouches for you). Does that fit 'ask for a reference (referentie)' in b, or should it also mention a letter (معرفی‌نامه)?
- `gloss.p.call112`: Uses Latin digits 112 while c.danger.a uses Persian digits ۱۱۲. Should this be the same everywhere?
- `gloss.w.nogniet`: 'هنوز نه' for 'not yet': is 'هنوز نی' more natural in Dari? This belongs to the open نه/نی question.
- `gloss.c.notyet.q`: NL uses informal 'je' ('Probeer het maar'), but Dari uses the polite plural 'امتحانش کنید'. Is that intended, like the other chats?

**Arabisch**

- `ui.tier7, ui.tier30`: "أسبوع متتالٍ" / "شهر متتالٍ" for "1 week / 1 month in a row" reads oddly ("a consecutive week"). Would "أسبوع كامل على التوالي" / "شهر كامل على التوالي" be clearer?
- `c.texting.b#m`: "وانهِ الرسالة بتحية" is missing the hamza (the f form has "وأنهي"). Should it be "وأنهِ"?

**Perzisch**

- `c.aiplan`: Title 'چه کسی این را تصمیم گرفت؟' (also 'بپرس چه کسی آن را تصمیم گرفت' in c.aiplan.b): is 'X را تصمیم گرفتن' natural, or should it be 'چه کسی این تصمیم را گرفت؟' (as in s.aiplan.1)?
- `c.arrive.a.why`: 'سؤال این است که برای چه آمده… تازه‌وارد است' is in the third person ('why he came… he is new'), while EN says 'you'. Clear enough to the learner, or better 'پرسیده‌اند برای چه آمده‌ای: این جواب می‌گوید تازه‌واردی و امروز شروع می‌کنی'?

**Oekraïens**

- `w.gewond, p.hurt, c.accident.p`: 'поранений' (wounded) for 'gewond/hurt' at work: is that natural, or is 'травмований' clearer for a workplace injury?
- `c.direct.o3`: This answer option is in the present tense ('Нічого не кажеш і залишаєш…'). The other tip options use the future ('скажеш', 'зробиш'). Make it consistent?
- `d.task.a, gloss.w.gegevens, c.aiprivate.*, w.computer`: The newer texts use the apostrophe ’ (п’ять, ім’я, комп’ютер). The October check standardised on ʼ. Make them all the same?

**Turks**

- `ui.freeDaysN, ui.restDay, ui.bramRested`: "Serbest gün" is used for a streak rest day. In October w.vrij was changed from "boş" to "izinli" because "serbest" can read as "free of charge". Is "serbest gün" clear here as "a day off from practising", or is "dinlenme günü" / "izin günü" better?
- `c.illness.b`: The Dutch term is written "(beter melden)" with two words, while the English source has "(betermelden)". Both spellings exist in Dutch. Should it match the source exactly?
- `c.aiplan.b`: Scanner is "el tarayıcısıyla" here but "barkod okuyucu" elsewhere in the course (an open question from October). Should one term be used everywhere?

**Pools**

- `gloss.c.unsafe.w`: "Zgłoszenie go pomaga...": "go" points back to "Sytuacja" (feminine) or to "ostrzeżenie". Is it clear, or should it be "Zgłoszenie jej" / "Zgłoszenie takiej sytuacji"?
- `ui.micUnavailable`: "potem idź dalej" for "then go on" (in the app) can read as "walk further". Is "potem przejdź dalej" clearer?
- `ui.certNameHint`: "Możesz zostawić puste." has no noun. Is "Możesz zostawić to pole puste." more natural?
- `gloss.c.agency.b`: "zbierasz dni urlopu" for "build up days off": is it natural, or is "nabywasz prawo do dni urlopu" better?

**Roemeens**

- `gloss.c.aihelp.s / gloss.c.aihelp.w`: Here vakantiegeld is 'bani de concediu', but in October it was changed elsewhere to 'prima de vacanță' (c.agency.b uses that too). Should these two use 'prima de vacanță' as well, so it is the same everywhere?
- `gloss.w.telaat`: 'te laat' (as in 'Sorry, ik ben te laat' = I am late) is glossed 'prea târziu' (too late). Would 'în întârziere' / 'întârziat' be clearer as a gloss?
- `gloss.c.aihelp.w`: This text uses 'Țările de Jos'; the rest of the app says 'Olanda'. Should it be the same?
- `ui.loadFailed`: 'Nu s-a încărcat. Este internet?': is 'Ai internet?' more natural?
- `gloss.d.task.a.why`: 'Întrebat dacă e gata:' sounds like it was copied from the English 'Asked if...'. Would 'Întrebarea e dacă e gata:' match the other .why texts better?
- `about (a.*) dump`: For a.what.b, a.mission.b, a.how.b, a.beta.b and a.disclaimer.b the dump's 'EN' line shows the Dutch work-rules text (nlRules), not the English body. The RO text matches the real English body in src/content/about.ts, so I left it unchanged. The dump tool may need fixing.

**Bulgaars**

- `c.arrive.a.why`: '…Този отговор казва: нов е и започва днес.' says 'he is new' in the third person; EN says 'you are new'. Is that natural here, or should it be rephrased neutrally?
- `s.understand.2`: 'Може ли да говорите бавно?' = 'speak slowly'; NL 'langzamer'. Would 'по-бавно' be more natural?

### Ronde 2 (29 oktober): diep voor de andere zeven talen

Elke tekst van ar, fa, uk, tr, pl, ro en bg (samen ~13.700), drie zoekers per taal. Strenger dan ronde 1: elke wijziging is door **twee** onafhankelijke agents gekeurd (een op betekenis, een op taal), en alleen doorgevoerd als beide het eens waren. Bron voor de Over-pagina nu de goede (de cursustekst); schermteksten alleen tegen het Engels.

**Doorgevoerd (13):**

- **Arabisch** (2132 gelezen): `c.texting.b` (m): The imperative of أنهى (form IV) starts with hamzat al-qat': أنهِ. Without the hamza, 'وانهِ' is a spelling error and reads as a different verb (انتهى/نهى). The f form already has وأنهي.; `c.site.b` (m): 'في آخر لحظة' is a calque of 'last-minute' and reads as 'too late, at the very last moment'; October already changed this for s.site.3 to 'قبل البدء مباشرة' (right before starting).
- **Perzisch** (1899 gelezen): `s.understood.1`: The Dutch uses polite 'u' (Wilt u het opschrijven?), but the Persian uses informal تو. Mirror it with شما, as in s.task.3 and s.aihelp.3.; `s.understood.2`: The Dutch uses polite 'u' (Kunt u het laten zien?), but the Persian uses informal تو. Mirror it with شما.; `w.waarderen`: NL 'laten waarderen' / EN 'to have (a diploma) assessed' means an office (IDW) assesses it. 'ارزیابی کردن' means assessing it yourself, the same error the October check fixed elsewhere; c.diploma.b already says 'به IDW بدهی تا ارزیابی شود'.
- **Turks** (1885 gelezen): `c.shortlong.a.why`: "bir nedenle" means "for some reason" in Turkish, not "with a reason" (the reply gives its reason).
- **Pools** (2132 gelezen): `wordsStrongerOne`: "słowo mocniej" (word more strongly) is a calque that does not make sense in Polish; use the same wording as the plural ui.wordsStrongerN.
- **Roemeens** (1680 gelezen): `w.zeker`: w.veilig (safe) is also glossed 'sigur', so the two words get the same gloss. docs/vertaalcontrole.md records 'sigur (de ceva), convins' as the chosen RO gloss for w.zeker, but the change was never applied.; `s.findwork.1`: NL/EN say only 'I want to apply for a job'; 'acest post' adds 'this (specific) job', which is not in the source.
- **Bulgaars** (1862 gelezen): `c.client.b`: Plain string speaks to the learner with masculine 'кой си' (a woman is 'коя си'); this is care work, where many learners are women. The app gives m/f forms for the same phrase elsewhere (c.arrive.w). 'Представи се' works for both.; `c.texting.b`: Plain string speaks to the learner with masculine 'кой си'. Neutral wording fits both genders.; `c.texting.w`: Plain string speaks to the learner with masculine 'кой си'. 'Кой пише' (who is writing) works for both genders.

**Niet doorgevoerd, de keurders waren het niet eens (8), graag beslissen:**

- Arabisch `c.aiprivate.o3`: voorstel: m and f must say the same thing: the f form turns 'a friend' into 'a female friend' (صديقة); only the learner's verb should change. Oordelen: reject, accept.
- Oekraïens `w.gegevens`: voorstel: Wrong apostrophe character (’ U+2019); the rest of the uk file uses ʼ (U+02BC), standardised in the October check. Oordelen: reject, reject.
- Oekraïens `w.computer`: voorstel: Wrong apostrophe character (’); the file convention is ʼ. Oordelen: reject, reject.
- Oekraïens `c.aiprivate.s`: voorstel: Wrong apostrophe character (’); the file convention is ʼ. Oordelen: reject, reject.
- Oekraïens `c.aiprivate.o1`: voorstel: Wrong apostrophe character (’); the file convention is ʼ. Oordelen: reject, reject.
- Oekraïens `c.aiprivate.w`: voorstel: Wrong apostrophe character (’); the file convention is ʼ. Oordelen: reject, reject.
- Oekraïens `c.aiplan.b`: voorstel: Wrong apostrophe character (’, twice); the file convention is ʼ. Oordelen: reject, reject.
- Oekraïens `c.bsn.b`: voorstel: 'вхід' reads as 'entrance'. In October DigiD 'вхід' was changed to 'логін' everywhere else (c.bsn.o1–o3 and .w say 'логін DigiD'), so this sentence was missed. Oordelen: accept, reject.

**Vragen voor een moedertaalspreker:**

*Arabisch*

- `gloss.c.keeplearning.p`: "تكلّم معي بالهولندية فقط" reads as "speak ONLY Dutch with me". NL "Praat maar Nederlands" means "just go ahead and speak Dutch". A softer wording could be "تكلّم معي بالهولندية، هكذا أتعلّمها أسرع" (or with لا بأس). Is "فقط" OK here?
- `gloss.w.houdbaarheidsdatum / gloss.s.shelves.2 / gloss.c.shelves.*`: "تاريخ انتهاء الصلاحية" means expiry date; EN says best-before date. That is the usual everyday term. Is it fine, or is "يُفضَّل استهلاكه قبل" needed somewhere?
- `gloss.s.boundaries.3`: "أريد أن أبلّغ عن شيء عند الشخص المؤتمن": would "إلى الشخص المؤتمن" or "لدى الشخص المؤتمن" sound more natural than "عند"?
- `gloss.rg.zl.s.2.2`: "Kunt u Nederlands praten?" is now the impersonal "هل يمكن التكلم بالهولندية؟" ("is it possible to speak Dutch?"). Clear and polite enough, or is "هل يمكنك/حضرتك أن تتكلم بالهولندية؟" better?
- `ui.sectorHint`: "دروس عملك تأتي مبكراً" copies 'come early' word for word, and it could be read as 'early in the day'. The meaning is that these lessons come near the start of the course (the same point was fixed in Ukrainian). Would "دروس عملك تأتي في البداية" or "تأتي أولاً" be clearer?
- `c.texting.p#f`: The f form ends with "مع التحية، (اسمك)" instead of "علي" as in NL, EN and the m form. Is this intended, or should both forms keep "علي"?
- `s.understand.2`: "هل يمكنك أن تتكلم ببطء؟" means 'slowly', not 'more slowly' (NL langzamer). Would "بشكل أبطأ" be better, or is ببطء natural enough here?
- `s.findwork.1`: 'Ik wil solliciteren' is 'أريد أن أتقدّم لهذه الوظيفة' ('...for THIS job'). EN is 'apply for a job'. Is 'أريد أن أتقدّم لوظيفة' better, or is 'this job' fine in the lesson?
- `s.pbgk.2`: 'in de hal' is 'في الممر' (corridor). In a warehouse 'hal' is often a large hall. Is 'في القاعة' / 'في الصالة' more accurate, or is الممر fine?

*Perzisch*

- `c.limits.w`: 'کمر آسیب‌دیده خیلی بیشتر از یک دقیقه کمک هزینه دارد': the words 'کمک هزینه' sit side by side and can be read as کمک‌هزینه (allowance/benefit, the term now used for uitkering). Clearer: 'هزینهٔ کمر آسیب‌دیده خیلی بیشتر از یک دقیقه کمک است.'?
- `c.site.b`: 'اینجا چه چیزی ممکن است خراب شود؟' for 'what can go wrong here?': خراب شدن reads as 'break down'. Is 'چه چیزی ممکن است اشتباه پیش برود / چه خطری اینجا هست؟' clearer for a risk check?
- `c.client.o3`: 'شستشو را حذف کن' (delete the washing) for 'Skip the washing': is 'شستشو را انجام نده' more natural?
- `w.nummer`: 'شمارهٔ (تلفن)' has an ezafe left hanging before the bracket. Better 'شماره (تلفن)'?
- `gloss.c.easy.q, gloss.c.easy.p`: NL uses informal 'je' ('Kun je even een handje helpen?', 'Wat bedoel je daarmee?'), but FA uses polite شما ('می‌توانید یک لحظه کمک کنید؟', 'منظورتان از این چیست؟'). Other chat lines mirror je with تو. Should these be 'می‌توانی یک لحظه کمک کنی؟' and 'منظورت از این چیست؟'?
- `gloss.c.phone.p`: 'بچه‌ام بیمار است': in October 'ziek' was standardised from بیمار to مریض (gloss.w.ziek = مریض). Should this be 'بچه‌ام مریض است' for consistency?
- `ui.sectorHint`: 'درس‌های کار شما زود می‌آیند' is a literal 'come early'. Is it clear that these lessons come near the start of the course, or would 'زودتر می‌آیند' / 'اول می‌آیند' be clearer?
- `gloss.p.call112`: Uses Latin digits 'با 112 تماس بگیر!' while gloss.c.danger.a uses Persian digits '۱۱۲'. Make it consistent?
- `s.pbgk.2`: 'in de hal' is translated as 'توی راهرو' (in the corridor). On a work floor 'hal' usually means a hall or shed (سالن). Would 'توی سالن سرد است' be better?
- `c.sick.a.why`: 'بیماری یعنی در خانه ماندن و خبر دادن' reads as 'Illness means…'. Is 'مریض بودن یعنی…' clearer for 'Sick means staying home'?
- `a.how.b`: The FA text leaves out 'or in simple English if you chose no help language' and adds 'you also see instructions and words in Persian'. This seems to be a deliberate change for Persian readers. Is it OK?

*Oekraïens*

- `gloss.c.direct.w`: 'Direct feedback' is 'Пряма порада' (direct advice). The tip is about remarks like 'Dat is fout', and c.mistakes.b uses 'Зауваження' for feedback. Would 'Пряме зауваження' / 'Пряма критика' be clearer?
- `gloss.c.limits.s`: 'much too heavy' is 'значно заважка'. Is that natural, or is 'набагато заважка' / 'занадто важка' better?
- `gloss.c.hygiene.b`: The opening 'Алкоголь і наркотики на роботі, або прийти на роботу після них, заборонено…' mixes nouns and an infinitive as the subject. It can be understood, but would 'Вживати алкоголь і наркотики на роботі або приходити на роботу після них заборонено…' read better?
- `s.pbgk.2`: 'Het is koud in de hal' is translated 'У коридорі холодно' (corridor). In this app 'de hal' is probably the work hall (warehouse/factory hall). Would 'У цеху / на складі холодно' be better?
- `c.gossip.w, c.boundaries.b, c.warning.a`: Rights texts use 'не може / не можуть / можете' for 'may (not)' ('Ніхто не може викладати…', 'тебе не можуть покарати', 'ви можете тільки зробити копію'). Is that clearly 'not allowed', or should it be 'не має права / не мають права / маєте право'?
- `c.boundaries.b`: 'Запитай, чи все з ним гаразд' fixes the colleague as male; EN says 'they'. Would 'чи все гаразд' be better?
- `w.bang`: 'наляканий, боїшся' has only the male adjective form; acceptable for a word gloss?
- `c.shelves.o2`: 'бо воно свіже' for 'because it is fresher': should it be 'свіжіше'?
- `c.gethelp.o3`: This answer option is in the present tense ('Кажеш йому почекати…'), but o1 and o2 use the future ('Допоможеш', 'Скажеш'). Should it be 'Скажеш йому почекати…'? This is the same question as for c.direct.o3.
- `s.transit.2, c.transit.b`: 'зареєструватися на виході' / 'Реєструйся на вході і на виході' for OV check-in and check-out: is this clear, or is 'прикласти картку на виході' more natural?

*Turks*

- `gloss.s.kitchen.3, gloss.c.kitchen.q`: 'noten' / nut allergy is 'kuruyemiş' (which also covers dried fruit and seeds). Is 'kuruyemiş alerjisi' clear for a nut allergy, or is 'fındık/fıstık alerjisi' (or 'sert kabuklu yemiş') more usual?
- `gloss.c.findwork.b`: 'sana iş bulmak için senden para isteyemez' has both 'sana' and 'senden'. It reads a bit heavy. Would 'sana iş bulmak için para isteyemez' be smoother?
- `gloss.c.gear.p`: NL 'kapot' / EN 'broken' is given as 'yırtıldı' (torn). That fits gloves and matches c.gear.s, but is 'yırtıldı' fine as the general phrase, or is 'bozuldu/eskidi' better?
- `s.gossip.3`: "Bunu bana kendin söylemeni tercih ederim" says "yourself" (kendin) for EN "directly" / NL "direct". The point is "to my face, not behind my back". Is "Bunu bana doğrudan söylemeni tercih ederim" clearer?
- `ui.whoToCall, ui.whoFairwork`: These two still start with "İşte" ("İşte sorun mu var?", "İşte sömürülüyorsun"). In October about 15 texts were changed from "İşte" to "İş yerinde" because "İşte" can read as "here is". Change these two the same way for consistency?
- `c.boundaries.b`: "bunu 'şaka olarak' söylemiş olması" says "said it as a joke", but EN "meant it as a joke" also covers touching and staring. Is "şaka olarak yapmış olması" or "şaka amaçlı olması" better?
- `gloss.s.pbgk.2`: "de hal" (warehouse hall) is rendered "Koridor" (corridor). Is "Salon soğuk" or "Depo soğuk" closer?
- `gloss.c.texting.b, gloss.c.texting.w`: "kim olduğunu ve ne olduğunu söyle": can "ne olduğunu" be read as "what you are"? Would "neler olduğunu" / "ne durumda olduğunu" be clearer for "what is happening"?

*Pools*

- `gloss.s.pbgk.2`: "Het is koud in de hal." is translated as "Na korytarzu" (in the corridor). If "hal" here means a work hall (warehouse or factory), "W hali jest zimno." would be the right text. Which meaning does the source intend?
- `gloss.w.opdracht, gloss.s.agency.2, gloss.s.agency.3`: An agency assignment is translated as "projekt". Polish agency workers do use this word, but "zlecenie" (or "praca w firmie") may be clearer to learners with little schooling. Keep "projekt"?
- `gloss.c.hours.b`: "Check your hours yourself" became "Sprawdzaj swoje godziny", so "yourself" is gone. Should "sam/sama" be added (this would need m/f forms), or is the text fine as it is?
- `gloss.c.gossip.s`: "Kolega nagrywa cię, kiedy poślizgnąłeś/poślizgnęłaś się" mixes present and past tense. Would "Kolega nagrał, jak poślizgnąłeś/poślizgnęłaś się na mokrej podłodze" sound more natural?
- `gloss.c.privacy.o1`: "Miło mówisz, że zawołasz pielęgniarkę": is "Uprzejmie mówisz" better for "say kindly"?
- `gloss.c.ww.b`: "Zwykle musisz przepracować co najmniej 26 z ostatnich 36 tygodni" can be read as a future duty ("you must work 26 weeks") instead of a condition ("you must have worked"). Is "musisz mieć przepracowane" clearer?
- `gloss.c.ww.w`: EN says "Talking first with...". The Polish "Rozmowa z przełożonym..." leaves out "first" (najpierw). Should it be added?
- `gloss.c.housing.b`: "umowa najmu musi być osobno od umowy o pracę": is "osobna/oddzielna od umowy o pracę" more natural?
- `gloss.a.how.b`: The Polish text drops "or in simple English if you chose no help language" and says that instructions and words are also shown in Polish. This seems deliberate for Polish readers. Is that OK?
- `gloss.c.findwork`: "Weź umowę na piśmie" for "Get your contract on paper": is "Miej umowę na piśmie" or "Poproś o umowę na piśmie" more natural?

*Roemeens*

- `gloss.c.notyet.b`: 'Nu folosi o mașină sau un motostivuitor': on its own 'mașină' first reads as 'car'. In October, 'mașini' was changed to 'utilaje' in c.hygiene, c.phone and c.understood for this reason, but the word list glosses machine as 'mașina (utilajul)'. Should this be 'un utilaj'?
- `gloss.c.ask.o2`: This is still open from the 16-10 notes: 'Dai din cap și încerci să ghicești.' 'Dai din cap' can mean nodding or shaking your head. Would 'Aprobi din cap' be clearer, as in rg.zl.c.2.o2?
- `ui.bramHard`: EN says 'Good that you practised'. RO says 'E bine că ai fost harnic/harnică' (good that you were hard-working). Would 'E bine că ai exersat.' be closer, and the same for m and f?
- `gloss.c.diploma.b`: 'O poți evalua la IDW' reads as if the learner assesses the diploma themselves. Would 'Poți cere evaluarea ei la IDW' be clearer for 'have it assessed'?
- `gloss.s.pbgk.2`: 'E frig pe hol' turns 'de hal' into a corridor. In a warehouse or factory, 'în hală' may fit better. Which reading is intended?
- `gloss.c.line / gloss.c.line.b`: Here 'mașină/mașinile în funcțiune' is used for machines. In October, 'mașini' was changed to 'utilaje' elsewhere because it can read as 'cars'. Is it clear enough here because of 'în funcțiune', or should this use 'utilaje' too?
- `gloss.c.boundaries.b (f)`: The female form ends with 'oferă-te să fii martor'. Would 'martoră' fit better, since the same text already uses 'pedepsită'?
- `gloss.u.contact`: 'Apeluri și mesaje către muncă' copies 'to work' word for word. Would 'Apeluri și mesaje cu locul de muncă' or '... către șef' sound more natural?
- `gloss.w.houdbaarheidsdatum`: EN says best-before date, but the gloss is 'data de expirare (a se consuma înainte de)'. Is that fine, or is 'a se consuma de preferință înainte de' more exact?

*Bulgaars*

- `gloss.s.pbgk.2`: 'Het is koud in de hal' is translated 'В коридора е студено' (corridor). On the work floor 'de hal' can also mean a warehouse or factory hall ('халето'). Is 'коридора' the meaning intended here, or would 'в халето' fit better?
- `gloss.c.boundaries.b`: 'не може да бъдеш наказан(а), защото си съобщил(а)' stands for 'you may not be punished'. Is 'не може' clearly read as 'they are not allowed to', or would 'нямат право да те накажат' be clearer for a rights text?
- `gloss.c.privacy`: The title 'Privacy' is translated 'Лични данни' (personal data). The text is also about not talking about clients. Would 'Поверителност' fit better?
- `c.limits.s`: 'много тежък за теб' means 'very heavy for you'. EN says 'much too heavy'. Would 'твърде тежък' or 'прекалено тежък' be clearer?
- `c.ask.w / rg.zl.c.2.w`: Bulgarian alone adds 'Тук кимането значи „да“…' (in Bulgaria nodding traditionally means 'no'). This looks deliberate. Please confirm it reads naturally and is not confusing.
- `c.cv.a`: 'Да, от предишния ми шеф.' ('from my previous boss') for 'Ja, mijn vorige baas'. Natural as a reply to 'Имаш ли препоръка?', or should it be 'Да, предишният ми шеф.'?
- `c.illness.p`: 'Вече съм по-добре.' means 'I am feeling better', not quite 'I am well again' (weer beter = recovered). It is clear with the next sentence, but would 'Вече съм добре.' or 'Оздравях.' fit better?
- `c.aihelp.s / c.aihelp.w`: Here vakantiegeld is 'добавка за отпуск', but everywhere else it is 'пари за отпуск' (c.extra, c.agency). Should it be one term everywhere?

### Tweede keuring van ronde 1 (29 oktober)

Ronde 1 had één keurder per taal, en die liet de valse Over-pagina-voorstellen door. Daarom zijn alle
35 wijzigingen uit ronde 1 en de 27 nieuwe teksten opnieuw gekeurd door twee onafhankelijke agents per
taal (betekenis en taal). Alle 35 wijzigingen bleven staan. Drie nieuwe teksten zijn verbeterd:
Tigrinya `retry` "ደጊም ምፍታን" → "ዳግማይ ምፍታን" (ደጊም alleen betekent "voortaan"), Arabisch
`remindStoppedAndroid` (f) zonder losse kasra zoals de rest, Pools `backupNothingNew` "w telefonie"
(zoals elders in de app).

### Ronde 3 (29 oktober): tweede, frisse ronde voor Tigrinya en Dari

Nieuwe agents lazen opnieuw elke tekst (andere indeling van de bestanden), met de vragen van ronde 1 erbij om niet te herhalen. Twee keurders per wijziging, alleen doorgevoerd als beide het eens waren.

**Doorgevoerd (13):**

- **Tigrinya**: `c.aiprivate.b` (f): The suffix 'your (f)' after ክ is written ኺ (ባንክኺ), as in every other f text (c.scams.b, c.aifake.b). ባንክኪ is a misspelling.; `s.sick.3`: The verb has the 3rd-person prefix (ይድውል, 'he calls'), but ኣለኹ is 1st person. 'I am calling' needs እድውል.; `s.interview.2`: ይመሃር is 3rd person masculine ('he learns') next to 1st-person ኣለኹ. 'I am learning' needs እመሃር.; `c.gethelp.a`: ይተሓዝ is 3rd person ('he is treated') next to 1st-person ኣለኹ. 'I am treated' needs እተሓዝ.; `c.service.a`: ይመጽእ is 3rd person ('he is coming') next to 1st-person ኣለኹ. 'I am coming' needs እመጽእ.; `c.agency.b` (f): ውዕልክን ደሞዝክን reads as 'your (feminine plural) contract and pay'. For one woman it must be ውዕልኪን ደሞዝኪን, as the rest of the file writes it (BSNኪን, ወረቓቕትኪን).; `whoInspection`: 'ምዝማዕ' is a misspelling of the word for exploitation (root ዘመዘ); every other rights text uses ምዝመዛ (c.warning, c.gethelp). Rights text, so the key word must be clear.; `whoFairwork`: Same misspelling 'ምዝማዕ' for exploitation; the course uses ምዝመዛ everywhere else.; `unlockHint` (f): The feminine imperative with the dative suffix drops the -i vowel: ስደድልና (as in ክትሰድድለይ, fixed in round 1); 'ስደዲልና' is not a correct form.; `w.kl.pak`: 'Complete/full' is spelled ምሉእ in Tigrinya (as everywhere else in the app, e.g. ምሉእ ቨርዥን); ሙሉእ is an Amharic-influenced spelling.; `c.easy.a`: Same person mismatch as c.service.a (ይመጽእ is 3rd person next to 1st-person ኣለኹ); flagged by a verifier, applied with the same fix.
- **Dari**: `zg.haast.o3`: قطار for 'train' is Iranian; in Afghan Dari قطار means a row or queue. The file's own word gloss w.trein uses ریل.; `w.alseentrein.lit`: In Dari قطار reads as 'like a row/queue'. The Afghan word for train is ریل, as in w.trein.

Opvallend in het Tigrinya: vijf zinnen met "ik" stonden in de derde persoon ("ይመጽእ ኣለኹ" = "hij komt, ik ben"); allemaal verbeterd.

**Vragen voor een moedertaalspreker:**

*Tigrinya*

- `gloss.a.how.b`: The ti text leaves out 'or in simple English if you chose no help language' and adds 'you also see the instructions and words in Tigrinya'. That makes sense for a Tigrinya reader, but it does not match EN. Is this adaptation fine?
- `gloss.a.what.b`: 'ንኮርስ ቋንቋ ወይ ንመምህር ቋንቋ ኣይትክእን እዩ' is meant as 'it does not replace a language course' (ተክአ). Will low-literate readers read it as 'replace', or confuse it with ክኢሉ ('can')? Would 'ኣብ ክንዲ ኮርስ ቋንቋ ወይ መምህር ቋንቋ ኣይኮነን' be clearer?
- `gloss.c.extra.w`: 'ቀልጢፍካ ስራሕካ እንተ ገዲፍካ' for 'if you leave your job earlier' (before holiday pay is paid): does ቀልጢፍካ clearly mean 'earlier' here, rather than 'quickly'?
- `gloss.c.aiprivate.a`: 'Liever niet' is rendered 'ይሓይሽ ኣይፋል' (literally 'better no'). Is that natural, or is it a calque? A possible alternative is 'ዘይገብሮ ይሓይሽ' or 'ኣይፋልን፡ ...'.
- `gloss.c.aifake.a`: 'Ik bel je eerst op je oude nummer' is 'ቅድም ናብቲ ናይ ቀደም ቁጽሪ እድውል' ('first I call the old number'), without 'you' or 'your'. Is it clear enough, or is 'ቅድም ናብቲ ናይ ቀደም ቁጽርኻ ክድውለልካ እየ' better?
- `gloss.c.transit.b`: The f text writes 'ምስ ኣተኺን' and the m text 'ምስ ኣተኻን' for 'when you get on'. The usual perfect of ኣተወ is ኣቶኻ / ኣቶኺ. Please confirm the spelling.
- `gloss.c.direct.o3`: The box is 'ሳንዱቕ' here, but 'ሳጹን' in o1 of the same tip and in c.limits, c.understood.p and the rest of the app. Both mean box. Should it be ሳጹን here too, so learners see that it is the same box?
- `gloss.c.kitchen.w`: 'ንእሽቶ ጌጋ ኣዝያ ሓደገኛ ክትከውን ትኽእል' makes ጌጋ (mistake) feminine (ኣዝያ, ክትከውን). Is ጌጋ feminine here, or should it be masculine: 'ኣዝዩ ሓደገኛ ክኸውን ይኽእል'?
- `gloss.l.understood`: The lesson title 'ምርዳእን ክትርዳእን' puts a verbal noun (ምርዳእ) next to an infinitive with 'you' (ክትርዳእ). Is that natural as a title, or would 'ምርዳእን ምርዳእ ምግባርን' (or something similar) read better?
- `gloss.c.line.a`: 'De machine is erg langzaam' is translated with ደንጓዪ, which mostly means 'late / delaying'. Is that natural for 'slow' here, or is ዝሑል / ቀስ ዝብል better?
- `gloss.w.kwaliteit / gloss.l.quality`: ጽሬት is used for quality, but also for hygiene (w.hygiene) and cleaning (u.clean). Is that clear enough on a factory line, or should quality be ብቕዓት / ዓይነት?
- `gloss.s.callin.1`: The name is written in Latin letters, 'Ali', but s.hello.2 writes ዓሊ. Is that on purpose (the learner says this sentence in Dutch), or should it be ዓሊ?
- `gloss.w.nietfijn`: "ዘየሐጉስ": the usual spelling seems to be ዘየሕጉስ (from ኣሕጎሰ). Spelling variant or typo?
- `ui.offlineNoSpace`: "ቦታ ኣጽሪ / ኣጽርዪ" ('clean space') for 'free up space': is this clear on a phone, or is "ቦታ ኣውጽእ / ቦታ ፍጠር" better?

*Dari*

- `gloss.s.pbgk.2`: 'Het is koud in de hal' is 'در دهلیز سرد است' (corridor). Other languages already have this question: if 'de hal' means the work hall of a warehouse or factory, would 'در سالون / در گدام سرد است' fit better?
- `gloss.c.extra.w`: 'If you leave your job earlier' is 'اگر زودتر از کار بروید', which can also read as 'if you leave work early (today)'. Would 'اگر پیش از آن کار خود را ترک کنید' be clearer?
- `gloss.c.bsn.b`: 'DigiD is your login' is 'DigiD رمز ورود شما ...' (login password), but c.bsn.s/o1/o3/w say 'معلومات ورود DigiD'. Should c.bsn.b also say 'وسیلهٔ ورود' / 'معلومات ورود' so it does not read as a password?
- `gloss.c.hygiene.w`: 'only that you cannot drive or work with machines now' is 'نمی‌توانید موتر برانید' (drive a car). The situation is about a forklift. Is plain 'نمی‌توانید برانید' or 'فورک‌لیفت برانید' better?
- `gloss.c.gossip.w`: Rights text: 'Nobody may put a video of you online' is 'هیچ کس ... نمی‌تواند' (nobody can). Is 'هیچ کس ... اجازه ندارد' clearer for 'is not allowed'?
- `gloss.c.boundaries.b`: 'You may not be punished for reporting it' is 'جزا داده نمی‌شوید' (you will not be punished), a promise and not a rule. Is 'کسی اجازه ندارد شما را به خاطر گزارش دادن جزا بدهد' (as in c.unsafe.w) better? Also, '«آن را به شوخی گفته بود»' says 'said it as a joke', but EN 'meant it as a joke' also covers touching and staring. Is 'به شوخی کرده بود' / 'منظورش شوخی بود' better?
- `gloss.c.gear.b`: 'are not a suggestion' is 'تنها یک پیشنهاد نیست' (not merely a suggestion), which could suggest the rules are partly optional. Is 'پیشنهاد نیست' clearer?
- `gloss.c.direct.o1 / c.direct.o3`: In the same tip, the box is قطی in o1 and جعبه in o3 (and قطی in the rest of the file). Should o3 also say قطی?
- `gloss.s.understand.2`: NL 'langzamer' (more slowly) is 'آهسته گپ بزنید' (speak slowly), while rg.zl.c.2.a uses the comparative آهسته‌تر. Would 'آهسته‌تر گپ بزنید' be better here?
- `gloss.s.findwork.1`: 'Ik wil solliciteren' is 'می‌خواهم برای این کار درخواست بدهم' (for THIS job). EN says 'apply for a job'. Is 'برای یک کار' better, or is 'this job' fine in the lesson?

### Ronde 4 (29 oktober): blinde terugvertaling van de kritieke teksten

Andere methode: een vertaler die de bron **niet** zag, vertaalde de teksten terug naar het Engels; een tweede agent vergeleek dat met de bron (en met een tabel van hoe kerntermen als BSN, loonstrook, uitzendbureau en cao elders in die taal staan). Zo komt betekenisverschuiving boven die je bij naast-elkaar-lezen mist. Alleen de teksten waar een fout schade doet: veiligheid, ziekte en gezondheid, loon, contracten, rechten, uitbuiting, oplichting, AI-privacy, de noodzinnen en de wie-helpt-schermen (784 per taal, 7.056 in totaal). Twee keurders per wijziging, alleen doorgevoerd als beide het eens waren.

**Doorgevoerd (14):**

- **Tigrinya**: `c.letters.b`: 'ብዙሕ እንተ ረኺብካ' says 'if you receive a lot', not 'too much', which suggests that a large allowance has to be paid back; it should say more than you are entitled to.; `c.cleansafe.p`: ኣቐምጦ is the imperative ('put it down!') placed before 1st-person ኣለኹ, which is ungrammatical. 'I am putting it' needs the 1sg imperfect የቐምጦ. This is the same person/form mismatch that was fixed in s.sick.3 and c.service.a.; `c.aiplan.b`: For 'dismissal' this text uses ምስንባት, which mainly means farewell or discharge. Every other text in the app (w.ontslag, c.rights, ui.whoLegal) says ካብ ስራሕ ምስጓግ, so in a rights text the learner may not see that this means being fired.; `c.aihelp.b`: ክትርጉሙ is a misspelling that reads as 'you (plural)'. 'They (the apps) can translate' is ክተርጉሙ (from ተርጎመ), which matches ክገልጹ next to it.; `a.disclaimer.b`: Agreement error: the singular demonstrative እዚ is used with the plural noun ጽሑፋት and the plural verb ተሓዲሶም. The plural demonstrative is እዞም.
- **Arabisch**: `w.bsn`: "الخدمة المدنية" means the civil service (government employment), so the gloss reads as a civil servant's staff number; burgerservicenummer is literally 'citizen service number'. The phrase occurs only here, and c.bsn.b uses رقم المواطن.
- **Perzisch**: `c.contract`: "کار تماسی" is a calque that reads like call-centre or contact work. Everywhere else in the app (w.oproepkracht, c.contract.b) on-call work is "آنکال", so the title should match the body below it.
- **Turks**: `c.client.b`: 'sana “je” demeni' literally says 'your saying je to you', which is ungrammatical and unclear. 'senden ... istemek' means 'to ask you to', which is what EN says.; `s.findwork.1`: NL 'Ik wil solliciteren' and EN 'I want to apply for a job' say nothing about a specific job, but 'Bu işe' adds 'this job'. Romanian had the same error and it was fixed today.
- **Bulgaars**: `c.client.o1`: This plain string uses the masculine 'кой си' to address the learner; a woman says 'коя си'. The same issue was fixed in c.client.b with 'представи се', which fits both genders, and many care-work learners are women.

Geen fouten gevonden in de kritieke teksten van Dari, Oekraïens, Pools en Roemeens.

**Vragen voor een moedertaalspreker:**

*Tigrinya*

- `gloss.c.gethelp.o2`: In 'ንሓደሽቲ ሰራሕተኛታት እዚ ልሙድ ምዃኑ ንገሮ', can ን- before ሓደሽቲ ሰራሕተኛታት be read as 'tell the new workers' instead of 'normal for new workers'? Would 'እዚ ንሓደሽቲ ሰራሕተኛታት ልሙድ ምዃኑ ንገሮ' be clearer?
- `gloss.a.free / gloss.w.privacy`: 'Privacy' is ብሕታውነት in a.free but ውልቃውነት in w.privacy, l.privacy and c.privacy. ውልቃውነት can also be read as 'individuality'. Which word do Eritrean readers know as 'privacy', and should the app use only that one? a.free also leaves out 'your' ('Your privacy').
- `gloss.a.free.b`: For 'If it is switched on', the text says 'እንተ ተኸፊቱ' (literally 'if it is opened'). Is that clear for a setting that is on or off, or is something like 'እንተ ተወሊዑ' better?
- `gloss.c.aihelp.b`: 'ይጋገ፡ ኮይኑ ግን ኣዝዩ ርግጸኛ ይመስል' (makes mistakes, yet still sounds very sure): is this natural, or is 'ይጋገ፡ ግን ከኣ ኣዝዩ ርግጸኛ ይመስል' better?
- `gloss.w.begrijpniet`: It is spelled ኣይተረድኣንን. Is the more common spelling ኣይተረደኣንን?

*Dari*

- `ui.whoFairwork`: EN 'exploited' is rendered 'سوءاستفاده می‌شود' (abused/misused). ui.whoInspection, u.exploit, c.warning and c.gethelp.p all use 'استثمار'. Would 'از شما استثمار می‌شود' be clearer, so the FairWork line uses the same word for exploitation as the rest of the app?
- `gloss.w.toeslag`: 'پول اضافی، امتیاز': 'امتیاز' can read as 'privilege/bonus' instead of the extra pay you are owed for nights or weekends. Keep only 'پول اضافی' (maybe with 'معاش اضافی')?
- `gloss.w.ladder`: 'زینه' means both stairs and ladder in Dari. Is it clear enough on a building site (s.tools.2), or is 'زینهٔ دستی' / 'نردبان' better?

*Arabisch*

- `gloss.c.letters.a.why`: "يُقدَّم حتى 1 مايو" ('is filed until 1 May') could be read as a filing period that runs up to and includes 1 May, while c.letters.a says "قبل 1 مايو". Would "قبل 1 مايو" or "آخر موعد لتقديمه 1 مايو" be clearer and more consistent?
- `ui.backupBack`: "عاد تقدمك." ('your progress came back') reads a bit oddly as a success message after a restore. Is "تمّت استعادة تقدّمك." more natural?
- `gloss.s.aifake.2, gloss.c.aifake.p`: "أُنهي المكالمة وأتصل أنا بنفسي." leaves out "back" (terug), and on its own "أتصل ... بنفسي" can read as "I call myself". Would "أُنهي المكالمة وأعاود الاتصال أنا." be clearer?
- `gloss.c.aiplan.b#f, gloss.a.disclaimer.b#f`: The f form ends with "لوضعك أنت". Other f texts in this lesson (e.g. c.aifake.b#f) write "أنتِ" with a kasra. Should the f form be "لوضعكِ أنتِ" so it matches?

*Perzisch*

- `gloss.c.notyet.a`: 'می‌توانی اول نشانم بدهی چطور است؟' literally says 'show me how it is' (what it is like), not 'show me how to do it'. Would 'می‌توانی اول نشانم بدهی چطور انجامش بدهم؟' be clearer for 'Kun je het eerst voordoen?'
- `gloss.c.findwork.o3`: 'بدون هیچ سؤالی برو' for 'Walk away without asking anything': can 'برو' be read as 'go along with it' rather than 'leave'? Would 'بدون اینکه چیزی بپرسی، آنجا را ترک کن' be clearer?

*Oekraïens*

- `gloss.s.findwork.1`: 'Ik wil solliciteren' / 'I want to apply for a job' is 'Я хочу податися на цю роботу' ('apply for THIS job'). The word 'цю' is added. Is that fine, or is 'Я хочу податися на роботу' closer? (The same question is open for Tigrinya.)
- `gloss.c.aihelp.s, gloss.c.aihelp.o1, gloss.c.aihelp.w`: The AI texts call the work contract 'договір', but the rest of the course says 'контракт' (w.contract, c.findwork.*, c.contract.*). Both words are correct. Should one word be used everywhere so learners do not think these are two different papers?

*Turks*

- `c.health.o3`: 'Tek kelime etmeden işi bırakıp eve gidersin': 'işi bırakmak' can also mean 'to quit the job'. EN means 'stop working (for today) and go home'. It is a wrong-answer option, so either reading works, but would 'işi yarım bırakıp' or 'çalışmayı bırakıp' be clearer?
- `c.doctor.a`: 'Oğlumun ateşi çok yüksek' adds 'very' (çok) to NL 'hoge koorts' / EN 'high fever'. In this lesson the line is about choosing the huisartsenpost over 112. Is 'Oğlumun ateşi yüksek' better, so it does not sound like an emergency?
- `c.gear.b`: 'kendi bedenini iste' for 'ask for your size': is 'beden' (clothing size) clear here for gloves and shoes, or could it read as 'body'? Would 'kendi bedenini/numaranı iste' be clearer?

*Pools*

- `gloss.c.notyet.o3`: The Dutch word „ja” is kept from the source, but in Polish „ja” means „I” (the back-translator read it that way). Would „Mówisz „ja” (tak) i masz nadzieję...” or plain „Mówisz „tak”...” be clearer for learners?

*Bulgaars*

- `c.sick.b`: 'освен ако фирмата няма друго правило' is meant as 'unless the company has another rule'. Is it read that way, or can it be read as 'unless the company does NOT have another rule'? 'освен ако във фирмата няма друго правило' or 'освен ако фирмата има друго правило' might be clearer.
- `s.findwork.1`: 'Искам да кандидатствам за работата' uses the definite form ('the job'). NL/EN mean applying for a job in general. Is 'Искам да кандидатствам за работа' better?

## Nieuw 4 november 2026: lessen Brandalarm en ontruimen en Getallen (alle talen)

Twee nieuwe lessen: in Veiligheid (`u.safety`), na "Danger!" (`l.danger`), en als eerste les van
Rekenen (`u.numbers`). Alles met AI vertaald, gemarkeerd `// nieuw, nalezen`. Nieuwe ids:

- `src/i18n/<taal>.ts`: `l.alarm`, `w.alarm`, `w.ontruimen`, `w.vluchtroute`, `w.trap`,
  `w.verzamelplaats`, `w.brandblusser`, `s.alarm.1`–`.3`, `c.alarm.q`, `c.alarm.a`.
- `src/i18n/culture/<taal>.ts`: de tip `c.alarm` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`.
- `src/i18n/work/<taal>.ts`: `l.counting`, `w.dertien`, `w.dertig`, `w.zeventien`, `w.zeventig`,
  `w.zevenenveertig`, `w.vierenzeventig`, `s.counting.1`–`.3`, `c.counting.q/.a` en de tip `c.counting`.
- `src/i18n/learn/<taal>.ts`: `c.alarm.a.why`, `c.counting.a.why`; `src/i18n/kunjenu/<taal>.ts`: `kjn.u.numbers.3`.

Graag nakijken:

- **De tip `c.counting.b`** moet in elke taal **8 zinnen** houden (de les toont zin 4–6); "Not sure?" is
  een eigen zin. In ar en de staat erbij dat de eigen taal dezelfde volgorde heeft (خمسة وعشرون, fünfundzwanzig).
- **Ontruimen en de vluchtroute**: ar يُخلي / طريق الإخلاء, ti ህንጻ ምልቃቕ / መገዲ ምህዳም, fa/prs تخلیه,
  uk евакуювати / шлях евакуації. In het Tigrinya is ook "de trap" (መደያይቦ) nalezen.
- **Getallen in fa/prs**: de woorden hebben westerse cijfers tussen haakjes, "سیزده (13)", omdat de
  plaatjes en de etiketten op het werk zo zijn; de tip gebruikt Perzische cijfers, zoals de rest van het bestand.

## Nieuw 4 november 2026: les Kort en duidelijk (alle talen)

Een nieuwe les in Samenwerken (`u.teamwork`), na "Instructions from your supervisor" (`l.task`), met
de tip "Say the most important thing first". Alles met AI vertaald, gemarkeerd `// nieuw, nalezen`.
Nieuwe ids:

- `src/i18n/culture/<taal>.ts`: `l.clear`, `w.kort`, `w.duidelijk`, `w.belangrijkste`, `w.rustig`,
  `w.teveel`, `w.vraag`, `s.clear.1`–`.3`, `d.clear.q`, `d.clear.a`, en de tip `c.clear` met `.b`, `.p`,
  `.s`, `.o1`–`.o3`, `.w`.
- `src/i18n/learn/<taal>.ts`: `d.clear.a.why`.

Graag nakijken:

- **De toon van de tip**: hij mag niemand wegzetten ("in many languages", nooit één land of cultuur).
  De tip `c.clear.b` houdt in elke taal **5 zinnen** (de les toont zin 1–3).
- **"Sorry"** zonder geslacht: ar عفواً, fr "Pardon"; bg/uk informeel (Извинявай, Вибач), ook tegen de leidinggevende.
- **"De machine"** (`s.clear.1`): ro "utilajul" (mașina is vooral auto), uk "машина" (beter верстат of обладнання?).
- **Stroeve zinnen**: `s.clear.3` ("te snel en te veel") in es, pt en ti.
- **tr** `d.clear.q` is "Anlaşıldı mı?" (begrepen?), `w.teveel` "çok fazla" (kan ook "heel veel" zijn).
- **ti**: ደንጒኻ ("te laat"), ቃለ መሕትት ስራሕ (sollicitatiegesprek); `w.rustig` zonder m/f/x.
- **ar**: de titel باختصار ووضوح; de x-vormen zijn wat stijf (zoals bij `c.alarm`).
- **fa/prs**: fa روشن است؟ (of واضح است؟); prs بس کنید en چه گپ است (spreektaal).
- **es** "Seré breve" (vrij), **fr** "Je fais court" (spreektaal), **de** "Vorstellungsgespräch" (lang woord).

## Nieuwe les "Moet het of mag het?" (l.mustmay, 8 november 2026)

Uit de NT2-review: de ontkenning van *moeten* is *niet hoeven*. Alles met AI vertaald en nog niet door
een moedertaalspreker gecontroleerd. Nieuwe ids:

- Les en woorden (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`): `l.mustmay`, `w.moeten`,
  `w.niethoeven`, `w.nodig`, `w.vrijwillig`, `w.keuze`, `w.regel`; zinnen `s.mustmay.1`–`3`; gesprekje
  `c.mustmay.q`, `c.mustmay.a`; tip `c.mustmay` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`.
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.mustmay.a.why`.

Zin 6 van de tip (`c.mustmay.b`) gaat in de meeste talen over de valkuil in die taal zelf. Nalezen:

- **ro**: "nu trebuie" is dubbelzinnig (vaak "mag niet"); daarom overal "nu e nevoie" voor *niet hoeven*.
- **bg**: "не трябва" betekent meestal "mag niet"; zin 6 waarschuwt daarvoor ("не е нужно").
- **fr**: "tu ne dois pas" = "mag niet"; zin 6 is langer dan de rest (mag eventueel korter).
- **fa/prs**: «نباید» = "mag niet", «لازم نیست» = "hoeft niet".
- **so**: de hele set is het minst zeker ("ikhtiyaari", "khasab").
- **ti**: «ግድን ምዃን» / «ግድን ዘይምዃን», «ሓላፊ ጉጅለኻ» (teamleider), «ኣይፍቀደልካን» in `o2`.
- **ar**: de x-vormen zijn onpersoonlijk ("التوقيع غير لازم"); misschien in zin 6 ook waarschuwen dat «لا يجب» als verbod klinkt.
- **pt/es** `o2`: "é proibido" / "está prohibido" toegevoegd, omdat "não podes" / "no puedes" ook "lukt niet" kan zijn.

## Elke sector vier lessen: 17 nieuwe lessen (14 november 2026)

Op verzoek van de eigenaar: elk sectoronderwerp in Taal heeft nu vier lessen. Alles met AI vertaald
en nog niet door een moedertaalspreker gecontroleerd. De nieuwe lessen:

| Sector | Onderwerp | Nieuwe lessen |
|---|---|---|
| Bouw | `u.build` | `l.measure` (Meten), `l.siteday` (Een opgeruimde bouwplaats) |
| Productie | `u.factory` | `l.shifts` (Je dienst overdragen) |
| Zorg | `u.care` | `l.signals` (Zeg wat je ziet), `l.transfer` (Iemand helpen opstaan) |
| Horeca | `u.horeca` | `l.dishes` (De afwas), `l.rush` (Als het druk is) |
| Schoonmaak | `u.clean` | `l.rounds` (Je ronde), `l.colours` (Kleuren en doeken) |
| Winkel | `u.shop` | `l.shophelp` (Een klant helpen), `l.shoptrouble` (Lastige momenten) |
| Tuinbouw | `u.kas` | `l.plantcare` (De plant verzorgen), `l.outdoors` (Buiten werken) |
| Techniek | `u.tech` | `l.drawing` (De tekening en de maat), `l.weld` (Lassen en heet werk) |
| Garage | `u.garage` | `l.carparts` (Onderdelen van de auto), `l.carsafe` (Benzine, gas en stroom) |

Nieuwe ids, per les hetzelfde patroon:

- Les en woorden (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`): `l.<les>`, zes `w.*`,
  zinnen `s.<les>.1`–`3`, gesprekje `c.<les>.q` en `c.<les>.a`; tip `c.<les>` met `.b`, `.p`, `.s`,
  `.o1`–`.o3`, `.w`. Samen 340 sleutels per taal, allemaal gemarkeerd met "nieuw, nalezen".
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.<les>.a.why` (17 per taal).

Voor alle talen graag nakijken:

- **Vakwoorden zonder vast woord** in veel talen: de tillift, de keet, de uitvoerder, de afzuiging,
  het voetbad bij de kas (`c.plantcare.b`), het lasscherm (`c.weld.b`), en het verschil tussen
  de schroef en de bout, en tussen de doek en de lap.
- **"Heel veel stroom"** in `c.carsafe.b` en `.w`: in de meeste talen bewust eenvoudig gehouden
  (technisch: hoge spanning).
- **Nederlandse citaten in de tips** blijven Nederlands ("Heet!", "Achter!", "Ja, chef.", "Glas!",
  "Mag ik hier even schoonmaken?", "Ik vraag het even voor u").
- **De juridische kant**: geen van de 17 tips noemt een recht of een bedrag. Eén ⚖️ in de code bij
  `c.carsafe` (werken aan de hoogspanning van een elektrische auto alleen met opleiding, NEN 9140):
  laat een deskundige die zin nalezen.
- **België**: zie `src/content/taalBe/inventory.ts` (de werfleider, de vroege/late ploeg, de vod,
  de promotie, de winkelverantwoordelijke): nakijken door een Vlaamse NT2-docent.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: de x-vormen van de 17 tips zijn onpersoonlijk en lezen stijf (`c.shoptrouble.b` en `c.carparts.b` het meest); `w.schuifmaat` "القدمة ذات الورنية" (verschilt per land); `w.bout` "المسمار الملولب" naast `w.schroef` "البرغي"; `w.uitvoerder` "مسؤول الموقع", `w.keet` "كابينة الموقع"; `w.tillift` "رافعة الأشخاص" ("الرافعة" is ook de hefbrug); `w.krik` "الكريك", `w.laarzen` "الجزمة" (spreektaal); `w.afzuiging` "الشفط", `w.laskap` "قناع اللحام"; cliënt en klant in de mannelijke vorm aangesproken; in de tips staat de punt ná het aanhalingsteken van een Nederlands citaat (voor de zinsplitser).
- **bg**: `c.transfer.p` "Готови ли сте?" (beleefdheidsvorm); `c.transfer.a` als enige in man-, vrouw- en x-vorm; `w.tillift` "подемникът за хора" (hetzelfde woord als de hefbrug; misschien "лифт за пациенти"); `w.uitvoerder` "ръководителят на обекта"; `w.keet` "фургонът"; `w.glas` "чашата (от стъкло)" naast "стъкло" in de tip; `c.rush.b` "след смяната" voor "na de service"; `c.plantcare.b` voetbad omschreven; `c.carsafe.b` "много високо напрежение"; duizelig, misselijk en benauwd zijn geen bijvoeglijke naamwoorden in het Bulgaars.
- **de**: `w.uitvoerder` "der Bauleiter" (of "Polier"); `w.keet` "der Bauwagen"; `w.tillift` "der Lifter" (vakterm "Patientenlifter"); `w.bout` "der Bolzen, die dicke Schraube"; `w.beveiliger` "der Wachmann" (mannelijk); `w.bedrijfsleider` "der Filialleiter"; `c.rush.b` "kurz angebunden" (idiomatisch); `c.plantcare.b` "Fußbad"; `c.carsafe.b` "Batterie mit sehr starkem Strom" (bewust eenvoudig, technisch "Hochvolt"); `c.signals.b` "als Erste oder Erster" (leest zwaar).
- **es**: `c.transfer.p` "¿Empezamos?" voor "Bent u er klaar voor?"; `w.uitvoerder` "el jefe de obra"; `w.bedrijfsleider` "el gerente de la tienda" (in Spanje gewoner: "encargado"); `w.tillift` "la grúa (…)"; `c.plantcare.b` voetbad omschreven; `c.carsafe.b` "una corriente muy fuerte"; `w.heet` en `s.rush.1` "¡Quema!" (of "¡Caliente!"); `c.transfer.a` in man-, vrouw- en x-vorm; "una clienta" waar de zin met "zij" verdergaat; `w.schuifmaat` "el calibre, el pie de rey", `w.bout` "el perno", `c.measure` "Mide dos veces, sierra una".
- **fa**: `w.schroef` «پیچ» en `w.bout` «پیچ مهره‌خور (بولت)»; `w.uitvoerder` «مسئول کارگاه»; `w.keet` «کانکس کارگاه», `w.container` «کانتینر زباله»; `w.tillift` «بالابر بیمار», `w.rollator` «واکر چرخ‌دار»; `w.aanbieding` «پیشنهاد ویژه» (of «حراج»); `l.rounds` «دور کاری تو»; `w.afzuiging` «هواکش»; `c.weld.b` «پردهٔ محافظ»; `c.measure.b` het getal als «90» en de vraag indirect; in vijf tips (measure, transfer, dishes, rush, rounds) staat het Nederlandse citaat midden in de zin (de zinsplitser knipt anders verkeerd); duizelig, misselijk en benauwd als zelfstandig naamwoord of werkwoord.
- **fr**: `w.doek` en `w.lap` zijn allebei "le chiffon" (vakterm "lavette"); `w.overdracht` "la transmission", `w.aflossen` "relever, remplacer" (ook "la relève"); `w.uitvoerder` "le chef de chantier", `w.keet` "la baraque de chantier"; `w.bedrijfsleider` "le gérant du magasin"; `w.passen` "rentrer, aller" (spreektaal); `w.maat` "la mesure" (vakterm "la cote"); `c.rush.b` "le coup de feu" (keukenjargon); `c.transfer.p` "C’est bon pour vous ?"; `c.plantcare.b` "le bac qui désinfecte les chaussures"; `c.carsafe.b` "une batterie avec un courant très fort"; duizelig, misselijk en benauwd in de mannelijke vorm.
- **pl**: `w.schroef` "wkręt" en `w.bout` "śruba" (in de volksmond heet een schroef ook "śruba"); `w.latedienst` "zmiana popołudniowa"; `l.rounds` "Twoja runda" (spreektaal); `c.transfer.p` "Możemy zaczynać?"; "pan/pani" met schuine streep in `s.transfer.1` en de winkelzinnen; `c.plantcare.b` "wanienka do dezynfekcji butów"; `w.krik` "lewarek"; `c.carsafe.b` "otwórz drzwi warsztatu"; `c.rush.p` "garnek"; duizelig en benauwd omschreven, `w.verward` alleen mannelijk; man- en vrouwvorm bij `c.measure.s` en `c.carparts.p`.
- **prs**: `w.waterpas` «آب‌ترازو» (of «تراز», «لیول»); `w.uitvoerder` «آمر ساحه» en `w.keet` «اتاقک ساحه» (zelf gevormd); `w.doek` «تکهٔ پاک‌کاری» tegenover `w.lap` «لته» (misschien «دستمال»); `w.tillift` «لیفت مریض»; `w.bedrijfsleider` «آمر دکان»; `w.latedienst` «نوبت کاری بعد از ظهر»; `w.afzuiging` «دودکش برقی» (kan op een schoorsteen lijken); `w.motor` «ماشین موتر (انجن)», `w.motorkap` «بانت»; `w.schuifmaat` «کولیس», `w.bout` «بولت»; `c.plantcare.b` voetbad, paprika en komkommer.
- **pt** (Europees Portugees, tu-vorm): `w.tillift` "o elevador de transferência" (of "grua"); `w.keet` "a barraca da obra"; `w.uitvoerder` "o encarregado da obra"; `w.aflossen` "render" (misschien onbekend); `c.weld.b` "painel de proteção" voor het lasscherm; `c.plantcare.b` "banho de desinfeção para os pés"; `c.carparts.*` "garagem" (in Portugal gewoner: "oficina"); zorgcliënt is "cliente" in de tips en "o utente" als woord; `c.transfer.p` mannelijke u-vorm tegen de cliënt; `w.bout` "o parafuso com porca".
- **ro**: `w.tillift` "liftul pentru pacienți"; `w.uitvoerder` "șeful de șantier"; `w.keet` "baraca de șantier", `w.container` "o ladă foarte mare"; `w.waterpas` "nivela, bolobocul"; `w.vroegedienst` en `w.latedienst` "tura de dimineață / de după-amiază" (ook "schimbul 1/2"), `s.shifts.2` "Cine mă schimbă?"; `l.rounds` "Tura ta de curățenie" (botst licht met "tură" als dienst); `w.doek` "laveta, cârpa" tegenover `w.lap` "cârpa"; `c.plantcare.b` voetbad; `w.afzuiging` "aspirația", `w.bout` "bolțul, șurubul cu piuliță"; `c.carsafe.p` klinkt letterlijk; `c.transfer.a` in man-, vrouw- en x-vorm.
- **so** (de hele set is het minst zeker): `w.dienblad` "siiniyadda"; `w.waterpas` "miisaanka biyaha"; `w.schroef` "musmaarka la maroojiyo" naast `w.bout` "boolka"; `w.tillift` "wiishka dadka" ("wiish" is ook de hefbrug); `w.keet` omschreven; `w.aanbieding` "dalabka gaarka ah" ("dalab" kan ook "bestelling" zijn); `w.oranje` "oranji"; `w.laskap` "koofiyadda alxanka", `w.afzuiging` "qiiq-nuugaha" (zelf gevormd); `w.benauwd`, `w.misselijk`; `c.carparts.*` "xagtin" (kras), `w.lap` "calalka".
- **ti**: `w.plank` «ሰሌዳ» (het bestand gebruikt «ጣውላ» al voor tafel en plank); `w.meten` «ምዕቃን» (elders «ልክዕ/መለክዒ»); Italiaanse leenwoorden uit de werkplaats: `w.waterpas` «ሊቨሎ», `w.schroef` «ቪተ», `w.bout` «ቡሎን», `w.motorkap` «ኮፋኖ», `w.rem` «ፍሬኖ», `w.krik` «ክሪክ»; `w.tillift` zelf gevormd; `w.keet` «ኬት» en `w.container` «ኮንተይነር» getranslitereerd; `w.oranje` «ኣራንሾኒ» (of «ብርቱኳናዊ»); `w.glas` «ብርጭቆ» (of «ብኬሪ»); `w.duizelig` en `w.misselijk` omschreven; paprika, komkommer, voetbad, zonnebrand, lasscherm, afzuiging: eigen omschrijvingen; de vrouwelijke en meervoudsvormen in de gebiedende wijs zijn uit een sjabloon opgebouwd: steekproef door een moedertaalspreker nodig.
- **tr**: `c.measure.b` "dokuz yüz" en de voorbeeldvraag zijn vertaald (stonden Engels in de bron); `w.tillift` "kaldırma lifti" (ook "hasta lifti"); `w.uitvoerder` "şantiye şefi (şantiyedeki amir)"; `w.aflossen` en `w.overdracht` misschien te formeel; `w.afzuiging` "duman emme sistemi" (of "aspiratör"); `c.plantcare.b` "ayak dezenfektan havuzu"; `c.rush.b` "an order" als opdracht; `w.heet` "sıcak, kızgın" ("kızgın" is ook "boos"); `w.latedienst` "akşam vardiyası"; `c.weld.b` "paravan"; `c.carparts.b` "tamirhane".
- **uk**: `w.verdieping` en `s.rounds.1`: "de tweede verdieping" is "третього поверху" (Oekraïners tellen de begane grond als eerste; uitleg staat bij het woord): klopt dat, en is het niet verwarrend?; `w.uitvoerder` "виконроб, прораб"; `w.doek` "серветка, ганчірка" tegenover `w.lap` "ганчірка"; `w.bedrijfsleider` "керівник магазину"; in de winkel "покупець", elders "клієнт"; duizelig, misselijk, benauwd en verward omschreven met werkwoorden; `c.rush.w` vrij vertaald; `c.carsafe.b` "дуже сильним струмом"; `w.tillift` "підйомник"; `c.shoptrouble` titel en "Тебе — ні." (toon).

## Logistiek: vier lessen per onderwerp (14 november 2026)

Op verzoek van de eigenaar: ook de twee onderwerpen van Logistiek hebben nu vier lessen. Alles met
AI vertaald en nog niet door een moedertaalspreker gecontroleerd. De nieuwe lessen:

| Onderwerp | Nieuwe lessen |
|---|---|
| `u.warehouse` | `l.picking` (Bestellingen verzamelen), `l.loading` (Laden en lossen) |
| `u.delivery` | `l.vancheck` (De bus nakijken), `l.delay` (Vertraging onderweg) |

Nieuwe ids, per les hetzelfde patroon (84 sleutels per taal, allemaal gemarkeerd met "nieuw,
nalezen"):

- `l.picking` en `l.loading`: les, woorden, zinnen en gesprekje in `src/i18n/<taal>.ts`; de tip
  (`c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`) in `src/i18n/culture/<taal>.ts` (Engelse bron
  in `culture/en.json`).
- `l.vancheck` en `l.delay`: alles in `src/i18n/work/<taal>.ts` (Engelse bron in `work/en.json`).
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.<les>.a.why` (4 per taal).

Voor alle talen:

- **Het vak en de locatie** (`w.vak`, `w.locatie`): in bijna elke taal was er geen vast woord voor
  één plek in de stelling. Blijven de twee woorden goed uit elkaar?
- **Vakwoorden uit het magazijn**: de pompwagen, de folie, de vrachtbrief. Vaak is het gewone woord
  gekozen, niet de vakterm.
- **De planner** (`w.planner`, `c.delay.*`): een persoon, geen programma. In veel talen alleen de
  mannelijke vorm.
- **De deuk** (`w.deuk`): in meerdere talen onzeker of boekachtig.
- **De antwoorden bij de tips**: in sommige talen (de, fr, fa) staan `c.picking.o*` en
  `c.loading.o*` in de gebiedende wijs en `c.vancheck.o*` en `c.delay.o*` in de jij-vorm. Dat volgt
  het bestand waar de tip in staat, maar het verschilt dus binnen één sector.
- **De juridische kant**: geen van de vier tips noemt een recht of een bedrag, en `c.vancheck` zegt
  bewust niet wie schade betaalt. "Niet bellen met de telefoon in je hand" in `c.delay.b` is
  dezelfde regel als in `c.road` (daar nagekeken).
- **België**: zie `src/content/taalBe/inventory.ts` (de transpallet, de camion, de bestelwagen, de
  bluts, de wegomlegging, de gps): nakijken door een Vlaamse NT2-docent.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: `w.deuk` «الانبعاج» (formeel) met «الطعجة» (dialect); `w.artikel` «السلعة» en `w.vak` «الخانة» (nieuw naast «المنتج» en «رف التخزين»); `w.folie` «غلاف البلاستيك», `w.vrachtbrief` «ورقة الشحن», `w.pompwagen` «عربة البالِت»; `w.planner` «المخطِّط» (het minst zeker), `w.omleiding` «التحويلة», `w.retour` «المرتجع»; de antwoorden `c.*.o1`–`o3` staan als zelfstandige werkwoordsvorm, niet in man- en vrouwvorm.
- **bg**: `w.vak` "клетката"; `w.ontbreken` "липсва (няма го)" staat in de derde persoon (de andere werkwoorden in de eerste); `w.planner` "диспечерът"; `w.omleiding` "обходният път"; de x-vormen van `c.vancheck.s` en `.w`.
- **de**: `w.locatie` "der Lagerplatz"; `w.planner` "der Planer / die Planerin" (in de logistiek gewoner: "Disponent"); `c.loading.a` "Nein, da muss noch Folie drum." (spreektaal); `l.picking` "Bestellungen zusammenstellen" ("kommissionieren" bewust vermeden).
- **es**: `w.vak` "el hueco"; `w.vrachtbrief` "el albarán" (formeel: "la carta de porte"); `w.pompwagen` "la transpaleta", `w.folie` "el film"; `w.planner` "el planificador" (alleen mannelijk); `s.delay.3` "Este paquete vuelve." gebruikt het woord "la devolución" niet.
- **fa**: `w.vak` «خانهٔ قفسه» («خانه» is ook "huis"); `w.deuk` «فرورفتگی» (boekachtig); `w.folie` «سلفون», `w.pompwagen` «جک پالت»; `w.retour` «مرجوعی», `w.omleiding` «مسیر انحرافی».
- **fr**: `w.vak` "la case"; `w.vrachtbrief` "la lettre de voiture" (formeel; eenvoudiger: "le bon de livraison"); `w.spiegel` "le rétroviseur, le miroir"; `s.delay.3` "Ce colis repart en retour."; `w.planner` "le planificateur" (alleen mannelijk).
- **pl**: `w.vak` "przegródka" (of "miejsce", "półka"); `w.planner` "planista" (of "dyspozytor"); "drzwi" voor de laaddeur (`s.loading.1`, `c.loading.b`, `.s`; in een magazijn vaak "brama" of "rampa"); "zepsute lusterko" (`c.vancheck.a`, `.b`); `s.delay.3` "Ta paczka idzie do zwrotu."
- **prs**: `w.file` «راه‌بندی، بیروبار ترافیک»; `w.vrachtwagen` «لاری» en `w.chauffeur` «دریور»; `w.deuk` «فرورفتگی»; `c.picking.a` «راهروی سه» terwijl `w.gang` «دهلیز» is; `w.folie` «پلاستیک پیچ», `w.planner` «پلان‌گذار», `w.omleiding` «راه بدیل», `w.tanken` «تیل انداختن» (zelf gekozen).
- **pt** (Europees Portugees, tu-vorm): `w.vak` "o lugar (um espaço na estante)"; "scanner" in `c.picking.b` naast "o leitor (scanner)" bij `w.scanner`; `w.file` "o engarrafamento"; `w.pompwagen` "o porta-paletes", `w.folie` "a película", `w.vrachtbrief` "a guia de transporte", `w.deuk` "a amolgadela"; `w.planner` "o planeador".
- **ro**: `c.picking.a` "culoarul" voor het gangpad (`w.gang` is "holul, coridorul"); `w.schade` "dauna" en `w.deuk` "îndoitura"; `w.vak` "locul" naast `w.locatie` "locația"; `s.delay.3` "Coletul ăsta merge retur." (koerierstaal); `w.vrachtbrief` "scrisoarea de transport", `w.pompwagen` "transpaletul".
- **so**: `w.deuk` "godanka" en "xagtin" (kras) in `c.vancheck.b` (het minst zeker); `w.opladen` "dab gelin"; `w.vak` "booska" naast `w.stelling`; `w.file` "saxmadda baabuurta", `w.omleiding` "jid-leexinta", `w.folie` "balaastigga duubista", `w.vrachtbrief` "warqadda xamuulka" (zelf gevormd); de doos is "kartoonka" (elders ook "sanduuq"), de scanner "iskaanarka" (elders ook "iskaanerka").
- **ti** (het minst zeker van alle talen): `w.deuk` «ጎድጓድ (ብማህረምቲ ዝኣተወ)» is een omschrijving; `w.vak` «ክፍሊ», `w.locatie` «ቦታ», `w.artikel` «ኣቕሓ»; de bestelbus en de vrachtwagen zijn vrouwelijk («እታ ቫን»); `w.file` «ምጭንናቕ ትራፊክ», `w.omleiding` «መተካእታ መገዲ», `w.retour` «ተመላሲ», `w.lossen` «ምርጋፍ», `w.folie` «ፕላስቲክ መጠቕለሊ», `w.parkeren` «ፓርክ ምግባር»; de werkwoordsvormen in `c.delay.a`, `.p`, `c.loading.o2`, `.o3` en `c.vancheck.s`, `.w`.
- **tr**: `w.omleiding` "alternatif güzergâh"; `w.vak` "göz"; `w.locatie` "konum" (in een magazijn vaak "lokasyon" of "adres"); `w.lossen` "indirmek, boşaltmak"; `w.vrachtbrief` "irsaliye", `w.pompwagen` "transpalet".
- **uk**: `w.vak` "комірка"; `w.planner` "диспетчер"; `w.pompwagen` "рокла" (spreektaal); de teamleider is "керівник команди" (in `c.explain` "бригадир"); `c.picking.a` "Ряд три, комірка дванадцять."

## Hulp vragen: vier lessen (14 november 2026)

Op verzoek van de eigenaar groeien de basisonderwerpen naar vier lessen, één onderwerp per ronde.
De eerste ronde: "Hulp vragen" (`u.help`) had één les en heeft er nu vier. Alles met AI vertaald en
nog niet door een moedertaalspreker gecontroleerd. De nieuwe lessen:

| Les | Titel |
|---|---|
| `l.howto` | Hoe moet dit? |
| `l.mayask` | Mag ik iets vragen? |
| `l.whereis` | Waar is het? |

Nieuwe ids, per les hetzelfde patroon (63 sleutels per taal, allemaal gemarkeerd met "nieuw,
nalezen"):

- Les, woorden, zinnen en gesprekje in `src/i18n/<taal>.ts`; de tip (`c.<les>` met `.b`, `.p`, `.s`,
  `.o1`–`.o3`, `.w`) in `src/i18n/culture/<taal>.ts` (Engelse bron in `culture/en.json`).
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.<les>.a.why` (3 per taal).

Voor alle talen:

- **"Fout werk moet opnieuw"** (`c.howto.b`): de Engelse bron zei eerst "a mistake must be done
  again", wat letterlijk vertaald leest als "je moet de fout nog een keer maken". De bron is nu
  "work that is wrong must be done again"; ar, ti, de, tr en ro zijn daarop aangepast. Lees die zin
  in elke taal na.
- **"Kwijt"** (`w.kwijt`, `s.whereis.1`): bijna geen taal heeft er één woord voor. Het woord is
  meestal "verloren (je kunt het niet vinden)", de zin "ik ben verdwaald": woord en zin delen dan
  geen stam.
- **"Moeilijk"** (`w.moeilijk`): in meerdere talen betekent het gewone woord ook "zwaar" (`c.limits`);
  daarom is soms een ander woord gekozen.
- **"Twijfelen"** en **"aanwijzen"**: de uitleg tussen haakjes is in veel talen zo geschreven dat er
  geen man- of vrouwvorm nodig is; dat leest soms stijf.
- **De toon naar een collega**: "Sorry dat ik stoor" en "Heb je even tijd?" staan in sommige talen
  (fr, prs, ti) in een andere aanspreekvorm dan de tip ernaast.
- **België**: "de kantine" in `s.whereis.3` en `c.whereis.p` heet in Vlaanderen vaak "de refter"
  (zie `src/content/taalBe/inventory.ts`).

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: de x-vormen van `c.howto.b`, `c.mayask.b` en `c.whereis.b` zijn onpersoonlijk en lezen stijf; "أضعت الطريق" voor "Ik ben de weg kwijt" (of "ضللت الطريق"); "هل عندك قليل من الوقت؟" voor "Heb je even tijd?" (gewoner misschien "هل عندك دقيقة؟"); `c.whereis.o3` "بملابسك العادية". Vijf regels hebben alleen een man- en vrouwvorm, zoals het bestand elders doet.
- **bg**: "столът" (de kantine, uit een eerdere les) is ook "de stoel": `s.whereis.3` en `c.whereis.p` kunnen verkeerd gelezen worden; `w.kwijt` "изгубен" (mannelijk); `w.twijfelen` "колебая се"; `w.klopt` "вярно е" (of "точно така").
- **de**: `c.howto.b` "Nachprüfen ist hier normal" (of "Nachfragen"); `c.howto.a.why`; `w.kwijt` "verloren, weg", de zin is "Ich habe mich verlaufen."; `w.aanwijzen` "auf etwas zeigen".
- **es**: `w.twijfelen` "dudar (no lo sabes seguro)"; `w.klopt` "eso es correcto" (of "así es"); `c.whereis.a` "¿Puedes señalarlo?"; `c.whereis.w` "Si buscas por tu cuenta".
- **fa**: `w.zo` «این‌طور، این‌جوری» (het tweede is spreektaal); `w.kwijt` «گم‌شده»; `c.howto.w` vrij vertaald; `c.howto.a.why` «روراست گفته شده»; `w.naast` «کنارِ» (met ezafe).
- **fr**: de titel `c.whereis` "Tu as perdu ton chemin ? Demande" (lang); "Pardon de déranger." zonder tu of vous; "montrer du doigt" (`w.aanwijzen`, `c.whereis.a`); `c.whereis.s` "ton service"; de twee `.a.why`-regels zijn erg kort.
- **pl**: de x-vorm van "Ik ben de weg kwijt" is "Nie mogę znaleźć drogi"; `w.twijfelen` "mieć wątpliwości"; `c.whereis.a` "Możesz to wskazać?" (wat stijf).
- **prs**: `w.moeilijk` «مشکل» (Farsi: «سخت»); «مصئونیت» voor veiligheid (zelf gevormd); `c.mayask.p` formeel en `c.mayask.a` informeel voor dezelfde Nederlandse zin; «پالیدن» en «شرم است» in `c.whereis.o2`; `w.uitgang` «دروازهٔ خروج».
- **pt** (Europees Portugees, tu-vorm): "Desculpa incomodar." (of "interromper"); "chata" in `c.mayask.b` (spreektaal); `w.daar` alleen "ali"; `l.whereis` "Onde é?".
- **ro**: `c.whereis.q` "Găsești?" (erg kort); `w.moeilijk` "greu, dificil"; `c.mayask.b` "Pe nimeni nu supără o întrebare."; `w.twijfelen` "a avea îndoieli".
- **so**: `w.storen` "dhibid" (misschien sterker dan storen); `l.whereis` "Waa xaggee?"; `w.naast` "agtiisa, dhinaciisa" (met bezitsuitgang); `w.weten` "ogaan" terwijl het gesprekje "taqaan" gebruikt; `c.whereis.o3` en `s.howto.3` op woordvolgorde.
- **ti** (heeft een volledige lezing nodig, niet alleen deze punten): wat de leerling tegen een collega zegt, staat in de beleefde meervoudsvorm (elders in het bestand in mannelijk enkelvoud); `w.moeilijk` «ኣጸጋሚ»; `w.storen` «ምርባሽ», `w.twijfelen` «ምጥርጣር», `w.aanwijzen` «ምምልካት»; de grammatica van `s.howto.3` en de titel `c.howto`; "de kantine" als leenwoord «ካንቲን»; «ከም ብሓድሽ» in `c.howto.b` (in plaats van «እንደገና», dat naar het Amhaars neigt).
- **tr**: "Soracağın bir şey var mı?" ("sorun" bewust vermeden: betekent ook "probleem"); "Pardon, rahatsız ediyorum."; `w.aanwijzen` "parmakla göstermek" (met de vinger wijzen kan onbeleefd klinken); `w.twijfelen` "tereddüt etmek" (moeilijk woord).
- **uk**: `w.moeilijk` "складний" en `w.makkelijk` "простий, легкий" ("важкий" is ook zwaar); `w.kwijt` "загублений" naast de zin "Я заблукав / заблукала"; `w.aanwijzen` "показувати рукою" terwijl het gesprekje "Можеш показати, де це?" zegt.

## Nieuw onderwerp: Instructies (14 november 2026)

Een nieuw basisonderwerp in Taal, direct na "Hulp vragen": `u.do` (Instructies). De cursus leerde
de gewone doe-woorden van een opdracht nergens aan. Alles met AI vertaald en nog niet door een
moedertaalspreker gecontroleerd. De lessen:

| Les | Titel | Woorden |
|---|---|---|
| `l.putdown` | Zet het daar neer | zetten, leggen, brengen, geven, vasthouden, loslaten |
| `l.onoff` | Aan en uit, open en dicht | aanzetten, opendoen, dichtdoen, drukken, draaien, stoppen |
| `l.fillempty` | Duwen, trekken, vullen | duwen, trekken, vullen, leegmaken, schoonmaken, vol |
| `l.order` | Eerst dit, dan dat | nu, dan, altijd, genoeg, meer, alles |

Nieuwe ids (85 sleutels per taal in `src/i18n/work/<taal>.ts` en `learn/<taal>.ts`, allemaal
gemarkeerd met "nieuw, nalezen"): de titel `u.do`; per les `l.<les>`, zes `w.*`, `s.<les>.1`–`3`,
`c.<les>.q` en `.a`, de tip `c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`, en `c.<les>.a.why`.
Daarnaast twee "Ik kan"-zinnen in `src/i18n/kunjenu/<taal>.ts`: `kjn.u.do.1` en `kjn.u.do.2`.

Voor alle talen:

- **"Zetten" en "leggen"** zijn in veel talen één werkwoord (es, fr, bg, fa, so, ar). Het verschil
  staat dan alleen tussen haakjes: iets dat staat, iets dat ligt.
- **"Aanzetten" en "opendoen"**, **"uitzetten" en "dichtdoen"** vallen in het Turks samen
  (açmak, kapatmak); "Stop! Zet het uit." kan daar ook "doe het dicht" zijn.
- **"Duwen" en "drukken"** vallen samen in het Somalisch (riixid) en schuren in het Duits
  (schieben, drücken).
- **"Trekken"** is in het Spaans "tirar", dat ook "weggooien" betekent: daar staat "hacia ti" bij.
- **"Stop!"** is in de zinnen vertaald (¡Para!, Stopp!, Dur!, ایست!, Joogso!), maar blijft
  Nederlands waar de tip het citeert. Is de vertaalde uitroep het woord dat je op de werkvloer hoort?
- **"Het", "dit" en "hem"** in de Nederlandse zinnen noemen bewust geen ding. Talen met
  woordgeslacht moesten kiezen (de: "Der hier / ihn", pl: "Ten jest pełny", ro en es wisselen).
- **De titel van het onderwerp** is in meerdere talen niet "instructies" maar het woord voor een
  gesproken opdracht (uk "Вказівки", pl "Polecenia", bg "Указания", fr "Les consignes"), omdat
  `w.instructie` daar de geschreven handleiding is.
- **De tips**: geen recht en geen bedrag. `c.onoff` zegt dat iedereen "Stop!" mag roepen (een
  gewoonte, geen recht); `c.fillempty` zegt dat wie om de volgende taak vraagt "vaak" interessanter
  werk krijgt (een verwachting, geen belofte).
- **België**: zie `src/content/taalBe/inventory.ts` ("kuisen" naast "schoonmaken").

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: `w.duwen` «يدفع (إلى الأمام)» (zonder haakjes ook "betalen"); `w.loslaten` «يُفلت، يترك من يده» terwijl de zinnen «يترك» gebruiken (ook "achterlaten"); de titel `c.onoff` «توقَّفْ تعني توقَّفْ»; `w.leggen` «يضع (شيئاً بشكل مسطّح، ممدوداً)»; de x-vormen van `l.putdown` en `c.putdown` lezen stijf.
- **bg**: `w.zetten` en `w.leggen` allebei "слагам" ("полагам" is wat formeel); `u.do` "Указания"; de leidinggevende is "началникът"; "стола" (de kantine) is ook "de stoel"; de aoristus in `c.fillempty.s`.
- **de**: "Der hier / ihn / er" in `s.fillempty.2` en het gesprekje; `w.duwen` "schieben" (bij deuren zegt men "drücken", dat is al `w.drukken`); "Stopp heißt Stopp"; `c.onoff.b` "ist hier kein Ärger"; `s.order.1` "Erst das hier, dann das da".
- **es**: `w.trekken` "tirar (hacia ti), jalar"; de titel `c.onoff` "Stop significa parar"; "¡Para!" voor "Stop!"; `w.leggen` "poner, colocar (…)"; `c.order.o2` "confías en recordar el resto".
- **fa**: «ایست!» voor "Stop!" (of «بایست!», «صبر کن!»); `w.leggen` «گذاشتن، خواباندن»; de antwoorden staan in de gebiedende wijs (de lessen van vanochtend in de tegenwoordige tijd); `c.fillempty.q` «پر شده؟».
- **fr**: `u.do` "Les consignes"; `w.zetten` en `w.leggen` allebei rond "poser"; "Stop, c’est stop"; `s.order.1` "D’abord ceci, ensuite cela" (gesproken: "D’abord ça, après ça"); "on" in twee `.a.why`-regels.
- **pl**: `u.do` "Polecenia"; `w.aanzetten` "włączyć" (voltooid, de andere werkwoorden onvoltooid); `c.fillempty.b` "może to wyglądać tak, że nie chcesz pracować"; `c.onoff.b` "dbają o swoje bezpieczeństwo" (of "o siebie nawzajem"); "Ten jest pełny" (mannelijk).
- **prs**: `w.loslaten` «ایلا کردن» (spreektaal uit Kabul); `w.duwen` «تیله کردن», `w.trekken` «کش کردن»; zinnen en gesprekjes in de «تو»-vorm, tips in «شما»; «ایستاد شو!» voor "Stop!"; `u.do` «هدایت‌ها»; `w.leggen` «هموار ماندن».
- **pt** (Europees Portugees, tu-vorm): `w.drukken` "carregar (num botão)" (ook het woord voor opladen); "Já o tenho." voor "Ik heb hem"; aangehechte voornaamwoorden in `c.onoff.a` en `c.fillempty.a`; "Para! Desliga isso."; `s.order.2` "Isso é suficiente." (gesproken: "Isso chega.").
- **ro**: het voornaamwoord voor "het" wisselt (Pune-l, s-o pun, Îl țin, o ții); `c.onoff.s` "utilaj"; `w.aanzetten` "a porni"; `c.onoff.b` "așa se țin colegii în siguranță unii pe alții"; "treabă" voor taak.
- **so**: `w.duwen` "riixid, durkin" naast `w.drukken` "riixid (badhan)"; `w.zetten` en `w.leggen` allebei "dhigid"; "Joogso waa joogso"; `c.fillempty.q` "Durba ma buuxsamay?" en `w.vol` "buuxa"; "kartoon" naast "sanduuq" voor de doos.
- **ti** (heeft een volledige lezing nodig): `w.loslaten` «ምልቃቕ» en de vervoegingen ervan (of «ምግዳፍ»); `w.draaien` «ምዝዋር፡ ምጥዋይ» («ምዝዋር» is elders "rijden"); `w.leegmaken` «ባዶ ምግባር» (elders «ኣራግፍ»); de gebiedende wijs met voorwerp in `s.onoff.1`, `.2`, `s.fillempty.1`, `.3`; `w.brengen` «ምብጻሕ፡ ምውሳድ» («ምውሳድ» is ook `w.pakken`).
- **tr**: `w.aanzetten` "çalıştırmak, açmak (bir makineyi, ışığı)" (haakjes toegevoegd); `s.onoff.3` "Dur! Onu kapat."; `c.fillempty.q` "Doldu mu?"; `w.dan` "sonra"; "Nereye koyayım?" en "Önce ne yapayım?".
- **uk**: `u.do` "Вказівки"; "Я тримаю" voor "Ik heb hem"; `w.stoppen` "зупинятися, зупиняти" naast "Стоп!"; de x-vormen in `c.fillempty.*` ("все готово").

## Tegels, stuc en verf: een tweede onderwerp voor de Bouw, drie lessen (20 november 2026)

Op verzoek van de eigenaar: een nieuw sectoronderwerp `u.afbouw` ("Tegels, stuc en verf"), het
tweede eigen onderwerp van de Bouw, direct na "Op de bouw". Deze ronde de eerste drie lessen; de
lessen over verven en voorbereiden volgen. Alles met AI vertaald en nog niet door een
moedertaalspreker gecontroleerd.

| Les | Woorden |
|---|---|
| `l.tiletools` (Het gereedschap van de tegelzetter) | de lijmkam, de troffel, de tegelsnijder, de nijptang, de mixer, de duimstok |
| `l.tiling` (Tegels, lijm en de hartlijn) | de tegel, de tegellijm, het tegelkruisje, de hartlijn, de tegelplaat, het potlood |
| `l.plaster` (Stukadoren) | de stucspaan, de oplegspaan, het spackmes, de rei, de sponsspaan, het hoekprofiel |

Nieuwe ids, per les hetzelfde patroon als hierboven:

- Onderwerp, les en woorden (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`): `u.afbouw`,
  `l.<les>`, zes `w.*`, zinnen `s.<les>.1`–`3`, gesprekje `c.<les>.q` en `c.<les>.a`; tip `c.<les>`
  met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`. Samen 61 sleutels per taal, allemaal gemarkeerd met
  "nieuw, nalezen".
- Uitleg bij het gesprekje (`src/i18n/learn/<taal>.ts`): `c.<les>.a.why` (3 per taal).
- "Ik kan"-zinnen (`src/i18n/kunjenu/<taal>.ts`): `kjn.u.afbouw.1`–`3`.

Voor alle talen graag nakijken:

- **Vakwoorden zonder vast woord** in veel talen: de lijmkam, de oplegspaan, de rei, de
  sponsspaan, het hoekprofiel, het spackmes, de hartlijn en de tegelplaat (een plaat om op te
  oefenen). Waar geen vast woord bestaat, staat er een korte omschrijving, zoals in het Engels.
- **De zin van de tip telt**: de tekst van `c.tiling.b` toont in de les de zinnen 1, 2, 4 en 5
  (`TIP_LEADS` in `src/content/culture.ts`); een vertaling met een zin meer of minder schuift dat.
- **De tips**: geen recht, geen wet en geen bedrag. Ze gaan over hoe het werk gaat (schoonmaken voor
  de lijm hard is, beginnen op de hartlijn, stuc laten drogen); `c.tiletools` eindigt met de
  slotregel over de regels van het bedrijf.
- **België**: zie `src/content/taalBe/inventory.ts` (het truweel, de plooimeter, plafonneren):
  nakijken door een Vlaamse NT2-docent.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: `w.lijmkam` «المسطرين المسنّن» naast `w.troffel` «المسطرين» (kan ook «المالج»/«مشط الغراء»; per land anders); `w.oplegspaan` «لوح الحمل» (zelf gevormd); `w.rei` «القدّة» (Levant/Egypte, elders onbekend); `w.hartlijn` «الخط الأوسط»; `w.tegelkruisje` «فاصل البلاط» met «على شكل علامة +» in de uitleg (bewust niet «صليب», kruis); `w.sponsspaan` «مالج الإسفنج», `w.stucspaan` «مالج الجص»; `w.spackmes` «سكين المعجون»; `w.hoekprofiel` «الزاوية المعدنية», en in `s.plaster.1` «ثبّت» (vastzetten) voor "zet"; stuc als «الجص» en stucen als «التجصيص» (elders «اللياسة»/«القصارة»); `w.duimstok` «المتر الخشبي القابل للطي»; voegen in `c.tiling.b` als «المسافات بين البلاطات» om verwarring met de «فاصل» te voorkomen; tiptitels `c.tiletools` en `c.tiling` en alle drie de tips en situaties kregen m/f/x, `c.plaster` bleef één vorm; de x-vormen zijn onpersoonlijk (masdar) en lezen stijf, vooral `c.plaster.b` («المهم القول…», «وقبل البدء، تغطية…»).
- **bg**: `w.lijmkam` "назъбената маламашка" en `w.stucspaan` "стоманената маламашка" en `w.sponsspaan` "маламашката с гъба": drie keer "маламашка", duidelijk genoeg?; `w.oplegspaan` "дъската за мазилка" (omschreven; misschien bestaat een vakwoord); `w.rei` "мастарът" (vakwoord); `w.tegelsnijder` "машинката за рязане на плочки" (omschreven); `w.spackmes` "шпаклата"; `w.tegelkruisje` "кръстчето за фуги"; `w.hartlijn` "централната линия" (of "оста"?); `w.hoekprofiel` "ъгловият профил"; `l.tiletools` en `c.tiling.b` "плочкаджията" (spreektaal; ook "фаянсаджия"); `l.plaster` "Мазане"; de kachel is "калорифер"; geen man- of vrouwvorm nodig.
- **de**: `w.lijmkam` "die Zahnkelle" (ook "Zahnspachtel" of "Zahntraufel"); `w.troffel` "die Kelle"; `w.nijptang` "die Beißzange" (vakterm "Fliesenbrechzange" of "Papageienzange"); `w.mixer` "das Rührgerät" (ook "Rührwerk", "Rührquirl"); `w.hartlijn` "die Mittellinie" (ook "die Achse"); `w.tegelkruisje` "das Fugenkreuz"; `w.tegelplaat` "die Übungsplatte" (zelf gevormd); `w.stucspaan` "die Glättkelle" (ook "Traufel"); `w.oplegspaan` "das Putzbrett" (ook "Mörtelbrett", "Handbrett"); `w.spackmes` "der Spachtel"; `w.rei` "die Richtlatte" (ook "Kartätsche"); `w.sponsspaan` "das Schwammbrett"; `w.hoekprofiel` "das Eckprofil" (ook "Eckschiene"); `c.tiletools.b` "Die verstopfen." en "lass es langsam anlaufen"; `c.tiling.b` begint onpersoonlijk ("fängt man") in plaats van "ein Fliesenleger"; geen geslachtsvormen nodig.
- **es**: Spaans uit Spanje als basis, met Latijns-Amerikaanse woorden ernaast waar dat kon. Tegellijm is overal "el cemento cola" (in Latijns-Amerika eerder "pegamento" of "pegazulejo"). `w.oplegspaan` "el esparavel" (vakwoord uit Spanje, misschien onbekend; de uitleg staat erbij). `w.troffel` "la paleta, la cuchara de albañil". `w.mixer` "la batidora". `w.tegelkruisje` "la cruceta, el separador". `w.hartlijn` "la línea central" (of "el eje"). `w.rei` "la regla" (soms "el codal"). `w.sponsspaan` "la llana de esponja, el fratás de esponja". `w.hoekprofiel` "el guardavivos, el esquinero". `w.spackmes` "la espátula". `w.tegelplaat` "el tablero de práctica". `l.tiletools` en `c.tiling.b` "el alicatador" (in Latijns-Amerika "el colocador"). `l.plaster` "Enlucir paredes"; stuc is overal "el yeso". `c.tiling.b` en `.s` "una piel seca" op de lijm. Geen man- en vrouwvormen nodig.
- **fa**: `w.lijmkam` «مالهٔ دندانه‌دار» naast `w.troffel` «کمچه» (de troffel is in tegelwerk soms gewoon «ماله»); `w.oplegspaan` «تختهٔ دستی گچ» (omschrijving, geen vakwoord bekend); `w.rei` «شمشه»; `w.hartlijn` «خط وسط»; `w.tegelkruisje` «صلیبی کاشی» (of «اسپیسر»); `w.spackmes` «کاردک»; `w.sponsspaan` «مالهٔ اسفنجی»; `w.hoekprofiel` «نبشی گچ»; `w.tegelsnijder` «کاشی‌بُر», `w.nijptang` «انبر کاشی»; `w.mixer` «همزن»; "de afvoer raakt verstopt" in `c.tiletools.b` als «لوله می‌گیرد» (spreektaal); de kruising van de voegen omschreven als «هر جا که درزها به هم می‌رسند»; "kijk vaak met de waterpas" als «با تراز نگاه کن».
- **fr**: `w.lijmkam` "la spatule crantée" (ook "le peigne à colle"); `w.nijptang` "la pince à rogner" (ook "pince perroquet"); `w.mixer` "le malaxeur" (ook "mélangeur"); `w.hartlijn` "la ligne d’axe" (ook "l’axe", "la ligne médiane"); `w.tegelkruisje` "le croisillon"; `w.tegelplaat` "la plaque d’exercice" (zelf gevormd); `w.stucspaan` "la lisseuse"; `w.oplegspaan` "la planche à enduit" (ook "le porte-enduit" of "l’oiseau"); `w.spackmes` "le couteau à enduire"; `w.rei` "la règle de plâtrier"; `w.sponsspaan` "la taloche éponge"; `w.hoekprofiel` "la cornière d’angle" ("un coin bien droit" mag niet als "angle droit" = 90° gelezen worden); "nat" is "humide" in `s.tiling.1`, "fraîche" in `c.tiletools.s`, "mouillé" bij het stucwerk; `c.plaster.p` "Tu ne peux pas encore peindre" (tutoiement tegen de schilder); geen geslachtsvormen nodig.
- **pl**: `w.lijmkam` "paca zębata"; `w.oplegspaan` "deska tynkarska" (geen vast woord; ook "packa" of "jastrząb tynkarski" komt voor); `w.stucspaan` "paca tynkarska" (stalen pleisterspaan) naast `w.sponsspaan` "paca z gąbką": verschil duidelijk genoeg?; `w.rei` "łata tynkarska" en `s.plaster.3` "Przeciągnij łatę po ścianie" (of "łatą"?); `w.hartlijn` "linia środkowa, oś", en `c.tiling.a` "Pośrodku, na linii środkowej" (dubbel "środ-"); `w.tegelkruisje` "krzyżyk dystansowy", in de zinnen kort "krzyżyk"; `w.hoekprofiel` "narożnik tynkarski"; `w.spackmes` "szpachla"; `w.nijptang` "szczypce do płytek"; `w.mixer` "mieszadło" (of "mieszarka"?); `w.duimstok` "metrówka, miarka składana"; de kachel in `c.plaster.b`, `.o2` en `.w` is "nagrzewnica" (bouwkachel); `l.tiletools` en `c.tiling.b` "glazurnik" (ook "płytkarz"); geen man- of vrouwvorm nodig.
- **prs**: `w.lijmkam` «کرندی دندانه‌دار» naast `w.troffel` «کرندی» (Afghaans vakwoord, nakijken of het zo gebruikt wordt); `w.mixer` «مکسر» (leenwoord) met «شور می‌دهد»; `w.duimstok` «متر قات‌شونده» (zelf gevormd); `w.nijptang` «انبور کاشی»; `w.tegelkruisje` «صلیبک کاشی» (zelf gevormd); `w.oplegspaan` «تختهٔ دستی گچ» en `w.rei` «شمشه» (Iraans; in Afghanistan mogelijk onbekend); `w.hoekprofiel` «زاویهٔ فلزی»; `w.spackmes` «کاردک»; schilder als «رنگمال», vlek als «داغ», raam als «کلکین», stopcontact als «ساکت برق», pauze als «تفریح» (zoals `w.keet`); "nat" als «تر», wat in `c.plaster.b` naast de vergrotende trap «تاریک‌تر» staat; `c.plaster.b` «گچ به مشکل پاک می‌شود».
- **pt** (Europees Portugees, tu-vorm): tegellijm is overal "o cimento-cola" (in Brazilië "argamassa colante"). `w.lijmkam` "a talocha dentada" en `w.stucspaan` "a talocha de aço" (in Brazilië "desempenadeira"). `w.oplegspaan` "o porta-massa" (vooral Braziliaans; het Europese vakwoord is onzeker). `w.nijptang` "a torquês". `w.duimstok` "o metro articulado". `w.tegelkruisje` "a cruzeta, o espaçador". `w.hartlijn` "a linha central" (of "a linha de eixo"). `w.rei` "a régua" (in Brazilië ook "o sarrafo"). `w.hoekprofiel` "a cantoneira". `w.tegelplaat` "a placa de treino". "o ladrilhador" (in Brazilië "o azulejista"). `w.mixer` "o misturador". Nat is "molhado" (en niet "húmido"). Ook nakijken: de werkwoorden met een aangehecht voornaamwoord in de antwoordopties ("Limpa-la", "Deixa-la", "Mete-la", "Raspa-lo", "Molha-lo"). Geen man- en vrouwvormen nodig.
- **ro**: `w.lijmkam` "gletiera zimțată" (ook "drișca zimțată", "fierul zimțat") naast `w.stucspaan` "gletiera netedă": twee keer "gletiera", is dat verwarrend?; `w.tegelsnijder` "mașina de tăiat plăci" (ook "dispozitivul de tăiat faianță"); `w.nijptang` alleen "cleștele"; `w.mixer` "mixerul" (ook "malaxorul"); `w.tegel` "placa (de faianță sau de gresie)", in de rest gewoon "placa/plăcile"; `w.hartlijn` "linia de mijloc" (ook "axul"); `w.tegelkruisje` "cruciulița"; `w.tegelplaat` "panoul de exerciții" (zelf gevormd); `w.oplegspaan` "paleta pentru tencuială" (omschreven, geen vast woord gevonden); `w.spackmes` "șpaclul"; `w.rei` "dreptarul"; `w.sponsspaan` "drișca cu burete"; `w.hoekprofiel` "coltarul" (ook "profilul de colț"); heater als "încălzitor" (ook "aerotermă"); schilder als "zugravul"; `c.tiling.b` begint onpersoonlijk ("La plăci nu se începe"); geen geslachtsvormen nodig.
- **so**: stuc is «malaas» (`l.plaster` "Malaasid"; ook gangbaar: "lilaaq"); tegel «jaajuur», tegellijm «xabagta jaajuurka»; `w.troffel` "malqaacadda dhismaha" (letterlijk "bouwlepel"), `w.lijmkam` "malqaacadda ilkaha leh" en `w.stucspaan` "malqaacadda malaaska", `w.sponsspaan` "malqaacadda isbuunyada leh": allemaal "malqaacad", te onderscheiden?; `w.oplegspaan` "looxa malaaska" en `w.rei` "ulka toosan" (zelf gevormd); `w.tegelkruisje` "kala-dhigaha jaajuurka" (zelf gevormd, bewust zonder "iskutallaab"); `w.hoekprofiel` "birta geeska"; `w.spackmes` "mindida buuxinta"; `w.nijptang` "biinsada"; `w.mixer` "mashiinka qasa"; `w.duimstok` "mitirka laablaabma"; in `c.tiletools.b` de gootsteen "weelka gacmaha lagu dhaqdo" en de afvoer "dhuunta biyaha"; de schilder "rinjiile" (spreektaal), de kachel "kuleyliye", de stopcontacten "godadka korontada"; "droge huid" als "diir qalalan"; `c.tiling.o2` "si kastaba ugu riix" (toch erin drukken).
- **ti**: stuc is overal «ጀሶ» (gips; misschien gewoner: «ኢንቶናኮ»), `l.plaster` «ጀሶ ምልባጥ»; `w.tegel` «ሸክላ (ፒያስትረላ)» met het Italiaanse leenwoord tussen haakjes; tegellijm «ኮላ» (Italiaans leenwoord); `w.troffel` «ማንካ ህንጻ (ካዝዋራ)» (letterlijk "bouwlepel", met het leenwoord), `w.lijmkam` «ኣስናን ዘለዎ ማንካ» ("lepel met tanden", zelf gevormd), `w.stucspaan` «ማንካ ጀሶ», `w.sponsspaan` «ማንካ ስፖንጅ»: drie verschillende spanen hangen allemaal aan «ማንካ», is dat te onderscheiden?; `w.oplegspaan` «ሰሌዳ ጀሶ» (zelf gevormd); `w.rei` «ነዊሕ ትኽ በትሪ፡ ሪጋ» (in de zinnen alleen de omschrijving; is «ሪጋ» op Eritrese bouwplaatsen bekend?); `w.tegelkruisje` «መስቀል ሸክላ» («መስቀል» is ook het christelijke kruis); `w.hartlijn` «ማእከላይ መስመር»; `w.hoekprofiel` «ሓጺን ኩርናዕ»; `w.spackmes` «ስፓቱላ», `w.nijptang` «ፒንሳ», `w.mixer` «ሚክሰር» (leenwoorden); de schilder «ቀባኣይ ሕብሪ» en de kachel «መውዓዪ»; "droge huid" van de lijm letterlijk «ንቑጽ ቆርበት»; `c.tiling.o1` "schrapen" werd «ብማንካ ኣልግሶ» ("haal het weg met de spaan"); werkwoorden die ik het minst zeker vond: «ይተርር» (hard worden), «ኣበግሶ» (de mixer aanzetten), «ኣይተንቅጾ» (niet laten drogen), «ይድፈን» (verstopt raken), «ክፍታሕ» (loslaten); man-, vrouw- en x-vorm (beleefd meervoud) bij alle gebiedende zinnen, `c.*.s`, `c.tiletools.w`, `c.plaster.a` en `c.plaster.p`, opgebouwd uit hetzelfde sjabloon als `c.measure`: steekproef nodig.
- **tr**: `w.lijmkam` "dişli mala, tarak" (op de bouw zegt men vaak gewoon "tarak"); `w.tegelkruisje` "derz artısı" (ook "fayans artısı"); `w.hartlijn` "orta çizgi, aks"; `w.oplegspaan` "sıvacı tablası"; `w.rei` "mastar"; `w.stucspaan` "perdah malası"; `w.sponsspaan` "sünger mala"; `w.hoekprofiel` "köşe profili" (ook "köşe çıtası"); `w.spackmes` "spatula"; `w.nijptang` "kerpeten"; `w.duimstok` "katlanır metre"; `w.tegelplaat` "fayans levhası" (zelf omschreven); `w.mixer` "mikser, karıştırıcı"; "droge huid" als "kuru kabuk"; `c.tiletools.a` "Kovanın orada, kapının yanında." (twee keer "yanında" vermeden); de antwoorden `c.*.o1`–`o3` in de "-rsin"-vorm zoals de eerdere tips.
- **uk**: `w.lijmkam` "зубчастий шпатель" en `w.spackmes` "шпатель": twee keer hetzelfde woord, is dat verwarrend?; `w.oplegspaan` "сокіл" (vakwoord: kent een leerling het?); `w.rei` "правило" (vakwoord, betekent ook "regel"); `w.stucspaan` "гладилка" naast `w.sponsspaan` "тертка з губкою"; `w.hartlijn` "осьова лінія"; `w.tegelkruisje` "хрестик для плитки"; `w.hoekprofiel` "кутовий профіль"; `w.troffel` "кельма, мастерок"; `w.mixer` "будівельний міксер"; `w.tegelplaat` "навчальна плита"; `c.plaster.p` "Ще не можна фарбувати" (onpersoonlijk, niet "je kunt"); de kachel is "обігрівач"; geen man- of vrouwvorm nodig.

## Vijftien lessen Bouw, Rekenen en Productie in alle hulptalen (21 november 2026)

Op verzoek van de eigenaar zijn de vijftien lessen van 20 en 21 november vertaald, die tot nu toe
alleen Nederlands en Engels waren: `l.paint` en `l.prep` (Tegels, stuc en verf), de zes lessen van
`u.ruwbouw` (Metselen, hout en vastmaken: `l.brick`, `l.wall`, `l.wood`, `l.square`, `l.screw`,
`l.fix`), `l.shapes`, `l.angles` en `l.size` (Rekenen) en de vier lessen van `u.machines` (Machines en
gereedschap: `l.atmachine`, `l.inspect`, `l.packing`, `l.upkeep`). Alles met AI vertaald en nog niet
door een moedertaalspreker gecontroleerd; elke regel is gemarkeerd met `// nieuw, nalezen`.

Nieuwe ids, per taal 321 sleutels:

- Onderwerpen, lessen en woorden (`src/i18n/work/<taal>.ts`, Engelse bron in `work/en.json`):
  `u.ruwbouw`, `u.machines`, per les `l.<les>`, zes `w.*`, zinnen `s.<les>.1`–`3`, gesprekje
  `c.<les>.q` en `c.<les>.a`, tip `c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w` (302 sleutels).
- Waarom het antwoord past (`src/i18n/learn/<taal>.ts`): `c.<les>.a.why` (15).
- Kun je nu (`src/i18n/kunjenu/<taal>.ts`): `kjn.u.ruwbouw.1`–`2`, `kjn.u.machines.1`–`2` (4).

Waar op te letten, voor alle talen:

- **Vaktaal**: metselen (de lagenmaatlat, de klos, kop en strek), hout (de kapzaag, de zwaaihaak, het
  kruishout) en de fabriek (de afscherming, de meetklok, de afkeurbak) hebben niet in elke taal een
  vast woord; dan staat er een omschrijving. Woorden die in het Nederlands op elkaar lijken (het
  stoffertje en de handveger, het plamuurmes en het spackmes) moeten in de vertaling uit elkaar te
  houden zijn.
- **Plank**: in `l.fix` is het een wandplank (Engels "shelf"), elders een losse plank.
- **De slotregel** over de regels van het bedrijf staat bij vijf tips: `c.prep`, `c.atmachine`,
  `c.inspect`, `c.packing` en `c.upkeep`, in de bestaande vertaling van elke taal.
- **Gender**: pl en uk hebben m/f/x-vormen waar de verleden tijd naar de leerder verwijst (c.size.s,
  c.prep.s, c.wood.s, c.fix.s); ar en ti overal waar de tip de leerder aanspreekt, met een neutrale x.
- **`c.wood`** heet in het Engels nu "Too short cannot be fixed": "Measure twice, saw once" was al
  de titel van `c.measure`, en de titel geeft het adres van de tip op de site.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: Gender: tipteksten en situaties hebben m/f/x; antwoordopties en 'w'-uitleg zijn onpersoonlijk (masdar), zoals in l.tiling/l.plaster. Zinnen (s.*) en chatantwoorden gebruiken de mannelijke gebiedende wijs, zoals de bestaande les. w.plamuurmes en het bestaande w.spackmes zijn beide 'سكين المعجون'; controleer of een native speaker een onderscheid wil. Metselvaktermen zijn vrij vertaald: lagenmaatlat 'مسطرة الصفوف', profiel 'القائم الزاوي', klos 'ماسك الخيط', voegijzer 'حديدة الفواصل', kop/strek. Graag nakijken. Mortel/specie is 'المونة', cement 'الإسمنت', speciekuip 'حوض المونة'. afbreekmes is 'القطّاعة (سكين بشفرة تُكسر قطعها)'; kruishout 'شنكار التخطيط'; kapzaag 'منشار الظهر'; handschaaf 'الفارة'. Controleer of deze woorden gangbaar zijn. plug is 'الدسّار' met uitleg; in de spreektaal zegt men vaak 'فيشر' of 'بلاك'. Werkwoorden (w.schuren, w.aftekenen, w.bevestigen enz.) staan in de 3e persoon tegenwoordige tijd, zoals het bestaande w.stoffen. Getallen in woorden staan als woorden (zoals de Engelse tekst), cijfers in de tips als westerse cijfers. `w.plamuurmes` en `w.spackmes` beginnen allebei met «سكين المعجون»; alleen de uitleg tussen haakjes verschilt.
- **bg**: Metselen: 'specie' (mortar) vertaald als 'хоросан'; 'kop'/'strek' als vakterm 'тичок'/'ложок' (met uitleg tussen haakjes) – controleren of dit op Bulgaarse bouwplaatsen gangbaar is. w.voegijzer = 'фугировач', w.klos = 'държач за канапа', w.lagenmaatlat = 'летва за редовете', w.profiel = 'профил': omschrijvingen, nalezen. w.kruishout = 'рейсмус': kan ook een vandiktebank (machine) betekenen; misschien beter 'чертилка'. w.accuboor = 'акумулаторен винтоверт' (gangbaar woord); w.boor bestond al als 'бормашина'. w.plamuurmes = 'шпакловъчен нож', om te onderscheiden van bestaand w.spackmes = 'шпакла'. w.strijkvaatje = 'кофичка за боя', w.tape = 'малярска лента', w.kapzaag = 'гърбов трион', w.verstekhaak = 'ъгълник за 45 градуса' (uitleg dubbelt nu de naam). Machines: afscherming = 'предпазен капак', afkeurbak = 'кутия за брак', meetklok = 'индикаторен часовник', smeerpistool = 'гресьор'; storing = 'повреда' en teamleider = 'ръководител на екипа' zoals bestaand. Geen m/f-objecten nodig: verleden tijd steeds in de aorist ('Ти изшкурка...', 'Измери пода'), die geen geslacht heeft; 'plank' als boekenplank vertaald met 'рафт' in l.fix, maar 'дъска' in kjn.u.ruwbouw.2 (volgt Engels 'plank'). `w.verstekhaak` aangepast naar «ъгълникът за срез (45 градуса)» (de vertaling herhaalde "45 градуса").
- **de**: w.kwast/w.penseel: Duits kent geen apart woord; vertaald als 'der Malerpinsel (breit)' en 'der kleine Pinsel'. Nagaan of dat duidelijk genoeg is. w.stoffertje en w.handveger zijn in het Duits allebei 'Handfeger'; stoffertje werd 'der kleine Handfeger'. Controleren. w.plamuurmes = 'das Spachtelmesser', om verwarring met w.spackmes ('der Spachtel') te vermijden; w.profiel = 'die Mauerlehre' (niet 'Eckprofil', dat is al w.hoekprofiel). w.strijkvaatje: geen gangbaar Duits woord; omschreven als 'der kleine Farbeimer'. w.klos = 'der Schnurhalter', w.lagenmaatlat = 'die Schichtlatte': vaktermen nalezen. w.accuboor = 'der Akkuschrauber' (gangbaar op de bouw), ook in kunjenu en .why gebruikt. w.bitje = 'der Bit' (ook 'das Bit' komt voor). 'recht' (hoek) is vertaald als 'rechtwinklig'; 'plank' (aan de muur) in l.fix als 'das Regalbrett', elders als 'das Brett'. doos in de fabriekslessen = 'der Karton'; lopende band = 'das Band' (zoals c.quality); team leader = 'Teamleiter', supervisor = 'Vorgesetzter'. w.afbreekmes = 'das Cuttermesser (mit Klingen zum Abbrechen)', w.tapepistool = 'der Klebebandabroller'; w.monster = 'die Probe'.
- **es**: Metselen: speciekuip = 'la artesa de mortero', lagenmaatlat = 'el escantillón', profiel = 'la mira, el perfil', klos = 'el taco de esquina', kop/strek = 'el tizón'/'la soga': vaktermen uit Spanje, graag laten checken (Latijns-Amerika gebruikt soms andere woorden). voegijzer = 'el llaguero' en kapzaag = 'el serrucho de costilla': gangbaar in Spanje, minder bekend elders. Plank in c.fix/s.fix (wandplank) vertaald als 'la balda'; elders (hout, s.wood) 'la tabla', zoals w.plank. In kjn.u.ruwbouw.2 'una tabla' (algemeen, zoals 'een plank'). geodriehoek = 'la escuadra con transportador' (geen vast Spaans woord); winkelhaak = 'la escuadra'. In c.angles.b daardoor 'una escuadra o una escuadra con transportador'. afscherming = 'la protección' (geen 'resguardo'/'guarda'); afkeurbak = 'la caja de rechazos'; tapepistool = 'la pistola de precinto'; afbreekmes = 'el cúter'. strijkvaatje = 'el bote de pintor' en tape = 'la cinta de pintor, la cinta de carrocero': graag checken. c.size.b 'Not sure?' bewust genderneutraal als '¿Tienes dudas?' (zoals c.measure.b), dus geen m/f-object nodig; nergens anders verschilt de tekst naar gender. team leader = 'jefe de equipo', supervisor = 'encargado', storing = 'avería', palé, zoals in de bestaande bestanden; vaste slotzin letterlijk overgenomen uit c.tiletools.b.
- **fa**: Construction-vaktermen (Iraans bouwjargon) nalezen: ریسمان بنایی (metseltouw), گیرهٔ ریسمان (klos), شمشهٔ ردیف (lagenmaatlat), شاخص گوشه (profiel), کله/راسته (kop/strek). Voeg bij metselwerk vertaald als درز (zoals bij tegels), voegijzer als ابزار بندکشی; controleren of بند natuurlijker is. Houtgereedschap: ارهٔ پشت‌دار (kapzaag), مغار (beitel), رنده (schaaf), تخماق (houten hamer), گونیای فارسی‌بر (verstekhaak), خط‌انداز (kruishout) – gangbaar? Plank in c.fix/s.fix (wandplank) vertaald als قفسه (schap); in kjn.u.ruwbouw.2 en elders als تخته (losse plank). Bevestigen of dat klopt. Verpakking: نایلون شرینک (krimpfolie), دستگاه دوخت حرارتی (sealmachine), چسب‌زن کارتن (tapepistool), کاتر (afbreekmes), سشوار صنعتی (heteluchtpistool). Onderhoud: بادپاش (persluchtpistool), گریس‌پمپ (smeerpistool), سینی نشتی (lekbak), ساعت اندازه‌گیری (meetklok); signaallamp = چراغ هشدار. afkeurbak vertaald als سطل محصولات رد شده (lang); eventueel korter سطل ضایعات. Cijfers in Latijnse schrijfwijze (3، 4، 5، 90) zoals in de recente fa-teksten; uitgeschreven getallen bleven uitgeschreven.
- **fr**: Metselen: 'kop' = 'boutisse' en 'strek' = 'panneresse' (vaktermen in het Frans); 'klos' = 'taquet', 'lagenmaatlat' = 'règle de rangs', 'profiel' = 'profil d’angle' — graag laten checken door een Franstalige vakman. 'stoffertje' = 'la balayette', 'handveger' = 'la brosse à main' (beide zijn in het Frans eigenlijk een balayette; onderscheid bewust gemaakt). 'plamuurmes' = 'couteau à reboucher' om verwarring met 'spackmes' (al 'couteau à enduire') te vermijden; 'filler' = 'enduit'. 'afscherming' = 'carter de protection' (in tips soms kort 'carter'); 'signaallamp' = 'voyant lumineux'. 'afbreekmes' = 'cutter (à lame sécable)'; 'tapepistool' = 'dévidoir de ruban adhésif'; 'sealmachine' = 'soudeuse'; 'vulmateriaal' = 'matériau de calage'. 'balk' (vorm) = 'pavé'; 'geodriehoek' = 'équerre avec rapporteur'; 'strijkvaatje' = 'pot à peinture'; 'kwast' = 'brosse', 'penseel' = 'petit pinceau'. 'doos' consequent 'carton' (zoals elders in het bestand); 'plank' aan de muur (fix-les) = 'étagère', maar kjn.u.ruwbouw.2 = 'planche' (volgt het Engelse 'plank'). Geen m/f/x-objecten nodig: 'Not sure?' is genderneutraal vertaald als 'Tu as un doute ?' (zoals in c.measure.b).
- **pl**: Metselvaktermen: speciekuip = 'kastra', voegijzer = 'fugówka', kop/strek = 'główka'/'wozówka', profiel = 'profil narożny, kierownica', lagenmaatlat = 'łata z podziałką warstw' (omschrijving, geen vaste term) – graag controleren. Handveger = 'zmiotka', stoffertje = 'miotełka'; in het Pools liggen die dicht bij elkaar, onderscheid via de uitleg tussen haakjes. Plamuurmes = 'szpachelka' (verkleinwoord), omdat spackmes al 'szpachla' is in l.plaster. Accuboor = 'wiertarko-wkrętarka akumulatorowa'; in zinnen/chat kort 'wkrętarka'. Bitje = 'bit, końcówka'. Zwaaihaak = 'kątownik nastawny', kruishout = 'znacznik stolarski', kapzaag = 'piła grzbietnica', houten hamer = 'pobijak' – vaktaal, nalezen. Teamleider consequent 'kierownik zespołu' (zoals w.teamleider), supervisor 'przełożony'; 'doos' in de fabriek vertaald als 'karton'. Plank in de les l.fix en in kjn.u.ruwbouw.2 vertaald als 'półka' (shelf), niet 'deska', omdat de les over een plank aan de muur gaat. Gender-objecten bij c.size.s, c.prep.s, c.wood.s en c.fix.s (verleden tijd 'zmierzyłeś/aś' enz.); c.size.o3 neutraal herschreven als 'przecież znasz tę podłogę'.
- **prs**: Vloer (bij maten/tegels) is vertaald als 'فرش' (Afghaans voor vloer); in tegelcontext kan 'زمین' (zoals in c.plaster.b) duidelijker zijn – controleren of 'فرش' niet als tapijt gelezen wordt. Mortel/specie = 'ملات' (Iraans-klinkend); controleren of Afghaanse bouwvakkers liever 'مساله' of 'گل سمنت' zeggen. Plug = 'رول‌پلاک' en kruis/platte schroevendraaier = 'پیچکش چارسو/دوسو': gangbaar in Afghanistan? Afbreekmes = 'کاتر'; schuurpapier = 'ریگمال' (Afghaans) – nalezen. Gereedschapsnamen die weinig bekend zijn: 'گونیای فارسی' (verstekhaak), 'گونیای متحرک' (zwaaihaak), 'خط‌انداز' (kruishout), 'شمشهٔ ردیف' (lagenmaatlat), 'پایهٔ کنج' (profiel), 'گیرهٔ ریسمان' (klos). Afscherming = 'پوش محافظ'; signaallamp = 'چراغ علامه'; persluchtpistool = 'پستول هوای فشرده' – woordkeuze nalezen. Lengte/breedte/hoogte: Afghaans 'درازی/بر/بلندی' met formele 'طول/عرض/ارتفاع' als tweede betekenis; in formules alleen de Afghaanse woorden gebruikt. Getallen in Perzische cijfers (۳، ۴ و ۵, ۹۰ درجه) zoals in c.measure.b; in zinnen voluit geschreven waar het Engels dat ook doet.
- **pt**: Speciekuip = 'masseira', metseltroffel = 'colher de pedreiro (para assentar tijolos)' (zelfde woord als troffel, met uitleg); graag nakijken. Kop/strek van een baksteen: beschrijvend vertaald als 'a testa' en 'a face comprida'; vakterm in de Portugese bouw controleren. Klos = 'o bloco da linha', lagenmaatlat = 'a régua de fiadas', profiel = 'o perfil de canto': weinig gangbare termen, nakijken. Strijkvaatje = 'o balde de pintor pequeno'; kwast = 'trincha', penseel = 'pincel pequeno'. Zwaaihaak = 'a suta', kruishout = 'o graminho', verstekhaak = 'esquadro de meia-esquadria', kapzaag = 'serrote de costas'. Kruisschroevendraaier = 'chave de estrela', afbreekmes = 'x-ato', oliekannetje = 'almotolia', smeerpistool = 'bomba de massa', lekbak = 'tabuleiro de pingos'. 'Haaks/recht' (hoek) vertaald als 'em esquadro' resp. 'reto'; balk (vorm) = 'paralelepípedo, bloco'. Plank in de les 'fix' en in kjn.u.ruwbouw.2 vertaald als 'prateleira' (wandplank), elders als 'tábua'. Geen m/f-vormen nodig: geen enkele zin verschilt naar geslacht.
- **ro**: Metselen: 'speciekuip' = 'cada pentru mortar', 'kop/strek' = 'capul cărămizii' / 'lungul cărămizii', 'klos' = 'suportul de sfoară', 'lagenmaatlat' = 'rigla pentru rânduri': vaktermen controleren bij een Roemeense metselaar. In zinnen waar het Nederlands 'cement' zegt maar het Engels 'mortar', is 'mortar' gekozen (gebruikelijker op de bouw); 'w.cement' blijft 'cimentul'. 'plamuurmes' = 'șpaclul pentru chit', om het te onderscheiden van het bestaande 'spackmes' = 'șpaclul'; plamuur = 'chit'. 'stoffertje' = 'mătura mică de mână' en 'handveger' = 'peria de mână': twee verschillende woorden voor bijna hetzelfde; nakijken of dat natuurlijk klinkt. Haken: 'winkelhaak' = 'echerul de tâmplărie', 'geodriehoek' = 'echerul cu raportor', 'verstekhaak' = 'echerul pentru tăieri oblice', 'zwaaihaak' = 'echerul reglabil', 'kruishout' = 'graminul'. Fabriek: 'afscherming' = 'apărătoarea de protecție', 'meetklok' = 'comparatorul', 'afkeurbak' = 'lada de rebuturi', 'tapepistool' = 'dispenserul de bandă adezivă', 'smeerpistool' = 'pompa de gresare'. 'afbreekmes' = 'cutterul' (internationaal woord, veel gebruikt in RO); 'kapzaag' = 'fierăstrăul cu spate'. Geen m/f-varianten nodig: geen teksten met bijvoeglijke naamwoorden of deelwoorden over de leerder. 'supervisor' = 'șef', 'team leader' = 'șeful de echipă', zoals in het bestaande bestand.
- **so**: Wiskundige termen: leydi (rechthoek), goobo (cirkel), dhululub (cilinder), xagal qumman (rechte hoek), 'afargeesle janjeera' voor parallellogram: zijn dit de gangbare schoolwoorden? 'malaas' wordt zowel voor stucwerk (bestaand) als voor metselspecie gebruikt; 'bulukeeti' voor baksteen: controleren of dit natuurlijk klinkt. Gereedschapsnamen zonder gangbaar Somalisch woord zijn omschreven of geleend: shiisal (beitel), randa (schaaf), barkaar (passer), maroojiyaha musmaarka (schroevendraaier), xagal-cabbiraha (winkelhaak/verstekhaak/zwaaihaak). Graag nalezen. plamuurmes is 'mindida buuxinta (godadka lagu buuxiyo)', bijna gelijk aan spackmes ('mindida buuxinta'): eventueel onderscheid maken. schuren = 'simid' (gladmaken) gekozen, om verwarring met 'xoq' (krabben) te voorkomen; schuurpapier = 'warqadda qalafsan'. plug = 'caagga derbiga' (letterlijk 'het muurplastic'), lader in c.screw.a = 'dabka (charger-ka)': controleren of dit begrijpelijk is. 'plank' als boekenplank (c.fix, s.fix) vertaald met 'khaanad', in kjn.u.ruwbouw.2 met 'looxa' (plank hout), zoals het Engels. Vaste slotzin over regels per bedrijf is letterlijk overgenomen uit c.tiletools.b. `w.verstekhaak` aangepast naar «xagal-cabbiraha goynta (45 darajo)»; `c.screw.a` "dabka (charger-ka)": is "dab" (vuur) hier goed?
- **ti**: Wiskundetermen: 'ርቡዕ' (vierkant), 'ነዊሕ ርቡዕ' (rechthoek), 'መኣዝን' (hoek als meetkundig begrip) en 'ቀጥታዊ' voor 'recht/haaks' (rechte hoek); controleren of dit de gangbare schooltermen zijn. Breedte = 'ግፍሒ', hoogte = 'ቁመት/ብራኸ', oppervlakte = 'ስፍሓት', inhoud = 'ትሕዝቶ', vierkante meter = 'ትርብዒት ሜትሮ': nalezen. Metselspecie vertaald als 'ማልታ' (Eritrees leenwoord uit het Italiaans); baksteen = 'ጡብ'. Controleren of dit voor Ethiopische Tigrinyasprekers ook duidelijk is. Gereedschap met Italiaanse leenwoorden: 'ስኳድራ' (winkelhaak), 'ካቻቪተ' (schroevendraaier), 'ፕያላ' (schaaf), 'ስካልፔሎ' (beitel), 'ቡሎን', 'ግራሶ', 'ፒስቶላ', 'ቻቨ'. Nalezen of deze herkenbaar zijn. Werkwoorden die onzeker zijn: 'ምምራድ / ምረዶ' (schuren), 'ፍሓቖ' (afkrabben), 'ቅረጾ' (potlood slijpen), 'ወጥሮ' (strak spannen), 'ህረሞ' (slaan op de beitel). Boren is omschreven als 'ጉድጓድ ምግባር' (een gat maken) in plaats van een eigen werkwoord; accuboor = 'ብባተሪ ዝሰርሕ መሰርሒ'. Machine-afscherming = 'መከላኸሊ ማሽን', kapot = 'ተበላሺዩ'; 'uitglijden' omschreven als 'ዝወድቕ' (vallen). Nalezen. Vrouwelijke en beleefde (x) vormen zijn grotendeels met vaste vervangingen gemaakt; vooral de lange tipteksten (c.*.b) even op vervoeging controleren. De vrouwelijke en de beleefde (x-)vormen zijn met vaste vervoegingen gemaakt (-ካ/-ኪ/-ኩም, -ዮ/-ዎ): vooral de lange tipteksten (`c.*.b`) nalezen.
- **tr**: Vakterm metselen: 'baş' (kop) en 'boy' (strek) voor de zijden van een baksteen; 'köşe dikmesi' voor profiel (bewust anders dan 'köşe profili' = hoekprofiel uit l.plaster); 'sıra cetveli' voor lagenmaatlat; 'ip takozu' voor klos. Graag nalezen. Houtgereedschap: 'sırtlı testere' (kapzaag), 'çizecek' (kruishout), 'açılı gönye' (verstekhaak), 'ayarlı gönye' (zwaaihaak), 'iletkili gönye' (geodriehoek): klopt dit met wat Turkse vaklui zeggen? Verf: kwast = 'boya fırçası', penseel = 'ince fırça', strijkvaatje = 'boya kabı', stoffertje = 'küçük süpürge fırçası', handveger = 'el fırçası'. Onderscheid duidelijk genoeg? Fabriek: afscherming = 'makine koruması', afkeurbak = 'hatalı ürün kutusu', meetklok = 'komparatör', monster = 'numune'. Is 'komparatör' te technisch? Verpakking: krimpfolie = 'shrink folyo' en sealmachine = 'kapatma makinesi' — in de praktijk zegt men misschien 'seal makinesi'/'streç'. 'Plank' is in l.fix vertaald als 'raf' (shelf), maar in kjn.u.ruwbouw.2 en elders als 'tahta' (zoals w.plank). Consistent genoeg? Smeren/greasing: 'yağlamak' (c.upkeep.q) en 'gres yapmak' (c.upkeep.b); smeerpistool = 'gres pompası'. Nalezen. Vaste slotzin van de tips letterlijk overgenomen uit c.tiletools.b; alleen gebruikt waar de Engelse tip hem ook heeft (prep, atmachine, inspect, packing, upkeep).
- **uk**: Metselterm: 'lagenmaatlat' = порядовка, 'profiel' = кутова стійка, 'metseltouw' = шнур-причалка, 'kop/strek' = тичок/ложок; graag laten checken door iemand uit de bouw. 'verstekhaak' = ярунок en 'zwaaihaak' = малка, 'kruishout' = рейсмус: vaktermen die niet iedere leerder kent. 'geodriehoek' vertaald als 'трикутник із транспортиром' (geen vast Oekraïens woord); in zinnen kort 'трикутник'. Olie bij machines vertaald als 'масло' (spreektaal, algemeen begrepen) in plaats van het normatieve 'олива'; vet/smeren = мастило/змащувати. 'lekbak' = 'піддон для крапель'; 'піддон' betekent elders in de app ook 'pallet' (c.brick.a gebruikt het ook voor pallet). 'plank' in de les 'fix' vertaald als 'полиця' (zoals in het Engels 'shelf'), maar in kjn.u.ruwbouw.2 als 'дошка' (Engels 'plank'). Gendervormen (m/f/x) gegeven bij verleden tijd over de leerder: c.size.s, c.size.o3, c.size.b ('Не впевнений/а'), c.prep.s, c.wood.s, c.fix.s, c.packing.s, c.upkeep.b. 'afscherming' = 'захисний кожух'; 'teamleider' = 'керівник команди' en 'supervisor' = 'керівник', zoals in de bestaande teksten.

## Elektra, leidingen en metaal: een tweede onderwerp voor Techniek (21 november 2026)

Op verzoek van de eigenaar: een nieuw sectoronderwerp `u.install` ("Elektra, leidingen en metaal"), het
tweede eigen onderwerp van Techniek, direct na "In de werkplaats". Vier lessen: `l.wiring` (Elektra
aanleggen), `l.testing` (Meten en veilig werken), `l.pipes` (Leidingen en water) en `l.metalwork` (Metaal
bewerken). Alles met AI vertaald en nog niet door een moedertaalspreker gecontroleerd; elke regel is
gemarkeerd met `// nieuw, nalezen`.

Nieuwe ids, per taal 87 sleutels: `u.install`, per les `l.<les>`, zes `w.*`, zinnen `s.<les>.1`–`3`,
gesprekje `c.<les>.q` en `c.<les>.a`, tip `c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`
(`src/i18n/work/<taal>.ts`); `c.<les>.a.why` (`src/i18n/learn/<taal>.ts`); `kjn.u.install.1`–`2`
(`src/i18n/kunjenu/<taal>.ts`).

Waar op te letten, voor alle talen:

- **De kleuren van de draden** (`c.wiring`): bruin, blauw, groen-geel. Een vertaling noemt dezelfde kleuren.
- **De lasklem en de koppeling** zijn twee verschillende dingen (draden en buizen); de vertaling moet ze
  uit elkaar houden. Zo ook het stopcontact en de stekker (`w.stekker`, l.power).
- **De slotregel** over de regels van het bedrijf staat alleen bij `c.testing`.
- **De tipteksten** hebben evenveel zinnen als het Engels (de les toont ze zin voor zin).

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: s.*-zinnen zijn, zoals in de rest van ar.ts, gewone mannelijke gebiedende wijs (geen object); antwoordopties staan als masdar (genderneutraal). Termen: lasklem = 'الموصّل ذو الذراع', zekering = 'القاطع الكهربائي', meterkast = 'لوحة الكهرباء', braam = 'الزائدة الحادّة' (geen vast vakwoord; nalezen). draadtap = 'ذكر القلاووظ' en spanningzoeker = 'مفك فحص الكهرباء' zijn vaktermen die regionaal verschillen; graag controleren. c.testing.b eindigt met exact dezelfde regel-zin als c.atmachine.b (m/f/x).
- **bg**: w.lasklem als 'бързата клема' (Wago-klem); w.spanningzoeker als 'фазомерът'. w.braam: 'чапакът' gekozen; 'грат' is ook gangbaar, even laten nalezen. 'ключ' betekent zowel schakelaar als sleutel; in c.testing.b daarom 'ключето от него' voor de sleutel van het hangslot. Geen m/f-objecten nodig: verleden tijd in aorist ('Ти изключи', 'Ти направи') en 'Не знаеш точно' i.p.v. 'Не си сигурен'.
- **de**: aarde = 'die Erde' (zoals de leerling het leert); bij w.aardedraad staat de vakterm 'Schutzleiter' erbij. koppeling = 'das Fitting, die Verschraubung'; lasklem = 'Hebelklemme' (geen merknaam Wago). zekering = 'die Sicherung' (in Duitsland de gewone term, ook voor de automaat); meterkast = 'Sicherungskasten'. Antwoordopties in de gebiedende wijs, zoals in de nieuwste lessen (atmachine, inspect, upkeep). Slotzin c.testing.b exact overgenomen van c.atmachine.b.
- **es**: Ader = 'hilo', kabel = 'cable' (in Spanje zeggen vaklieden vaak ook 'cable' voor een ader); stopcontact = 'enchufe', net als in c.screw.b. Zekering = 'el automático' (aardlekautomaat/installatieautomaat, Spaans spreektaal); in w.zekering staat ook 'el fusible'. Lasklem = 'conector de palanca' (Wago-klem); waterpomptang = 'alicate de pico de loro' met korte uitleg erbij die in het Engels niet staat. Leidinggevende = 'encargado', zoals in de vaste slotzin; geen geslachtsvormen nodig (overal neutraal geformuleerd, bv. '¿No sabes...?' i.p.v. '¿No estás seguro?'). Kolomboormachine = 'taladro de columna', boor (het boortje) = 'broca'.
- **fa**: meterkast = 'تابلو برق', zekering = 'فیوز' (in Iran heet een automaat ook fiuz); 'فیوز پریده' = de zekering is eruit. lasklem = 'ترمینال اهرمی' (Wago-klem); in Iran ook 'کانکتور' gezegd. Graag laten checken. waterpomptang = 'انبر کلاغی', afsluiter = 'شیر فلکه', braam = 'پلیسه': gangbare Iraanse vaktermen. aarde = 'ارت' (Iraanse vakterm), niet 'زمین'. c.testing.b eindigt met exact dezelfde zin als c.atmachine.b; de andere drie tips niet.
- **fr**: Geen m/f/x-objecten nodig: alle zinnen zijn zo geformuleerd dat ze geslachtsneutraal zijn (bv. 'Tu ne sais pas quel fil est lequel ?' i.p.v. 'Pas sûr ?'). lasklem = 'connecteur à levier' (geen merknaam Wago); spanningzoeker = 'tournevis testeur'; meterkast = 'tableau électrique'; zekering = 'disjoncteur'. stopcontact = 'prise de courant', om verwarring met w.stekker ('la prise (la fiche)') te beperken. boor (in s.metalwork.3 en tip) vertaald als 'foret' (het boortje), niet 'perceuse'. Slotzin c.testing.b exact overgenomen van c.atmachine.b.
- **pl**: 'lasklem' = 'szybkozłączka', 'koppeling' = 'złączka': twee verschillende woorden, controleer of dat duidelijk genoeg is. 'zekering' vertaald als 'bezpiecznik' (in de praktijk ook 'wyłącznik nadprądowy' of 'korki'). 'meterkast' = 'skrzynka z bezpiecznikami' (ook wel 'rozdzielnica'). 'zagen' in de metaaltip als 'piłowanie' (zoals w.zagen), maar 'piłować/spiłować' betekent ook vijlen: lees c.metalwork.b na. Gendervormen alleen in c.testing.s en c.pipes.s (Wyłączyłeś/Wyłączyłaś, Założyłeś/Założyłaś).
- **prs**: Afghaanse woorden gekozen: نل (buis), ساکت برق (stopcontact), سویچ (schakelaar), کیبل, نصواری (bruin), ملتی‌میتر, برمه (boor), پرزه (onderdeel), خورد/کلان, مصئون, چکه کردن (lekken). afsluiter = 'والو' (gangbaar in Afghanistan); kraan = 'شیر آب'. Graag laten checken. waterpomptang = 'انبر نل‌کاری (انبر قابل تنظیم)': geen vaste Dari-term bekend, omschreven. kortsluiting = 'شارت' (spreektaal in Afghanistan); strippen = 'لچ کردن' (bloot maken). Zoals in het bestaande prs-bestand: beleefd 'شما', antwoordopties als gebiedende wijs; c.testing.b eindigt met exact de zin van c.atmachine.b.
- **pt**: Ader = 'fio', kabel = 'cabo', stopcontact = 'tomada', zekering = 'disjuntor', meterkast = 'quadro elétrico' (Europees Portugees). Afsluiter = 'torneira de passagem'; daardoor komt 'torneira' (kraan) twee keer voor in c.pipes.b, maar dat is gewoon Portugees. Waterpomptang = 'alicate de bomba', kolomboormachine = 'engenho de furar'; korte uitleg tussen haakjes toegevoegd die in het Engels niet staat. Braam = 'rebarba' (let op: het bestaande 'rebarbar' betekent slijpen); leidinggevende = 'chefe', zoals in de vaste slotzin. Geen geslachtsvormen nodig: alle teksten zijn neutraal geformuleerd.
- **ro**: w.lasklem als 'clema de conexiune' vertaald (Wago-klem); in de tekst kort 'clemă'. w.afsluiter: 'robinetul de oprire'; w.zekering: 'siguranța automată', in de tekst 'siguranța'. c.metalwork.p 'Întâi o prind în menghină' noemt de bankschroef expliciet (NL alleen 'vastzetten'). Geen m/f-objecten nodig: alle zinnen zijn genderneutraal geformuleerd (bv. 'Nu știi sigur' i.p.v. 'Nu ești sigur').
- **so**: Nieuwe vaktermen zonder vast Somalisch woord omschreven: w.braam = 'geeska fiiqan', w.draadtap = 'xarriiq-sameeyaha', w.lasklem en w.koppeling beide 'isku-xiraha' (siligyada / tuubada). w.afsluiter = 'waalka biyaha' (leenwoord 'valve'); w.teflontape = 'cajaladda xarriiqyada' (schroefdraad = 'xarriiqyada', zoals in c.fix.b). w.zekering = 'fiyuuska', w.meterkast = 'sanduuqa fiyuusyada'; s.testing.1 'Fiyuusku wuu dhacay' (= is gesprongen/eruit). w.spanningzoeker = 'baaraha korontada' (letterlijk: stroomzoeker), met uitleg tussen haakjes. Aarde (elektrisch) = 'dhulka'; kleuren: bruin 'bunni', blauw 'buluug', groen-geel 'cagaar iyo jaalle'.
- **ti**: Gebiedende zinnen (ook s.* en antwoordopties) als object m/f/x met beleefd meervoud als x, zoals in de rest van ti.ts. Leenwoorden uit Eritrees spraakgebruik: ሉኬቶ (hangslot), ሞርሳ (bankschroef), ሊማ (vijl), ቡምባ (kraan), ፊውዝ (zekering); nalezen of ze passen. Geen vaste term gevonden voor braam (በሊሕ ተረፍ), draadtap (መጠምዘዚ ጉድጓድ) en kolomboormachine (መሰርሒ ኮሎና); graag controleren. stopcontact = ሶኬት (zoals in c.screw.*), terwijl w.stekker ook ሶኬት (ፊሽ) heeft: mogelijk verwarrend. c.testing.b eindigt met exact dezelfde regel-zin als c.atmachine.b (m/f/x). `w.stopcontact` en `w.stekker` zijn allebei ሶኬት; alleen de uitleg tussen haakjes verschilt.
- **tr**: w.lasklem vertaald als 'klemens' (gangbaar woord voor Wago-klemmen); w.koppeling als 'rakor'. s.testing.2: 'schakelaar' hier als 'şalter' (hoofdschakelaar/groepsschakelaar), elders 'anahtar' voor de lichtschakelaar. w.draad = 'tel', w.kabel blijft 'kablo' zoals in l.power. w.waterpomptang = 'papağan pense', w.spanningzoeker = 'kontrol kalemi'. Antwoordopties volgen de bestaande stijl: 2e persoon aorist ('...rsın').
- **uk**: 'zekering' = 'автомат, запобіжник'; in de zinnen alleen 'автомат' ('Автомат вибило'). 'koppeling' = 'фітинг' (vakwoord loodgieters), 'lasklem' = 'клема': controleer of dat eenvoudig genoeg is. 'teflontape' = 'фум-стрічка' (gangbare naam in Oekraïne, niet 'тефлонова стрічка'). Antwoordopties in de toekomende tijd 2e persoon ('Поміряєш...'), zoals de bestaande lessen. Gendervormen alleen in c.testing.s en c.pipes.s (вимкнув/вимкнула, поставив/поставила).

## Assemblage en montage: een derde onderwerp voor de Productie (21 november 2026)

Op verzoek van de eigenaar: een nieuw sectoronderwerp `u.montage` ("Assemblage en montage"), het derde
eigen onderwerp van de Productie, direct na "Machines en gereedschap". Vier lessen: `l.assembly` (Aan de
montagelijn), `l.fastening` (Vastzetten), `l.handling` (Tillen en verplaatsen) en `l.finalcheck`
(Eindcontrole). Alles met AI vertaald en nog niet door een moedertaalspreker gecontroleerd; elke regel is
gemarkeerd met `// nieuw, nalezen`.

Nieuwe ids, per taal 87 sleutels: `u.montage`, per les `l.<les>`, zes `w.*`, zinnen `s.<les>.1`–`3`,
gesprekje `c.<les>.q` en `c.<les>.a`, tip `c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`
(`src/i18n/work/<taal>.ts`); `c.<les>.a.why` (`src/i18n/learn/<taal>.ts`); `kjn.u.montage.1`–`2`
(`src/i18n/kunjenu/<taal>.ts`).

Waar op te letten, voor alle talen:

- **Het etiket en de goedkeursticker** zijn twee dingen (`c.finalcheck`): de vertaling houdt ze uit elkaar.
- **De klik** van de momentsleutel (`c.fastening`): een gewoon woord voor het geluid.
- **De slotregel** over de regels van het bedrijf staat bij `c.handling` en `c.finalcheck`.
- **Arabisch**: de antwoordopties en de zinnen in de gebiedende wijs hebben hier m/f/x-vormen; in
  `u.machines` en `u.install` zijn de opties nog één neutrale vorm. Kies één manier bij het nalezen.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: Takel = 'الرافعة' (zelfde woord als kraan-achtig); evt. 'رافعة السلسلة' als dat duidelijker is. Bout = 'المسمار الملولب' zoals in w.bout; sluitring = 'الحلقة المعدنية (الوردة)'. Opties en s.*-imperatieven als m/f/x-object (x = masdar), zoals de brief vraagt; de nieuwste lessen in ar.ts gebruiken bij opties nog losse masdar-strings. Klik van de momentsleutel = 'طقّة'; nalezen of dat natuurlijk klinkt. Rolcontainer = 'القفص المتحرّك' en tilhulp = 'أداة مساعدة الرفع': geen vaste vakterm, nalezen.
- **bg**: 'w.takel' = 'телферът' (elektrische takel); bij een handtakel zou 'талията' beter passen. 'w.mal' = 'шаблонът' en 'w.tilhulp' = 'повдигачът (държи частта с вакуум)'; controleren. 'l.fastening' = 'Затягане', omdat 'Закрепване' al voor l.fix gebruikt wordt. Alleen 'c.handling.o2' (сам/сама) is genderobject; 's.handling.1' neutraal 'без помощ', 'c.assembly.s' met aorist 'откри' (niet gendergebonden), 'когато са те научили как' en 'Имаш съмнение?' neutraal.
- **de**: 'bout' als 'Bolzen' vertaald, gelijk aan s.fix.2/c.fix.b; in de praktijk zegt men vaak 'Schraube'. w.takel: 'der Kettenzug' (ook 'Hebezug' kan); w.mal: 'die Vorrichtung'. c.finalcheck.o2: 'it is small' expliciet als 'Der Kratzer ist klein' vertaald (anders verwijst 'Er' naar de Aufkleber). u.montage alleen 'Montage' (Assemblage en montage valt in het Duits samen).
- **es**: Takel = 'el polipasto' (in de zorg-les is tillift 'la grúa'); tilhulp = 'la ayuda de elevación'. Bout = 'el perno', zoals w.bout; teamleider = 'jefe de equipo', zoals in de machine-lessen. Antwoordopties in 2e persoon indicatief ('Primero preguntas...'), zoals de bestaande opties. c.handling.o2 en c.finalcheck.b ('¿No estás seguro/segura?') zijn m/f/x-objecten. Rolcontainer = 'el carro jaula', tie-wrap = 'la brida': even nalezen of dat in de praktijk gangbaar is.
- **fa**: 'bout' is vertaald als 'پیچ' (gewone fabriekstaal in Iran); eerder in het bestand staat ook 'پیچ مهره‌خور'. Momentsleutel = 'آچار ترک‌متر', de klik = 'تق صدا می‌دهد'; controleren of dit op de werkvloer gangbaar is. Takel = 'جرثقیل زنجیری', tilhulp = 'بالابر کمکی'. Zowel etiket als goedkeursticker heten 'برچسب' (sticker als 'برچسب تأیید'); in c.finalcheck.s/o3 is 'برچسب' het etiket.
- **fr**: 'alone' (s.handling.1, c.handling.o2) genderneutraal vertaald als 'sans aide' i.p.v. seul/seule. w.tilhulp vertaald als 'le manipulateur'; w.rolcontainer als 'le roll' (gangbaar in Frankrijk, minder in België). w.goedkeursticker: 'l’autocollant de conformité' (geen letterlijk 'OK sticker'). c.handling.a.why: 'On demande si on peut se mettre là' — waarom-zin bevat 'pourquoi', terwijl het antwoord zelf geen reden noemt (zoals in het Engels).
- **pl**: l.fastening is 'Skręcanie i łączenie' en niet 'Mocowanie', omdat l.fix al 'Mocowanie' heet. 'bout' is overal 'śruba' (zoals w.bout); 'wkrętarka' voor de schroefmachine, ook gebruikt voor de accuboor. 'alleen tillen' is neutraal 'w pojedynkę' (geen sam/sama), zodat s.handling.1 en c.handling.o2 geen genderobject nodig hebben. 'Not sure?' is 'Masz wątpliwości?' (neutraal), 'when you have learned how' is 'gdy wiesz, jak to robić'. Alleen c.assembly.s is gegenderd (Znalazłeś/Znalazłaś; x: 'Znasz szybszy sposób').
- **prs**: Afghaanse woorden: پرزه (onderdeel), قطی (bak), کراچی (kar), تیله کردن (duwen), تاپه (stempel), چاک (barst), مصروف (bezet). Takel = 'کرین زنجیری' (aansluitend bij w.kraan 'کرین'); controleren of dit gangbaar is. Momentsleutel = 'آچار تورک', de klik = 'کلیک'. Antwoordopties als gebiedende wijs met شما, zoals de bestaande prs-lessen; chat-antwoord c.assembly.a informeel ('نگاه کن') zoals c.inspect.a.
- **pt**: Takel = 'a talha'; tilhulp = 'o auxiliar de elevação'; rolcontainer = 'o carro gaiola'. Bout = 'o parafuso' (w.bout is 'o parafuso com porca'); teamleider = 'chefe de equipa'. Tie-wrap = 'a abraçadeira de plástico', typeplaatje = 'a chapa de características', kras/barst = 'o risco'/'a racha'. Alleen c.handling.o2 (sozinho/sozinha) is een m/f/x-object; 'Não tens a certeza?' is neutraal. Antwoordopties in 2e persoon indicatief ('Primeiro perguntas...'), zoals de bestaande opties.
- **ro**: 'w.mal' als 'dispozitivul de fixare' vertaald (mal = mal/jig); controleren of dat de gangbare term is. 'w.tiewrap' = 'colierul de plastic', 'w.goedkeursticker' = 'autocolantul de aprobare' (niet 'eticheta', om verwarring met w.etiket te voorkomen). 'l.fastening' = 'Prinderea pieselor', omdat 'Fixarea' al voor l.fix gebruikt wordt. Alleen 'c.handling.o2' (singur/singură) is genderobject; 's.handling.1' neutraal als 'fără ajutor' (zonder hulp) en 'Not sure?' als 'Ai dubii?'.
- **so**: Klik van de momentsleutel = 'dhawaaq' (geluid); controleer of dat natuurlijk klinkt. 'takel' = 'wiishka silsiladda' (kettingtakel), daarna kort 'wiishka'. Klinknagel en popnageltang omschreven ('musmaarka la tumo'), er is geen vast Somalisch woord. Etiket = 'calaamadda' (zoals eerdere lessen), goedkeursticker = 'dhejiska oggolaanshaha' om ze uit elkaar te houden. 'mal' = 'qaabka qabta' en 'rolbaan' = 'khadka giraangiraha' zijn omschrijvingen; graag nalezen.
- **ti**: Takel = 'ፓራንኮ' (Italiaans leenwoord, gangbaar in Eritrea) en hijshaak = 'ጋንቾ ምልዓል'; nalezen. Kras = 'ዝተሓከኸ ምልክት' (omschrijving); er is geen vast kort woord, nalezen. Sluitring = 'ሮንደላ', klinknagel = 'ሪቬት', popnageltang = 'ፒንሳ ሪቬት': leenwoorden, nalezen. De klik van de momentsleutel is weergegeven als 'ቲክ ይብል'. Titel c.handling is een gewone zin ('zwaar werk is voor de takel'), zodat er geen m/f-vorm nodig is.
- **tr**: 'takel' is vertaald als 'caraskal' (kettingtakel); controleer of dit gangbaar is, alternatief 'vinç'. 'mal' is 'fikstür'; in de praktijk zegt men soms ook 'aparat' of 'kalıp'. Klik van de momentsleutel: 'tık etmek' / 'tık sesi'. Etiket (label) = 'etiket', goedkeursticker = 'onay etiketi'; in c.finalcheck.o2 expliciet 'onay etiketi' om verwarring te voorkomen. Lijn = 'hat' / 'montaj hattı' (eerdere lessen gebruiken 'bant' voor de lopende band).
- **uk**: l.fastening is 'Затягування й з’єднання' en niet 'Кріплення', omdat l.fix al 'Кріплення' heet. 'takel' is 'таль' (vrouwelijk: під таллю, таль зайнята); 'bout' is 'болт' zoals w.bout. 'alleen tillen' is neutraal 'самотужки' (geen сам/сама), dus s.handling.1 en c.handling.o2 zijn gewone strings. 'Not sure?' is 'Є сумнів?' (neutraal); 'when you have learned how' is 'коли знаєш, як це робити'. Alleen c.assembly.s is gegenderd (знайшов/знайшла; x: 'Ти знаєш швидший спосіб').

## Tweede onderwerpen voor Tuinbouw en Garage (22 november 2026)

Op verzoek van de eigenaar: `u.kweek` ("Kweken, sorteren en de kas"), het tweede eigen onderwerp van
Tuinbouw, direct na "In de kas", met `l.sowing`, `l.sorting`, `l.greenhouse` en `l.pests`; en
`u.carservice` ("Banden, olie en remmen"), het tweede eigen onderwerp van Garage, direct na "In de
garage", met `l.tyres`, `l.oilchange`, `l.brakes` en `l.diagnosis`. Alles met AI vertaald en nog niet
door een moedertaalspreker gecontroleerd; elke regel is gemarkeerd met `// nieuw, nalezen`.

Nieuwe ids, per taal 174 sleutels: per onderwerp `u.*`, per les `l.<les>`, zes `w.*`, zinnen
`s.<les>.1`–`3`, gesprekje `c.<les>.q` en `c.<les>.a`, tip `c.<les>` met `.b`, `.p`, `.s`, `.o1`–`.o3`, `.w`
(`src/i18n/work/<taal>.ts`); `c.<les>.a.why` (`src/i18n/learn/<taal>.ts`); `kjn.u.kweek.1`–`2` en
`kjn.u.carservice.1`–`2` (`src/i18n/kunjenu/<taal>.ts`).

Waar op te letten, voor alle talen:

- **De gieter en de trechter**, en **de lekbak en de opvangbak**: vertalingen houden ze uit elkaar.
- **De slotregel** over de regels van het bedrijf staat bij `c.greenhouse`, `c.pests`, `c.tyres`,
  `c.oilchange` en `c.diagnosis`.
- **Tuinbouwwoorden** (de stek, de luis, de sluipwesp) en **garagewoorden** (het remblok, de velg) hebben
  niet in elke taal een vast woord.

Per taal, wat de vertaler zelf het minst zeker vond:

- **ar**: Stijl van u.machines/u.install aangehouden: zinnen (s.*) en c.*.a als gewone strings in de mannelijke gebiedende wijs, antwoordopties als één neutrale masdar-string, tipteksten, aansprekende tiptitels en situaties als m/f/x. Remblok vertaald als 'فحمة الفرامل' (gangbaar in het Levant/Golf-Arabisch); in Egypte zegt men vaak 'تيل الفرامل'. Graag nalezen. Slagmoersleutel = 'مفتاح الصدم', bandenprofiel = 'نقشة الإطار', opvangbak = 'حوض تجميع الزيت' (lekbak bleef 'صينية التنقيط'), afvoer/putje = 'البالوعة'. Stek = 'العُقلة', zaailing = 'الشتلة', luis = 'المنّ', sluipwesp = 'الدبور الطفيلي': vaktermen, controleren of ze voor lezers zonder tuinbouwervaring duidelijk genoeg zijn. c.oilchange.w, tweede zin ('een volle bak wordt omgeschopt') vrij vertaald als 'iemand stoot er met zijn voet tegen en hij valt om'.
- **bg**: w.werkorder: 'работната поръчка'; in c.carjob staat kortweg 'поръчката'. Controleer of dat consistent genoeg is. w.druppelaar: 'капкачът' (eenvoudig); het vakwoord is 'капкообразувател'. c.greenhouse.b: 'when you have learned how' vertaald als 'когато знаеш как' (zoals in c.upkeep.b), om een m/v-vorm te vermijden. c.brakes.s: 'You fitted new brake pads' in de aoristus ('Току-що смени...'), want die vorm is geslachtsneutraal. Leidinggevende overal 'началника си', stoelhoes 'калъф', momentsleutel 'динамометричният ключ', zoals in de bestaande lessen. Geen m/f-vormen nodig.
- **de**: w.kasscherm als ‘der Energieschirm’ (gangbare vakterm); in c.greenhouse.a/.b kortweg ‘der Schirm’. w.vangplaat als ‘die Gelbtafel’ (gangbare term voor gele vangplaat); uitleg tussen haakjes iets aangepast (‘waaraan insecten blijven plakken’). w.bandenwisselaar = ‘die Reifenmontiermaschine’; lange samenstelling, controleren of dat in de app past. c.oilchange.w: ‘wird leicht umgetreten’ (wordt makkelijk omgeschopt) voor ‘gets kicked over’. Antwoordopties in de gebiedende wijs, zoals c.handling en c.finalcheck.
- **es**: w.opvangbak = 'recipiente de vaciado', om het te onderscheiden van w.lekbak ('bandeja de goteo'). w.waarschuwingslampje = 'el testigo' (gangbaar in Spanje), met 'luz de aviso' in de uitleg; in Latijns-Amerika zegt men eerder 'la luz testigo'. w.luchtraam = 'ventana cenital'; in de zinnen kortweg 'las ventanas (del techo)'. w.tros = 'racimo'; w.bakje = 'tarrina' (Spanje), in Latijns-Amerika eerder 'canastilla'. Geen gendervormen nodig: geen zin heeft een vorm die verschilt naar het geslacht van de leerder.
- **fa**: 'stek' = قلمه en 'zaailing' = نشا; controleer of 'نشا' voor een kiemplantje natuurlijk klinkt. 'bakje' (punnet) vertaald als ظرف میوه; er is geen vast Perzisch woord voor punnet. Diagnosecomputer = دستگاه دیاگ (spreektaal in Iraanse garages); autosleutel = سوئیچ. Momentsleutel blijft آچار ترک‌متر, zoals in l.fastening; wielbout = پیچ چرخ. In c.tyres.s staat de punt na het citaat («…». ) zodat de zinnen even geteld worden als in het Engels.
- **fr**: c.oilchange.w: tweede zin vrij vertaald (‘iemand schopt hem uiteindelijk om’), want ‘gets kicked over’ is in het Frans lastig letterlijk. w.bandenprofiel vertaald als ‘les sculptures du pneu’ (vakterm); in s.tyres.2 ‘trop usées’ in plaats van ‘trop basses’. Antwoordopties in de ‘Tu …’-vorm, zoals de nieuwste lessen (c.handling, c.finalcheck); er waren geen m/f-verschillen nodig. w.luchtraam = ‘l’ouvrant’ (vakterm in de kas); controleer of dat voor leerlingen duidelijk genoeg is.
- **pl**: 'stek' = sadzonka, 'zaailing/seedling' = siewka; 'bakje' vertaald als 'pojemnik' (niet 'łubianka'). 'opvangbak' = 'wanna na olej'; 'oliepeilstok' = 'bagnet oleju'. 'werkorder' = 'zlecenie', zoals in c.carjob. c.brakes.s is m/f/x (verleden tijd 'Założyłeś/Założyłaś'); x is passief. c.greenhouse.b: 'yourself' als 'na własną rękę' om m/f ('sam/sama') te vermijden.
- **prs**: Afghaanse woorden gekozen: پوپنک (schimmel), شپشک (luis), گل تایر (bandenprofiel), لشم (glad), چتل (vuil), نصواری (bruin), پای‌پاک (mat). Remblok = پد بریک; controleer of Afghaanse monteurs dat zeggen (alternatief: بریک‌شو of لنت). Momentsleutel = آچار تورک en bout = بولت, zoals in l.fastening; banden wisselen = تبدیل کردن / کشیدن. Afvoerputje = جوی (open goot); 'sink' = دستشویی. Controleer of dat past bij een werkplaats. In c.tyres.s staat de punt na het citaat («…». ) zodat de zinnen even geteld worden als in het Engels.
- **pt**: w.bakje = 'a cuvete' (vakterm in Portugal voor een fruitbakje); controleer of dat begrijpelijk genoeg is, anders 'a caixinha'. w.remvloeistof = 'o óleo dos travões' (zo zegt men het in Portugal); formeler is 'o líquido de travões'. w.sorteermachine = 'a máquina de calibrar' (sorteren op maat/kleur); eenvoudiger alternatief: 'a máquina de separar'. w.opvangbak = 'o recipiente de recolha', bewust anders dan w.lekbak ('o tabuleiro de pingos'). Geen gendervormen nodig: geen zin heeft een vorm die verschilt naar het geslacht van de leerder.
- **ro**: w.wielbout: 'prezonul' is het gangbare woord in de garage; controleer of de uitleg 'șurubul roții' duidelijk genoeg is. w.slagmoersleutel: 'cheia pneumatică cu impact'; in de tip en de opties ingekort tot 'cheia pneumatică'. c.diagnosis.a.why heeft een gebiedende wijs ('uită-te pe fișa de lucru'), net als het Engels; eventueel onpersoonlijk maken. Leidinggevende overal 'șeful', werkorder 'fișa de lucru', stoelhoes 'husă', zoals in u.garage en l.carparts. Geen m/f-vormen nodig: geen enkele tekst verschilt naar het geslacht van de leerder.
- **so**: w.trechter: 'fanalka' voor trechter is onzeker; graag laten controleren door een moedertaalspreker. w.sluipwesp/c.pests.a: 'dabbar' voor wesp, 'dabbar faa'iido leh' (nuttige wesp) voor sluipwesp; w.schimmel als 'caarada'. w.slagmoersleutel: 'furaha garaaca' (slagsleutel), consequent naast 'furaha xoogga' (momentsleutel, bestaande term). w.remblok: 'kabaha bareegga' (remschoenen/-blokken); w.velg: 'jaantada'. Controleren of dit gangbare garagetermen zijn. Tips eindigen met exact dezelfde regelzin als c.atmachine.b; antwoordopties in gebiedende wijs zoals in de bestaande file.
- **ti**: Zoals de bestaande Tigrinya-lessen: alles wat de leerder aanspreekt (gebiedende zinnen, c.*.a met gebiedende wijs, opties, aansprekende tiptitels, tips, situaties) als m/f/x met x = beleefd meervoud; whys onpersoonlijk als string. Sluipwesp = 'ጥገኛ ተርቢ' en wesp = 'ተርቢ': onzeker of 'ተርቢ' het gangbare Eritrese woord voor wesp is. Graag nalezen door moedertaalspreker. Garagetermen met Italiaanse leenwoorden zoals in Eritrea gebruikelijk: velg = 'ቸርኪዮ', trechter = 'ኢምቡቶ', aftapplug = 'ቱፖ'; remblok = 'ፋሻ ፍሬኖ' (onzeker, soms 'ፓስቲልያ'). Controleren. Schimmel = 'ፈንገስ (ሻጋታ)', luis = 'ቅማል ኣትክልቲ', stek = 'ጨንፈር ንምትኻል', ontsmettingsmat = 'ምንጣፍ ምንጻህ': nalezen op begrijpelijkheid. Slagmoersleutel als leenwoord 'ኢምፓክት መፍትሕ'; momentsleutel volgt de bestaande term 'መፍትሕ ቶርክ', opvangbak = 'መቐበሊ ዘይቲ' (zoals lekbak).
- **tr**: w.zaaibak: 'fide viyolü' (vakterm); in de zinnen kort 'viyol'. Controleren of dit begrijpelijk genoeg is. w.slagmoersleutel: 'darbeli somun anahtarı' consequent gebruikt in tip, situatie en opties. w.remvloeistof: 'fren hidroliği' (gangbaar in Turkse garages) in plaats van letterlijk 'fren sıvısı'. c.diagnosis.s: 'bijna kale band' weergegeven als 'het profiel is bijna op' (kel lastik is te spreektalig). Tips eindigen met exact dezelfde regelzin als c.atmachine.b.
- **uk**: 'olie' (motorolie) consequent 'мастило', zoals in l.garage; 'масло' alleen in l.upkeep. 'trechter' = 'воронка' en 'gieter' = 'лійка (для поливу)', om verwarring tussen beide te vermijden. 'werkorder' = 'наряд', zoals in c.carjob; 'stek' = 'живець', 'seedling' = 'сіянець'. c.brakes.s is m/f/x ('поставив/поставила'); x is passief ('встановлено'). 'sluipwesp' = 'оса-наїзник'; 'luchtraam' = 'кватирка в даху'.

## AI-nalezing van het gevoelige deel, alle hulptalen (22 november 2026)

De eigenaar koos (22 november): eerst het gevoelige deel nalezen, in alle 14 hulptalen. Dat zijn alle
tips van "Zo werkt het hier" (veiligheidsregels, wat je doet) en de onderwerpen Gezondheid, Ziekte, Loon,
Werk en contract, Regels en rechten, Uitbuiting herkennen, Verlof, Werk kwijt, Als het misgaat en
Veiligheid. Een fout hier kan iemand schaden. De Belgische regels (`be.*`, src/i18n/be/units/) vallen
buiten deze ronde: die komen later.

**Werkwijze, zoals in oktober.** Per taal één AI-lezer (Tigrinya in twee delen: het work-bestand en de
rest), met de Engelse bron en het Nederlands naast elke vertaling. A = verkeerde betekenis of gevaarlijk
onduidelijk, B = vorm, variant, "je/u", gender. Bij twijfel niets veranderen maar een vraag noteren. Elke
gelezen sleutel kreeg `// nagelezen AI 22 nov` achter de bestaande markering. Daarna las een tweede,
onafhankelijke AI-lezer elke wijziging opnieuw (zonder de redenen van de eerste te vertrouwen): 236 van
de 246 wijzigingen goed, 2 teruggedraaid, 6 nog verbeterd (hieronder per taal). Na elke taal: `tsc` en
de tests i18n, genderX en g4b3Tips in een schone kopie van de repo.

**Dit vervangt geen moedertaalspreker.** De vragen hieronder zijn voor hen; ze staan ook bovenaan de
nakijkpakketten (`npm run review:export`, docs/nakijken.md). Wat een AI terecht vond, zegt niets over
wat ze allebei over het hoofd zagen.

**Wat opviel over alle talen heen.**
- "Mag" werd vaak "kan" in veiligheids- en rechtenregels (bg, fr, uk, es, so). Dat is verbeterd waar het
  een verbod of een recht is; de twijfelgevallen staan als vraag.
- "Onder 18 is je maximum lager" las in drie talen als een keuze ("je mag minder werken"): ar, prs, pt
  verbeterd (A).
- c.mustmay.b: veel talen vervangen "In veel talen betekent ..." door een uitleg over de eigen taal. Dat
  is inhoudelijk juist en nuttig, maar wijkt af van het Engels: elke taal heeft er een vraag over.

| Taal | Sleutels | A | B | Na 2e lezing | Vragen | Vertrouwen |
|---|---|---|---|---|---|---|
| Arabisch (ar) | 1192 | 4 | 2 | alles goed | 6 | middel-hoog |
| Bulgaars (bg) | 1203 | 1 | 5 | 1 aangepast | 6 | middel-hoog |
| Duits (de) | 1166 | 0 | 5 | alles goed | 6 | hoog |
| Spaans (es) | 1165 | 0 | 27 | 1 aangepast | 7 | middel-hoog |
| Perzisch (Iran) (fa) | 1214 | 0 | 7 | alles goed | 5 | middel-hoog |
| Frans (fr) | 1173 | 0 | 12 | 1 aangepast | 9 | middel-hoog |
| Pools (pl) | 1216 | 0 | 19 | alles goed | 7 | middel-hoog |
| Dari (prs) | 1170 | 2 | 17 | alles goed | 8 | middel |
| Portugees (pt) | 1168 | 1 | 13 | alles goed | 7 | middel-hoog |
| Roemeens (ro) | 1206 | 1 | 19 | 1 aangepast | 9 | middel-hoog |
| Somalisch (so) | 2035 | 3 | 29 | 1 aangepast | 10 | middel |
| Tigrinya (ti) | 1391 | 4 | 38 | 1 aangepast | 19 | middel |
| Turks (tr) | 1140 | 2 | 10 | alles goed | 7 | middel-hoog |
| Oekraïens (uk) | 1215 | 0 | 25 | 1 aangepast | 7 | middel-hoog |

Somalisch stond niet in de ronde van oktober: dit was de eerste volledige controle. De sleutels van
Somalisch tellen ook de woorden en zinnen van de lessen, omdat die in dezelfde bestanden staan.


### Arabisch (ar)

Verkeerde betekenis (A), verbeterd:
- `c.health.b` (m): "Onder 18: maximum is lager" las als "je mag minder uren werken" (keuze i.p.v. grens); nu "je maximum aantal uren is lager".
- `c.health.b` (f): Zelfde als m: grens las als toestemming/keuze.
- `c.budget.b` (m): "Buy now, pay later" stond als gebiedende wijs ("Koop nu en betaal later") en las als advies; nu als zelfstandig naamwoord.
- `c.budget.b` (f): Zelfde als m (bovendien mannelijke gebiedende wijs in de f-vorm).

Vragen voor een moedertaalspreker:
- `c.greensafe.p / s.kids.2 / c.screw.p / c.food.p`: "Mag ik …?" is vertaald als "هل يمكنني …؟" (letterlijk 'kan ik'). In het Arabisch is dat de gewone beleefde vraag om toestemming, maar bij veiligheid (mag ik al in de kas werken, mag ik hier boren) is "هل يُسمح لي …؟" duidelijker. Overal gelijk trekken of laten?
- `c.health.b`: "You may work at most 12 hours" staat als "يمكنك أن تعمل 12 ساعة على الأكثر" ('je kunt maximaal'). Is dat sterk genoeg als wettelijke grens, of liever "لا يجوز أن تعمل أكثر من 12 ساعة"?
- `c.counting.b`: De vertaling voegt "كما في العربية" ('zoals in het Arabisch') toe bij 25 = vijfentwintig. Dat klopt en helpt, maar staat niet in het Engels. Houden?
- `c.illness.x`: Alleen een onpersoonlijke vorm: "المرض والرغبة في السفر إلى البلد الأصلي؟" ('ziekte en de wens om te reizen?') klinkt stijf. Is een directe vraag beter (dan wel met m/f-vorm)?
- `c.transfer.p`: "Bent u er klaar voor?" tegen een cliënt staat als "هل أنت جاهز؟" (mannelijk, informeel). Beter "هل حضرتك جاهز/جاهزة؟" of een neutrale vorm?
- `x-vormen algemeen (o.a. c.dates.w, c.signals.b, c.fillempty.s)`: In x-vormen staan soms nog "أنت" of het bezittelijk "ـك". Zonder klinkertekens is dat in schrift neutraal, maar uitgesproken (TTS) wordt het meestal mannelijk. Accepteren of verder herschrijven?

### Bulgaars (bg)

Verkeerde betekenis (A), verbeterd:
- `c.ask.w`: Extra zin toegevoegd die niet in het Engels/Nederlands staat ("knikken betekent hier ja/begrepen"): verwijderd.

Na de tweede lezing:
- `c.ask.w`: terug: de zin "Тук кимането значи „да“ или „разбрах“" is een bewuste toevoeging (in Bulgarije betekent knikken van oudsher "nee"; besluit 16 oktober)

Vragen voor een moedertaalspreker:
- `c.healthy.a`: "Работя само на трезва глава" voor "Ik werk niet onder invloed" (context: pillen/drugs): dekt "трезва глава" ook drugs, of beter "Не работя под въздействие на нищо"?
- `c.greensafe.b`: "гади ти се" (misselijk) voor EN "sick": klopt dat met het Nederlands, of bedoelt de tekst "je ziek/beroerd voelen" ("лошо ти е")?
- `c.outdoors.a.why`: "Идва буря" voor onweer: duidelijk genoeg, of "гръмотевична буря"?
- `c.shoptrouble.b`: "не заставай на вратата" voor "do not block the door": duidelijk, of beter "не препречвай вратата"?
- `c.carjob.w`: "сервизът не може просто така да прави" (kan niet) voor "may not": laten zo of "няма право"?
- `c.health.p`: x-vorm "Още чакам почивка" (ik wacht nog op pauze) voor "Ik heb nog geen pauze gehad": natuurlijk genoeg als neutrale vorm?

### Duits (de)

Geen verkeerde betekenis gevonden; 5 verbeteringen van vorm (B).

Vragen voor een moedertaalspreker:
- `c.healthy.a`: Engels 'I do not work under the influence'; Duits voegt 'von Drogen oder Alkohol' toe omdat 'unter dem Einfluss' alleen onaf klinkt. Goed zo, of korter ('Ich arbeite nicht berauscht')?
- `c.mustmay.b`: De zin 'In veel talen betekent "not must" "hoeft niet"' is bewust aangepast naar 'Auf Deutsch heißt "muss nicht" "hoeft niet"'. Klopt, en nuttig voor Duitstaligen; bevestigen dat die lokale aanpassing gewenst is.
- `c.ww.x`: 'dein WW' (onzijdig) voor de Nederlandse WW-uitkering: natuurlijk genoeg, of beter 'dein Arbeitslosengeld (WW)'?
- `c.wiring.p`: 'Welche Farbe hat die Erde?' kan los ook lezen als 'welke kleur heeft de aarde/grond'. In de les is het duidelijk; liever 'Welche Farbe hat der Schutzleiter (die Erde)?'
- `c.sowing.p`: 'Ich halte ihn am Blatt fest' verwijst naar Keimling/Steckling; als losse zin is 'ihn' onduidelijk. Laten zo of 'Ich halte die Pflanze am Blatt'?
- `c.road.a.why`: 'Noch eine Tour ist gefragt' is stroef; beter 'Gefragt nach noch einer Tour: ...'?

### Spaans (es)

Geen verkeerde betekenis gevonden; 27 verbeteringen van vorm (B).

Na de tweede lezing:
- `c.angles.b`: terug naar "escuadra" en "escuadra con transportador": dat zijn de woorden van de les zelf (w.geodriehoek, s.angles.2)

Vragen voor een moedertaalspreker:
- `c.mustmay.b`: Het Engels zegt 'In veel talen betekent "not must" "hoeft niet"'; het Spaans is aangepast naar 'En español, "no tienes que" significa "hoeft niet"'. Klopt die aanpassing en is ze duidelijk (en moet 'no debes' = 'mag niet' erbij)?
- `c.kids.b`: Is 'permiso por emergencia' (calamiteitenverlof) begrijpelijk, of is 'permiso por causa de fuerza mayor' / 'permiso urgente' beter? Ook in c.kids.o1, c.kids.w, s.kids.2.
- `c.police.b`: 'presentar una reclamación' voor bezwaar maken: goed genoeg, of liever 'recurso' / 'alegaciones' (Spanje) of iets dat ook in Latijns-Amerika werkt?
- `c.placement.a.why`: 'el convenio va primero' voor de POK: 'convenio' kan ook als cao (convenio colectivo) gelezen worden. Liever 'el convenio de prácticas'?
- `c.angles.b`: Ik veranderde 'escuadra con transportador' in 'escuadra de carpintero o cartabón'. Is 'cartabón' bekend buiten Spanje (anders 'escuadra triangular')?
- `c.food.p`: 'tirita' is Spanje; in Latijns-Amerika 'curita'. Erbij zetten, zoals bij taquilla/casillero? En 'buscapolos' (c.testing.b) is ook Spanje (LatAm: 'probador de voltaje').
- `c.jobends.b`: 'finiquito' voor eindafrekening is Spanje; in delen van Latijns-Amerika 'liquidación'. Tweede woord toevoegen?

### Perzisch (Iran) (fa)

Geen verkeerde betekenis gevonden; 7 verbeteringen van vorm (B).

Vragen voor een moedertaalspreker:
- `c.angles.b`: "set square" (tekendriehoek/winkelhaak) staat als گونیای نقاله‌دار (= winkelhaak met gradenboog). Is گونیای سه‌گوش of alleen گونیا beter?
- `c.testing.b`: "voltage tester" staat als فازمتر (spanningzoeker-schroevendraaier). Voor 'controleren dat er echt geen spanning is' is een tweepolige tester bedoeld: is فازمتر hier goed genoeg, of beter تستر ولتاژ?
- `c.mustmay.b`: De zin over 'in veel talen betekent not must = hoeft niet' is aangepast aan het Perzisch (نباید = mag niet, لازم نیست = hoeft niet). Inhoudelijk juist en nuttig; akkoord dat dit afwijkt van het Engels?
- `s.permit.3`: Oproepkracht als آنکال (من آنکال کار می‌کنم): begrijpt een Iraanse lezer dit, of liever نیروی کار آنکال / کارگر فراخوانی (vraag uit oktober staat nog open)?
- `c.explain.b`: Na Nederlandse zinnen tussen «» staat soms een extra punt («De band staat stil.».) en soms niet (c.order.b). Typografie gelijktrekken? (Niet aangepast i.v.m. zinstelling van de tip.)

### Frans (fr)

Geen verkeerde betekenis gevonden; 12 verbeteringen van vorm (B).

Na de tweede lezing:
- `c.power.b`: "peuvent faire ça" (kunnen) was nog "may"; nu "ont le droit de faire ça" in m, f en x

Vragen voor een moedertaalspreker:
- `c.feelwell.q`: 'Ça va, toi ?' klinkt als een gewone groet; NL 'Gaat het wel met je?' toont bezorgdheid. Beter 'Tout va bien pour toi ?' of 'Ça va vraiment ?'
- `c.boundaries.w`: 'un comportement non voulu' (zoals w.ongewenst) is begrijpelijk maar 'comportement indésirable' is de gangbare term. Beide aanpassen?
- `c.power.b`: 'Pas sûr que le courant soit coupé ? Alors il ne l’est pas.' Klopt, maar is 'Alors, considère qu’il ne l’est pas' duidelijker voor een veiligheidsregel?
- `c.healthy.a`: 'Je ne travaille pas sous l’effet de quoi que ce soit' is lang; is 'Je ne travaille pas sous influence' natuurlijker en duidelijk genoeg?
- `c.police.b`: bezwaar maken = 'faire une réclamation'. Is 'faire un recours' / 'contester la décision' duidelijker voor de lezer?
- `w.ploegendienst`: 'le travail posté' is de vakterm, maar kent een laaggeletterde lezer die? Eventueel 'le travail en équipes'.
- `c.signals / c.transfer`: cliënt in de zorg = 'résident' (verpleeghuis). Past dat ook voor thuiszorg, of liever 'la personne aidée' / 'le patient'?
- `c.mustmay.b`: De zin 'In many languages, “not must” means “hoeft niet”' is bewust vervangen door een uitleg voor het Frans ('tu ne dois pas' = mag niet). Inhoud klopt; graag bevestigen dat dit zo mag.
- `c.whereis.p (x)`: 'J’ai perdu mon chemin' voor x is neutraal maar wat formeel/vreemd; is 'Je ne trouve plus mon chemin' beter?

### Pools (pl)

Geen verkeerde betekenis gevonden; 19 verbeteringen van vorm (B).

Vragen voor een moedertaalspreker:
- `c.unsafe.w`: 'Pracodawca nie może cię za to ukarać': leest 'nie może' duidelijk als 'mag niet' (verbod), of beter 'nie wolno' zoals in c.accident.w?
- `c.kids.b`: 'urlop macierzyński' voor zwangerschapsverlof (pregnancy leave): goed genoeg, of beter 'urlop ciążowy' / 'urlop przed porodem'?
- `c.kids.s, c.kids.a, w.kinderopvang`: 'żłobek' voor kinderopvang: in Polen alleen tot 3 jaar. Breder 'opieka nad dziećmi' / 'przedszkole', of laten?
- `s.insurance.2`: 'Czy to jest refundowane?' voor 'Wordt dit vergoed?': natuurlijk bij de zorgverzekeraar, of beter 'Czy ubezpieczenie za to płaci?'?
- `c.health.p#x`: x-vorm 'Wciąż czekam na przerwę' ('ik wacht nog op mijn pauze') is iets anders dan 'ik heb nog geen pauze gehad'. Acceptabel als neutrale vorm?
- `c.carsafe.b`: 'otwórz drzwi warsztatu' voegt 'van de werkplaats' toe aan 'open the doors'. Klopt die lezing (niet de autodeuren)?
- `x-vormen met schuine streep (o.a. c.sick.p, c.body.p, c.phish.*, c.login.*, c.review.*)`: Veel x-vormen zijn nog 'sam / sama', 'chory / chora'. Bewust zo laten, of waar mogelijk neutraal herschrijven?

### Dari (prs)

Verkeerde betekenis (A), verbeterd:
- `c.health.b`: 'اجازه دارید کمتر te werken' las als keuze/toestemming; bedoeld is: je maximum aantal uren is lager
- `c.reachable.b`: کود = mest/kunstmest, niet 'code'; nu کد (zoals ui.unlockHint)

Vragen voor een moedertaalspreker:
- `c.mustmay.b`: De Engelse zin 'In veel talen betekent "niet moeten" hoeft niet' is in het Dari vervangen door een Dari-uitleg (نباید = mag niet, لازم نیست = hoeft niet). Klopt dat zo en is die aanpassing gewenst?
- `c.transfer.b`: Tillift (hoist) is in de zorgtips لیفت, terwijl lift in c.alarm.b لفت is en bij c.handling کرین زنجیری. Is لیفت voor een tillift duidelijk, of leest het als personenlift?
- `c.harvest.b`: Stukloon is 'مزد فی دانه' (per stuk), terwijl het per krat/rij/kilo gaat. Gangbare Afghaanse term, of beter 'مزد کارِ مقطوع / مزد به حساب مقدار'?
- `u.emergency`: 'Als het misgaat' is 'وقتی کدام حادثه رخ می‌دهد' (als er een ongeluk gebeurt). Te smal (ook brand/alarm), of beter 'وقتی کدام مشکل پیش می‌آید'?
- `c.putdown.p`: Zeg-het-zo-zinnen naar een collega staan soms in تو (c.putdown.p, c.onoff.p) en soms in شما (c.mayask.p, c.feelwell.p). Eén lijn kiezen?
- `c.shapes.b`: Vloer is op meerdere plekken فرش (ook 'tapijt'). Duidelijk genoeg op de bouw, of beter 'کف اتاق / زمین'?
- `c.workshop.b`: Voor veiligheidsmiddelen staat ایمنی (عینک ایمنی, بوت ایمنی), voor veiligheid in het algemeen مصئون/مصئونیت. Zo laten (vaste productnamen) of overal مصئون?
- `c.fillempty.o3`: 'Neem pauze' is 'تفریح کنید'; kan ook als 'vermaak je' gelezen worden (al eerder gevraagd). Beter 'وقت تفریح بگیرید / استراحت کنید'?

### Portugees (pt)

Verkeerde betekenis (A), verbeterd:
- `c.health.b`: 'podes trabalhar minder' las als keuze; het Engels zegt dat je maximum lager is (grens).

Vragen voor een moedertaalspreker:
- `c.kids.b`: 'licença de gravidez' voor zwangerschapsverlof: in Portugal zegt men eerder 'licença de maternidade' of 'licença parental inicial'. Wat is het begrijpelijkst?
- `c.mustmay.b`: De zin 'In many languages, "not must" means "hoeft niet"' is aangepast naar 'Em português, "não tens de" quer dizer "hoeft niet"'. Klopt dat en mag die aanpassing blijven?
- `c.angles.b`: 'esquadro com transferidor' voor de tekendriehoek (set square): is 'esquadro' of 'esquadro de desenho' gewoner op de bouw?
- `c.workorder.s`: 'pintar o quarto 3' voor 'kamer 3' bij schilderwerk: 'quarto' is slaapkamer; is 'a divisão 3' / 'a sala 3' beter? (Bij schoonmaak in een hotel, c.handover, past 'quarto' wel.)
- `c.metalwork.b`: Braam = 'rebarba: uma aresta afiada' (ook c.metalwork.a.why 'porque está afiada'). 'afiada' klinkt als geslepen mes; is 'cortante' natuurlijker?
- `c.greensafe.b`: Spuitmiddelen: nu 'químicos (spuitmiddelen)' in de tip en 'produtos químicos' in titel en uitleg, maar het losse woord w.spuitmiddelen zegt nog 'produtos fitofarmacêuticos'. Liever overal 'pesticidas'?
- `c.brakes.o2`: 'Tiras o carro logo a conduzir.' klinkt wat stroef; beter 'Sais logo com o carro.'?

### Roemeens (ro)

Verkeerde betekenis (A), verbeterd:
- `c.rounds.w`: las als 'Nee zeggen betekent dat je fout zat' (omgekeerde betekenis); nu duidelijk 'het melden is geen falen'

Na de tweede lezing:
- `c.healthy.w (x)`: "slaap is de veilige manier om niet in slaap te vallen"; nu "Să dormi destul e calea sigură ca să nu-ți fie somn în tură"

Vragen voor een moedertaalspreker:
- `c.mustmay.b`: Het Roemeens vervangt 'In veel talen betekent "not must" hoeft niet' door een eigen zin: 'In het Roemeens is "nu trebuie" een valkuil: hoeft niet = "nu e nevoie"'. Klopt dit en is het duidelijk? (bewuste aanpassing, niet gewijzigd)
- `c.transfer.b / c.transfer.s / c.transfer.o1 / c.transfer.o3 / c.transfer.a.why`: Tillift = 'liftul pentru pacienți', daarna kort 'liftul'. Begrijpt een Roemeense zorgmedewerker dit, of is 'lifterul' / 'dispozitivul de ridicare' gebruikelijker? 'liftul' alleen kan als 'de lift (elevator)' gelezen worden.
- `c.unsafe.o3 / c.site.o3 / c.understood.o3 / c.whereis.w (x)`: x-vorm gebruikt 'pe cont propriu' voor 'alleen/zelf'. In dezelfde lessen betekent 'pe cont propriu' ook 'zzp'er'. Verwarrend? Alternatief: 'fără ajutor' (zoals elders in x-vormen).
- `c.alarm.p (x)`: 'Sunt o persoană nouă aici' is neutraal maar wat stijf. Liever 'Abia am început aici' (zoals nu in c.names.p x)?
- `zg.lekker.w (f)`: De vrouwvorm zegt 'niet lekker' = 'puțin bolnav' (mannelijk). Als woordbetekenis aanvaardbaar, of 'puțin bolnavă' in de f-vorm? (Alleen x is aangepast.)
- `c.healthy.b / c.healthy.p (x)`: x-vorm nu 'o stare de tristețe' voor 'somber' (m/f: deprimat/deprimată). Is dit even sterk als 'somber/depressief', of klinkt het te licht voor iemand die hulp moet zoeken?
- `c.council.b`: 'În Țările de Jos' (officieel) naast 'Olanda' elders in het bestand. Voor een lezer die weinig leest liever overal 'Olanda'?
- `c.greensafe / c.greensafe.w`: Spuitmiddelen/sprays = 'pesticidele'. Niet alle middelen zijn pesticiden; is 'substanțele de stropit' of 'pesticidele' het gewone woord in de kas?
- `c.outdoors.a.why`: Thunder = 'Vine furtuna' (er komt storm). Liever 'Vine o furtună cu tunete' zodat het over onweer gaat?

### Somalisch (so)

Verkeerde betekenis (A), verbeterd:
- `c.contract.b`: Zin zei 'een contract van 6 maanden of korter is niet toegestaan'; bedoeld: proeftijd niet toegestaan in zo'n contract.
- `c.illness.x`: 'Halkaas ka bixi cinwaankaaga' leest als 'vertrek daar van je adres'; nu 'geef je adres daar'. Ook uitzendbureau/werkgever gelijk aan de rest van de app.
- `c.letters.b`: 'als je veel krijgt' suggereerde dat elke grote toeslag terug moet; bedoeld: meer dan waar je recht op hebt.

Na de tweede lezing:
- `c.ask.s`: "Ma fahmin" las alsof de leidinggevende het niet begreep; nu "Adigu ma fahmin"

Vragen voor een moedertaalspreker:
- `c.housing.b / c.housing.o2 / c.housing.w / c.budget.b`: Borg heet in c.housing.b 'lacagta dhigaalka (borg)', maar in o2 en w 'lacagta dammaanadda'; in c.budget.b is 'dammaanad' de garantie. Welk woord is voor een huurborg het gangbaarst, zodat het overal hetzelfde is en niet met garantie verward wordt?
- `c.agency.x / w.werkgever`: c.agency.x gebruikt 'shaqo-bixiye' voor werkgever, de rest van de app 'loo-shaqeeye'. Allebei goed? Moet het overal gelijk zijn?
- `c.leave.a / c.leave.p / c.extra.b`: Maanden: c.leave.a zegt 'Bisha Luulyo', c.leave.p en c.extra.b 'July', 'May', 'June'. Welke vorm lezen migranten het makkelijkst? Overal gelijk maken?
- `u.exploit / w.uitbuiting / c.warning`: Uitbuiting = 'ka faa'iidaysiga xun (dhiig-miirashada)'. Is dit duidelijk genoeg als woord voor arbeidsuitbuiting, of is er een gangbaarder term?
- `c.mustmay.b`: EN zegt 'In many languages, "not must" means "hoeft niet"'; de Somalische tekst gebruikt hier het Somalische 'khasab ma aha'. Klopt de uitleg zo voor een Somalische lezer, of moet het letterlijker?
- `c.doctor.a / c.doctor.s`: Hoge koorts is in c.doctor.a 'qandho kulul' en in c.doctor.s 'qandho sare'. Welke is natuurlijk, en klinkt geen van beide als een noodgeval (de les gaat over huisartsenpost i.p.v. 112)?
- `s.danger.1 / c.cleansafe.p / c.plaster.p / c.notyet.q`: Zinnen als 'dhulku waa qoyan yahay' en 'waa fudud tahay' combineren 'waa' met 'yahay/tahay'. Is dit natuurlijke spreektaal of moet het 'dhulku waa qoyan' / 'wuu qoyan yahay' zijn?
- `c.translate.s`: De Somalische situatie spreekt van een papier ('warqad tilmaamo'), EN alleen van 'safety instructions in Dutch'. Toevoeging laten staan of weghalen?
- `c.unsafe.b / c.site.b / c.road.b`: 'Waad joojin kartaa' voor 'you may stop (dangerous work)': leest dit voldoende als een recht ('je mag'), of beter 'waa laguu oggol yahay inaad joojiso'?
- `c.whereis.b / c.alarm.b / w.nooduitgang`: Nooduitgang is 'albaabka degdegga', in c.alarm.b 'albaabbada gurmadka', in c.whereis.b 'albaabbada laga baxo'. Eén vaste term kiezen?

### Tigrinya (ti)

Verkeerde betekenis (A), verbeterd:
- `c.email.p`: ፍቕርቲ = geliefde/liefste (romantisch); in een werkmail aan de leidinggevende is "Beste" = ክብርቲ (geachte/beste).
- `c.pests.b` (m): መሳርሕኻ leest als "je collega" (መሳርሕቲ); bedoeld is "je gereedschap" (መሳርሒታት).
- `c.pests.b` (f): Idem (gereedschap, niet collega); bovendien -ክን (jullie, vrouwelijk meervoud) i.p.v. -ኪን (jij, v.).
- `c.pests.b` (x): መሳርሕኹም leest als "jullie collega"; bedoeld is gereedschap.

Na de tweede lezing:
- `c.mychoice.s, c.feelwell.b en 6 andere tips (f)`: in de vrouwelijke vorm nog "-ክን" (mannelijk) in ኣየድልየክን/ኣይነበረክን; nu "-ኪን" in alle f-vormen (c.calm.b, c.backtowork.b, c.signals.b, c.shoptrouble.b, c.size.w, c.feelwell, c.feelwell.w)

Vragen voor een moedertaalspreker:
- `c.screw.p`: "ይፍቀደኒ ድዩ?" (mag ik?) staat 8 keer in work/ti.ts, elders in de app "ይፍቀደለይ". Is ይፍቀደኒ correct/natuurlijk, of overal ይፍቀደለይ?
- `c.line.o1`: "ናይ ህጹጽ መጠጠዊ ጠውቑ" voor "druk op de noodstop": is dit op de werkvloer meteen duidelijk als de rode noodstopknop?
- `c.garage.b`: "ቦኽቦኽ" voor "het putje/de afvoer" (geen olie in de afvoer): klopt dit woord? Elders staat ቦይ (c.oilchange) en ፍሳስ (c.tiletools).
- `c.carsafe.o1`: Gebiedende wijs met lijdend voorwerp "ጸውዓዮ" (haal hem) en "ድፍኣዮ" (c.carsafe.o2/o3, duw het): correct, of "ጸውዖ" / "ድፍኦ"?
- `c.client.o1`: "ኳሕኳሕ፡ ተጸበ" voor "Klop, wacht": is ኳሕኳሕ als gebiedende wijs natuurlijk, of beter "ማዕጾ ኳሕ ኣብል"?
- `c.kids.b`: m-vorm: "Zwanger? Je werkgever mag je niet ontslaan" is voor mannen omgezet naar de derde persoon ("Is een werkneemster zwanger? Haar werkgever mag haar niet ontslaan"). Natuurlijk en duidelijk?
- `c.mustmay.b`: EN: "In veel talen betekent 'niet moeten' 'hoeft niet'"; ti zegt specifiek "In het Tigrinya betekent «ግድን ኣይኮነን» 'hoeft niet'". Klopt die bewering voor het Tigrinya, en is deze aanpassing goed?
- `c.police.b`: Recht op een advocaat staat passief: "ጠበቓ ክሕተት ይከኣል" (er kan een advocaat gevraagd worden). Is "ጠበቓ ክትሓትት መሰል ኣለካ" (je hebt het recht) duidelijker voor een rechtentekst?
- `c.understood.w`: "ከም ድንጉይነት ኣይኮነን" voor "niet als traag": leest ድንጉይነት als "traag" of als "te laat"?
- `c.tiletools.b`: Vakwoorden: "ኣስናን ዘለዎ ማንካ" (lijmkam), "ማንካ ህንጻ" (troffel), "ኮላ ሸክላ" (tegellijm). Gebruiken Eritrese bouwvakkers deze woorden?
- `c.order.b`: "ኣብ ሓደ ምሉእ ሓሳብ" voor "in één zin": natuurlijk, of beter "ብሓደ ዓረፍተ ነገር"?
- `c.howto.p`: 'Wil je even kijken' (je) staat in de beleefde/meervoudsvorm (ክትርእዩለይ ትኽእሉ), net als c.mayask.p, terwijl c.explain.p en c.getfeedback.p de enkelvoudige vorm gebruiken. Eén lijn kiezen voor 'je' tegen een collega?
- `c.time`: Titel 'ብግዜ ማለት ቁሩብ ኣቐዲምኩም' (op tijd = een beetje vroeg): natuurlijk, of beter 'ቁሩብ ኣቐዲምካ ምብጻሕ' (een beetje vroeg aankomen)?
- `c.body.a.why`: 'ኣበይ ከም ዘቐንዝው': juiste vorm van 'waar het pijn doet'? (bijv. ኣበይ ከም ዝቐንዝወካ).
- `c.givefeedback.p`: 'ብተፕ' voor tape: gangbare spelling, of ቴፕ?
- `c.getfeedback.s`: Vrouwelijke ontkenning 'ኣይትፈልጢን' tegenover 'ኣይትፈልጥን': welke spelling is gangbaar in Eritrea?
- `c.mayask.p`: 'ይቕሬታ' hier en in c.clear.p, maar 'ይቕረታ' elders in hetzelfde bestand: één spelling kiezen?
- `c.alarm.s`: 'Bijna klaar met een order' is 'ሓደ ስራሕ' (een klus). Duidelijk genoeg in een magazijn, of 'ትእዛዝ' (order) zoals in c.picking.w?
- `c.whereis.b`: Mannelijke vorm schrijft ክትረክብ, vrouwelijke ክትረኽቢ (ኽ). Variant of moet het overal ኽ zijn?

### Turks (tr)

Verkeerde betekenis (A), verbeterd:
- `c.atmachine.b`: "kol" las als "arm"; mouw (losse kleding) als gevaar ging verloren.
- `c.finalcheck.w`: "hatta" leest als "zelfs"; "in de lijn" ging verloren.

Vragen voor een moedertaalspreker:
- `c.power`: Titel "Elektrik: asla öylece değil" is letterlijk en wat stroef. Natuurlijker, bv. "Elektrik: asla rastgele çalışma"?
- `c.testing.b`: "kontrol kalemi" voor spanningzoeker/voltagetester: begrijpt een Turkse elektricien dit zo, of liever "voltaj test cihazı"?
- `c.handling.b`: "caraskal" voor takel (hoist): gangbaar op de werkvloer, of beter "vinç" / "palanga"?
- `c.sowing.b`: "viyol" voor zaaitray: kent een niet-tuinder dit woord, of "fide tepsisi" erbij zetten?
- `c.greensafe.b`: "miden mi bulanıyor" voor "sick" (misselijk/onwel): klopt de bedoeling, of breder "kendini kötü mü hissediyorsun"?
- `c.mayask.p`: "Pardon, rahatsız ediyorum" (open vraag uit oktober: Pardon vs "Kusura bakma") nog steeds natuurlijk?
- `c.alarm.a`: Nu "iş arkadaşım henüz burada değil": duidelijk genoeg dat de collega nog binnen kan zijn (bij ontruiming)?

### Oekraïens (uk)

Geen verkeerde betekenis gevonden; 25 verbeteringen van vorm (B).

Na de tweede lezing:
- `c.inspect.p`: "Неправильних виробів більше" las als vergelijking; nu "Є ще неправильні вироби"

Vragen voor een moedertaalspreker:
- `c.carsafe.b, c.carsafe.w`: 'батарея з дуже сильним струмом' voor 'very high power': is 'з дуже високою напругою' (hoogspanning, oranje kabels) beter?
- `c.alarm.b`: 'лише навчання' voor een oefenalarm: duidelijk, of beter 'навчальна тривога'?
- `c.council.o3`: 'Без нідерландського паспорта ти не можеш голосувати': 'не можеш' of 'не маєш права'? (quizoptie, o1/o2 gebruiken ook 'можеш')
- `c.newjob.p`: 'Можна вказати ваші контакти для рекомендації?' voor 'May I give your name as a reference?': natuurlijk? (stond al open)
- `c.greensafe, c.greensafe.b/.s/.w`: 'засоби для обприскування' / 'хімікати' voor spuitmiddelen: begrijpelijk, of 'пестициди' / 'отрутохімікати'?
- `s.findwork.1`: 'податися на роботу': acceptabel, of 'подати заявку / резюме'? (stond al open)
- `c.delay.b`: 'не телефонуй із телефоном у руці' klinkt dubbel; beter 'не дзвони, тримаючи телефон у руці'?

## Vijf nieuwe onderwerpen (23 november 2026)

De twintig lessen van Schoonmaak 2, Horeca 2, Zorg 2, Winkel 2 en "Werken via een uitzendbureau" zijn met AI vertaald in alle 14 hulptalen. Elke regel heeft `// nieuw, nalezen`. Wat een moedertaalspreker het eerst moet nalezen, per taal:

### es
- facen = encarar; inlener = empresa usuaria; inhouding = descuento; pinapparaat = datáfono. c.observing.b "escribidlo juntos" (vosotros) nalezen.
### pt
- facen = arrumar a frente; inlener = empresa utilizadora; toiletborstel = piaçaba; "a copa" voor spoelkeuken én pantry: verwarrend?
### ro
- inlener = firma utilizatoare; facen = a aranja în față; afschrijven = a scoate din gestiune (te formeel?); overval = jaful armat.
### pl
- inlener = firma użytkownik; facen = frontować; uitzendbeding = klauzula agencyjna (omschrijving); huismeester = opiekun mieszkania.
### uk
- inlener = компанія-користувач; мийка = spoelkeuken én gootsteen; facen = робити фейсинг; huismeester = комендант.
### bg
- inlener = предприятие ползвател; drukplek = декубитус (medisch); derving = фирата.
### fr
- client = résident (zorg) / client(e) (thuiszorg); inlener = entreprise utilisatrice; facen = faire le facing; vochtlijst = fiche des boissons.
### ar
- inlener = الشركة المستخدِمة; x-vormen van lange tips stijf (c.homecare.b, c.hirer.b, c.agencyhome.b); c.shopclose.w door de lead aangepast naar "حياة الإنسان لا تُعوَّض".
### tr
- inlener = kullanıcı şirket; facen = rafı düzeltmek; pass bleef "pass"; afschrijven = kayıttan düşmek.
### fa
- inlener = شرکت به‌کارگیرنده; inhouding = کسر از حقوق (formeel?).
### prs
- inlener = کمپنی کارگیرنده; wastafel = دستشویی, toilet = تشناب.
### ti
- inlener = ተቐባሊ ትካል; fase = ደረጃ; inhouding = ቁርጸት; Italiaanse leenwoorden (ላቫቦ, ሽጎማኖ, ኮቦርታ, ካዝና); overval = ዝምቢ.
### so
- inlener = shirkadda kiraysata; inhouding = jaridda; tegoedbon = warqadda deynta ("deyn" kan als schuld gelezen worden); kluis khasnadda adag vs kassa khasnadda.
### de
- inlener = Entleiher; vaste kracht = Stammkraft; ontstopper = Pömpel; c.deductions.b inhoud checken.

## Basisonderwerpen naar vier lessen (23 november 2026)

De 26 nieuwe lessen van de basisonderwerpen (en de Belgische tweelingen van "Meedoen") zijn met AI vertaald in alle 14 hulptalen, elke regel met `// nieuw, nalezen`. Wat een moedertaalspreker het eerst moet nalezen:

### ro
- zwart werken = a lucra la negru; c.residence.q "expiră în curând" sterk genoeg?; trakteren = a face cinste.
### es
- c.special.b "¿Tu pareja ha tenido un bebé?"; drukte = la temporada alta; trakteren = invitar.
### pt
- zwart werken = trabalhar sem descontos; pensioen = a reforma; drukte = a época de muito trabalho.
### fr
- titre de séjour, matricule, relevé bancaire, gratification de stage; c.special.b "tu es le ou la partenaire" natuurlijk?
### ar
- تصريح الإقامة, العمل بالأسود; cijfers als cijfers ("خبرة 2 سنة", "لمدة 1 أسبوع") nalezen; x-vorm van c.special.b vrij.
### pl
- s.result.1 formeel (pan/pani); x-vormen met schuine streep ("chory / chora"); oogdouche = płuczka do oczu.
### uk
- x-vorm c.stagedays.a vrij vertaald; табельний номер; станція для промивання очей.
### bg
- s.result.1 "Работата е ваша!"; душ за очи; служебен номер.
### ti
- ፍቓድ መንበሪ, ደላላ, ጡረታ; zwart werken omschreven; enkele woordbetekenissen op -ካ.
### so
- verblijfsvergunning = sharciga deganaanshaha; pensioen = hawlgabka; zwart werken = shaqo madow.
### de
- "Agentur" in l.debt/c.debt/c.carpool tegenover "Zeitarbeitsfirma" elders; c.stagedays.b/c.stageend.b slotzin nalezen.
### tr
- oturma izni; kayıt dışı çalışmak; c.stagedays.b "Böyle olmuyor mu?"; s.special.2 oom = amca.
### fa
- اجازهٔ اقامت; کار سیاه کردن; c.stagedays.b "این‌طور نیست؟".
### prs
- کار غیر رسمی کردن; oogdouche = شاور چشم; lunchpauze = وقت نان چاشت.

## Veiligheid op het werk en de VOG (23 november 2026)

De vier lessen van "Veiligheid op het werk" en de VOG-les zijn met AI vertaald in alle 14 hulptalen, elke regel met `// nieuw, nalezen`. Let vooral op de vaktermen (de werkvergunning voor gevaarlijk werk tegenover de werkvergunning voor je papieren, de mangatwacht, de signaalgever) en op de bescheiden zin in de VCA-tip. Wat een moedertaalspreker het eerst moet nalezen:

### fr
- werkvergunning (veiligheid) = permis de travail sécurité; mangatwacht = surveillant extérieur; signaalgever = signaleur.
### ar
- تصريح سلامة العمل; mangatwacht = مراقب الفتحة; c.permitwork.w "يمكن أن يؤذي المنقذ أيضاً" sterk genoeg?
### pl
- pozwolenie na pracę niebezpieczną; mangatwacht = asekurujący przy włazie; x-vorm c.vog.s nalezen.
### uk
- наряд-допуск; спостерігач біля люка; c.permitwork.w "helpers" nalezen.
### bg
- нарядът-допуск; gebodsbord = задължителният знак (of предписващ знак?).
### ro
- autorizația de lucru; mangatwacht = supraveghetorul de la intrare (geen vaste term).
### es
- el permiso de seguridad; mangatwacht = el vigilante de entrada; signaalgever = el señalista.
### pt
- a licença de trabalho; mangatwacht = o vigia da entrada; signaalgever = o sinaleiro.
### tr
- iş güvenliği izni; mangatwacht = giriş gözcüsü; signaalgever = işaretçi; VOG = iyi hal belgesi.
### fa
- مجوز ایمنی کار; نگهبان دریچه; گواهی حسن رفتار.
### prs
- اجازه‌نامهٔ کار مصئون; نگهبان دهانه; تصدیق حسن سلوک.
### ti
- ናይ ድሕንነት ፍቓድ; mangatwacht ሓላዊ መእተዊ; vormen van de borden omschreven: nalezen.
### so
- brandblusser = qalabka dab-demiska; kraan = kireen; VOG = shahaadada dhaqan-wanaagga.
### de
- Erlaubnisschein; Sicherungsposten; Einweiser; VOG = das VOG (Führungszeugnis).

## Operator in de procesindustrie (23 november 2026)

De vier lessen van "Operator in de procesindustrie" zijn met AI vertaald in alle 14 hulptalen, elke regel met `// nieuw, nalezen`. Let vooral op de titel (procesindustrie heeft in veel talen geen vaste term) en de vloertermen (controlekamer, technische dienst, ploeg, volcontinu). Wat een moedertaalspreker het eerst moet nalezen:

### fr
- u.process = Opérateur dans l’industrie de process; resetten = réarmer; aflosser = la relève.
### ar
- u.process = مشغّل في مصانع الإنتاج المستمر (omschrijving); smeltoven فرن الصهر, kiln فرن الحرق.
### pl
- sterownia, dział utrzymania ruchu, obchód, brygada, w ruchu ciągłym.
### uk
- u.process = Оператор на безперервному виробництві; перезмінка (spreektaal).
### bg
- контролната зала, отделът по поддръжка; resetten = нулирам (of ресетвам).
### ro
- camera de comandă; volcontinu = non-stop, în flux continuu.
### es
- aflosser = el sustituto; kwartsstof = polvo de cuarzo (of polvo de sílice?).
### pt
- resetten = fazer reset, rearmar; volcontinu = em contínuo, 24 horas por dia.
### tr
- vardiya şefi, bakım bölümü, kontrol odası; "no sparks" kıvılcım olmaz / kıvılcım yok.
### fa
- صنایع فرایندی; kwartsstof گرد کوارتز / سیلیس.
### prs
- صنایع پروسس (geen vaste term); آمر نوبت کاری; بخش تخنیکی.
### ti
- u.process letterlijk; waarde = ቁጽሪ; stoom ስቲም; slot = ቁልፊ (ook sleutel).
### so
- u.process omschreven; te hoog = xad-dhaafay; controlekamer qolka kontaroolka.
### de
- titel "Operator" of "Anlagenfahrer"?; Leitwarte; anfahren (jargon).

## Acht nieuwe lessen (26 november 2026)

Schulden en hulp, belasting en toeslagen, discriminatie en intimidatie, de vakbond en de OR, oven/glas/keramiek, menghal en lab, de eerste weken en orderpicken: met AI vertaald in alle 14 hulptalen, elke regel met `// nieuw, nalezen`. Let vooral op de juridische termen (aanmaning, deurwaarder, betalingsregeling, ondernemingsraad) en de magazijntermen (reachtruck, orderpicker). Wat een moedertaalspreker het eerst moet nalezen:

### fr
- reachtruck = chariot à mât rétractable; aanmaning = dernier rappel; OR = conseil d'entreprise; glazuur = l'émail.
### ar
- reachtruck onvertaald; intimidatie = المضايقة; deurwaarder = المحضر القضائي; betalingsregeling = خطة التقسيط.
### es
- deurwaarder = agente judicial; OR = comité de empresa; melden = denunciar (te veel politie?).
### pt
- deurwaarder = agente de execução; OR = comissão de trabalhadores; c.union.s avonddiensten = turnos à noite (nacht?).
### ro
- somație de plată; executor judecătoresc; jaaropgave = adeverința anuală de venit?
### pl
- plan spłaty, ostateczne wezwanie do zapłaty, komornik; reachtruck = wózek wysokiego składowania.
### uk
- розстрочка; судовий виконавець; річтрак; OR = рада працівників.
### bg
- разсрочено плащане; съдебен изпълнител; ричтрак; intimidatie = тормоз и сплашване.
### tr
- OR = işletme konseyi (of çalışan konseyi?); icra memuru; son ihtar; ödeme planı.
### fa
- شورای کارکنان; مأمور اجرا; قسط‌بندی; recept = دستور ساخت.
### prs
- شورای کارمندان; afkeur = رد است, scherf = تکهٔ شکسته nalezen.
### de
- "vor dem 1.Mai" (zonder spatie, voor de zinssplitser); Schubmaststapler; Kommissionierer; Jahreslohnbescheinigung.
### so
- deurwaarder = deyn-ururiyaha sharciga; OR = golaha shaqaalaha; reachtruck onvertaald.
### ti
- ባይቶ ሰራሕተኛታት; ኣኻቢ ዕዳ ቤት ፍርዲ; stoffer en blik omschreven.

## Vier nieuwe lessen (27 november 2026)

Het functioneringsgesprek, een formulier invullen, de voicemail en de tandarts: met AI vertaald in alle 14 hulptalen, elke regel met `// nieuw, nalezen`. Wat een moedertaalspreker het eerst moet nalezen:

### ro
- functioneringsgesprek = discuția despre performanță; piep = semnalul sonor.
### es
- entrevista de desempeño; gebit = la dentadura (kan als kunstgebit gelezen worden).
### pt
- conversa sobre o desempenho; vulling = a obturação; gebit = os dentes.
### fr
- entretien annuel / entretien d'évaluation; voor gezien = pour prise de connaissance.
### ar
- محادثة الأداء / محادثة التقييم; voor gezien = للاطّلاع; "never" in x-vormen als lijdende vorm: even sterk?
### tr
- performans görüşmesi / değerlendirme görüşmesi; voor gezien = görüldü.
### fa
- بیمهٔ تکمیلی; گفت‌وگو دربارهٔ عملکرد; voor gezien = دیده شد.
### prs
- داکتر دندان; tandarts van dienst = داکتر دندان نوکریوال (nieuw woord); gratis = مفت.
### pl
- rozmowa okresowa / rozmowa oceniająca; voor gezien = do wiadomości.
### uk
- для ознайомлення; стоматолог; карієс.
### bg
- за запознаване; "Do you not agree?" = Не си на същото мнение? (losser).
### ti
- ሓኪም ስኒ; ነቓዕ ስኒ; መምልኢ ስኒ; ተወሳኺ መድሕን (nieuwe termen).
### so
- wada-hadalka shaqada / qiimaynta; daloolka, buuxinta iligga nalezen.
### de
- gaatje = das Loch im Zahn; voor gezien = zur Kenntnis genommen.

## AI-nalezing van alle overige teksten, alle hulptalen (28 november 2026)

De eigenaar: "Kijk alle vertalingen nog eens kritisch na." Op 22 november was het gevoelige deel al nagelezen; deze ronde las al het andere: elke regel met alleen `// nieuw, nalezen` (woorden, zinnen, gesprekjes, tips van de nieuwe onderwerpen van deze week, schermteksten, "Over", klanken …), samen ruim 68.000 regels.

**Werkwijze, zoals op 22 november.** Per taal één AI-lezer met het Engels en het Nederlands naast elke vertaling (lijst uit `npm run review:export`). A = verkeerde betekenis, een feit sterker of zwakker, de verkeerde persoon, een foute m/f/x-vorm of een verkeerd aantal zinnen; B = vorm, variant, term, "je/u". Bij twijfel niets veranderen maar een vraag noteren. Elke gelezen sleutel kreeg `// nagelezen AI 28 nov`, elke veranderde `// nieuw, nalezen (AI-correctie 28 nov 2026)`. Daarna las een tweede, onafhankelijke AI-lezer elke wijziging opnieuw: van de 522 wijzigingen 504 goed, 10 teruggezet, 8 nog verbeterd. Een laatste slag voerde de Belgische voorstellen door (211 be-sleutels), schreef 186 vormen met een schuine streep ("ziek / zieke") neutraal en trok in 339 sleutels het aantal zinnen gelijk met het Engels (meestal een punt binnen de aanhalingstekens, waardoor de app de zin niet splitste). Na afloop: `tsc` en alle tests groen.

**Dit vervangt geen moedertaalspreker.** De vragen hieronder zijn voor hen.

**Wat opviel over alle talen heen.**
- **"Mag" als "kan"** in rechten en regels, vooral in uk (має право), bg, fa en prs.
- **x-vormen met een schuine streep** ("болен / болна", "obrigado / obrigada") in plaats van een neutrale zin: in bijna alle talen met geslacht.
- **Waarom-regels in de verkeerde persoon** (3e persoon of lijdende vorm, terwijl het Engels "you" zegt): prs (57), uk, tr, de, ti.
- **"Nooit X" zonder ontkennend werkwoord** in veiligheidstips: ar (kon als "altijd" gelezen worden), so, ti.
- **Het aantal zinnen** in de tekst over gratis gebruik (`a.free.b`) klopte in bijna alle talen niet meer met het Engels.
- **Schermteksten in de verkeerde variant of vorm:** pt in Braziliaans Portugees, fa en prs met تو waar de app شما gebruikt.

| Taal | Rijen | A | B | Na 2e lezing | Vertrouwen |
|---|---|---|---|---|---|
| Arabisch (ar) | 5694 | 23 | 33 | 1 verbeterd | middel-hoog |
| Bulgaars (bg) | 4568 | 9 | 26 | 1 terug | middel-hoog |
| Dari (prs) | 4368 | 63 | 17 | alles goed | middel-hoog |
| Duits (de) | 4420 | 1 | 22 | 1 verbeterd | middel-hoog |
| Frans (fr) | 4477 | 3 | 8 | alles goed | hoog |
| Oekraïens (uk) | 4593 | 30 | 31 | 1 verbeterd | middel-hoog |
| Perzisch (Iran) (fa) | 4376 | 5 | 29 | alles goed | middel-hoog |
| Pools (pl) | 4600 | 9 | 19 | 1 verbeterd | hoog |
| Portugees (pt) | 4506 | 4 | 19 | alles goed | middel-hoog |
| Roemeens (ro) | 4514 | 6 | 17 | 2 terug | middel-hoog |
| Somalisch (so) | 5758 | 17 | 48 | 2 verbeterd | middel-hoog |
| Spaans (es) | 4499 | 16 | 41 | 6 terug, 1 verbeterd | hoog |
| Tigrinya (ti) | 6936 | 23 | 51 | 1 terug, 1 verbeterd | middel-hoog |
| Turks (tr) | 4401 | 6 | 22 | alles goed | hoog |

**Keuzes voor de eigenaar.**
- **Verdiepingen in het Oekraïens (en Bulgaars):** daar is de begane grond de 1e verdieping. `s.rounds.1` zegt nu "tweede" (getal zoals het Engels); een Oekraïner kan dat één verdieping te laag begrijpen. De uitleg staat bij `w.verdieping`.
- **De Belgische slotregel over uitbuiting** heeft geen neutrale x-vorm (`be.closing.abuse.nl`), daarom eindigen de x-vormen van die tips in ar en ti mannelijk.
- **Duits "1.Mai" zonder spatie:** met spatie knipt de zinssplitser de zin in tweeën.

### Arabisch (ar)

- ar: 5694 rijen, 23 A, 33 B, vertrouwen middel-hoog. Details: scratchpad/ar28/notes.txt.
- A: c.safetysigns.s x "contant" toegevoegd; zinsaantal bij citaten (c.dosing.s, c.bill.s) en a.free.b; x gelijk aan m (c.delay.q, ui.geluktAsk); x leesbaar als mannelijke gebiedende wijs (s.fastening.1, s.mowing.1, s.linecleaning.2 → lijdende vorm); ui.speakBrave3 las als "je mag het niet perfect zeggen"; "nooit X" zonder ontkenning in veiligheidstips (c.hedge.b, c.litter.b, c.repairs.b, c.closing.b, c.evacuation.b, c.cutting.b, c.binlorry.b, c.mealtime.b, c.kiln.b) en titels (c.repairs, c.reversing, c.grouprules) → «وليس أبداً» / «ممنوع».
- B: لُبس i.p.v. لبس (13); klinkertekens om masdar en gebiedende wijs te onderscheiden (11); telegrafische x-vormen; زيارة → ضيف.
- BE-voorstellen: be.c.illness.p x; zinsaantal (Latijnse kleine letter aan zinsbegin, punt buiten «») in be.c.jobends.w, be.c.police.w, be.c.housing.s, be.c.extra.s, be.c.illness.s, be.c.mychoice.s, be.c.review.s, be.c.plain.b, be.c.letters.s, be.c.contract.w x, be.c.backtowork.s x; be.c.join x تعلُّم.
- Vragen: abuse-slotregel in x mannelijk (geen x-variant in BE); masdar-stijl leesbaar?; mannelijke vormen in vaste UI-teksten; الطاهي of الشيف.

### Bulgaars (bg)

- bg: 4568 rijen, 9 A, 26 B, vertrouwen middel-hoog.
- A: a.free.b zinsaantal; s.sick.1 en s.clear.2 x zonder schuine streep ("Днес се разболях"); ui.speakBrave2 neutraal; c.discrimination.a.why ("you" weggevallen); "mag" i.p.v. "kan" in s.discrimination.3, c.discrimination.b, s.council.1, kjn.u.society.1.
- B: mannelijke vormen in gewone teksten neutraal ("представи се"); gelaatsscherm = щит за лице; rolluik ≠ rolmaat; overvaller = обирджия; c.wound.b "(BHV’er)" weggelaten (geldt ook in België).
- BE-voorstellen: schuine strepen m/f neutraal herschrijven in be.c.housing.p, be.c.payslip.s, be.c.leave.b, be.c.illness.b, be.c.ww.b, be.c.jobends.b, be.c.mychoice.s/.o2, be.c.feelwell.s, be.c.review.b/.o2, be.c.login.o1/.w; be.w.zzper en be.s.permit.2 "самостоятелно заето лице"; be.s.council.2 en be.c.council.p "Имам ли право".
- Vragen: huismeester (домакинът?); verdieping (NL 1e = BG 2e etage); namen Latijns of Cyrillisch; "Разболях се" natuurlijk?; дванайсет/дванадесет.

### Dari (prs)

- prs: 4368 rijen, 63 A, 17 B, vertrouwen middel-hoog.
- A: 57 why-regels in de 3e persoon of lijdende vorm, terwijl het Engels "you" zegt → "u" (شما); c.visitors.w betekenis omgedraaid; c.knives.b en a.free.b zinsaantal; ui.keptNofM getal; c.debt.b "mag"; s.siteday.3 "kan struikelen" i.p.v. "zult".
- B: UI-aanspreekvorm شما; termen gelijk (کثافات, طعام‌خانه, دکان, کپسول آتش‌خاموش‌کن, تیلفون, تفریح); "loose" ≠ wijd; c.mealtime.b "mogen niet".
- BE-voorstellen: be.c.sick.w "regel" ≠ "wet"; be.c.kids.b "mag niet"; be.c.letters.o2; be.c.extra.o3 getal; be.c.neighbours.b term; zinsaantal (punt buiten «», Latijnse kleine letter aan zinsbegin) in be.c.findwork.s, be.c.contract.s, be.c.review.s, be.c.plain.b, be.c.jobends.w, be.c.boundaries.w.
- Vragen: دراز voor "la"; فرش voor "vloer"; jij/u tussen collega's; مراجع; پمپرز of پوشک; تفریح voor werkpauze.

### Duits (de)

- de: 4420 rijen, 1 A, 22 B, vertrouwen middel-hoog.
- A: c.homecare.o3 "Kling" (klinken) → "Klingel" (aanbellen).
- B: Agentur → Zeitarbeitsfirma (l.debt, c.debt, c.carpool); "man" → "du" waar het Engels "you" zegt; minder literair (Merk dir, wird abgeschaltet); kleine grammatica.
- BE-voorstellen: be.c.contract.o3 "gearbeitet hast"; be.c.jobends.w natuurlijker; be.s.council.1 "durch"; be.w.wijkagent "der Polizist deines Viertels"; be.c.police.w "Du antwortest"; be.c.review.b/.p natuurlijker.
- Vragen: "das" of "die VOG"; Partner/Partnerin in c.special.b; "1.Mai" zonder spatie; Zeitarbeitsfirma ook voor een privé-bemiddelaar?

### Frans (fr)

- fr: 4477 rijen, 3 A, 8 B, vertrouwen hoog.
- A: s.firstweeks.2 "je suis Sara" (= ik ben Sara) → j'accompagne Sara; a.free.b en c.wood.w zinsaantal.
- B: ui.speakBrave2 neutraal; coach; l'appli n'a pas l'autorisation; w.agressie = l'agressivité; w.wegblijven = rester absent; a.culture.b "je" (ik) vs "tu".
- BE-voorstellen: be.c.review.o2 x "sans aide"; be.c.details.w "faire relire"; be.c.nextstep.b "Adulte" (geen 18); mutuelle/mutualité gelijktrekken (voorstel: mutuelle).
- Vragen: passage piéton = zebrapad → allée piétonne?; ~18 oude x-vormen met schuine streep; intimidation of harcèlement; noix vs fruits à coque; résident/client.

### Oekraïens (uk)

- uk: 4593 rijen, 30 A, 31 B, vertrouwen middel-hoog. Details: scratchpad/uk28/fixes.tsv, be.tsv.
- A: "mag" als "kan" (можна → має право) in c.forms.b/.w, c.deductions.b, c.union.b, c.residence.b, c.debt.b, c.discrimination.b, s.discrimination.3, c.safetysigns.b; verkeerde persoon in why-regels (8); x-vormen met schuine streep (5); c.report.b x onzin; zinsaantal c.knives.b, c.closing.s, c.body.s x; c.phases.q opdracht ≠ taak; s.rounds.1 verdieping 3 → 2 (zoals het Engels).
- B: zinnen zonder persoon/werkwoord; "мусить могти"; Доброго ранку; піддон; давиться (stikt nog niet).
- BE-voorstellen: "не може" → "не має права" in be.c.findwork.b, be.c.agency.b, be.c.housing.b, be.c.kids.b, be.c.illness.b, be.c.newjob.w, be.c.boundaries.b; be.c.police.w persoon; x-schuine strepen be.c.login.b/.o1/.w, be.c.review.b/.o2; be.c.council.p; be.c.extra.o3 "13-та"; be.c.ww.o2; be.c.mychoice.o2; meer "/"-vormen in gewone be-strings.
- Vragen: verdieping (UA telt anders); c.wound.b "(BHV’er)" weghalen?; довідка про несудимість voor VOG.

### Perzisch (Iran) (fa)

- fa: 4376 rijen, 5 A, 29 B, vertrouwen middel-hoog. Details: scratchpad/fa28/fixes.jsonl.
- A: c.knives.b en a.free.b zinsaantal; c.deductions.b en c.debt.b "mag" (recht) i.p.v. "kan"; c.visitors.w betekenis omgedraaid.
- B: UI-aanspreekvorm شما gelijk (13 teksten met تو); je/u zoals het Nederlands; postvak = قفسهٔ نامه; inbraakalarm = دزدگیر; opties beschrijvend.
- BE-voorstellen: zinsaantal (punt buiten », Latijnse kleine letter aan zinsbegin) in be.c.findwork.s, be.c.contract.s, be.c.housing.s, be.c.extra.s/.b, be.c.plain.b, be.c.review.s, be.c.mychoice.s, be.c.insurance.b, be.c.jobends.w, be.c.boundaries.w, be.c.placement.s; be.c.sick.w mag/mag niet; be.c.neighbours.q je-vorm; opties gebiedend vs beschrijvend.
- Vragen: w.mensenhandel "سکس" te grof?; afkeurbak twee termen; babyfoon; c.closing.s vraagteken buiten de aanhalingstekens.

### Pools (pl)

- pl: 4600 rijen, 9 A, 19 B, vertrouwen hoog.
- A: acht x-vormen met schuine streep neutraal (s.dates.3, s.sick.1, s.clear.2, s.clock.2, s.unwell.3, s.measures.3, s.stagedays.1, s.grouprules.1); c.binlorry.b veiligheidsinstructie las alsof je alleen met toestemming in de cabine mag.
- B: natuurlijker Pools; "Ik zit ergens mee" = Coś mnie martwi; w.opwachten = przywitać; persoon terug ("zaraz sprawdzisz"); pojemnik na braki.
- BE-voorstellen: schuine strepen in be.c.illness.p, be.c.review.b/.o2, be.c.login.o1/.w, be.c.payslip.b/.p, be.c.letters.p, be.c.leave.b, be.c.ww.b, be.c.jobends.b, be.c.mychoice.s/.o2.
- Buiten de opdracht (al nagelezen): x met schuine streep in c.notyet.p, c.sick.p, c.clock.p, c.scams.p, c.aifake.p, s.body.3, c.body.p, p.hurt.
- Vragen: intimidatie = zastraszanie / nękanie?; "Choruję" natuurlijk?; pan/pani of pan / pani.

### Portugees (pt)

- pt: 4506 rijen, 4 A, 19 B, vertrouwen middel-hoog.
- A: a.free.b zinsaantal; x-vormen zonder "obrigado / obrigada" (s.getfeedback.1, c.budget.a, c.taxes.a → "Agradeço").
- B: UI-blok in Braziliaans Portugees/"você" → Europees (speakBrave, reasonTitle …); carrinho de mão (kruiwagen) → carrinho de carga; termen a termo / sem termo; je-vorm; neutraal i.p.v. mannelijk.
- BE-voorstellen: be.c.nextstep.o1-3 en be.c.placement.o1/o2 in tegenwoordige tijd; be.c.review.o2 x "sem ajuda"; mutualidade de saúde / caixa de saúde gelijktrekken.
- Nog te doen (door de lead): s.mistakes.3 en c.mistakes.a x-vorm "obrigado / obrigada".
- Vragen: "Só metas / Só trabalhes …" correct EP?; "Agradeço" natuurlijk?; onpersoonlijke .why-regels.

### Roemeens (ro)

- ro: 4514 rijen (+12 regelHulp), 6 A, 17 B, vertrouwen middel-hoog.
- A: s.clear.2 en kjn.u.time.2 x-vorm zonder schuine streep; a.free.b en c.boundaries.a.why zinsaantal; c.vacancy.b "bijna alles" → "het grootste deel"; regelHulp VOG ≠ strafblad (certificatul de bună conduită).
- B: consistente termen (șeful, olandeză, Olanda, extinctorul, filtrul sanitar); stiloul injector cu adrenalină; adâncitura; natuurlijker zinnen; neutraal zonder singur.
- BE-voorstellen: be.c.illness.p/.s/.o1, be.c.review.o2, be.c.login.o1/.w (x zonder schuine streep); be.c.aiprivate.b slotzin volgens vaste regel; be.s.health.3 "inspecția muncii".
- Vragen: "Se întreabă dacă…" of "Te întreabă…"; babyfoon; lista de picking; Țările de Jos → overal Olanda?; deuk lovitură/adâncitură.

### Somalisch (so)

- so: 5758 rijen (alles), 17 A, 48 B, vertrouwen middel-hoog.
- A: c.wound.a "ga liggen" → "laat hem liggen"; voorschot horumarin (ontwikkeling) → horudhac; vloer dabaq (verdieping) → dhulka/sagxadda; luier verschonen las als "Sem vervangen"; tegoedbon "schuldbriefje" → warqadda dukaanka; c.playtime.s "één klein kind" → "er ontbreekt één kind"; "nooit …" zonder ontkennend werkwoord in veiligheidszinnen (c.repairs.b, c.evacuation.b, c.binlorry.b); kjn.u.garage.2 "moet" ontbrak.
- B: tikfouten (dansan → demsan …), grammatica, termen gelijk (aqalka dhirta, warqadda mushaharka, Af-Holandiis …), regel steviger in c.substances.w.
- BE-voorstellen: be.c.agency.w "waajib" (must); be.c.accident.w "kugu"; be.c.neighbours.p "guriga ku xiga"; be.c.je.s "haweeney" i.p.v. "naag".
- Nog te doen: c.upkeep.b "dansan" → "demsan" (al nagelezen).
- Vragen: "naag" in ui.genderWoman respectvol genoeg of "haweeney"?; maandnamen; saxiix/saxeex.

### Spaans (es)

- es: 4499 rijen, 16 A, 41 B, vertrouwen hoog. Details: scratchpad/es28/log.json, fixes.py.
- A: c.inspection.a "kan niet horen" → "mag niet horen"; x-vormen met schuine streep (s.sick.1, s.clear.2, s.unwell.3, s.stagedays.1, kjn.u.time.2 "me encuentro mal"; c.arrive.a; s.plain.2; s.grouprules.1); zinsaantal bij citaten `.” ¿Qué` → `”. ¿Qué` (7 situaties).
- B: Latijns-Amerikaanse woorden → Spanje (computadora → ordenador …); subjuntivo; termen gelijk; mannelijke vormen neutraal; onnatuurlijk Spaans.
- BE-voorstellen: be.c.aiprivate.b slotzin; be.c.findwork.s, be.c.extra.s, be.c.illness.s interpunctie; be.c.illness.p/.s/.o1 en be.c.review.o2 x; be.s.health.3 "ante"; be.w.inchecken/uitchecken zonder "boleto"; be.w.waarderen; be.c.nextstep.o1-3 en be.c.placement.o1-2 tegenwoordige tijd.
- Buiten de opdracht (al nagelezen): zinsaantal bij citaten in c.mustmay.s, c.greensafe.s, c.mayask.b, c.counting.s, c.clear.s, c.newcolleague.s, c.testing.s, c.tyres.s; be.c.placement.b slotzin; x-schuine strepen in c.alarm.p, c.sick.p, s.illness.1, c.backtowork.q, s.healthy.1, c.howto.s, c.boundaries.s, c.healthy.b/.p, c.placement.b, c.review.o2, ui.fact3; computadora in w.computer, c.aiplan.b, ui.fact3.
- Vragen: "me encuentro mal" of "estoy de baja"; encarar; concejo municipal; pluma de adrenalina; el cao.

### Tigrinya (ti)

- ti: 6936 rijen (alles), 23 A, 51 B, vertrouwen middel-hoog.
- A: f-vormen met mannelijk werkwoord (9: c.payparts.s/.o3, c.vog.b, c.residence.b, c.callhelp.b, c.roster.b/.s, c.leavesite.s, ui.toetsNotSure); c.carpool.a.why persoon; c.checklist.o2 "vaak" → "waarschijnlijk"; zinsaantal c.dosing.s, c.bill.s, c.observing.b, a.free.b (ontbrekend stuk toegevoegd); c.liftaids.b "niet kijken" → "niet bukken"; mannelijke vormen in gewone UI-teksten → neutraal meervoud; ui.klankHint ontbrak; w.parkeerplaats "verpakking van een auto" → parkeerplaats.
- B: waarom-regels onpersoonlijk zoals de rest (18); "nooit X" met ፈጺሙ ኣይኮነን (9 tips + titels); vormen en typo's; Amhaars → Tigrinya; vapour = ህፋው.
- BE-voorstellen: be.c.housing.s en be.c.extra.s zinsaantal; be.c.feelwell.b f typo; be.closing.abuse.nl x-vorm toevoegen (en dan de x-slotregel van c.deductions.b, c.agencyhome.b, c.latepay.b, c.discrimination.b, c.debt.b, c.inspection.b); be.c.placement.o1 term.
- Vragen: "X ግን ፈጺሙ" of "ፈጺሙ ኣይኮነን"; ተሰይሩ/ተሰቢሩ; mannelijk "je" in woordglossen; ክረምቲ of ሓጋይ.

### Turks (tr)

- tr: 4401 rijen, 6 A, 22 B, vertrouwen hoog.
- A: c.roster.s (las als verbod), c.unwell.a.why (vraag i.p.v. beschrijving), c.repairs.q (vraagpartikel), a.story.b en a.free.b (zinsaantal), c.shoplifting.w (grammatica).
- B: waarom-regels als gewone zin (9), je/u zoals het Nederlands, Hollandaca, hatalı ürün kutusu, beoordelingsgesprek = değerlendirir.
- BE-voorstellen: be.c.neighbours.q "ben yeni komşunum"; be.c.review.b/.s/.w "mentor" i.p.v. "eğitmen".
- Vragen: danışan vs bakımını yaptığın kişi; bone of saç filesi; "Elimi kestim" neutraler?; «» of “”.

## Wat is er gebeurd? (4 december 2026)

Vier lessen over de verleden tijd. Let vooral op: de uitleg bij de klaar-vormen ("gedaan: done (from doen)") moet voor een A2-leerder helder zijn, en de neutrale x-vorm moet natuurlijk klinken.
### ar
- Voltooide deelwoorden (w.*) zijn vertaald als Arabische verleden tijd (3e pers. m., bv. نظّف): nagaan of dat duidelijk genoeg is.
- Neutrale x-vorm voor 'ik was ziek': كنتُ أعاني من المرض; controleren of dat natuurlijk klinkt.
- m/f van vragen in de verleden tijd (انتهيتَ/انتهيتِ, كنتَ/كنتِ) verschillen alleen door de klinkertekens.
### bg
- Ik-zinnen staan waar mogelijk in de aorist (Почистих, Проверих), die genderneutraal is; alleen „nog niet gedaan” en „ik was ziek” hebben m/f/x. Controleer of de aorist hier natuurlijk is voor een voltooide handeling.
- x-variant „Бях в болничен” (ik had ziekteverlof) voor „ik was ziek”: controleer of dit natuurlijk en correct is.
- Glossen van deelwoorden mengen -но-vormen (направено) en л-participia (работил, чакал); controleer de duidelijkheid.
### de
- 'Heute war viel los' voor 'Het was druk vandaag' en 'Die Maschine ist stehen geblieben' voor 'De machine is gestopt': natuurlijk?
- Tiptitel c.yesterday: 'Einen Tag nicht da gewesen? Frag, was du verpasst hast' – kort genoeg en duidelijk?
### es
- Neutrale x-vorm voor 'ziek zijn' is 'no me encontraba bien' (zoals in kjn.u.time.2): klopt dat als vertaling van 'Ik was ziek'?
- Perfecto ('he limpiado') voor 'heb ... gedaan', pretérito ('envié', 'llamé') bij 'gisteren / geleden': natuurlijk Spaans (Spanje)?
- 'Hoy ha habido mucho trabajo' voor 'Het was druk vandaag': goed register?
### fa
- Voltooide deelwoorden (w.*) zijn vertaald met het Perzische voltooid deelwoord (bv. تمیز کرده): nagaan of dat duidelijk is voor A2.
- 'kantine' vertaald als غذاخوری en 'levering' als محموله: controleren of dat gangbare woorden op de werkvloer zijn.
### fr
- Alleen 'Je suis allé(e) chez le médecin' (s.yesterday.2, w.geweest) is gendered; x = 'J’ai vu le médecin'. Goed zo?
- Nederlandse citaten tussen « » zoals in c.checklist.b; in c.donetoday.b staat een korte uitleg erbij (« nog niet » (pas encore)), zoals « klaar » (fini). Consequent genoeg?
- 'On s’est aidés les uns les autres': mannelijk meervoud als standaard voor een gemengde groep, akkoord?
### pl
- Glossen van voltooide deelwoorden: mix van deelwoord (zrobione, posprzątane) en 3e persoon verleden tijd (pracował, czekał) waar geen deelwoord bestaat; controleer of dit consistent en duidelijk genoeg is.
- x-varianten zoals „Dopadła mnie choroba” (Ik was ziek) en „Zgłoszenie poszło od razu” controleren op natuurlijkheid.
- „schoonmaken” vertaald als „umyć” (korytarz umyty); controleer of „posprzątać” beter past.
### prs
- Dari woordkeuze nalezen: شکستاندم (ik heb gebroken), طعام‌خانه (kantine), بار (levering), راستکار (eerlijk).
- Voltooide deelwoorden (w.*) zijn vertaald met het voltooid deelwoord (bv. پاک کرده): nagaan of dat duidelijk is voor A2.
### pt
- Europees Portugees; geen genusvormen nodig ('Estive doente', 'Fui ao médico' zijn neutraal). In c.happened.w 'mostras a tua honestidade' gekozen om 'honesto/honesta' te vermijden: natuurlijk genoeg?
- 'Hoje houve muito trabalho' voor 'Het was druk vandaag' en 'Avisei logo' voor 'Ik heb het meteen gemeld': passend?
### ro
- Perfect compus (am făcut) is genderneutraal; alleen „ik was ziek” (bolnav/bolnavă) en „was je ziek of vrij” hebben m/f/x. Controleer of er geen gegenderde vorm gemist is.
- „machine” is vertaald als „mașina” (zoals in c.leavesite); controleer of „utilajul” duidelijker is.
- x-variant „Mi-a fost rău” voor „ik was ziek”: controleer of dit natuurlijk is.
### so
- De verleden-tijdvormen in de w.-glossen (sameeyay, habeeyay, jebiyay/jabay, ahaa/joogay) nalezen: is dit de duidelijkste vorm voor A2-leerders?
- Woordkeus nalezen: makhaayadda shaqada (kantine), musqulaha (wc's), alaab la keenayay (levering), si kama' ah (per ongeluk).
- c.howwasit.s: 'ma shaqayn kari waysay' (kon niet werken) nalezen op natuurlijkheid.
### ti
- Verleden-tijdvormen in de w.-glossen (ገይሩ, ጸራሪዩ, ኣጽሪዩ, ሰቢሩ, ደዊሉ e.d.) staan als 3e persoon gerundief; graag nalezen of dit voor A2-leerders de juiste vorm is.
- Woordkeus nalezen: ካርቶን (doos), መኪና ጽዕነት (vrachtwagen), ኣቑሑ (levering) en ሓሚመ ነይረ (bewust genderneutraal i.p.v. ሕሙም/ሕምምቲ).
- x-vormen (beleefd meervoud) in c.*.b en c.*.o* nalezen, vooral ኣጽርይዎ, ዝሰራሕኩሞ ስርሑ en ኣይረኸብኩምሉን.
### tr
- Voltooide deelwoorden (w.*) vertaald als verleden tijd plus -mış-vorm (bv. temizledi, temizlenmiş): nagaan of dat helder is.
- Nederlandse citaten met Turks achtervoegsel (“ja”dan) nalezen op natuurlijkheid.
### uk
- Glossen van voltooide deelwoorden: onpersoonlijke vormen op -но (зроблено, прибрано) en 3e persoon verleden tijd (працював, чекав) waar dat beter past; controleer of dit duidelijk is.
- x-varianten bij „ik was ziek” gebruiken „Мені було погано” (ik voelde me slecht); controleer of dat ziek zijn goed genoeg dekt.
- Titel c.yesterday: „Wat heb ik gemist?” is genderneutraal weergegeven als „що було без тебе”; controleer natuurlijkheid.

## Waarom? Een reden geven (4 december 2026)

Vier lessen over want, omdat, daarom en zodat. Let vooral op: de korte glossen van de verbindingswoorden moeten want en waarom duidelijk uit elkaar houden, en de neutrale x-vorm moet natuurlijk klinken. In fa, prs, ti en ar staat soms een extra punt of een korte uitleg na een Nederlands citaat (zodat de app de zinnen goed telt): nagaan of dat leesbaar is.
### ar
- Dutch citaten in de tips hebben een Arabische glosse tussen haakjes gekregen (nodig voor de zinsplitsing); nalezen of die glossen natuurlijk zijn.
- Woordkeus nalezen: مخروط التحذير (pion), سترة عاكسة (hesje), يتأخّر في الاستيقاظ من النوم (zich verslapen), إطار مثقوب (lekke band).
- x-vormen (masdar/onpersoonlijk) in c.because.b, c.safereason.b en c.askwhy.b nalezen op natuurlijkheid.
### bg
- Controleer of 'спуканата гума' en 'масло' (olie uit een machine) de gangbare woorden zijn.
- De x-vormen ('какво е направено', 'вече е изметено', 'Нямам никакви сили') zijn onpersoonlijk: klinken ze natuurlijk?
### de
- „Hütchen“ voor pion: zelfde woord als w.pion; in c.safereason.q evt. „Leitkegel“.
- w.want = „denn“ (nevenschikkend, zoals want); controleer of dat voor leerders duidelijk genoeg is.
### es
- Controleer 'Se me han pegado las sábanas' als neutrale vorm van 'Me he quedado dormido/a' (s.because.2): klinkt dat natuurlijk genoeg?
- 'Tengo mucho cansancio' (x van s.thatswhy.3) is wat formeel/regionaal; is er een betere neutrale vorm?
- s.safereason.3: 'entre dos' gekozen i.p.v. 'juntos/juntas' om geslacht te vermijden; klopt dat?
### fa
- Na Nederlandse citaten die met . of ? eindigen staat een extra punt na » (bv. «…band.». en «…uur.».) voor de zinsteller; graag nakijken of dat leesbaar is.
- w.zodat „تا، برای اینکه“ en w.want „چون، زیرا“: kort genoeg en juist?
### fr
- s.because.2: 'J’ai dormi trop longtemps' gekozen i.p.v. 'Je me suis réveillé(e) trop tard' om geslacht te vermijden; klopt de toon?
- s.thatswhy.3: neutrale vorm 'Je n’ai plus d’énergie' voor 'Je suis très fatigué(e)'; natuurlijk genoeg?
- w.afzetten: 'fermer, baliser' — controleer of dit de betekenis 'een plek afzetten met lint/hek' goed dekt.
### pl
- Controleer 'przebita opona' voor 'lekke band' (fietsband; ook 'kapeć' is gangbaar).
- De x-vormen ('Nie udało mi się wstać na czas', 'Dlatego jest wyłączona', 'co z tym już zrobiono') zijn onpersoonlijk: klinken ze natuurlijk?
### prs
- Dari woordkeus: ناوقت (te laat), بس (bus), ریل (trein), تر (nat), واسکت (hesje), جنگله (hek); graag nakijken.
- Na Nederlandse citaten die met . of ? eindigen staat een extra punt na » (bv. «…band.».) voor de zinsteller; leesbaar?
### pt
- Europees Portugees (tu, autocarro, comboio) zoals de rest van het bestand; controleer 'adormecer' als vertaling van 'zich verslapen'.
- s.because.1 en kjn.u.reason.1: 'atrasado/atrasada' met neutrale vorm 'chegar tarde'; klinkt dat natuurlijk?
- c.because.b: 'Vais chegar tarde' gekozen i.p.v. 'Estás atrasado/a' om geslacht in de tip te vermijden.
### ro
- Controleer 'pana de cauciuc' voor 'lekke band' (fietsband) en 'a îngrădi' voor 'afzetten' (met lint afzetten).
- Alleen s.thatswhy.3 ('Sunt foarte obosit/obosită') is gendered; de x-vorm 'Nu mai am deloc energie' is een omschrijving.
### so
- Woordkeus nalezen: koonka digniinta (pion), jaakad digniin (hesje), saxmad gaadiid (file), galoofyo (handschoenen), simbiriirixasho/siibmid (uitglijden).
- w.want / w.waarom: 'maxaa yeelay, waayo' vs 'maxay, sababtee (su'aal)' nalezen of het verschil tussen 'omdat/want' en 'waarom' duidelijk is.
- c.askwhy.o2 'saaxiibada u caw' (klagen bij collega's) nalezen op natuurlijkheid.
### ti
- Na een geciteerde Nederlandse zin staat »። (nodig voor de zinsplitsing); nalezen of dat zo acceptabel oogt.
- Woordkeus nalezen: ዝተቐደደ ጎማ (lekke band), ብድቃስ ምድንጓይ (zich verslapen), ናይ መጠንቀቕታ ኮን (pion), ጃኬት ድሕንነት (hesje), ለበዋ (voorstel), ኣዕዘምዝም (klagen).
- Vrouwelijke en x-vormen (beleefd meervoud) van werkwoorden nalezen, vooral ክትሓትቲ/ክትሓትቱ, ኣይትኽእሊን, ዘየለኽሉ en ኣይትዝለልዮ.
### tr
- w.zodat „böylece, -sın diye“: is deze korte glosse duidelijk voor leerders?
- c.because.o1 ingekort tot „sebebi ve varış saatini“ (lengteregel o1); natuurlijk genoeg?
### uk
- Controleer 'спущене колесо' voor 'lekke band' (fietsband) en 'мастило' voor olie uit een machine.
- De x-vormen ('Мені не вдалося прокинутися вчасно', 'Тому її вимкнено') zijn onpersoonlijk: klinken ze natuurlijk?

## Vier nieuwe lessen: laatste werkdag, foto, twee lessen gezegden (4 december 2026)

Let vooral op: bij de gezegden staat de betekenis (w.*) los van wat de woorden letterlijk zeggen (w.*.lit). De letterlijke vertaling mag vreemd klinken, maar moet kloppen. De betekenis moet gewoon en duidelijk zijn, zonder een gezegde uit de eigen taal.
### ar
- In c.busyday.s en c.oops.s staat na het Nederlandse citaat een letterlijke Arabische glosse tussen haakjes (nodig voor de zinsplitsing); nalezen of die natuurlijk is en het antwoord niet weggeeft.
- Letterlijke vertalingen (.lit) nalezen: يضيف سنّاً صغيرة (من ترس), يمشي خارج اليد, يمشي الحوافّ الصغيرة عنه, الساعة دورةً كاملة, يُسقط غرزة صغيرة.
- x-vormen (masdar/onpersoonlijk) in c.lastday.b, c.photo.b, c.busyday.b en c.oops.b nalezen op natuurlijkheid.
### bg
- Controleer de letterlijke vertalingen (.lit) van de gezegden: bewust woord voor woord, ze mogen vreemd klinken.
- Mannelijke/vrouwelijke vormen: 'c.lastday.b', 'c.lastday.p', 'c.oops.s'; 's.oops.1' gebruikt de aorist en is daardoor neutraal.
- 'разписка' voor ontvangstbewijs en 'депозит' voor borg (zoals 'w.borg'): controleer of dit gangbaar is.
### de
- Duitse idiomen zijn bewust vermeden: niet 'einen Zahn zulegen', 'rund um die Uhr', 'Schwamm drüber', 'schnell schalten' of 'die Köpfe zusammenstecken' (betekent in het Duits iets anders).
- Controleer de letterlijke vertalingen (w.*.lit), vooral 'die Kantchen davon ablaufen' en 'die Uhr rund': bewust woord voor woord.
- 'ontvangstbewijs' is 'Empfangsbestätigung' (in de optie korter: 'Quittung'); controleer of dat gangbaar is.
### es
- Controleer de letterlijke vertalingen (w.*.lit), bv. 'quitarle los bordecitos andando' en 'el reloj alrededor': ze moeten bewust letterlijk en vreemd klinken.
- Geen geslachtsvormen nodig: de teksten zijn neutraal geformuleerd (bv. c.busyday.a.why 'Aceptas el cambio' i.p.v. 'Dispuesto/a').
- c.lastday.w: 'final pay' vertaald als 'finiquito', zoals in c.jobends.p.
### fa
- Controleer de letterlijke vertalingen (w.*.lit), vooral 'w.kantjes.lit' en 'w.klokrond.lit': ze zijn bewust woord voor woord en klinken vreemd.
- Na «Zand erover.» en «We moeten een tandje bijzetten.» staat bewust een extra punt (voor de zinsplitser).
- 'borg' is vertaald als 'ودیعه' (statiegeld/waarborgsom); controleer of dat natuurlijk klinkt.
### fr
- Geen geslachtsvormen nodig: neutraal geformuleerd (bv. c.oops.s 'tu as dit pardon' i.p.v. 'tu t’es excusé(e)').
- Controleer de letterlijke vertalingen (w.*.lit), bv. 'en enlever les petits bords en marchant' en 'l’horloge en rond'.
- Opties in de gebiedende wijs, zoals c.newjob.o1-3 ('Demande un reçu…').
### pl
- Controleer de letterlijke vertalingen (.lit) van de gezegden: bewust woord voor woord, ze mogen vreemd klinken (vooral 'w.kantjes.lit').
- Mannelijke/vrouwelijke vormen: 'c.lastday.b', 'c.lastday.p', 's.oops.1', 'c.oops.s'; x is een neutrale omschrijving.
- 'potwierdzenie odbioru' voor ontvangstbewijs: controleer of dit natuurlijk klinkt.
### prs
- Controleer de letterlijke vertalingen (w.*.lit), vooral 'w.kantjes.lit', 'w.klokrond.lit' en 'w.schakelen.lit' (گیر = versnelling).
- Na «Zand erover.» en «We moeten een tandje bijzetten.» staat bewust een extra punt (voor de zinsplitser).
- Dari woordkeus: 'پول ضمانت' voor borg, 'قطی' voor doos, 'تسلیم کردن' voor inleveren; controleer of dat natuurlijk klinkt.
### pt
- Geslacht alleen bij 'Obrigado/Obrigada' (s.lastday.2, c.oops.a); x = 'Agradeço', zoals in c.mistakes.a en c.taxes.a.
- Controleer de letterlijke vertalingen (w.*.lit), bv. 'tirar-lhe as beirinhas a andar' en 'o relógio à volta'.
- c.busyday.o1 'ir um pouco mais depressa' (i.p.v. 'trabalhar') houdt o1 kort genoeg t.o.v. o2/o3.
### ro
- Controleer de letterlijke vertalingen (.lit) van de gezegden: bewust woord voor woord, ze mogen vreemd klinken (vooral 'w.kantjes.lit' en 'w.uitdehand.lit').
- Geen mannelijke/vrouwelijke vormen nodig: alle teksten zijn neutraal geformuleerd (bv. 'o să am mai multă grijă' in plaats van 'mai atent/atentă').
- 'dovada de primire' voor ontvangstbewijs en 'utilaj' voor machine: controleer of dit natuurlijk klinkt.
### so
- Letterlijke vertalingen (.lit) nalezen op begrijpelijkheid: ilig yar (giirka), inuu gacanta ka soo socdo, inaad geesaha yaryar ka socoto, saacadda wareeggeeda, inaad dambiisha ka dhex dhacdo.
- Woordkeus nalezen: rasiid (ontvangstbewijs), bidhaamid/libiqsi (knipperen), aan caddayn/aan fiiqnayn (wazig), giir (versnelling/tandwiel), tolmo (steek).
- w.uitdehand: bewust 'xakamaynta ka baxo' gebruikt en niet het Somalische idioom 'gacanta ka baxay'; nalezen of dat duidelijk is.
### ti
- Na een geciteerde Nederlandse zin staat »። (nodig voor de zinsplitsing), zoals in de vorige lessen; nalezen of dat acceptabel oogt.
- Woordkeus nalezen: ቅብሊት (ontvangstbewijs), ንቕዓት/ቅዳድ (scheur), ደብዛዝ (wazig), ስፍየት (steekje), ዘንቢል (mand), ፍርስራስ (puin), ማርሻ (versnelling).
- Vrouwelijke en x-vormen (beleefd meervoud) nalezen, vooral ሓዝዮ/ሓዝዎ, ስደድዮ/ስደድዎ, ኣንብርዮ/ኣንብርዎ, ክትለማመድዮ/ክትለማመድዎ en ተፋነዊ/ተፋነዉ.
### tr
- Controleer de letterlijke vertalingen (w.*.lit), vooral 'w.kantjes.lit' en 'w.klokrond.lit' ('saat yuvarlak'): bewust woord voor woord.
- 'borg' is vertaald als 'depozito' en 'ontvangstbewijs' als 'alındı belgesi'; controleer of dat gangbaar is.
- De opties staan in de 'je doet ...'-vorm (geniş zaman), zoals de bestaande opties in work/tr.ts.
### uk
- Controleer de letterlijke vertalingen (.lit) van de gezegden: bewust woord voor woord, ze mogen vreemd klinken.
- Mannelijke/vrouwelijke vormen: 'c.lastday.b', 'c.lastday.p', 's.oops.1', 'c.oops.s' (verleden tijd); x is een neutrale omschrijving.
- 'розписка' voor ontvangstbewijs en 'застава' voor borg: controleer of dit de gangbare woorden zijn.

## Klanten helpen (4 december 2026)

Vier lessen: een bezoeker de weg wijzen, eerst navragen, een klant klaagt, bij de klant thuis.
Let vooral op de beleefde vorm tegen klanten (het Nederlands gebruikt *u*) en op de vertaling van
*Wat vervelend voor u.*
### ar
- Na «Rechtdoor, dan linksaf.», «Een momentje, ik vraag het na.» en «Wat vervelend voor u.» staat een korte Arabische glosse tussen haakjes (nodig voor de zinsplitsing); nalezen of die natuurlijk is.
- In c.checkfirst.b staat na de vertaalde klantvragen «…؟». een punt (voor de zinsplitsing); nalezen of dat acceptabel oogt.
- Zinnen tegen de klant zijn sekseneutraal gehouden (يمكنك + masdar, يؤسفني i.p.v. آسف/آسفة); de x-vormen van de tips (masdar) nalezen op natuurlijkheid.
### ti
- Zinnen en antwoorden tegen de klant staan in de beleefde meervoudsvorm (-ኩም); nalezen of dat overal consequent en natuurlijk is.
- Na de citaten «Rechtdoor, dan linksaf.» en de klantvragen in c.checkfirst.b staat ። (voor de zinsplitsing); nalezen of dat acceptabel oogt.
- Woordkeus nalezen: ኣብ ጫማይ ሽፋን ክገብር (overschoenen aantrekken), ደወል ሃርም (aanbellen), መስኮት ኣገልግሎት (balie), ዓመጸኛ (agressief).
### so
- Soomaali heeft geen beleefdheidsvorm; de beleefdheid tegen klanten zit in “fadlan” en de woordkeus. Nalezen of de zinnen tegen klanten beleefd genoeg klinken.
- Woordkeus nalezen: “toos u hore” (rechtdoor), “gardarro leh” (agressief), “mashiinka boodhka ku nadiifin” (stofzuigen), “miiska adeegga” (balie).
### fa
- Zinnen en antwoorden tegen klanten staan in de beleefde 'شما'-vorm; de tips in 'تو', zoals de rest van het bestand.
- 'bezoeker' is 'مهمان' (zoals in c.reception.b); 'overschoen' is 'روکفشی'; controleer of dat gangbaar is.
- Na een Nederlands citaat dat een zin afsluit staat een punt na het aanhalingsteken (».) voor de zinsplitsing; graag zo laten.
### prs
- Alles in de beleefde 'شما'-vorm, zoals de rest van het Dari-bestand; Dari-woorden gebruikt zoals in het bestand (لفت، دهلیز، منزل، کمپنی، ترمیم، تشناب، موتر).
- 'overschoen' is 'پوش بوت' en 'linksaf' is 'به چپ دور خوردن'; controleer of dat gangbaar is.
- Na een Nederlands citaat dat een zin afsluit staat een punt na het aanhalingsteken (».) voor de zinsplitsing; graag zo laten.
### tr
- Zinnen en antwoorden tegen klanten staan in de beleefde 'siz'-vorm; de tips in 'sen', zoals de rest van het bestand.
- 'overschoen' is 'galoş' (ook 'ayakkabı kılıfı'); 'stofzuigen' is 'süpürge çekmek'; controleer of dat gangbaar is.
- 'Wat vervelend voor u.' is vertaald als 'Bunu duyduğuma üzüldüm.' en in de chat als 'Çok üzgünüm.'; controleer de toon.
### de
- Zinnen en antwoorden tegen klanten staan in de beleefdheidsvorm 'Sie'; de tips in 'du', zoals de rest van het bestand.
- 'werkbon' is 'Arbeitsauftrag' (zoals w.werkbon in het bestand), 'receptie' is 'Empfang' en 'balie' is 'Theke'; controleer of dat past.
- 'Wat vervelend voor u.' is vertaald als 'Wie ärgerlich für Sie.' (zin) en 'Das tut mir leid.' (chat); controleer de toon.
### uk
- Klinkt 'Мені дуже прикро це чути.' natuurlijk als vertaling van 'Wat vervelend voor u.'?
- Is 'бахіла' het gangbare woord voor overschoen?
- Is 'наряд на роботу' in s.athome.3 duidelijk (zelfde term als w.werkbon)?
### pl
- Beleefde vorm: waar mogelijk neutraal met 'proszę'/'czy mogę', anders 'pan/pani' (kleine letter, zoals c.service.p). Klopt dat?
- Is 'zlecenie pracy' in s.athome.3 duidelijk (zelfde term als w.werkbon)?
- Opties c.athome: o1 'Grzecznie zapytaj o pozwolenie.' kort gehouden voor de lengte-regel.
### bg
- Klinkt 'Много съжалявам да го чуя.' natuurlijk als vertaling van 'Wat vervelend voor u.'?
- Is 'калцуна/калцуни' het gangbare woord voor overschoen?
- Beleefde vorm met kleine letter 'ви/вас', zoals in c.service.p; klopt dat?
### ro
- Is 'botoșei' het gangbare woord voor overschoenen?
- s.complaint.2 is 'Înțeleg nemulțumirea dumneavoastră.' om geslacht van de klant te vermijden; natuurlijk genoeg?
- Is 'Să ajuți clienții' een goede unittitel?
### es
- Werkbon vertaald als 'el parte de trabajo', overschoen als 'el cubrezapatos': nagaan of dat gangbaar is.
- Gender opgelost met neutrale formuleringen ('¿Tienes dudas?', 'estás de visita'); alleen s.checkfirst.2 en c.checkfirst.a hebben m/f/x.
- 'Wat vervelend voor u.' is vertaald als '¡Cuánto lo siento!' (zin) en 'Lo siento mucho.' (chat); controleer de toon.
### pt
- Beleefdheid via de 3e persoon (Pergunte, Apanhe, vire, Pode) zonder 'o senhor/a senhora': nagaan of dat natuurlijk klinkt tegen klanten.
- Werkbon vertaald als 'a folha de serviço', overschoen als 'o cobre-sapatos': nagaan of dat gangbaar is in Portugal.
- Geen m/f/x nodig gevonden: gender vermeden met 'Não tenho a certeza' en 'estás de visita'.
### fr
- Nagaan of 'Je suis désolé(e) pour vous' (m/f) en de x-vorm 'C’est vraiment embêtant pour vous' goed passen bij 'Wat vervelend voor u'.
- Werkbon vertaald als 'le bon d’intervention', overschoen als 'la surchaussure': nagaan of dat gangbaar is.
- Tiptitels genderneutraal gemaakt ('En cas de doute, ne promets rien', 'tu es en visite'): controleren of ze natuurlijk klinken.

## Dieren (4 december 2026)

Twee onderwerpen: "Werken met vee" (voeren, uitmesten, melken, hygiëne) en "Dierverzorging"
(hokken, veilig met dieren, een ziek dier, de eigenaar). Let vooral op de boerderijwoorden
(mestkelder, oormerk, uier, muilkorf) en op de beleefde vorm tegen de eigenaar (het Nederlands
gebruikt *u*).
### ar
- Zinnen tegen de eigenaar (s.petowner.1/2) gebruiken «حضرتك» als beleefde vorm voor «u»; nalezen of dat natuurlijk is in standaardarabisch.
- De x-vormen (masdar/passief) van tips en situaties nalezen op natuurlijkheid, vooral c.farmhygiene.s en c.kennel.s.
- Vakwoorden nalezen: الدريس (hooi), حفرة الروث (mestkelder/mestput), جزمة (laarzen), يمشّي الكلب (uitlaten).
### ti
- Vakwoorden nalezen: ቤት ሓጺን (kooi), ምሕካኽ/ትሕኩኽ (krabben van een kat), መዓጸዊ ኣፍ (muilkorf), ጡብ (uier), ሓሰር (stro), ብጸረ-ረኽሲ ምጽራይ (ontsmetten).
- Zinnen tegen de eigenaar (s.petowner.1/2) staan in de beleefde meervoudsvorm (-ኩም); de x-vormen van tips, situaties en opties zijn ook meervoud (-ኩም), zoals elders in het bestand.
- c.kennel.a en c.animalsafe.a zijn onpersoonlijk gehouden (ይሓይሽ) om de vorm tegen de collega te vermijden; nalezen of dat natuurlijk klinkt.
### so
- Vakwoorden nalezen: berkedda biyaha (drinkbak), cawska gogosha (stro), candhada (uier), afxirka (muilkorf), maykarojibka (chip).
- Tipzinnen tegen de eigenaar (s.petowner.*) staan in de gewone jij-vorm; het Somalisch heeft geen aparte beleefdheidsvorm.
### fa
- Zinnen tegen de eigenaar (s.petowner.*) staan in de beleefde 'شما'-vorm; de tips en chats in 'تو', zoals de rest van het bestand.
- 'bedrijfskleding' is 'لباس مخصوص (محل کار)' om het verschil met de eigen werkkleding (لباس کار) duidelijk te houden; 'mestkelder' is 'مخزن کود', 'mestput' 'چاه کود'; controleer of dat gangbaar is.
- 112 staat als ۱۱۲ (zoals elders in het bestand); 312 en 12 en de diernamen (Bello, Max, Luna) staan in Latijnse tekens.
### prs
- Alles in de beleefde 'شما'-vorm, zoals de rest van het Dari-bestand; Dari-woorden zoals in het bestand (کنترول، دوا، داکتر، اسپ، پشک، تیلفون، مبایل، زینه، موزه).
- 'mest' is 'پارو' (Afghaans Dari voor mest), 'mestkelder' 'چاه پارو', 'boerderij' 'فارم' en 'dierenarts' 'داکتر حیوانات'; controleer of dat gangbaar is.
- 112 staat als ۱۱۲ (zoals elders in het bestand); 312 en 12 en de diernamen (Bello, Max, Luna) staan in Latijnse tekens.
### tr
- Zinnen tegen de eigenaar (s.petowner.*) staan in de beleefde 'siz'-vorm; de tips in 'sen', zoals de rest van het bestand.
- 'mestkelder' en 'mestput' zijn allebei 'gübre çukuru'; 'bedrijfskleding' is 'iş yeri kıyafeti' en 'riem' is 'tasma kayışı'; controleer of dat gangbaar is.
- 'aaien' is 'sevmek/okşamak' (in de chat 'sevmek'); controleer of dat natuurlijk klinkt.
### de
- Zinnen tegen de eigenaar (s.petowner.*) staan in de beleefdheidsvorm 'Sie'; de tips in 'du', zoals de rest van het bestand.
- 'mest' is 'Mist/Gülle', 'mestkelder' is 'Güllekeller' en 'mestput' (c.mucking.p) 'Güllegrube'; 'bedrijfskleding' is 'Betriebskleidung'; controleer of dat gangbaar is.
- 'apart zetten' is vertaald als 'getrennt unterbringen'; controleer of dat natuurlijk klinkt.
### uk
- Is 'молочний танк' gangbaar voor melktank, of liever 'танк-охолоджувач'?
- Bij c.petowner.o1 staat 'Спокійно розкажи їй про вухо.' om geslacht te vermijden ('wat je zag'); natuurlijk genoeg?
- Klopt 'гнойова яма' voor mestkelder/mestput?
### pl
- Is 'zbiornik na gnojowicę' goed voor mestkelder/mestput, en 'kolczyk w uchu' voor oormerk?
- c.petowner.q 'Jak się miała Luna?' houdt de naam onverbogen; natuurlijk genoeg?
- Beleefde vorm met kleine letter 'pan/pani' (zoals c.service.p); klopt dat?
### bg
- Is 'ямата за тор' goed voor mestkelder/mestput, en 'ушната марка' voor oormerk?
- Verleden tijd in aorist ('проверих', 'Записах го', 'видя') om geslacht te vermijden; klinkt dat natuurlijk?
- Beleefde vorm met kleine letter 'ви' (s.petowner.2), zoals in c.service.p; klopt dat?
### ro
- Is 'crotalia' het gangbare woord voor oormerk, en 'bazinul de dejecții' voor mestkelder/mestput?
- 'tur' (ronde) naast 'tură' (dienst) in c.feeding/c.feeding.s; is dat duidelijk genoeg?
- Is 'stăpânul' goed voor eigenaar van een huisdier, of liever 'proprietarul'?
### es
- Vakwoorden nagaan: 'la fosa de purines' (mestkelder), 'el crotal' (oormerk), 'el pienso' (voer), 'dar coces' (trappen).
- Geen m/f/x nodig: gender vermeden met 'Me han mordido', '¿Tienes dudas?', 'Bajas tú, así va más rápido' en 'notas tú antes que nadie'.
- Tegen de eigenaar usted-vorm (Puede recoger, ¿Su perro...?): nagaan of dat natuurlijk klinkt.
### pt
- Vakwoorden nagaan (Europees Portugees): 'a fossa de chorume' (mestkelder), 'o brinco auricular' (oormerk), 'o açaimo' (muilkorf), 'o vitelo' (kalf).
- Gebeten: m/f/x in s.animalsafe.3 en c.animalsafe.p ('Fui mordido/mordida', x 'Um animal mordeu-me'); elders gender vermeden.
- Tegen de eigenaar beleefd via de 3e persoon ('Pode vir buscar', 'O seu cão'): nagaan of dat natuurlijk klinkt.
### fr
- Vakwoorden nagaan: 'la fosse à lisier' (mestkelder), 'la boucle auriculaire' (oormerk), 'le tank à lait' (melktank), 'curer l’étable' (uitmesten), 'ruer' (trappen).
- Gebeten: m/f/x in s.animalsafe.3 en c.animalsafe.p ('J’ai été mordu/mordue', x 'J’ai une morsure'); elders gender vermeden ('Tu n’as pas beaucoup de temps', 'de toi-même').
- De kat in c.animalsafe is in het Frans 'le chat' (il), niet 'ze': nagaan of dat zo goed is.

## Hotel en recreatie (4 december 2026)

Twee onderwerpen: "Werken in een hotel" (het ontbijtbuffet, de linnenkamer, kamers schoonmaken,
gevonden spullen) en "Recreatie en evenementen" (de camping, een attractie, een festival, een
verdwaald kind). Let vooral op de vakwoorden (beugel, meetlat, linnenkamer, dranghek), op de
beleefde vorm tegen gasten en bezoekers (het Nederlands gebruikt *u*) en op zinnen tegen een kind
(*je*). "Je bent nog te klein" (s.themepark.2) is in veel talen omschreven als "je bent nog niet
groot genoeg", omdat "te klein" daar het geslacht van het kind volgt.
### ar
- De gast wordt met «حضرتك» aangesproken (genderneutraal beleefd); s.themepark.3 gebruikt meervoud «ابقوا» voor alle passagiers. Graag nakijken of dat natuurlijk klinkt.
- Tegen een kind (s.lostchild.*, s.themepark.2) is genderneutraal geformuleerd («هيّا معي», «طولك لا يكفي»); controleer of dat goed leest.
- Termen nakijken: «ذراع الأمان» (beugel), «مقياس الطول» (meetlat), «دوّامة الخيل» (draaimolen), «مبنى المراحيض والدُّش» (sanitairgebouw).
### ti
- Tegen een kind (s.themepark.2, s.lostchild.1) staat de mannelijke vorm (ኢኻ, ሽምካ) als algemene vorm; s.lostchild.3 is genderneutraal (ንኺድ). Nakijken of dat natuurlijk is.
- Woordkeus nakijken: ፍርፍር እንቋቝሖ (roerei), ቫሶዮ (dienblad), ጀበና ቡን (koffiekan), መከላኸሊ ሓጺን (beugel), ባንድ ቅልጽም (polsbandje), ረሰፕሽን (receptie).
- De gast krijgt de beleefde meervoudsvorm (-ኩም); c.themepark.s varieert «በጃኻ/በጃኺ/በጃኹም» binnen het citaat van de vader.
### so
- Somalisch heeft geen beleefde u-vorm; de gast wordt gewoon met 'adiga' aangesproken. Nakijken of het beleefd genoeg klinkt (bv. s.festival.1, c.knock.a).
- Woordkeus nakijken: tareey (dienblad), jalxadda kafeega (koffiekan), birta badbaadada (beugel), xargaha curcurka (polsbandje), soo dhoweynta (receptie), xirayaasha dhegaha (oordopjes).
### fa
- Zinnen en chats tegen gasten en bezoekers (s.campsite.2, s.themepark.1/3, s.festival.1, c.knock, c.campsite, c.festival, c.lostchild.a) staan in de beleefde 'شما'-vorm; tegen kinderen en collega's en in de tips 'تو', zoals de rest van het bestand.
- 'linnenkamer' is 'اتاق ملافه و حوله', 'draaimolen' 'چرخ‌وفلک اسبی', 'meetlat' 'خط‌کش قد' en 'beugel' 'میلهٔ ایمنی'; controleer of dat gangbaar is.
- Kamernummers en bedragen (108, 12, 45, 20) staan in Latijnse cijfers, zoals gevraagd.
### prs
- Alles in de beleefde 'شما'-vorm, zoals de rest van het Dari-bestand, behalve tegen een kind (s.themepark.2, s.lostchild.*): daar 'تو'.
- Dari-woorden: هوتل، لفت، دهلیز، تیلفون، روجایی (laken)، تولیه (handdoek)، کراچی (kar)، خلطه (zak)، تشناب، بکس پول، چارجر، خیمه، موتر، مخابره (portofoon)، جنگله (hek)، کلکین تکت (kassa)، مصونیت (veiligheid); controleer of dat gangbaar is.
- 'roerei' is 'تخم مرغ همزده' en 'draaimolen' 'چرخ و فلک'; controleer of er een gangbaarder Dari-woord is.
### tr
- Zinnen en chats tegen gasten en bezoekers (s.campsite.2, s.themepark.1/3, s.festival.1, c.knock, c.campsite, c.festival, c.lostchild.a) staan in de beleefde 'siz'-vorm; tegen kinderen en collega's en in de tips 'sen', zoals de rest van het bestand.
- 'beugel' is 'güvenlik barı', 'meetlat' 'boy ölçme tahtası', 'attractie' 'eğlence aracı', 'sleutelkaart' 'kart anahtar' en 'schoonmaak' (c.knock.p) 'kat hizmetleri'; controleer of dat gangbaar is.
### de
- Zinnen en chats tegen gasten en bezoekers (s.campsite.2, s.themepark.1/3, s.festival.1, c.knock, c.campsite, c.festival, c.lostchild.a) staan in de beleefdheidsvorm 'Sie'; tegen kinderen en collega's en in de tips 'du', zoals de rest van het bestand.
- 'schoonmaak' in c.knock.p is 'Housekeeping' (gangbaar in Duitse hotels); 'meetlat' is 'Messlatte', 'beugel' 'Sicherheitsbügel', 'dranghek' 'Absperrgitter'; controleer of dat natuurlijk klinkt.
- 'op' (s.buffet.1) is 'alle' (spreektaal); eventueel 'fast leer' als dat duidelijker is.
### uk
- Is 'страхувальна рамка' het gangbare woord voor de beugel van een attractie, en 'ростомір' voor de meetlat?
- s.themepark.2 is omschreven ('в тебе ще замалий зріст') om geslacht van het kind te vermijden; natuurlijk genoeg?
- Is 'яєчня-бовтанка' gangbaar voor roerei, of liever 'омлет'?
### pl
- c.knock.q heeft m/f/x omdat de gast de leerling met 'pan/pani' aanspreekt; klopt die keuze?
- s.themepark.2 is omschreven ('masz jeszcze za mało wzrostu') om 'za mały/za mała' (geslacht van het kind) te vermijden; natuurlijk genoeg?
- Is 'pałąk zabezpieczający' het gangbare woord voor de beugel, en 'miarka wzrostu' voor de meetlat?
### bg
- Minder gangbare woorden: is 'предпазната скоба' goed voor de beugel, en 'ростомерът' voor de meetlat?
- Aorist ('Намерих', 'го намери') gebruikt om geslacht te vermijden, en s.themepark.2 omschreven ('нямаш нужния ръст'); klinkt dat natuurlijk?
- Is 'шведската маса' goed voor het buffet in een hotel?
### ro
- Is 'cardul de acces' gangbaar voor de sleutelkaart, en 'rigla de înălțime' voor de meetlat?
- s.themepark.2 is omschreven ('nu ai înălțimea necesară') om 'prea mic/mică' (geslacht van het kind) te vermijden; natuurlijk genoeg?
- Is 'gardul de protecție' goed voor dranghek, en 'cafetiera' voor koffiekan (kan met koffie op het buffet)?
### es
- Controleer 'la lencería' voor de linnenkamer (vakterm in hotels, maar betekent ook damesondergoed).
- Woorden als 'cartera', 'gafas', 'tiovivo' en 'bungaló' zijn Spaans uit Spanje; check of ze voor Latijns-Amerikaanse leerders duidelijk genoeg zijn.
- 'Lo siento' en 'por tu cuenta' zijn bewust genderneutraal gekozen; check of dat natuurlijk klinkt.
### pt
- Europees Portugees: controleer 'rouparia', 'balneários' en 'lugar de campismo' (standplaats) als gangbare woorden in hotel en camping.
- De aanspreekvorm voor gasten is beleefd zonder 'o senhor/a senhora' ('Pode...', 'lhe', 'consigo'); check of dat natuurlijk klinkt.
- 'Sê amável', 'por tua conta' en 'sem um colega' zijn bewust genderneutraal gekozen.
### fr
- Controleer 'la lingerie' (linnenkamer in een hotel) en 'la toise' (meetlat bij een attractie) als begrijpelijke woorden voor A2-leerders.
- 'Désolé/Désolée' staat in m/f-vorm met 'Je regrette' als neutrale vorm, zoals elders in het bestand.
- 'Ne va jamais sans collègue' en 'sans un collègue' zijn bewust genderneutraal gekozen in plaats van 'seul(e)'.

## Kwaliteitsronde "Wat is er gebeurd?", "Waarom?" en "Klanten helpen" (4 december 2026)

Opnieuw vertaald na een review: 16 teksten (onder meer *Dat kan ik niet beloven*, *U kunt het vragen
bij de receptie*, *Wat vervelend* als meeleven, twee nieuwe tiptitels), de uitleg na de oefening
"Zeg dat het klaar is" (`pastRule`, nu ook wanneer het *ben* is) en één gesprekuitleg.

- **Alle talen:** *c.complaint.a* ("Wat vervelend") moet klinken als meeleven, niet als sorry zeggen
  voor een fout. ro 'Îmi pare rău să aud asta' kan ook als excuus klinken; check dat.
- **ti:** 'ሰዓት ሸውዓተ' (om zeven uur, *c.yesterday.a.why*): in de Eritrese tijd kan dit 1 uur
  betekenen. Is het duidelijk dat 7 uur 's ochtends bedoeld is?
- **fa / prs:** 'لازم نیست کسی را مقصر بدانی' en 'لازم نیست کسی را ملامت کنید' (je hoeft niemand de
  schuld te geven, *c.happened.b*): natuurlijk?
- **ar:** *s.greetvisitor.3* houdt 'يمكنك' (geen aparte beleefde vorm); voor *w.excuses* staat 'أعتذر'.
- **fr:** *c.complaint.a* is nu 'C’est vraiment embêtant pour vous.' (geen 'Je suis désolé(e)').
- **pl:** *s.greetvisitor.3* is onpersoonlijk ('Można o to zapytać…') om Pan/Pani te vermijden.
- **pt / tr:** *c.complaint.q* staat nu in de verleden tijd; de tegenwoordige tijd kan ook.
- **tr:** de tweede zin van `pastRule` begint met 'Ben: …'; check of de volgorde goed leest.

## Horeca heet "Restaurant en café" (4 december 2026)

Horeca (`sectorHospitality`) heette in veel hulptalen "hotels en restaurants", naast de nieuwe sector
"Hotel en recreatie". In de cursus is Horeca de keuken en de bediening, dus nu "restaurant en café".

- **so:** 'Makhaayadaha iyo kafeyaasha': gangbaar voor restaurants en cafés?
- **ti:** 'ቤት ብልዕን ካፈን': is 'ካፈ' (café) duidelijk?
- **es:** 'Restaurantes y bares' (bar is in Spanje het gewone woord voor café).

## Kwaliteitsronde laatste werkdag, foto en gezegden (5 december 2026)

Opnieuw vertaald na een review: 21 teksten van de vier lessen van 4 december (onder meer *Er
knippert een rood lampje*, *de klok rond werken*, *Dat beslis ik niet zelf*, het ontvangstbewijs
als bewijs en niet als kassabon, de vrachtbrief bij een kapotte levering).

- **Alle talen:** *w.beschadiging* (een beschadigde plek) moet anders zijn dan *w.schade* (schade).
  *w.vastleggen* is vastleggen op foto of op papier, niet geluid opnemen.
- **fr:** *w.ontvangstbewijs* is 'le reçu, la preuve (…)'. 'Reçu' kan ook een kassabon zijn;
  'accusé de réception' is preciezer maar moeilijker.
- **de:** *c.lastday.o1* zegt nu 'Bestätigung' in plaats van 'Quittung'.
- **uk / pl / bg:** *s.oops.3* is omgezet naar "dit beslis ik niet" ('Це вирішую не я'), om
  сам/сама (mannelijk of vrouwelijk) te vermijden.
- **ar:** *c.photo.w* is nu een m/f/x-vorm (een gebiedende zin erbij); x is lijdend.
- **ti:** 'ጭፍላቕ ወይ ሕንጣጥ' (deuk of kras, *w.beschadiging*) en 'ወረቐት ምርካብ' (vrachtbrief):
  check. De chauffeur is mannelijk ("vraag hem"), want een neutrale vorm is er niet.
- **so:** 'warqadda keenista' (vrachtbrief), 'rafka' (de plank): check.
- **prs:** 'رف' (de plank): check.
- **Letterlijk:** de letterlijke vertaling van *de klok rond werken* klinkt in elke taal raar.
  Dat is de bedoeling.

## Veiligheid: twee nieuwe lessen (5 december 2026)

Twee nieuwe lessen in Veiligheid (`u.safety`), na "Dit heb ik nog niet geleerd" (`l.notyet`):
"Veilig tillen" (`l.lift`) en "Waarschuwen en melden" (`l.nearmiss`), met hun tips `c.lift` en
`c.nearmiss`, de uitleg bij de gesprekjes en één regel "Kun je nu" (`kjn.u.safety.3`). Alles met AI
vertaald en nog niet nagelezen (`// nieuw, nalezen`).

- **Alle talen:** *het bijna-ongeluk*: liefst het gewone woord uit de veiligheid op het werk, kort
  genoeg voor A2. De titel van `c.nearmiss` ("Reporting is not telling on someone") moet het gewone
  woord voor verklikken gebruiken, niet een te zwaar woord als 'beschuldigen'.
- **uk / pl:** *w.onveilig* was eerst hetzelfde woord als *w.gevaarlijk* ('небезпечний',
  'niebezpieczny'); nu 'не безпечний (тут є ризик)' en 'nie jest bezpieczny (jest ryzyko)'. Check.
- **es:** 'chivarse' (verklikken) is Spaans uit Spanje; check of het voor Latijns-Amerikanen goed is.
- **pt:** 'chibar-se' is informeel Europees Portugees: check.
- **fr / de:** 'dénoncer' en 'Petzen': check. *w.hulpmiddel*: 'aide à la manutention', 'Hebegerät'.
- **tr:** voor het bijna-ongeluk 'ucuz atlatılan kaza', zoals in `c.unsafe`; in de veiligheid op het
  werk is 'ramak kala' het gewone woord. Kiezen, en dan ook `c.unsafe` gelijk maken.
- **bg:** 'почти злополука' zonder lidwoord (met lidwoord klinkt het raar).
- **ar:** 'شبه حادث' (bijna-ongeluk) en 'وشاية' (verklikken): check.
- **ti:** 'ምኽሳስ' (verklikken) kan als 'beschuldigen' klinken; 'ዝፈሰሰ ማይ' (gemorst water) voor
  de plas. Check.
- **so:** 'qof la gudbiyo' (iemand verraden): check of er een gewoner woord is.
- **fa / prs:** 'شبه‌حادثه' (bijna-ongeluk) is het Iraanse woord; is het in het Dari ook gewoon? En
  in het Dari: 'کراچی دستی' (kar), 'لفت' (lift), 'تیله کردن' (duwen); 'چغلی کردن' (verklikken).

## Klanken: vierde les "i of ie, o of oo, e of ee" (5 december 2026)

Nieuwe les in Klanken (`u.sounds`, `l.vowels`): vis – vies, rok – rook, pen – peen, drie zinnen en
een gesprekje (`src/i18n/sounds/<lang>.ts`). Met AI vertaald, nog niet nagelezen.

- **es:** de titel is 'i/ie, o/oo, e/ee': met 'o u oo' (de gewone spelling) leest een leerling de
  'u' als de Nederlandse letter. *w.kl.vis* is 'el pez, el pescado' (dier en eten).
- **ro / uk:** 'de machine' is 'utilaj' en 'машина' (kan ook 'auto' zijn): check.
- **ar:** *s.vowels.3* is een m/f/x-vorm (عندكَ / عندكِ, alleen de klinkertekens verschillen);
  x 'هل يوجد قلم لي؟'. *s.vowels.1* x 'يُرجى غسل اليدين'.
- **ti:** 'ጉና' (rok) en 'ረሲሐን ኣለዋ' (ze zijn vies): check.
- **tr:** titel 'i mi ie mi, o mu oo mu, e mi ee mi' (zoals *l.shortlong*).
- **prs:** Dari-woorden زردک (peen), کچالو (aardappel), چرک (vies): check.
- **de:** 'der Stift' voor de pen ('Kugelschreiber' is preciezer maar langer).

## Veiligheid op het werk: vijfde les "Werken op hoogte" (5 december 2026)

Een vijfde les in Veiligheid op het werk (`u.safework`), na de werkvergunning (`l.permitwork`):
"Werken op hoogte" (`l.height`), met de tip `c.height`, de uitleg bij het gesprekje en één regel
"Kun je nu" (`kjn.u.safework.3`). Alles met AI vertaald en nog niet nagelezen (`// nieuw, nalezen`).

- **Alle talen:** *de hoogwerker*: het gewone werkwoord, liefst niet een omschrijving. Nu: de
  'Hubarbeitsbühne', fr 'nacelle élévatrice', es 'plataforma elevadora', pt 'plataforma elevatória',
  ro 'nacelă', pl 'podnośnik koszowy', uk / bg 'автовишка', tr 'yükseltici platform', ar 'رافعة
  السلّة', fa 'بالابر سبدی', prs 'بالابر سبددار'. In so ('mashiinka kor-u-qaadista') en ti ('ሰብ
  መልዓሊ ማሽን') is het een omschrijving: check of er een gewoner woord is.
- **Alle talen:** *drie steunpunten* (two feet and one hand): het gewone veiligheidswoord, bv. de
  'Drei-Punkt-Regel', fr 'trois points d’appui', pl 'trzy punkty podparcia'.
- **fr:** *de leuning*: nu 'la rambarde'; 'le garde-corps' is het technische woord voor de leuning
  langs een rand. Kiezen.
- **de:** het goede antwoord van de situatie is 'Frag nach einem Gerüst oder einer
  Hubarbeitsbühne.' (zonder leidinggevende, net als het Engels).
- **pt:** *de ladder* is 'escada'; 'escadote' is de trap van `c.repairs`.
- **so / prs:** *de leuning*: so 'gacan-qabsi', prs 'کتاره': check of dit de gewone woorden zijn.
- **ti:** de vrouwelijke en meervoudige gebiedende wijs (f en x) in de tip nalezen.

## Bouw en techniek: "Bij de klant: verwarming en zonnepanelen" en "Elektrisch, APK en de fiets" (6 december 2026)

Twee nieuwe onderwerpen: "Bij de klant: verwarming en zonnepanelen" (`u.homeinstall`: aanbellen
bij de klant, de cv-ketel, zonnepanelen en ventilatie, werken op het dak) en "Elektrisch, APK en de
fiets" (`u.evbike`: de elektrische auto, de APK, een auto klaarmaken, de e-bike). Per les de woorden,
zinnen, tip, het gesprekje met de uitleg en twee regels "Kun je nu" per onderwerp; daarbij de
Belgische les `l.apk` (de keuring) in `src/i18n/be/units/evbike.ts`. Alles met AI vertaald en nog
niet nagelezen (`// nieuw, nalezen`).

- **Alle talen: veiligheid.** Deze zinnen moeten precies kloppen: hoogspanning (niet zelf aan
  werken), *nooit de oranje kabels aanraken*, *gaslucht: geen vonk (geen lichtschakelaar, bel of aansteker), iedereen naar buiten*,
  *het harnas aan het ankerpunt*, en *een beschadigde accu apart zetten en niet laden*. Graag
  nalezen op betekenis, niet alleen op woordkeus.
- **Alle talen: de APK** is vertaald als de gewone technische keuring van het land van de lezer
  ('Fahrzeugprüfung', 'contrôle technique', 'inspección técnica', 'przegląd techniczny', 'техогляд',
  'araç muayenesi', 'الفحص الفني', 'معاینهٔ فنی' ...), niet als het Britse 'MOT'. In de Belgische les
  blijven *de keuring*, *het keuringscentrum*, *de keurder*, *het keuringsbewijs* en *de herkeuring*
  Nederlands, met een uitleg in de hulptaal.
- **Alle talen: bevoegd.** "Ik ben niet bevoegd" heeft in de talen met geslacht een
  genderneutrale x-vorm (es 'no tengo la habilitación', pl 'nie mam uprawnień', uk 'у мене немає
  допуску', ro 'nu am autorizare', bg 'нямам разрешение', pt 'não tenho habilitação', fr 'je n’ai pas
  l’habilitation', ar 'ليس عندي تصريح'). Klinkt dat natuurlijk?
- **Alle talen: "alleen"** (niet alleen op het dak) is omschreven als "zonder collega" om het
  geslacht te vermijden: fr 'sans collègue', es 'a solas', pt 'sem um colega', pl 'w pojedynkę',
  uk 'наодинці', ro 'fără un coleg', bg 'без колега'.
- **Alle talen: de kruipruimte** bestaat niet in elk land. Waar geen gewoon woord is, staat een
  omschrijving ("de ruimte onder de vloer"). Check of de woorden die er wel staan gangbaar zijn: de
  'Kriechkeller', fr 'vide sanitaire', es 'forjado sanitario', pt 'desvão sanitário'.
- **Alle talen: situaties met een citaat** eindigen met een punt na het aanhalingsteken als er nog
  een zin volgt (zo telt de app de zinnen goed); in ar, fa en prs dus «...». ماذا تفعل؟.

### ar
- Termen nakijken: «غلّاية التدفئة المركزية» (cv-ketel), «المِشعاع» (radiator), «نقطة التثبيت»
  (ankerpunt), «حزام الأمان الكامل» (harnas), «مخوَّل» (bevoegd), «الغمّاز» (knipperlicht),
  «مقياس عمق النقشة» (profielmeter), «رافعة الإطار» (bandenlichter).
- Gebiedende wijs en situaties in m/f/x; de x-vorm is een masdar of onpersoonlijke vorm («ما التصرف
  الصحيح؟», «قرع الجرس»). Nakijken of de x-vormen natuurlijk lezen.
### ti
- Het hele Tigrinya graag laten nalezen: grammatica en woordkeus, vooral de vrouwelijke en
  meervoudige vormen (f en x) in tips en situaties.
- Woordkeus nakijken: ፍሬቻ (knipperlicht), ቦይለር (cv-ketel), ኢንቨርተር (omvormer), መአሰሪ ነጥቢ
  (ankerpunt), ናይ ድሕንነት ዓጢቕ (harnas), ቴጎላ (dakpan), መለክዒ ዕምቆት ጎማ (profielmeter).
### so
- Woordkeus nakijken: looxa qorraxda (zonnepanelen), inverterka (omvormer), suunka badbaadada
  (harnas), barta xidhitaanka (ankerpunt), nalka isbeddelka (knipperlicht), cabbirka ilkaha taayirka
  (profielmeter), kululeeyaha guriga / boilerka (cv-ketel).
- Somalisch heeft geen beleefde u-vorm; de klant wordt met 'adiga' aangesproken, zoals elders.
### fa
- 'cv-ketel' is 'پکیج، دیگ شوفاژ' (in Iran is 'پکیج' het gewone woord); 'harnas' 'کمربند ایمنی کار
  در ارتفاع (هارنس)'; 'profielmeter' 'عمق‌سنج آج'; 'ankerpunt' 'نقطهٔ مهار'. Check of dat gangbaar is.
- Tegen de klant de beleefde 'شما'-vorm; in tips en tegen collega's 'تو', zoals de rest van het bestand.
### prs
- Dari-woorden nakijken: بایلر (cv-ketel)، انورتر (omvormer)، مفتش (keurmeester)، معاینهٔ تخنیکی
  (APK)، پایدان (vloermat)، اشارهٔ موتر (knipperlicht)، نقطهٔ بند (ankerpunt)، عمق‌سنج تایر
  (profielmeter).
- Alles in de beleefde 'شما'-vorm, zoals de rest van het Dari-bestand.
### tr
- Nakijken: 'muayene uzmanı' (keurmeester), 'ankraj noktası' (ankerpunt), 'emniyet kemeri (paraşüt
  tipi)' (harnas), 'diş derinliği ölçer' (profielmeter), 'lastik sökme levyesi' (bandenlichter).
- Tegen de klant 'siz', in de tips 'sen', zoals de rest van het bestand.
### de
- Nakijken: 'der Kriechkeller' (kruipruimte), 'der Anschlagpunkt' (ankerpunt), 'der Auffanggurt'
  (harnas), 'die Heiztherme' (cv-ketel), 'die Fahrzeugprüfung' (APK; in Duitsland zegt men ook 'der
  TÜV', bewust niet gebruikt).
- Tegen de klant 'Sie' ("Sorgen Sie einfach dafür ..."), elders 'du'.
### uk
- Nakijken: 'глибиномір протектора' (profielmeter), 'страхувальна обв’язка' (harnas), 'точка
  кріплення' (ankerpunt), 'монтажка для шин' (bandenlichter).
### pl
- De klant spreekt de leerling met 'pan/pani' aan (m/f/x); klopt die keuze?
- Nakijken: 'diagnosta' (keurmeester), 'centrala wentylacyjna' (ventilatiebox), 'szelki
  bezpieczeństwa' (harnas), 'punkt kotwiczenia' (ankerpunt).
### bg
- Nakijken: 'дълбокомерът за грайфер' (profielmeter), 'упълномощен' (bevoegd), 'точката за
  закрепване' (ankerpunt), 'предпазният колан, сбруята' (harnas).
### ro
- Nakijken: 'aparatul de măsurat profilul' (profielmeter), 'centrala termică' (cv-ketel), 'punctul de
  ancorare' (ankerpunt).
### es
- Nakijken: 'el forjado sanitario' (kruipruimte), 'el medidor de dibujo' (profielmeter), 'el
  desmontable' (bandenlichter); Spaans uit Spanje, check of het voor Latijns-Amerikaanse leerders
  duidelijk is.
### pt
- Nakijken: 'o desvão sanitário' (kruipruimte), 'o medidor de piso' (profielmeter), 'a espátula de
  pneus' (bandenlichter), 'o pisca' (knipperlicht).
### fr
- Nakijken: 'le vide sanitaire' (kruipruimte), 'habilité' (bevoegd), 'la jauge de profondeur'
  (profielmeter), 'le démonte-pneu' (bandenlichter).

## Voedingsindustrie en Logistiek: "Ontvangst, bakken en vlees" en "Voorraad, retouren en de koelcel" (6 december 2026)

Twee nieuwe onderwerpen: "Ontvangst, bakken en vlees" (`u.foodintake`: goederenontvangst, deeg en de
oven, vlees met de malienhandschoen en de gehaktmolen, FIFO en de twee datums) en "Voorraad, retouren
en de koelcel" (`u.stock`: retouren, inventarisatie, de handscanner en het systeem, de vriescel en
gevaarlijke stoffen). Per les de woorden, zinnen, tip, het gesprekje met de uitleg en twee regels "Kun
je nu" per onderwerp. Geen Belgische les (soort A). Alles met AI vertaald en nog niet nagelezen
(`// nieuw, nalezen`).

- **Alle talen: veiligheid.** Deze zinnen moeten precies kloppen: *nooit een hand in een draaiende
  kneedmachine of gehaktmolen, het vlees met de stopper aanduwen*; *uitzetten, zorgen dat niemand hem
  aanzet, en wachten tot hij helemaal stilstaat* voor je iets losmaakt of schoonmaakt (ook een
  uitlopend zaagblad); *de malienhandschoen* bij snijden met de hand; *een lekkend of heet/opgezwollen
  batterijpakket: niet verder openmaken, de teamleider halen*; *iets lekt of ruikt vreemd: niet
  aanraken, niet aan ruiken, afstand houden, meteen melden*; *de noodknop en de deur die van binnen
  opengaat* in de vriescel. Graag nalezen op betekenis, niet alleen op woordkeus.
- **Alle talen: de twee datums.** "Te gebruiken tot" (veiligheid) en "Ten minste houdbaar tot"
  (kwaliteit) blijven in de tip Nederlands, met de wettelijke etiketterm van de taal ertussen (EU):
  de 'zu verbrauchen bis' / 'mindestens haltbar bis', fr 'à consommer jusqu’au' / 'à consommer de
  préférence avant', es 'fecha de caducidad' / 'consumir preferentemente antes de', pt 'consumir até'
  / 'consumir de preferência antes de', pl 'należy spożyć do' / 'najlepiej spożyć przed', ro 'a se
  consuma până la' / 'a se consuma de preferință înainte de', bg 'да се консумира до' / 'най-добър
  до', uk 'вжити до' / 'найкраще до', tr 'son tüketim tarihi' / 'tavsiye edilen tüketim tarihi', ar
  'يُستهلك قبل' / 'يُفضَّل استهلاكه قبل'. Klopt het verschil (veiligheid tegenover kwaliteit) in elke
  taal, en zijn dit de termen die op de verpakking staan?
- **Alle talen: "Heet!"** blijft in de deegtip Nederlands tussen aanhalingstekens, net als de twee
  datums en "twaalf stuks" (`w.stuk`).
- **Alle talen: "ik heb geteld / overgeslagen".** In pl en uk heeft de verleden tijd van de spreker een
  geslacht: `c.stockcount.p` en `c.handscanner.a` hebben m/f/x (x: 'To jest policzone dwa razy',
  'Jeden artykuł jest pominięty'; 'Це пораховано двічі', 'Один товар пропущено'). Klinkt dat
  natuurlijk? In fr is "je bent gehaast" omschreven als 'tu dois faire vite' (geen pressé/pressée).
- **Alle talen: situaties met een citaat** eindigen met een punt na het aanhalingsteken als er nog een
  zin volgt (zo telt de app de zinnen goed); in ar, fa en prs dus «...». ماذا تفعل؟.

### ar
- Termen nakijken: «العجّانة» (kneedmachine), «القفّاز المعدني» (malienhandschoen), «المِسَنّ الفولاذي»
  (aanzetstaal), «المِدفع» (de stopper van de gehaktmolen), «ورقة التسليم» (pakbon), «الماسح الخاتم»
  (ringscanner), «الخانة» (het vak in de stelling), «الجرد» (inventarisatie).
- Gebiedende wijs in tips, situaties en zinnen in m/f/x; de x-vorm is een masdar of onpersoonlijke
  vorm. Titels zonder gebiedende wijs (bv. «العدّ: ما تراه العين فقط») zodat ze geen geslacht nodig hebben.
### ti
- Het hele Tigrinya graag laten nalezen: grammatica en woordkeus, vooral de vrouwelijke en
  meervoudige vormen (f en x) in tips, situaties en antwoorden.
- Woordkeus nakijken: ማሽን ምብኳዕ ሊጥ (kneedmachine), ናይ ሓጺን ጓንቲ (malienhandschoen), መስሓሊ ካራ
  (aanzetstaal), መጽሓኒ ስጋ (gehaktmolen), መጋዝ ስጋ (vleeszaag), መድፍኢ (stopper), ወረቐት ኣቕሓ
  (pakbon), ክዝና (voorraad), ቆጸራ ክዝና (inventarisatie), ናይ ህጹጽ መጠወቒ (noodknop), ክሳብ ዕለቱ
  ተጠቐም / ቅድሚ ዕለቱ ዝበለጸ (de twee datums; er is geen vaste etiketterm).
### so
- Woordkeus nakijken: mashiinka cajiinka (kneedmachine), gacmo-gashiga birta (malienhandschoen), birta
  mindida lagu soofeeyo (aanzetstaal), mashiinka hilib-shiidka (gehaktmolen), miinshaarka hilibka
  (vleeszaag), warqadda alaabta (pakbon), iskaankarka (scanner), isticmaal ilaa / ugu fiican ka hor
  (de twee datums), badhanka gurmadka (noodknop).
### fa
- Nakijken: 'دستگاه خمیرگیر' (kneedmachine), 'دستکش زره‌ای' (malienhandschoen), 'مسن چاقو'
  (aanzetstaal), 'برگهٔ تحویل' (pakbon), 'انبارگردانی' (inventarisatie), 'مصرف تا' / 'بهتر است تا این
  تاریخ مصرف شود' (de twee datums: welke termen staan in Iran op de verpakking?).
- In tips en tegen collega's 'تو', zoals de rest van het bestand.
### prs
- Dari-woorden nakijken: پتنوس (bakplaat)، ماشین قیمه (gehaktmolen)، بارنامه (pakbon)، سکنر
  (scanner)، ذخیره (voorraad)، قطار (laag op een pallet)، آمر نوبت کاری (ploegleider)، دکمهٔ عاجل
  (noodknop)، پُندیده (opgezwollen).
- Alles in de beleefde 'شما'-vorm, zoals de rest van het Dari-bestand; het citaat van een collega in de
  situatie in de gewone vorm («همان ۴۰ را بنویس»).
### tr
- Nakijken: 'hamur yoğurma makinesi' (kneedmachine), 'çelik örgü eldiven' (malienhandschoen), 'masat'
  (aanzetstaal), 'irsaliye' (pakbon), 'okuyucu / yüzük okuyucu' (scanner, ringscanner; in magazijnen
  zegt men ook 'el terminali'), 'göz' (het vak in de stelling).
### de
- Nakijken: 'die Knochensäge' (vleeszaag), 'der Stopfer' (stopper), 'der Wetzstahl' (aanzetstaal),
  'der Lieferschein' (pakbon), 'das Fach' (het vak in de stelling).
### uk
- Nakijken: 'тістоміс' (kneedmachine), 'кольчужна рукавиця' (malienhandschoen), 'мусат' (aanzetstaal),
  'пилка для м’яса' en 'полотно' (vleeszaag en zaagblad), 'комірка' (vak), 'накладна' (pakbon).
### pl
- Nakijken: 'miesiarka' en 'dzieża' (kneedmachine en kom), 'rękawica kolcza', 'stalka' (aanzetstaal),
  'samochód chłodnia' (koelwagen), 'dowód dostawy' (pakbon), 'stan' (voorraad: "wraca na stan").
### bg
- Nakijken: 'банцигът за месо' (vleeszaag), 'масатът' (aanzetstaal), 'плетената метална ръкавица'
  (malienhandschoen), 'стоковата разписка' (pakbon), 'редът' (laag op een pallet).
### ro
- Nakijken: 'malaxorul' (kneedmachine), 'masatul' (aanzetstaal), 'mănușa de zale' (malienhandschoen),
  'avizul de însoțire' (pakbon), 'locația' (vak).
### es
- Nakijken: 'la amasadora', 'la chaira', 'el guante de malla', 'el albarán' (pakbon), 'el hueco' (vak);
  Spaans uit Spanje ('coger', 'móvil', 'alejaos'), check of het voor Latijns-Amerikaanse leerders
  duidelijk is.
### pt
- Nakijken: 'a amassadeira', 'a chaira, o fuzil' (aanzetstaal), 'o calcador' (stopper), 'a guia de
  remessa' (pakbon); Portugees uit Portugal ('telemóvel', 'ecrã', 'camião').
### fr
- Nakijken: 'le pétrin' (kneedmachine), 'le fusil à aiguiser' (aanzetstaal), 'la scie à os'
  (vleeszaag), 'le poussoir' (stopper), 'le bon de livraison' (pakbon), 'le scanner bague'.

## Goed communiceren: "Lichaamstaal" en "Gebaren op de werkvloer" (12 december 2026)

Twee nieuwe lessen (l.bodylang, l.handsigns) met hun tips (c.bodylang, c.handsigns), vertaald in alle
dertien hulptalen, gemarkeerd `// nieuw, nalezen`.

- **Alle talen: de duim omhoog.** De tip zegt dat een duim omhoog in sommige landen onbeleefd is (onder
  andere in delen van het Midden-Oosten, Iran en Afghanistan), en hier "goed" betekent. Komt dat in ar,
  fa en prs goed en zonder oordeel over?
- **Alle talen: "Hand omhoog is stop."** In es, pt en fr is "stop" onvertaald gelaten ("La mano
  levantada es stop"): is "alto" / "parar" / "arrêt" natuurlijker?
- **Alle talen: wenken en knikken.** "Een hand die naar je toe wenkt" (c.handsigns.b, zin 3) en
  "knikken" tegenover "zwaaien": in pt gebruiken beide "acenar" (com a cabeça / com a mão); in ti staat
  bij knikken "(op en neer)", omdat het woord ook nee-schudden kan zijn. Duidelijk genoeg?
- **Genderobjecten.** s.bodylang.2 ("Ik kijk serieus, maar ik ben niet boos.") en d.bodylang.q ("Ben je
  boos?") hebben m/f/x in uk, pl, bg, ro, es, pt, fr (x: "ik word niet boos" / "word je boos?"); in ar
  en ti ook de tips (gebiedende wijs; ti x = meervoud/beleefd, zoals c.listen). ro c.bodylang.o3 en es
  c.bodylang.o3 zijn omschreven om geslacht te vermijden. Klinken de x-vormen natuurlijk?

### ar
- «الإبهام إلى الأعلى» (duim omhoog), «يسمع بوضوح» (verstaan), «الذراعان معقودتان» (armen over elkaar),
  «جادّ» (serieus).
### ti
- «ዓባይ ኣጻብዕ ናብ ላዕሊ» (duim omhoog), «ምስማዕ» (verstaan), «ዝተጣመሩ ኣእዳው» (armen over elkaar), «ጽኑዕ»
  (serieus), «ርእሲ ምንቕናቕ» (knikken), «ክሬን» (kraan). Het hele Tigrinya graag laten nalezen.
### so
- "suulka oo kor loo taago" (duim omhoog), "maqlid" (verstaan), "gacmo isku laaban" (armen over elkaar),
  "dhab ah" (serieus), "dhoola caddayn" (glimlachen); kraan = "kareenka (wiishka alaabta qaada)", omdat
  "wiishka" in dit bestand al "lift" is.
### fa
- «شست بالا», «سر تکان دادن» (knikken), «دست به سینه» (armen over elkaar), «شنیدن» (verstaan), «ایست»
  (stop), «جرثقیل», «لیفتراک»; je-vorm «تو».
### prs
- «قهر» (boos), «روی جدی» (serieus gezicht), «مانده» (moe), «دست به سینه», «شست بالا», «دریور فورک‌لیفت»
  (heftruckchauffeur), «کرین»; u-vorm «شما».
### tr
- "kollar kavuşturulmuş", "başparmak yukarı", "duymak (birinin ne dediğini)", "Kaldırılmış el: dur",
  "el işareti, jest" (gebaar); de antwoorden in de -rsın-vorm, zoals c.listen.
### de
- "verstehen (hören, was jemand sagt)", "die Arme verschränkt", "Daumen hoch", "Bleib stehen und frag
  nach", "Gabelstapler", "etwa eine Armlänge".
### uk
- «великий палець угору», «чути, розчути» (verstaan), «схрещені руки», «серйозний», «захист слуху»,
  «водій навантажувача».
### pl
- „kciuk w górę”, „dosłyszeć” (verstaan), „skrzyżowane ręce (na piersi)”, „poważny (poważna mina)”,
  „operator wózka widłowego”.
### bg
- „палец нагоре”, „чувам” (verstaan), „скръстени ръце”, „сериозен”, „антифони” (gehoorbescherming),
  „мотокарист”.
### ro
- „degetul mare în sus”, „a auzi” (verstaan), „brațele încrucișate”, „serios”, „a da din cap”
  (knikken), „stivuitorist”.
### es
- "el pulgar hacia arriba", "gesto/seña" (gebaar), "oír" (verstaan), "los brazos cruzados", "te hace
  señas hacia sí" (wenken), "de mala educación" (onbeleefd).
### pt
- "o polegar para cima", "gesto/sinal", "ouvir", "condutor de empilhador", "acena na tua direção"
  (wenken); x-vormen "não me zanguei", "Zangaste-te?".
### fr
- "le pouce levé", "le geste, le signe", "entendre" (verstaan), "sérieux (un air sérieux)", "cariste";
  c.bodylang.o3 "Rends-lui un regard fâché" en d.handsigns.q "Vous utilisez quels gestes ici ?"
  (spreektaal) nalezen.

## Sieraden bij een machine (25 december 2026)

- `c.gear.b`: een zin erbij in alle talen ("Take off rings, necklaces and earrings before you work at a machine: they can get caught."). Met AI vertaald, nog niet door een moedertaalspreker nagekeken. Let op het woord voor "blijven haken" en, in het Tigrinya, op de woorden voor ketting en oorbel.
