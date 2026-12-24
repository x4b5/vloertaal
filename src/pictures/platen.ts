/**
 * Depth for the flat things (the owner, 24 December 2026: "alle objecten met 3D-effect, dus niet van de platte
 * zijkant"): a phone, a sheet, a clock, a cupboard turns a little away from us and gets a side. Which shape
 * of the drawing is the slab: its place among the filled shapes, then the way the depth goes when the
 * shape is turned itself, then the pictures. A `d` in front: a deep thing (a cupboard, a building).
 */
const PLATEN: Record<string, string> = {
  '0': 'e.doelwit e.geheim e.nepnieuws e.tekstballon w.aankruisen w.account w.acht w.achterelkaar w.achttien w.afgelast w.aflopen w.afwijzing w.alles w.ankerpunt w.anoniem w.app w.april w.augustus w.avond w.bacterie w.bankafschrift w.bbl w.bedrijfsregels w.bericht w.betaaldag w.bewijs w.bijna w.binnenkort w.bliksem w.boek w.bonnetje w.brandslang w.broek w.bruto w.buiten w.certificaat w.checklist w.cijfer w.controleren w.dag w.datum w.december w.dertien w.dertig w.doorgaan w.drie w.duizend w.een w.elf w.elkedag w.energierekening w.euro w.februari w.feestdag w.film w.formulier w.fout w.fulltime w.gasleiding w.gebeld w.gebruikersnaam w.gecontroleerd w.gegevens w.gemisteoproep w.gisteren w.goedkoop w.halvedagen w.handleiding w.handtekening w.heftruckcertificaat w.hemd w.hemelvaartsdag w.hittegolf w.honderd w.hoofdletters w.huisnummer w.inbraak w.inhouding w.inlogcode w.inspectie w.instructie w.inzoomen w.jaaropgave w.januari w.juli w.juni w.kalk w.kamer w.kamerlijst w.kentekenplaat w.kilometerstand w.kl.maan w.kwartaal w.laatstewerkdag w.latedienst w.lijst w.loonstrook w.lotnummer w.luchten w.maand w.maandag w.maart w.mei w.meldpunt w.messenhouder w.middag w.millimeter w.moeten w.morgen w.morgenvroeg w.naambordje w.nacht w.nachtdienst w.nachtslot w.nalezen w.navigatie w.navragen w.negen w.negentien w.negentig w.nietstoren w.noodknop w.november w.nummer w.ochtend w.oktober w.omvormer w.onbekend w.onderwerp w.ontruimingsplan w.ontvangst w.ophaaldag w.order w.oudennieuw w.overmorgen w.overslaan w.parkeren w.parttime w.plan w.plattegrond w.postcode w.proefdag w.raam w.ramadan w.reageren w.route w.ruitenwisser w.scheur w.screenshot w.seizoen w.september w.servet w.shirt w.slaapzak w.sleutelkluis w.sms w.soms w.sticker w.stroomuitval w.tekening w.termijn w.terugbellen w.thermostaat w.tien w.totaal w.totenmet w.trui w.twaalf w.twee w.twintig w.uitschrijven w.urenlijst w.urinoir w.vaak w.vakantiedagen w.vakje w.vastelasten w.veertien w.veertig w.veiligheidsblad w.ventilatiebox w.ventilator w.verbeteren w.verbruik w.verjaardagskalender w.verkiezing w.verlengen w.verplichtveld w.vertaalapp w.vertaling w.verzetten w.vier w.vierenzeventig w.vijf w.vijftien w.vijftig w.vog w.voicemail w.volgendemaand w.volgendeweek w.vorigeweek w.vrachtbrief w.vreemdvoorwerp w.vrijedag w.vroegedienst w.vuil w.waarschuwingslampje w.wachtdag w.wachtlijst w.wachtwoord w.week w.weekenddienst w.weerapp w.werkvergunningveilig w.wijziging w.zaagbroek w.zaterdag w.zes w.zestien w.zestig w.zeven w.zevenenveertig w.zeventien w.zeventig w.zorgplan zg.waagt',
  '1': 'e.halfacht e.hengel e.kompas e.regelboek e.rekenmachine e.wijziging w.achterdeur w.activeringscode w.ai w.allergenenlijst w.band w.beltegoed w.berichtenbox w.betalen w.bijhouden w.bijzonderheid w.branddeur w.brief w.brutoloon w.bungalow w.deurklink w.digid w.halfacht w.hesje w.hulp w.kamernummer w.kapot w.kl.muur w.klokrond w.kwartover w.kwartvoor w.kwijt w.leerdoel w.lek w.lekkeband w.logboek w.mail w.menu w.nieuwsbrief w.openstaan w.opgeruimd w.overuren w.piep w.plaatje w.planning w.posten w.postkamer w.powerbank w.reisplanner w.rem w.remvloeistof w.rolluik w.stempas w.stroom w.tanken w.thermokleding w.tijdstip w.toegang w.uitverkocht w.uurloon w.verlof w.versturen w.vertraging w.vochtlijst w.werkbon w.werktelefoon w.werktijden w.wielbout zg.oefening',
  '2': 'e.hangslot w.abonnement w.airco w.alarmlabel w.bandenprofiel w.brandbaar w.chatbot w.dockdeur w.duren w.filmpje w.huisregels w.inladen w.inloggen w.installeren w.kerntemperatuur w.nlalert w.onlinezetten w.opladen w.opslot w.post w.schakelaar w.stopcontact w.tegellijm w.telefoonnummer w.thermometer w.tht w.uitloggen w.uitnodiging w.update w.uren w.ventilatie w.virus w.waar w.waterdruk w.weerbericht w.werktijd w.wissen w.zonnebrand',
  '3': 'w.alarmmelding w.echo w.gevarendriehoek w.halfuur w.jerrycan w.kl.deur w.kwartier w.lagenmaatlat w.meterkast w.multimeter w.parlement w.sollicitatiebrief w.spiegel w.straatnaam w.telefoon w.uur w.vangplaat w.vleeszaag w.werkkleding',
  '4': 'w.alarmlichten w.babyfoon w.beeldscherm w.computer w.kl.pak w.klok w.minuut w.scanner w.scherm w.systeem w.tas w.waterfles w.werkinstructie w.winterjas',
  '5': 'w.bestand w.camerabeelden w.labjas w.laskap w.pinapparaat w.spuitmiddelen w.vuilniszak w.whiteboard zg.batterij',
  '6': 'w.concentraat w.diagnosecomputer w.jas w.wekker',
  '7': 'w.portofoon w.volcontinu',
  '8': 'w.opnieuw w.wijzigen w.zorgdossier',
  '9': 'e.brievenbus w.meterstand',
  '10': 'w.sluitingstijd zg.tijdgeld',
  '11': 'w.loon',
  '12': 'w.tijdslot',
  '13': 'w.gas',
  '15': 'w.delen',
  '19': 'w.kas',
  '21': 'w.voorschot',
  'd2': 'be.w.basisschool e.aktetas w.adres w.basisschool w.bewaren w.compleet w.cvketel w.droger w.kerk w.kl.zaak w.kneedmachine w.koelvak w.koffieautomaat w.leverancier w.magazijn w.muziek w.oplegger w.stoplicht w.vaatwasser w.vestiging w.wasmachine w.ziekenhuis zg.temooi',
  '0,0.99,-0.32': 'be.w.doorbetalen w.aanmaning w.boete w.herkansing w.notitieboekje w.verdacht',
  'd6': 'e.fabriek w.huisartsenpost w.kluis w.smeltoven w.taalschool',
  '1,1.01,-0.25': 'e.kaartje',
  'd5': 'e.koffer w.accu w.benzine w.verwarming w.zwaar',
  '0,0.98,-0.34': 'w.advertentie w.picklijst',
  'd3': 'w.aed w.deur w.huisvesting w.kast w.laadpaal w.postvak w.radio w.school w.vulopening',
  '0,1.01,-0.25': 'w.afvalpas w.bankrekening w.kaartje w.klantenkaart',
  'd1': 'w.appartement w.bibliotheek w.kluisje w.koelcel w.lift w.minibar w.sanitairgebouw w.schap w.supermarkt w.verdieping w.vriescel w.winkel w.zekering',
  'd0': 'w.automatisch w.brandmeldcentrale w.prikklok w.sleutelkast',
  '0,0.6,-0.17': 'w.bankpas',
  '0,1.01,-0.45': 'w.bedrag',
  '0,0.98,-0.35': 'w.bezoekerspasje w.boodschappenlijstje w.ontvangstbewijs w.recept zg.zwartwit',
  '0,0.92,-0.49': 'w.bijlage w.contract w.lening',
  'd4': 'w.camera w.caravan w.ehbodoos w.keet w.kilo w.oven w.veiligheidskast',
  '0,1,-0.28': 'w.envelop w.roosterapp w.zorgverzekering',
  '0,0.86,-0.58': 'w.foto',
  '3,0.76,-0.34': 'w.foutmelding',
  'd11': 'w.gemeente',
  'd13': 'w.gereedschap',
  'd3,0.86,-0.38': 'w.gewicht',
  '0,1.02,-0.18': 'w.gratis w.medicijn',
  '1,1,-0.28': 'w.handzaag w.korting',
  '3,0.91,-0.5': 'w.herinnering',
  '0,0.97,-0.37': 'w.huurcontract w.urenbriefje w.vacature',
  'd19': 'w.keuken',
  '1,0.84,-0.61': 'w.kl.duur',
  'd21': 'w.kleurcode',
  'd8': 'w.leerbedrijf',
  'd88': 'w.linnenkamer',
  'd7': 'w.machine w.storing',
  'd14': 'w.pantry',
  '0,0.9,-0.29': 'w.paspoort',
  '1,0.58,-0.86': 'w.prijskaartje',
  '0,0.91,-0.5': 'w.rapport',
  '1,0.88,-0.55': 'w.rekening',
  'd12': 'w.salaris',
  '1,0.9,-0.52': 'w.schoolapp',
  'd10': 'w.station',
  '0,1.08,-0.48': 'w.tegelkruisje',
  '0,0.99,-0.3': 'w.tegoedbon',
  '0,0.9,-0.52': 'w.verslag',
  '1,0.92,-0.49': 'w.werkorder',
};

export interface Plaat {
  /** Place of the slab among the filled shapes of the drawing. */
  n: number;
  /** One step of depth, in the slab's own coordinates. */
  dx: number;
  dy: number;
  diep: boolean;
}
export const platen = new Map<string, Plaat>();
for (const [k, ids] of Object.entries(PLATEN)) {
  const [n, dx = 0.95, dy = -0.42] = k.replace('d', '').split(',').map(Number);
  for (const id of ids.split(' ')) platen.set(id, { n, dx, dy, diep: k[0] === 'd' });
}
