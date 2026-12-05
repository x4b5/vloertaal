# Oordeel van de criticus over alle woordtekeningen

*5 december 2026, na de zes handrondes. Een onafhankelijke criticus (twee agenten, elk de helft, zonder
de eerdere controle te kennen) bekeek alle 1678 tekeningen op 160 px op de lichte kaart en op 48 px op
de donkere kaart, twijfelgevallen ingezoomd. Elke tekening met een 6 of lager staat in de tabellen
hieronder, slechtste eerst. Zie ook `docs/tekeningen-controle.md` (de eerste controle).*

## Samen

| Cijfer | Deel a (be, e, i, w.aaien–w.mantelzorger) | Deel b (w.matras–w.zwerfafval, zg) | Samen |
|---|---|---|---|
| 2 | 1 | 0 | 1 |
| 3 | 9 | 7 | 16 |
| 4 | 40 | 33 | 73 |
| 5 | 118 | 158 | 276 |
| 6 | 36 | 34 | 70 |
| 7 of hoger | 635 | 607 | 1242 |

Per soort (een tekening kan twee soorten hebben): onduidelijk 207, mens 71, hand 55, druk 61,
stijl 38, donker 38.

**Wat het meest oplevert** (één bouwsteen verbeteren verbetert veel tekeningen tegelijk):
1. De handhoudingen `hold` en `grip` en de `Handshake` in de tekenset (lezen nog als blok met
   streepjes) en de armen van `Bust arms` (voorhoofd, vastpakken, armen over elkaar).
2. Eén kinderhoofd in stijl B in plaats van `ChildHead`, `BabyHead` en de eigen cartoonkinderen.
3. Eigen poppetjes (de lokale `Figure` en `RisingFigure` in group43, `Slab`, `Capsule`-benen)
   vervangen door de `Figure` uit de tekenset.
4. Armen die uit de schouder komen in plaats van een losse mouw aan de rand.
5. Donkere voorwerpen met een lichtere rand (de bestaande regel).
6. Tekeningen die op elkaar lijken in een plaatjeskeuze uit elkaar halen.


## Oordeel deel a: de woordplaatjes van Vloertaal (839 tekeningen)

Kritiek met een frisse blik op deel a (`critic-a.json`: be.w.*, e.*, i.*, en de w.* van w.aaien tot
en met w.mantelzorger). Ik heb elke tekening op 160 px bekeken (24 vellen), de twijfelgevallen
op 220 tot 300 px, en alles op 48 px op de donkere kaart (8 vellen). Ik heb geen enkel
repository-bestand gewijzigd. De vellen staan in deze map: `s160-*.png` (160 px), `d48-*.png`
(48 px donker), `z*-00.png` (ingezoomd).

### Het oordeel in het kort

**Sterk.** De voorwerpen zijn het beste deel. Gereedschap, borden en apparaten (helm, hesje,
heftruck, boor, brandblusser, ambulance, gevaar, giftig, EHBO, kluis, laarzen, handschoenen,
kassa) zijn plat, rustig, goed belicht en ook op 48 px meteen te lezen. Het palet is overal
hetzelfde en de veiligheidsborden volgen ISO 7010 netjes. De cast-busts (Bram, Amina, Henk,
Jada) zijn consequent en volwassen, en de nieuwe handposes van het proefblad (loslaten, leggen,
klikken, aanraken) werken.

**Zwak.** Vier dingen keren steeds terug:

1. **Een tweede, oudere tekenstijl voor mensen die niet in de cast zitten.** Kinderen, baby's en
   "een persoon" zijn nog in de oude cartoonstijl getekend: ronde koppen, stipogen, rode blosjes,
   staafarmen en pilbenen. Zie w.groep, w.huiduitslag, w.bult, w.diarree, w.buitenspelen en
   w.afscheid (alle in `src/pictures/kinderopvang/`), BabyHead (w.boertje) en de gedeelde
   **ChildHead** in group24.tsx (w.leerling, w.achternaam, w.familie). Daarnaast staan er
   gezichtsloze paarse poppetjes in: de lokale **Figure in group43.tsx** (w.gaanzitten, en ook
   "opstaan"), w.bewegingsmelder, w.dodehoek, w.fietser en w.gevallen. Een nieuwe zijkant-persoon
   met doorzichtige longen staat in w.kwartsstof. Naast de volwassen cast valt dit het meest op.
   Wat helpt: één kinderhoofd in stijl B (de maten van facePath, ooglidlijn, neuslijn, geen blos)
   en de lokale Figure in group43 vervangen door de Figure van bust.tsx.
2. **Handen.** Twee fouten komen telkens terug. (a) Pose **hold** van voren legt de vingers als
   horizontale staven over het voorwerp, en de duim is niet te zien (w.bellen, w.beluisteren,
   w.latenzien, w.leidinggevende). (b) **Armen die niet aan het lijf vastzitten.** Een hand op een
   lange mouwbalk komt dan uit de rand van de kaart naast een bust in plaats van uit de schouder
   (w.drinken, w.handopsteken, w.lichtwerk, w.kalmeren, w.huisbaas, w.leraar, w.aanwijzer,
   w.afvinken, w.leuning). Verder: handen die niet raken wat ze aanraken (w.aaien) of er
   bovenop liggen in plaats van eromheen (w.leuning, w.afsluiten). Ook gestapelde zijhanden en
   vuisten lezen als balken (i.teamwork, e.vakbond, w.handenwassen, w.dichtdoen). Bij pose
   **press** lezen de gekrulde vingers op 160 px als een stapeltje (w.aanwijzen).
3. **Technische vakwoorden die niemand herkent.** Veel gereedschap en bouwdelen zijn als los
   voorwerp getekend, zonder de context die ze herkenbaar maakt: w.klos, w.kruishout,
   w.lagenmaatlat, w.klinknagel, w.hoekprofiel, w.lijmkam, w.mal, w.kasscherm, w.glazuur,
   w.bitje, w.lap, w.graden. Ze zijn niet lelijk, maar een leerling ziet niet wat het is. De
   regel "teken wat het van zijn lookalike onderscheidt" is hier vaak niet gevolgd: teken het
   ding op het werk, in gebruik.
4. **Kleine scènes die te druk of te klein zijn.** Twee busts plus een pijl, een bubbel en een
   voorwerp worden op 48 px één vlek (w.aankijken, w.afgeven, w.afpakken, w.doorverbinden,
   w.festival). Figuren die maar een kwart van de hoogte innemen, verdwijnen helemaal (w.bukken,
   w.boekje, w.kantjes, w.bijnaongeluk, w.doorgeven, w.attractie).

**Kleinere terugkerende fouten.**
- **Cijfers en tekst buiten de twee uitzonderingen:** w.datum (18 06), w.bus (12), w.cijfer (8),
  w.gratis (€0), w.kilo (1kg) en w.explosiegevaar (EX, wel zoals op het echte bord).
- **Dubbele of bijna dubbele tekeningen:** be.w.inchecken = e.kaartje, w.afspraak = w.aangenomen,
  w.beschadiging ≈ w.beschadigd, w.ademen ≈ w.ademhalen, w.gereedschap ≈ w.gereedschapskist,
  w.kenteken ≈ w.kentekenplaat, w.leerdoel = e.doelwit, w.allergielijst ≈ w.allergenenlijst. Verder
  delen de drie gesprekken (eindgesprek, functioneringsgesprek, intakegesprek) één schema. In een
  plaatjeskeuze zijn zulke paren niet uit elkaar te houden.
- **Henk in te veel rollen:** baas, agent, bedrijfsarts, chef, cliënt, beveiliger. Als agent
  (w.agent) of cliënt (w.client, w.mantelzorger) werkt dat verwarrend.
- **Donkere voorwerpen zonder rand** verdwijnen op de donkere kaart: navy (w.bureaustoel,
  w.kl.pak, w.krik, w.laskap, w.hoek, w.huisartsenpost, w.euro, w.knieen, w.bedrijfskleding,
  i.do) en zwart (w.autosleutel, w.hek, w.lek, w.koffieautomaat, w.eigenaar, w.lamp). De regel
  over navyRim en de rand in PAL.steel staat al in tekenstijl.md, maar is hier nog niet toegepast.
- **Centraal perspectief en achtergronden** tegen de platte stijl: be.w.straat, w.gang, w.hal,
  w.afdeling, w.dekken (twee perspectieven door elkaar).

In totaal kregen 204 tekeningen een 6 of lager; de overige 635 vind ik goed (7 of hoger).


### Tellingen

Per cijfer (alleen de beoordeelde rijen; de overige 635 kregen 7 of hoger):

| cijfer | aantal |
|---|---|
| 2 | 1 |
| 3 | 9 |
| 4 | 40 |
| 5 | 118 |
| 6 | 36 |
| 7 of hoger (niet in de tabel) | 635 |

Per categorie:

| categorie | aantal |
|---|---|
| hand | 24 |
| mens | 25 |
| onduidelijk | 95 |
| druk | 31 |
| stijl | 11 |
| donker | 18 |

### De 25 slechtste

1. `w.knie` (onder de knie hebben) 2 [onduidelijk]
2. `w.buitenspelen` (buitenspelen) 3 [mens]
3. `w.bult` (de bult) 3 [mens]
4. `w.diarree` (de diarree) 3 [mens]
5. `w.groep` (de groep) 3 [mens]
6. `w.huiduitslag` (de huiduitslag) 3 [mens]
7. `w.leerling` (de leerling) 3 [mens]
8. `w.armbeschermer` (de armbeschermer) 3 [onduidelijk]
9. `w.dief` (de dief) 3 [onduidelijk]
10. `w.drukplek` (de drukplek) 3 [onduidelijk]
11. `w.bellen` (bellen) 4 [hand]
12. `w.handenwassen` (handen wassen) 4 [hand]
13. `w.krabben` (krabben) 4 [hand]
14. `w.leuning` (de leuning) 4 [hand]
15. `w.achternaam` (de achternaam) 4 [mens]
16. `w.afscheid` (het afscheid) 4 [mens]
17. `w.begroeten` (begroeten) 4 [mens]
18. `w.bewegingsmelder` (de bewegingsmelder) 4 [mens]
19. `w.boertje` (het boertje) 4 [mens]
20. `w.gaanzitten` (gaan zitten) 4 [mens]
21. `w.helpen` (helpen) 4 [mens]
22. `w.kwartsstof` (het kwartsstof) 4 [mens]
23. `w.adrenalinepen` (de adrenalinepen) 4 [onduidelijk]
24. `w.afplakken` (afplakken) 4 [onduidelijk]
25. `w.beugel` (de beugel) 4 [onduidelijk]

### Tabel: alle tekeningen met een 6 of lager (slechtste eerst)

| id | woord | cijfer | cat. | wat is er mis | wat helpt |
|---|---|---|---|---|---|
| `w.knie` | onder de knie hebben | 2 | onduidelijk | Een blauwe buis met een oranje bol, een rode bal en een losse werkschoen: geen been, geen knie, en het idioom ("onder de knie hebben": iets goed kunnen) komt niet over. | Niet letterlijk: een cast-Bust (expr pleased) die een taak vlot doet, met een groot vinkje; of een geknielde Figure met de knie duidelijk op de grond en de kniebeschermer. |
| `w.buitenspelen` | buitenspelen | 3 | mens | Kind met vlieger in de oude cartoonstijl (ronde kop, stipogen, staafarmen) (kinderopvang/buitenspelen.tsx). | Het herziene kind als Figure (bust.tsx-maten) met een bal op het gras. |
| `w.bult` | de bult | 3 | mens | Een groot, rond, blond kinderhoofd in de oude stijl, boos, met een rode bult (kinderopvang/bult.tsx): nieuw gezicht, buiten de cast. | Een CastHead of het herziene kinderhoofd met de bult op het voorhoofd en Hand side ertegen. |
| `w.diarree` | de diarree | 3 | mens | Kindfiguur in de oude stijl (ronde kop, paars lijf, stompe beentjes) naast een wc (kinderopvang/diarree.tsx). | Een Bust (expr disappointed) met Hand side op de buik, de wc klein opzij. |
| `w.groep` | de groep | 3 | mens | Vijf kinderhoofden in de oude cartoonstijl (ronde koppen, stipogen, geen nek) op een groene schijf; eigen tekening in kinderopvang/groep.tsx. | Drie kinderen in een stijl-B-kinderhoofd (zie ChildHead) in een kring op een kleed, met Amina als leidster. |
| `w.huiduitslag` | de huiduitslag | 3 | mens | Rond kindgezicht in de oude stijl met rode stippen (kinderopvang/huiduitslag.tsx): leest als mazelen of sproeten, niet als uitslag op de huid. | Een onderarm (limb) of open hand (Hand open) met een rode plek vol stipjes; geen gezicht. |
| `w.leerling` | de leerling | 3 | mens | ChildHead (group24.tsx) is te groot en te rond, met stipogen en een rode lach: een stripkind naast de volwassen cast. | ChildHead herzien naar de cast-gezichten (ooglidlijn, neuslijn, smallere kin, kleiner hoofd); dat repareert ook achternaam en familie. |
| `w.armbeschermer` | de armbeschermer | 3 | onduidelijk | Een blauwe plaat met een grijze koker schuin ervoor: geen arm, geen hand, geen mes; je ziet niet dat het een mouw om de arm is. | Een onderarm (limb) met een grijze snijbestendige mouw van pols tot elleboog, de hand in Glove kind="work", een mes klein ernaast. |
| `w.dief` | de dief | 3 | onduidelijk | Een grijze jas met een hand die een rode telefoon vastheeft: geen persoon, geen handeling; leest als "de jas". | Figure who="stranger" die een portemonnee uit een tas trekt (Motion-lijnen), of Hand pinch die iets uit een achterzak trekt. |
| `w.drukplek` | de drukplek | 3 | onduidelijk | De voet staat rechtop als een knots op een paars blok; op 160 en 48 px lees je geen hiel en geen liggend been. | Het been liggend van opzij (limb), de hiel op het matras, de rode plek groter. |
| `w.bellen` | bellen | 4 | hand | Hand pose="hold" van voren: de vingers liggen als horizontale staven over de telefoon, de duim is niet te zien. | De pose hold met een duim die zichtbaar langs de rand van het toestel ligt; of een Bust met de telefoon aan het oor. |
| `w.handenwassen` | handen wassen | 4 | hand | Twee zijhanden tegen elkaar onder de kraan vormen één bruine klont; geen vingers of duim te lezen. | De handen met ruimte ertussen, de ene over de andere, schuim erop; mouwen of een lichtere huidtint voor contrast. |
| `w.krabben` | krabben | 4 | hand | Zijhand van rechtsboven in een grijze mouw met lichte, klauwachtige vingers: leest als een robot- of dierenklauw; de huid valt weg tegen het wit (proefblad 5 december). | Een cast-mouwkleur in plaats van grijs, een donkerder huidtint tegen de lichte onderarm, de vingertoppen gebogen óp de rode krassen. |
| `w.leuning` | de leuning | 4 | hand | De vuist ligt bóven op de leuning in plaats van eromheen, aan een lange blauwe arm vanaf de onderrand. | Hand pose="grip" met de buis door GRIP en de duim eroverheen; onderarm schuin als limb. |
| `w.achternaam` | de achternaam | 4 | mens | ChildHead tussen Amina en Bram is te cartoonachtig; het naambordje boven drie hoofden zegt niet "achternaam". | Een formulier of naamkaart met twee regels, waarvan de tweede (achternaam) gemarkeerd; geen gezichten. |
| `w.afscheid` | het afscheid | 4 | mens | Een kind in de oude stijl (grote ronde kop, zwaaiende staafarmen) naast Henk in de deur: twee stijlen in één beeld. | Twee cast-busts die zwaaien (Hand open), de deur klein opzij. |
| `w.begroeten` | begroeten | 4 | mens | Twee kleine busts laag in beeld met de handdruk als platte bruine balk; de bovenste helft is leeg. | Kit-Handshake groot in het midden met de busts erachter (schaal 0,56, x 35,8 en 84,2). |
| `w.bewegingsmelder` | de bewegingsmelder | 4 | mens | Gezichtsloos paars poppetje met kale bol: niet de cast, niet de stranger. | Figure who="stranger" die door de detectieboog loopt, met een lampje dat aangaat. |
| `w.boertje` | het boertje | 4 | mens | BabyHead in de oude stijl (bolle wangen, rode blos), de klophand is een bosje vingers. | BabyHead naar stijl B (geen blos); Hand side plat op de rug van de baby. |
| `w.gaanzitten` | gaan zitten | 4 | mens | De oude gezichtsloze stokfiguur (lokale Figure in group43.tsx: paarse staaf-romp, pilbenen, voet met rx 4). | Figure uit bust.tsx met cast-hoofd; de lokale Figure in group43 verwijderen (ook "opstaan" gebruikt hem). |
| `w.helpen` | helpen | 4 | mens | Amina en Bram zitten achter de doos geperst; de doos dekt hun gezichten af. Lijkt op w.geholpen. | Twee Figures die samen een doos dragen (zoals geholpen) of één helpende hand onder de doos van de ander; geholpen en helpen moeten verschillen. |
| `w.kwartsstof` | het kwartsstof | 4 | mens | Een nieuwe persoon van opzij met grijs haar en doorzichtige longen: niet de cast, en het long-schema is medisch en klein. | Bust (Bram) zonder masker in een stofwolk met een rood uitroepteken; of de stofwolk boven een bordje met longen. |
| `w.adrenalinepen` | de adrenalinepen | 4 | onduidelijk | Vuist met pen op een blauwe pil: het dijbeen is niet te lezen. | Bovenbeen in een broek van opzij (limb) met de pen erop, het oranje dopje duidelijk. |
| `w.afplakken` | afplakken | 4 | onduidelijk | Een blauwe muur met een rol tape: niet te zien wat er wordt afgeplakt. | Een kozijn of plint met blauwe tape langs de rand en een kwast ernaast. |
| `w.beugel` | de beugel | 4 | onduidelijk | Jada's gezicht in een rood zitframe: leest als telefooncel of ruimtepak; de beugel over de schoot is niet te zien. | Een attractiekarretje van opzij met de gele beugel die over de schoot zakt (Arrow), een kleine Bust in de stoel. |
| `w.bitje` | het bitje | 4 | onduidelijk | Het bitje is een gele punt die op een potlood of pijlpunt lijkt. | Kort zeskant bitje met kruiskop, groot, met de schroevendraaier klein ernaast. |
| `w.dankjewel` | dank je wel | 4 | onduidelijk | Een losse hand met een koffiebeker zweeft naast Jada: wie geeft wat aan wie? | Jada met de hand op de borst en een bubbel met hartje; of één duidelijke overdracht van hand naar hand. |
| `w.glazuur` | het glazuur | 4 | onduidelijk | Tegel onder een glazen straal op een band: onleesbaar. | Een kopje of tegel, half met een glanzende laag (Shine), een kwast of dompelbak. |
| `w.glijlaken` | het glijlaken | 4 | onduidelijk | Bed met een blauwe rol en een hand: niet te zien dat een cliënt op een glad laken verschoven wordt. | Liggende figuur op een glanzend blauw laken, pijl opzij, twee handen aan het laken. |
| `w.graden` | de graden | 4 | onduidelijk | De thermometer lijkt een liniaal; het graden-ringetje staat los. | Thermometer met rood reservoir onder en de rode kolom; het ringetje klein bovenaan. |
| `w.hoekprofiel` | het hoekprofiel | 4 | onduidelijk | Een losse grijze strip zonder context. | Het profiel op een muurhoek in doorsnede, met de stuclaag erover. |
| `w.hygienesluis` | de hygiënesluis | 4 | onduidelijk | Een ruimte met wasbak, deur en pijl: geen sluis te herkennen. | Twee deuren achter elkaar met wasbak en laarzenwasser ertussen, de pijl erdoorheen. |
| `w.inhoud` | de inhoud | 4 | onduidelijk | Een open doos met blauw erin: zegt niet "lengte x breedte x hoogte". | Een balk met drie maatpijlen (zoals lengte en breedte) en de binnenkant gevuld. |
| `w.kamernummer` | het kamernummer | 4 | onduidelijk | Deur met een bordje met drie stippen en een wijzende vinger: de stippen lezen als "typen" of een bel. | Een emaille kamerbord in de stijl van het huisnummer (vraag de eigenaar of de cijfer-uitzondering mag), of een sleutelkaart met hetzelfde kleurbord als op de deur. |
| `w.kantjes` | de kantjes ervan aflopen | 4 | onduidelijk | Piepkleine Bram langs de rand van een scheef vlak met stippellijn: het idioom komt niet over en het figuur is op 48 px weg. | Een vloer die maar langs de randen geveegd is (midden vuil), met de bezem groot; of Bram (bust) met een lui gezicht naast half werk. |
| `w.kapot` | kapot | 4 | onduidelijk | Een hamer slaat op een rood ding: niet te zien wát kapot is; het lijkt op "slaan". | Een herkenbaar apparaat (telefoon, scanner) met een barst en een rood kruis. |
| `w.kasscherm` | het kasscherm | 4 | onduidelijk | Een kas met wat lijnen: het doek onder het dak is niet te zien. | Eén kap van de kas in doorsnede, het doek als duidelijk vlak dat dichtschuift (Arrow). |
| `w.klinknagel` | de klinknagel | 4 | onduidelijk | Een tang op een plaat: niet als klinknagel te lezen. | De klinknagel groot, in doorsnede door twee platen, met de kop. |
| `w.klos` | de klos | 4 | onduidelijk | Een blokje met een touwtje: niet te herkennen. | De klos op de hoek van een muur met de draad strak naar de volgende hoek. |
| `w.kruishout` | het kruishout | 4 | onduidelijk | Houten blok met een knop: niet te herkennen. | Het kruishout op de rand van een plank met de getrokken kraslijn. |
| `w.lagenmaatlat` | de lagenmaatlat | 4 | onduidelijk | Een houten lat zonder muur: niet te herkennen. | De lat tegen metselwerk, de streepjes op één lijn met de voegen. |
| `w.lamp` | de lamp | 4 | onduidelijk | De voorkant van een donkere auto met koplampen: leest als auto of koplamp, en verdwijnt op de donkere kaart. | Een hanglamp of bouwlamp met lichtstralen. |
| `w.lap` | de lap | 4 | onduidelijk | Grijze lap met gaten: leest als steen of meteoriet. | Een gekreukte doek met een olievlek, Hand side die ermee veegt. |
| `w.leegmaken` | leegmaken | 4 | onduidelijk | Een hand kiept een groene zak of koker; je ziet niet wat er geleegd wordt of waarin. | Een bak die schuin boven een container wordt gekiept, inhoud valt eruit, pijl. |
| `w.makkelijk` | makkelijk | 4 | onduidelijk | Jada met een groene halter in een bubbel: zegt niets. | Jada (pleased) die een lichte doos met één hand optilt, of een duim omhoog. |
| `w.doorgeven` | doorgeven | 4 | druk | Twee piepkleine figuren in veel wit; het briefje is nauwelijks te zien. | Busts groter, het briefje groot tussen twee Hand pinch, met een pijl. |
| `w.festival` | het festival | 4 | druk | Podium plus een menigte bolletjeshoofden: op 48 px een bonte vlek. | Alleen het podium met vlaggen en lichtbundels, of een polsbandje. |
| `w.datum` | de datum | 4 | stijl | De cijfers 18 en 06 staan in het plaatje; cijfers mogen alleen bij getalwoorden en het huisnummer. | Calendar mark met één omcirkelde dag en een pen die erop wijst. |
| `w.dekken` | de tafel dekken | 4 | stijl | De tafel van boven, het bord van opzij en een pijl ertussen: twee perspectieven door elkaar. | Tafel van voren met bord, mes, vork en glas, Hand side die het bord neerzet. |
| `w.eigenaar` | de eigenaar | 4 | donker | Man in donker pak met een hond: leest als "hondenbezitter"; het pak verdwijnt op de donkere kaart. | StrangerBust met een sleutelbos voor een bedrijfspand; rand in PAL.steel. |
| `be.w.leraar` | de leraar | 5 | hand | Henk's hand ligt tegen zijn wang en wijst naar achteren; de arm kruist het lichaam. | Henk wijst met gestrekte arm naar het bord (Hand point). |
| `e.vakbond` | (icoon) de vakbond | 5 | hand | Drie vuisten als blokken met streepjes, de middelste veel groter; geen duim te zien. | Hand pose="fist" in gelijke maat, schuin naar elkaar, met drie mouwkleuren. |
| `i.teamwork` | (icoon) samenwerken | 5 | hand | Gestapelde zijhanden van links en rechts: platte balken zonder duim. | Drie Hand side, verspringend gestapeld, de duimen duidelijk apart. |
| `w.aaien` | aaien | 5 | hand | De hand zweeft boven de kop van de hond en raakt hem niet. | Hand side plat óp de kop, korte Motion-lijn. |
| `w.aankleden` | aankleden | 5 | hand | Een trui wordt door twee losse paarse mouwen boven Henk gehouden: wie kleedt wie aan? | Henk die zelf een arm in een mouw steekt (Figure), of één helpende hand van opzij. |
| `w.aanwijzen` | aanwijzen | 5 | hand | Pose press (proefblad): de gekrulde vingers lezen op 160 px als gestapelde balken. | In de kit de gekrulde vingers als één vorm met een knokkellijn; de duim erlangs. |
| `w.afsluiten` | afsluiten | 5 | hand | De hand komt van onder en houdt de gele sleutel niet vast. | Hand pinch om de sleutel in het slot, met de draaipijl. |
| `w.afvinken` | afvinken | 5 | hand | Een lange paarse arm steekt recht omhoog van de onderrand. | Hand pinch met pen schuin over de lijst, kortere onderarm. |
| `w.begrijpniet` | ik begrijp het niet | 5 | hand | De schouderophaal-handjes zitten als klauwtjes aan de rand, zonder armen. | Beide handen open naar boven (Hand open), armen zichtbaar. |
| `w.blusdeken` | de blusdeken | 5 | hand | De hand onderaan is klein en geknikt; de zwarte trekbandjes zijn dun. | Hand grip om de lussen, de deken half uit het hoesje. |
| `w.briefje` | het briefje | 5 | hand | Pinch-hand van onder; de golflijnen op het papier lezen als water of handschrift. | Grijze tekstlijnen (#9aa5ab), het briefje schuiner, de hand groter. |
| `w.dichtdoen` | dichtdoen | 5 | hand | De open hand duwt tegen de deur maar leest als een stapel staven. | Hand side plat tegen de deur. |
| `w.drinken` | drinken | 5 | hand | De arm komt uit de rechteronderhoek, niet uit Amina's schouder. | Arm vanaf de schouder (limb), Hand grip om de fles. |
| `w.handje` | een handje helpen | 5 | hand | Een losse hand onder een doos met een pijl: "een handje helpen" komt niet over. | Twee handen die samen één doos tillen. |
| `w.huisbaas` | de huisbaas | 5 | hand | Henk's arm kruist zijn lichaam als navy balk. | Henk met sleutels voor zijn borst. |
| `w.kalmeren` | kalmeren | 5 | hand | De handen komen uit manchetten aan de kaartrand, niet uit Amina's armen. | Beide handen laag naar beneden, armen zichtbaar. |
| `w.leraar` | de leraar | 5 | hand | Zelfde tekening als be.w.leraar: arm kruist het lichaam, de hand wijst onduidelijk. | Zie be.w.leraar. |
| `w.lichtwerk` | licht werk | 5 | hand | De arm staat los van Amina, de doos klein. | Amina met een lichte doos in één hand. |
| `w.aanhouden` | aanhouden | 5 | mens | Henk houdt de arm van de stranger vast: de hand is een klont, de handeling vaag. | Beveiliger-bust met de hand op de schouder van de stranger. |
| `w.aanwijzer` | de aanwijzer | 5 | mens | Bram steekt een hand op voor een groene plaat; de vrachtwagen is niet te herkennen en de arm komt uit de borst. | Herkenbare achterkant van een vrachtwagen (lichten, wielen), Bram met beide armen in het stopgebaar. |
| `w.aflosser` | de aflosser | 5 | mens | Stijve figuren met paalbenen en blokkige lijven; wat er overgedragen wordt is klein. | Figure met step; het over te dragen ding groot tussen twee handen. |
| `w.agent` | de agent | 5 | mens | Henk (de baas) als politieagent: de cast als agent verwart. | Een agent met pet en uniform, gezicht van de stranger. |
| `w.buigen` | buigen | 5 | mens | Een onbekende man hurkt: niet de cast, en het lijkt op bukken. | Een gebogen buis of staaf met een pijl (buigen van materiaal), of Figure met cast-hoofd. |
| `w.handopsteken` | je hand opsteken | 5 | mens | De arm komt van de onderrand, niet uit Jada's schouder. | Arm aan de schouder (limb), hand iets kleiner. |
| `w.mantelzorger` | de mantelzorger | 5 | mens | Amina's arm als lange groene balk om een Henk in paars vest. | Amina naast een oudere persoon in stijl B. |
| `be.w.inchecken` | inchecken | 5 | onduidelijk | Precies dezelfde tekening als e.kaartje: de handeling inchecken is niet te zien. | Kaart tegen een kaartlezer met een vinkje (zoals w.inchecken). |
| `be.w.uitchecken` | uitchecken | 5 | onduidelijk | Een groene kaart met een kalender: geen handeling. | Kaart tegen een lezer met een pijl naar buiten. |
| `e.ketting` | (icoon) de ketting | 5 | onduidelijk | Twee schakels met een donkere balk ertussen: leest als halter of handboei. | Vijf schakels in grijs, de middelste opzij gedraaid. |
| `e.respect` | (icoon) respect | 5 | onduidelijk | Amina en Bram naast elkaar met een hart: geen buiging of aandacht te lezen. | Twee busts die elkaar aankijken en knikken. |
| `w.afkoelen` | afkoelen | 5 | onduidelijk | Een oranje staaf met golflijnen en een pijl omlaag: leest als worst. | Een pan of hete staaf met damp en een sneeuwvlok of thermometer die zakt. |
| `w.afprijzen` | afprijzen | 5 | onduidelijk | Het product is een taart of vis op een bord: geen winkelproduct. | Een pak of fles met een gele afprijssticker en een rode pijl omlaag. |
| `w.aftapplug` | de aftapplug | 5 | onduidelijk | Carter met plug en een druppel, plus een losse bout: twee onderwerpen. | De plug groot in de bodem van de carter, olie die eruit loopt in een bak. |
| `w.allergeen` | het allergeen | 5 | onduidelijk | Doos met lijst en een waarschuwingsdriehoek: zegt niet "voedsel dat ziek maakt". | Pinda, ei en tarwe op een bord met een waarschuwingsteken. |
| `w.allergielijst` | de allergielijst | 5 | onduidelijk | Klembord met pictogrammen en kruisjes: bijna gelijk aan allergenenlijst. | Laat één van de twee een eigen vorm hebben (menukaart tegenover persoonlijke lijst met foto). |
| `w.apartzetten` | apart zetten | 5 | onduidelijk | Honden in hokken met een pijl: het woord gaat over dingen of producten apart zetten. | Een rij dozen, één met een pijl opzij gezet. |
| `w.bakker` | voor de bakker | 5 | onduidelijk | Brood met koksmuts: leest als bakkerij. | Een stapel werk met een groot vinkje. |
| `w.barst` | de barst | 5 | onduidelijk | Een grijze schijf met een zwarte barst: welk voorwerp is het (bord, tegel, steen)? | Een wandtegel of betonmuur van voren met een barst; het voorwerp herkenbaar maken. |
| `w.bedhek` | het bedhek | 5 | onduidelijk | Het bed met hekjes: het hek valt weg tussen de spijlen van het bed. | Het hek in een eigen kleur (PAL.sky), half omhoog, met een pijl. |
| `w.bedrijfsleider` | de bedrijfsleider | 5 | onduidelijk | Amina met een grote gele sleutel: "bedrijfsleider" komt niet over. | Amina met sleutelbos voor een winkelpui, of een leidersbadge. |
| `w.berm` | de berm | 5 | onduidelijk | Weg en gras van boven met een paaltje: de berm is niet als strook naast de weg te lezen. | Weg van opzij in doorsnede, de grasstrook ernaast met een maaier of paaltje. |
| `w.beschadiging` | de beschadiging | 5 | onduidelijk | Bijna dezelfde tekening als w.beschadigd (doos met gat). | Eigen beeld: een kras of deuk op een product met een vergrootglas. |
| `w.bevestigen` | bevestigen | 5 | onduidelijk | Een plank op een muur met schroeven en een bitje: wat er gebeurt, is niet duidelijk. | Een plank aan de muur met de boor die de schroef indraait. |
| `w.blad` | geen blad voor de mond nemen | 5 | onduidelijk | Henk met een blad en een rood kruis: idioom onduidelijk. | Henk die eerlijk iets zegt (bubbel), zonder blad. |
| `w.bon` | de bon | 5 | onduidelijk | Drie bonnetjes met een pijl: leest als lijsten. | Eén bon die van het notitieblok van de ober naar het keukenrek gaat. |
| `w.braam` | de braam | 5 | onduidelijk | Een buiseinde met een zwart rafelrandje: de braam is te klein. | Een vergrote rand (inzet met vergrootglas) met de scherpe braam. |
| `w.bruto` | bruto | 5 | onduidelijk | Een stapel munten: geen verschil met andere geldwoorden. | Munten vóór een loonstrook met een plusteken, tegenover netto. |
| `w.buddy` | de buddy | 5 | onduidelijk | Jada en Bram met een pijl en een wijsvinger: "buddy" komt niet over. | Bram met een hand op de schouder van een nieuwe collega. |
| `w.bunker` | de bunker | 5 | onduidelijk | Een betonbak van boven met hout erin: perspectief van boven, niet te herkennen. | Drie betonvakken van voren, één vol hout. |
| `w.cent` | de cent | 5 | onduidelijk | De koperen munt met reliëf leest als koekje of plak salami. | Een kleine koperen munt met een gladde rand, naast een grotere euromunt voor de schaal. |
| `w.commode` | de commode | 5 | onduidelijk | Een kast met een groen vlak bovenop: dat het een verschoontafel is, zie je niet. | Kast met verschoonkussen en een luier erop. |
| `w.deuk` | de deuk | 5 | onduidelijk | Een grijs paneel met een kuil: zonder context geen deuk in iets herkenbaars. | Een autoportier of een blik met de deuk en een schaduw erin. |
| `w.dichtbij` | dichtbij | 5 | onduidelijk | Amina met doos en pijlen naar binnen: "dichtbij" is niet te zien. | Twee dingen vlak bij elkaar met een korte maatpijl (tegenover "ver"). |
| `w.dienst` | de dienst | 5 | onduidelijk | Een hesje met een klok: zegt niet "dienst". | Een rooster met één gemarkeerde dag en een klok. |
| `w.douchestoel` | de douchestoel | 5 | onduidelijk | Stoel, druppels en een douche schuin erboven: druk en schuin perspectief. | Een witte stoel met gaten in de zitting, recht van voren, de douchekop erboven. |
| `w.draaihek` | het draaihek | 5 | onduidelijk | Een kast met een draaiende arm: het draaihek is niet te herkennen. | Draaihek van voren met drie armen en een draaipijl. |
| `w.druppelaar` | de druppelaar | 5 | onduidelijk | Een slang met een druppel boven een blok: geen plant, geen pot. | Een pot met een plantje en de druppelpen in de grond. |
| `w.eindgesprek` | het eindgesprek | 5 | onduidelijk | Twee busts achter een papier: niet te onderscheiden van functioneringsgesprek en intakegesprek. | Eigen kenmerk: de laatste dag op een kalender of een vlag. |
| `w.etiketpistool` | het etiketpistool | 5 | onduidelijk | Leest als föhn of strijkijzer. | Een rol etiketten die eruit komt, prijsetiket ervoor. |
| `w.fase` | de fase | 5 | onduidelijk | Bram op gekleurde chevrons: abstract. | Drie treden in drie kleuren, Bram op de middelste. |
| `w.functioneringsgesprek` | het functioneringsgesprek | 5 | onduidelijk | Zelfde schema als eindgesprek en intakegesprek. | Een stijgende lijn of duim omhoog op het papier. |
| `w.gebit` | het gebit | 5 | onduidelijk | Een wijd open mond met tanden: leest als grimas. | Een los gebit met tandvlees, zonder lippen. |
| `w.gelaatsscherm` | het gelaatsscherm | 5 | onduidelijk | Het scherm voor de helm leest als kooi of lasmasker. | Een helder doorzichtig scherm (ice) voor een gezicht. |
| `w.glasbreuk` | de glasbreuk | 5 | onduidelijk | Een pot met rood etiket die breekt. | Een ruit met een barst en scherven. |
| `w.gloeiend` | gloeiend | 5 | onduidelijk | Gloeiend metaal op een bank: moeilijk te lezen. | Een staaf die rood-oranje gloeit, hittelijnen. |
| `w.hoofd` | het hoofd | 5 | onduidelijk | Henk met een hand op het hoofd en pijnstreepjes: leest als hoofdpijn. | Het hoofd met een omcirkeling, zonder pijn. |
| `w.huid` | de huid | 5 | onduidelijk | Onderarm met vergrootglas: leest als "onderzoeken". | Een vergroot stukje huid, of een hand met de huid duidelijk. |
| `w.inhouding` | de inhouding | 5 | onduidelijk | Loonstrook met pijl en munt: lijkt op brutoloon. | Een munt die eraf gaat, met een rood minteken. |
| `w.inlener` | de inlener | 5 | onduidelijk | Fabriek met pijl naar een winkeltje: abstract. | Bedrijfspand met een persoon die vanaf een uitzendbureau-loket binnenloopt. |
| `w.intakegesprek` | het intakegesprek | 5 | onduidelijk | Zelfde schema als eindgesprek en functioneringsgesprek. | Een leeg formulier met pen en een welkomstgebaar. |
| `w.kabelgoot` | de kabelgoot | 5 | onduidelijk | Schuine goot met drie kabels: te dun en te klein op 48 px. | De goot recht van voren in doorsnede, kabels groter. |
| `w.kalk` | de kalk | 5 | onduidelijk | Blauwe tegels met witte vlekken en een kraan: de vlekken lezen als sneeuw. | Een kraan met een witte korst op de tuit en een druppel. |
| `w.kieplift` | de kieplift | 5 | onduidelijk | Container op een truck: de lift is niet te zien. | De container die gekiept wordt, met pijl. |
| `w.klagen` | klagen | 5 | onduidelijk | Amina met een boze bubbel naast Bram. | Amina met een klachtenformulier. |
| `w.kolomboormachine` | de kolomboormachine | 5 | onduidelijk | Groene machine met rode hendels: de boor en de kolom zijn niet te zien. | De kolom recht, de boor zichtbaar boven een werkstuk. |
| `w.kop` | de kop | 5 | onduidelijk | Een baksteen met een pijl: "de kop" (de korte kant) is niet gemarkeerd. | De korte kant van de steen in een andere toon, de pijl ernaar. |
| `w.koppeling` | de koppeling | 5 | onduidelijk | Een geel blok tussen twee buizen: leest als een klem. | Twee buizen met een moerkoppeling die ze verbindt, groter. |
| `w.kruisbesmetting` | de kruisbesmetting | 5 | onduidelijk | Twee kommen met een pijl en een uitroepteken. | Snijplank met rauw vlees en sla, rode pijl. |
| `w.laarzenwasser` | de laarzenwasser | 5 | onduidelijk | Machine met borstels: niet duidelijk. | Laars tussen borstels. |
| `w.laken` | het laken | 5 | onduidelijk | Een wit-blauw vlak schuin op een bed: leest als matras. | Een laken dat over een bed gespannen wordt, de hoek ingestopt. |
| `w.lasklem` | de lasklem | 5 | onduidelijk | Twee klemmetjes met draden: te klein en lijkt op een stekker. | Eén klem groot met de hendel open en een draad erin. |
| `w.latedienst` | de late dienst | 5 | onduidelijk | De zonsondergang leest als ei; de klok staat op 12.15. | Maan en klok op 15.00. |
| `w.licht` | het licht | 5 | onduidelijk | Fietslamp met straal: leest als fiets. | Een lamp met stralen. |
| `w.lijmkam` | de lijmkam | 5 | onduidelijk | Een grijze kam op een plaat: de tanden en de lijmribbels zijn te fijn. | De kam schuin met grote tanden, de ribbels in de lijm duidelijk. |
| `w.maat` | de maat | 5 | onduidelijk | Een grijs blok met een pijl erboven: zegt niet "de maat". | Meetlint langs een voorwerp met de pijl. |
| `w.mal` | de mal | 5 | onduidelijk | Een plaat met gele klemmen: wat de mal doet, zie je niet. | Een onderdeel dat precies in de uitsparing van de mal valt. |
| `w.aankijken` | aankijken | 5 | druk | Twee kleine busts, een stippelpijl en een bubbel: op 48 px één vlek. | De hoofden groter en naar elkaar gedraaid; pijl en bubbel weg. |
| `w.afbouwen` | afbouwen | 5 | druk | Steigerframe, klein figuur, grote pijl en planken: op 48 px dunne lijnen. | Een tent of podium waarvan de delen naar een stapel gaan, zonder figuur. |
| `w.afgeven` | afgeven | 5 | druk | Twee losse handen, portemonnee, balie en bel: te veel delen. | Eén hand die iets op de balie legt, met pijl; de bel weg. |
| `w.aflopen` | aflopen | 5 | druk | Contract, tijdlijn, klok en vlag: te veel delen. | Contract met een kalender waarop de laatste dag omcirkeld is. |
| `w.afpakken` | afpakken | 5 | druk | Paspoort, twee handen, uitroepteken en pijl verspreid; op 48 px losse snippers. | Handen dichter bij elkaar, paspoort groot in het midden, uitroepteken weg. |
| `w.afwegen` | afwegen | 5 | druk | Arm, schep, emmer, weegschaal en wijzerplaat: te veel delen. | Alleen de weegschaal met bak en de schep erboven. |
| `w.attractie` | de attractie | 5 | druk | Achtbaan met piepkleine mensjes. | De lus groter, de mensjes weg. |
| `w.bedanken` | bedanken | 5 | druk | Jada geeft bloemen en een kaart aan Henk, met hart: druk en klein. | Jada met de bloemen naar Henk, hart weg. |
| `w.begeleider` | de begeleider | 5 | druk | Henk's arm schiet als navy balk naar de machine; twee busts plus machine. | Twee busts, Henk wijst naar een kleine machine opzij. |
| `w.bestelling` | de bestelling | 5 | druk | Bubbel met bord plus notitieblok, pen en hand. | Alleen het notitieblok met de pen en een klein bordje erop. |
| `w.betermelden` | betermelden | 5 | druk | Bram met telefoon, zon, vinkje en geluidsgolfjes. | Bram met telefoon en een groot vinkje; zon weg. |
| `w.bijnaongeluk` | het bijna-ongeluk | 5 | druk | Kleine Amina en kleine heftruck met veel wit. | Heftruck en figuur groter en dichter bij elkaar. |
| `w.boekje` | buiten je boekje gaan | 5 | druk | Een piepklein figuurtje loopt van een open boek af. | Figuurtje groter, één voet buiten de rand. |
| `w.bukken` | bukken | 5 | druk | Amina is piepklein in de hoek; op 48 px niet te lezen. | Figure groter, plant kleiner. |
| `w.cursus` | de cursus | 5 | druk | Bord, wijzende Henk en ruggen van leerlingen. | Bord en Henk, leerlingen weg. |
| `w.damp` | de damp | 5 | druk | Amina klein in de hoek, de emmer groot. | Amina groter, de damp naar haar gezicht. |
| `w.doorverbinden` | doorverbinden | 5 | druk | Telefoon, grote pijl en Henk met telefoon. | Twee telefoons met een pijl ertussen. |
| `w.doorwerken` | doorwerken | 5 | druk | Bram, doos, pijl en een fabriek. | Bram aan het werk naast een klok die doorloopt. |
| `w.examen` | het examen | 5 | druk | Amina half verstopt achter het formulier; timer los. | Amina boven het papier zichtbaar, timer groter. |
| `w.facen` | facen | 5 | druk | Rij producten, pijl en hand: op 48 px een blok. | Drie pakken, het voorste naar voren getrokken (pijl). |
| `w.flauwvallen` | flauwvallen | 5 | druk | Amina knielt bij een liggende Bram: twee figuren door elkaar. | Alleen Bram die wegzakt, met sterretjes rond het hoofd. |
| `w.grondstof` | de grondstof | 5 | druk | Zakken en vaten op pallet: veel kleine delen. | Eén grote zak met korrels. |
| `w.heterdaad` | op heterdaad | 5 | druk | Oog, stippellijn, hand en tas. | Het oog weg; de hand in de tas groot. |
| `w.huur` | de huur | 5 | druk | Huis, kalender, munt en pijl. | Huis, munt en pijl; kalender weg. |
| `w.inklokken` | inklokken | 5 | druk | Prikklok, pasje, hand en een groot uitgangsteken. | Prikklok en pasje met een pijl. |
| `w.instappen` | instappen | 5 | druk | Amina klein in een busje. | De deur groot, het figuur groter. |
| `w.jaaropgave` | de jaaropgave | 5 | druk | Document met veel fijne regels. | Minder regels, een groot jaar-teken (twaalf vakjes). |
| `w.bus` | de bus | 5 | stijl | Lijnnummer "12" op het busje: cijfers zijn hier niet toegestaan. | Het lijnbord leeg of met een gekleurd blokje. |
| `w.cijfer` | het cijfer | 5 | stijl | Een groot rood cijfer 8: cijfers buiten getalwoorden en het huisnummer zijn niet toegestaan. | Laat de eigenaar beslissen of "het cijfer" een derde uitzondering wordt; anders een rapport met een rood omcirkeld vak. |
| `w.gratis` | gratis | 5 | stijl | Prijskaart met "€0": een cijfer en een valutateken als tekst. | Prijskaartje met een doorgestreepte munt en sparkles. |
| `w.hal` | de hal | 5 | stijl | Een hal in centraal perspectief. | Een ingang van voren met tegelvloer. |
| `w.kilo` | de kilo | 5 | stijl | "1kg" in letters en cijfer op het gewicht. | Gewicht op een weegschaal met een pak suiker; of de eigenaar staat het label toe. |
| `w.knieen` | de knieën | 5 | donker | Benen zonder lijf; de navy broek verdwijnt op de donkere kaart. | Rand in PAL.navyRim op de broek; kniebeschermers groter. |
| `w.beluisteren` | beluisteren | 6 | hand | Hold-hand met staafvingers, geen duim. | Duim zichtbaar. |
| `w.latenzien` | laten zien | 6 | hand | Hold-hand met staafvingers; de arm is een gele balk. | Arm uit de schouder, duim zichtbaar. |
| `w.dodehoek` | de dode hoek | 6 | mens | Gezichtsloos paars poppetje in de dode hoek. | Figure who="stranger". |
| `w.familie` | de familie | 6 | mens | ChildHead in het midden is te cartoonachtig. | Herziene ChildHead. |
| `w.fietser` | de fietser | 6 | mens | Gezichtsloos figuur op de fiets, niet de cast. | Figure met cast-hoofd. |
| `w.gevallen` | gevallen | 6 | mens | Henk's hoofd op een paars klontlijf met pilbenen. | Figure uit bust.tsx, liggend. |
| `w.aangenomen` | aangenomen | 6 | onduidelijk | Gelijk aan w.afspraak. | Zie w.afspraak. |
| `w.ademhalen` | ademhalen | 6 | onduidelijk | Bijna gelijk aan w.ademen (bust met luchtgolven). | Eén van de twee met een diepe inademing (de golven naar de mond toe). |
| `w.afspraak` | de afspraak | 6 | onduidelijk | Precies dezelfde handdruk met vinkje als w.aangenomen. | Een handdruk boven een getekend papier voor afspraak; aangenomen met een contract of badge. |
| `w.beker` | de beker | 6 | onduidelijk | Met de deksel leest de beker als tuitbeker. | Gewone beker met oor, zonder deksel. |
| `w.bijna` | bijna | 6 | onduidelijk | Lichtgrijze balk valt bijna weg op de witte kaart. | Donkerder spoor. |
| `w.gereedschapskist` | de gereedschapskist | 6 | onduidelijk | Bijna gelijk aan w.gereedschap. | Gereedschap los op een rij; de kist dicht. |
| `w.kentekenplaat` | de kentekenplaat | 6 | onduidelijk | Bijna gelijk aan w.kenteken. | Kenteken: de tekens vergroot; plaat: de losse plaat met schroeven. |
| `w.leerdoel` | het leerdoel | 6 | onduidelijk | Dezelfde roos als e.doelwit. | Een roos met een boek of leerling ernaast. |
| `w.bewegen` | bewegen | 6 | druk | Jada als klein figuur: op 48 px een streepje. | Figuur groter. |
| `w.carpoolen` | carpoolen | 6 | druk | Vier kleine gezichtjes in een auto. | Twee gezichten groter. |
| `be.w.straat` | de straat | 6 | stijl | Weg in centraal perspectief, anders dan de platte stijl. | De straat van opzij met huizen en een stoep. |
| `w.afdeling` | de afdeling | 6 | stijl | Drie busts in een lichtblauwe kamer met achtergrond: tegen "geen achtergrond". | Busts aan een tafel zonder kamer. |
| `w.explosiegevaar` | het explosiegevaar | 6 | stijl | "EX" als letters, al staat het zo op het echte bord. | Laat de eigenaar dit als bord-uitzondering vastleggen. |
| `w.gang` | de gang | 6 | stijl | Gang in centraal perspectief. | Gang als doorsnede. |
| `e.hengel` | (icoon) phishing / de hengel | 6 | donker | De donkere telefoon met haak verdwijnt op de donkere kaart; de lijn is dun. | Rand in PAL.steel om de telefoon, lijn dikker. |
| `e.kompas` | (icoon) het kompas | 6 | donker | De navy rand van het kompas verdwijnt op de donkere kaart. | Rand in PAL.navyRim. |
| `i.do` | (icoon) Instructies | 6 | donker | De navy mouw verdwijnt op de donkere kaart; alleen hand en ring blijven. | navyRim op de mouw. |
| `w.autosleutel` | de autosleutel | 6 | donker | Zwarte sleutel op de donkere kaart: alleen de knopjes blijven. | Rand in PAL.steel zoals de zonnebril. |
| `w.bedrijfskleding` | de bedrijfskleding | 6 | donker | Navy overall verdwijnt op de donkere kaart. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.bureaustoel` | de bureaustoel | 6 | donker | Navy stoel verdwijnt op de donkere kaart. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.euro` | de euro | 6 | donker | Navy munt valt weg, alleen de sterren blijven. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.hek` | het hek | 6 | donker | Zwart hek op de donkere kaart. | Rand in PAL.steel. |
| `w.hoek` | de hoek | 6 | donker | Navy winkelhaak valt weg. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.huisartsenpost` | de huisartsenpost | 6 | donker | Donkerblauw huis op de donkere kaart. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.kl.maan` | de maan | 6 | donker | De navy schijf achter de maan valt weg. | Lichtere schijf of rand. |
| `w.kl.pak` | het pak | 6 | donker | Navy pak verdwijnt op de donkere kaart. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.koffieautomaat` | de koffieautomaat | 6 | donker | Donkere automaat verdwijnt op de donkere kaart. | Rand in PAL.steel. |
| `w.krik` | de krik | 6 | donker | Navy auto op de krik verdwijnt. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.laskap` | de laskap | 6 | donker | Navy laskap: alleen het vizier blijft over. | Rand in PAL.navyRim (2,6 breed onder de vulling, 1,3 zichtbaar), zoals Henk's jas. |
| `w.lek` | lek | 6 | donker | Donkere band op de donkere kaart. | Rand in PAL.steel. |

## Oordeel tekeningen, deel b (839 tekeningen: w.matras t/m w.zwerfafval en 12 zg.-gezegden)

Gekeken: elke tekening op 160 px (licht), op 48 px op het donkere kaartje (#2b2f33), en 131 tekeningen met handen of mensen extra groot (230 px). Werkmap: deze map (s160-*.png, d48-*.png, z-*.png).

### Algemeen oordeel

**Sterk.** De dingen: gereedschap, machines, voertuigen, borden en verpakkingen zijn bijna altijd goed. Vlak, rustig, in PAL-kleuren, en ook op 48 px te herkennen (noodstop, nooduitgang, pion, olievat, rolcontainer, waterpas, veiligheidsschoenen, verbodentoegang, verzamelplaats, de getallabels). De veiligheidsborden volgen ISO 7010 netjes. Van de 839 krijgen er 607 een 7 of hoger.

**Zwak.** Zodra er een mens, een hand of een begrip in moet, zakt het niveau. Het gaat vooral mis op vier punten: (1) handen die nog steeds blokken met gestapelde balken zijn, (2) kinderen en een paar volwassenen in de oude cartoonstijl, (3) kleine figuurtjes in scènes, die op 48 px een vlek worden, en (4) abstracte woorden met een tekening die niets of iets anders zegt.

### Terugkerende fouten (en waar ze vandaan komen)

1. **De kit-poses `hold` en `grip` zelf** (`Hand` in src/pictures/kit.tsx). Op 160 px is de hand een rechthoekig blok met vier gelijke balken: geen zichtbare duim, een harde manchet, en vaak groter dan het gezicht. `hold`: rust, oproepen, telefoontje, strijkvaatje, ziekmelden, opbergen, uitpakken, storen. `grip`: rijden, snoeien, scheren, tandenpoetsen, stelen. De poses `open`, `side`, `press` en `pinch` zijn veel beter (nee, polsbandje, ophangen, opnemen, opschrijven, pinnen, wond). Herstel dit eerst in de kit: duim over de vingers, getapste vingers die elkaar overlappen, een ronde pols, en een kleinere schaal (0.65–0.75) naast een bust.

2. **Handen en armen die niet aan het lichaam vastzitten.** Een hand komt uit een losse mouw van rechtsonder in plaats van van de schouder van de persoon, of zweeft: neezeggen, signaalgever, opwachten, vraagstellen, weigeren, waarschuwen, nogeenkeer, misselijk, trakteren, observeren (pen zonder hand), monteur (sleutel zonder hand). Soms heeft de mouw ook de verkeerde kleur (rondleiding: Amina met een blauwe arm).

3. **`ChildHead` (23 keer gebruikt) is de oude cartoonstijl**: rond hoofd, stipogen, blos. peuter, mentor, ouder, toezicht, oppas, temperaturen, ziekkind, zindelijk, wennen, observeren, pedagogischmedewerker. Ook eigen cartoonkoppen: overgeven en verslikken (kinderopvang/), het jongetje in hotel/meetlat en hotel/verdwaald. Eén kind in stijl B maken en het overal vervangen lost in één keer ongeveer 15 tekeningen op.

4. **Eigen figuren in plaats van `Figure`/`Bust`**: opstaan (`RisingFigure` in group43, een figuur zonder gezicht), rugpijn (afval/rugpijn, streepfiguur), rechtop (veilig5, `Slab`), ploeg (proces/ploeg), zitmaaier (groen/), treeplank (afval/), vallen (group7: `Capsule`-ledematen met ballen als handen). Ze hebben stijve benen, een hoofd zonder gezicht of een te klein hoofd, en vallen uit de cast.

5. **De cast in de verkeerde kleren**: Henk in paars (reanimeren, wassen), vier cast-leden in hetzelfde oranje vest (ploeg), Amina als rechter in toga.

6. **Te kleine mensen in scènes** (druk op 48 px): pesten, ploegwissel, wachtrij, ontruimen, ontmoetingspunt, meelopen, omlopen, ondernemingsraad, menigte, technischedienst, terugkomen. Er zijn vaak meer dan twee onderwerpen, en de mensen beslaan 15–30 % van het vlak.

7. **Tekst en cijfers**: pincode (0–9), meterstand (0000), schelden (letters Z, D), spellen (ABC), tolk, vertalen, vertaalapp en vertaling (pseudo-schrift dat als letters leest).

8. **Donkere dingen zonder lichte rand** (de regel uit tekenstijl.md): schaal, remblok, snoer, vuilniszak, zwaar, toetsenbord, stoplicht, de sturen van rijden en toeteren, verdachte, overval, surveilleren, omlopen, ploegwissel, nachtdienst, mestkelder.

9. **Paren die op elkaar lijken** (in een plaatjeskeuze niet te scheiden): week, weekend en zaterdag; stilstaan en stilstand; melding en meldpunt; winkelhaak, zwaaihaak en verstekhaak; spreken en stem; vertalen, vertaling en vertaalapp.

10. **Een teken dat het tegendeel zegt**: mengen (een rood kruis boven de emmer = "niet mengen"), naast (een pijl de bak in = "weggooien"), stelen (pakken + kruis = "niet pakken" of "uitverkocht").

### Tabel: alle tekeningen met een 6 of lager (van slechtst naar best)

Categorie: hand / mens / onduidelijk / druk / stijl / donker (verdwijnt op het donkere kaartje).

| id | woord | cijfer | categorie | wat is er mis | wat helpt |
|---|---|---|---|---|---|
| w.opstaan | opstaan | 3 | mens | Eigen 'RisingFigure' (group43): paarse romp, huidkleurige bal als hoofd zonder gezicht of haar; geen cast, geen vreemde. Leest als een pop. | Figure van een cast-lid (bv. Henk) dat net overeind komt voor de stoel; pijl houden. |
| w.overgeven | overgeven | 3 | stijl, mens | Eigen rond cartoonhoofd (blond, geen cast) op een rode pil als lijf; oude stijl. Groene straal is het enige teken. | Bust/CastHead die voorover over de emmer buigt, hand op de buik (pose side); ziek gezicht uit de cast-expressies. |
| w.verslikken | zich verslikken | 3 | stijl, mens | Rond cartoonjongetje (bolle kop, wangblos, grote mond) dat nergens in de cast past; hand met paarse mouw klopt op de rug. | Cast-bust (of kind in stijl B) die hoest, hand voor de mond; kleiner stukje eten met boogje naar de keel. |
| w.peuter | de peuter | 3 | stijl, mens | ChildHead: stipogen, rond hoofd, blos, poppenlijfje: de oude cartoonstijl, niet stijl B. Valt op naast elke cast-bust. | Eén kind-ontwerp in stijl B maken (kleine kop, eigen neuslijn, rustige mond) en ChildHead in alle 23 tekeningen vervangen. |
| w.wennen | wennen | 3 | mens, onduidelijk | Rode broekspijpen van een afgesneden volwassene, een kind met beer en Amina: drie losse dingen, geen verhaal. Wie went waar? | Eén scène: kind met knuffel klampt zich aan de ouder in de deur, juf (Amina) knielt; of kind met jas aan de kapstok. |
| w.uier | de uier | 3 | onduidelijk | Close-up in een ronde lens: roze 'vingers' op wit, leest als een handschoen of een koeienvlek; zonder koe geen uier. | Koe van opzij (kit van 'melken'), uier groot en roze onder de buik, eventueel licht uitgelicht. |
| w.vastzetten | vastzetten | 3 | onduidelijk | Grijs plat ding op een blauw blok met een boogpijl: niet te zien dat het een moer of klem is, of dat iets vast gaat. | Moersleutel (grip-hand) op een zeskantmoer op een plaat, draaipijl met de klok mee, eventueel een vinkje. |
| w.mengen | mengen | 4 | onduidelijk | Rood kruis boven de emmer zegt 'niet mengen': het tegendeel van het woord dat geleerd wordt. | Kruis weg; twee stromen in één emmer met een roerstok. Wil de les 'nooit mengen' zeggen, dan hoort dat bij een ander woord/zin. |
| w.rugpijn | de rugpijn | 4 | mens, stijl | Eigen streepfiguur: lijf als dikke streep, rond hoofd zonder gezicht, cirkel als hand. Oude stijl. | Figure van opzij, licht voorover, hand (side) op onderrug, pijnstreepjes; cast-gezicht van opzij of BackView. |
| w.rechtop | rechtop | 4 | mens | Eigen 'Slab'-figuur van opzij: dun, kleine kop, stijve arm; staat naast een groene paal (schietlood?) die niets zegt. | Figure van opzij met rechte rug, en een groene rechte lijn langs de rug; of rug-krom vs rug-recht met vinkje. |
| w.telefoontje | het telefoontje | 4 | hand | Hold-hand met telefoon is groter dan Brams gezicht, oranje arm als dikke balk. | Hand op schaal ca. 0.7 tegen het oor, mouw in Brams kleur; geluidsgolven houden. |
| w.strijkvaatje | het strijkvaatje | 4 | hand | Hold-hand onder de pot als blok met gestapelde balken, houdt het hengsel niet vast. | Grip-hand om het hengsel, kwast in de pot; hand op schaal 0.85. |
| w.meetlat | de meetlat | 4 | mens, stijl | Eigen getekend jongetje (rode jas, blauwe pet, ronde kop): geen cast, cartoonstijl; de paal leest als slagboom of meetpaal van de weg. | Kind in stijl B naast een duidelijke meetlat met dwarsarm boven het hoofd en een streep; groter in beeld. |
| w.verdwaald | verdwaald | 4 | stijl, mens | Hetzelfde eigen jongetje als bij meetlat, cartoonkop met grote pet; leest als 'kind'. | Cast-bust of Figure met een kaart/telefoon en een vraagteken; of de vreemde met wegwijzers. |
| w.temperaturen | temperaturen | 4 | stijl | ChildHead (cartoonkind) met een thermometer in het oor. | Kind in stijl B of volwassen cliënt (Henk) met oorthermometer in de hand van de verzorger. |
| w.naast | naast | 4 | onduidelijk | Koelkast en bak met een pijl omlaag in de bak: leest als 'weggooien' of 'erin'. 'Naast' is niet te zien. | Twee gelijke dozen naast elkaar op de grond, één gemarkeerd; geen pijl omlaag. |
| w.neezeggen | nee zeggen | 4 | hand | Klein handje zweeft rechts naast Bram, los van zijn lichaam en te klein; de bubbel met kruis doet al het werk. | Kit-pose open als Brams eigen hand voor zijn borst (schaal ca. 0.7) met mouw, of alleen bubbel + hoofdschud-lijntjes. |
| w.sorteren | sorteren | 4 | mens | Jada's armen zijn blauwe pijlpunten: leest als armen die pijlen zijn; tomaten en kratten klein. | Hands (pinch/hold) die rood links en groen rechts leggen; pijlen los boven de kratten. |
| w.roddelen | roddelen | 4 | mens | Amina van achteren is een paarse duimvorm; Bram fluistert met een handje; geheel klein en laag. | Twee busts dicht bij elkaar met hand aan de mond, een derde (BackView) duidelijk als persoon met schouders. |
| w.oogdouche | de oogdouche | 4 | onduidelijk, mens | Een los oog in een huidvlek hangt boven een groene bak: vervreemdend en eng; geen hoofd. | Bust die zich over de oogdouche buigt, twee stralen naar de ogen; of alleen de groene oogdouche met stralen. |
| w.overval | de overval | 4 | stijl, donker | Overvaller is een eigen zwarte ronde kop met bivakmuts (geen 'stranger'), verdwijnt op het donkere kaartje; geldzak klein. | StrangerBust met muts en lichte rand (steelDark/steel), Henk met handen omhoog vooraan. |
| w.pesten | pesten | 4 | mens, druk | Vier mensen klein in het onderste derde; op 48 px een vlek; wijzende hand piepklein. | Twee personen groot: twee wijzen/lachen, de derde (Jada) apart met hangend hoofd; vlak vullen. |
| w.schaafwond | de schaafwond | 4 | onduidelijk | Been als gebogen bruine stok met rode schoen leest als arm; pleister zweeft los. | Knie van voren met opgerolde broek, rood geschaafd vlak; of een onderarm met schaafplek, pleister ernaast. |
| w.prikken | prikken | 4 | onduidelijk, hand | Gele (handschoen)vinger als platte balk raakt een zwarte klodder met een oranje naaldje: niet te zien wat prikt en waarin. | Vinger (pose press) die een naald/scherf raakt, bloeddruppel, pijnstreepjes; of een naald uit een vuilniszak tegen een hand. |
| w.stelen | stelen | 4 | onduidelijk, hand | Hand (grip, grijze mouw) pakt blik uit schap met rood kruis: leest als 'niet pakken' of 'uitverkocht'. | Hand die iets in een jaszak stopt terwijl een oog/camera kijkt; of de capuchonfiguur met tas. |
| w.pincode | de pincode | 4 | stijl | Cijfers 0–9 en sterretjes op het toetsenbord: cijfers mogen alleen bij getalwoorden en het huisnummer. | Toetsenblok met lege toetsen, scherm met vier stippen, hand die afschermt (pose side boven het blok). |
| w.ploegwissel | de ploegwissel | 4 | druk, donker | Twee groepjes lopers, maan en zon, deur en twee pijlen; navy figuren verdwijnen op het donkere kaartje. | Twee figuren (één met maan-, één met zonkaart) die elkaar passeren bij een deur; navyRim op de kleren. |
| w.potje | het potje | 4 | onduidelijk | Blauwe ronde vorm leest als helm, emmer of hoed. | Po van opzij met hoge rug en handvat, eventueel een knuffel ernaast. |
| w.poetsdoek | de poetsdoek | 4 | onduidelijk | Rode prop op een schuin vlak leest als vulkaan of berg. | Doek plat/gevouwen met plooien, of een hand (side) die ermee veegt; grijze ondergrond. |
| w.schaal | de schaal | 4 | onduidelijk, donker | Zwarte bak met wit label lijkt printer of broodrooster; verdwijnt op het donkere kaartje. | Lichte ovale schaal (steel/paper) met wat eten, schaduw; geen zwart. |
| w.scherp | scherp | 4 | onduidelijk | Blauwe piek met sparkle leest als ijsberg of kristal. | Mes met glimmende snede en een vinger die voorzichtig de snede raakt; of een tomaat die doormidden valt. |
| w.solliciteren | solliciteren | 4 | onduidelijk, hand | Cv met pijl naar twee losse handen onderin: wie geeft aan wie? Handen hebben geen persoon. | Amina geeft het cv aan Henk achter een bureau (kit side-hand), of cv in envelop naar een gebouw. |
| w.splinter | de splinter | 4 | onduidelijk | Een paar houtsplinters zonder context: vlekje. | Vingertop van dichtbij met een splinter erin en een plank ernaast. |
| w.stage | de stage | 4 | onduidelijk | Paarse tas met helm erop: lijkt 'spullen'; niets zegt 'leren bij een bedrijf'. | Jada met badge 'stagiair' (zonder tekst: L-badge/leerling-icoon) naast Henk die iets voordoet. |
| w.tandvlees | op je tandvlees lopen | 4 | stijl | Tand met benen die loopt: oude cartoonstijl, en tandvlees is niet te zien als 'moe'. | Hook-plaatje: uitgeputte Bram (cast-expressie) die sloft, of tand met tandvlees zonder benen. |
| w.uitdehand | uit de hand lopen | 4 | onduidelijk | Grote platte hand met een klein figuurtje dat wegloopt: leest letterlijk, niet als 'uit de hand lopen'. | Hook: een vol bord/stapel dozen dat omvalt met chaos-lijnen, of een ruzie die groter wordt. |
| w.uitzendbeding | het uitzendbeding | 4 | onduidelijk | Contract-icoon met fabriek en kruis: abstract, niet te ontcijferen. | picture: 'hook' of false; anders: contract met schaar die het afknipt bij een fabriek. |
| w.verschonen | verschonen | 4 | onduidelijk | Luier als wit trapezium op een groen matje in vreemd perspectief; leest als onderbroek op een tablet. | Commode van opzij, luier open, babybeentjes, verzorger met hand (side). |
| w.verstoppen | verstoppen | 4 | onduidelijk | Groene zak in rode mand met doorgestreept oog: niet te lezen. | Hand die een ding onder een doek/achter een doos legt; oogje dat het niet ziet. |
| w.washandje | het washandje | 4 | onduidelijk | Blauwe vorm op paarse voet leest als fles of pot. | Hand in het washandje (handschoenvorm), druppels, kom water. |
| w.matras | de matras | 5 | onduidelijk | Staande lichtblauwe plaat met ruitjes leest als glasplaat of raam. | Liggend, dik, crème met grijze zijkant en doorstikking; op een lage bedbodem. |
| w.meekijken | meekijken | 5 | druk, mens | Twee busts klein en laag; het papier bedekt hun lijf. Op 48 px een klodder. | Busts op schaal 0.56 naast elkaar, tablet/papier tussen hen, blikrichting erop. |
| w.meelopen | meelopen | 5 | druk, mens | Twee figuren tussen stellingen: de stelling is achtergrond, figuren klein; op 48 px een vlek. | Stelling weg, twee Figures groot, één volgt de ander. |
| w.mentor | de mentor | 5 | mens, stijl | ChildHead in cartoonstijl; Amina's kaart wordt door een zwevend handje vastgehouden. | Kind in stijl B; Amina met hand op schouder van het kind. |
| w.mestkelder | de mestkelder | 5 | onduidelijk, donker | Doorsnede met roosters, donkere put en waarschuwingsbord: moeilijk te lezen; put verdwijnt op donker. | Zijaanzicht: koepoten op het rooster, bruine mest eronder, lichte rand rond de put. |
| w.meterstand | de meterstand | 5 | stijl | Telwerk met cijfers (0000): cijfers zijn verboden buiten getalwoorden. | Telwerk met lege rolletjes en een hand die opschrijft, of een telefoon die het telwerk fotografeert. |
| w.misselijk | misselijk | 5 | hand | Hand voor de mond: vingers als gestapelde balken, geen duim, uit een losse blauwe mouw rechtsonder. | Kit-pose open/side tegen de mond, arm aan Brams schouder. |
| w.motorkap | de motorkap | 5 | onduidelijk | Groene klep steekt als stok omhoog uit een witte auto; leest niet als motorkap. | Klep in de autokleur open boven de motor, steunstang, motor zichtbaar. |
| w.mouwen | de handen uit de mouwen | 5 | onduidelijk | Twee juichende handen met losse blauwe kokers: leest als 'hoera' of 'handen omhoog'. | Opgerolde mouwen aan armen die een schep of kist vastpakken. |
| w.muilkorf | de muilkorf | 5 | onduidelijk | Hond is een bruine worst met oor; de kop verdwijnt achter de korf. | Hondenkop van opzij, snuit duidelijk in de korf, halsband. |
| w.naambordje | het naambordje | 5 | onduidelijk | Groene deur met geel bord: leest als 'deur'. | Bordje groot vooraan met lijntjes en een foto-icoon, deur klein erachter. |
| w.nachtslot | het nachtslot | 5 | onduidelijk | Bruin vlak met zwart slot en geel knopje: doos of kastje. | Deur met extra slot boven de klink en een maantje. |
| w.naspoelen | naspoelen | 5 | onduidelijk | Douchekop boven een tafel/bak: wat wordt gespoeld? | Bord of pan onder een straal schoon water, schuim druipt eraf. |
| w.observeren | observeren | 5 | mens, hand | Pen zweeft zonder hand; kind is ChildHead in cartoonstijl. | Pinch-hand met pen op het klembord; kind in stijl B. |
| w.oliepeilstok | de oliepeilstok | 5 | onduidelijk | Los stokje met ring leest als sleutel of schroevendraaier. | Peilstok half uit een motorblok, olie op de punt, min/max-streepjes. |
| w.omlopen | omlopen | 5 | mens, donker | Henk klein (ca. 15 % van het vlak), navy figuur verdwijnt op het donkere kaartje. | Figure groter, navyRim, boogpijl om de pion. |
| w.omroepen | omroepen | 5 | druk | Jada, microfoon, luidspreker en bubbel met een figuurtje: vier onderwerpen. | Microfoon + luidspreker met golven; Jada aan de microfoon, bubbel weg. |
| w.onderbreking | de onderbreking | 5 | onduidelijk, druk | Twee documenten, pauzeknop en tijdlijn: abstract en vol. | Tijdlijn met twee contractbalken en een leeg stuk ertussen; of picture: 'hook'. |
| w.ondernemingsraad | de ondernemingsraad | 5 | druk | Rij mensen aan tafel plus man in pak met bubbel: op 48 px een vlek. | Drie busts aan tafel tegenover de vreemde (directeur), groot. |
| w.ontmoetingspunt | het ontmoetingspunt | 5 | mens | Bord is goed, maar de twee figuurtjes zijn minuscuul. | Alleen het bord groot, of figuren weg. |
| w.ontruimen | ontruimen | 5 | mens | Twee piepkleine figuren bij een uitgang en vlag; op 48 px niet te lezen. | Figures groter, nooduitgang-bord herkenbaar, pijl naar buiten. |
| w.opbergen | opbergen | 5 | hand | Hold-hand steekt horizontaal uit een navy mouw, vingers als gestapelde balken. | Side-hand die de doos op een plank legt, schaal 0.85, mouw tot de rand. |
| w.opendoen | opendoen | 5 | hand | Vuist van voren zonder klink, oranje mouw als blok: houdt niets vast. | Grip-hand om een deurklink, deur half open met boogpijl. |
| w.opmerking | de opmerking | 5 | onduidelijk | Gele ster-/zonbubbel boven twee busts leest als prijs of badge. | Gewone spreekbubbel met één streep en een uitroep/pen; Henk die tegen Bram praat. |
| w.oppervlakte | de oppervlakte | 5 | onduidelijk | Blauw raster in perspectief = zonnepaneel. | Vloer van boven met maatpijlen voor lengte en breedte, vlak ingekleurd. |
| w.oproepen | oproepen | 5 | hand | Hold-hand met portofoon is een groot blok met balken, groter dan Henks gezicht. | Hand op schaal 0.7, duim aan de knop, mouw in Henks navy. |
| w.opscheppen | opscheppen | 5 | onduidelijk | Fragment van een shovelarm met grond: machine, niet 'opscheppen'. | Schep in een hoop zand met een grip-hand, of opscheplepel boven een bord. |
| w.opvegen | opvegen | 5 | hand, onduidelijk | Blik in rare hoek, stoffer klein, piepklein handje. | Stoffer en blik groot op de vloer, grip-hand aan de steel, vuiltje in het blik. |
| w.opwachten | opwachten | 5 | onduidelijk, mens | Ambulance-achtig wagentje maakt het een raadsel; de zwaaiarm komt uit een losse blauwe mouw. | Bram in de deur, zwaaiend met zijn eigen arm, aankomende persoon (Figure) op het pad. |
| w.ouder | de ouder | 5 | mens, stijl | ChildHead in cartoonstijl; side-hand op de rug leest als losse vlek. | Kind in stijl B op de arm, Jada's hand om het kind. |
| w.ouderavond | de ouderavond | 5 | druk, onduidelijk | Amina, Henk, tafel, maan, huiskaartje: veel kleine dingen. | Twee busts aan een tafel met een schriftje, maan klein in de hoek. |
| w.overmorgen | overmorgen | 5 | onduidelijk | Zon, grijs vak, blauw vak en pijl: abstract. | Kalenderstrip met vandaag, morgen, overmorgen gemarkeerd (zoals volgende week). |
| w.pass | de pass | 5 | onduidelijk | Tafel met borden en een bel: een gewone tafel. | Roestvrij aanrecht met warmhoudlampen erboven en een bel; borden op een rij. |
| w.pijn | de pijn | 5 | hand, mens | Arm als blauwe balk over de borst, hand bij de pijnstreepjes; houding stijf. | Hand (side) die de eigen elleboog vastpakt, pijnstreepjes eromheen. |
| w.pijpenstelen | het regent pijpenstelen | 5 | onduidelijk | Bruine stokjes uit een wolk lijken lucifers of patat. | Dikke grijsblauwe stralen (pijpjes) uit een donkere wolk, plas eronder. |
| w.ploeg | de ploeg | 5 | mens | Eigen getekende figuren: vier keer hetzelfde oranje vest, stijve balk-benen, kleine hoofden; de cast verliest haar eigen kleren. | Vier busts in een groep in diepte (regel 'group in depth'), ieder in eigen kleding. |
| w.plug | de plug | 5 | onduidelijk | Rode plug met schroef lijkt rups of zeedier. | Plug in een gat in de muur (doorsnede), schroef half erin. |
| w.profiel | het profiel | 5 | onduidelijk | Grijze paal naast een stukje muur is nauwelijks te zien. | Profiel groot met waterpas erop, stenen ertegenaan. |
| w.rand | de rand | 5 | onduidelijk | Gebouw met waarschuwing en rode pijl omlaag: leest als 'vallen' of 'gebouw'. | Vloer die ophoudt met een diepte eronder, gele-zwarte rand, voet op de rand. |
| w.rauw | rauw | 5 | onduidelijk | Rood kussen of gelei op een bord. | Rauw stuk vlees met vet en been naast een gebakken stuk (doorgestreept). |
| w.reanimeren | reanimeren | 5 | mens | Henk in paarse kleren (niet de zijne), hoofd scheef; Bram zweeft zonder knieën. | Bram geknield (Figure), armen recht op de borst, Henk in zijn navy jas op de grond. |
| w.rechter | de rechter | 5 | stijl, onduidelijk | Amina in toga als rechter: een cast-lid in een rol die niet bij haar hoort. | Stranger in toga achter een hoge bank met hamer. |
| w.rei | de rei | 5 | onduidelijk | Grijze balk op een gepleisterde muur met een oranje pijl: niet te lezen. | Twee handen trekken een lange rechte lat over natte pleister, pijl langs de lat. |
| w.remblok | het remblok | 5 | onduidelijk, donker | Twee zwarte blokken lijken schoenzolen; verdwijnen op donker. | Remblok op de remschijf (kit van remklauw), lichte rand rond het zwart. |
| w.restjes | de restjes | 5 | onduidelijk | Dienblad met gekleurde stipjes lijkt een palet. | Bord met een halve aardappel, korst en botje. |
| w.rijden | rijden | 5 | hand | Grip-handen als broodjes: geen duim zichtbaar, harde vierkante manchet; stuur donker op het donkere kaartje. | Grip met duim over het stuur, ronde manchet; lichte rand rond het stuur. |
| w.roerstok | de roerstok | 5 | onduidelijk | Houten stok met oranje draaicirkel in een vat: lijkt een schoenlepel. | Stok in een pot/emmer met verf, roerpijl, grip-hand bovenaan. |
| w.rondleiding | de rondleiding | 5 | mens | Amina's wijzende arm is blauw (zij draagt groen); gang en Bram klein. | Amina wijst met haar eigen arm (press/point), Bram kijkt; gang eenvoudiger. |
| w.rug | de rug | 5 | mens | BackView met armen als buizen die naar de onderrug buigen; rode vlek op het vest. | Rug van achter met een lijn langs de wervelkolom, armen langs het lijf. |
| w.rust | de rust | 5 | hand | Hold-hand rond de beker: blok met gestapelde balken. | Twee handen rond de beker (zoals opwarmen), of beker op tafel. |
| w.schelden | schelden | 5 | stijl | Letters (Z, D) in de bubbel: letters zijn verboden. | Bubbel met bliksem, schedel en kronkel (zonder letters), boze Henk. |
| w.scheren | scheren | 5 | hand | Grip-hand rond scheerapparaat is een blok; lijkt op telefoneren. | Hand op schaal 0.7, scheerapparaat duidelijk met kop, schuimstippen weg. |
| w.scherf | de scherf | 5 | druk | Twee glaspieken, rode tegels, stoffer en blik: vier dingen. | Eén scherpe scherf groot met glinstering, eventueel een vinger die terugdeinst. |
| w.schuifmaat | de schuifmaat | 5 | onduidelijk | Blauwe bal tussen de bekken lijkt bijzaak; het geheel leest als een klem. | Schuifmaat horizontaal groot, bekken om een bout, schaalstreepjes. |
| w.schuim | het schuim | 5 | onduidelijk | Witte wolk op een tafeltje lijkt sneeuw of watten. | Schuim op een emmer of uit een spuitbus. |
| w.sensor | de sensor | 5 | onduidelijk | Gele arm met een lichtbundel naar een doos: lijkt een lamp. | Sensor aan de band met een rode stippellijn naar een doos op de band. |
| w.servet | het servet | 5 | onduidelijk | Rood vierkant met vork lijkt een boek. | Gevouwen wit/rood servet naast een bord met bestek. |
| w.shovel | de shovel | 5 | onduidelijk | Gele machine met kleine bak achteraan leest als trekker. | Shovel van opzij, grote bak vooraan, knikgewricht. |
| w.sieraad | het sieraad | 5 | onduidelijk | Ring en ketting op een paars kussen lijken een tas. | Eén ring met steen groot. |
| w.signaalgever | de signaalgever | 5 | mens | Opgestoken arm is een rechte blauwe koker die midden op de borst begint; hand groot. | Arm aan de schouder, kit-pose open op schaal 0.7, kraanhaak groter. |
| w.slaapkamer | de slaapkamer | 5 | onduidelijk, donker | Donkere kamer achter een deur: bed nauwelijks te zien. | Bed met kussen en dekbed, raam met maan; licht. |
| w.slabbetje | het slabbetje | 5 | onduidelijk | Rode vorm met geel lijkt helm of kom. | Slabbetje met bandjes, vlak en wit/licht met vlekje. |
| w.sluipwesp | de sluipwesp | 5 | druk | Wesp, blad, bladluis en een groen hartje: vier dingen. | Wesp groot boven een bladluis op een blad; hartje weg. |
| w.smeerpistool | het smeerpistool | 5 | onduidelijk | Blauwe buis met grijze koppen: lijkt een pomp. | Grip-hand aan de hendel, nippel met vetdruppel. |
| w.snee | de snee | 5 | hand | Point-hand is een vierkant blok met gekrulde balken; mesje los ernaast. | Vingertop groot met snee en druppel, mes erbij. |
| w.snoeien | snoeien | 5 | hand | Grip-hand rond de snoeischaar is een rooster van balken; tak los op de grond. | Grip met duim, schaar op een tak aan de struik, afgeknipt stukje valt. |
| w.sorteermachine | de sorteermachine | 5 | druk | Camera, band, tomaten en twee kratten: veel kleine delen. | Band met één poort en twee goten naar twee kratten. |
| w.speen | de speen | 5 | onduidelijk | Blauwe schijf met gele ring leest niet als speen. | Speen van opzij: speen, schild, ring. |
| w.spellen | spellen | 5 | stijl | Letters A B C in de bubbel: letters zijn verboden (hier misschien onvermijdelijk). | Bubbel met drie losse lettervormen in blokjes zonder echte letters, of telefoon met spelalfabet. |
| w.spoelkeuken | de spoelkeuken | 5 | druk | Kraan, rek, machine en stoom: te vol op 48 px. | Vaatwasser met open klep en rek borden, stoom. |
| w.staking | de staking | 5 | mens | Figuur met bordje klein naast een grote bus; bord met lijnen. | Twee figuren met borden voor een stilstaande bus, rood kruis groter. |
| w.stalift | de stalift | 5 | onduidelijk | Blauwe lift met paarse band: lijkt een kapstok. | Cliënt die staand in de lift hangt. |
| w.steekje | een steekje laten vallen | 5 | druk | Breiwerk met naalden en een gevallen steek: fijn detail, op 48 px een paarse vlek. | Groot breiwerk met één losse lus die valt. |
| w.steekproef | de steekproef | 5 | hand | Pinch-hand van boven met balken; product klein. | Hand pakt één pakje uit een rij met een vergrootglas ernaast. |
| w.stekker | de stekker | 5 | onduidelijk | Ondersteboven stekker met kabel lijkt haak of gootsteen. | Stekker van opzij met twee pinnen naar rechts, snoer naar links. |
| w.steunkous | de steunkous | 5 | onduidelijk | Beige kous lijkt gipsbeen of laars. | Been met kous (huidkleur) en een hand die hem optrekt. |
| w.stilstand | de stilstand | 5 | onduidelijk | Bijna gelijk aan 'stilstaan' (band met dozen en pauzeteken). | Verschil maken: stilstand = band leeg met stilstaande klok/roze kruis op het scherm. |
| w.stoelhoes | de stoelhoes | 5 | onduidelijk | Grijze vorm over een autostoel: moeilijk. | Hoes die over de stoel getrokken wordt (pijl), andere kleur dan de stoel. |
| w.stoep | de stoep | 5 | onduidelijk | Grijs raster boven een donkere strook leest als dak of rooster. | Stoeprand van opzij met weg ernaast, een paar tegels. |
| w.stoffen | stoffen | 5 | hand | Plumeau leest als paarse bloem; dunne steel in de hand. | Stofdoek of plumeau groter, stofwolkje en kast. |
| w.storen | storen | 5 | hand | Henks hold-hand is een blok; een tweede hand prikt van links. | Henk aan de telefoon met hand (0.7), Bram met open hand op afstand en '!'. |
| w.struikelen | struikelen | 5 | mens | Alleen benen met schoenen: geen lijf. | Figure die over een kabel/plank struikelt, armen naar voren. |
| w.taak | de taak | 5 | onduidelijk | Geel briefje met doos en pijl: abstract. | Werkbon/klembord met één taak en een hand die afvinkt. |
| w.taalles | de taalles | 5 | onduidelijk | Scherm met appel en lijnen, Amina klein eronder. | Docent bij een bord, twee busts met schrift. |
| w.tandarts | de tandarts | 5 | onduidelijk | Amina naast een stoel met lamp: patiënt of tandarts? | Tandarts (stranger met mondkap) bij de stoel, patiënt ligt. |
| w.tandenpoetsen | tandenpoetsen | 5 | hand | Tandenborstel dwars voor de mond met een vuist: leest als mondharmonica. | Borstel schuin in de mond, grip-hand onder de kin, schuim. |
| w.technischedienst | de technische dienst | 5 | mens | Twee kleine, stijve figuren bij een kast met een moersleutel-icoon. | Twee busts met moersleutel en tablet bij een machine. |
| w.tegelplaat | de tegelplaat | 5 | onduidelijk | Houten plaat met tegeltjes in perspectief: onleesbaar. | Plaat rechtop met half betegelde rij en lijmkam. |
| w.tegelsnijder | de tegelsnijder | 5 | onduidelijk | Klein apparaat, op 48 px een streepje. | Tegelsnijder groter met tegel erin en grip-hand aan de hendel. |
| w.teller | de teller | 5 | onduidelijk | Kastje met streepjes: geen 'tellen' te zien. | Band met dozen die langs een teller gaan, pijl. |
| w.terrein | het terrein | 5 | druk | Isometrisch hekwerk met gebouw en paden: op 48 px een vlek. | Gebouw met een hek eromheen, groen, één pad. |
| w.terugkomen | terugkomen | 5 | mens | Jada klein met grote pijl en bureau. | Figure groter, U-pijl terug naar de deur. |
| w.tilband | de tilband | 5 | onduidelijk | Paarse broekvorm met lussen. | Band onder een liggende cliënt met lussen aan de lift. |
| w.tilhulp | de tilhulp | 5 | onduidelijk | Grijze kolom met zuignap boven een plaat: lijkt een boor. | Zuignap op een plaat die omhoog gaat aan een arm, pijl. |
| w.toezicht | het toezicht | 5 | mens, stijl | Twee ChildHead-kinderen in cartoonstijl. | Kinderen in stijl B; Amina met kijklijn. |
| w.tolk | de tolk | 5 | stijl | Bubbel met pseudo-schrift (Koreaans-achtig): leest als letters. | Twee bubbels met verschillende golflijnen/kleuren, pijl ertussen. |
| w.totenmet | tot en met | 5 | onduidelijk | Kalender met pijl: niet te zien dat de laatste dag meetelt. | Kalenderrij met balk die de laatste dag helemaal omvat, vinkje op de laatste. |
| w.totmorgen | tot morgen | 5 | druk | Zwaaiende hand, maan, zon en boogpijl: vier dingen. | Zwaaiende Bram met een kleine zon-kalender. |
| w.training | de training | 5 | druk | Henk bij een bord met twee kleine busts eronder. | Henk wijst naar een bord met één pictogram, twee luisterende busts. |
| w.trakteren | trakteren | 5 | hand | Handen aan de dienbladranden zijn los van Bram (geen armen). | Armen van de bust naar het dienblad, of hand side onder het blad. |
| w.transferplank | de transferplank | 5 | onduidelijk | Houten plank tussen twee dingen met pijl: geen bed of rolstoel te zien. | Bed en rolstoel met de plank ertussen, pijl. |
| w.traphekje | het traphekje | 5 | onduidelijk | Hekje voor een trap: klein en grijs. | Hekje groter met spijlen, onderste treden, kind ervoor. |
| w.treeplank | de treeplank | 5 | mens | Eigen getekende werker op de treeplank: geen Figure. | Figure op de treeplank met hand aan de greep. |
| w.tunneloven | de tunneloven | 5 | onduidelijk | Rood-oranje kast met rails: lijkt een oven, niet 'tunnel'. | Lange tunnel met karretjes erin en eruit. |
| w.tussenpersoon | de tussenpersoon | 5 | druk | Amina, de vreemde, een munt en een helm: wie geeft wat? | Vreemde tussen werkgever en Amina, munt naar zijn zak. |
| w.typen | typen | 5 | hand, donker | Handen onder het toetsenbord met stokvingers; donker toetsenbord op donker. | Handen bovenop het toetsenbord (pose press), lichte rand rond het bord. |
| w.uitklokken | uitklokken | 5 | druk | Pijl-bord, klok, kaart en hand: vier dingen. | Kaart in de prikklok met pijl naar buiten, klok klein. |
| w.uitpakken | uitpakken | 5 | hand | Hold-hand van boven trekt een rood pak uit de doos: vingers als gestapelde balken, geen duim. | Pinch/grip met duim, of twee side-handen die de flappen openen. |
| w.vallen | vallen | 5 | mens | Oude Capsule-ledematen, ballen als handen. | Figure in val (kit), handen uit de kit. |
| w.vastekracht | de vaste kracht | 5 | onduidelijk | Jada met oneindigteken voor een fabriek: abstract. | Jada met pasje met vinkje naast de fabriek; of hook. |
| w.vastlopen | vastlopen | 5 | onduidelijk | Band en doos onder een grijze arm met !: niet te lezen. | Doos dwars op de band, scheef geklemd, rode ! en stoplijntjes. |
| w.verfkrabber | de verfkrabber | 5 | onduidelijk | Grijze driehoek aan een blauwe steel met groene schilfers. | Grip-hand, krabber schuin op een geverfd vlak, schilfers vallen. |
| w.verlengen | verlengen | 5 | onduidelijk | Balk met pijl en streepjes: abstract (motion-woord). | Contractbalk die over de oude stippellijn groeit, eindvlag. |
| w.verstekhaak | de verstekhaak | 5 | onduidelijk | Twee grijze balken in een hoek. | Haak op een plank met een 45°-lijn. |
| w.verstopt | verstopt | 5 | onduidelijk | Afvoer met bruin ding en kruis. | Gootsteen vol water, rooster dicht, druppels. |
| w.vertaalapp | de vertaalapp | 5 | stijl | Pseudo-schrift op het scherm leest als letters. | Twee bubbels met verschillende golflijnen/kleuren. |
| w.vertalen | vertalen | 5 | stijl | Pseudo-schrift in de bubbel. | Idem. |
| w.vertaling | de vertaling | 5 | stijl | Pseudo-schrift op het blad. | Idem. |
| w.vertrouwenspersoon | de vertrouwenspersoon | 5 | druk | Amina, Henk, deur met verbodsbord en bubbel. | Twee busts aan een tafel achter een gesloten deur. |
| w.vervuild | vervuild | 5 | onduidelijk | Kom soep met zwarte stippen: leest als 'soep'. | Bak met een vreemd voorwerp en een rood kruis. |
| w.verzamelen | verzamelen | 5 | onduidelijk | Krat met pijl en dingetjes. | Hand die dingen in een krat legt, pijlen naar het krat. |
| w.vierogenprincipe | het vierogenprincipe | 5 | druk | Amina, kind, deur met raampje met gezicht. | Deur met raam waar een tweede volwassene doorheen kijkt. |
| w.vinden | vinden | 5 | onduidelijk | Kaart met speld leest als 'route'. | Hand die een sleutel uit een la haalt met sparkle. |
| w.vingerstrip | de vingerstrip | 5 | onduidelijk | Smalle blauwe strip aan een deur: niet te zien. | Deur van opzij met strip over de scharnierkier. |
| w.voegijzer | het voegijzer | 5 | onduidelijk | Gekromd ijzer boven stenen: leest als haak. | Grip-hand trekt het ijzer langs een voeg. |
| w.voeren | voeren | 5 | druk | Amina met vork, koe half afgesneden. | Voerbak voor een koeienkop, Amina met vork. |
| w.voetganger | de voetganger | 5 | druk | Bram op groene vloer met heftruck erachter: wie is de voetganger? | Figure op een zebrapad/looppad met pijl, heftruck klein. |
| w.voetpedaal | het voetpedaal | 5 | onduidelijk | Geel apparaatje met zwart: niet te lezen. | Schoen die op het pedaal drukt. |
| w.voordoen | voordoen | 5 | onduidelijk | Twee busts boven twee stapels dozen. | Henk doet een handeling voor, Jada kijkt (motion-woord). |
| w.voorspoelen | voorspoelen | 5 | druk | Douche, hand, bord, rek: vol. | Bord onder een sproeier met hand. |
| w.vouwen | vouwen | 5 | onduidelijk | Doek met pijl. | Twee handen (side) die een doek dubbelvouwen. |
| w.vulmateriaal | het vulmateriaal | 5 | onduidelijk | Doos met witte wolken. | Doos met luchtkussens. |
| w.vulopening | de vulopening | 5 | onduidelijk | Gele opening met doos. | Container met een geopende klep. |
| w.wachtrij | de wachtrij | 5 | mens | Vier piepkleine figuren achter een lint; op 48 px vier streepjes. | Drie Figures op schaal, achter elkaar in diepte, lint met paaltjes ervoor. |
| w.wakkerliggen | wakker liggen | 5 | mens | Amina ligt op haar zij; het hoofd met hoofddoek wordt een vreemde paarse vorm, het lijf verdwijnt onder een blok deken. | Bust in bed van voren/schuin, ogen open, maan en klok klein; hoofd rechtop op een kussen. |
| w.wassen | wassen | 5 | mens | Henk in een paarse trui (niet zijn kleding); een losse hand van rechts wast zijn gezicht: wie wast wie? | Eén persoon die zelf de handen wast (side-handen onder de kraan), of verzorger + cliënt duidelijk in eigen kleding. |
| w.wazig | wazig | 5 | onduidelijk | Wazige foto van een doos: leest als een fotootje, niet als wazig zien. | Bril/oog met een scherp en een wazig beeld ernaast; of een wazige bust met knipperende ogen. |
| w.week | de week | 5 | onduidelijk | Kalenderstrip bijna gelijk aan weekend en zaterdag: alleen de kleur van een paar vakjes verschilt. | De hele rij van zeven omkaderd met een accolade; weekend/zaterdag elk duidelijk anders. |
| w.weekend | het weekend | 5 | onduidelijk | Bijna gelijk aan week en zaterdag; in een plaatjeskeuze niet uit elkaar te houden. | Alleen de twee laatste vakken, groot, met zon/vrijetijd-icoon. |
| w.weekrooster | het weekrooster | 5 | druk | Raster met veel kleurvakjes: op 48 px confetti. | Minder rijen (3 personen), grotere vakken, één rij gemarkeerd. |
| w.wegen | wegen | 5 | onduidelijk | Rode koepel op de blauwe weegschaal lijkt de noodstopknop. | Een doos of zak op de schaal, wijzer die uitslaat, geen rode koepel. |
| w.weglopen | weglopen | 5 | mens | Jada staat, een vreemde loopt weg met snelheidsstreepjes: wie loopt weg en waarvan? | Eén Figure die met de rug naar een groep/bureau wegloopt, pijl weg. |
| w.weigeren | weigeren | 5 | hand | De stop-hand komt van rechtsonder, los van Jada; waarschuwingsdriehoek zegt eerder "pas op". | Hand (open) aan Jada's eigen arm voor haar borst, en wat ze weigert (een doos met !) tegenover haar. |
| w.werkhoogte | de werkhoogte | 5 | mens | Henk (stijve Figure) naast een bed met een pijl: klein en de hoogte is niet te zien. | Bed op heuphoogte met een maatpijl van vloer tot heup, verzorger rechtop ernaast. |
| w.werkzoekende | de werkzoekende | 5 | onduidelijk | Amina met vergrootglas voor een bord vol kaarten: druk, hand klein. | Amina met een vacaturekaart in de hand en een vergrootglas, bord weg. |
| w.wielbout | de wielbout | 5 | onduidelijk | Drie losse bouten: leest als schroeven. | Wiel/velg met de bouten in de gaten, één bout eruit gelicht. |
| w.winkelhaak | de winkelhaak | 5 | onduidelijk | Een bruin en een grijs blok in een hoek: lijkt een beugel of buis. | Winkelhaak op de rand van een plank met een potloodlijn haaks erop. |
| w.zand | zand erover | 5 | onduidelijk | Troffel strooit zand op een hoop: letterlijk, niet "vergeven". | Hook-plaatje: twee busts die elkaar de hand geven, zandhoopje klein ervoor. |
| w.zaterdag | zaterdag | 5 | onduidelijk | Kalender gelijk aan weekend en week; alleen kleur verschilt. | Eén vak van de rij groot gemarkeerd (zesde), zondag ernaast grijs. |
| w.zekering | de zekering | 5 | onduidelijk | Wit kastje met hendel en pijl omlaag: lijkt een lichtschakelaar. | Rij automaten in een meterkast, één hendel omlaag met een bliksemicoon. |
| w.ziekkind | een ziek kind | 5 | stijl | ChildHead (cartoonkind) in bed met thermometer. | Kind in stijl B; bed en thermometer houden. |
| w.ziekmelden | ziekmelden | 5 | hand | Henk in bed; de hold-hand om de telefoon is een blok met balken. | Hand op schaal 0.7 met duim; telefoon tegen het oor. |
| w.zindelijk | zindelijk | 5 | stijl | ChildHead (cartoonkind) op de wc met vinkje. | Kind in stijl B; po/wc en vinkje houden. |
| w.zitmaaier | de zitmaaier | 5 | mens | Eigen getekende werker van opzij zonder gezicht, met pet: geen Figure en geen cast. | Figure van een cast-lid op de maaier, of alleen de maaier groot. |
| w.zwaaihaak | de zwaaihaak | 5 | onduidelijk | Twee balken in een hoek met een knop: niet te onderscheiden van winkelhaak/verstekhaak. | Hoekboog met graden-streepjes tussen de benen, hand die de hoek instelt. |
| w.zwaarwerk | zwaar werk | 5 | mens | Bram verdwijnt half achter een doos met pijl omlaag: leest als "in de doos". | Figure die een zware zak/stenen draagt met gebogen knieën en zweetdruppel. |
| zg.eindjes | de eindjes aan elkaar knopen | 5 | onduidelijk | Twee touwen in een knoop lijken een krakeling of een bot. | Twee duidelijke touweinden met rafels die net niet bij elkaar komen, handen trekken. |
| zg.haast | haastige spoed | 5 | stijl | Wekker met beentjes die rent: oude cartoonstijl (ding met benen). | Bram die met een klok onder de arm rent en struikelt; of de klok zonder benen met snelheidsstreepjes. |
| w.melding | de melding | 6 | onduidelijk | Bram + bubbel met ! kan ook "waarschuwen" of "probleem" zijn (alle drie bestaan). | Formulier of telefoon in de bubbel, met een !: iets doorgeven. |
| w.meldpunt | het meldpunt | 6 | onduidelijk | Telefoon met !-bubbel: niet te onderscheiden van melding. | Een plek: loket of brievenbus met een ! erboven. |
| w.melkrobot | de melkrobot | 6 | druk | Koe, frame, arm en kast: op 48 px te veel delen. | Koe half, robotarm met bekers groot. |
| w.menigte | de menigte | 6 | druk | Veel hoofden, voorste rij afgesneden; op 48 px een vlek. | Minder, grotere silhouetten in drie rijen. |
| w.mes | het mes | 6 | stijl | Klein en diagonaal zwevend (ca. 40 % van het vlak); op 48 px een streepje. | Groter, liggend op de grond met schaduw, lemmet met snede en greep met klinknagels. |
| w.metseltouw | het metseltouw | 6 | onduidelijk | Stenen lijken houten blokken, de lijn is dun. | Echte stenen rij met lijn strak tussen twee profielen. |
| w.monteur | de monteur | 6 | hand | Grote moersleutel en tandwiel zweven naast Amina zonder hand. | Grip-hand om de sleutel, of overall + sleutel aan de borst. |
| w.nachtdienst | de nachtdienst | 6 | donker | Navy schijf met maan verdwijnt op het donkere kaartje. | navyRim om de schijf. |
| w.nogeenkeer | nog een keer | 6 | hand | Hand aan het oor komt uit een losse mouw rechtsonder. | Arm aan Jada's schouder; hand op schaal 0.7. |
| w.noten | de noten | 6 | onduidelijk | De grote walnoot lijkt hersenen of een perzik. | Open walnoot met dop, hazelnoot en amandel kleiner. |
| w.nummer | het nummer | 6 | onduidelijk | Zwarte blokjes doen alsof het cijfers zijn. | Telefoon met contactkaart en hoorn-icoon. |
| w.omleiding | de omleiding | 6 | stijl | Weg van boven naast een slagboom van voren: perspectief gemengd. | Alles van boven, of alles frontaal (bord met gele omleidingspijl). |
| w.onderhoudsmonteur | de onderhoudsmonteur | 6 | mens | Jada als kleine Figure naast een kast; op 48 px klein. | Bust van Jada met sleutel en het lock-out-label groter. |
| w.oormerk | het oormerk | 6 | onduidelijk | Koekop in close-up lijkt geit of schaap. | Koeoor groot met geel merk. |
| w.operator | de operator | 6 | mens | Stijve figuur tussen buizen; benen als balken. | Bust met tablet voor het bedieningspaneel. |
| w.oppas | de oppas | 6 | mens, stijl | ChildHead (cartoonkind) op de bank naast Amina. | Kind in stijl B. |
| w.opstapplaats | de opstapplaats | 6 | druk | Bord, klok, koffer en gele vloermarkering. | Bord met busje groot en een wachtende figuur. |
| w.orderpicker | de orderpicker | 6 | druk | Jada op een truck bij een stelling: veel delen. | Truck groter, stelling half. |
| w.papier | het papier | 6 | onduidelijk | Gebonden stapel lijkt een krantenpak. | Stapel A4 met depth-edge. |
| w.parkeren | parkeren | 6 | donker | Donkergrijs vak met auto van boven: de rand van het vak verdwijnt op het donkere kaartje. | Lichte rand (steel) om het vlak, of lichter asfalt. |
| w.piepen | piepen | 6 | donker | Donkere achterkant van de truck verdwijnt op donker. | Lichte rand. |
| w.podium | het podium | 6 | druk, donker | Truss, lampen, speakers en een microfoon; donkere delen verdwijnen op donker. | Podium met één microfoon en één lamp, lichte rand. |
| w.reachtruck | de reachtruck | 6 | druk | Truck, stelling, last en bestuurder klein. | Truck groter van opzij met de vork vooruit onder de last. |
| w.snoer | het snoer | 6 | donker | Zwart snoer op donker kaartje: weg. | Lichte rand of grijs snoer. |
| w.stoplicht | het stoplicht | 6 | donker | Donkere kast verdwijnt op het donkere kaartje; alleen de rode lamp blijft. | Lichte rand (steel) om de kast. |
| w.surveilleren | surveilleren | 6 | donker | Navy bewaker verdwijnt op het donkere kaartje. | navyRim op de kleding. |
| w.toeteren | toeteren | 6 | donker | Donker stuur verdwijnt op het donkere kaartje. | Lichte rand om het stuur. |
| w.toetsenbord | het toetsenbord | 6 | donker | Zwart toetsenbord met lichte toetsen: de omtrek verdwijnt op donker. | Lichte rand (steel). |
| w.vasthouden | vasthouden | 6 | hand | Twee side-handen raken de doos alleen aan de zijkant, vingers vouwen niet om. | Hold-handen onder/om de hoeken, duimen bovenop. |
| w.verdachte | de verdachte | 6 | donker | Donkere capuchonfiguur verdwijnt op het donkere kaartje. | Rand in steelDark/steel zoals de stranger-regel. |
| w.verkouden | verkouden | 6 | hand | Zakdoek als wit blok tegen de neus, hand klein. | Hand (hold) met zakdoek op schaal 0.7, rode neus. |
| w.vuilniszak | de vuilniszak | 6 | donker | Zwarte zak verdwijnt op het donkere kaartje. | Rand in steel, of donkergrijze zak met lichtere rand. |
| w.wegwijzen | de weg wijzen | 6 | mens | Arm als rechte balk naar de pijl; de vreemde naast Bram is stijf. | Point-pose aan het eind van een getapsde arm. |
| w.zwaar | zwaar | 6 | donker | Donker gewicht verdwijnt op het donkere kaartje. | Lichte rand (steel). |

### De 25 slechtste van deel b

1. `w.opstaan` (opstaan, 3): Eigen 'RisingFigure' (group43): paarse romp, huidkleurige bal als hoofd zonder gezicht of haar; geen cast, geen vreemde. Leest als een pop.
2. `w.overgeven` (overgeven, 3): Eigen rond cartoonhoofd (blond, geen cast) op een rode pil als lijf; oude stijl. Groene straal is het enige teken.
3. `w.verslikken` (zich verslikken, 3): Rond cartoonjongetje (bolle kop, wangblos, grote mond) dat nergens in de cast past; hand met paarse mouw klopt op de rug.
4. `w.peuter` (de peuter, 3): ChildHead: stipogen, rond hoofd, blos, poppenlijfje: de oude cartoonstijl, niet stijl B. Valt op naast elke cast-bust.
5. `w.wennen` (wennen, 3): Rode broekspijpen van een afgesneden volwassene, een kind met beer en Amina: drie losse dingen, geen verhaal. Wie went waar?
6. `w.uier` (de uier, 3): Close-up in een ronde lens: roze 'vingers' op wit, leest als een handschoen of een koeienvlek; zonder koe geen uier.
7. `w.vastzetten` (vastzetten, 3): Grijs plat ding op een blauw blok met een boogpijl: niet te zien dat het een moer of klem is, of dat iets vast gaat.
8. `w.mengen` (mengen, 4): Rood kruis boven de emmer zegt 'niet mengen': het tegendeel van het woord dat geleerd wordt.
9. `w.rugpijn` (de rugpijn, 4): Eigen streepfiguur: lijf als dikke streep, rond hoofd zonder gezicht, cirkel als hand. Oude stijl.
10. `w.rechtop` (rechtop, 4): Eigen 'Slab'-figuur van opzij: dun, kleine kop, stijve arm; staat naast een groene paal (schietlood?) die niets zegt.
11. `w.telefoontje` (het telefoontje, 4): Hold-hand met telefoon is groter dan Brams gezicht, oranje arm als dikke balk.
12. `w.strijkvaatje` (het strijkvaatje, 4): Hold-hand onder de pot als blok met gestapelde balken, houdt het hengsel niet vast.
13. `w.meetlat` (de meetlat, 4): Eigen getekend jongetje (rode jas, blauwe pet, ronde kop): geen cast, cartoonstijl; de paal leest als slagboom of meetpaal van de weg.
14. `w.verdwaald` (verdwaald, 4): Hetzelfde eigen jongetje als bij meetlat, cartoonkop met grote pet; leest als 'kind'.
15. `w.temperaturen` (temperaturen, 4): ChildHead (cartoonkind) met een thermometer in het oor.
16. `w.naast` (naast, 4): Koelkast en bak met een pijl omlaag in de bak: leest als 'weggooien' of 'erin'. 'Naast' is niet te zien.
17. `w.neezeggen` (nee zeggen, 4): Klein handje zweeft rechts naast Bram, los van zijn lichaam en te klein; de bubbel met kruis doet al het werk.
18. `w.sorteren` (sorteren, 4): Jada's armen zijn blauwe pijlpunten: leest als armen die pijlen zijn; tomaten en kratten klein.
19. `w.roddelen` (roddelen, 4): Amina van achteren is een paarse duimvorm; Bram fluistert met een handje; geheel klein en laag.
20. `w.oogdouche` (de oogdouche, 4): Een los oog in een huidvlek hangt boven een groene bak: vervreemdend en eng; geen hoofd.
21. `w.overval` (de overval, 4): Overvaller is een eigen zwarte ronde kop met bivakmuts (geen 'stranger'), verdwijnt op het donkere kaartje; geldzak klein.
22. `w.pesten` (pesten, 4): Vier mensen klein in het onderste derde; op 48 px een vlek; wijzende hand piepklein.
23. `w.schaafwond` (de schaafwond, 4): Been als gebogen bruine stok met rode schoen leest als arm; pleister zweeft los.
24. `w.prikken` (prikken, 4): Gele (handschoen)vinger als platte balk raakt een zwarte klodder met een oranje naaldje: niet te zien wat prikt en waarin.
25. `w.stelen` (stelen, 4): Hand (grip, grijze mouw) pakt blik uit schap met rood kruis: leest als 'niet pakken' of 'uitverkocht'.

### Tellingen

- Per cijfer: 3: 7, 4: 33, 5: 158, 6: 34 (samen 232; 7 of hoger: 607).
- Per categorie (een tekening kan er twee hebben): onduidelijk: 112, mens: 46, hand: 31, druk: 30, stijl: 27, donker: 20.
