# SEO-plan Vloertaal

*Opgesteld 28 oktober 2026. Doel: dat leerlingen, begeleiders, werkgevers en organisaties Vloertaal
vinden via Google, in het Nederlands én in de hulptalen (eerst negen; sinds 30 oktober 2026 dertien, met Spaans,
Portugees, Frans en Duits).*

## Waar we staan

```
Google kijkt naar vloertaal.nl
        │
        ▼
  1 pagina  ──►  titel: "Vloertaal"            te kaal
                 taal:  lang="en"              klopt niet, de site is Nederlands
                 beschrijving: Engels          Nederlandse zoekers zien Engels
                 tekst: pas na JavaScript      Google leest het traag of niet
                 109 lessen, 8 thema's    ──►  geen eigen adres, dus onvindbaar
```

Al goed: `robots.txt`, `sitemap.xml` (één adres), canonical, deelplaatje (`og-image.png`), https,
www → kaal domein. En er is al een patroon voor losse HTML-pagina's die bij de build ontstaan
(`src/lib/introPage.ts`): dat gebruiken we voor de nieuwe pagina's.

## ✅ Het slot (opgelost)

*Sinds 28 oktober staat de volledige versie open voor iedereen (`OPEN_TO_ALL` in `src/lib/access.ts`):
de codepagina komt niet meer in beeld. De pagina's linken daarom gewoon naar de app, een onderwerp
(`/?unit=…`) of een taal (`/?taal=…`). Hieronder de oorspronkelijke afweging.*

Wie via Google binnenkomt, belandt nu op de codepagina. Zonder code is er een proefversie: de
eerste les van elk thema. Een zoeker die een slot ziet, klikt weg, en Google merkt dat.

```
Google ──► landingspagina ──► app ──► 🔒 code?  ──► weg
                                  └──► ?intro  ──► proefversie  ✓
```

**Voorstel:** alle nieuwe pagina's linken naar `vloertaal.nl/?intro` (proefversie zonder
codepagina), en we zeggen er eerlijk bij dat het een bètaversie is. De vraag wanneer het slot er
helemaal af gaat staat los van dit plan, maar SEO levert pas echt op als het slot weg is.

## Voor wie, en waarop ze zoeken

| Wie | Zoekt in | Voorbeelden van zoekvragen |
|---|---|---|
| Leerling | eigen taal | *nauka niderlandzkiego do pracy* (pl), *تعلم الهولندية للعمل* (ar), *вивчити нідерландську для роботи* (uk) |
| Begeleider | Nederlands | *gratis app Nederlands leren werk*, *NT2 werkvloer oefenen*, *taalcoach materiaal laaggeletterd* |
| Werkgever | Nederlands | *Nederlands voor arbeidsmigranten*, *taal op de bouwplaats*, *veiligheidsinstructie Pools personeel* |
| Organisatie | Nederlands | *taalapp statushouders werk*, *gratis taalmateriaal inburgering werk* |

Dit zijn startpunten, geen gemeten zoekvolumes. Search Console laat na een paar weken zien waar we
echt op gevonden worden; daarop sturen we bij.

## De stappen

Elke stap is los af te ronden en op te leveren.

### Stap 1 — Search Console en Bing (Xavier, ±15 min)

- Domein toevoegen in Google Search Console, verifiëren met een TXT-record bij Mijndomein.
- Zelfde voor Bing Webmaster Tools (importeren uit Search Console kan). Bing voedt ook de zoek-
  functie van een aantal AI-assistenten.
- Sitemap indienen.
- **Klaar als:** beide tonen "geverifieerd" en de sitemap is gelezen.

### Stap 2 — De basis van de voorpagina (klein, één commit)

- `lang="nl"` in `index.html`.
- Titel: *Vloertaal – gratis Nederlands leren voor je werk*.
- Beschrijving in het Nederlands, ±150 tekens, met "gratis", "werk" en "eigen taal".
- Korte leesbare tekst in de HTML zelf (zonder JavaScript): wat het is, voor wie, welke talen.
- Gestructureerde gegevens (JSON-LD, een stukje code dat Google vertelt "dit is een gratis
  leerapp"): `WebApplication` met `isAccessibleForFree`, `inLanguage`, `audience`.
- **Klaar als:** de Rich Results Test van Google de gegevens foutloos leest, en `curl` op de
  voorpagina de leesbare tekst toont.

### Stap 3 — Een pagina per hulptaal (de grootste winst)

Tien pagina's, elk volledig in die taal: `/pl`, `/ro`, `/bg`, `/uk`, `/tr`, `/ar`, `/fa`, `/prs`,
`/ti`, `/en`.

- Gemaakt bij de build, zoals de intropagina: gewone HTML, direct leesbaar voor Google.
- Inhoud: wat Vloertaal is, de thema's, een paar voorbeeldwoorden uit de echte lessen, een knop
  die de app opent mét die hulptaal al gekozen.
- `hreflang`-verwijzingen (een label dat Google zegt "deze pagina bestaat ook in het Pools") tussen
  alle taalpagina's en de voorpagina.
- Rechts-naar-links voor Arabisch, Perzisch en Dari.
- Teksten via de bestaande vertaalcontrole (`docs/vertaalcontrole.md`) langs moedertaalsprekers,
  vóór ze live gaan. Een fout in een zoekresultaat valt meer op dan een fout in les 30.
- **Klaar als:** elke pagina in Search Console als "geïndexeerd" staat.

### Stap 4 — Pagina's per sector en voor Werkregels (Nederlands)

`/bouw`, `/logistiek`, `/productie`, `/zorg`, `/horeca`, `/schoonmaak`, `/werkregels`.

- Voor begeleiders en werkgevers: welke situaties de lessen dekken, voorbeeldwoorden en -zinnen uit
  de sector, in welke hulptalen.
- Zelfde bouwwijze als stap 3, inhoud uit `src/content`, zodat de pagina's meegroeien met de app.
- **Klaar als:** geïndexeerd, en in de sitemap.

### Stap 5 — Een pagina voor begeleiders en organisaties

`/voor-begeleiders`: hoe zet je Vloertaal in bij een taalcafé, op een ROC of bij een werkgever.
Gratis, geen account, geen reclame, privacy. Wat de pilot leerde (uit `docs/pilot.md`). Contact
via hoi@vloertaal.nl.

### Stap 6 — Verwijzingen van buitenaf (Xavier, doorlopend)

Links van betrouwbare sites wegen voor Google het zwaarst, en daar brengen ze ook direct de juiste
mensen mee. Kandidaten: taalhuizen en bibliotheken, VluchtelingenWerk, Stichting Lezen & Schrijven,
gemeenten (te beginnen met Maastricht), ROC's, uitzendbureaus met arbeidsmigranten. Eén lijst
bijhouden: wie gevraagd, wanneer, antwoord.

### Stap 7 — Meten en bijsturen (na 4–6 weken)

- Search Console: welke zoekvragen, welke pagina's, welke talen.
- GoatCounter: welke landingspagina's leiden tot een geopende les.
- Bijsturen: teksten van pagina's die wel vertoond maar niet geklikt worden.

## Wat we níét doen

- Geen extra tracking of cookies: GoatCounter blijft de enige teller.
- Geen pagina per les (109 stuks). Te veel onderhoud voor weinig extra; kan later.
- Geen geautomatiseerde vertalingen live zonder controle door een moedertaalspreker.

## Volgorde in één beeld

```
okt/nov ─ 1 Search Console ─ 2 basis ─┬─ 3 taalpagina's (vertaalcontrole loopt mee)
                                      └─ 4 sectorpagina's ─ 5 begeleiders
                                              │
doorlopend ── 6 links van buitenaf ───────────┤
                                              ▼
± half dec ───────────────────────── 7 meten en bijsturen
```

## Voortgang (gauntlet-rondes, 28 oktober 2026)

Gedaan, in code en getest (`tests/seo.test.ts`):

- **Stap 3** — taalpagina's `/ar` `/ti` `/fa` `/prs` `/uk` `/tr` `/pl` `/ro` `/bg` `/en`
  (`src/lib/langPages.ts`). Alleen teksten die al in de app staan: de "Over"-pagina, de tagline,
  de thema's en voorbeeldwoorden uit de lessen. Dus géén nieuwe vertalingen. De knop opent de app
  met de taal al gevraagd (`/?taal=pl` → "Polski?"). hreflang tussen alle pagina's en `/`.
- **Stap 4** — `/logistiek` `/bouw` `/productie` `/zorg` `/horeca` `/schoonmaak` en `/werkregels`
  (`src/lib/sectorPages.ts`), met de woorden in het Pools, Roemeens, Oekraïens en Arabisch.
- **Stap 5** — `/voor-begeleiders` (`src/lib/coachPage.ts`), met een link naar elk onderwerp.
- **Extra** — `/onderwerpen` en een pagina per onderwerp (26; de 6 sectoronderwerpen staan op hun
  sectorpagina, `src/lib/topicPages.ts`), met een kop waarop gezocht wordt: woorden met
  vertaling, zinnen en gesprekjes, en een knop die het onderwerp in de app opent. Geen pagina per
  les (zie hieronder); een onderwerp is groot genoeg om iets te zoeken en klein genoeg om bij te houden.
- De voorpagina heeft vóór JavaScript een kop, drie alinea's en links naar alle pagina's
  (`src/lib/siteLinks.ts`); /intro, /nieuw en de nieuwe 404-pagina linken ook door.
- `sitemap.xml` wordt bij de build gemaakt; een pagina zonder slash stuurt de host door naar de
  versie met slash (één adres per pagina: `/bouw` → `/bouw/`; vroeger `trailingSlash` in `vercel.json`); JSON-LD op `/` met `WebSite`, `Organization` en `WebApplication`.

### Nog te doen: zoekwoorden in de eigen taal (moedertaalsprekers)

De titels van de taalpagina's zijn nu de tagline van de app ("Niderlandzki do pracy"). Een
SEO-criticus wees erop dat mensen vaak met een ander woord zoeken. Dit zijn **voorstellen, niet
gecontroleerd en niet gemeten**; graag laten nakijken via `docs/vertaalcontrole.md` en daarna in
`src/lib/langPages.ts` als eigen titel en beschrijving per taal zetten:

| Taal | Huidige titel | Voorstel (na controle) |
|---|---|---|
| pl | Vloertaal – Niderlandzki do pracy | Nauka holenderskiego do pracy – za darmo \| Vloertaal |
| uk | Vloertaal – Нідерландська для роботи | Вивчити голландську (нідерландську) для роботи безкоштовно \| Vloertaal |
| bg | Vloertaal – Нидерландски за работното място | Безплатно холандски (нидерландски) за работа \| Vloertaal |
| ar | Vloertaal – الهولندية لمكان العمل | تعلم اللغة الهولندية للعمل مجانا \| Vloertaal |
| ro | Vloertaal – Olandeză pentru locul de muncă | Învață olandeză pentru muncă, gratuit \| Vloertaal |
| tr | Vloertaal – İş yeri için Hollandaca | İş için ücretsiz Hollandaca öğren \| Vloertaal |

Ook per taal een eigen beschrijving van ±150 tekens met "gratis" en "leren" (nu het begin van
"Wat is Vloertaal?").

## GEO: vindbaar op plaats en in AI-zoekmachines (31 oktober 2026)

GEO heeft hier twee betekenissen, en we doen allebei (`src/lib/geoPages.ts`, `tests/geo.test.ts`):

**1. Plaats: Nederland én België.**
- In de gestructureerde gegevens staat `areaServed`: Nederland (NL) en België (BE). Dat geldt voor `/` en voor elke pagina via `APP_DATA`.
- De voorpagina noemt in de beschrijving "Nederland en België". Er is `og:locale:alternate nl_BE`.
- Nieuw: `/belgie/` (`lang="nl-BE"`), met:
  - Vlaamse woorden naast de Nederlandse (uit de woordenlijst in `docs/werkregels-belgie.md`);
  - de Belgische Werkregels-onderwerpen;
  - de Belgische disclaimer;
  - een paar vragen en antwoorden.
- `/belgie/` staat in de sitemap, in `llms.txt` en in de linkrijen.

**2. AI-zoekmachines (ChatGPT, Perplexity, Claude, Gemini, Copilot).**
- **Vragen en antwoorden** (`FAQ`): elk antwoord is te citeren zonder de rest van de pagina. Ze staan als tekst op de voorpagina (vóór JavaScript) en als `FAQPage`-gegevens in de head. Google toont FAQ-resultaten sinds 2023 bijna alleen nog voor overheid en zorg, maar AI-zoekmachines lezen ze wel.
- **`/llms.txt`** (llmstxt.org): wat Vloertaal is in een paar regels (Nederlands, plus één Engelse alinea), de vragen en antwoorden, en alle pagina's. Het bestand wordt bij de build gemaakt uit dezelfde lijsten als de sitemap, dus het groeit vanzelf mee.
- **`robots.txt`**: noemt de AI-crawlers bij naam (OAI-SearchBot, ChatGPT-User, GPTBot, Claude-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended). Ze mochten al alles (`User-agent: *`). Dat blijft zo, ook voor training. Wil je training uitzetten maar zoeken aanhouden? Zet dan `Disallow: /` bij GPTBot, ClaudeBot, Google-Extended en Applebot-Extended.

**Nog te doen (Xavier):**
- Bing Webmaster Tools (stap 1): ChatGPT en Copilot zoeken via Bing.
- Vermeldingen op sites die AI-zoekmachines vaak aanhalen: Wikipedia-achtige lijsten, taalhuizen, VDAB, Agentschap Integratie en Inburgering, Atlas Antwerpen, en Belgische organisaties (stap 6).

## Werkregels per onderwerp (31 oktober 2026)

Mensen zoeken op één vraag, zoals "ziek melden uitzendbureau", "loonstrook uitleg" of "opzegtermijn België", niet op een hele cursus. Daarom heeft elk Werkregels-onderwerp nu een eigen pagina (`src/lib/rulesPages.ts`, `tests/rulesPages.test.ts`):
- **Nederland:** `/werkregels/<onderwerp>/`, 28 pagina's.
- **België:** `/belgie/werkregels/<onderwerp>/`, 28 pagina's, met `lang="nl-BE"` en de Belgische disclaimer.

Elke pagina laat per les dit zien:
- het doel;
- de regelkaarten;
- "Waar of niet waar?" met de uitleg;
- "Onthoud".

Verder heeft elke pagina:
- gestructureerde gegevens: een `LearningResource` (gratis, A2, land) en een kruimelpad;
- links: vanaf `/werkregels/` en `/belgie/`, naar de andere onderwerpen, en een knop die het onderwerp in de app opent (`/?unit=r.…`);
- een plek in de sitemap en in `llms.txt`.

De teksten komen uit de lessen zelf, dus de pagina's groeien mee. Zolang de Belgische feiten nog niet door een expert zijn nagekeken, zegt de disclaimer dat op elke pagina.

## SEO/GEO-ronde 10 november 2026 (stap 2 tot 5)

Uit de SEO/GEO-check van 10 november: de basis was sterk, maar elke hulptaal had maar één pagina, vragen en antwoorden stonden alleen op `/` en `/belgie/`, een datum stond maar op één pagina, er stond niets over wie erachter zit, en zoekmachines hoorden niet wanneer er iets nieuws was. Tests: `tests/seoRound.test.ts`.

**Stap 2: de tips als pagina's, in elke taal, eerst zonder rechten** (`src/lib/tipPages.ts`).
- Elke tip van "Zo werkt het hier" heeft een pagina in elke hulptaal en in het Engels: `/pl/tip/first-names-and-a-handshake/` enz. Per taal is er een lijst: `/pl/tip/`. Die staat op de taalpagina (`/pl/`), in de sitemap en in `llms.txt`.
- Op de pagina: de tip, de Nederlandse zin ("Zeg het zo") met vertaling, de situatie met de keuzes, het beste antwoord en waarom, en een knop die de app in die taal bij dat onderwerp opent (`/?taal=pl&unit=…`). Onderaan: "algemene informatie, geen juridisch advies" en "vertaling nog niet nagekeken".
- De versies van een tip verwijzen naar elkaar (`hreflang`); de Engelse is `x-default`. Het adres is in elke taal hetzelfde (de Engelse titel), zodat je de versies makkelijk naast elkaar legt.
- **Nog niet:** de tips over rechten (die eindigen met "vraag je werkgever, de vakbond of het Juridisch Loket", `rightsTipCountry`) en zeven tips met een wetsregel erin (`WAITS_FOR_LAW_CHECK`: politie, stemmen, AI en het Juridisch Loket, betaalde pauze, fiets, leeftijd voor alcohol, stagecontract). Die komen erbij na de controle van `docs/werkregels-bronnen.md`: haal dan het filter weg. Nu zijn het 76 tips × 15 talen = 1140 pagina's.
- Grootte: de tippagina's hebben een eigen grens in `scripts/bundle-size.mjs` ("tip pages", 4300 kB). Geen telefoon downloadt ze met de app, dus ze tellen niet mee in "dist".

**Stap 3: vragen en antwoorden en een datum op de Werkregels-pagina's** (`src/lib/rulesPages.ts`).
- Elke `/werkregels/<onderwerp>/` en `/belgie/werkregels/<onderwerp>/` met "Waar of niet waar?" heeft nu ook `FAQPage`-gegevens met dezelfde uitspraken en uitleg.
- Bovenaan staat "Bijgewerkt: <maand jaar>", de maand van de laatste wetscheck (`LAW_CHECKED`), en in de gegevens staat `dateModified`. Die datum verandert alleen als de wetscheck echt gedaan is, niet bij elke build.

**Stap 4: wie erachter zit** (`ORG_DATA` in `src/lib/plainPage.ts`, ook in `index.html`).
- Een `Organization`: naam, site, logo, e-mail (hoi@vloertaal.nl), een korte beschrijving, Nederland en België, en de maker zoals de Over-pagina het al zegt: Xavier, arbeidsbemiddelaar (alleen de voornaam).
- Volledig op `/` en op elke taalpagina. Op de andere pagina's staat een korte verwijzing (`publisher`), om ze klein te houden.
- `SAME_AS` is leeg. Komt er een profiel dat je echt gebruikt (LinkedIn, Facebook …)? Zet het volledige adres daar, dan staat het op elke pagina. Een leeg of slapend profiel helpt niet.

**Stap 5: IndexNow** (`scripts/indexnow.mjs`, `.github/workflows/indexnow.yml`).
- Na elke push naar main bouwt GitHub de versie van vóór en ná de push en vergelijkt de pagina's. Daarna wacht het tot statichost.eu de nieuwe versie online heeft, en stuurt de nieuwe en veranderde adressen uit de sitemap naar IndexNow. Bing, Yandex, Seznam en Naver lezen ze dan opnieuw. Google doet niet mee; daar blijven de sitemap en Search Console.
- De sleutel is het bestand `public/<sleutel>.txt` (geen geheim). Proberen zonder te versturen: `node scripts/indexnow.mjs <dist-voor> <dist-na> --dry-run`.
- De eerste keer stuurt het (bijna) alle pagina's, omdat deze ronde elke pagina verandert.
- Een nieuwe sleutel moet IndexNow eerst controleren. De eerste run (10 november) kreeg daarom `403 SiteVerificationNotCompleted`. Het script probeert het dan nog 4 keer, 5 minuten na elkaar. Lukt het dan nog niet, dan geeft de taak een waarschuwing (niet rood). Start de taak dan later opnieuw: Actions › IndexNow › Re-run jobs. Elk ander nee (verkeerde sleutel, fout verzoek) blijft wel rood.
- Alles opnieuw sturen, veranderd of niet: Actions › IndexNow › Run workflow, vink "Alle pagina's" aan.

**Webfilters (10 november 2026).** Op een werklaptop blokkeerde Microsoft Defender vloertaal.nl, omdat de site nog geen categorie had. Begeleiders en werkgevers lopen daar ook tegenaan. Hoe je vloertaal.nl bij elk filterbedrijf de categorie *Education* geeft, staat met een checklist in `docs/webfilters.md`.

## Ook voor wie alleen beter Nederlands wil, in elke hulptaal (23 december 2026)

De vraag van Xavier: ook mensen vinden die niet voor werk zoeken, maar gewoon hun Nederlands willen verbeteren, in hun eigen taal. Wat ontbrak: elke pagina ging over werk, de woordenlijsten stonden alleen op Nederlandse pagina's, en de titels gebruikten het woord van de app in plaats van het woord waarop mensen zoeken. Tests: `tests/learnPages.test.ts`.

- **`/nederlands-leren/` en `/<taal>/learn-dutch/`** (16 pagina's, `src/lib/learnPages.ts`, teksten in `src/content/learn.ts`): wat je oefent, vier stappen om je Nederlands te verbeteren, en zes vragen met antwoord (ook als `FAQPage`). Eerlijk over het niveau: van nul naar A1, op weg naar A2, geen examentraining, en een cursus blijft nodig.
- **`/<taal>/learn-dutch/<onderwerp>/`** (33 onderwerpen × 15 talen = 495 pagina's): woorden, zinnen en gesprekjes, Nederlands naast de vertaling uit de app. De keuze staat in `src/lib/wordTopics.ts`: 25 onderwerpen en de 8 grootste sectoren, niet alles. Google waarschuwt voor veel pagina's met weinig waarde; er staan er al ruim 4.700. Onderwerpen over rechten wachten op de controle door een expert.
- **Titels en beschrijvingen van `/pl/`, `/ar/` …** zijn nu geschreven voor zoekers. Dit vervangt de tabel "Nog te doen: zoekwoorden in de eigen taal" hierboven. De kop op de pagina bleef de tagline van de app.
- **Zoekwoord en appwoord**: Pools *holenderski* (app: *niderlandzki*), Bulgaars *холандски* (*нидерландски*), Spaans *holandés* (*neerlandés*), Portugees *holandês* (*neerlandês*). Oekraïens, Turks, Duits en Dari noemen het tweede woord (*голландська*, *Felemenkçe*, *Holländisch*, *هلندی*) in de beschrijving. Elke pagina legt uit dat het dezelfde taal is. Gekozen op basis van wat andere sites in de zoekresultaten gebruiken en taalkennis, niet op gemeten zoekvolume.
- **hreflang**: elke versie van een pagina noemt alle andere, ook de Nederlandse onderwerp- en sectorpagina's.
- **AI-zoekmachines**: een vraag erbij op de voorpagina ("Kan ik mijn Nederlands verbeteren als ik geen werk zoek?"), en `llms.txt` noemt de nieuwe pagina's.

**Nog te doen (Xavier):**
- De teksten in `src/content/learn.ts` laten nalezen door moedertaalsprekers, Tigrinya en Somalisch eerst. Ze zijn met AI geschreven; op elke pagina in een hulptaal staat dat de vertaling nog niet gecontroleerd is.
- Bing Webmaster Tools (stap 1). Search Console staat aan sinds 28 oktober 2026. Na 4 tot 6 weken per taal kijken op welke woorden mensen komen.
- Links van andere sites (stap 6): dat weegt nu het zwaarst.

## Deelplaatjes, tekeningen en geluid, titels van de tips (25 december 2026)

Eerst gemeten, met de export uit Search Console (29 oktober tot en met 23 december): ruim 4.000 vertoningen en 48 klikken. De tips kregen 60% van de vertoningen, vaak van mensen die iets anders zochten ("what is stop"), want de titel noemde geen land.

- **Titels van de tips**: achter elke tip staat nu "Praca i życie w Holandii" (`hereNl` in `src/content/learn.ts`), in plaats van alleen "tips voor het werk". Met het woord waarop mensen zoeken.
- **Deelplaatje per taal**: `public/delen/<taal>.png`, voor alles onder `/pl/`, `/ar/` … (`shareImage` in `src/lib/plainPage.ts`). Maken: `scripts/icons/make-og.cjs`.
- **Tekeningen en geluid op de woordenlijsten** (`src/lib/wordMedia.ts`): 967 tekeningen als `public/woorden/<woord>.webp`, met het Nederlandse woord en de vertaling als beschrijving, zodat ze ook bij Google Afbeeldingen kunnen komen. De knop speelt de opname uit de app. **Na een ronde nieuwe tekeningen**: `node scripts/icons/make-woorden.cjs`, en `V` in `src/lib/wordMedia.ts` ophogen. Een nieuw woord heeft tot dan geen tekening op de site.

**Wat de cijfers nog meer zeggen:** op rechten wordt echt gezocht (pauze, werktijden, baan kwijt, "prawo pracy holandia"), maar we staan rond plek 40 of lager. En "taaltraining" met techniek, installatie, zorg of bouw gaf zo'n 230 vertoningen zonder klik: waarschijnlijk werkgevers.

## Taaltraining per sector, voor werkgevers (voorstel, 25 december 2026)

Vijf pagina's (`src/lib/trainingPages.ts`, tests in `tests/trainingPages.test.ts`): `/taaltraining/` en een pagina voor techniek (met installatietechniek), zorg, bouw en logistiek. Alleen de sectoren waar in Search Console op gezocht is; andere sectoren volgen pas als daar vraag naar is.

- Per sector: waarom taal daar telt, voorbeeldzinnen uit de lessen (die groeien mee) en een taaltrainingsplan voor vier weken, met elke week een onderwerp in de app en een opdracht van tien minuten op het werk.
- Eerlijk bovenaan: geen trainer, geen lesgroep, geen diploma. En de voortgang blijft van de medewerker: laten zien is vrijwillig, niet voor een beoordeling, contract of loon.
- Geen subsidies genoemd: die regels veranderen vaak en vragen om een bron met datum.
- De weekopdrachten zijn geschreven door AI. Een leidinggevende of taalcoach uit de sector heeft ze nog niet bekeken.
