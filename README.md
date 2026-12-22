# 👷 Vloertaal <sup>bèta</sup>

**Nederlands voor op de werkvloer, met hulp in je eigen taal.**

Vloertaal is een gratis webapp voor mensen die in Nederland (gaan) werken, ook als lezen moeilijk
gaat. Geen account, geen reclame, geen verdienmodel. Live op **[vloertaal.nl](https://vloertaal.nl)**
(wat er nieuw is: [vloertaal.nl/nieuw](https://vloertaal.nl/nieuw)). Contact: hoi@vloertaal.nl.

De app is nog een **bètaversie**: de inhoud is nog niet nagekeken door experts en moedertaalsprekers (zie onderaan).
Sinds 15 oktober 2026 loopt een pilot met leerlingen ([`docs/pilot.md`](docs/pilot.md)).

![Vloertaal: taalkeuze, lespad, oefening, uitslag (Pools)](docs/screens-1.png)
![Vloertaal: gesprek in het Arabisch (donker), alle onderwerpen, Werkregels: lespad en loonstrook](docs/screens-2.png)

## Twee sporen

| Spoor | Voor wie | Wat |
|---|---|---|
| **Taal** | wie (bijna) geen Nederlands spreekt | Nederlands voor het werk, met uitleg in een hulptaal |
| **Werkregels** (bèta) | wie al Nederlands spreekt (kies "Nederlands") | de geschreven en ongeschreven regels op het werk: loon, contract, ziek zijn, rechten |

Hulptalen in het spoor Taal:

| Hulptaal | Voor wie |
|---|---|
| العربية Arabisch (Modern Standaard) | Syrië, Irak, Marokko: MSA zodat iedereen het begrijpt |
| Soomaali Somalisch | Somalië |
| ትግርኛ Tigrinya | Eritrea: vrijwel geen lesmateriaal beschikbaar |
| فارسی Perzisch | Iran |
| دری Dari | Afghanistan: eigen variant, niet Iraans Perzisch |
| Українська Oekraïens | ontheemden met tijdelijke bescherming |
| Türkçe Turks | bestaande gemeenschap en nieuwe instroom |
| Polski Pools, Română Roemeens, Български Bulgaars | arbeidsmigranten |
| Español Spaans, Português Portugees (Europees), Français Frans, Deutsch Duits | arbeidsmigranten en nieuwkomers uit Zuid-Europa, Latijns-Amerika en Franstalig Afrika |
| English only | iedereen met een andere taal |

## Wat zit erin

**Spoor Taal**
- **91 onderwerpen, 478 lessen** (387 lessen en 91 herhalingen; 2306 woorden, 1161 zinnen, 387 gesprekjes; geteld op 22 december 2026), in **8 thema's**:
  Starten, Veilig werken, Werk vinden, Je baan, Samenwerken, Je rechten, Leven in Nederland en
  Jouw sector (Logistiek, Bouw, Productie, Zorg, Horeca, Schoonmaak, Tuinbouw, Techniek, Garage,
  Winkel, Groen, Facilitair, Beveiliging, Voedingsindustrie, Afval en recycling, Kinderopvang,
  Dieren, Hotel en recreatie).
- Ook: **Klanken** (woordparen als man/maan, pak/bak), **Uitdrukkingen en gezegden** (daarna komt
  in latere lessen een passende uitdrukking terug), **In de winkel**, **Rekenen** (ook getallen: 13 of 30, 47 of 74) en **Slimme apps en AI**
  (AI als hulp, wat je niet deelt, nep of echt, en als een app beslist), en **Getallen en gegevens**
  (je naam spellen, je telefoonnummer, dagen en datums).
- Voor de **Entree-opleiding** (mbo niveau 1): **Je werk afronden** (de werkbon, afmelden),
  **In de werkplaats** (gereedschap, stroom), **In de garage**, **Stage lopen** (de POK, feedback),
  **Meedoen in Nederland** (stemmen, politie en bezwaar) en **Online op je werk** (inloggen,
  nepmails), en lessen over wat je goed kunt, na Entree, een mail schrijven, je geld per maand en
  fit voor je werk.
- **Oefeningen**: nieuw woord met plaatje en uitspraak, betekenis kiezen, Nederlands woord kiezen,
  luisteren, paren verbinden, zin bouwen (later op het gehoor), typen, gesprekken en spreken
  (opnemen en vergelijken). Latere onderwerpen worden stap voor stap moeilijker.
- **Werkvloer-tips** (375): hoe het hier gaat op het werk, en je rechten, met een verwijzing naar
  vakbond, Juridisch Loket of FairWork bij uitbuiting.

**Spoor Werkregels** (bèta, alleen Nederlands)
- **36 onderwerpen, 106 lessen** (18 daarvan per sector): korte verhalen, regelkaarten, waar-of-niet-waar, "wat doe je?",
  een getekende loonstrook, rekenen met kaartjes. Per les een "Onthoud"-zin.
- Hulp-pagina "Wie bel je?" met de juiste instanties.

**Voor beide**
- **Lespad**: de app kiest het volgende onderwerp, passend bij je sector. Bij **Alle onderwerpen**
  kies je zelf: op thema of op volgorde.
- **Herhaal vandaag**: elke dag een korte herhaling van wat je het minst goed kent (gespreid
  herhalen). Eerst alleen je woorden, ongeveer 2 minuten; daarna kies je: doorgaan of klaar voor
  vandaag.
- **Certificaat** per afgerond onderwerp, een **zakkaart** met de belangrijkste zinnen, en bij 3, 7,
  14 en 30 dagen op rij een kort **"Wist je dat?"**.
- **Bram**, de collega met de V op zijn helm: zegt rustig één zin, zonder schuldgevoel en zonder
  meldingen.
- **Hulp in je eigen taal**, met mannelijke en vrouwelijke vormen en echte meervouden.
- **Toegankelijk**:
  - hooguit 3 dingen om op te tikken per scherm (gecontroleerd met `scripts/max3/count.cjs`);
  - één vraag per pagina bij de start;
  - alles kan worden voorgelezen, ook de hulptaal;
  - werkt rechts-naar-links, in Tigrinya-schrift, met grote letters, donker en zonder geluid.
- **AI-stemmen** (ElevenLabs, vier stemmen, elk ongeveer 1.560 tot 1.580 opnames); zonder opname leest de telefoonstem voor.
- **Privacy**:
  - geen account en geen cookies; voortgang alleen op het toestel;
  - alleen een anonieme telling (GoatCounter, zonder cookies), één verzoek per gebeurtenis, met
    alleen inhoud in het adres (`src/lib/count.ts`): een les gestart, gestopt (in welk kwart) of
    afgerond (hoe lang ongeveer: 0–2, 2–5, 5–10 of meer dan 10 minuten); de herhaling en een
    onderwerp afgerond; de toets "Wat ken je al?" gestart en afgerond (welke versie, nooit de
    score); het antwoord op "Gelukt?"; de start (de eerste keer open en de start afgerond, één keer
    per toestel); de dag van oefenen (1, 2, 7, 14, 28); en waar de app fout
    gaat (alleen het soort fout). Er gaat **niets over de leerder** mee: geen hulptaal, geen
    sector, geen versie, geen id, geen naam. Alleen in de productieversie op vloertaal.nl;
    respecteert Do Not Track en Global Privacy Control, en is uit te zetten in Instellingen;
  - de microfoon slaat niets op, behalve bij de toets "Wat ken je al?": die bewaart je zin van
    toen en nu alleen op het toestel (IndexedDB), zodat je ze naast elkaar hoort.
- **Wat ken je al?** (spoor Taal): een toets van ongeveer 10 minuten na de eerste les en na 4 weken (of
  3 onderwerpen), met twee gelijke versies; de uitslag is drie balken, voor en na
  (`src/content/toets.ts`, [`docs/pilot.md`](docs/pilot.md)).
- **Offline**: met "Lessen op deze telefoon" staat het huidige onderwerp op de telefoon (PWA).
  Een app op het beginscherm haalt zelf een nieuwe versie op als hij weer in beeld komt. Bij
  **Over** staat welke versie je hebt.
- **Voor begeleiders**: `#begeleiders` heeft links per onderwerp en feiten over waarom Nederlands
  leren helpt, met bronnen.
- **Laat zien hoe het gaat** (Hulp › Voor je begeleider, of Instellingen › Taal en ik): de telefoon maakt zelf een
  begeleiderskaart als plaatje (onderwerpen af, dagen geoefend in de laatste 4 weken, laatste les,
  de toets), die de leerling zelf laat zien of deelt. Er gaat niets naar een server. Een voorbeeld
  van vier weken met een groep: [`docs/weekplan.md`](docs/weekplan.md).
- **Weekopdracht**: een begeleider stuurt de groep een link met één les en één zin voor op het werk
  (`src/lib/week.ts`, [`docs/weekopdracht.md`](docs/weekopdracht.md)).
- **Het verhaal**: een vervolgverhaal in tien delen, één per oefendag, na de eerste les of
  herhaling (`src/content/verhaal.ts`, [`docs/verhaal.md`](docs/verhaal.md)).

## Toegang

**Sinds 28 oktober 2026 staat alles open voor iedereen** (`OPEN_TO_ALL` in `src/lib/access.ts`):
de codepagina komt niet meer in beeld, en elke telefoon heeft de volledige versie. De codes en
niveaus hieronder blijven bestaan. Zet je `OPEN_TO_ALL` op `false`, dan werkt het weer zo:

Zonder code krijg je de **sneak preview**: op de codepagina staat "Geen code? Begin met de eerste
lessen". Voor de volledige versie krijg je een code van een docent, coach of werkgever, of via
hoi@vloertaal.nl. Die vul je in op de codepagina, of later bij Instellingen of bij een onderwerp op
slot (daar staat ook het mailadres om een code te vragen).

| Niveau | Wat is open |
|---|---|
| **Volledig** | alles (met een code: pilot, experts, kandidaten) |
| **Sneak preview** | per thema de eerste les (bij Jouw sector van elke sector), plus Herhaal vandaag. Zonder code, of met de oude sneak-previewcode |
| **Proef** | de sneak preview plus het hele eerste onderwerp (oude proefcodes) |

- In de code staan **alleen SHA-256-hashes** van de codes (`src/lib/access.ts`), nooit de codes
  zelf. Een code geef je per bericht, niet openbaar.
- De app maakt een code eerst gelijk: kleine letters, zonder spaties, streepjes en punten, en met
  Arabische of Perzische cijfers als 0–9. Een nieuwe code toevoegen:

  ```bash
  printf '%s' 'voorbeeldcode12' | sha256sum   # de gelijkgemaakte vorm van "Voorbeeld-Code 12"
  ```

  Zet de hash met het niveau in `PASSWORD_HASHES` en pas `tests/access.test.ts` aan.
- Wie een code al invulde, houdt het niveau van toen: dat staat op de telefoon.
- **Melden** (voor testers en begeleiders): staat **standaard aan** (weer sinds 30 november 2026,
  `src/lib/report.ts`; van 31 oktober tot 30 november stond hij uit). Uitzetten kan met
  `vloertaal.nl/?test=0`, of met de schakelaar onderaan **Over** (die werkt ook in een app op het
  beginscherm van een iPhone); met `?test` gaat hij weer aan. Staat hij aan, dan staat in elke les rechtsboven een knop **Melden** met een vlaggetje (de
  eerste keer met een korte uitleg in het Nederlands). Een tik opent een mail met de plek al
  ingevuld (les, stap, woord, telefoon, versie).

## Starten

```bash
npm install
npm run dev      # ontwikkelserver op http://localhost:5173
npm test         # unit tests (logica + volledigheid van alle vertalingen)
npm run build    # productiebuild in dist/
```

Schermafbeeldingen en de max-3-telling: zie `src/dev/ShotHarness.tsx` (`/?shot=...`) en
`node scripts/max3/count.cjs --matrix` (met de ontwikkelserver aan).

## Publiceren

De app staat sinds 2 november 2026 op **statichost.eu** (Zweden; servers in de EU) op
**vloertaal.nl**; daarvoor op Vercel (VS). statichost bouwt de site uit `main` met `statichost.yml`;
beveiliging en bewaartijden staan in `public/_headers`, doorsturen in `public/_redirects`. GitHub
Actions draait de tests
(`.github/workflows/deploy.yml`). Nieuwe of gewijzigde Nederlandse zinnen neem je op met **Actions
→ Record ElevenLabs voices**. Zie [`docs/livegang.md`](docs/livegang.md) voor de checklist, ook
voor het aanzetten van de regio's.

**Logboek**: wat er verandert, staat in `src/content/updates.ts` ("Wat is er nieuw?"). Een
verandering in rechten, loon, ziekte, uitkering of veiligheid krijgt een melding die de leerling
één keer ziet, en wetten die later ingaan staan in `UPCOMING_LAW`. Een PR die teksten verandert
zonder het logboek krijgt een waarschuwing (`.github/workflows/logboek.yml`). Zie
[`docs/logboek.md`](docs/logboek.md).

## Structuur

```
src/content/          spoor Taal: curriculum.ts, work.ts (onderwerpen en tips), culture.ts,
                      sectors.ts, themes.ts, sounds.ts, sayings.ts, facts.ts, updates.ts, about.ts
src/content/regels/   spoor Werkregels
src/content/regio/    regio Zuid-Limburg (staat nog uit)
src/i18n/             per hulptaal: UI-teksten (<taal>.ts) en vertalingen per onderdeel
src/lib/              oefeningen, lespad, herhalen, voortgang, audio, toegang, telling, offline
src/components/       schermen en oefeningen
src/dev/              screenshot-harnas (alleen in ontwikkeling)
src/overzicht/        de kaart van de app: schakelaars, momenten, schermen, opslag (maakt docs/overzicht.md)
scripts/              opnamelijst, iconen, max-3-telscript
tests/                vitest: logica, volledigheid en vorm van alle vertalingen
docs/                 pilot, livegang, vertaal- en juridische controle, ontwerpkeuzes
bestuur/              het bestuur: AI-agenten die concepten en een weekagenda voorbereiden
                      (bestuur/README.md); de rollen zelf staan in .claude/
```

**Overzicht:** [`docs/overzicht.md`](docs/overzicht.md) zegt in gewone taal wat aan en uit staat, wie wat krijgt, wat de app uit
zichzelf laat zien, welke schermen er zijn en wat de telefoon onthoudt. De app maakt het zelf
(`npm run overzicht`); `npm test` faalt als er een scherm, schakelaar of opslagsleutel bij komt
zonder regel in `src/overzicht/`.

**Les toevoegen:** voeg een `Lesson` toe in `curriculum.ts` of `work.ts` en vul in elke hulptaal de
nieuwe id's aan. `npm test` faalt zolang er in een taal iets ontbreekt. Neem daarna de stemmen op.

**Wat is er nieuw:** zet een regel bovenaan in `src/content/updates.ts`. Die komt op
vloertaal.nl/nieuw en als datum onder Over.

## Licenties

Vloertaal zelf: alle rechten voorbehouden, zie [`LICENSE`](LICENSE).

Lettertypes, software en stemmen van anderen, en onder welke licentie we ze gebruiken: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
De volledige licentieteksten gaan met de site mee: `public/licenses.txt` (op de site `/licenses.txt`,
gemaakt met `node scripts/licenses.mjs`).

## ⚠️ Nog na te kijken

- **Vertalingen**: alle hulptaal-teksten zijn met AI geschreven en daarna met een blinde
  terugvertaling gecontroleerd. Laat ze nakijken door moedertaalsprekers. De open vragen staan in
  [`docs/vertaalcontrole.md`](docs/vertaalcontrole.md) en `docs/vertaalcontrole-vloertaal.xlsx`.
- **Werkregels en werkvloer-tips**: laat ze nakijken door een deskundige (jurist, vakbond of
  Juridisch Loket): [`docs/juridische-check.md`](docs/juridische-check.md),
  [`docs/werkregels-bronnen.md`](docs/werkregels-bronnen.md).
- **Uitdrukkingen**: [`docs/uitdrukkingen.md`](docs/uitdrukkingen.md).
- **Regio Zuid-Limburg**: de sociale kaart en de regels, zie
  [`docs/regio-controle.md`](docs/regio-controle.md). Pas daarna aanzetten.
- **Rechten op de stemmen**: volgens `docs/livegang.md` en `voices.json` zijn de opnames gemaakt
  met een betaald ElevenLabs-abonnement (commercieel gebruik). Bevestig dat dit ook geldt voor de
  oudste opnames (zie [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)).
