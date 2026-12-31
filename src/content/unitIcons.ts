import { nlId } from './regels/be/ids';

/**
 * The small picture next to each unit title on the path: a word picture of the topic, or an
 * own icon (i.*, src/pictures/icons.tsx) for an abstract topic.
 */
export const unitIcons: Record<string, string> = {
  'u.firstday': 'w.hallo',
  'u.help': 'i.help',
  // Basis (5 December 2026): the number one on its yellow label (group35).
  'u.basis': 'w.een',
  // Instructies (14 November 2026): a hand that points to where it must go (an own icon).
  'u.do': 'i.do',
  'u.tools': 'w.vertaalapp',
  'u.sounds': 'w.kl.maan',
  'u.safety': 'w.helm',
  // Als het misgaat (8 November 2026): the alarm bell.
  'u.emergency': 'w.alarm',
  'u.warehouse': 'w.doos',
  'u.data': 'w.naam',
  'u.time': 'w.uren',
  // A calmer own icon (three stacked hands): the word picture "samen" was busy at 32-44 px.
  'u.teamwork': 'i.teamwork',
  // Goed communiceren (5 November 2026): eyes on the one who talks (group39).
  'u.communicate': 'w.aankijken',
  // Feedback en overleg (5 November 2026): the team meeting, two at a table (group40).
  'u.feedback': 'w.werkoverleg',
  'u.apply': 'w.cv',
  'u.contract': 'w.contract',
  'u.papers': 'w.gemeente',
  'u.pay': 'w.loonstrook',
  'u.house': 'w.kluisje',
  'u.social': 'w.compliment',
  'u.sayings': 'w.eitje',
  'u.rights': 'i.rights',
  // Verlof: the days off (the beach chair); Ziekte: better again, not the sick face (5 November 2026).
  'u.leave': 'w.vakantiedagen',
  'u.sick': 'w.betermelden',
  'u.exploit': 'w.paspoort',
  'u.contact': 'w.terugbellen',
  'u.grow': 'w.certificaat',
  'u.health': 'w.apotheek',
  'u.money': 'w.bankrekening',
  'u.travel': 'w.fietspad',
  'u.lost': 'w.werkzoekende',
  'u.build': 'w.steiger',
  'u.factory': 'w.lopendeband',
  'u.care': 'w.verpleegkundige',
  'u.horeca': 'w.pan',
  'u.clean': 'w.dweil',
  'u.shop': 'w.betalen',
  'u.numbers': 'w.uurloon',
  'u.ai': 'w.ai',
  'u.kas': 'w.kas',
  'u.finish': 'w.klaar',
  'u.tech': 'w.boor',
  'u.garage': 'w.garage',
  // Doing a work placement: the school backpack with a hard hat ("de stage"), not the mortarboard.
  'u.stage': 'w.stage',
  // Taking part in the Netherlands (the council and voting, the police): the ballot box, not a postbox.
  'u.society': 'w.stemmen',
  'u.online': 'w.computer',
  // Vervoer en bezorging: the delivery van (not "het busje" of l.jobends, the van that brings workers).
  'u.delivery': 'w.bestelbus',
  // Tegels, stuc en verf (20 November 2026): the notched trowel, the tiler's own tool (group53).
  'u.afbouw': 'w.lijmkam',
  // Metselen, hout en vastmaken (20 November 2026): the brick (group58).
  'u.ruwbouw': 'w.baksteen',
  // Machines en gereedschap (21 November 2026): the control panel (groupMaken).
  'u.machines': 'w.bedieningspaneel',
  // Elektra, leidingen en metaal (21 November 2026): the socket (groupTechniek).
  'u.install': 'w.stopcontact',
  // Assemblage en montage (21 November 2026): the torque wrench (groupMontage).
  'u.montage': 'w.momentsleutel',
  // Kweken, sorteren en de kas and Banden, olie en remmen (22 November 2026).
  'u.kweek': 'w.kweekpot',
  'u.carservice': 'w.velg',
  // Groen and Facilitair (23 November 2026; placeholder drawings for now).
  'u.mowing': 'w.grasmaaier',
  'u.planting': 'w.schep',
  'u.frontdesk': 'w.balie',
  'u.maintenance': 'w.gereedschapskist',
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026; placeholder drawings for now).
  'u.guarding': 'w.slagboom',
  'u.incidents': 'w.brandweer',
  'u.foodhygiene': 'w.hygienesluis',
  'u.foodline': 'w.portie',
  'u.collection': 'w.vuilniswagen',
  'u.recycling': 'w.milieustraat',
  'u.toddlers': 'w.knuffel',
  'u.daycare': 'w.ouder',
  // The second own units of Schoonmaak, Horeca, Zorg and Winkel, and "Werken via een uitzendbureau"
  // (23 November 2026; placeholder drawings for now).
  'u.housekeeping': 'w.schrobzuigmachine',
  'u.cooking': 'w.koksmes',
  'u.carework': 'w.douchestoel',
  'u.shopfloor': 'w.kassalade',
  'u.uitzend': 'w.inlener',
  // Operator in de procesindustrie (23 November 2026): the control room (groupProces, a placeholder for now).
  'u.process': 'w.controlekamer',
  // Wat is er gebeurd? (4 December 2026): the broken glass.
  'u.past': 'w.gebroken',
  'u.future': 'w.inplannen',
  // Waarom? Een reden geven (4 December 2026): the light bulb of "snappen".
  'u.reason': 'w.snappen',
  'u.customers': 'w.wegwijzen',
  // Dieren (4 December 2026; placeholder drawings for now).
  'u.livestock': 'w.koe',
  'u.hotel': 'w.sleutelkaart',
  'u.recreation': 'w.attractie',
  // Bij de klant: verwarming en zonnepanelen and Elektrisch, APK en de fiets (6 December 2026).
  'u.homeinstall': 'w.cvketel',
  'u.evbike': 'w.ebike',
  // Ontvangst, bakken en vlees and Voorraad, retouren en de koelcel (6 December 2026).
  'u.foodintake': 'w.oven',
  'u.stock': 'w.inventarisatie',
  // Op het land (19 December 2026).
  'u.field': 'w.aardbei',
  // Op de vrachtwagen (19 December 2026).
  'u.truck': 'w.oplegger',
  // Ouder en werk (21 December 2026).
  'u.parent': 'w.juf',
  // Feestdagen en geloof (21 December 2026).
  'u.feast': 'w.oudennieuw',
  // De klantmanager (21 December 2026).
  'u.caseworker': 'w.klantmanager',
  // Daily life (23 December 2026).
  'u.family': 'w.moeder',
  'u.groceries': 'w.boodschappen',
  'u.clock': 'w.klok',
  'u.peoplebody': 'w.blij',
  'u.dayandtown': 'w.stad',
  'u.doctor': 'w.onderzoek',
  'u.findhome': 'w.appartement',
  'u.digid': 'w.loket',
  'u.safehome': 'w.steunen',
  'u.alert': 'w.nlalert',
  'u.animalcare': 'w.hond',
  // Veiligheid op het werk (23 November 2026; a placeholder drawing for now).
  'u.safework': 'w.hoogspanning',
  'u.weather': 'w.onweer',
};

/**
 * The same for the work-rules track (src/content/regels). One picture per unit within the track;
 * a sector's rules unit shares its picture with the language unit of that sector, and a topic the
 * two tracks share (the contract, the first day) its twin's. A Belgian unit ("r.be.loon") has its
 * Dutch twin's picture (see unitIcon).
 */
export const rulesUnitIcons: Record<string, string> = {
  'r.zoeken': 'w.vacature',
  'r.start': 'w.hallo',
  'r.afronden': 'w.klaar',
  'r.contract': 'w.contract',
  'r.stage': 'w.stage',
  'r.loon': 'w.loonstrook',
  'r.rekenen': 'w.uurloon',
  'r.tijd': 'w.werktijden',
  'r.winkel': 'w.betalen',
  'r.ziek': 'w.ziekmelden',
  'r.veilig': 'w.helm',
  'r.samen': 'i.teamwork',
  'r.rechten': 'i.rights',
  'r.geld': 'w.bankrekening',
  'r.digitaal': 'w.computer',
  'r.meedoen': 'w.stemmen',
  'r.duurzaam': 'w.prullenbak',
  'r.schrijven': 'w.mail',
  'r.loopbaan': 'w.diploma',
  'r.warehouse': 'w.doos',
  'r.build': 'w.steiger',
  'r.factory': 'w.lopendeband',
  'r.care': 'w.verpleegkundige',
  'r.horeca': 'w.pan',
  'r.clean': 'w.dweil',
  'r.kas': 'w.kas',
  'r.techniek': 'w.boor',
  'r.werkplaats': 'w.garage',
  // The six sectors of 23 November 2026: the drawing of the sector's first Taal unit.
  'r.groen': 'w.grasmaaier',
  'r.facilitair': 'w.balie',
  'r.beveiliging': 'w.slagboom',
  'r.voeding': 'w.hygienesluis',
  'r.afval': 'w.vuilniswagen',
  'r.kinderopvang': 'w.knuffel',
  'r.dieren': 'w.koe',
  'r.recreatie': 'w.attractie',
};

/** A unit's drawn icon in either track (a Belgian rules unit: its Dutch twin's), or '' (then its emoji). */
export function unitIcon(unitId: string): string {
  return unitIcons[unitId] ?? unitIcons[nlId(unitId)] ?? rulesUnitIcons[nlId(unitId)] ?? '';
}
