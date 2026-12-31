import { allMatches } from './matches';

/**
 * Display helpers for Dutch words. Dutch glues words together (veiligheids|schoenen), and on a
 * 320–360 px phone such a compound in a big font is wider than its bubble. Browsers only
 * hyphenate Dutch where they ship a dictionary, so the course's long compounds get a soft
 * hyphen at their seam; anything else falls back to `overflow-wrap: anywhere` in CSS.
 * Only for showing text: speech and answer checking keep using the plain string.
 */
const SEAMS: [whole: string, at: number | number[]][] = [
  ['veiligheidsschoenen', 11],
  ['veiligheidsbril', 11],
  ['leidinggevende', 7],
  ['linkerachterlamp', [6, 12]],
  ['handschoenen', 4],
  ['snijhandschoen', [4, 8]],
  ['snijhandschoenen', [4, 8]],
  ['goedemorgen', 5],
  ['nooduitgang', 4],
  ['werkkleding', 4],
  ['samenwerken', 5],
  ['overwerken', 4],
  ['vertrouwenspersoon', [3, 11]],
  ['arbeidsinspectie', 7],
  ['huisartsenpost', 10],
  ['discriminatie', 6],
  // Every other word of 14 letters or more in the course (tests/dutchBreak.test.ts finds new ones).
  ['houdbaarheidsdatum', [4, 13]],
  ['beschermingsmiddelen', 12],
  ['reiskostenvergoeding', [4, 10]],
  ['sollicitatiegesprek', 12],
  ['heftruckcertificaat', 8],
  ['calamiteitenverlof', [6, 12]],
  ['schoonmaakmiddelen', [6, 10]],
  ['schoonmaakmiddel', 10],
  ['identiteitsbewijs', 11],
  ['zorgverzekering', 4],
  ['aansprakelijkheidsverzekering', [13, 18]],
  ['belastingdienst', 9],
  ['verpleegkundige', 8],
  ['bedrijfsleider', 8],
  ['valbeveiliging', 3],
  ['ouderschapsverlof', 11],
  ['telefoonnummer', 7],
  ['werkvergunning', 4],
  ['eindafrekening', 4],
  ['gehoorbescherming', 6],
  ['praktijkopleider', 8],
  ['stagebegeleider', 5],
  ['startkwalificatie', 5],
  ['gebruikersnaam', 10],
  // Numbers and the fire alarm (l.counting, l.alarm, 4 November 2026).
  ['zevenenveertig', 7],
  ['vierenzeventig', 6],
  ['verzamelplaats', 8],
  // Tegels, stuc en verf (u.afbouw, 20 November 2026): the tiler's and plasterer's compounds, shown
  // big on a word card.
  ['tegelsnijder', 5],
  ['tegelkruisje', 5],
  ['tegelkruisjes', 5],
  ['hoekprofiel', 4],
  ['sponsspaan', 5],
  ['oplegspaan', 5],
  // Metselen, hout en vastmaken and the shapes of Rekenen (20 November 2026).
  ['schroevendraaier', 9],
  ['kruisschroevendraaier', [5, 14]],
  ['timmermanshamer', 10],
  ['parallellogram', 10],
  ['metseltroffel', 6],
  ['lagenmaatlat', [5, 9]],
  ['inbussleutel', 5],
  ['strijkvaatje', 6],
  ['schuurpapier', 6],
  // Machines en gereedschap (21 November 2026).
  ['bedieningspaneel', 10],
  ['persluchtpistool', [4, 9]],
  // Elektra, leidingen en metaal (21 November 2026).
  ['spanningzoeker', 8],
  ['kolomboormachine', [5, 9]],
  // Assemblage en montage (21 November 2026).
  ['werkinstructie', 4],
  ['schroefmachine', 7],
  ['goedkeursticker', 8],
  // Kweken, sorteren en de kas and Banden, olie en remmen (22 November 2026).
  ['sorteermachine', 7],
  ['ontsmettingsmat', [3, 12]],
  ['bandenspanningsmeter', [6, 15]],
  ['slagmoersleutel', [4, 8]],
  ['bandenwisselaar', 6],
  ['diagnosecomputer', 8],
  ['waarschuwingslampje', [4, 13]],
  // Groen and Facilitair (23 November 2026).
  ['onkruidbrander', 7],
  ['bezoekerspasje', 9],
  ['koffieautomaat', 6],
  ['gereedschapskist', [6, 12]],
  // Beveiliging, Voedingsindustrie, Afval en recycling and Kinderopvang (23 November 2026).
  ['bewegingsmelder', 9],
  ['brandmeldcentrale', 9],
  ['ontruimingsplan', 11],
  ['winkeldiefstal', 6],
  ['detectiepoortje', 8],
  ['kruisbesmetting', 5],
  ['metaaldetector', 6],
  ['kerntemperatuur', 4],
  ['prikthermometer', 4],
  ['kwaliteitsdienst', 10],
  ['achteruitrijden', 9],
  ['gevarensymbool', 7],
  ['vierogenprincipe', [4, 8]],
  // The five units of 23 November 2026 (Schoonmaak, Horeca, Zorg, Winkel, uitzendwerk).
  ['schrobzuigmachine', [6, 10]],
  ['veiligheidsblad', 11],
  ['lichtschakelaar', 5],
  ['allergenenlijst', 10],
  ['wijkverpleegkundige', [4, 12]],
  ['personeelsaankoop', 10],
  ['tassencontrole', 6],
  ['kassamedewerker', [5, 9]],
  ['bedrijfsregels', 8],
  ['contactpersoon', 7],
  // The basis units at four lessons (23 November 2026).
  ['sollicitatiebrief', 12],
  ['personeelsnummer', 10],
  ['verblijfsvergunning', 9],
  ['schadevergoeding', 6],
  ['vrijwilligerswerk', [4, 13]],
  ['bedrijfsongeval', 8],
  ['stagevergoeding', 5],
  ['geboorteverlof', 8],
  // Dieren (4 December 2026).
  ['bedrijfskleding', 8],
  // Hotel en recreatie (4 December 2026).
  ['sanitairgebouw', 8],
  ['ontmoetingspunt', [3, 11]],
  // The four new lessons of 27 November 2026.
  ['functioneringsgesprek', 14],
  ['beoordelingsgesprek', 12],
  // The eight new lessons of 26 November 2026.
  ['ondernemingsraad', [5, 12]],
  ['loonsverhoging', 5],
  ['betalingsregeling', 9],
  ['belastingtelefoon', 9],
  ['armbeschermers', 3],
  // Veiligheid op het werk and the VOG lesson (23 November 2026).
  ['personenregister', 8],
  ['beveiligerspas', 11],
  // Operator in de procesindustrie (u.process, 23 November 2026).
  ['controlekamer', 8],
  ['alarmmelding', 5],
  ['onderhoudsmonteur', 10],
  ['explosiegevaar', 9],
  ['hittekleding', 5],
  ['stoomleiding', 5],
  // "Je laatste werkdag" (l.lastday, 4 December 2026).
  ['ontvangstbewijs', 8],
  // 4 December 2026 (the mobile check): 13 letters, too wide for the speech bubble at 360 px.
  ['armbeschermer', 3],
  ['camerabeelden', 6],
  ['geboortedatum', 8],
  ['schoonmaakkar', 10],
  ['warmhoudlamp', [4, 8]],
  ['waterpomptang', [5, 9]],
  ['schoongemaakt', 6],
  // At 320 px (the mobile check, 4 December 2026): 11 to 13 letters, too wide for the speech bubble.
  ['adrenalinepen', 10],
  ['broodtrommel', 5],
  ['burgemeester', 5],
  ['gemeenteraad', 8],
  ['handtekening', 4],
  ['heggenschaar', 6],
  ['hogedrukspuit', 8],
  ['kentekenplaat', 8],
  ['kinderopvang', 6],
  ['klantgegevens', 5],
  ['laarzenwasser', 7],
  ['mangatwacht', 6],
  ['mensenhandel', 6],
  ['momentsleutel', 6],
  ['onderdelenbak', 10],
  ['onderdelenkar', 10],
  ['parkeerplaats', 7],
  ['ploegendienst', 7],
  ['popnageltang', 8],
  ['samenwerking', 5],
  ['spuitmiddelen', 5],
  ['streepjescode', 9],
  ['thermokleding', 6],
  ['tomatenschaar', 7],
  ['tussenpersoon', 6],
  ['vaardigheden', 7],
  ['verloopdatum', 7],
  ['werkzoekende', 4],
  ['zomervakantie', 5],
  ['schoolvakantie', 6],
  ['hemelvaartsdag', 11],
  ['bevrijdingsdag', 11],
  ['verjaardagskalender', 11],
  ['leerbaarheidstoets', 13],
  ['werkervaringsplek', 13],
  ['proefplaatsing', 5],
  // Daily life (23 December 2026).
  ['woningzoekende', 6],
  ['boodschappenlijstje', 12],
  ['zelfscankassa', [4, 8]],
  ['doktersassistente', 7],
  ['consultatiebureau', 11],
  ['woningcorporatie', 6],
  ['servicekosten', 7],
  ['huurcommissie', 4],
  ['huurverhoging', 4],
  ['energierekening', 7],
  ['energiecontract', 7],
  ['termijnbedrag', 7],
  ['activeringscode', 11],
  ['berichtenbox', 8],
  ['kinderbijslag', 6],
  ['kinderopvangtoeslag', [6, 12]],
  ['maatschappelijk', 7],
  ['stroomuitval', 6],
  ['zwangerschap', 7],
  ['verloskundige', 5],
  ['pijnstiller', 4],
  ['bezichtiging', 5],
  ['overstroming', 4],
  ['binnenblijven', 6],
  ['doorverbinden', 4],
  ['gecontroleerd', 8],
  ['aanspreekpunt', 9],
  ['alarmnummer', 5],
  ['bandenprofiel', 6],
  ['gelaatsscherm', 7],
  ['intakegesprek', 6],
  ['kamernummer', 5],
  ['uitzendbeding', 7],
  ['hoogspanning', 4],
  ['onderhandelen', 5],
  ['schoonmaken', 6],
  ['spanningsloos', 9],
  ['tandenpoetsen', 6],
  // In the colleague's chat line at 320 px (4 December 2026): 10 to 13 letters.
  ['beschadiging', 8],
  ['binnenkomen', 6],
  ['boodschappen', 4],
  ['gereedschap', 6],
  ['gereserveerd', 7],
  ['goedgekeurd', 4],
  ['huurcontract', 4],
  ['klantenkaart', 7],
  ['opgeschreven', 4],
  ['oproepkracht', 6],
  ['opzegtermijn', 5],
  ['overschoenen', 4],
  ['prullenbakken', 7],
  ['schroefdraad', 7],
  ['teflontape', 6],
  ['temperaturen', 7],
  ['terugbrengen', 5],
  ['uitzendbureau', 7],
  ['vakantiedagen', 8],
  ['vergaderzaal', 8],
  ['winterbanden', 6],
  ['weekenddiensten', 7],
  ['seizoenswerker', 8],
  ['kniebeschermers', 4],
  // Op de vrachtwagen (19 December 2026).
  ['chauffeurskaart', 10],
  ['gevarendriehoek', 7],
  ['nachtdiensten', 5],
  ['nachtdienst', 5],
  ['goedemiddag', 5],
  ['goedenavond', 6],
  // Bij de klant: verwarming en zonnepanelen and Elektrisch, APK en de fiets (6 December 2026).
  ['waarschuwingsbord', 13],
  ['isolatiehandschoenen', [8, 12]],
  ['kilometerstand', 9],
  ['beschermhoezen', 8],
  // Ontvangst, bakken en vlees and Voorraad, retouren en de koelcel (6 December 2026).
  ['maliënhandschoen', 6],
  ['veiligheidskast', 11],
  ['inventarisatie', 9],
];

export const SHY = '\u00ad';

/** The long compounds that get a soft hyphen (lower case). */
export const SEAM_WORDS: readonly string[] = SEAMS.map(([whole]) => whole);

/**
 * The text with a soft hyphen in the seam(s) of every long compound it contains. Display only:
 * the letters stay the same (plain(breakable(x)) === x), and speech and answer checking keep
 * using the plain string.
 */
export function breakable(nl: string): string {
  return nl.replace(/\p{L}{10,}/gu, (token) => {
    const seam = SEAMS.find(([whole]) => whole === token.toLowerCase());
    if (!seam) return token;
    const cuts = typeof seam[1] === 'number' ? [seam[1]] : seam[1];
    let out = '';
    let from = 0;
    for (const at of cuts) { out += token.slice(from, at) + SHY; from = at; }
    return out + token.slice(from);
  });
}

/** The text without soft hyphens (what was shown, back to what is said and checked). */
export const plain = (text: string): string => text.replace(/\u00ad/g, '');

const OPEN_Q = '«„“"\'‘‹';
const CLOSE_Q = '»”“"\'’›';

/**
 * A situation's text split around the Dutch sentence quoted in it, so the Dutch is shown once
 * (with its speaker) in its own place: 'Przełożony mówi: „Morgen begin je om half negen.” O
 * której …?' gives before 'Przełożony mówi:' and after 'O której …?'. The quote marks go with
 * the Dutch (its own line marks it out). Null when the text does not quote the sentence as it is.
 */
export function splitQuote(text: string, nl: string): { before: string; after: string } | null {
  const bare = nl.replace(/[.!?…]+$/u, '');
  let at = text.indexOf(nl);
  let end = at + nl.length;
  if (at < 0) {
    at = text.indexOf(bare);
    if (at < 0 || !bare) return null;
    end = at + bare.length;
    // The translation may end the quote with other punctuation ("…negen”." or "…negen!»").
    while (end < text.length && /[.!?…]/u.test(text[end])) end++;
  }
  if (at > 0 && OPEN_Q.includes(text[at - 1])) at--;
  if (end < text.length && CLOSE_Q.includes(text[end])) end++;
  const before = text.slice(0, at).trim();
  const after = text.slice(end).replace(/^[\s.,;:،]+/u, '').trim();
  return { before, after };
}

/** Size class for a Dutch word shown big, by its longest word: len-m from 10 letters, len-l from 14. */
export function wordSize(nl: string): string {
  const longest = Math.max(...nl.split(/\s+/).map((t) => t.length));
  return longest > 13 ? 'len-l' : longest > 9 ? 'len-m' : '';
}

/**
 * A text's sentences, in every help language. One ends with . ! ? … (also the Arabic ؟ and the
 * Ethiopic ። ፧ ፨, which always end one) and a space, and the next one does not start with a small
 * letter. Not where the dot is an abbreviation's ("np. w pracy", "напр. так", "bv. een", "z. B.
 * Lebensmittel", "Nr. 5", "(np. FNV)" go on in the same sentence), nor in a German date ("am 1.
 * Mai"). In a script without capitals (Arabic, Persian, Dari, Tigrinya) the next word's case says
 * nothing: after a word in that script, a stop ends the sentence even before a small Latin word
 * ("… الآن. cao …"). A sentence may also end in a bracket ("… apply.) Do not …") or, before a
 * capital or a Spanish ¿ ¡, a closing quote ("… eerst …?" This …", «Hola.» ¿Qué …?, French « Bon. »
 * Puis …): a quoted Dutch phrase inside a sentence ("Say «Gefeliciteerd!» to …", and in Tigrinya or
 * Persian the verb after it: «Dit kan beter.» ትብል።) does not end it. tests/sentences.test.ts has
 * examples in every script.
 */
/*
 * The places between sentences: a run of white space, by what comes just before it and just after.
 * Written without lookbehind, which iOS before 16.4 cannot make: the text before
 * the run is tested with patterns that end in $ instead (tests/oldPhones.test.ts has the same
 * rules as one regex with lookbehind, and checks this gives the same).
 */
const SPACE_RUN = /\s+/gu;
/** The Ethiopic and Arabic stops always end a sentence ("… rijksoverheid.nl። cao …"). */
const AFTER_STOP_ALWAYS = /[؟።፧፨]$/u;
/** . ! ? … end one when the next does not start with a small letter, */
const AFTER_STOP = /[.!?…]$/u;
/**
 * What may stand before an abbreviation: not a letter, and not a hyphen or an apostrophe either
 * (the Romanian article of "BSN-ul." or "cao-ul." is no abbreviation "ul.").
 */
const WORD_START = "[^\\p{L}\\-‐'’]";
/**
 * unless the dot is an abbreviation's: one of these (written so, capitals as here), or two single
 * letters ("z.B.", "z. B.", "d. h.", "u. a.", "т. е.", "e.g.").
 */
const ABBREVIATIONS = [
  'np', 'bv', 'vb', 'vs', 'ca', 'bijv', 'örn', 'напр', 'т\\.е', 'e\\.g', 'i\\.e', 'z\\.B', 'd\\.h',
  'bzw', 'ggf', 'evtl', 'inkl', 'vgl', 'Nr', 'nr', 'tzn', 'tj', 'm\\.in', 'ul', 'godz', 'bkz',
  'ex', 'ej', 'Dr', 'Mr', 'Mrs', 'Ms', 'Sr', 'Sra', 'Srta', 'Dra', 'Hr', 'Prof', 'approx', 'incl',
  'т\\. ?нар', 'ул', 'вул', 'бул', '\\p{L}\\. ?\\p{L}',
];
const AFTER_ABBREVIATION = new RegExp(`(?:^|${WORD_START})(?:${ABBREVIATIONS.join('|')})\\.$`, 'u');
/** Abbreviations that are one before a number only ("Nr. 5", "ok. 5 euro", "tel. 112"; "It is ok. Then …" ends). */
const NUMBER_ABBREVIATIONS = ['no', 'No', 'ok', 'tel', 'Tel', 'art', 'Art', 'núm', 'pág', 'blz', 'str', 'p', 'pp'];
const AFTER_NUMBER_ABBREVIATION = new RegExp(`(?:^|${WORD_START})(?:${NUMBER_ABBREVIATIONS.join('|')})\\.$`, 'u');
const DIGIT = /^\p{N}/u;
/** A German date ("am 1. Mai", "vom 6. März"): the day's dot before a month is no full stop. */
const AFTER_DAY = /(?:^|[^\p{L}\p{N}])\d{1,2}\.$/u;
const MONTH = /^(?:Januar|Jänner|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)(?!\p{L})/u;
/**
 * The last letter before the stop is of a script without capitals (Arabic, Ethiopic …; not the
 * ordinal º ª of "n.º"), with only digits, signs or spaces after it ("بـ112.").
 */
const AFTER_CASELESS = /(?![ºª])\p{Lo}[^\p{Lu}\p{Ll}\p{Lt}\p{Lo}]{0,10}[.!?…]$/u;
/** A stop and a closing bracket, before no small letter. */
const AFTER_BRACKET = /[.؟።]\)$/u;
/** A stop and a closing quote (in French with a space between: « Bonjour. »), before a capital or ¿ ¡. */
const AFTER_QUOTE = /[.!?…]\s?["”’»“]$/u;
const SMALL_LETTER = /^\p{Ll}/u;
const QUOTE_NEXT = /^[\p{Lu}¿¡]/u;

/**
 * How much of the white space at t[at, end) is a sentence break (0: none). Mostly all of it; but
 * before a small letter, a break that only needs "no small letter next" leaves the last white
 * space character out (the next character is then white space), as the one regex this was did.
 */
function breakLength(t: string, at: number, end: number): number {
  // The few characters before are enough (the longest pattern: a character and "approx."), and a
  // window that starts later than the text cannot make the abbreviation's ^ match.
  const before = t.slice(Math.max(0, at - 12), at);
  const all = end - at;
  if (AFTER_STOP_ALWAYS.test(before)) return all;
  // Enough of what follows for the longest month ("September").
  const next = t.slice(end, end + 12);
  const noSmallNext = end < t.length && !SMALL_LETTER.test(next) ? all : all > 1 ? all - 1 : 0;
  if (AFTER_STOP.test(before) && !abbreviated(before, next)) return AFTER_CASELESS.test(before) ? all : noSmallNext;
  if (AFTER_BRACKET.test(before)) return noSmallNext;
  if (AFTER_QUOTE.test(before) && QUOTE_NEXT.test(next)) return all;
  return 0;
}

/** The first letter of two single-letter abbreviations ("z." of "z. B."), before the second. */
const AFTER_LETTER = new RegExp(`(?:^|${WORD_START})\\p{L}\\.$`, 'u');
const LETTER_NEXT = /^\p{L}\./u;

/** Is the dot at the end of `before` (the text before a space, `next` the text after it) an abbreviation's or a date's? */
function abbreviated(before: string, next: string): boolean {
  return AFTER_ABBREVIATION.test(before)
    || (AFTER_LETTER.test(before) && LETTER_NEXT.test(next))
    || (DIGIT.test(next) && AFTER_NUMBER_ABBREVIATION.test(before))
    || (MONTH.test(next) && AFTER_DAY.test(before));
}

/**
 * How deep in quotation marks each place of a text is: “…”, "…", «…», „…“ and „…” (a “ after
 * „ closes it, as in Bulgarian). null when the marks do not pair up (then no place counts as
 * quoted).
 */
function quoteDepths(text: string): number[] | null {
  const open: string[] = [];
  const depth: number[] = [];
  for (const ch of text) {
    const top = open[open.length - 1];
    if (ch === '„' || ch === '«') open.push(ch);
    else if (ch === '»') { if (top !== '«') return null; open.pop(); }
    else if (ch === '“') { if (top === '„') open.pop(); else open.push(ch); }
    else if (ch === '”') { if (top !== '„' && top !== '“') return null; open.pop(); }
    else if (ch === '"') { if (top === '"') open.pop(); else open.push(ch); }
    // One entry per UTF-16 unit, so the indices match the regex's.
    for (let k = 0; k < ch.length; k++) depth.push(open.length);
  }
  return open.length ? null : depth;
}

/** A text's sentences, never split inside a quotation ("For example: «… te laat. Sorry! Groet, Ali»." is one). */
export function sentences(text: string): string[] {
  const t = text.trim();
  const depth = quoteDepths(t);
  const out: string[] = [];
  let from = 0;
  for (const m of allMatches(t, SPACE_RUN)) {
    const at = m.index ?? 0;
    const length = breakLength(t, at, at + m[0].length);
    if (!length || (depth && depth[at])) continue;
    out.push(t.slice(from, at));
    from = at + length;
  }
  out.push(t.slice(from));
  return out;
}
