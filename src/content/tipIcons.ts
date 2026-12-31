import { ruleIconId } from './regels/ruleIcons';
import { emojiArt } from './emojiArt';

/**
 * The drawings for the emoji of the language course's Hulp tab: the "Zo werkt het hier" tips
 * (src/content/culture) and "Wie bel je?". The work-rules table (src/content/regels/ruleIcons.ts)
 * first, then these: tip emoji that are not in the work rules. Same rule as there: only a drawing
 * that shows the same thing; a doubtful one is left out and the emoji stays.
 * Keys are without the invisible variation selector (U+FE0F).
 */
export const tipIcons: Readonly<Record<string, string>> = {
  '👋': 'w.hallo',
  // "Your body talks too" (c.bodylang, 12 December 2026): someone standing with folded arms and a calm face.
  '🧍': 'w.armenoverelkaar',
  '⚠': 'w.gevaar',
  '📅': 'w.datum',
  '⏰': 'w.optijd',
  '✅': 'w.klaar',
  '🔑': 'w.sleutel',
  '⏲': 'w.werktijd',
  '⏸': 'w.pauze',
  '🦺': 'w.hesje',
  '🧰': 'w.gereedschap',
  '🔌': 'w.stroom',
  '🍽': 'w.eten',
  '☎': 'w.bellen',
  '☣': 'w.gevaarlijk',
  '🎒': 'w.stage',
  '🧑‍⚕': 'w.dokter',
  '👩‍⚕': 'w.verpleegkundige',
  '🤕': 'w.gewond',
  '🛢': 'w.olie',
  '🏅': 'w.certificaat',
  '📜': 'w.diploma',
  '🌟': 'w.compliment',
  '🦹': 'w.oplichter',
  '🚚': 'w.bestelbus',
  // "Tegels, stuc en verf" (u.afbouw, 20 November 2026): the comb of the notched trowel (c.tiletools:
  // clean it before the glue is hard), the plus of the tile spacer (c.tiling) and the flat steel
  // plate of the plastering trowel, with its lump of plaster (c.plaster: plaster needs time to dry).
  '🪮': 'w.lijmkam',
  '➕': 'w.tegelkruisje',
  '🔳': 'w.stucspaan',
  // The next lessons of 20 November 2026 (l.paint, l.prep, u.ruwbouw and the shapes of u.numbers):
  // each tip shows a word of its own lesson.
  '🖌': 'w.kwast',
  '🧻': 'w.schuurpapier',
  '🧱': 'w.baksteen',
  '🧵': 'w.metseltouw',
  '🪚': 'w.handzaag',
  '✏': 'w.aftekenen',
  '🪛': 'w.schroevendraaier',
  '🔩': 'w.vastzetten',
  '⬜': 'w.vierkant',
  '🔺': 'w.geodriehoek',
  '🏁': 'w.oppervlakte',
  // Machines en gereedschap (u.machines, 21 November 2026): each tip shows a word of its own lesson.
  '🚧': 'w.afscherming',
  '🔬': 'w.loep',
  '🎁': 'w.verpakking',
  '💧': 'w.lekbak',
  // Elektra, leidingen en metaal (u.install, 21 November 2026): each tip shows a word of its own lesson.
  '🟤': 'w.draad',
  '🔒': 'w.hangslot',
  '🚰': 'w.afsluiter',
  '🗜': 'w.bankschroef',
  // Assemblage en montage (u.montage, 21 November 2026): each tip shows a word of its own lesson.
  '🗒': 'w.werkinstructie',
  '🔧': 'w.momentsleutel',
  '🪝': 'w.hijshaak',
  '☑': 'w.goedkeursticker',
  // Kweken, sorteren en de kas and Banden, olie en remmen (22 November 2026): each tip shows a word of its own lesson.
  '🌱': 'w.zaaibak',
  '🍅': 'w.tros',
  '💨': 'w.luchtraam',
  '🐞': 'w.luis',
  '🛞': 'w.bandenprofiel',
  '🫗': 'w.opvangbak',
  '🔴': 'w.remblok',
  '🏷': 'w.autosleutel',
  // Groen and Facilitair (23 November 2026): each tip shows a word of its own lesson (placeholder
  // drawings for now); the roadside tip has the vest (🦺 above), the moving tip lifting (emojiArt).
  '🪨': 'w.bosmaaier',
  '✂': 'w.snoeischaar',
  '🪺': 'w.heg',
  '🪵': 'w.kettingzaag',
  '🌼': 'w.onkruidbrander',
  '🌳': 'w.schep',
  '💉': 'w.grijper',
  '🛎': 'w.balie',
  '📛': 'w.bezoekerspasje',
  '📫': 'w.postvak',
  '🫖': 'w.thermoskan',
  '📢': 'w.melding',
  '🪜': 'w.ladder',
  '🗝': 'w.sleutelbos',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026): each tip
  // shows a word of its own lesson (placeholder drawings for now); the bin lorry tip has the vest
  // (🦺 above).
  '🔦': 'w.zaklamp',
  '💳': 'w.toegangspas',
  '📹': 'w.camerabeelden',
  '📻': 'w.portofoon',
  '🚒': 'w.brandweer',
  '🫀': 'w.reanimeren',
  '🚥': 'w.detectiepoortje',
  '😡': 'w.agressie',
  '🧔': 'w.baardnetje',
  '🌰': 'w.noten',
  '🧥': 'w.thermokleding',
  '🧲': 'w.metaaldetector',
  '🍖': 'w.uitbenen',
  '🖨': 'w.printer',
  '💦': 'w.hogedrukspuit',
  '📉': 'w.afwijking',
  '🔙': 'w.achteruitrijden',
  '🥫': 'w.blik',
  '🩸': 'w.snijwond',
  '🛋': 'w.grofvuil',
  '☠': 'w.asbest',
  '⬇': 'w.persen',
  '🟠': 'w.zwaailamp',
  '🧷': 'w.luier',
  '🍼': 'w.fles',
  '💤': 'w.slaapzak',
  '🛝': 'w.glijbaan',
  '👪': 'w.ouder',
  '🖐': 'w.vingerstrip',
  '🤮': 'w.overgeven',
  '👁': 'w.vierogenprincipe',
  // The basis units at four lessons (23 November 2026): each new tip shows a word of its own lesson
  // (placeholder drawings for now); the other new tips have emoji that are drawn already.
  '🚿': 'w.koelen',
  '🥳': 'w.aangenomen',
  '📇': 'w.verblijfsvergunning',
  '📪': 'w.brievenbus',
  '💵': 'w.voorschot',
  '☀': 'w.zomervakantie',
  '💒': 'w.bruiloft',
  '🤧': 'w.griep',
  '🕵': 'w.inspectie',
  '🪢': 'w.gordel',
  '🚉': 'w.station',
  '💐': 'w.bedanken',
  '⚽': 'w.sportclub',
  '📟': 'w.werktelefoon',
  '💾': 'w.usbstick',
  // "Veiligheid op het werk" and the VOG lesson (23 November 2026): each new tip shows a word of its
  // own lesson (placeholder drawings for now); c.permitwork keeps the clipboard of 📋.
  '🪧': 'w.hoogspanning',
  '😷': 'w.stofmasker',
  '🧣': 'w.blusdeken',
  '📁': 'w.vog',
  // "Something broken: who pays?" (c.breaking): the umbrella over the broken television, not the one of health insurance.
  '🌂': 'w.aansprakelijkheidsverzekering',
  // "Werken op hoogte" (l.height, 5 December 2026): the climber of "klimmen".
  '🧗': 'w.klimmen',
  // "Wat is er gebeurd?" (4 December 2026): the broken glass of l.happened.
  '💔': 'w.gebroken',
  // "Waarom? Een reden geven" (4 December 2026): the light bulb of "snappen" (l.askwhy).
  '💡': 'w.snappen',
  '⚙': 'w.tandje',
  '🏖': 'w.zand',
  '🧭': 'w.wegwijzen',
  '😤': 'w.klagen',
  // Dieren (4 December 2026): the owner's pet (c.petowner); the other new tips have drawings already.
  '🐾': 'w.huisdier',
  // Hotel en recreatie (4 December 2026): each tip shows a word of its own lesson.
  '🥐': 'w.buffet',
  '🧺': 'w.wasgoed',
  '🔕': 'w.nietstoren',
  '💍': 'w.sieraad',
  '⛺': 'w.camping',
  '🎢': 'w.attractie',
  '🎪': 'w.festival',
  '📍': 'w.ontmoetingspunt',
  // Bij de klant (u.homeinstall) and Elektrisch, APK en de fiets (u.evbike), 6 December 2026: each tip
  // shows a word of its own lesson (placeholder drawings for now); the shoe covers of "Klanten
  // helpen" (c.housecall), and the high-voltage sign of the work rules (🪧, c.evcar) as it is.
  '🥾': 'w.overschoen',
  '🟨': 'w.gasleiding',
  '🔆': 'w.zonnepaneel',
  '⚓': 'w.ankerpunt',
  '📃': 'w.apk',
  '🫧': 'w.wasstraat',
  '🔋': 'w.ebike',
  // Ontvangst, bakken en vlees (u.foodintake) and Voorraad, retouren en de koelcel (u.stock), 6
  // December 2026: each tip shows a word of its own lesson (placeholder drawings for now); the
  // hazard sign of "gevaarlijk" (☣, c.freezer) as it is.
  '📥': 'w.ontvangst',
  '🍞': 'w.oven',
  '🥩': 'w.gehaktmolen',
  '⏳': 'w.tgt',
  '↩': 'w.retourbon',
  '🗃': 'w.inventarisatie',
  '🖥': 'w.systeem',
  // The five units of 23 November 2026 (Schoonmaak, Horeca, Zorg, Winkel, uitzendwerk): each tip shows
  // a word of its own lesson (placeholder drawings for now); the bill (💶, the work-rules table: cash)
  // and home care (🗝, the bunch of keys above) keep the drawings those emoji already have.
  '🚽': 'w.toiletpot',
  '🛌': 'w.opmaken',
  '🥄': 'w.maatbeker',
  '🌃': 'w.alleenwerken',
  '🔪': 'w.koksmes',
  '🍗': 'w.gaar',
  '🔔': 'w.pass',
  '🪥': 'w.tandenpoetsen',
  '📓': 'w.zorgdossier',
  '🛷': 'w.glijlaken',
  '🔄': 'w.terugbrengen',
  '❄': 'w.diepvries',
  '👜': 'w.tassencontrole',
  '🏦': 'w.kluis',
  '🏭': 'w.inlener',
  '🅰': 'w.fase',
  '➖': 'w.inhouding',
  '🏘': 'w.huisvesting',
  // Operator in de procesindustrie (u.process, 23 November 2026): the round shows the control room
  // and the fault the start-up of its own lesson (placeholders for now); the heat tip shows the
  // heat (w.hitte, the thermometer in the sun); the night tip keeps the moon of the work rules (🌙).
  '🎛': 'w.controlekamer',
  '⏯': 'w.opstarten',
  '🥵': 'w.hitte',
  // "Cold and ice" (c.coldwork, 19 December 2026): the cold, someone shivering in a winter coat.
  '🥶': 'w.kou',
  // Op het land (u.field, 19 December 2026): each tip shows a word of its own lesson; the knife (🔪,
  // c.vegetables) keeps the drawing that emoji already has.
  '🍓': 'w.aardbei',
  '🧎': 'w.knielen',
  '🧮': 'w.stukloon',
  // Op de vrachtwagen (u.truck, 19 December 2026): the strap and the time slot; the driving times (😴,
  // c.drivetimes) and the breakdown (🦺, c.breakdown) keep the drawings those emoji already have.
  '🎗': 'w.spanband',
  '🕙': 'w.tijdslot',
  // Ouder en werk (u.parent, 21 December 2026): the school app, the parent talk and the school
  // holiday; the sick child (🤒, c.callschool) keeps the fever drawing that emoji already has.
  '📲': 'w.schoolapp',
  '🗣': 'w.oudergesprek',
  '⛱': 'w.schoolvakantie',
  // Feestdagen en geloof (u.feast, 21 December 2026): the fireworks of New Year (public holidays), the
  // sweets of Eid (your own feast) and praying (faith at work); the birthday (🎂) keeps its cake.
  '🎆': 'w.oudennieuw',
  '🎊': 'w.suikerfeest',
  '🕊': 'w.bidden',
  // De klantmanager (u.caseworker, 21 December 2026): each tip shows a word of its own lesson.
  '💌': 'w.uitnodiging',
  '🛤': 'w.leerroute',
  '🚀': 'w.proefplaatsing',
  '⌛': 'w.termijn',
  // The eight new lessons of 26 November 2026: each new tip shows a word of its own lesson
  // (placeholders for now, src/pictures/top8); discrimination keeps the megaphone of "Discriminatie
  // melden" (📣) and the union the ballot box of voting (🗳: the works council is elected).
  '📮': 'w.aanmaning',
  '📩': 'w.blauweenvelop',
  '🦾': 'w.armbeschermer',
  '🥼': 'w.labjas',
  '📒': 'w.notitieboekje',
  '🚶': 'w.voetganger',
  // The four new lessons of 27 November 2026 (placeholders for now, src/pictures/extra4): the
  // voicemail and the dentist show a word of their own lesson; the performance review (✍) and the
  // form (🖊) keep the signing pictures of the work rules (w.tekenen, w.handtekening).
  '🎧': 'w.beluisteren',
  '🦷': 'w.tandarts',
  // The sector lessons of 14 November 2026: each tip shows a word of its own lesson.
  '📏': 'w.rolmaat',
  '🛏': 'w.bed',
  '♨': 'w.heet',
  '🟥': 'w.rood',
  '⛈': 'w.onweer',
  '📐': 'w.tekening',
  '🔥': 'w.lassen',
  '💺': 'w.stoel',
  '🟧': 'w.oranje',
  '🤒': 'w.koorts',
  // The logistics lessons of 14 November 2026: the truck you never walk behind (c.loading), and
  // the damage you take a photo of before you drive (c.vancheck).
  '🚛': 'w.vrachtwagen',
  '📸': 'w.schade',
  // "Hulp vragen" at four lessons (14 November 2026): a colleague looks at your work (c.howto:
  // the eyes of "kijken"), the moment your colleague has time (c.mayask: the watch of "de tijd";
  // not ⏱, which the work rules draw as the pay per hour) and the way out (c.whereis).
  '👀': 'w.kijken',
  '🕐': 'w.tijd',
  '🚪': 'w.uitgang',
  // "Instructies" (u.do, 14 November 2026): something goes from hand to hand (c.putdown: "geven";
  // c.onoff's 🛑 is the stop sign of the work rules), "Ik ben klaar" (c.fillempty: the tick of
  // "klaar"; the lesson's own words are push, pull, fill) and which job comes first (c.order: the
  // list of "eerst"; the words of l.order have no picture).
  '🤲': 'w.geven',
  '✔': 'w.klaar',
  '📑': 'w.eerst',
  // "Coming back step by step" (c.backtowork, 5 November 2026): the supervisor's welcome back.
  '🤗': 'w.welkomterug',
  // "Stay calm, also when it is hard" (c.calm, 5 November 2026): a slow breath out (group39).
  '😮‍💨': 'w.ademhalen',
  // Daily life (23 December 2026): each from a word of the tip's own lesson.
  '🎨': 'w.hobby',
  '🥪': 'w.brood',
  '🛒': 'w.zelfscankassa',
  '👕': 'w.shirt',
  '🕢': 'w.halfacht',
  '🌷': 'w.april',
  '🤰': 'w.zwangerschap',
  '📳': 'w.nlalert',
};

const bare = (emoji: string): string => emoji.replace(/️/g, '');

/** The drawing's id for an emoji of either track, or '' (then the emoji itself is shown). */
export function emojiIconId(emoji: string): string {
  return ruleIconId(emoji) || tipIcons[bare(emoji)] || emojiArt[bare(emoji)] || '';
}
