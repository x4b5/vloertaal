import { LAST_UPDATE } from '../content/updates';
import { PRIVACY_DATE } from './privacyPage';
import { LANG_PAGES } from './langPages';
import { PRIVACY_SHORT_PAGES } from './privacyShortPage';
import { LEARN_PAGES, WORD_PAGES } from './learnPages';
import { BELGIUM_PATH, COACH_PATH, PRIVACY_PATH, RULES_PATH, TOPICS_PATH } from './paths';
import { SECTOR_PAGES } from './sectorPages';
import { TOPIC_PAGES } from './topicPages';
import { RULES_TOPIC_PAGES } from './rulesPages';
import { TRAINING_PAGES } from './trainingPages';
import { TIP_PAGES, tipsIndexPath } from './tipPages';

/**
 * vloertaal.nl/sitemap.xml, made at build time: every page a search engine should read. The app
 * itself is one address (/); the plain pages beside it are made by vite.config.ts.
 */
export const PAGES: readonly string[] = ['/', '/intro/', '/nieuw/', ...LANG_PAGES.map((p) => p.path), ...LEARN_PAGES.map((p) => p.path), ...WORD_PAGES.map((p) => p.path), ...SECTOR_PAGES.map((p) => p.path), RULES_PATH, BELGIUM_PATH, COACH_PATH, ...TRAINING_PAGES.map((p) => p.path), TOPICS_PATH, ...TOPIC_PAGES.map((t) => t.path), ...RULES_TOPIC_PAGES.map((p) => p.path), ...LANG_PAGES.map((p) => tipsIndexPath(p.code)), ...TIP_PAGES.map((t) => t.path), PRIVACY_PATH, ...PRIVACY_SHORT_PAGES.map((p) => p.path)];

/**
 * When a page last changed, where that is known for sure (/nieuw: its newest entry). Left out
 * elsewhere: a date that changes with every build teaches search engines to ignore it.
 */
const LASTMOD: Record<string, string> = { '/nieuw/': LAST_UPDATE, [PRIVACY_PATH]: PRIVACY_DATE };

export function sitemap(pages: readonly string[] = PAGES): string {
  const urls = pages
    .map((p) => `  <url><loc>https://vloertaal.nl${p}</loc>${LASTMOD[p] ? `<lastmod>${LASTMOD[p]}</lastmod>` : ''}</url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
