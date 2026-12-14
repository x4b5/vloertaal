import { moreDutchRows, type MoreDutchRow } from '../content/moreDutch';
import { ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { breakable } from '../lib/dutch';
import type { Country } from '../lib/progress';
import { dutchUi } from '../lib/track';
import { WordPicture } from '../pictures';
import { Bi } from './Bi';
import { ChromeBack } from './ChromeBack';
import { ChevronIcon, GlobeIcon } from './Icons';
import { NlPair } from './NlPair';
import { SpeakButton } from './SpeakButton';

/** The site as people see it ("leessimpel.nl"). */
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * "Meer Nederlands, buiten de app" (src/content/moreDutch.ts): ideas to practise Dutch outside the
 * app, from the Hulp tab of both tracks. A list screen like the Sociale kaart (the named exception
 * of the tap rule): one list, one kind of row, at most one tap per row. A row with a site opens it
 * in a new tab; a row without one has one speaker instead (not counted).
 */
export function MoreDutch({ lang, country, onBack }: { lang?: HelpLanguage; country?: Country; onBack: () => void }) {
  return (
    <div className="screen more-dutch" lang="nl">
      <div className="screen-head">
        <ChromeBack lang={lang} onBack={onBack} />
        <h1 className="sm-title">
          <NlPair nlFirst nl="Meer Nederlands, buiten de app" nlClass="sm-title-nl" text={ui('moreDutch', lang)} />
        </h1>
      </div>
      <p className="muted rh-hint"><Bi text={ui('moreDutchHint', lang)} /></p>
      <ul className="rh-rows md-rows" data-list="more-dutch">
        {moreDutchRows(country).map((r) => <Row key={r.id} row={r} lang={lang} />)}
      </ul>
    </div>
  );
}

function Row({ row: r, lang }: { row: MoreDutchRow; lang?: HelpLanguage }) {
  const body = (
    <>
      <span className="rh-emoji rh-pic" aria-hidden><WordPicture id={r.picture} emoji={r.emoji} size={36} /></span>
      <span className="rh-text">
        <span className="rh-name">{breakable(r.name)}</span>
        <span className="rh-when md-what">
          {/* `content`: the Dutch line with its meaning in the help language under it (Werkregels: the Dutch only). */}
          <NlPair content nlFirst nl={r.what} nlClass="md-what-nl" className="md-what-help" text={ui(r.help, lang)} />
        </span>
        {r.url && <span className="rh-show"><span className="rh-show-link" dir="ltr">{shortUrl(r.url)}</span></span>}
      </span>
    </>
  );
  if (r.url) {
    return (
      <li className="rh-row md-row">
        <a className="rh-card rh-link" href={r.url} target="_blank" rel="noopener" aria-label={`${r.name}: open ${shortUrl(r.url)}. ${r.what}`}>
          {body}
          <span className="rh-go" aria-hidden><GlobeIcon size={24} /></span>
        </a>
      </li>
    );
  }
  return (
    <li className="rh-row md-row">
      <div className="rh-card rh-say">
        {body}
        <span className="rh-go rh-go-say"><SpeakButton text={`${r.name}. ${r.what}`} long needsDevice help={lang} /></span>
      </div>
    </li>
  );
}

/** The one link to this screen, below the Hulp tab's own content (both tracks). */
export function MoreDutchLink({ lang, onOpen }: { lang?: HelpLanguage; onOpen: () => void }) {
  return (
    <button type="button" className="hub-card hub-tips more-dutch-link" onClick={onOpen}>
      <span className="hub-icon" aria-hidden><WordPicture id="w.taalles" emoji="🌱" size={34} /></span>
      <span className="hub-text">
        <NlPair nlFirst nl="Meer Nederlands, buiten de app" nlClass="hub-nl" text={ui('moreDutch', lang)} />
        {/* The work-rules track: a line under it, as "Alle regels" and the Sociale kaart have. */}
        {dutchUi(lang) && <span className="bi">Zo oefen je ook buiten de app.</span>}
      </span>
      <ChevronIcon size={24} />
    </button>
  );
}
