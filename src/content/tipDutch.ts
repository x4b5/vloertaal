import { helpParts, type HelpPart } from '../lib/helpParts';
import type { CultureTip } from './tipTypes';

/**
 * The Dutch in the "Zo werkt het hier" texts (tips, situations, answers, whys), so the phone says
 * it with its Dutch voice and not with the voice of the help language (the owner, 23 December 2026:
 * 'Your new supervisor says: "Zeg maar jij, hoor!"' was read as English). A file of its own,
 * fetched right after the tips (src/content/culture.ts): no first screen needs it. tests/tipDutch.test.ts finds what is missing here.
 */

/** Dutch only between quotes ("half", "want" and "stop" are also words of other languages). Without the end mark. */
export const DUTCH_QUOTES: readonly string[] = [
  'Achter', 'Afspraak is afspraak', 'Alles is goed', 'Bel me terug', 'Beste Karin',
  'Beste Karin, mag ik vrijdag vrij? Groet, Ali Haddad', 'Bij lijn twee', 'dank je', 'Dat is een eitje',
  'Dat is fout', 'dat lukt niet', 'De band staat stil', 'De machine lekt olie. Daarom heb ik hem uitgezet',
  'De scanner is kapot. Bij gang vier. Kun je komen', 'Dit heb ik nog niet geleerd', 'dit is te zwaar',
  'Dit kan beter', 'Doe het zo', 'Doe ik het zo goed', 'Dus eerst …, en dan', 'Dus ik moet eerst', 'Een eitje',
  'Een handje helpen', 'Een moment, ik kom zo bij u', 'Een momentje, ik vraag het na', 'Een steekje laten vallen',
  'Een tandje bijzetten', 'eet smakelijk', 'Ga naar gang zevenenveertig', 'ge', 'Geen blad voor de mond nemen',
  'Gefeliciteerd', 'Glas', 'goed', 'Goed zo', 'Goedemorgen', 'half', 'Half acht', 'Half negen',
  'Hallo, ik heb een probleem', 'Heb je de kantine al gedaan', 'Heb je de vloer al gedaan',
  'Heb je dit ook in mijn maat', 'Heb je even tijd', 'Heb je hem', 'Heb je nog vragen', 'Heet', 'Het gaat zo ook wel',
  'Het is gevaarlijk', 'Het is mij hetzelfde', 'Het kost vijfenzestig euro', 'Het loopt uit de hand', 'Hoe ging het',
  'Hoe ging het vandaag', 'hoe moet het dan', 'Hoe was je weekend', 'hoeft niet',
  'Hoi Mark, ik ben 10 minuten te laat. Sorry! Groet, Ali', 'Hoi, ik ben Mark', 'Housekeeping', 'ik',
  'Ik ben gevallen. Mijn arm doet pijn', 'Ik ben klaar', 'Ik ben later, want ik heb een lekke band',
  'Ik ga even naar het magazijn', 'Ik heb hem', 'Ik help u nu met opstaan', 'Ik kom in week 32',
  'Ik neem geen blad voor de mond', 'Ik vind het niet fijn dat', 'Ik vraag het even voor u',
  'Ik werk liever vroeg, want ik haal mijn kinderen op', 'Ik zie dat', 'Is er iets', 'ja', 'Ja, chef', 'ja, ja',
  'Ja, ja, ik snap het', 'Je', 'Je hoeft niet te tekenen', 'Je hoeft zaterdag niet te komen', 'Je mag niet tekenen',
  'Je moet tekenen', 'Jij', 'jij ook', 'klaar', 'Kun je het uitleggen', 'Kun je komen', 'Kunnen we straks praten',
  'Kunt u het ook appen', 'Kunt u Nederlands praten', 'Laat eens zien', 'Mag ik bij jullie zitten', 'Mag ik dat ook leren',
  'Mag ik een voorstel doen', 'Mag ik even nadenken', 'Mag ik hier even schoonmaken', 'Mag ik iets zeggen',
  'Mag ik mijn dienst ruilen', 'Mag ik vragen waarom', 'mag niet', 'meneer', 'Mes', 'Mevrouw is lastig',
  'Mevrouw wilde niet eten en duwde het bord weg', 'moeten', 'Morgen begin je om half negen', 'nee',
  'Nee, dat is fout. Die doos moet daar', 'Nee, dat wil ik niet', 'Niet hoeven', 'Niet mogen', 'Niet storen',
  'Niks aan de hand', 'nog niet', 'omdat', 'Pak jij even de heftruck? Het is makkelijk', 'pensioen',
  'Proeftijd: 1 maand', 'Rechtdoor, dan linksaf', 'Salaris', 'Schoonmaak', 'Snap je het', 'Sorry, ik ben er zo',
  'Sorry, ik heb een fout gemaakt', 'Sorry, sorry! Het is niet mijn schuld', 'Stop', 'Tafel zes', 'Tafel zes, nu',
  'Te gebruiken tot', 'Ten minste houdbaar tot', 'Tot en met', 'u', 'Vanaf morgen beginnen we om zeven uur',
  'vijfenveertig', 'voor akkoord', 'Voor gezien', 'Vrij op vrijdag', 'Vrij: 3-6 tot en met 5-6',
  'Vrijdag ben ik er niet', 'waarom', 'Waarom moet ik deze bril op? Ik zie niks gevaarlijks', 'wacht', 'want',
  'Was dat een grapje', 'Wat bedoel je met', 'Wat heb ik gemist', 'Wat is er', 'Wat kan ik beter doen',
  'Wat moet ik eerst doen', 'Wat vervelend voor u', 'We beginnen om half negen', 'We moeten een tandje bijzetten',
  'week 32', 'weet ik niet', 'Wil je het nog een keer laten zien', 'Wil je vroege of late diensten', 'Zand erover',
  'Zeg maar je', 'Zeg maar je, hoor', 'Zeg maar jij', 'Zeg maar jij, hoor', 'Zevenenveertig',
  'Zou je die doos daar willen zetten',
];

/** Dutch words and names wherever they stand: no word here means something in a help language. */
export const DUTCH_WORDS: readonly string[] = [
  'aangifte', 'aanmaning', 'aanvullende verzekering', 'ABVV', 'achttien', 'ACLVB', 'ACV', 'afspraken',
  'Agentschap', 'Agentschap Integratie en Inburgering', 'apotheek', 'Arbeider', 'arbeidsarts', 'Arbeidsinspectie',
  'arbeidsongevallenverzekeraar', 'arbeidsreglement', 'B-VCA', 'barema', 'bbl', 'Bediende', 'bedrijfsarts',
  'bedrijfsvoorheffing', 'Belastingdienst', 'BelastingTelefoon', 'beltegoed', 'beoordelingsgesprek', 'bepaalde tijd',
  'betalingsregeling', 'betermelden', 'bezwaar maken', 'BHV’er', 'bijstand', 'bijzonder verlof', 'bisnummer',
  'boodschap', 'borg', 'borrel', 'bouwverlof', 'bpv', 'Brutoloon', 'BSN', 'burgerservicenummer', 'calamiteitenverlof',
  'cao', 'CLB', 'CNV', 'College voor de Rechten van de Mens', 'consultatiebureau', 'contributie', 'controle',
  'controlearts', 'CVO', 'dagcontracten', 'dat lukt niet', 'De Lijn', 'Dertien', 'dertig', 'Deurwaarder', 'DigiD',
  'Dimona', 'discriminatie', 'drie', 'duaal leren', 'dubbel vakantiegeld', 'eBox', 'een', 'EHBO’er', 'eigen risico',
  'eindafrekening', 'eindejaarspremie', 'FairWork', 'FNV', 'FOD Financiën', 'fooi', 'functioneringsgesprek',
  'GBA', 'geboorteverlof', 'gedetacheerd', 'geduld', 'gelegenheidsarbeiders', 'Gemeente', 'gemeenteraad',
  'gewaarborgd loon', 'Grensoverschrijdend gedrag', 'Groeipakket', 'groepsapp', 'half acht', 'heet werk',
  'heftruckcertificaat', 'herinnering', 'herkeuring', 'het werkoverleg', 'hoogwerker', 'huisarts', 'huisartsenpost',
  'huisartsenwachtpost', 'Hulpkas', 'Huurcommissie', 'huurtoeslag', 'huurwaarborg', 'HVW', 'HZIV', 'ICT-afdeling',
  'identiteitskaart', 'IDW', 'in loondienst', 'inburgering', 'IND', 'inhouding', 'inlener', 'interimkantoor',
  'interimkantoren', 'Internationale Diplomawaardering', 'itsme', 'jaaropgave', 'Juridisch Loket', 'Justis',
  'Justitiehuis', 'Karrewiet', 'de keurder', 'de keuring', 'GrensInfoPunt', 'Maastricht', 'vastelaovend', 'keurder', 'Keuring', 'keuringsbewijs', 'keuringscentrum', 'kinderopvang',
  'klantmanager', 'klein verlet', 'kraamzorg', 'Kwart over acht', 'kwart voor acht', 'kwartsstof', 'leerplicht',
  'leerwerkbaan', 'LMRA', 'loonbrief', 'loonbrieven', 'loonheffing', 'loonheffingskorting', 'loonstrook',
  'maaltijdcheques', 'maandag', 'machtigen', 'mbo', 'meeloopdag', 'Meld Misdaad Anoniem', 'meldpunt',
  'Mijn toeslagen', 'minimumloon', 'moederschapsrust', 'mutualiteit', 'NARIC', 'NARIC-Vlaanderen',
  'Nederlandse Arbeidsinspectie', 'negen', 'negentien', 'negentig', 'Nettoloon', 'NL-Alert', 'NMBS', 'noodstop',
  'NOS Jeugdjournaal', 'nul', 'OCMW', 'onder spanning', 'ondernemingsraad', 'ontvangstbewijs', 'opendeurdag',
  'opkomstplicht', 'oproepingsbrief', 'oproepkracht', 'opzegtermijn', 'opzegvergoeding', 'ouderschapsverlof',
  'overval', 'OVpay', 'paritair comité', 'paritair comité 145', 'Pas op, glad', 'Payoke',
  'personeelsvertegenwoordiging', 'pesten', 'piep', 'POK', 'praattafel', 'praktijkopleider', 'Preventieadviseur',
  'preventieadviseur psychosociale aspecten', 'proeftijd', 're-integratietraject', 'referentie',
  'reiskostenvergoeding', 'remgeld', 'rijksregisternummer', 'RJV', 'RNI', 'roddelen', 'rondleiding', 'rooster', 'RSZ',
  'RVA', 'schijnzelfstandigheid', 'schuldhulp', 'snuffelstage', 'spuitmiddelen', 'stagebegeleider',
  'stageovereenkomst', 'startkwalificatie', 'stempas', 'studentenjob', 'stukloon', 'SVB', 'syndicale afgevaardigde',
  'taalcafé', 'Taalhuis', 'taalmaatje', 'tachtig', 'tandarts', 'tig', 'toelating', 'toeslag', 'toeslagen',
  'Toezicht op de Sociale Wetten', 'Toezicht op het Welzijn op het Werk', 'trakteren', 'twaalf', 'twee',
  'Tweede Kamer', 'tweedekansonderwijs', 'twintig', 'uitkering', 'uitpraten', 'uitstel', 'de uitvoerder', 'uitvoerder', 'uitzend-cao',
  'uitzendbeding', 'uitzendbureau', 'uitzendbureaus', 'Unia', 'uurrooster', 'UWV', 'vakantiegeld', 'vakantiekas',
  'vakbond', 'vaststellingsovereenkomst', 'VCA', 'VCA Basis', 'VDAB', 'veertien', 'veertig', 'Veilig Thuis',
  'veiligheidsblad', 'verblijfskaart', 'verhoogde tegemoetkoming', 'Verklaring Omtrent het Gedrag',
  'verlof om dwingende redenen', 'verloskundige', 'vertrouwenspersoon', 'vierenzeventig', 'vijf', 'vijfentwintig',
  'vijftien', 'vijftig', 'Vlaams Mensenrechteninstituut', 'VluchtelingenWerk', 'VOG', 'VOL-VCA',
  'volwassenenonderwijs', 'vrachtbrief', 'VRT', 'wachtdagen', 'Welzijnswet', 'werkbon', 'werkdruk', 'werkoverleg',
  'werkvergunning', 'Wet verbetering poortwachter', 'wijkagent', 'WW', 'zelfstandig', 'zelfstandige', 'zes',
  'zestien', 'zestig', 'zeven', 'zevenenveertig', 'zeventien', 'zeventig', 'Ziekenfonds', 'ziektebriefje',
  'Ziektewet', 'zorgtoeslag', 'zorgverlof', 'zorgverzekering', 'zwart', 'zzp’er',
];

/** Dutch in the text of one tip only, as elsewhere it is a word of a help language ("acht" in German, "tien" in French). */
const DUTCH_IN_TIP: Readonly<Record<string, readonly string[]>> = {
  'c.counting': ['vier', 'acht', 'tien', 'elf'],
  'c.dates': ['juni'],
  'c.illness': ['ABU', 'NBBU'],
  'c.deductions': ['polis'], // "police" in Turkish
  'c.breaking': ['aansprakelijkheidsverzekering'],
  'be.c.letters': ['CAW'],
  'be.c.housing': ['CAW'],
};

/** What else is Dutch in the text: the tip it comes from, the sentence quoted in it, more words. */
export interface DutchHints { tip?: Pick<CultureTip, 'id' | 'terms'>; said?: string; words?: readonly string[] }

/** A help-language (or English) text cut at its Dutch, for the phone's voices (src/lib/audio.ts speakHelp). */
export function cutDutch(text: string, { tip, said, words = [] }: DutchHints = {}): HelpPart[] {
  const own = tip ? [...(tip.terms ?? []), ...(DUTCH_IN_TIP[tip.id] ?? [])] : [];
  // Without its end mark: a translation may close it with another one.
  const quotes = said ? [said.replace(/[\s.!?…]+$/, ''), ...DUTCH_QUOTES] : DUTCH_QUOTES;
  return helpParts(text, [...own, ...words, ...DUTCH_WORDS], quotes);
}
