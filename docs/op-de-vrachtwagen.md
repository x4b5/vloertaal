# Op de vrachtwagen: de lading, rijtijden, het distributiecentrum en pech

*Gebouwd op 19 december 2026, als onderwerp "Op de vrachtwagen" (`u.truck`), het vierde eigen onderwerp
van de sector Logistiek.*

## Waarom

Veel nieuwkomers werken als vrachtwagenchauffeur, vaak in internationaal vervoer. De eerste drie
onderwerpen van Logistiek gaan over het magazijn ("Werken in het magazijn", "Voorraad, retouren en de
koelcel") en over pakketten bezorgen met een bestelbus. Op de grote vrachtwagen is het anders: je zet
zelf je lading vast, je rijtijd wordt door de tachograaf geregistreerd, je meldt je met een tijdslot bij
een distributiecentrum, en bij pech sta je op de snelweg. Wie de woorden niet kent, kan niet zeggen dat
de rijtijd op is, of uitleggen waar de vrachtwagen met pech staat.

Woorden die al in de app staan, zijn niet opnieuw opgenomen: *de vrachtwagen*, *de chauffeur*, *lossen*,
*de pompwagen* en *de vrachtbrief* (les "Laden en lossen"), *de rusttijd*, *achteruitrijden* en *de dode
hoek* (Afval en recycling), *het hesje*, *aftekenen* en *ontbreken*. Ze komen wel terug in de zinnen.

## Het idee in één plaatje: één rit

```
  magazijn ──▶ lading vastzetten ──▶ rijden ⏱ 4,5 uur ──▶ pauze 45 min ──▶ distributiecentrum
               spanbanden,            tachograaf +          rustplaats        tijdslot, dockdeur,
               antislipmat            chauffeurskaart                         vrachtbrief, palletruil
                                            │
                                            ▼
                                   pech? alarmlichten, hesje,
                                   achter de vangrail wachten
```

Vergelijk de tachograaf met een prikklok die met je meerijdt: hij schrijft op wanneer je rijdt en
wanneer je rust, en jouw chauffeurskaart is je eigen pasje. Niemand anders mag jouw pasje gebruiken, en
niemand mag de klok verzetten.

## De vier lessen

| Les | Titel | Woorden | Werksituatie |
|---|---|---|---|
| `truckload` | De lading vastzetten | de oplegger, de lading, de laadklep, de spanband, verschuiven, de antislipmat | "Kun je vertrekken?" |
| `drivetimes` | Rij- en rusttijden | de rijtijd, de tachograaf, de chauffeurskaart, de rustplaats, overnachten, de rit | "Kun je deze rit er nog bij doen?" |
| `timeslot` | Bij het distributiecentrum | het tijdslot, de wachttijd, het afleveradres, de portier, de dockdeur, de palletruil | "U bent te laat." |
| `breakdown` | Pech onderweg | de pech, de alarmlichten, de vluchtstrook, de vangrail, de gevarendriehoek, de takelwagen | "Waar sta je precies?" |

Elke les heeft een tip van "Zo werkt het hier":

- controleer de lading voor je vertrekt, en opnieuw na de eerste kilometers;
- ⚖️ je rijtijd is een regel, geen wens: na vierenhalf uur rijden minstens 45 minuten pauze, en het
  bedrijf moet je ritten zo plannen dat dat kan. Laat niemand de tachograaf veranderen en rijd nooit met
  de kaart van een ander (Verordening (EG) 561/2006, art. 7 en 10; Verordening (EU) 165/2014, art. 27
  en 32);
- schrijf schade of een tekort op de vrachtbrief voordat je tekent;
- bij pech: alarmlichten aan, hesje aan, en wacht achter de vangrail.

De rij- en rusttijden zijn Europese regels: ze gelden in België precies zo. Daarom heeft dit onderwerp
geen Belgische versie; alleen de slotregel van de tip wordt Belgisch (vakbond, justitiehuis, Payoke).

In de cursus staat het onderwerp in de sectorplek van Logistiek, na "Voorraad, retouren en de koelcel".
Bij een andere sector of zonder sector komt het helemaal achteraan, zodat de volgorde van bestaande
cursussen niet verandert.

## Plaatjes

23 woorden hebben een tekening (`src/pictures/truck`). *De rijtijd* heeft er geen: een klok of een
vrachtwagen zou een ander woord laten zien.

## Nog te doen

- De zinnen, woorden, gesprekjes en tipzinnen opnemen in de vier stemmen (`npm run clips`). Tot dan
  zegt de stem van de telefoon ze.
- De vertalingen laten nalezen door moedertaalsprekers (gemarkeerd met "nieuw, nalezen").
- De rijtijdenzin (⚖️) laten nakijken door een jurist (`docs/juridische-check.md`, *c.drivetimes*):
  vooral of de bestelbus boven 2,5 ton in internationaal vervoer erbij hoort.
- De Vlaamse woorden nakijken (`src/content/taalBe/inventory.ts`, *u.truck*): bijvoorbeeld *de
  chauffeurskaart* (in België ook *de bestuurderskaart*) en *de vluchtstrook* (*de pechstrook*).
