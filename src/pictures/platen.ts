/**
 * Depth for the flat things (the owner, 24 December 2026: "alle objecten met 3D-effect, dus niet van de platte
 * zijkant"): a phone, a sheet, a clock, a cupboard turns a little away from us and gets a side. Which shape
 * of the drawing is the slab: its place among the filled shapes, then the way the depth goes when the
 * shape is turned itself, then the pictures. A `d` in front: a deep thing (a cupboard, a building).
 */
const PLATEN: Record<string, string> = {
  '0': 'w.afgelast w.aflopen w.anoniem w.bruto w.doorgaan w.inhouding w.loonstrook w.meldpunt w.navragen w.nummer w.totaal w.uitschrijven w.verkiezing w.vrijedag w.wachtdag w.wachtwoord w.weekenddienst',
  '1': 'w.beltegoed w.betalen w.brief w.brutoloon w.klokrond w.kwijt w.piep w.posten w.powerbank w.stempas w.stroom w.toegang w.uurloon w.verlof w.versturen',
  '2': 'e.hangslot w.abonnement w.airco w.onlinezetten w.opladen w.opslot w.post w.thermometer w.wissen w.zonnebrand',
  '3': 'e.nepnieuws w.aankruisen w.account w.bbl w.betaaldag w.binnenkort w.bonnetje w.buiten w.certificaat w.cijfer w.elkedag w.feestdag w.formulier w.fout w.fulltime w.gasleiding w.gebruikersnaam w.gegevens w.gisteren w.halvedagen w.handtekening w.heftruckcertificaat w.hittegolf w.hoofdletters w.instructie w.kamer w.kwartaal w.laatstewerkdag w.lotnummer w.luchten w.maand w.maandag w.messenhouder w.middag w.morgen w.morgenvroeg w.multimeter w.nalezen w.ochtend w.onderwerp w.ophaaldag w.order w.parttime w.postcode w.proefdag w.raam w.route w.seizoen w.sleutelkluis w.sollicitatiebrief w.soms w.spiegel w.straatnaam w.termijn w.totenmet w.uur w.vaak w.vakantiedagen w.vangplaat w.vastelasten w.veiligheidsblad w.verbeteren w.verlengen w.verplichtveld w.vertaling w.verzetten w.volgendeweek w.vorigeweek w.vuil w.week w.zaterdag',
  '4': 'e.regelboek w.achterelkaar w.datum w.inlogcode w.jaaropgave w.klok w.overmorgen w.overslaan w.plattegrond w.remvloeistof w.rolluik w.scanner w.tanken w.vakje w.vog w.wijziging w.zorgplan',
  '5': 'e.wijziging w.duren w.huisregels w.inladen w.schakelaar w.stopcontact',
  '6': 'w.diagnosecomputer w.kl.deur w.wekker',
  '7': 'e.doelwit e.geheim e.tekstballon w.acht w.achttien w.alarmlichten w.alles w.ankerpunt w.april w.augustus w.avond w.babyfoon w.bacterie w.bedrijfsregels w.bericht w.bliksem w.boek w.brandslang w.broek w.dag w.drie w.duizend w.een w.elf w.energierekening w.film w.gebeld w.gemisteoproep w.handleiding w.hemd w.hemelvaartsdag w.honderd w.huisnummer w.inbraak w.inspectie w.januari w.juli w.juni w.kalk w.kamerlijst w.kentekenplaat w.kilometerstand w.kl.maan w.latedienst w.lijst w.maart w.mei w.naambordje w.nacht w.nachtdienst w.nachtslot w.navigatie w.negen w.negentien w.negentig w.nietstoren w.noodknop w.november w.oktober w.omvormer w.onbekend w.ontruimingsplan w.ontvangst w.oudennieuw w.parkeren w.plan w.ramadan w.reageren w.ruitenwisser w.scheur w.september w.servet w.shirt w.slaapzak w.sticker w.stroomuitval w.tekening w.terugbellen w.tien w.trui w.twaalf w.twee w.twintig w.urinoir w.veertien w.veertig w.ventilatiebox w.verbruik w.verjaardagskalender w.vier w.vierenzeventig w.vijf w.vijftien w.vijftig w.voicemail w.volgendemaand w.vreemdvoorwerp w.waarschuwingslampje w.wachtlijst w.waterfles w.weerapp w.zaagbroek w.zes w.zestien w.zestig w.zeven w.zevenenveertig w.zeventien w.zeventig',
  '8': 'e.halfacht e.hengel e.kompas w.achterdeur w.ai w.allergenenlijst w.app w.band w.berichtenbox w.bewijs w.bijhouden w.bijna w.bijzonderheid w.branddeur w.bungalow w.checklist w.controleren w.december w.deurklink w.digid w.februari w.gecontroleerd w.goedkoop w.halfacht w.hesje w.hulp w.inzoomen w.kamernummer w.kapot w.kl.muur w.kwartover w.kwartvoor w.labjas w.leerdoel w.lek w.lekkeband w.logboek w.mail w.menu w.millimeter w.moeten w.nieuwsbrief w.openstaan w.opgeruimd w.overuren w.plaatje w.planning w.postkamer w.reisplanner w.rem w.screenshot w.sms w.spuitmiddelen w.thermokleding w.thermostaat w.tijdstip w.uitverkocht w.urenlijst w.ventilator w.vertaalapp w.vertraging w.vochtlijst w.vrachtbrief w.vroegedienst w.werkbon w.werktelefoon w.werktijden w.werkvergunningveilig w.wielbout w.wijzigen zg.oefening zg.waagt',
  '9': 'e.brievenbus e.rekenmachine w.activeringscode w.alarmlabel w.bandenprofiel w.bankafschrift w.brandbaar w.chatbot w.dertien w.dertig w.dockdeur w.filmpje w.inloggen w.installeren w.kerntemperatuur w.nlalert w.tegellijm w.telefoonnummer w.tht w.uitloggen w.uitnodiging w.uren w.ventilatie w.virus w.waar w.waterdruk w.weerbericht w.werktijd',
  '10': 'w.alarmmelding w.echo w.euro w.gevarendriehoek w.halfuur w.jerrycan w.kwartier w.lagenmaatlat w.meterkast w.parlement w.sluitingstijd w.update w.vleeszaag w.werkkleding zg.tijdgeld',
  '11': 'w.beeldscherm w.computer w.kl.pak w.loon w.minuut w.scherm w.systeem w.tas w.telefoon w.werkinstructie w.winterjas',
  '12': 'w.bestand w.laskap w.pinapparaat w.tijdslot w.vuilniszak w.whiteboard zg.batterij',
  '13': 'w.camerabeelden w.concentraat w.jas',
  '14': 'w.portofoon w.volcontinu',
  '15': 'w.delen w.opnieuw w.zorgdossier',
  '16': 'w.meterstand',
  '20': 'w.gas',
  '21': 'w.voorschot',
  '26': 'w.kas',
  'd2': 'be.w.basisschool w.adres w.basisschool w.bewaren w.kerk w.leverancier w.muziek w.vaatwasser w.vestiging zg.temooi',
  '3,0.99,-0.32': 'be.w.doorbetalen w.aanmaning w.boete w.herkansing w.verdacht',
  'd15': 'e.aktetas w.compleet w.cvketel w.droger w.kl.zaak w.kneedmachine w.koelvak w.koffieautomaat w.magazijn w.oplegger w.stoplicht w.wasmachine w.ziekenhuis',
  'd6': 'e.fabriek w.taalschool',
  '8,1.01,-0.25': 'e.kaartje',
  'd18': 'e.koffer w.accu',
  '0,0.98,-0.34': 'w.advertentie',
  'd16': 'w.aed w.kast w.postvak w.radio w.school',
  '7,1.01,-0.25': 'w.afvalpas w.bankrekening',
  '2,0.98,-0.35': 'w.afwijzing',
  'd14': 'w.appartement w.bibliotheek w.kluisje w.koelcel w.lift w.minibar w.pantry w.sanitairgebouw w.schap w.sleutelkast w.supermarkt w.verdieping w.vriescel w.winkel w.zekering',
  'd0': 'w.automatisch',
  '7,0.6,-0.17': 'w.bankpas',
  '0,1.01,-0.45': 'w.bedrag',
  'd5': 'w.benzine w.verwarming w.zwaar',
  '3,0.98,-0.35': 'w.bezoekerspasje w.ontvangstbewijs',
  '3,0.92,-0.49': 'w.bijlage',
  '8,0.98,-0.35': 'w.boodschappenlijstje',
  'd13': 'w.brandmeldcentrale w.gereedschap w.prikklok',
  'd17': 'w.camera w.ehbodoos w.keet w.kilo w.oven w.veiligheidskast',
  'd4': 'w.caravan',
  '2,0.92,-0.49': 'w.contract',
  'd3': 'w.deur w.huisvesting w.laadpaal w.vulopening',
  '3,1,-0.28': 'w.envelop',
  '4,0.86,-0.58': 'w.foto',
  '3,0.76,-0.34': 'w.foutmelding',
  'd11': 'w.gemeente',
  'd16,0.86,-0.38': 'w.gewicht',
  '7,1.02,-0.18': 'w.gratis w.medicijn',
  '1,1,-0.28': 'w.handzaag w.korting',
  '3,0.91,-0.5': 'w.herinnering',
  'd19': 'w.huisartsenpost w.keuken w.kluis w.smeltoven',
  '0,0.97,-0.37': 'w.huurcontract w.vacature',
  '3,1.01,-0.25': 'w.kaartje',
  '1,0.84,-0.61': 'w.kl.duur',
  '0,1.01,-0.25': 'w.klantenkaart',
  'd21': 'w.kleurcode w.leerbedrijf',
  '4,0.92,-0.49': 'w.lening',
  'd101': 'w.linnenkamer',
  'd20': 'w.machine w.storing',
  '0,0.99,-0.32': 'w.notitieboekje',
  '4,0.9,-0.29': 'w.paspoort',
  '7,0.98,-0.34': 'w.picklijst',
  '8,0.58,-0.86': 'w.prijskaartje',
  '7,0.91,-0.5': 'w.rapport',
  '4,0.98,-0.35': 'w.recept',
  '8,0.88,-0.55': 'w.rekening',
  '0,1,-0.28': 'w.roosterapp',
  'd12': 'w.salaris',
  '8,0.9,-0.52': 'w.schoolapp',
  'd10': 'w.station',
  '7,1.08,-0.48': 'w.tegelkruisje',
  '8,0.99,-0.3': 'w.tegoedbon',
  '2,0.97,-0.37': 'w.urenbriefje',
  '3,0.9,-0.52': 'w.verslag',
  '10,0.92,-0.49': 'w.werkorder',
  '4,1,-0.28': 'w.zorgverzekering',
  '7,0.98,-0.35': 'zg.zwartwit',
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
