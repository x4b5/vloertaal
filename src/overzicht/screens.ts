import type { View } from '../App';
import type { Tab } from '../components/Screens';
import type { OnbStep } from '../lib/onboarding';

/**
 * Every screen of the app in plain Dutch (docs/overzicht.md, "Alle schermen"). The three records
 * are keyed by the app's own types, so a new screen without a line here does not compile
 * (`npm run typecheck`).
 */
export interface ScreenLine {
  /** What the learner would call it. */
  naam: string;
  wat: string;
  /** How the learner gets there. */
  via: string;
}

export type Group = 'leren' | 'na de les' | 'hulp' | 'toets' | 'instellingen en over' | 'voor begeleiders';

export const TABS: Record<Tab, string> = {
  route: 'Route: het lespad met de volgende les.',
  words: 'Hulp: noodzinnen, tips, klanken, "Voor je begeleider", en meer Nederlands buiten de app.',
  me: 'Instellingen.',
  about: 'Over: wie erachter zit, privacy, wat is er nieuw.',
};

/** The first run, one question a page, in this order (src/lib/onboarding.ts). */
export const START_STEPS: Record<OnbStep, string> = {
  language: 'Kies je taal. Een telefoon in een hulptaal vraagt eerst "Polski?": Ja, "Ik spreek al wat Nederlands" of Andere taal. Onder de lijst staat de kaart "Ik spreek al wat Nederlands". Beide gaan naar "Hoe goed spreek je Nederlands?". "Een beetje" of "Goed" opent Werkregels, "Nog niet" gaat terug.',
  gender: 'Man of vrouw: alleen in talen waar de aanspreekvorm verschilt.',
  read: 'Lees je makkelijk in je eigen taal? Alleen met een hulptaal die de telefoon kan voorlezen. "Nee" zet Voorlezen aan (ook in Instellingen > Lessen). Voorlezen werkt ook buiten de les: bij sector, land, herinnering, Gelukt?, Probeer het vandaag en Welkom terug zegt de app de vraag één keer vanzelf, en elk antwoord heeft een voorleesknop.',
  gate: 'De code. Staat uit zolang alles open is voor iedereen.',
  sector: 'In welke sector werk je (of wil je werken)? Onder de sectoren staat ook "Ik leer voor het dagelijks leven": dan komen eerst de lessen over je familie, de dokter, boodschappen en huis zoeken. Bij "Weet ik nog niet" staan de lessen van losse sectoren niet in de route, maar bij Andere sectoren.',
  country: 'In welk land werk je: Nederland of België? Wie voor het dagelijks leven leert, krijgt "Waar woon je?" (Nederland, Zuid-Limburg of België). Wie voor werk leert, krijgt die vraag één keer vlak voor de eerste les over wonen',
  phone: 'Geen vraag maar een mededeling met één knop: wat je leert, staat alleen op deze telefoon.',
  done: 'Klaar: de app opent het lespad.',
};

export const SCREENS: Record<View['name'], ScreenLine & { groep: Group }> = {
  home: { groep: 'leren', naam: 'Route (thuis)', wat: 'De volgende les, de herhaling van vandaag, en daaronder hooguit één regel met een vraag of aanbod.', via: 'De app opent hier.' },
  offer: { groep: 'leren', naam: 'Een vraag van de startpagina', wat: 'Er is iets veranderd, De werkregels, Bewaar je voortgang of Waarom leer jij Nederlands?, op een eigen pagina.', via: 'De regel onder de volgende les op Route.' },
  all: { groep: 'leren', naam: 'Alle onderwerpen', wat: 'Elk onderwerp, op thema of op volgorde.', via: 'De link onderaan Route.' },
  topic: { groep: 'leren', naam: 'Een onderwerp', wat: 'De lessen van één onderwerp.', via: 'Alle onderwerpen, of een link van de begeleider.' },
  lesson: { groep: 'leren', naam: 'Een les', wat: 'De oefeningen van één les, of de herhaling van vandaag.', via: 'Route of een onderwerp.' },
  check: { groep: 'leren', naam: 'Ik ken dit al: korte check', wat: 'Vijf vragen over een onderwerp.', via: 'De pagina van een onderwerp.' },
  'check-result': { groep: 'leren', naam: 'Uitslag van de korte check', wat: 'Genoeg goed: de lessen van het onderwerp zijn afgevinkt.', via: 'Na de korte check.' },
  scene: { groep: 'leren', naam: 'Luister op de werkvloer', wat: 'Een geluidsscène om naar te luisteren.', via: 'De pagina van een onderwerp.' },

  result: { groep: 'na de les', naam: 'Uitslag', wat: 'Hoeveel goed, nieuwe woorden, de volgende les, en hooguit één vraag of aanbod.', via: 'Na elke les.' },
  samen: { groep: 'na de les', naam: 'Oefen samen', wat: 'De gesprekjes van de les, met z\'n tweeën op één telefoon.', via: 'De uitslag.' },
  gesprek: { groep: 'na de les', naam: 'Een gesprek', wat: 'Een gesprek van 4 tot 6 zinnen uit de lessen. De ander zegt een zin, jij zegt jouw zin hardop. De tweede keer uit je hoofd. Er wordt niets opgenomen.', via: 'Na de uitslag van de laatste les van een onderwerp, of onderaan de pagina van een onderwerp dat af is.' },
  'cert-earned': { groep: 'na de les', naam: 'Certificaat behaald', wat: 'Het onderwerp is af.', via: 'Na de uitslag van de laatste les van een onderwerp.' },
  certificate: { groep: 'na de les', naam: 'Certificaat', wat: 'Het certificaat van één onderwerp, om te laten zien of te delen. Vanuit Certificaat behaald met een gele Verder.', via: 'Certificaat behaald, of Instellingen.' },
  pocket: { groep: 'na de les', naam: 'Spiekkaartje', wat: 'De vijf handigste zinnen van een onderwerp.', via: 'Certificaat behaald.' },
  colleague: { groep: 'na de les', naam: 'Voor je collega', wat: 'Een kaart om aan een collega te laten zien.', via: 'Het eerste certificaat, of Hulp.' },
  story: { groep: 'na de les', naam: 'Het verhaal', wat: 'Een kort deel van een vervolgverhaal, met een open eind.', via: 'Vanaf de tweede oefendag, na de eerste les of herhaling van de dag (alleen Taal).' },
  streak: { groep: 'na de les', naam: 'Dagen op rij', wat: 'De reeks ging omhoog. Bij 3, 7, 14 en 30 dagen met een "Wist je dat?".', via: 'Na de eerste les van de dag.' },
  keep: { groep: 'na de les', naam: 'Zo blijf je oefenen', wat: 'Het aanbod van een herinnering en de app op het beginscherm. Op Android eerst drie plaatjes voor de agenda: hij gaat open, tik op Opslaan, kom terug.', via: 'Eén keer, na een les.' },

  mywords: { groep: 'leren', naam: 'Mijn woorden', wat: 'De woorden van je lessen per onderwerp: plaatje, betekenis, het woord met luidspreker, en een rondje voor nieuw, bijna of zeker (het vakje in Herhaal vandaag). Alleen lezen.', via: 'Een tik op "N woorden" bovenaan de startpagina (taalcursus).' },
  words: { groep: 'hulp', naam: 'Hulp', wat: 'Het begin van het tabblad Hulp. In Werkregels: "Wie bel je?".', via: 'Het tabblad Hulp.' },
  tips: { groep: 'hulp', naam: 'Werkvloer-tips', wat: 'Hoe het hier gaat op het werk, en je rechten.', via: 'Hulp.' },
  klanken: { groep: 'hulp', naam: 'Hoe zeg je het?', wat: 'Alle klankkaarten.', via: 'Hulp.' },
  klank: { groep: 'hulp', naam: 'Eén klank', wat: 'Eén klankkaart, met de mond.', via: 'Hoe zeg je het?' },
  socialmap: { groep: 'hulp', naam: 'Sociale kaart', wat: 'Instanties in de regio. Alleen met een regio gekozen.', via: 'Hulp.' },
  stories: { groep: 'hulp', naam: 'Het verhaal: de delen', wat: 'De delen die je al las, om terug te lezen.', via: 'Hulp, na het eerste deel.' },
  moredutch: { groep: 'hulp', naam: 'Meer Nederlands, buiten de app', wat: 'Tips om ook buiten de app Nederlands te oefenen, met links naar sites. In België ook IK DOE MEE.', via: 'Hulp.' },
  gelukt: { groep: 'leren', naam: 'Gelukt?', wat: 'Heb je de zin van gisteren op je werk gezegd?', via: 'De regel onder de volgende les op Route, of een tik op "Herhaal vandaag" (eerst Gelukt?, dan de herhaling).' },
  'gelukt-done': { groep: 'leren', naam: 'Gelukt!', wat: 'Bram zegt hoeveel zinnen je al op je werk hebt gezegd.', via: 'Na "Ja, gelukt".' },

  'toets-offer': { groep: 'toets', naam: 'Wat ken je al? (het aanbod)', wat: 'Doe de toets, of later.', via: 'De regel onder de volgende les op Route, of na de uitslag van "Herhaal vandaag" (als één vraag).' },
  toets: { groep: 'toets', naam: 'Wat ken je al? (de toets)', wat: 'Ongeveer tien minuten. ✕ of terug opent eerst Pauze.', via: 'Het aanbod, of Instellingen.' },
  'toets-result': { groep: 'toets', naam: 'Uitslag van de toets', wat: 'Drie balken, voor en na.', via: 'Na de toets.' },
  'toets-page': { groep: 'toets', naam: 'De toets in Instellingen', wat: 'De uitslagen terugzien, of de toets doen. Tussen de eerste en de tweede toets: geen knop, de tweede komt later op de startpagina.', via: 'Instellingen.' },

  settings: { groep: 'instellingen en over', naam: 'Instellingen', wat: 'Het menu en alle pagina\'s eronder: taal, sector, geluid, tekst, voortgang bewaren.', via: 'Het tabblad Instellingen.' },
  about: { groep: 'instellingen en over', naam: 'Over', wat: 'Wie erachter zit, privacy, contact, de versie.', via: 'Het tabblad Over.' },
  news: { groep: 'instellingen en over', naam: 'Wat is er nieuw?', wat: 'Het logboek van veranderingen.', via: 'Onderaan Over.' },

  kaart: { groep: 'voor begeleiders', naam: 'Laat zien hoe het gaat', wat: 'De begeleiderskaart: onderwerpen af, dagen geoefend, de toets.', via: 'Hulp of Instellingen.' },
  coaches: { groep: 'voor begeleiders', naam: 'Voor begeleiders', wat: 'Een link per onderwerp om te sturen, en de demo.', via: 'Over, of vloertaal.nl/#begeleiders.' },
  admin: { groep: 'voor begeleiders', naam: 'Beheer', wat: 'Voor de eigenaar, met wachtwoord: het tegoed voor de stemmen, en elke les bekijken.', via: 'vloertaal.nl/#beheer.' },
};

export const GROUPS: Group[] = ['leren', 'na de les', 'hulp', 'toets', 'instellingen en over', 'voor begeleiders'];
