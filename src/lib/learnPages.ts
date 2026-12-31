import { units } from '../content/curriculum';
import { LEARN, type LearnTexts } from '../content/learn';
import { sectors } from '../content/sectors';
import type { Unit, Word } from '../content/types';
import { uiNl } from '../i18n/nl';
import { type UiKey, uiEn } from '../i18n/types';
import { LANG_PAGES, type LangPage, type PageCode } from './langPages';
import { packText } from './pageTexts';
import { LEARN_PATH, TOPICS_PATH } from './paths';
import { APP_DATA, breadcrumbs, esc, plainPage, SITE } from './plainPage';
import { unitItems } from './unitContent';
import { recording, SAY_JS_FILE, wordImage } from './wordMedia';
import { hasPicture } from './wordPicture';
import { WORD_TOPICS, type WordTopic } from './wordTopics';

/**
 * For whoever wants to learn or improve Dutch, for work or not, in their own language
 * (docs/seo-plan.md, round of 23 December 2026):
 *  - /nederlands-leren/ and /pl/learn-dutch/ …: what you practise, how to get better, questions and
 *    answers (texts: src/content/learn.ts);
 *  - /pl/learn-dutch/health/ …: the words, sentences and chats of a topic (src/lib/wordTopics.ts),
 *    Dutch beside the app's own translation.
 */

export type LearnCode = PageCode | 'nl';
type Page = Omit<LangPage, 'code'> & { code: LearnCode };

const NL: Page = { code: 'nl', path: '/', tag: 'nl', dir: 'ltr', nativeName: 'Nederlands', ogLocale: 'nl_NL' };
/** Dutch first, then the help languages and English. */
const ALL: readonly Page[] = [NL, ...LANG_PAGES];
const pageOf = (code: LearnCode): Page => ALL.find((p) => p.code === code)!;

export const learnPath = (code: LearnCode): string => (code === 'nl' ? LEARN_PATH : `/${code}/learn-dutch/`);
export const wordsPath = (code: LearnCode, t: WordTopic): string => (code === 'nl' ? t.nlPath : `${learnPath(code)}${t.slug}/`);

export const LEARN_PAGES: readonly { code: LearnCode; path: string }[] = ALL.map((p) => ({ code: p.code, path: learnPath(p.code) }));
export const WORD_PAGES: readonly { code: PageCode; topic: WordTopic; path: string }[] = LANG_PAGES.flatMap((p) =>
  WORD_TOPICS.map((topic) => ({ code: p.code, topic, path: wordsPath(p.code, topic) })),
);

/** The same page in every language (hreflang), English for any other language. */
function alternates(path: (code: LearnCode) => string): string {
  return [
    ...ALL.map((p) => `<link rel="alternate" hreflang="${p.tag}" href="${SITE}${path(p.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${path('en')}" />`,
  ].join('\n');
}

/** For a Dutch topic or sector page: its word lists in the other languages, if it has them. */
export function wordAlternates(nlPath: string): string | undefined {
  const t = WORD_TOPICS.find((x) => x.nlPath === nlPath);
  return t && alternates((code) => wordsPath(code, t));
}

function ui(code: LearnCode, key: UiKey): string {
  if (code === 'nl') return uiNl[key] as string;
  return code === 'en' ? (uiEn[key] as string) : packText(code).ui(key);
}

/** Links to the same page in the other languages. */
function sameInOtherLanguages(code: LearnCode, path: (code: LearnCode) => string): string {
  return `<nav aria-label="${esc(ui(code, 'chooseLanguage'))}"><ul>${ALL.map(
    (p) => `<li><a href="${path(p.code)}" lang="${p.tag}" hreflang="${p.tag}" dir="${p.dir}"${p.code === code ? ' aria-current="page"' : ''}>${esc(p.nativeName)}</a></li>`,
  ).join('')}</ul></nav>`;
}

/** The translation is not checked yet; the English and Dutch pages have no translation of the lessons to check. */
const betaNote = (code: LearnCode) => (code === 'nl' || code === 'en' ? '' : `<p class="signed">${esc(ui(code, 'beta'))}.</p>`);

/** The questions with the app's own names of the buttons filled in. */
export const learnFaq = (code: LearnCode): { q: string; a: string }[] =>
  LEARN[code].faq.map(([q, a]) => ({ q, a: a.replace('{all}', ui(code, 'allTopics')).replace('{unsure}', ui(code, 'lifeChoice')) }));

const unitsOf = (t: WordTopic): Unit[] =>
  ('unit' in t ? [t.unit] : sectors.find((s) => s.id === t.sector)!.units).map((id) => {
    const u = units.find((x) => x.id === id);
    if (!u) throw new Error(`learnPages: no unit ${id}`);
    return u;
  });

/** Every word on the word lists that has a picture, once (scripts/icons/make-woorden.cjs). */
export function pictureWords(): Word[] {
  const all = WORD_TOPICS.flatMap((t) => unitItems(unitsOf(t)).words).filter(hasPicture);
  return [...new Map(all.map((w) => [w.id, w])).values()];
}

/** A text of the course in the page's language; throws when a help language misses it. */
function gloss(code: PageCode, id: string, en: string): string {
  if (code === 'en') return en;
  const t = packText(code).gloss(id);
  if (t === undefined) throw new Error(`learnPages: ${code} has no text for ${id}`);
  return t;
}

/** The topic's name in the page's language: the unit's title, or the sector's name. */
export function topicName(code: LearnCode, t: WordTopic): string {
  if ('sector' in t) return ui(code, sectors.find((s) => s.id === t.sector)!.key);
  if (t.unit === 'u.basis') return LEARN[code].basics;
  const unit = unitsOf(t)[0];
  return code === 'nl' ? unit.titleNl : gloss(code, unit.id, unit.title);
}

const appHref = (code: LearnCode, unitId?: string): string => {
  const params = new URLSearchParams();
  if (code !== 'en' && code !== 'nl') params.set('taal', code);
  if (unitId) params.set('unit', unitId.slice(2));
  const q = params.toString();
  return esc(`/${q ? `?${q}` : ''}`);
};

/** "… | Vloertaal", or without the name where it would not fit a search result. */
const branded = (title: string): string => ([...title].length <= 48 ? `${title} | Vloertaal` : title);

const footer = (code: LearnCode, path: (code: LearnCode) => string): string => `${betaNote(code)}
<footer>
${sameInOtherLanguages(code, path)}
<p><a href="mailto:hoi@vloertaal.nl" dir="ltr">hoi@vloertaal.nl</a></p>
</footer>`;

const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Vloertaal', url: `${SITE}/` };

/** The links to the word lists; on the Dutch page to the Dutch topic and sector pages. */
function topicList(code: LearnCode, but?: WordTopic): string {
  return `<ul class="lines">${WORD_TOPICS.filter((t) => t !== but).map((t) => `<li><a href="${wordsPath(code, t)}">${esc(topicName(code, t))}</a></li>`).join('')}</ul>`;
}

/** /nederlands-leren/, /pl/learn-dutch/ …: learn or improve Dutch, in this language. */
export function learnPage(code: LearnCode): string {
  const p = pageOf(code);
  const t: LearnTexts = LEARN[code];
  const path = learnPath(code);
  const arrow = p.dir === 'rtl' ? '←' : '→';
  const faq = learnFaq(code);
  const cta = `<a class="cta" href="${appHref(code)}">${esc(ui(code, 'start'))} ${arrow}</a>`;
  const crumbs = [...(code === 'nl' ? [] : [{ name: p.nativeName, path: p.path }]), { name: t.title, path }];
  const data = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: t.h1, url: `${SITE}${path}`, description: t.desc, inLanguage: p.tag, isPartOf: WEBSITE, about: APP_DATA },
    breadcrumbs(...crumbs),
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: p.tag, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return plainPage(
    { path, lang: p.tag, dir: p.dir, title: branded(t.title), description: t.desc, ogLocale: p.ogLocale, ogAlt: `Vloertaal – ${t.title}`, links: alternates(learnPath), data },
    `<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.lead)}</p>
${cta}
<section aria-labelledby="what"><h2 id="what">${esc(t.whatH)}</h2><p>${esc(t.what)}</p></section>
<section aria-labelledby="steps"><h2 id="steps">${esc(t.stepsH)}</h2><ol class="lines">${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
<section aria-labelledby="topics"><h2 id="topics">${esc(t.words)}</h2>${topicList(code)}${code === 'nl' ? `<p><a href="${TOPICS_PATH}">Alle onderwerpen</a></p>` : ''}</section>
<section aria-labelledby="faq"><h2 id="faq">${esc(t.faqH)}</h2>
${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n')}</section>
${cta}
${code === 'nl' ? '' : `<p><a href="${p.path}">${esc(ui(code, 'appTagline'))}</a> · <a href="${p.path}tip/">${esc(ui(code, 'cultureTips'))}</a></p>`}
${footer(code, learnPath)}`,
  );
}

/** /pl/learn-dutch/health/ …: a topic's words, sentences and chats, Dutch beside the translation. */
export function wordsPage(code: PageCode, topic: WordTopic): string {
  const p = pageOf(code);
  const t = LEARN[code];
  const path = wordsPath(code, topic);
  const list = unitsOf(topic);
  const { words, sentences, chats } = unitItems(list);
  const name = topicName(code, topic);
  // (French puts a space before the colon.)
  const heading = `${t.words}${code === 'fr' ? '\u00a0' : ''}: ${name}`;
  const arrow = p.dir === 'rtl' ? '←' : '→';
  // The search line shows real words of the topic, as many as fit.
  const line = (n: number) => `${heading}${/[?!.؟።]$/.test(heading) ? '' : '.'} ${n ? `${words.slice(0, n).map((w) => w.nl).join(', ')}. ` : ''}${t.wordsLead}`;
  const description = line([4, 3, 2, 1].find((n) => [...line(n)].length <= 160) ?? 0);
  const nl = (s: string) => `<span lang="nl" dir="ltr">${esc(s)}</span>`;
  /** The Dutch line, with a button that plays its recording. */
  const said = (s: string) => {
    const clip = recording(s);
    return clip ? `${nl(s)} <button type="button" class="say" data-say="${esc(clip)}" aria-label="${esc(`${ui(code, 'tagListen')}: ${s}`)}">🔊</button>` : nl(s);
  };
  const word = (w: Word) => {
    const src = wordImage(w);
    const meaning = gloss(code, w.id, w.en);
    const img = src ? `<img src="${src}" alt="${esc(`${w.nl} – ${meaning}`)}" width="88" height="88" loading="lazy" />` : '<span></span>';
    return `<li>${img}<p><strong>${said(w.nl)}</strong><br />${esc(meaning)}</p></li>`;
  };
  const cta = `<a class="cta" href="${appHref(code, list[0].id)}">${esc(ui(code, 'start'))} ${arrow}</a>`;
  const data = [
    {
      '@context': 'https://schema.org', '@type': 'LearningResource', name: heading, url: `${SITE}${path}`, description, inLanguage: [p.tag, 'nl'],
      learningResourceType: 'vocabulary list', teaches: `Dutch: ${topicName('en', topic)}`, isAccessibleForFree: true, isPartOf: WEBSITE, about: APP_DATA,
    },
    breadcrumbs({ name: p.nativeName, path: p.path }, { name: t.title, path: learnPath(code) }, { name, path }),
  ];
  return plainPage(
    { path, lang: p.tag, dir: p.dir, title: branded(heading), description, ogLocale: p.ogLocale, ogAlt: `Vloertaal – ${heading}`, links: alternates((c) => wordsPath(c, topic)), data },
    `<p><a href="${learnPath(code)}">${esc(t.title)}</a></p>
<h1>${esc(heading)}</h1>
<p class="lead">${esc(t.wordsLead)}</p>
${cta}
<section><ul class="cards">
${words.map(word).join('\n')}
</ul></section>
<section aria-labelledby="sentences"><h2 id="sentences">${esc(t.sentences)}</h2>
<ul class="lines">${sentences.map((s) => `<li>${said(s.nl)}<br />${esc(gloss(code, s.id, s.en))}</li>`).join('')}</ul></section>
${chats.length ? `<section aria-labelledby="chats"><h2 id="chats">${esc(t.chats)}</h2>
<ul class="lines">${chats.map((c) => `<li>${said(c.prompt.nl)}<br />${esc(gloss(code, c.prompt.id, c.prompt.en))}<br />– ${said(c.reply.nl)}<br />– ${esc(gloss(code, c.reply.id, c.reply.en))}</li>`).join('')}</ul></section>` : ''}
${cta}
<section aria-labelledby="more"><h2 id="more">${esc(t.words)}</h2>${topicList(code, topic)}</section>
${footer(code, (c) => wordsPath(c, topic))}
<script src="/${SAY_JS_FILE.fileName}" defer></script>`,
  );
}
