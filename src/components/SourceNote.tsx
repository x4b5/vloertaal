import { updateDate, dateLocale } from '../content/updateDate';
import type { Source } from '../content/sources';
import { ui, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { sourcesOf } from '../lib/tips';
import { Bi } from './Bi';
import { ChevronIcon } from './Icons';

/** "Pagina bijgewerkt: 23 december 2026" in the English line, the help language and Dutch. */
function withDate(text: Bilingual, day: string, lang?: HelpLanguage): Bilingual {
  return {
    ...text,
    en: text.en.replace('{date}', updateDate(day, 'en-GB')),
    help: text.help?.replace('{date}', updateDate(day, dateLocale(lang?.code ?? 'nl'))),
    nl: text.nl?.replace('{date}', updateDate(day)),
  };
}

function SourceRow({ source, lang }: { source: Source; lang?: HelpLanguage }) {
  return (
    <li className="source-row">
      <a href={source.url} target="_blank" rel="noopener" lang="nl" dir="ltr">{source.org}: {source.title}</a>
      {source.updated && <span className="source-date"><Bi text={withDate(ui('sourceUpdated', lang), source.updated, lang)} /></span>}
      <span className="source-date"><Bi text={withDate(ui('sourceChecked', lang), source.checked, lang)} /></span>
    </li>
  );
}

/**
 * "Bron": the official page behind a tip or a rule card (src/content/sources). The owner's
 * request, 23 December 2026: only the word, because a whole source under every text is too busy;
 * a tap shows the page, the link, the page's own date and the day we checked our text against it.
 * Nothing at all when the statement has no official source.
 */
export function SourceNote({ id, lang }: { id: string; lang?: HelpLanguage }) {
  const sources = sourcesOf(id);
  if (!sources.length) return null;
  return (
    <details className="info-more source-note">
      <summary className="info-more-summary">
        <Bi text={ui('source', lang)} />
        <ChevronIcon size={16} />
      </summary>
      <ul className="info-more-body source-list">
        {sources.map((s) => <SourceRow key={s.url} source={s} lang={lang} />)}
      </ul>
    </details>
  );
}
