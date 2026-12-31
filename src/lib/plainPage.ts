/**
 * The shell of the plain pages made at build time for search engines (the language pages, the
 * sector pages, /werkregels): one look, one head. No app code, no tracking, no requests beyond the
 * icon and the pages' shared stylesheet (SITE_CSS); the word lists also have pictures, and a small
 * script that plays a recording when tapped (src/lib/wordMedia.ts). The /intro and /nieuw pages have their own
 * (older) copy of the same look.
 */

import { LANG_CODES } from '../i18n/meta';

export const SITE = 'https://vloertaal.nl';

/** Raise when the share pictures change, or chat apps keep showing the old ones. */
const SHARE_V = 1;

/**
 * The picture a chat app shows with a link to this page: in the page's language for everything under
 * /pl/, /ar/ … (public/delen/pl.png), else the Dutch one. Made by scripts/icons/make-og.cjs.
 */
export function shareImage(path: string): string {
  const code = path.split('/')[1];
  return code === 'en' || (LANG_CODES as readonly string[]).includes(code) ? `/delen/${code}.png?v=${SHARE_V}` : '/og-image.png?v=6';
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const STYLE = `
  :root { color-scheme: light dark; --bg: #e7e3dc; --card: #fffdf8; --ink: #1e2226; --ink2: #4a4f55; --yellow: #ffc414; --line: #d6cfc3; }
  @media (prefers-color-scheme: dark) { :root { --bg: #16191c; --card: #1f2327; --ink: #eceae6; --ink2: #b6b2ab; --line: #343a40; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--ink); font: 19px/1.55 system-ui, -apple-system, 'Segoe UI', Roboto, 'Noto Sans', 'Noto Sans Ethiopic', 'Noto Naskh Arabic', sans-serif; overflow-wrap: anywhere; }
  main { max-width: 640px; margin: 0 auto; padding: 24px 16px 48px; }
  header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
  header img { width: 48px; height: 48px; border-radius: 22%; }
  header a { color: inherit; text-decoration: none; font-weight: 700; font-size: 1.6rem; }
  h1 { font-size: 1.7rem; line-height: 1.25; margin: 0 0 12px; }
  h2 { font-size: 1.2rem; margin: 0 0 8px; }
  h3 { font-size: 1.05rem; margin: 12px 0 4px; }
  section { background: var(--card); border: 2px solid var(--line); border-radius: 12px; padding: 16px 20px; margin: 0 0 16px; }
  section p { margin: 0 0 8px; }
  section p:last-child { margin-bottom: 0; }
  .lead { margin: 0 0 8px; }
  ul.words { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
  ul.words li { padding: 4px 10px; border: 1px solid var(--line); border-radius: 8px; }
  ul.lines, ol.lines { margin: 0; padding-inline-start: 1.2em; }
  ul.lines li, ol.lines li { margin: 4px 0; }
  table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
  th, td { padding: 6px 8px; border: 1px solid var(--line); text-align: start; vertical-align: top; }
  ul.cards { list-style: none; margin: 0; padding: 0; }
  ul.cards li { display: grid; grid-template-columns: 88px 1fr; gap: 14px; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--line); }
  ul.cards li:last-child { border-bottom: 0; }
  ul.cards img { display: block; border-radius: 12px; background: #fffdf8; }
  .say { min-width: 44px; min-height: 44px; padding: 0; border: 0; background: none; font-size: 1.2rem; line-height: 1; cursor: pointer; vertical-align: middle; }
  details.drawer { margin: 0 0 16px; }
  details.drawer > summary { cursor: pointer; padding: 14px 20px; background: var(--card); border: 2px solid var(--line); border-radius: 12px; font-size: 1.2rem; font-weight: 700; }
  details.drawer[open] > summary { margin-bottom: 12px; }
  details.drawer > section { margin-inline-start: 12px; }
  .remember { font-weight: 600; }
  .signed { color: var(--ink2); font-size: 0.95rem; }
  .cta { display: block; margin: 20px 0 24px; padding: 16px; border-radius: 10px; background: var(--yellow); color: #1e2226; border: 2px solid #1e2226; font-weight: 700; font-size: 1.2rem; text-align: center; text-decoration: none; }
  nav { margin: 0 0 16px; }
  nav ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  nav a { display: inline-block; padding: 8px 12px; border: 2px solid var(--line); border-radius: 999px; color: inherit; text-decoration: none; background: var(--card); }
  nav a[aria-current] { border-color: var(--ink); font-weight: 700; }
  footer { color: var(--ink2); font-size: 0.95rem; margin-top: 24px; }
  footer a { color: inherit; }
  .stripe { height: 12px; background: repeating-linear-gradient(-45deg, var(--yellow) 0 16px, #1e2226 16px 32px); }
`;

/** A short hash of a text (FNV-1a), so a file's name changes with what is in it. */
export function shortHash(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(36);
}

/**
 * The look of the plain pages as one file for all (vite.config.ts emits it), instead of a copy in
 * each page (the owner's choice, 6 December 2026): about 1 kB gz of each of the 4,200 tip pages,
 * the third of their size. A visitor downloads it once and keeps it (/assets/ is kept for a year,
 * public/_headers); its name changes when the look does.
 */
export const SITE_CSS = { fileName: `assets/site-${shortHash(STYLE)}.css`, source: STYLE.trim() + '\n' } as const;

export interface PageHead {
  /** The path on vloertaal.nl, e.g. "/bouw/". */
  path: string;
  /** The `<html lang>` value. */
  lang: string;
  dir?: 'ltr' | 'rtl';
  title: string;
  description: string;
  ogLocale: string;
  /** The share image's text in the page's language (default: the Dutch one). */
  ogAlt?: string;
  /** More `<link>`s (hreflang). */
  links?: string;
  /** Structured data (JSON-LD), one object or a list. */
  data?: object | object[];
  /** Not for search results (the 404 page): no canonical, no structured data, robots noindex. */
  noindex?: true;
}

/** The whole page: head, the hazard stripe, the logo, then `body` inside <main>. */
export function plainPage(head: PageHead, body: string): string {
  const url = `${SITE}${head.path}`;
  const data = head.data ? `<script type="application/ld+json">${JSON.stringify(head.data).replace(/</g, '\\u003c')}</script>\n` : '';
  return `<!doctype html>
<html lang="${head.lang}" dir="${head.dir ?? 'ltr'}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(head.title)}</title>
<meta name="description" content="${esc(head.description)}" />
${head.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`}
${head.links ? `${head.links}\n` : ''}<meta property="og:type" content="website" />
<meta property="og:site_name" content="Vloertaal" />
<meta property="og:locale" content="${head.ogLocale}" />
<meta property="og:title" content="${esc(head.title)}" />
<meta property="og:description" content="${esc(head.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}${shareImage(head.path)}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${esc(head.ogAlt ?? 'Vloertaal: Bram met gele helm, Nederlands voor op de werkvloer')}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="theme-color" content="#e7e3dc" />
<link rel="icon" href="/favicon.ico?v=9" sizes="48x48" />
<link rel="icon" href="/icon.svg?v=9" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=9" />
${data}<link rel="stylesheet" href="/${SITE_CSS.fileName}" />
</head>
<body>
<div class="stripe" aria-hidden="true"></div>
<main>
<header><img src="/icon.svg?v=9" alt="" width="48" height="48" /><a href="/" lang="nl" dir="ltr">vloertaal.</a></header>
${body}
</main>
</body>
</html>
`;
}

/** Where Vloertaal is for (schema.org areaServed): the Netherlands and Belgium (Flanders). */
export const AREA_SERVED = [
  { '@type': 'Country', name: 'Nederland', identifier: 'NL' },
  { '@type': 'Country', name: 'België', identifier: 'BE' },
];

/**
 * Profiles of Vloertaal elsewhere (LinkedIn, Facebook …), for schema.org sameAs: they tell search
 * engines and AI assistants that those pages and this site are the same maker. Only real, used
 * profiles; none yet. Add a full https:// address here and it shows on every page.
 */
export const SAME_AS: readonly string[] = [];

/**
 * Who is behind Vloertaal (structured data, step 4 of the SEO/GEO round): the name, the site, the
 * address to write to, and the maker as the About page already says it ("Hoi, ik ben Xavier. Ik
 * werk als arbeidsbemiddelaar."): first name only. Also in index.html, under the same @id.
 */
export const ORG_DATA = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: 'Vloertaal',
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: 'hoi@vloertaal.nl',
  description: 'Gratis app om Nederlands te leren voor je werk in Nederland en België, met uitleg in 14 talen.',
  founder: { '@type': 'Person', name: 'Xavier', jobTitle: 'Arbeidsbemiddelaar' },
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'hoi@vloertaal.nl', availableLanguage: ['nl', 'en'] },
  areaServed: AREA_SERVED,
  ...(SAME_AS.length ? { sameAs: [...SAME_AS] } : {}),
};

/** What every page is about: the free web app (structured data). */
export const APP_DATA = {
  '@type': 'WebApplication',
  '@id': `${SITE}/#app`,
  name: 'Vloertaal',
  url: `${SITE}/`,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
  areaServed: AREA_SERVED,
  // Short here (this goes on every page): the whole ORG_DATA is on the start page (index.html) and the language pages.
  publisher: { '@type': 'Organization', '@id': ORG_DATA['@id'], name: ORG_DATA.name, url: ORG_DATA.url },
};

/** "Vloertaal › Bouw" for search results (structured data). */
export function breadcrumbs(...trail: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Vloertaal', path: '/' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${SITE}${t.path}`,
    })),
  };
}
