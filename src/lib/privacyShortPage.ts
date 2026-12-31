import { aboutSection } from '../content/about';
import { PRIVACY_SHORT } from '../content/privacyShort';
import { uiEn } from '../i18n/types';
import { LANG_PAGES, type PageCode } from './langPages';
import { packText } from './pageTexts';
import { PRIVACY_PATH, privacyShortPath } from './paths';
import { breadcrumbs, esc, plainPage, SITE } from './plainPage';
import { dutchDate, PRIVACY_DATE } from './privacyPage';

/**
 * vloertaal.nl/pl/privacy/, /ar/privacy/ …: the privacy statement in short, in each help language
 * (the owner's request, 24 December 2026). The app's own "Your privacy" (About, a.free) and what it
 * leaves out (src/content/privacyShort.ts), then a link to the whole statement in Dutch. The first
 * page of the app links here (src/components/Screens.tsx).
 */
export const PRIVACY_SHORT_PAGES = LANG_PAGES.map((p) => ({ ...p, path: privacyShortPath(p.code) }));

/** Every language's short version, one tap away; on the Dutch statement too. */
export function privacyLanguages(current?: PageCode): string {
  const items = PRIVACY_SHORT_PAGES.map((p) => `<li><a href="${p.path}" lang="${p.tag}" hreflang="${p.tag}" dir="${p.dir}"${p.code === current ? ' aria-current="page"' : ''}>${esc(p.nativeName)}</a></li>`);
  return `<nav aria-label="Privacy"><ul>${items.join('')}</ul></nav>`;
}

export function privacyShortPage(code: PageCode): string {
  const page = PRIVACY_SHORT_PAGES.find((p) => p.code === code)!;
  const s = PRIVACY_SHORT[code];
  const free = aboutSection('a.free');
  const pack = code === 'en' ? undefined : packText(code);
  const title = pack ? pack.gloss('a.free')! : free.title;
  const body = pack ? pack.gloss('a.free.b')! : free.body;
  const full = pack ? pack.ui('privacyLink') : uiEn.privacyLink;
  return plainPage(
    {
      path: page.path, lang: page.tag, dir: page.dir, title: `${title} | Vloertaal`, description: s.counter.slice(0, s.counter.search(/[.!?。؟።؛]/) + 1), ogLocale: page.ogLocale,
      links: PRIVACY_SHORT_PAGES.map((p) => `<link rel="alternate" hreflang="${p.tag}" href="${SITE}${p.path}" />`).join('\n'),
      data: breadcrumbs({ name: title, path: page.path }),
    },
    `<h1>${esc(title)}</h1>
<section><p>${esc(body)}</p></section>
<section aria-labelledby="counter"><h2 id="counter">${esc(s.counterTitle)}</h2><p>${esc(s.counter)}</p><p>${esc(s.first)}</p></section>
<section aria-labelledby="rights"><h2 id="rights">${esc(s.rightsTitle)}</h2><p>${esc(s.rights)}</p><p><a href="mailto:hoi@vloertaal.nl" dir="ltr">hoi@vloertaal.nl</a></p></section>
<p><a href="${PRIVACY_PATH}">${esc(full)}</a></p>
<p class="signed" lang="nl" dir="ltr">${dutchDate(PRIVACY_DATE)}</p>
<footer>${privacyLanguages(code)}</footer>`,
  );
}
