import type { SectorId } from '../content/sectors';

/**
 * The topics with a word list in every help language (/pl/learn-dutch/health/ …,
 * src/lib/learnPages.ts): a choice, not all of them. What people search for whatever their work
 * (time, the doctor, money, applying for a job), and the eight biggest sectors. No topics about
 * rights: those wait for the expert check, as the tips about rights do (src/lib/tipPages.ts).
 *
 * `slug` is the address, the same in every language; `nlPath` the Dutch page about the same words
 * (tests/learnPages.test.ts checks that it is there). Written out here, so a topic that gets
 * another name keeps its address. No imports of other pages: they import this file.
 */
export type WordTopic = { slug: string; nlPath: string } & ({ unit: string } | { sector: SectorId });

const topic = (unit: string, slug: string, nl: string): WordTopic => ({ unit: `u.${unit}`, slug, nlPath: `/onderwerpen/${nl}/` });
const sector = (id: SectorId, nl: string): WordTopic => ({ sector: id, slug: id, nlPath: `/${nl}/` });

export const WORD_TOPICS: readonly WordTopic[] = [
  topic('basis', 'first-words', 'herhaal-de-basis'),
  topic('data', 'numbers-and-details', 'getallen-en-gegevens'),
  topic('time', 'time-and-schedule', 'tijd-en-rooster'),
  topic('numbers', 'time-money-measures', 'rekenen-tijd-geld-maten'),
  topic('help', 'asking-for-help', 'hulp-vragen'),
  topic('health', 'health', 'gezondheid'),
  topic('money', 'money-and-letters', 'geld-en-post'),
  topic('papers', 'housing-and-papers', 'wonen-en-papieren'),
  topic('travel', 'travel', 'naar-je-werk'),
  topic('parent', 'parent-and-school', 'ouder-en-werk'),
  topic('past', 'what-happened', 'wat-is-er-gebeurd'),
  topic('future', 'later-and-tomorrow', 'straks-en-morgen'),
  topic('reason', 'giving-a-reason', 'waarom-een-reden-geven'),
  topic('communicate', 'communicating-well', 'goed-communiceren'),
  topic('sayings', 'sayings', 'uitdrukkingen-en-gezegden'),
  topic('firstday', 'first-day-at-work', 'eerste-werkdag'),
  topic('do', 'instructions', 'instructies'),
  topic('safety', 'safety', 'veiligheid'),
  topic('apply', 'applying-for-a-job', 'solliciteren'),
  topic('contract', 'work-and-contracts', 'werk-en-contract'),
  topic('pay', 'pay', 'loon'),
  topic('sick', 'calling-in-sick', 'ziekte'),
  topic('leave', 'leave', 'verlof'),
  topic('contact', 'calling-and-texting', 'bellen-en-appen-met-je-werk'),
  topic('customers', 'helping-customers', 'klanten-helpen'),
  sector('logistics', 'logistiek'),
  sector('construction', 'bouw'),
  sector('production', 'productie'),
  sector('care', 'zorg'),
  sector('hospitality', 'horeca'),
  sector('cleaning', 'schoonmaak'),
  sector('horticulture', 'tuinbouw'),
  sector('technical', 'techniek'),
];
