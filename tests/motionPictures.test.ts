import { readFileSync } from 'node:fs';
import { createElement, type JSX } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import { allWords, findLesson } from '../src/content/curriculum';
import { buildLesson } from '../src/lib/exercises';
import { hasPicture, introPicture } from '../src/lib/wordPicture';
import { loadPictures } from '../src/pictures';

/*
 * Moving word pictures (the owner's trial, 5 November 2026; docs/tekenstijl.md "Beweging"): a few
 * pictures whose meaning is a movement move once on the word's intro card, and nowhere else.
 *  - each chosen picture (the trial, then the second round after the owner's "go on") has a
 *    moving part (src/pictures/kit.tsx Move: a <g class="mv-…">);
 *  - only a rule under .intro-card animates it: in a choice, on the path, on the pocket cards and
 *    in the lists the same picture stands still;
 *  - the keyframes start where a part comes from and end on the still picture (its base style);
 *  - long enough to see, still calm (the owner, 23 November 2026: once was too short): three rounds
 *    (a picture in two steps two), under 5 s in all (WCAG 2.2.2), no step shorter than 0.4 s, no loop;
 *  - abstract words such as "ontruimen" and "bijna" have a moving picture only ('motion'): on
 *    the intro card, never in a picture choice or a match.
 * Less motion and "Rustig scherm" stop it: tests/a11yMotionSound.test.ts.
 */

const MOTION_TRIAL = ['w.glad', 'w.tillen', 'w.ontruimen', 'w.inchecken', 'w.uitchecken', 'w.bijna', 'w.langzaam', 'w.snel', 'w.telaat'];
/**
 * The second round (the owner's "go on", 5 November 2026), by group of docs/tekenstijl.md
 * "Beweging": the body, from A to B, A becomes B, time and order. Left out on purpose: "beginnen"
 * (a start button, not the scene of "uitzetten") and "gevallen" (stays still next to "vallen").
 */
const MOTION_ROUND2 = [
  'w.vallen', 'w.bukken',
  'w.inklokken', 'w.uitklokken', 'w.inloggen', 'w.uitloggen', 'w.ruilen', 'w.versturen', 'w.doorgeven', 'w.sorteren', 'w.ophalen',
  'w.uitzetten', 'w.automatisch', 'w.verbeteren', 'w.lek', 'w.mengen',
  'w.eerst', 'w.daarna', 'w.voordoen', 'w.verlengen', 'w.tellen', 'w.herhalen',
];
/**
 * The last round (the owner: "do the rest of the words where movement helps", 5 November 2026):
 * the report's "later" list and a pass over every word, by the same rules; in doubt, not.
 */
const MOTION_ROUND3 = ['w.opruimen', 'w.afruimen', 'w.inpakken', 'w.afpakken', 'w.kiezen', 'w.beter', 'w.duren', 'w.verhuizen', 'w.vergrendelen'];
/**
 * Tools and machines whose function is a movement (the owner's choice, 22 November 2026;
 * docs/tekenstijl.md "Gereedschap en machines"): the movement shows what the thing is for.
 */
const MOTION_FUNCTION = [
  // Productie (src/pictures/maken).
  'w.hendel', 'w.meetklok', 'w.sealmachine', 'w.tapepistool', 'w.persluchtpistool', 'w.oliekannetje', 'w.smeerpistool',
  // Montage (src/pictures/montage).
  'w.schroefmachine', 'w.momentsleutel', 'w.takel', 'w.tilhulp', 'w.draaitafel', 'w.rolbaan', 'w.voetpedaal', 'w.stempel',
  // Techniek (src/pictures/techniek).
  'w.striptang', 'w.lasklem', 'w.zekering', 'w.hangslot', 'w.pijpsnijder', 'w.afsluiter', 'w.bankschroef', 'w.kolomboormachine', 'w.draadtap',
  // Tuinbouw (src/pictures/kweek).
  'w.gieter', 'w.druppelaar', 'w.luchtraam', 'w.kasscherm', 'w.sorteermachine', 'w.etiketpistool', 'w.tomatenschaar', 'w.buisrailkar',
  // Garage (src/pictures/autoservice).
  'w.bandenspanningsmeter', 'w.bandenwisselaar', 'w.trechter', 'w.oliepeilstok',
  // Bouw (group53, group56, group57, src/pictures/vak).
  'w.tegelsnijder', 'w.duimstok', 'w.roerstok', 'w.verfkrabber', 'w.passer',
  // The second round (the owner: "look further", 22 November 2026).
  'w.lijmkam', 'w.mixer', 'w.zwaaihaak', 'w.rolmaat', 'w.waterpas', 'w.afzuiging', 'w.schuifmaat', 'w.spanningzoeker',
  'w.hefbrug', 'w.krik', 'w.ruitenwisser', 'w.tillift', 'w.aftapplug', 'w.koplamp', 'w.opvangbak', 'w.stoelhoes',
  'w.popnageltang', 'w.hijshaak', 'w.goedkeursticker', 'w.testbank', 'w.ventilator', 'w.thermometer', 'w.vangplaat', 'w.ontsmettingsmat',
  'w.weegschaal', 'w.sensor', 'w.krimpfolie', 'w.afbreekmes', 'w.steeksleutel', 'w.poetsdoek', 'w.lekbak', 'w.monster', 'w.loep',
  'w.heftruck', 'w.scanner', 'w.kraan', 'w.lopendeband', 'w.dweil', 'w.steekwagen', 'w.folie', 'w.pompwagen',
  // The owner's "look at zagen" (22 November 2026): the saw pulls back and pushes once, the sawdust comes.
  'w.zagen',
];
/**
 * Round 4 (the owner, 22 November 2026: "zagen is an example ... there are probably many others"):
 * every still picture whose meaning or function is a movement or an action.
 */
const MOTION_ROUND4 = [
  'w.zoeken', 'w.bewaren', 'w.hamer', 'w.afkeuren', 'w.wassen', 'w.prullenbak', 'w.verzamelen', 'w.lossen', 'w.tanken', 'w.opladen', 'w.parkeren', 'w.retour', 'w.typen', 'w.opslaan', 'w.ophangen', 'w.tempo', 'w.vakkenvullen', 'w.pakken', 'w.kruishout', 'w.aftekenen', 'w.mal', 'w.tiewrap',
  'w.betalen', 'w.pinnen', 'w.kijken', 'w.licht', 'w.snijden', 'w.bezorgen', 'w.inladen', 'w.aanbellen', 'w.rijden', 'w.handje', 'w.aandebel', 'w.motorkap', 'w.lamp', 'w.morsen', 'w.samen', 'w.penseel', 'w.achterlamp', 'w.waarschuwingslampje', 'w.signaallamp', 'w.rolcontainer',
  'w.drinken', 'w.repareren', 'w.stemmen', 'w.klikken', 'w.proefrit', 'w.korting', 'w.bestellen', 'w.stelen', 'w.schreeuwen', 'w.geldterug', 'w.storen', 'w.aanwijzen', 'w.slijpen', 'w.nijptang', 'w.slagmoersleutel', 'w.afscherming', 'w.accuboor', 'w.boormachine', 'w.vonk', 'w.bel', 'w.aankleden',
  'w.bewegen', 'w.sparen', 'w.oogsten', 'w.zetten', 'w.leggen', 'w.brengen', 'w.geven', 'w.loslaten', 'w.aanzetten', 'w.opendoen',
  'w.dichtdoen', 'w.drukken', 'w.draaien', 'w.stoppen', 'w.duwen', 'w.trekken', 'w.vullen', 'w.leegmaken', 'w.schoonmaken', 'w.bijvullen',
  'w.hallo', 'w.goedemorgen', 'w.totmorgen', 'w.werk', 'w.afdrogen', 'w.passen', 'w.lassen', 'w.stucspaan', 'w.rei', 'w.sponsspaan',
  'w.handzaag', 'w.kapzaag', 'w.houtbeitel', 'w.handschaaf', 'w.timmermanshamer', 'w.houtenhamer', 'w.helpen', 'w.plamuurmes', 'w.stoffertje', 'w.schuren',
  'w.afplakken', 'w.ijzerzaag', 'w.vertalen', 'w.opschrijven', 'w.latenzien', 'w.ondertiteling', 'w.appen', 'w.handenwassen', 'w.stoffen', 'w.luchten',
  'w.spoelen', 'w.stilstaan', 'w.lampje', 'w.komen', 'w.aankijken', 'w.ademhalen', 'w.opnemen', 'w.knippen', 'w.regen', 'w.meten',
  'w.struikelen', 'w.vinden', 'w.opstaan', 'w.gaanzitten', 'w.bevestigen', 'w.vastzetten', 'w.lijmen', 'w.opbouwen', 'w.lichtwerk', 'w.welkomterug',
  'w.diagnosecomputer', 'w.onderdelenkar', 'w.koppeling', 'w.spreken', 'w.luisteren', 'w.begroeten', 'w.vraagstellen', 'w.tekenen', 'w.uitleggen', 'w.leren',
  'w.neezeggen', 'w.posten', 'w.delen', 'w.vertellen', 'w.solliciteren', 'w.inschrijven', 'w.boor', 'w.beton', 'w.weigeren', 'w.machine',
  'w.noodstop', 'w.productie', 'w.beginnen', 'w.bellen', 'w.totenmet', 'w.dichtplakken', 'w.idee', 'w.handopsteken', 'w.voegijzer', 'w.handveger',
  'w.startknop', 'w.waterpomptang',
  // Groen and Facilitair (23 November 2026): the new sectors' tools and events.
  'w.afsluiten', 'w.afvoer', 'w.airco', 'w.alarmcode', 'w.beamer', 'w.begeleiden', 'w.deurklink', 'w.doorverbinden', 'w.intercom', 'w.koffieautomaat',
  'w.lekkage', 'w.lift', 'w.nachtslot', 'w.postvak', 'w.ronde', 'w.rookmelder', 'w.scharnier', 'w.vervangen', 'w.verwarming', 'w.whiteboard',
  'w.bladblazer', 'w.bosmaaier', 'w.gelaatsscherm', 'w.grasmaaier', 'w.grijper', 'w.hark', 'w.heggenschaar', 'w.kettingzaag', 'w.maaien', 'w.onkruidbrander',
  'w.planten', 'w.schep', 'w.schoffel', 'w.snoeien', 'w.snoeischaar', 'w.snoeizaag', 'w.verkeer', 'w.wieden', 'w.zeil',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
  'w.aanhouden', 'w.ademen', 'w.bewegingsmelder', 'w.branddeur', 'w.brandmelder', 'w.draaihek', 'w.heterdaad', 'w.inbraak', 'w.inzoomen', 'w.kalmeren',
  'w.openstaan', 'w.oproepen', 'w.reanimeren', 'w.schelden', 'w.slagboom', 'w.surveilleren', 'w.toegang', 'w.toegangspas', 'w.verstoppen', 'w.zaklamp',
  'w.borstel', 'w.demonteren', 'w.desinfecteren', 'w.etiketteren', 'w.fileren', 'w.hogedrukspuit', 'w.koelketen', 'w.kruisbesmetting', 'w.laarzenwasser', 'w.metaaldetector',
  'w.naspoelen', 'w.ontdooien', 'w.printer', 'w.steekproef', 'w.temperatuur', 'w.uitbenen', 'w.wegen', 'w.aanwijzer', 'w.achteruitrijden', 'w.balenpers',
  'w.kieplift', 'w.lekken', 'w.opscheppen', 'w.persen', 'w.piepen', 'w.prikken', 'w.tetanusprik', 'w.toeteren', 'w.vastlopen', 'w.vulopening',
  'w.weegbrug', 'w.zwaailamp', 'w.adrenalinepen', 'w.afscheid', 'w.babyfoon', 'w.billendoekje', 'w.boertje', 'w.buitenspelen', 'w.observeren', 'w.puzzel',
  'w.spelen', 'w.temperaturen', 'w.traphekje', 'w.verschonen', 'w.verslikken', 'w.wennen',
  // Round 5 (the owner, 23 November 2026: "de bus die je dan toch ziet rijden"): vehicles drive in once,
  // animals move, smoke, steam and rain keep going.
  'w.busje', 'w.plukkar', 'w.brandweer', 'w.fietser', 'w.rook', 'w.pauze', 'w.vrachtwagen', 'w.alseentrein', 'w.elektrischeauto', 'w.postkar',
  'w.luis', 'w.pijpenstelen', 'w.rust', 'w.dankjewel', 'w.examen', 'w.bericht', 'w.meter', 'w.hitte', 'w.lawaai', 'w.band',
  'w.olie', 'w.brand', 'w.heet', 'w.kopje', 'w.sirene', 'w.vuilniswagen', 'w.pijlwagen', 'w.zitmaaier', 'w.bladeren', 'w.roken',
  'w.koffie', 'w.weer', 'w.politie', 'w.ambulance', 'w.post', 'w.rookplek', 'w.esigaret', 'w.damp', 'w.storing', 'w.bestelbus',
  'w.kar', 'w.rollator', 'w.shovel', 'w.rups', 'w.fiets', 'w.bus', 'w.trein', 'w.eten', 'w.schoonmaakmiddel', 'w.zeep',
  'w.thermoskan', 'w.schuim', 'w.gemeente', 'w.oproepkracht', 'w.vervuild', 'w.regenpak', 'w.asbest', 'w.spuitbus', 'w.controlepunt', 'w.aanhanger',
  'w.kruiwagen', 'w.sluipwesp', 'w.kerntemperatuur',
  // Second units of Schoonmaak, Horeca, Zorg and Winkel, and the uitzendbureau (23 November 2026).
  'w.aflopen', 'w.doorwerken', 'w.inhouding', 'w.vervoer', 'w.navragen', 'w.schillen', 'w.hakken', 'w.raspen', 'w.gaar', 'w.spoelkeuken',
  'w.voorspoelen', 'w.afdekken', 'w.bon', 'w.warmhoudlamp', 'w.apartbetalen', 'w.ontstopper', 'w.sprayflacon', 'w.schrobzuigmachine', 'w.opmaken', 'w.doseren',
  'w.terugbrengen', 'w.statiegeld', 'w.kassalade', 'w.afschrijven', 'w.winkelwagen', 'w.sluitingstijd', 'w.rolluik', 'w.facen', 'w.afprijzen', 'w.uitpakken',
  'w.tassencontrole', 'w.douchestoel', 'w.tandenpoetsen', 'w.kammen', 'w.scheren', 'w.rapporteren', 'w.plassen', 'w.glijlaken', 'w.thuiszorg', 'w.alarmknop',
  'w.stalift', 'w.werkhoogte', 'w.bedhek',
  // The basis units at four lessons (23 November 2026).
  'w.vegen', 'w.terugzetten', 'w.uitdoen', 'w.voorschot', 'w.brievenbus', 'w.verhuisdag', 'w.opwachten', 'w.naarhuis', 'w.bedrijfsongeval', 'w.afvinken',
  'w.aandelijn', 'w.flauwvallen', 'w.vingerafdruk', 'w.volgnummer', 'w.bedanken', 'w.trakteren', 'w.koelen', 'w.oogdouche', 'w.inspectie', 'w.carpoolen',
  'w.meerijden', 'w.gordel', 'w.instappen', 'w.uitstappen', 'w.overstappen', 'w.invallen', 'w.eerderweg', 'w.tussenpersoon', 'w.urenlijst', 'w.wifi',
  // Veiligheid op het werk (23 November 2026).
  'w.opbergen', 'w.dop', 'w.blusdeken', 'w.openvuur', 'w.hijsen', 'w.blussen', 'w.gasmeting', 'w.signaalgever',
  // Operator in de procesindustrie (23 November 2026).
  'w.niveau', 'w.opstarten', 'w.stilzetten', 'w.resetten', 'w.ploegwissel', 'w.aflosser', 'w.drukmeter', 'w.snelheid', 'w.volcontinu', 'w.smeltoven', 'w.stoom', 'w.stoomleiding', 'w.kwartsstof',
  // Eight new lessons (26 November 2026).
  'w.afwegen', 'w.glazuur', 'w.gloeiend', 'w.meelopen', 'w.mengvat', 'w.opwarmen', 'w.orderpicker', 'w.pers', 'w.reachtruck', 'w.scannen', 'w.tunneloven',
  // Four new lessons (27 November 2026).
  'w.aankruisen', 'w.beluisteren', 'w.invullen', 'w.piep', 'w.voorbereiden', 'w.vulling',
  // "Lichaamstaal" and "Gebaren op de werkvloer" (12 December 2026): the hand waves, the arrow goes up or down.
  'w.zwaaien', 'w.omhoog', 'w.omlaag',
  // "Weer en werk" (u.weather, 19 December 2026): the wind blows, a loose thing blows away (motion only).
  'w.waaien', 'w.wegwaaien',
  // Drawing review (20 December 2026): "dragen" is now putting the hard hat on, and the hat comes down onto her head.
  'w.dragen',
];
/**
 * Round 6 (the owner, 27 December 2026: "make animations of pictures where movement makes it clearer"):
 * the actions of the units made after round 5, which still stood still.
 */
const MOTION_ROUND6 = [
  'w.trekker', 'w.omvallen', 'w.afzetten', 'w.opvegen', 'w.omlopen', 'w.uitglijden', 'w.knikken', 'w.fotomaken', 'w.fietsen', 'w.wandelen', 'w.weglopen',
  'w.binnenkomen', 'w.stofzuigen', 'w.voeren', 'w.uitmesten', 'w.uitlaten', 'w.krabben', 'w.aaien', 'w.borstelen', 'w.aankloppen', 'w.plakken',
  'w.fietspomp', 'w.rijzen', 'w.ventilatie', 'w.strooien', 'w.bui', 'w.storm', 'w.sneeuw', 'w.aanvullen', 'w.verzetten', 'w.inplannen',
  'w.plukken', 'w.steken', 'w.verschuiven', 'w.laadklep', 'w.palletruil', 'w.hoesten', 'w.rechtdoor', 'w.linksaf', 'w.rechtsaf', 'w.wegwijzen',
  'w.terugkomen', 'w.wiebelen', 'w.inleveren', 'w.handtekening', 'w.optellen', 'w.opsturen', 'w.doorsturen', 'w.nogeenkeer', 'w.wind', 'w.douchen',
  'w.dekken', 'w.kopen', 'w.geur', 'w.snappen', 'w.zwaarder',
];
/**
 * Drawn anew for every moment (src/pictures/film.tsx Film; the owner, 27 December 2026: "Ik wil echte
 * animaties"): legs walk, wheels turn, an arm knocks, a hand strokes. Those of FILM_NIEUW stood still before.
 */
const FILM = [
  'w.tillen', 'w.vallen', 'w.glad', 'w.vakkenvullen', 'w.handje', 'w.ophalen', 'w.bewegen', 'w.bukken', 'w.bezorgen', 'w.komen',
  'w.struikelen', 'w.brengen', 'w.duwen', 'w.trekken', 'w.schoonmaken', 'w.begeleiden', 'w.surveilleren', 'w.bewegingsmelder', 'w.aanhouden', 'w.opscheppen',
  'w.thuiszorg', 'w.terugbrengen', 'w.flauwvallen', 'w.opwachten', 'w.eerderweg', 'w.naarhuis', 'w.instappen', 'w.overstappen', 'w.vegen', 'w.meelopen',
  'w.uitglijden', 'w.opvegen', 'w.omlopen', 'w.terugkomen', 'w.binnenkomen', 'w.stofzuigen', 'w.weglopen', 'w.voeren', 'w.uitmesten', 'w.ventilatie',
  'w.uitlaten', 'w.aaien', 'w.borstelen', 'w.dekken', 'w.aankloppen', 'w.knielen', 'w.hurken', 'w.uitrekken', 'w.voetballen', 'w.fietsen',
  'w.wandelen',
  // Tools at work: they saw, rub, rake and type
  'w.handenwassen', 'w.snijden', 'w.wassen', 'w.schoonmaakmiddel', 'w.typen', 'w.zagen', 'w.afdrogen', 'w.ijzerzaag', 'w.snoeizaag', 'w.hark',
  'w.schoffel', 'w.fileren', 'w.borstel', 'w.ontstopper', 'w.schillen', 'w.raspen', 'w.scheren', 'w.fietspomp', 'w.stucspaan', 'w.sponsspaan',
  'w.plamuurmes', 'w.verfkrabber', 'w.stoffertje', 'w.schuren', 'w.voegijzer', 'w.handveger', 'w.kapzaag', 'w.handschaaf',
  // Arms that reach, hands that write, pick, chop and hammer
  'w.pakken', 'w.dweil', 'w.stoffen', 'w.opschrijven', 'w.rust', 'w.luisteren', 'w.begroeten', 'w.vraagstellen', 'w.tekenen', 'w.neezeggen',
  'w.hamer', 'w.oogsten', 'w.drinken', 'w.handtekening', 'w.repareren', 'w.slijpen', 'w.handopsteken', 'w.knippen', 'w.poetsdoek', 'w.momentsleutel',
  'w.snoeien', 'w.wieden', 'w.schep', 'w.whiteboard', 'w.reanimeren', 'w.kalmeren', 'w.verslikken', 'w.hakken', 'w.tandenpoetsen', 'w.kammen',
  'w.uitpakken', 'w.uitstappen', 'w.invullen', 'w.plukken', 'w.steken', 'w.roerstok', 'w.vastzetten',
  // Made after real people (src/pictures/mens)
  'w.zwaaien', 'w.bellen', 'w.opstaan',
  // The second group made after real people (28 December 2026)
  'w.aanbellen', 'w.klimmen',
  // Trades, done as somebody does it who learned it (src/pictures/vak; the owner, 28 December 2026)
  'w.metseltroffel', 'w.metseltouw', 'w.lijmkam', 'w.rei', 'w.tegelsnijder', 'w.kwast', 'w.penseel', 'w.mixer', 'w.afplakken', 'w.lijmen',
  'w.handzaag', 'w.houtenhamer', 'w.houtbeitel', 'w.timmermanshamer', 'w.spijker', 'w.boormachine', 'w.accuboor', 'w.boor', 'w.winkelhaak', 'w.verstekhaak',
  'w.aftekenen', 'w.zwaaihaak', 'w.kruishout', 'w.passer', 'w.duimstok', 'w.waterpas', 'w.nijptang', 'w.bevestigen',
  'w.steeksleutel', 'w.waterpomptang', 'w.striptang', 'w.lasklem', 'w.lassen', 'w.draadtap', 'w.kolomboormachine', 'w.bankschroef', 'w.pijpsnijder', 'w.popnageltang',
  'w.schroefmachine', 'w.slagmoersleutel', 'w.tiewrap', 'w.afsluiter',
  'w.krik', 'w.bandenwisselaar', 'w.aftapplug', 'w.oliepeilstok', 'w.smeerpistool', 'w.oliekannetje', 'w.pers', 'w.sealmachine', 'w.balenpers', 'w.tapepistool',
  'w.hendel', 'w.lopendeband', 'w.stilstaan', 'w.productie', 'w.pompwagen', 'w.kraan', 'w.takel',
  'w.kettingzaag', 'w.heggenschaar', 'w.bosmaaier', 'w.maaien', 'w.onkruidbrander', 'w.koppeling', 'w.hangslot',
  // Round 8 (28 December 2026): every picture judged one by one; where a film shows the word better, it got one
  'w.schuilen', 'w.meterstand', 'w.deurbel', 'w.kennismaken', 'w.zand', 'w.vastekracht', 'w.weigeren', 'w.wegwijzen', 'w.bedanken', 'w.uitleggen', 'w.lichtwerk', 'w.signaalgever', 'w.latenzien', 'w.boertje', 'w.ademhalen', 'w.klok', 'w.tandje', 'w.help', 'w.brand', 'w.ongeluk', 'w.beginnen', 'w.beton', 'w.luchten', 'w.spoelen', 'w.fooi', 'w.appen', 'w.betalen',
  'w.verjaardag', 'w.stoplicht', 'w.datum', 'w.prullenbak', 'w.bel', 'w.pincode', 'w.uur', 'w.kwartier', 'w.halfuur', 'w.mouwen',
  'w.aandebel', 'w.bloeden', 'w.minuut', 'w.slapen', 'w.sparen', 'w.sorteren', 'w.lezen', 'w.vonk', 'w.stekker', 'w.olie',
  'w.rug', 'w.zwaarwerk', 'w.voordoen', 'w.tellen', 'w.dichtplakken', 'w.meten', 'w.duizelig', 'w.vaatwasser', 'w.toiletpapier', 'w.bijvullen',
  'w.regen', 'w.regenpak', 'w.onweer', 'w.afzuiging', 'w.afkoelen', 'w.morsen', 'w.lap', 'w.verzamelen', 'w.chauffeur', 'w.tanken',
  'w.opladen', 'w.geven', 'w.aanzetten', 'w.opendoen', 'w.dichtdoen', 'w.drukken', 'w.draaien', 'w.vullen', 'w.leegmaken', 'w.startknop',
  'w.signaallamp', 'w.teller', 'w.afbreekmes', 'w.lekbak', 'w.schakelaar', 'w.spanningzoeker', 'w.rolbaan', 'w.tilhulp', 'w.stempel', 'w.trechter',
  'w.zaad', 'w.sorteermachine', 'w.druppelaar', 'w.ventilator', 'w.sluipwesp', 'w.gelaatsscherm', 'w.snoeischaar', 'w.bladblazer', 'w.bladeren', 'w.stoep',
  'w.fietser', 'w.lekkage', 'w.verstopt', 'w.scharnier', 'w.afsluiten', 'w.ronde', 'w.sirene', 'w.agressie', 'w.hygienesluis', 'w.laarzenwasser',
  'w.desinfecteren', 'w.splinter', 'w.vacuum', 'w.naspoelen', 'w.aanwijzer', 'w.spuitbus', 'w.lekken', 'w.persen', 'w.zwaailamp', 'w.toeteren',
  'w.puzzel', 'w.wastafel', 'w.toiletborstel', 'w.laken', 'w.sprayflacon', 'w.lichtschakelaar', 'w.voorspoelen', 'w.washandje', 'w.douchestoel', 'w.steunkous',
  'w.rapporteren', 'w.plassen', 'w.werkhoogte', 'w.afschrijven', 'w.koelen', 'w.perron', 'w.checklist', 'w.afvinken', 'w.terugzetten', 'w.uitdoen',
  'w.openvuur', 'w.snelheid', 'w.resetten', 'w.afwegen', 'w.mengvat', 'w.reachtruck', 'w.scannen', 'w.voetganger', 'w.aankruisen', 'w.geholpen',
  'w.staking', 'w.wekker', 'w.knipperen', 'w.schakelen', 'w.puinruimen', 'w.buigen', 'w.tegelijk', 'w.plas', 'w.omvallen', 'w.hoogwerker',
  'w.stof', 'w.douchen', 'w.krabben', 'w.trappen', 'w.vacht', 'w.vouwen', 'w.vlek', 'w.wasmachine', 'w.droger', 'w.beugel',
  'w.kruipruimte', 'w.waterdruk', 'w.thermostaat', 'w.wind', 'w.knipperlicht', 'w.wasstraat', 'w.ruit', 'w.deeg', 'w.kneedmachine', 'w.gehaktmolen',
  'w.vleeszaag', 'w.fifo', 'w.aanvullen', 'w.bijhouden', 'w.rit', 'w.tijdslot', 'w.portier', 'w.dockdeur', 'w.alarmlichten', 'w.juf',
  'w.luizen', 'w.rekenen', 'w.kopie', 'w.werkervaringsplek', 'w.zelfscankassa', 'w.hoesten', 'w.jeuk', 'w.onderhoud', 'w.gas', 'w.zuinig',
  'w.activeren', 'w.huilen', 'w.scheiding', 'w.evacueren', 'w.ramp', 'w.overstroming', 'w.voelen', 'w.koken', 'w.suiker', 'w.zout',
  'w.hertellen', 'w.stuk', 'w.zweten', 'w.kou', 'w.sneeuw', 'w.gladheid', 'w.strooien', 'w.waaien', 'w.storm', 'w.bui',
  'w.bliksem', 'w.tegelplaat', 'w.uitbetalen', 'w.ontslag', 'w.ineens', 'w.proberen', 'w.nadoen', 'w.onveilig', 'w.veilig', 'w.handgeven',
  'w.haast', 'w.meeloopdag', 'w.wissen', 'w.opzeggen', 'w.nakijken', 'w.perongeluk', 'w.beschermen', 'w.zuurstof', 'w.opzegtermijn', 'w.minder',
  'w.batch', 'w.controleren', 'w.samenwerking', 'w.kruisschroevendraaier', 'w.platteschroevendraaier', 'w.wielbout', 'w.rem', 'w.rechtlijn', 'w.ruitenwisser', 'w.ontluchten',
  'w.aanzetstaal', 'w.uitbenen', 'w.bloedprikken', 'w.verband', 'w.vervangen', 'w.demonteren', 'w.gieter', 'w.onderhoudsmonteur', 'w.reparatie', 'w.blussen',
  'w.folie', 'w.spanband', 'w.profielmeter', 'w.vijl', 'w.ketting', 'w.plug', 'w.afbouwen', 'w.apk', 'w.bandenlichter', 'w.dakgoot',
  'w.steekwagen',
];
const FILM_NIEUW = [
  'w.klimmen',
  'w.voetballen', 'w.knielen', 'w.hurken', 'w.uitrekken',
  'w.metseltroffel', 'w.metseltouw', 'w.kwast', 'w.spijker', 'w.winkelhaak', 'w.verstekhaak',
  // Round 8: these stood still before
  'w.schuilen', 'w.meterstand', 'w.deurbel', 'w.kennismaken', 'w.zand', 'w.vastekracht', 'w.klok', 'w.tandje', 'w.help', 'w.ongeluk', 'w.fooi', 'w.verjaardag', 'w.stoplicht', 'w.datum', 'w.pincode', 'w.uur', 'w.kwartier', 'w.halfuur',
  'w.mouwen', 'w.bloeden', 'w.minuut', 'w.slapen', 'w.lezen', 'w.stekker', 'w.rug', 'w.zwaarwerk', 'w.duizelig', 'w.vaatwasser',
  'w.toiletpapier', 'w.onweer', 'w.afkoelen', 'w.lap', 'w.chauffeur', 'w.teller', 'w.schakelaar', 'w.zaad', 'w.stoep', 'w.verstopt',
  'w.agressie', 'w.hygienesluis', 'w.splinter', 'w.vacuum', 'w.wastafel', 'w.toiletborstel', 'w.laken', 'w.lichtschakelaar', 'w.washandje', 'w.steunkous',
  'w.perron', 'w.checklist', 'w.voetganger', 'w.geholpen', 'w.staking', 'w.wekker', 'w.knipperen', 'w.schakelen', 'w.puinruimen', 'w.buigen',
  'w.tegelijk', 'w.plas', 'w.hoogwerker', 'w.stof', 'w.trappen', 'w.vacht', 'w.vouwen', 'w.vlek', 'w.wasmachine', 'w.droger',
  'w.beugel', 'w.kruipruimte', 'w.waterdruk', 'w.thermostaat', 'w.knipperlicht', 'w.wasstraat', 'w.ruit', 'w.deeg', 'w.kneedmachine', 'w.gehaktmolen',
  'w.vleeszaag', 'w.fifo', 'w.bijhouden', 'w.rit', 'w.tijdslot', 'w.portier', 'w.dockdeur', 'w.alarmlichten', 'w.juf', 'w.luizen',
  'w.rekenen', 'w.kopie', 'w.werkervaringsplek', 'w.zelfscankassa', 'w.jeuk', 'w.onderhoud', 'w.gas', 'w.zuinig', 'w.activeren', 'w.huilen',
  'w.scheiding', 'w.evacueren', 'w.ramp', 'w.overstroming', 'w.voelen', 'w.koken', 'w.suiker', 'w.zout', 'w.hertellen', 'w.stuk',
  'w.zweten', 'w.kou', 'w.gladheid', 'w.bliksem', 'w.tegelplaat', 'w.uitbetalen', 'w.ontslag', 'w.ineens', 'w.proberen', 'w.nadoen',
  'w.onveilig', 'w.veilig', 'w.handgeven', 'w.haast', 'w.meeloopdag', 'w.wissen', 'w.opzeggen', 'w.nakijken', 'w.perongeluk', 'w.beschermen',
  'w.zuurstof', 'w.opzegtermijn', 'w.minder', 'w.batch', 'w.controleren', 'w.samenwerking', 'w.kruisschroevendraaier', 'w.platteschroevendraaier', 'w.wielbout', 'w.rem',
  'w.rechtlijn', 'w.ontluchten', 'w.aanzetstaal', 'w.bloedprikken', 'w.verband', 'w.onderhoudsmonteur', 'w.reparatie', 'w.spanband', 'w.profielmeter', 'w.vijl',
  'w.ketting', 'w.plug', 'w.afbouwen', 'w.apk', 'w.bandenlichter', 'w.dakgoot',
];
const MOVING = [...MOTION_TRIAL, ...MOTION_ROUND2, ...MOTION_ROUND3, ...MOTION_FUNCTION, ...MOTION_ROUND4, ...MOTION_ROUND6, ...FILM_NIEUW];
/** Abstract words whose picture is a moving one only (`picture: 'motion'`): [word, its lesson]. */
const MOTION_ONLY: [string, string][] = [
  ['w.ontruimen', 'l.alarm'], ['w.bijna', 'l.task'],
  ['w.uitloggen', 'l.login'], ['w.ruilen', 'l.texting'], ['w.versturen', 'l.email'], ['w.doorgeven', 'l.privacy'],
  ['w.automatisch', 'l.aiplan'], ['w.verbeteren', 'l.mistakes'], ['w.eerst', 'l.task'], ['w.daarna', 'l.task'],
  ['w.voordoen', 'l.notyet'], ['w.verlengen', 'l.agency'], ['w.tellen', 'l.measures'],
  ['w.kiezen', 'l.mychoice'],
  ['w.waaien', 'l.windrain'], ['w.wegwaaien', 'l.windrain'],
];

const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

/** Every plain rule (selector + body) of the stylesheet, at any depth of @media. */
function rules(src: string): { sel: string; body: string }[] {
  const out: { sel: string; body: string }[] = [];
  for (const m of src.matchAll(/([^{}]+)\{([^{}]*)\}/g)) out.push({ sel: m[1].trim(), body: m[2] });
  return out;
}
const all = rules(css);
/** A selector list split at its top-level commas (not those inside :has() or :is()). */
function splitSel(sel: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of sel) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  return [...out, cur.trim()];
}
const mvRules = all.filter((r) => /\.mv-/.test(r.sel));
const keyframes = (name: string) => {
  const at = css.indexOf(`@keyframes ${name} `);
  if (at < 0) return undefined;
  let depth = 0;
  for (let i = css.indexOf('{', at); i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(css.indexOf('{', at) + 1, i);
  }
  return undefined;
};

let words: Record<string, () => JSX.Element>;
beforeAll(async () => {
  await loadPictures();
  words = (await import('../src/pictures/words')).default;
});

describe('moving word pictures: the trial', () => {
  it('each moving word has a picture with a moving part', () => {
    for (const id of MOVING) {
      expect(words[id], id).toBeDefined();
      expect(renderToStaticMarkup(createElement(words[id])), id).toMatch(/class="mv-(from|slow|fast|drop|then|steps|turn|tip|grow|sag|show|wave|rise|pulse|film)( mv-once)?( mv-late)?"/);
    }
  });

  it('a film plays long enough to see and stops within 5 s', () => {
    for (const id of FILM) {
      const html = renderToStaticMarkup(createElement(words[id]));
      const ms = Number(/class="mv-film" style="--mv-ms:(\d+)ms"/.exec(html)?.[1]);
      expect(ms, id).toBeGreaterThanOrEqual(1000);
      expect(ms + 400, id).toBeLessThanOrEqual(5000);
    }
  });

  // A wheel has its own turning part (echt/bouw.tsx Rol). It takes its turn from the slide round it.
  it('the wheels of a vehicle that comes in roll with it, those of a parked one stand still', () => {
    for (const id of ['w.vrachtwagen', 'w.kruiwagen', 'w.vuilniswagen']) {
      const html = renderToStaticMarkup(createElement(words[id]));
      expect(html, id).toMatch(/class="mv-(from|slow)[^>]*--mv-dx[\s\S]*class="mv-turn mv-rol" style="--mv-turn:calc\(atan2\(var\(--mv-dx, 0px\)/);
    }
    expect(keyframes('mvA-turn')).toMatch(/70%, 100% \{ transform: none/);
    expect(keyframes('mvA-slide')).toMatch(/70%, 100% \{ transform: none/);
  });

  it('no other picture moves (only the words chosen, one by one)', () => {
    const moving = Object.entries(words).filter(([, draw]) => /class="mv-(?!turn mv-rol)/.test(renderToStaticMarkup(createElement(draw)))).map(([id]) => id);
    // A Belgian twin of a moving word shares its picture (and moves on its own intro card too).
    const twins = MOVING.map((id) => `be.${id}`).filter((id) => words[id] && words[id] === words[id.slice(3)]);
    expect(moving.sort()).toEqual([...MOVING, ...twins].sort());
  });

  it('the moving-only words are abstract: their picture is on the intro card, never in a choice', () => {
    expect(allWords.filter((w) => w.picture === 'motion').map((w) => w.id).sort()).toEqual(MOTION_ONLY.map(([id]) => id).sort());
    for (const [id, lessonId] of MOTION_ONLY) {
      const w = allWords.find((x) => x.id === id)!;
      expect(w.picture, id).toBe('motion');
      expect(introPicture(w), id).toBe(true);
      expect(hasPicture(w), id).toBe(false);
      expect(findLesson(lessonId)!.lesson.words.map((x) => x.id), id).toContain(id);
    }
    for (const [id, lessonId] of MOTION_ONLY) {
      const { lesson } = findLesson(lessonId)!;
      for (const seed of [1, 2, 3, 7, 42, 99]) {
        for (const review of [false, true]) {
          for (const ex of buildLesson(lesson, { review, seed })) {
            if (ex.kind === 'dutch' && !ex.textOnly) for (const o of ex.options) expect(o.id, `${lessonId} ${seed}`).not.toBe(id);
            if (ex.kind === 'match' && 'pictures' in ex && ex.pictures) for (const p of ex.words) expect(p.id).not.toBe(id);
          }
        }
      }
    }
  });

  it('a hand that waves hello or goodbye waves to and fro; the coffee keeps steaming (the owner\'s reports, 30 November 2026)', async () => {
    const { IntroCard } = await import('../src/components/Exercises');
    const card = (id: string) => renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word: allWords.find((x) => x.id === id)! }, onAnswer: () => {} } as never));
    expect(card('w.hallo')).toContain('class="mv-wave');
    expect(card('w.totmorgen')).toContain('class="mv-wave');
    const coffee = card('w.dankjewel');
    expect(coffee).toContain('class="mv-rise');
    // Two wisps, the second a moment later: the steam goes on, it never all starts again at once.
    expect(coffee).toContain('mv-rise mv-late');
  });

  it('the intro card shows the moving picture', async () => {
    const { IntroCard } = await import('../src/components/Exercises');
    for (const id of MOVING) {
      const word = allWords.find((x) => x.id === id)!;
      const html = renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word }, onAnswer: () => {} } as never));
      expect(html, id).toContain('intro-card');
      expect(html, id).toMatch(/class="mv-/);
    }
  });

  // The owner, 20 December 2026 ("in het begin verspreidt het en vervolgens wordt de hele beweging
  // getoond"): drawn with the card, the picture started to move before the word came, and started
  // again when the word was said. It now waits at its start (pic-wait) until the word is said.
  it('waits at its start until the word is said, then moves once', async () => {
    const { IntroCard } = await import('../src/components/Exercises');
    const word = allWords.find((x) => x.id === MOVING[0])!;
    const html = renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word }, onAnswer: () => {} } as never));
    expect(html).toMatch(/class="card intro-card[^"]* pic-wait"/);
    const wait = all.find((r) => r.sel === '.card.intro-card.pic-wait .word-pic:has([class*="mv-"]) [class*="mv-"]');
    expect(wait?.body).toMatch(/animation-play-state:\s*paused/);
    // After every moving rule, so it wins over them (they set the animation shorthand, which says running).
    expect(css.indexOf('.card.intro-card.pic-wait')).toBeGreaterThan(css.lastIndexOf('.intro-card .word-pic .mv-'));
  });
});

describe('moving word pictures: the motion (styles.css)', () => {
  const animating = mvRules.filter((r) => /\banimation\b/.test(r.body));
  /**
   * A movement that goes to and fro (the owner, 30 November 2026: "zo natuurgetrouw mogelijk"):
   * a wave, steam that rises and dissolves. Its own keyframes (mvW-), one round, never a jump back.
   * Every other rule is a one-way move (mvA-, mvB-): from where a part comes from to the still picture.
   */
  const isCyclic = (r: { body: string }) => /animation\s*:\s*mvW-/.test(r.body);
  /** The clock of a film (mvF-) moves nothing itself: film.tsx reads how far it is. */
  const isClock = (r: { body: string }) => /animation\s*:\s*mvF-/.test(r.body);
  const oneWay = animating.filter((r) => !isCyclic(r) && !isClock(r));
  const cyclic = animating.filter(isCyclic);

  it('only a rule under .intro-card moves a picture', () => {
    expect(animating.length).toBeGreaterThanOrEqual(7);
    // (A picture in two steps: its rounds are longer, chosen with :has() on the picture.)
    const sels = animating.flatMap((r) => splitSel(r.sel));
    for (const sel of sels) expect(sel, sel).toMatch(/^\.intro-card \.word-pic(:has\([^()]*\))* ((\.mv-[\w-]+)+|:is\([^()]*\))$/);
    // The other .mv- rules only say where a part turns or grows from.
    for (const r of mvRules.filter((x) => !animating.includes(x))) {
      const props = [...r.body.matchAll(/([\w-]+)\s*:/g)].map((m) => m[1]);
      for (const p of props) expect(['transform-box', 'transform-origin'], `${r.sel}: ${p}`).toContain(p);
    }
  });

  it('every kind of moving part has its rule', () => {
    for (const kind of ['from', 'slow', 'fast', 'drop', 'then', 'steps', 'turn', 'tip', 'grow', 'sag', 'show', 'wave', 'rise', 'pulse', 'film']) {
      expect(animating.some((r) => r.sel.includes(`.mv-${kind}`)), kind).toBe(true);
    }
  });

  // Once (the owner, 20 December 2026: the jump back between rounds looked broken, three times too often).
  it('plays one round, under 5 s in all, never loops, no step under 0.4 s', () => {
    for (const r of oneWay) {
      const decl = /animation\s*:\s*([^;]+)/.exec(r.body)![1];
      expect(decl, r.sel).not.toMatch(/infinite|!important/);
      const times = [...decl.replace(/\([^)]*\)/g, '').matchAll(/(\d*\.?\d+)(m?s)\b/g)].map((m) => Number(m[1]) * (m[2] === 's' ? 1000 : 1));
      const [duration, delay] = times;
      // The count: a bare number outside the timing function's brackets.
      const count = decl.replace(/\([^)]*\)/g, '').split(/\s+/).filter((t) => /^\d*\.?\d+$/.test(t)).map(Number);
      expect(count.length, r.sel).toBe(1);
      expect(count[0], r.sel).toBe(1);
      expect(delay + duration * count[0], `${r.sel}: all rounds`).toBeLessThanOrEqual(5000);
      expect(/animation-iteration-count/.test(r.body), r.sel).toBe(false);
      // The moving part of a round (from its last held start to its first still stop) is 0.4 s or
      // more; a count in three stops holds each stop 0.4 s or more.
      const name = /animation\s*:\s*([\w-]+)/.exec(r.body)![1];
      const stops = [...keyframes(name)!.matchAll(/([\d%,\s]+)\{/g)].map((m) => m[1].split(',').map((x) => parseFloat(x)));
      const move = (stops[1][0] - Math.max(...stops[0])) / 100 * duration;
      expect(move / (/steps\(3/.test(decl) ? 3 : 1), `${r.sel}: one step`).toBeGreaterThanOrEqual(400);
      // Ends on the still picture (no fill "forwards" that would hold a frame other than the last).
      expect(decl, r.sel).toMatch(/\bbackwards\b/);
    }
  });

  it('the clock of a film runs once, evenly, and changes nothing by itself', () => {
    const clocks = animating.filter(isClock);
    expect(clocks.map((r) => r.sel)).toEqual(['.intro-card .word-pic .mv-film']);
    expect(clocks[0].body).toMatch(/animation:\s*mvF-clock var\(--mv-ms, 3s\) linear 0?\.4s 1 backwards/);
    expect(keyframes('mvF-clock')!.trim()).toMatch(/^0% \{ opacity: 1;? \} 100% \{ opacity: 1;? \}$/);
  });

  it('each round starts where a part comes from and ends on the still picture: its base style', () => {
    const names = new Set(oneWay.map((r) => /animation\s*:\s*([\w-]+)/.exec(r.body)![1]));
    for (const name of names) {
      const body = keyframes(name);
      expect(body, name).toBeDefined();
      const stops = [...body!.matchAll(/([\d%,\s]+)\{([^{}]*)\}/g)];
      expect(stops.length, name).toBe(2);
      expect(stops[0][1].trim(), name).toMatch(/^0%/);
      expect(stops[1][1], name).toMatch(/100%\s*$/);
      expect(stops[1][2].trim(), name).toMatch(/^(transform: none|opacity: 1);?$/);
      // Only a slide, a turn, a growth or a fade.
      const props = [...body!.matchAll(/([\w-]+)\s*:/g)].map((m) => m[1]);
      for (const p of props) expect(['transform', 'opacity'], `${name}: ${p}`).toContain(p);
    }
  });

  describe('to and fro: a wave, rising steam (30 November 2026)', () => {
    /** The stops of a keyframes block: [percent, its declarations]. */
    const stopsOf = (name: string) => [...keyframes(name)!.matchAll(/([\d.%,\s]+)\{([^{}]*)\}/g)]
      .flatMap((m) => m[1].split(',').map((x) => [parseFloat(x), m[2].trim()] as const));
    const hidden = (decl: string) => /opacity:\s*0(?![.\d])/.test(decl);

    it('there is a wave, a rise and a pulse', () => {
      expect(cyclic.some((r) => r.sel.includes('.mv-wave'))).toBe(true);
      expect(cyclic.some((r) => r.sel.includes('.mv-rise'))).toBe(true);
      expect(cyclic.some((r) => r.sel.includes('.mv-pulse'))).toBe(true);
    });

    it('plays one round, under 5 s with its start, never loops, ends on the still picture', () => {
      for (const r of cyclic) {
        const decl = /animation\s*:\s*([^;]+)/.exec(r.body)![1];
        expect(decl, r.sel).not.toMatch(/infinite|!important/);
        const times = [...decl.replace(/\([^)]*\)/g, '').matchAll(/(\d*\.?\d+)(m?s)\b/g)].map((m) => Number(m[1]) * (m[2] === 's' ? 1000 : 1));
        const [duration, delay] = times;
        const count = decl.replace(/\([^)]*\)/g, '').split(/\s+/).filter((t) => /^\d*\.?\d+$/.test(t)).map(Number);
        expect(count, r.sel).toEqual([1]);
        expect(delay + duration, `${r.sel}: in all`).toBeLessThanOrEqual(5000);
        expect(decl, r.sel).toMatch(/\bbackwards\b/);
        const name = /animation\s*:\s*([\w-]+)/.exec(r.body)![1];
        const stops = stopsOf(name);
        expect(stops.length, `${name}: a to and fro has more than a start and an end`).toBeGreaterThan(3);
        expect(stops[0][0], name).toBe(0);
        expect(stops[stops.length - 1][0], name).toBe(100);
        expect(stops[stops.length - 1][1], name).toMatch(/^transform: none;?( opacity: 1;?)?$/);
        // Only a turn, a slide or a fade.
        for (const [, d] of stops) for (const p of d.matchAll(/([\w-]+)\s*:/g)) expect(['transform', 'opacity'], name).toContain(p[1]);
        // Every step that can be seen is 0.4 s or more (WCAG 2.3.1): only a jump while the part is invisible is quicker.
        for (let i = 1; i < stops.length; i++) {
          const ms = (stops[i][0] - stops[i - 1][0]) / 100 * duration;
          if (hidden(stops[i - 1][1]) && hidden(stops[i][1])) continue;
          expect(ms, `${name}: ${stops[i - 1][0]}% → ${stops[i][0]}%`).toBeGreaterThanOrEqual(400);
        }
      }
    });

    it('a wave starts at rest and swings both ways (never a jump from the side)', () => {
      const name = /animation\s*:\s*([\w-]+)/.exec(cyclic.find((r) => r.sel.includes('.mv-wave'))!.body)![1];
      const stops = stopsOf(name);
      expect(stops[0][1], name).toMatch(/transform: none/);
      const signs = stops.slice(1, -1).map(([, d]) => (/calc\(var\(--mv-turn[^)]*\)\s*\*\s*-/.test(d) ? -1 : 1));
      expect(signs, name).toContain(1);
      expect(signs, name).toContain(-1);
    });

    it('a sound goes out in pulses: each wave starts out of sight at its source and fades as it goes out', () => {
      const name = /animation\s*:\s*([\w-]+)/.exec(cyclic.find((r) => r.sel.includes('.mv-pulse'))!.body)![1];
      const stops = stopsOf(name);
      expect(hidden(stops[0][1]), name).toBe(true);
      // Three pulses: out of sight at the start and between them.
      expect(stops.filter(([, d]) => hidden(d)).length, name).toBeGreaterThanOrEqual(5);
    });

    it('a beep, a noise and a message to listen to come in pulses (the owner, 30 November 2026)', async () => {
      const { IntroCard } = await import('../src/components/Exercises');
      for (const id of ['w.piepen', 'w.piep', 'w.lawaai', 'w.beluisteren']) {
        const html = renderToStaticMarkup(createElement(IntroCard as never, { ex: { kind: 'intro', word: allWords.find((x) => x.id === id)! }, onAnswer: () => {} } as never));
        expect(html, id).toContain('class="mv-pulse');
      }
    });

    it('steam comes up out of sight and dissolves as it rises: never seen to jump back down', () => {
      const name = /animation\s*:\s*([\w-]+)/.exec(cyclic.find((r) => r.sel.includes('.mv-rise'))!.body)![1];
      const stops = stopsOf(name);
      expect(hidden(stops[0][1]), name).toBe(true);
      expect(stops.filter(([, d]) => hidden(d)).length, `${name}: dissolves, then comes again`).toBeGreaterThanOrEqual(3);
    });
  });
});
