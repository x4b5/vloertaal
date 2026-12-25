import { units } from '../content/curriculum';
import { sectors } from '../content/sectors';
import type { Unit } from '../content/types';
import { languageNav } from './langPages';
import { appLink, BRIEFJE_PATH, COACH_PATH, TRAINING_PATH, TRAINING_SECTOR_PATHS } from './paths';
import { APP_DATA, breadcrumbs, esc, plainPage, SITE } from './plainPage';
import { SECTOR_PAGES } from './sectorPages';
import { unitItems } from './unitContent';

/**
 * Language training at work, for employers who search in Dutch (docs/seo-plan.md, 25 December 2026):
 * /taaltraining/ and a page for each of four sectors. Search Console showed about 230 views for
 * "taaltraining technieksector", "taaltraining zorgmedewerkers" and the like in eight weeks, and not one
 * click: the sector pages speak to the learner. These speak to the employer, and are honest first:
 * Vloertaal is material to practise with, no trainer and no course.
 *
 * The sentences come from the lessons, so they grow with the app.
 */

export type TrainingSector = keyof typeof TRAINING_SECTOR_PATHS;

interface Week {
  /** The topic to practise that week (a unit of the course). */
  unit: string;
  /** What to do with it at work, in ten minutes. */
  work: string;
}

interface TrainingText {
  /** In the title: at most 44 characters. */
  title: string;
  h1: string;
  description: string;
  /** Why language matters in this work. */
  why: string;
  /** Four weeks: a topic and something to do at work. */
  weeks: readonly [Week, Week, Week, Week];
}

const TEXTS: Readonly<Record<TrainingSector, TrainingText>> = {
  technical: {
    title: 'Taaltraining techniek: gratis oefenen',
    h1: 'Taaltraining in de techniek en installatietechniek',
    description: 'Gratis oefenmateriaal voor anderstalige medewerkers in de techniek en installatietechniek, met uitleg in 14 talen en een plan voor vier weken.',
    why: 'In de werkplaats en bij de klant hangt veel af van een paar korte zinnen. Staat hier nog stroom op? Wat is de maat op de tekening? Wie die zinnen niet kent, vraagt het vaak niet. Vakmensen kennen hun vak meestal al. Wat ontbreekt, zijn de Nederlandse woorden.',
    weeks: [
      { unit: 'u.safety', work: 'Loop samen langs de noodknop, de blusser en de EHBO-doos. De medewerker zegt wat het is.' },
      { unit: '#1', work: 'Leg zes stukken gereedschap neer. Vraag: “Waar ligt de …?” Wissel daarna van rol.' },
      { unit: '#2', work: 'Bespreek één tekening of klus. De medewerker vertelt wat de eerste stap is.' },
      { unit: '#3', work: 'Speel het bezoek na: aanbellen, je naam zeggen en vertellen wat je komt doen.' },
    ],
  },
  care: {
    title: 'Taaltraining zorg: gratis oefenen',
    h1: 'Taaltraining voor zorgmedewerkers',
    description: 'Gratis oefenmateriaal voor anderstalige zorgmedewerkers: praten met cliënten en overdragen, met uitleg in 14 talen en een plan voor vier weken.',
    why: 'In de zorg is taal een deel van het werk. Je stelt een cliënt gerust, je ziet dat iets anders is dan gisteren, en je geeft het door aan een collega. Dat vraagt om gewone zinnen, op het goede moment: “Mevrouw is duizelig.” “Kun je even komen kijken?”',
    weeks: [
      { unit: 'u.health', work: 'Wijs samen lichaamsdelen aan. De medewerker zegt het woord en maakt een zin met “pijn”.' },
      { unit: '#1', work: 'Oefen het begin van de dag: goedemorgen zeggen, vragen hoe het gaat en vertellen wat je gaat doen.' },
      { unit: '#2', work: 'Laat de medewerker na een dienst drie dingen vertellen die opvielen. Gebruik geen namen van cliënten.' },
      { unit: 'u.teamwork', work: 'Oefen de overdracht: één ding dat goed ging, één ding om op te letten.' },
    ],
  },
  construction: {
    title: 'Taaltraining bouw: gratis oefenen',
    h1: 'Taaltraining in de bouw',
    description: 'Gratis oefenmateriaal voor anderstalige bouwvakkers: gereedschap, maten en veiligheid, met uitleg in 14 talen en een plan voor vier weken.',
    why: 'Op de bouw werken vaak mensen met verschillende talen samen. Een waarschuwing moet dan meteen duidelijk zijn: “Pas op, last boven je hoofd!” Ook een maat of een afspraak met de uitvoerder gaat snel mis als iemand knikt, maar het niet begrijpt.',
    weeks: [
      { unit: 'u.safety', work: 'Loop samen over de bouwplaats. De medewerker noemt bij elk bord wat je moet doen.' },
      { unit: '#1', work: 'Vraag om gereedschap: “Geef me de … even.” Wissel daarna van rol.' },
      { unit: 'u.tools', work: 'Meet samen drie dingen op. De medewerker zegt de maat hardop en schrijft die op.' },
      { unit: '#2', work: 'Laat de medewerker vertellen wat vandaag klaar is en wat morgen komt.' },
    ],
  },
  logistics: {
    title: 'Taaltraining logistiek: gratis oefenen',
    h1: 'Taaltraining in de logistiek',
    description: 'Gratis oefenmateriaal voor anderstalige medewerkers in magazijn en transport, met uitleg in 14 talen en een taaltrainingsplan voor vier weken.',
    why: 'In het magazijn gaat het snel. Rechts of links, vak leeg, doos beschadigd, heftruck achter je. Wie dat in het Nederlands kan zeggen, kan ook melden dat iets niet klopt.',
    weeks: [
      { unit: 'u.safety', work: 'Loop samen de route voor voetgangers. De medewerker zegt waar je wel en niet mag lopen.' },
      { unit: '#1', work: 'Geef vijf opdrachten met links, rechts, op en naast. De medewerker doet het en zegt het na.' },
      { unit: 'u.time', work: 'Bekijk samen het rooster. De medewerker vertelt wanneer het werk begint en wanneer de pauze is.' },
      { unit: '#3', work: 'Neem één doos met schade. De medewerker vertelt wat er mis is en wat er moet gebeuren.' },
    ],
  },
};

export const TRAINING_SECTORS = Object.keys(TEXTS) as TrainingSector[];
export const TRAINING_PAGES: readonly { id: TrainingSector | undefined; path: string }[] = [
  { id: undefined, path: TRAINING_PATH },
  ...TRAINING_SECTORS.map((id) => ({ id, path: TRAINING_SECTOR_PATHS[id] })),
];

const sectorOf = (id: TrainingSector) => sectors.find((s) => s.id === id)!;
const sectorPageOf = (id: TrainingSector) => SECTOR_PAGES.find((p) => p.id === id)!;

/** A unit by its id; "#1" is the first topic of the sector itself, "#2" the second. */
function unitOf(id: TrainingSector, ref: string): Unit {
  const own = sectorOf(id).units;
  const want = ref.startsWith('#') ? own[Number(ref.slice(1)) - 1] : ref;
  const u = units.find((x) => x.id === want);
  if (!u) throw new Error(`trainingPages: no unit ${ref}`);
  return u;
}

/** What Vloertaal does, and what it does not: first on every page. */
const HONEST = `<section aria-labelledby="what"><h2 id="what">Wat krijg je, en wat niet?</h2>
<ul class="lines">
<li><strong>Wel:</strong> korte lessen op de eigen telefoon, met woorden, zinnen en gesprekjes van het werk. Met geluid, en met uitleg in 14 talen of in eenvoudig Engels.</li>
<li><strong>Wel:</strong> gratis, zonder account, zonder reclame.</li>
<li><strong>Niet:</strong> een trainer, een lesgroep of een officieel diploma. Vloertaal is een extra naast een taalcursus of taalcoach.</li>
<li><strong>Goed om te weten:</strong> het is nog een testversie. Nog niet alles is nagekeken door een vakexpert of een moedertaalspreker.</li>
</ul></section>`;

const START = `<section aria-labelledby="start"><h2 id="start">Zo begin je</h2>
<ol class="lines">
<li>Stuur de link in de taal van je medewerker, bijvoorbeeld <a href="/pl/">vloertaal.nl/pl</a>. Of print <a href="${BRIEFJE_PATH}">een briefje met een QR-code</a>.</li>
<li>Doe samen de eerste les. Reken op 20 à 30 minuten.</li>
<li>Geef tijd om te oefenen, liefst elke dag tien minuten. Doe elke week één opdracht samen op de werkplek.</li>
</ol>
<p>Meer uitleg staat bij <a href="${COACH_PATH}">Voor begeleiders en werkgevers</a>.</p></section>`;

/** Questions of employers; also in the structured data. */
export const TRAINING_FAQ: readonly { q: string; a: string }[] = [
  { q: 'Wat kost Vloertaal voor een bedrijf?', a: 'Niets. Vloertaal is gratis, ook voor een groep medewerkers. Er is geen abonnement en geen reclame.' },
  { q: 'Is dit een vervanging van een taaltraining met een trainer?', a: 'Nee. Een trainer kan luisteren, verbeteren en de les aanpassen aan jouw bedrijf. Vloertaal is oefenmateriaal voor ernaast, of voor de tijd dat er nog geen training is.' },
  { q: 'Welk niveau heeft een medewerker nodig?', a: 'Geen. De lessen beginnen bij nul en gaan naar A1, op weg naar A2. Wie al Nederlands spreekt, kan het spoor Werkregels doen, over veilig werken en de regels op het werk.' },
  { q: 'Kan ik als werkgever zien hoe ver iemand is?', a: 'Alleen als de medewerker dat zelf laat zien. De voortgang staat op de eigen telefoon. Laten zien is vrijwillig: maak het geen verplichting, en gebruik het niet voor een beoordeling, een contract of het loon.' },
  { q: 'In welke talen is er uitleg?', a: 'In het Arabisch, Tigrinya, Perzisch, Dari, Somalisch, Oekraïens, Turks, Pools, Roemeens, Bulgaars, Spaans, Portugees, Frans en Duits. En in eenvoudig Engels.' },
];

const faqSection = `<section aria-labelledby="faq"><h2 id="faq">Vragen van werkgevers</h2>
${TRAINING_FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}</section>`;

function trainingNav(current: string): string {
  const items = [{ path: TRAINING_PATH, name: 'Taaltraining' }, ...TRAINING_SECTORS.map((id) => ({ path: TRAINING_SECTOR_PATHS[id], name: sectorPageOf(id).name }))];
  return `<nav aria-label="Taaltraining per sector"><ul>${items
    .map((p) => `<li><a href="${p.path}"${p.path === current ? ' aria-current="page"' : ''}>${esc(p.name)}</a></li>`)
    .join('')}</ul></nav>`;
}

function page(path: string, t: Pick<TrainingText, 'title' | 'h1' | 'description'>, body: string): string {
  const data = [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', name: t.h1, url: `${SITE}${path}`, description: t.description, inLanguage: 'nl',
      audience: { '@type': 'BusinessAudience', audienceType: 'Werkgevers' }, about: APP_DATA,
    },
    breadcrumbs(...(path === TRAINING_PATH ? [] : [{ name: 'Taaltraining', path: TRAINING_PATH }]), { name: t.h1, path }),
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'nl', mainEntity: TRAINING_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return plainPage(
    { path, lang: 'nl', title: `${t.title} | Vloertaal`, description: t.description, ogLocale: 'nl_NL', data },
    `<h1>${esc(t.h1)}</h1>
${body}
${faqSection}
<footer>
<h2>Per sector</h2>
${trainingNav(path)}
<h2>In de taal van je medewerkers</h2>
${languageNav()}
<p>Vraag of idee? Mail naar <a href="mailto:hoi@vloertaal.nl">hoi@vloertaal.nl</a>.</p>
</footer>`,
  );
}

/** /taaltraining/: for every sector. */
export function trainingPage(): string {
  return page(
    TRAINING_PATH,
    {
      title: 'Taaltraining op de werkvloer: gratis',
      h1: 'Taaltraining op de werkvloer: gratis oefenmateriaal',
      description: 'Werk je met anderstalige medewerkers? Laat ze gratis Nederlands oefenen voor hun werk, met uitleg in 14 talen. Met een plan voor vier weken per sector.',
    },
    `<p class="lead">Heb je medewerkers die nog weinig Nederlands spreken? Met Vloertaal oefenen ze de taal van hun werk, op hun eigen telefoon en met uitleg in hun eigen taal. Hieronder kies je een sector. Daar vind je voorbeeldzinnen en een plan voor vier weken.</p>
<section aria-labelledby="sectors"><h2 id="sectors">Kies je sector</h2>
<ul class="lines">${TRAINING_SECTORS.map((id) => `<li><a href="${TRAINING_SECTOR_PATHS[id]}">${esc(TEXTS[id].h1)}</a></li>`).join('')}</ul>
<p>Voor andere sectoren is er nog geen plan, wel een pagina met woorden en zinnen: ${SECTOR_PAGES.filter((p) => !(p.id in TEXTS)).map((p) => `<a href="${p.path}">${esc(p.name)}</a>`).join(', ')}.</p></section>
${HONEST}
${START}`,
  );
}

/** /taaltraining/techniek/ …: for one sector. */
export function trainingSectorPage(id: TrainingSector): string {
  const t = TEXTS[id];
  const path = TRAINING_SECTOR_PATHS[id];
  const sector = sectorPageOf(id);
  const own = sectorOf(id).units.map((_, i) => unitOf(id, `#${i + 1}`));
  return page(
    path,
    t,
    `<p class="lead">${esc(t.why)}</p>
<p class="lead">Vloertaal is een gratis app waarmee je medewerkers die taal zelf oefenen, met uitleg in hun eigen taal. Hieronder staat wat ze leren, en een plan voor vier weken.</p>
${HONEST}
<section aria-labelledby="learn"><h2 id="learn">Wat leren je medewerkers?</h2>
${own.map((u) => {
    const { words, sentences } = unitItems([u]);
    return `<h3>${esc(u.titleNl)}</h3><p>${words.length} woorden en ${sentences.length} zinnen, bijvoorbeeld:</p>
<ul class="lines">${sentences.filter((_, i) => i % 3 === 0).slice(0, 4).map((s) => `<li>${esc(s.nl)}</li>`).join('')}</ul>`;
  }).join('\n')}
<p><a href="${sector.path}">Alle woorden en zinnen voor ${esc(sector.phrase)}</a></p></section>
<section aria-labelledby="plan"><h2 id="plan">Taaltrainingsplan voor vier weken</h2>
<p>Je medewerker oefent elke dag ongeveer tien minuten in de app. Eén keer per week doe je samen een opdracht van tien minuten. Je hoeft geen docent te zijn.</p>
${t.weeks.map((w, i) => {
    const u = unitOf(id, w.unit);
    return `<h3>Week ${i + 1}: ${esc(u.titleNl)}</h3>
<ul class="lines"><li><strong>In de app:</strong> <a href="${appLink(u.id)}">${esc(u.titleNl)}</a></li><li><strong>Samen op het werk:</strong> ${esc(w.work)}</li></ul>`;
  }).join('\n')}
<p>Spreekt iemand nog helemaal geen Nederlands? Begin dan met de eerste onderwerpen van de app, en start dit plan daarna.</p></section>
${START}`,
  );
}
