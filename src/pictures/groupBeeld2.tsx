import type { JSX } from 'react';
/**
 * Pictures for words that had none (the owner, 16 December 2026: "voor alle woorden een afbeelding,
 * tenzij het alleen maar verwarrend is"). One file per word in ./beeld2. Most are memory pictures
 * (Word.picture 'hook'); see docs/tekenstijl.md "Geheugenplaatjes".
 */
// Portie 1: gezondheid, ziek zijn en verlof.
import calamiteitenverlof from './beeld2/calamiteitenverlof';
import ouderschapsverlof from './beeld2/ouderschapsverlof';
import zorgverlof from './beeld2/zorgverlof';
import goedkeuren from './beeld2/goedkeuren';
import verlopen from './beeld2/verlopen';
import drukte from './beeld2/drukte';
import aanvraag from './beeld2/aanvraag';
import geboorteverlof from './beeld2/geboorteverlof';
import vrijvragen from './beeld2/vrijvragen';
import herstellen from './beeld2/herstellen';
import nietlekker from './beeld2/nietlekker';
import uitzieken from './beeld2/uitzieken';
import letsel from './beeld2/letsel';
import be_doorbetalen from './beeld2/be-doorbetalen';
import spoed from './beeld2/spoed';
import permaand from './beeld2/permaand';
import somber from './beeld2/somber';
import werkdruk from './beeld2/werkdruk';
import ploegendienst from './beeld2/ploegendienst';
import heimwee from './beeld2/heimwee';
import alleen from './beeld2/alleen';
import verward from './beeld2/verward';
import voorzichtig from './beeld2/voorzichtig';
import wachten from './beeld2/wachten';
import haast from './beeld2/haast';
// Portie 2: opleiding en stage.
import onthouden from './beeld2/onthouden';
import zelfstandig from './beeld2/zelfstandig';
import oefenen from './beeld2/oefenen';
import vastleggen from './beeld2/vastleggen';
import slagen from './beeld2/slagen';
import halen from './beeld2/halen';
import waarderen from './beeld2/waarderen';
import bijbaan from './beeld2/bijbaan';
import nauwkeurig from './beeld2/nauwkeurig';
import meeloopdag from './beeld2/meeloopdag';
import aanmelden from './beeld2/aanmelden';
import opendag from './beeld2/opendag';
import praktijkopleider from './beeld2/praktijkopleider';
import stagebegeleider from './beeld2/stagebegeleider';
import leerbedrijf from './beeld2/leerbedrijf';
import voorbeeld from './beeld2/voorbeeld';
import verslag from './beeld2/verslag';
import begeleiding from './beeld2/begeleiding';
import gezakt from './beeld2/gezakt';
import be_taalhuis from './beeld2/be-taalhuis';
import be_gemeenteraad from './beeld2/be-gemeenteraad';
import be_burgemeester from './beeld2/be-burgemeester';
// Portie 3: online, contact en gegevens.
import geboortedatum from './beeld2/geboortedatum';
import verplichtveld from './beeld2/verplichtveld';
import postcode from './beeld2/postcode';
import hoofdletters from './beeld2/hoofdletters';
import geldig from './beeld2/geldig';
import verloopdatum from './beeld2/verloopdatum';
import doorsturen from './beeld2/doorsturen';
import personeelsnummer from './beeld2/personeelsnummer';
import bereikbaar from './beeld2/bereikbaar';
import reageren from './beeld2/reageren';
import groet from './beeld2/groet';
import onderwerp from './beeld2/onderwerp';
import beste from './beeld2/beste';
import nalezen from './beeld2/nalezen';
import boodschap from './beeld2/boodschap';
import noemen from './beeld2/noemen';
import account from './beeld2/account';
import gebruikersnaam from './beeld2/gebruikersnaam';
import inlogcode from './beeld2/inlogcode';
import wijzigen from './beeld2/wijzigen';
import onlinezetten from './beeld2/onlinezetten';
import wissen from './beeld2/wissen';
import bestand from './beeld2/bestand';
import update from './beeld2/update';
import installeren from './beeld2/installeren';
// Portie 4: maatschappij, buurt en klanten.
import gezellig from './beeld2/gezellig';
import socialemedia from './beeld2/socialemedia';
import grapje from './beeld2/grapje';
import lidworden from './beeld2/lidworden';
import onderhandelen from './beeld2/onderhandelen';
import verkiezing from './beeld2/verkiezing';
import gemeenteraad from './beeld2/gemeenteraad';
import stempas from './beeld2/stempas';
import burgemeester from './beeld2/burgemeester';
import advocaat from './beeld2/advocaat';
import kennismaken from './beeld2/kennismaken';
import overlast from './beeld2/overlast';
import vrijwilligerswerk from './beeld2/vrijwilligerswerk';
import aanspreken from './beeld2/aanspreken';
import verdwalen from './beeld2/verdwalen';
import vandaagnog from './beeld2/vandaagnog';
import excuses from './beeld2/excuses';
import ontevreden from './beeld2/ontevreden';
import agressief from './beeld2/agressief';
// Portie 5: afronden, baanverlies, ploegen, samenwerken en tijd.
import rusttijd from './beeld2/rusttijd';
import werkdag from './beeld2/werkdag';
import achterelkaar from './beeld2/achterelkaar';
import rustig from './beeld2/rustig';
import inwerken from './beeld2/inwerken';
import stap from './beeld2/stap';
import werkloos from './beeld2/werkloos';
import ontslagnemen from './beeld2/ontslagnemen';
import opzeggen from './beeld2/opzeggen';
import uitschrijven from './beeld2/uitschrijven';
import baan from './beeld2/baan';
import bijwerken from './beeld2/bijwerken';
import missen from './beeld2/missen';
import overdracht from './beeld2/overdracht';
import aflossen from './beeld2/aflossen';
import materiaal from './beeld2/materiaal';
import nakijken from './beeld2/nakijken';
import afmelden from './beeld2/afmelden';
import overdoen from './beeld2/overdoen';
import vergeten from './beeld2/vergeten';
import achterlaten from './beeld2/achterlaten';
// Portie 6: de rest (praten, feedback, solliciteren, veiligheid, dieren).
import aanspreekbaar from './beeld2/aanspreekbaar';
import perongeluk from './beeld2/perongeluk';
import beschermen from './beeld2/beschermen';
import voorkomen from './beeld2/voorkomen';
import veiligheid from './beeld2/veiligheid';
import lichaamstaal from './beeld2/lichaamstaal';
import gebaar from './beeld2/gebaar';
import oplossen from './beeld2/oplossen';
import bespreken from './beeld2/bespreken';
import beoordelingsgesprek from './beeld2/beoordelingsgesprek';
import voorgezien from './beeld2/voorgezien';
import referentie from './beeld2/referentie';
import contactpersoon from './beeld2/contactpersoon';
import bijrijder from './beeld2/bijrijder';
import alleenpersoneel from './beeld2/alleenpersoneel';
import zuurstof from './beeld2/zuurstof';
import dierziekte from './beeld2/dierziekte';
import eetlust from './beeld2/eetlust';
import lusteloos from './beeld2/lusteloos';
// Portie 7: tijd (the owner, 21 December 2026: "maak alles in 1 keer af").
import zometeen from './beeld2/zometeen';
import vanmiddag from './beeld2/vanmiddag';
import vanochtend from './beeld2/vanochtend';
import vanavond from './beeld2/vanavond';
import morgenvroeg from './beeld2/morgenvroeg';
import binnenkort from './beeld2/binnenkort';
import volgendemaand from './beeld2/volgendemaand';
import geleden from './beeld2/geleden';
import opnieuw from './beeld2/opnieuw';
import alslaatste from './beeld2/alslaatste';
import parttime from './beeld2/parttime';
import fulltime from './beeld2/fulltime';
import rustdag from './beeld2/rustdag';
import seizoen from './beeld2/seizoen';
import rijtijd from './beeld2/rijtijd';
import proeftijd from './beeld2/proeftijd';
import opzegtermijn from './beeld2/opzegtermijn';
// Portie 7: hoeveelheid en vergelijken (the owner, 21 December 2026: "maak alles in 1 keer af").
import groter from './beeld2/groter';
import kleiner from './beeld2/kleiner';
import sneller from './beeld2/sneller';
import netzo from './beeld2/netzo';
import minder from './beeld2/minder';
import hetzelfde from './beeld2/hetzelfde';
import aantal from './beeld2/aantal';
import compleet from './beeld2/compleet';
import totaal from './beeld2/totaal';
// Portie 8: geld en de loonstrook (the owner, 21 December 2026: "maak alles in 1 keer af").
import bedrag from './beeld2/bedrag';
import minimumloon from './beeld2/minimumloon';
import nabetaling from './beeld2/nabetaling';
import tekort from './beeld2/tekort';
import eindafrekening from './beeld2/eindafrekening';
import loonsverhoging from './beeld2/loonsverhoging';
import inkomen from './beeld2/inkomen';
import kosten from './beeld2/kosten';
import reiskosten from './beeld2/reiskosten';
import stagevergoeding from './beeld2/stagevergoeding';
import inhouden from './beeld2/inhouden';
// Portie 8: lenen, schulden en vaste lasten (the owner, 21 December 2026: "maak alles in 1 keer af").
import lening from './beeld2/lening';
import lenen from './beeld2/lenen';
import rente from './beeld2/rente';
import terugbetalen from './beeld2/terugbetalen';
import teruggave from './beeld2/teruggave';
import achterafbetalen from './beeld2/achterafbetalen';
import betalingsregeling from './beeld2/betalingsregeling';
import achterstand from './beeld2/achterstand';
import abonnement from './beeld2/abonnement';
import vastelasten from './beeld2/vastelasten';
import garantie from './beeld2/garantie';
import premie from './beeld2/premie';
// Portie 9: papieren en gegevens (the owner, 21 December 2026: "maak alles in 1 keer af").
import werkvergunning from './beeld2/werkvergunning';
import verklaring from './beeld2/verklaring';
import beschrijving from './beeld2/beschrijving';
import bewijs from './beeld2/bewijs';
import gegevens from './beeld2/gegevens';
import klantgegevens from './beeld2/klantgegevens';
import afkorting from './beeld2/afkorting';
import pictogram from './beeld2/pictogram';
import batch from './beeld2/batch';
// Portie 9: controle en privacy (the owner, 21 December 2026: "maak alles in 1 keer af").
import controle from './beeld2/controle';
import controleren from './beeld2/controleren';
import toestemming from './beeld2/toestemming';
import privacy from './beeld2/privacy';
import geheim from './beeld2/geheim';
import hygiene from './beeld2/hygiene';
import verdacht from './beeld2/verdacht';
import anoniem from './beeld2/anoniem';
import opdracht from './beeld2/opdracht';
// Portie 10: school, loopbaan en de rest (the owner, 21 December 2026: "maak alles in 1 keer af").
import bbl from './beeld2/bbl';
import niveau2 from './beeld2/niveau2';
import doorstromen from './beeld2/doorstromen';
import verderkomen from './beeld2/verderkomen';
import herkansing from './beeld2/herkansing';
import beoordeling from './beeld2/beoordeling';
import startkwalificatie from './beeld2/startkwalificatie';
import taalhuis from './beeld2/taalhuis';
import aanbod from './beeld2/aanbod';
import afwijzing from './beeld2/afwijzing';
import samenwerking from './beeld2/samenwerking';
import parlement from './beeld2/parlement';
import beleefd from './beeld2/beleefd';

export default {
  ...calamiteitenverlof,
  ...ouderschapsverlof,
  ...zorgverlof,
  ...goedkeuren,
  ...verlopen,
  ...drukte,
  ...aanvraag,
  ...geboorteverlof,
  ...vrijvragen,
  ...herstellen,
  ...nietlekker,
  ...uitzieken,
  ...letsel,
  ...be_doorbetalen,
  ...spoed,
  ...permaand,
  ...somber,
  ...werkdruk,
  ...ploegendienst,
  ...heimwee,
  ...alleen,
  ...verward,
  ...voorzichtig,
  ...wachten,
  ...haast,
  ...onthouden,
  ...zelfstandig,
  ...oefenen,
  ...vastleggen,
  ...slagen,
  ...halen,
  ...waarderen,
  ...bijbaan,
  ...nauwkeurig,
  ...meeloopdag,
  ...aanmelden,
  ...opendag,
  ...praktijkopleider,
  ...stagebegeleider,
  ...leerbedrijf,
  ...voorbeeld,
  ...verslag,
  ...begeleiding,
  ...gezakt,
  ...be_taalhuis,
  ...be_gemeenteraad,
  ...be_burgemeester,
  ...geboortedatum,
  ...verplichtveld,
  ...postcode,
  ...hoofdletters,
  ...geldig,
  ...verloopdatum,
  ...doorsturen,
  ...personeelsnummer,
  ...bereikbaar,
  ...reageren,
  ...groet,
  ...onderwerp,
  ...beste,
  ...nalezen,
  ...boodschap,
  ...noemen,
  ...account,
  ...gebruikersnaam,
  ...inlogcode,
  ...wijzigen,
  ...onlinezetten,
  ...wissen,
  ...bestand,
  ...update,
  ...installeren,
  ...gezellig,
  ...socialemedia,
  ...grapje,
  ...lidworden,
  ...onderhandelen,
  ...verkiezing,
  ...gemeenteraad,
  ...stempas,
  ...burgemeester,
  ...advocaat,
  ...kennismaken,
  ...overlast,
  ...vrijwilligerswerk,
  ...aanspreken,
  ...verdwalen,
  ...vandaagnog,
  ...excuses,
  ...ontevreden,
  ...agressief,
  ...rusttijd,
  ...werkdag,
  ...achterelkaar,
  ...rustig,
  ...inwerken,
  ...stap,
  ...werkloos,
  ...ontslagnemen,
  ...opzeggen,
  ...uitschrijven,
  ...baan,
  ...bijwerken,
  ...missen,
  ...overdracht,
  ...aflossen,
  ...materiaal,
  ...nakijken,
  ...afmelden,
  ...overdoen,
  ...vergeten,
  ...achterlaten,
  ...aanspreekbaar,
  ...perongeluk,
  ...beschermen,
  ...voorkomen,
  ...veiligheid,
  ...lichaamstaal,
  ...gebaar,
  ...oplossen,
  ...bespreken,
  ...beoordelingsgesprek,
  ...voorgezien,
  ...referentie,
  ...contactpersoon,
  ...bijrijder,
  ...alleenpersoneel,
  ...zuurstof,
  ...dierziekte,
  ...eetlust,
  ...lusteloos,
  ...zometeen,
  ...vanmiddag,
  ...vanochtend,
  ...vanavond,
  ...morgenvroeg,
  ...binnenkort,
  ...volgendemaand,
  ...geleden,
  ...opnieuw,
  ...alslaatste,
  ...parttime,
  ...fulltime,
  ...rustdag,
  ...seizoen,
  ...rijtijd,
  ...proeftijd,
  ...opzegtermijn,
  ...groter,
  ...kleiner,
  ...sneller,
  ...netzo,
  ...minder,
  ...hetzelfde,
  ...aantal,
  ...compleet,
  ...totaal,
  ...bedrag,
  ...minimumloon,
  ...nabetaling,
  ...tekort,
  ...eindafrekening,
  ...loonsverhoging,
  ...inkomen,
  ...kosten,
  ...reiskosten,
  ...stagevergoeding,
  ...inhouden,
  ...lening,
  ...lenen,
  ...rente,
  ...terugbetalen,
  ...teruggave,
  ...achterafbetalen,
  ...betalingsregeling,
  ...achterstand,
  ...abonnement,
  ...vastelasten,
  ...garantie,
  ...premie,
  ...werkvergunning,
  ...verklaring,
  ...beschrijving,
  ...bewijs,
  ...gegevens,
  ...klantgegevens,
  ...afkorting,
  ...pictogram,
  ...batch,
  ...controle,
  ...controleren,
  ...toestemming,
  ...privacy,
  ...geheim,
  ...hygiene,
  ...verdacht,
  ...anoniem,
  ...opdracht,
  ...bbl,
  ...niveau2,
  ...doorstromen,
  ...verderkomen,
  ...herkansing,
  ...beoordeling,
  ...startkwalificatie,
  ...taalhuis,
  ...aanbod,
  ...afwijzing,
  ...samenwerking,
  ...parlement,
  ...beleefd,
} as Record<string, () => JSX.Element>;
