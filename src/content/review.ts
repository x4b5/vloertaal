import { isTaalBeId, taalBeId, taalNlId } from './taalBe/ids';
import type { Dialogue, Lesson, Sentence, Unit, Word } from './types';

/**
 * "Mixed review": the last lesson of every unit. It practises words, sentences and chats the
 * learner met before, from this unit and from two related units, so things come back in a new
 * mix (repetition helps you remember). It reuses existing items only: their translations and
 * recordings are already there. The title is one shared translation (ui.mixLesson).
 */

/** Two related units per unit; the overlap is on purpose. */
export const relatedUnits: Record<string, [string, string]> = {
  'u.firstday': ['u.help', 'u.teamwork'],
  'u.help': ['u.firstday', 'u.tools'],
  // "Basis" (5 December 2026): the people and the questions of the first two topics.
  'u.basis': ['u.firstday', 'u.help'],
  // Instructies (14 November 2026): asking how and where (Hulp vragen), and the first names and places.
  'u.do': ['u.help', 'u.firstday'],
  'u.tools': ['u.help', 'u.contact'],
  'u.sounds': ['u.firstday', 'u.help'],
  'u.safety': ['u.build', 'u.factory'],
  // Als het misgaat (out of Veiligheid, 8 November 2026): safety, and health (the doctor, hurt).
  'u.emergency': ['u.safety', 'u.health'],
  'u.warehouse': ['u.safety', 'u.time'],
  'u.data': ['u.firstday', 'u.time'],
  'u.time': ['u.leave', 'u.contact'],
  'u.teamwork': ['u.social', 'u.firstday'],
  // "Goed communiceren" (5 November 2026): working together, and asking for help (slowly, again).
  'u.communicate': ['u.teamwork', 'u.help'],
  // Feedback en overleg (5 November 2026): Samenwerken (speaking up, agreements) and Omgang met
  // collega's (feedback and mistakes).
  'u.feedback': ['u.teamwork', 'u.social'],
  'u.apply': ['u.contract', 'u.grow'],
  'u.contract': ['u.apply', 'u.pay'],
  'u.papers': ['u.money', 'u.contract'],
  'u.pay': ['u.contract', 'u.money'],
  'u.house': ['u.safety', 'u.social'],
  'u.social': ['u.teamwork', 'u.house'],
  'u.sayings': ['u.social', 'u.teamwork'],
  'u.rights': ['u.contract', 'u.exploit'],
  // "Verlof" and "Ziekte" (one unit until 5 November 2026) are related both ways.
  'u.leave': ['u.time', 'u.sick'],
  'u.sick': ['u.leave', 'u.health'],
  'u.exploit': ['u.rights', 'u.pay'],
  'u.contact': ['u.time', 'u.leave'],
  'u.grow': ['u.apply', 'u.lost'],
  'u.health': ['u.sick', 'u.papers'],
  'u.money': ['u.pay', 'u.papers'],
  'u.travel': ['u.time', 'u.papers'],
  'u.lost': ['u.apply', 'u.rights'],
  'u.build': ['u.safety', 'u.warehouse'],
  'u.factory': ['u.safety', 'u.warehouse'],
  'u.care': ['u.help', 'u.health'],
  'u.horeca': ['u.clean', 'u.safety'],
  'u.clean': ['u.safety', 'u.house'],
  'u.shop': ['u.horeca', 'u.warehouse'],
  'u.numbers': ['u.time', 'u.pay'],
  'u.ai': ['u.tools', 'u.contact'],
  // Tuinbouw: safety (heat, sprays) and pay (piece rate, hours).
  'u.kas': ['u.safety', 'u.pay'],
  // Entree in the Taal track (30 October 2026).
  'u.finish': ['u.teamwork', 'u.clean'],
  // Wat is er gebeurd? (4 December 2026): finishing your work, and calling in sick.
  'u.past': ['u.finish', 'u.sick'],
  // Straks en morgen (19 December 2026): working hours and the rota, and finishing your work.
  'u.future': ['u.time', 'u.finish'],
  // Waarom? Een reden geven (4 December 2026): talking at work, and safety.
  'u.reason': ['u.communicate', 'u.safety'],
  // Klanten helpen (4 December 2026): talking at work, and the shop.
  'u.customers': ['u.communicate', 'u.reason'],
  // Dieren (4 December 2026): the other own unit, and the basis unit the work leans on.
  'u.livestock': ['u.animalcare', 'u.safety'],
  'u.animalcare': ['u.livestock', 'u.emergency'],
  // Hotel en recreatie (4 December 2026): the other own unit, and helping customers.
  'u.hotel': ['u.recreation', 'u.customers'],
  'u.recreation': ['u.hotel', 'u.emergency'],
  'u.tech': ['u.safety', 'u.build'],
  'u.garage': ['u.safety', 'u.tech'],
  'u.stage': ['u.apply', 'u.grow'],
  'u.society': ['u.papers', 'u.rights'],
  'u.online': ['u.ai', 'u.money'],
  // Vervoer en bezorging (5 November 2026): the warehouse (the scanner, the boxes) and safety (the road).
  'u.delivery': ['u.warehouse', 'u.safety'],
  // Tegels, stuc en verf (20 November 2026): the building site (measuring, the spirit level) and safety.
  'u.afbouw': ['u.build', 'u.safety'],
  // Metselen, hout en vastmaken (20 November 2026): the building site and the finishing work.
  'u.ruwbouw': ['u.build', 'u.afbouw'],
  // Machines en gereedschap (21 November 2026): the factory (the line, quality) and safety.
  'u.machines': ['u.factory', 'u.safety'],
  // Elektra, leidingen en metaal (21 November 2026): the workshop (power off first) and safety.
  'u.install': ['u.tech', 'u.safety'],
  // Assemblage en montage (21 November 2026): the machines and the factory.
  'u.montage': ['u.machines', 'u.factory'],
  // Kweken, sorteren en de kas and Banden, olie en remmen (22 November 2026): their sector's first unit and safety.
  'u.kweek': ['u.kas', 'u.safety'],
  'u.carservice': ['u.garage', 'u.safety'],
  // The third own units of Techniek and Garage (6 December 2026): their sector's second unit, and
  // working at a customer's home (Klanten helpen) or safety.
  'u.homeinstall': ['u.install', 'u.customers'],
  'u.evbike': ['u.carservice', 'u.safety'],
  // The third own units of Voedingsindustrie and Logistiek (6 December 2026): their sector's second
  // unit, and safety (the machines, the oven, dangerous goods).
  'u.foodintake': ['u.foodline', 'u.safety'],
  'u.stock': ['u.warehouse', 'u.safety'],
  // Op het land (19 December 2026): the greenhouse (the crate, the row, harvesting) and the weather outside.
  'u.field': ['u.kas', 'u.weather'],
  // Op de vrachtwagen (19 December 2026): the warehouse (loading and unloading) and transport (the road).
  'u.truck': ['u.warehouse', 'u.delivery'],
  // Ouder en werk (21 December 2026): leave for a sick child, and school in "Meedoen".
  'u.parent': ['u.leave', 'u.society'],
  // Feestdagen en geloof (21 December 2026): leave (holidays, special days off) and working together.
  'u.feast': ['u.leave', 'u.social'],
  // De klantmanager (21 December 2026): the town hall and your papers, and the benefit after losing your job.
  'u.caseworker': ['u.papers', 'u.lost'],
  // Daily life (23 December 2026).
  'u.family': ['u.social', 'u.basis'],
  'u.groceries': ['u.shop', 'u.time'],
  'u.clock': ['u.time', 'u.numbers'],
  'u.peoplebody': ['u.family', 'u.basis'],
  'u.dayandtown': ['u.clock', 'u.groceries'],
  'u.doctor': ['u.health', 'u.sick'],
  'u.findhome': ['u.papers', 'u.money'],
  'u.digid': ['u.online', 'u.money'],
  'u.safehome': ['u.exploit', 'u.emergency'],
  'u.alert': ['u.emergency', 'u.weather'],
  // The new sectors Groen and Facilitair (23 November 2026): each other's unit and safety (Groen:
  // working outside, the weather); the facility units with the cleaning work in the same building.
  'u.mowing': ['u.planting', 'u.safety'],
  'u.planting': ['u.mowing', 'u.kas'],
  'u.frontdesk': ['u.maintenance', 'u.clean'],
  'u.maintenance': ['u.frontdesk', 'u.safety'],
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026): each
  // other's unit, and the basis unit their work leans on (when it goes wrong; safety; the factory's
  // food lesson; care and its clients).
  'u.guarding': ['u.incidents', 'u.safety'],
  'u.incidents': ['u.guarding', 'u.emergency'],
  'u.foodhygiene': ['u.foodline', 'u.factory'],
  'u.foodline': ['u.foodhygiene', 'u.safety'],
  'u.collection': ['u.recycling', 'u.safety'],
  'u.recycling': ['u.collection', 'u.safety'],
  'u.toddlers': ['u.daycare', 'u.care'],
  'u.daycare': ['u.toddlers', 'u.emergency'],
  // The second own units of Schoonmaak, Horeca, Zorg and Winkel (23 November 2026): their sector's
  // first unit, and the basis unit the work leans on. "Werken via een uitzendbureau": the contract and pay.
  'u.housekeeping': ['u.clean', 'u.safety'],
  'u.cooking': ['u.horeca', 'u.safety'],
  'u.carework': ['u.care', 'u.health'],
  'u.shopfloor': ['u.shop', 'u.numbers'],
  'u.uitzend': ['u.contract', 'u.pay'],
  // Veiligheid op het werk (23 November 2026): safety and what to do when it goes wrong.
  'u.safework': ['u.safety', 'u.emergency'],
  // Weer en werk (19 December 2026): safe work, and health (dizzy, cooling down).
  'u.weather': ['u.safework', 'u.health'],
  // Operator in de procesindustrie (23 November 2026): the machines (a fault, the lock) and safety.
  'u.process': ['u.machines', 'u.safety'],
};

/**
 * Hand-picked words from the related units, where the automatic pick (one per related unit)
 * would land on an odd word for the topic.
 */
const relatedWords: Record<string, string[]> = {
  'u.safety': ['w.steiger', 'w.machine'],
  'u.sounds': ['w.hallo', 'w.dankjewel'],
  'u.warehouse': ['w.helm', 'w.pauze'],
  'u.papers': ['w.brief', 'w.contract'],
  'u.pay': ['w.contract', 'w.brief'],
  'u.social': ['w.samen', 'w.roken'],
  'u.sayings': ['w.compliment', 'w.samen'],
  // "ziekmelden" is of "Ziekte" (u.sick) since 5 November 2026, still a related unit.
  'u.health': ['w.ziekmelden', 'w.identiteitsbewijs'],
  // Verlof: the shift you ask leave for, and "betermelden" (not "licht werk" from the other lesson
  // of Ziekte); Ziekte: the GP and the sick child (l.kids, Verlof).
  'u.leave': ['w.dienst', 'w.betermelden'],
  'u.sick': ['w.huisarts', 'w.ziekkind'],
  'u.money': ['w.loonstrook', 'w.identiteitsbewijs'],
  'u.travel': ['w.telaat', 'w.adres'],
  'u.care': ['w.helpen', 'w.huisarts'],
  'u.build': ['w.helm', 'w.heftruck'],
  'u.factory': ['w.handschoenen', 'w.doos'],
  'u.horeca': ['w.dweil', 'w.handschoenen'],
  'u.clean': ['w.handschoenen', 'w.kluisje'],
  'u.shop': ['w.rekening', 'w.doos'],
  'u.numbers': ['w.pauze', 'w.uurloon'],
  'u.delivery': ['w.scanner', 'w.ongeluk'],
  // Tegels, stuc en verf: the spirit level of "Meten" (the tiler checks every row with it) and the helmet.
  'u.afbouw': ['w.waterpas', 'w.helm'],
  // Metselen, hout en vastmaken: the spirit level (a straight wall) and the tiler's folding ruler.
  'u.ruwbouw': ['w.waterpas', 'w.duimstok'],
  // Machines en gereedschap: the machine and the emergency stop of "De band en machines".
  'u.machines': ['w.machine', 'w.noodstop'],
  // Elektra, leidingen en metaal: the cable and the power of "Eerst de stroom eraf".
  'u.install': ['w.kabel', 'w.stroom'],
  // Assemblage en montage: the part and the bolt (of other lessons, used in its sentences).
  'u.montage': ['w.onderdeel', 'w.bout'],
  // Kweken, sorteren en de kas: the crate and the tomato; Banden, olie en remmen: the tyre and the oil.
  'u.kweek': ['w.krat', 'w.tomaat'],
  'u.carservice': ['w.band', 'w.olie'],
  // Bij de klant: the mechanic and the fault (in its chats); Elektrisch, APK en de fiets: the
  // battery and orange (in its sentences and chat).
  'u.homeinstall': ['w.monteur', 'w.storing'],
  'u.evbike': ['w.accu', 'w.oranje'],
  // Ontvangst, bakken en vlees: the temperature and the meat; Voorraad, retouren en de koelcel: the
  // stock and the freezer (in their sentences and chats).
  'u.foodintake': ['w.temperatuur', 'w.vlees'],
  'u.stock': ['w.voorraad', 'w.vriescel'],
  // Op het land (19 December 2026): the branch and the boots (in its sentences and chats).
  'u.field': ['w.tak', 'w.laarzen'],
  // Op de vrachtwagen (19 December 2026): the waybill and the traffic jam (in its sentences and chats).
  'u.truck': ['w.vrachtbrief', 'w.file'],
  // Ouder en werk (21 December 2026): the fever and the interpreter (in its chat and sentences).
  'u.parent': ['w.koorts', 'w.tolk'],
  // Feestdagen en geloof (21 December 2026): treating and alcohol (in its sentences and chat).
  'u.feast': ['w.trakteren', 'w.alcohol'],
  // De klantmanager (21 December 2026): the interpreter and passing on (in its sentences).
  'u.caseworker': ['w.tolk', 'w.doorgeven'],
  // Daily life (23 December 2026):
  // Jezelf en je familie: the weekend and three.
  'u.family': ['w.weekend', 'w.drie'],
  // Boodschappen en kleren: the bag and the break.
  'u.groceries': ['w.tas', 'w.pauze'],
  // Tijd, maanden en getallen: starting and counting.
  'u.clock': ['w.beginnen', 'w.tellen'],
  // Mensen, gevoel en lichaam: wearing and the colleague. Dag, stad en vrije tijd: the snow and the bus.
  'u.peoplebody': ['w.dragen', 'w.collega'],
  'u.dayandtown': ['w.sneeuw', 'w.bus'],
  // Bij de dokter: the GP and the headache.
  'u.doctor': ['w.huisarts', 'w.hoofdpijn'],
  // Een huis zoeken en houden: the home and paying in parts.
  'u.findhome': ['w.woning', 'w.betalingsregeling'],
  // DigiD en toeslagen: the login code and the income.
  'u.digid': ['w.inlogcode', 'w.inkomen'],
  // Veilig thuis: help and the emergency services.
  'u.safehome': ['w.hulp', 'w.hulpdiensten'],
  // Noodsituaties: the alarm and the storm.
  'u.alert': ['w.alarm', 'w.storm'],
  // Groen: the motor and filling up (Maaien en snoeien), the vest and the municipality (Planten,
  // onkruid en de straat). Facilitair: the parcel and the coffee; the fault and the hand truck.
  'u.mowing': ['w.motor', 'w.tanken'],
  'u.planting': ['w.hesje', 'w.gemeente'],
  'u.frontdesk': ['w.pakket', 'w.koffie'],
  'u.maintenance': ['w.storing', 'w.steekwagen'],
  // Beveiliging: the camera and the alarm; the thief and the fire. Voedingsindustrie: the hair net and
  // the cold room; the knife and the label. Afval: the container and the rubbish bag; the emergency
  // stop and the battery. Kinderopvang: sleeping and tidying up; the fever and the allergy.
  'u.guarding': ['w.camera', 'w.alarm'],
  'u.incidents': ['w.dief', 'w.brand'],
  'u.foodhygiene': ['w.haarnetje', 'w.koelcel'],
  'u.foodline': ['w.mes', 'w.etiket'],
  'u.collection': ['w.container', 'w.vuilniszak'],
  'u.recycling': ['w.noodstop', 'w.batterij'],
  'u.toddlers': ['w.slapen', 'w.opruimen'],
  'u.daycare': ['w.koorts', 'w.allergie'],
  // Sanitair, hotel en machines: the bucket and blocked; De keuken en de bediening: the knife and the
  // chef; Verzorgen en thuiszorg: the wheelchair and the brake; Kassa, voorraad en sluiten: the receipt
  // and broken; Werken via een uitzendbureau: the payslip and the rental contract (all in their sentences or chats).
  'u.housekeeping': ['w.emmer', 'w.verstopt'],
  'u.cooking': ['w.mes', 'w.chef'],
  'u.carework': ['w.rolstoel', 'w.rem'],
  'u.shopfloor': ['w.bonnetje', 'w.kapot'],
  'u.uitzend': ['w.loonstrook', 'w.huurcontract'],
  // Veiligheid op het werk: the fire extinguisher and the emergency exit (in its sentences and chat).
  'u.safework': ['w.brandblusser', 'w.nooduitgang'],
  // Operator in de procesindustrie: the fault and the shift leader (in its sentences and chats).
  'u.process': ['w.storing', 'w.ploegleider'],
  // Wat is er gebeurd?: not yet and the doctor (in its sentences and chat).
  'u.past': ['w.nogniet', 'w.dokter'],
  // Straks en morgen: the ladder and the appointment (in its sentences, chat and tips).
  'u.future': ['w.ladder', 'w.afspraak'],
  // Waarom? Een reden geven: the reason and slippery (in its tip and sentences).
  'u.reason': ['w.reden', 'w.glad'],
  // Klanten helpen: the customer and the complaint (in its sentences and tips).
  'u.customers': ['w.klant', 'w.klacht'],
  // Weer en werk: slippery and the thunderstorm (in its sentences and chats).
  'u.weather': ['w.glad', 'w.onweer'],
  // Dieren: boots and clean (livestock), the medicine and the wound (animal care).
  'u.livestock': ['w.laarzen', 'w.schoon'],
  'u.animalcare': ['w.medicijn', 'w.wond'],
  // Hotel en recreatie: the guest and the reception (hotel), the emergency exit and the radio (recreation).
  'u.hotel': ['w.gast', 'w.receptie'],
  'u.recreation': ['w.nooduitgang', 'w.portofoon'],
  // Goed communiceren: angry (l.speakup) and slowly (l.understand), what the lessons are about.
  'u.communicate': ['w.boos', 'w.langzaam'],
  // Feedback en overleg: "praten" (Samenwerken) and the word "de feedback" itself (l.mistakes).
  'u.feedback': ['w.praten', 'w.feedback'],
};

export const MIX_TITLE = 'Mixed review';
// A Belgian unit's (src/content/taalBe: "be.u.society") is "be.l.society.mix".
export const mixLessonId = (unitId: string): string => (isTaalBeId(unitId) ? taalBeId(mixLessonId(taalNlId(unitId))) : `l.${unitId.slice(2)}.mix`);
export const isMixLesson = (lesson: Pick<Lesson, 'id'>) => lesson.id.endsWith('.mix');

/** Words with a picture first (more exercise kinds), then the rest; in course order. */
const byPicture = (words: Word[]) => [...words.filter((w) => w.picture === undefined), ...words.filter((w) => w.picture !== undefined)];

/** `xs` turned `k` places on (the first `k` go to the end). */
const turned = <T>(xs: readonly T[], k: number): T[] => (xs.length ? [...xs.slice(k % xs.length), ...xs.slice(0, k % xs.length)] : []);

/** Takes `n` words round-robin over the lessons (one per lesson in turn), skipping repeats.
 *  `turn`: each lesson starts that many words on, so another day brings other words. */
function pickWords(lessons: Lesson[], n: number, taken: Set<string>, takenNl: Set<string>, turn = 0): Word[] {
  const queues = lessons.map((l) => turned(byPicture(l.words), turn));
  const out: Word[] = [];
  for (let round = 0; out.length < n && queues.some((q) => q.length); round++) {
    for (const q of queues) {
      if (out.length >= n) break;
      while (q.length) {
        const w = q.shift()!;
        if (taken.has(w.id) || takenNl.has(w.nl) || takenNl.has(w.en)) continue;
        taken.add(w.id);
        takenNl.add(w.nl);
        takenNl.add(w.en);
        out.push(w);
        break;
      }
    }
  }
  return out;
}

/**
 * Builds the mixed-review lesson for one unit. `met` says whether the learner finished a lesson:
 * items of a related unit only come in from its lessons the learner has finished, so the review
 * never brings something the learner has not been taught yet. With no related lesson met (and
 * by default) the review uses this unit's own items only. `turn` (the day, see mixLessonFor):
 * this unit's own words and the tip that comes back move on by one each day. Deterministic for
 * the same `met` and `turn`.
 */
export function mixLesson(unit: Unit, all: Unit[], met: (lessonId: string) => boolean = () => false, turn = 0): Lesson {
  const teaching = (u: Unit) => u.lessons.filter((l) => !isMixLesson(l));
  const metLessons = (u: Unit) => teaching(u).filter((l) => met(l.id));
  const byId = new Map(all.map((u) => [u.id, u]));
  // A Belgian unit has the related units of its Dutch twin, each as the Belgian course has it.
  const related = (relatedUnits[unit.id] ?? relatedUnits[taalNlId(unit.id)] ?? [])
    .map((id) => byId.get(id) ?? byId.get(taalBeId(id)))
    .filter((u): u is Unit => Boolean(u) && metLessons(u as Unit).length > 0);
  const own = teaching(unit);
  const taken = new Set<string>();
  const takenText = new Set<string>();
  // 4 words of this unit and 1 of each related unit (or the hand-picked ones): 6 words. Words of
  // related units the learner has not met are left out, and this unit's own words fill up.
  const ownWords = pickWords(own, 4, taken, takenText, turn);
  const picked = relatedWords[unit.id] ?? relatedWords[taalNlId(unit.id)];
  const metWord = (id: string) => all.some((u) => u.id !== unit.id && metLessons(u).some((l) => l.words.some((w) => w.id === id)));
  const relWords = picked
    ? picked.map((id) => {
        // In the Belgian course a hand-picked word may play in its Belgian version ("be.w.…").
        const words = all.flatMap((u) => teaching(u).flatMap((l) => l.words));
        const w = words.find((x) => x.id === id) ?? words.find((x) => x.id === taalBeId(id));
        if (!w) throw new Error(`Mixed review of ${unit.id}: no word ${id}`);
        return w;
      }).filter((w) => metWord(w.id) && !taken.has(w.id))
    : related.flatMap((u) => pickWords([...metLessons(u)].reverse(), 1, taken, takenText));
  const words = [...ownWords, ...relWords];
  if (words.length < 6) words.push(...pickWords(own, 6 - words.length, taken, takenText, turn));
  const first = own[0];
  const last = own[own.length - 1];
  // Sentences: the last one of the first lesson and of the last lesson, plus one of a related
  // unit (of its last lesson the learner finished), or else one more of this unit.
  const sentences: Sentence[] = [];
  const addSentence = (s?: Sentence) => {
    if (s && !sentences.some((x) => x.id === s.id || x.nl === s.nl)) sentences.push(s);
  };
  addSentence(first.sentences[first.sentences.length - 1]);
  addSentence(last.sentences[last.sentences.length - 1]);
  const relMet = related[0] ? metLessons(related[0]) : [];
  if (relMet.length) addSentence(relMet[relMet.length - 1].sentences[0]);
  // Too few (a short unit, no related lesson met): more of this unit's own, from the end.
  for (const s of own.flatMap((l) => l.sentences).reverse()) if (sentences.length < 3) addSentence(s);
  // Chats: one of this unit's last lesson and one of the second related unit (its first lesson
  // the learner finished that has a chat), or else one more of this unit.
  const dialogues: Dialogue[] = [];
  const addDialogue = (d?: Dialogue) => {
    if (d && !dialogues.some((x) => x.reply.nl === d.reply.nl)) dialogues.push(d);
  };
  addDialogue(last.dialogues?.[0]);
  const other = related[1] ?? related[0];
  const otherChat = other ? metLessons(other).find((l) => l.dialogues?.length) : undefined;
  if (otherChat) addDialogue(otherChat.dialogues![0]);
  else for (const l of own) if (dialogues.length < 2) for (const d of l.dialogues ?? []) if (dialogues.length < 2) addDialogue(d);
  // The tip of one of this unit's lessons comes back (another one each day).
  const tipFrom = turned(own.map((l) => l.id), turn);
  return { id: mixLessonId(unit.id), title: MIX_TITLE, words, sentences, dialogues, tipFrom };
}

const played = new Map<string, Lesson>();

/**
 * The mixed review as the learner plays it, from the lessons they finished (`completed`), on
 * day `turn` (dayNumber of today; 0 without it). Cached per unit, day and set of related lessons
 * met, so the same object comes back while nothing changes (the player builds its exercises from it).
 */
export function mixLessonFor(unit: Unit, all: Unit[], completed: Record<string, unknown>, turn = 0): Lesson {
  const metIds = all
    .filter((u) => u.id !== unit.id)
    .flatMap((u) => u.lessons.filter((l) => !isMixLesson(l) && completed[l.id]).map((l) => l.id));
  const key = `${unit.id}|${turn}|${metIds.join(',')}`;
  let lesson = played.get(key);
  if (!lesson) {
    const done = new Set(metIds);
    lesson = mixLesson(unit, all, (id) => done.has(id), turn);
    played.set(key, lesson);
  }
  return lesson;
}

/**
 * Adds the mixed-review lesson to the end of every unit (in place, so unit objects keep their
 * identity). Its words, sentences and chats are built when they are first read: the lesson texts
 * of most units load right after the start (src/content/lessonTexts.ts), after this runs.
 */
export function addMixLessons(units: Unit[]): void {
  units.forEach((u) => {
    let built: Lesson | undefined;
    const mix = () => (built ??= mixLesson(u, units));
    u.lessons.push({
      id: mixLessonId(u.id),
      title: MIX_TITLE,
      get words() { return mix().words; },
      get sentences() { return mix().sentences; },
      get dialogues() { return mix().dialogues; },
      get tipFrom() { return mix().tipFrom; },
    });
  });
}
