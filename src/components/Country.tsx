import { said, ui } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import type { Country } from '../lib/progress';
import type { HomeChoice } from '../lib/home';
import { REGIONS, regionsOn } from '../content/regio';
import { PinIcon } from './Icons';
import { ChoiceCards, QuestionHead, type ChoiceOption } from './Choice';
import { ChromeHead } from './ChromeBack';
import { ModeSay } from './HelpSay';
import { readAloudNow } from '../lib/readAloud';

/** The flag of the Netherlands or Belgium, drawn (a flag emoji is two letters on some phones). */
export const CountryFlag = ({ country }: { country: Country }) => (
  <svg className="country-flag" viewBox="0 0 30 20" width={42} height={28} aria-hidden focusable="false">
    {country === 'nl'
      ? <><rect width="30" height="6.67" fill="#AE1C28" /><rect y="6.67" width="30" height="6.67" fill="#fff" /><rect y="13.33" width="30" height="6.67" fill="#21468B" /></>
      : <><rect width="10" height="20" fill="#000" /><rect x="10" width="10" height="20" fill="#FAE042" /><rect x="20" width="10" height="20" fill="#ED2939" /></>}
    <rect width="30" height="20" fill="none" stroke="currentColor" strokeOpacity="0.35" />
  </svg>
);

/** The two cards of "In welk land werk je?" (Settings and the first run): the same everywhere. */
export const countryOptions = (lang?: HelpLanguage): ChoiceOption<Country>[] => ([
  { id: 'nl', nl: 'Nederland', text: ui('countryNl', lang), picture: <CountryFlag country="nl" /> },
  { id: 'be', nl: 'België (Vlaanderen)', text: ui('countryBe', lang), picture: <CountryFlag country="be" /> },
] as ChoiceOption<Country>[]).map((o) => (readAloudNow() ? { ...o, extra: <ModeSay text={o.text.help} lang={lang} /> } : o));

/**
 * The three cards of "Waar woon je?" (src/lib/home.ts): the Netherlands, the Netherlands in
 * Zuid-Limburg (while the regions are offered; the region's name is never translated), and Belgium.
 */
export function homeOptions(lang?: HelpLanguage): ChoiceOption<HomeChoice>[] {
  const [nl, be] = countryOptions(lang);
  const regions = regionsOn() ? REGIONS : [];
  return [nl, ...regions.map((r): ChoiceOption<HomeChoice> => ({
    ...nl, id: r.id, nl: `Nederland, in ${r.nl}`, text: { ...nl.text, en: `${nl.text.en}, ${r.nl}`, ...(nl.text.help ? { help: `${nl.text.help}${lang?.dir === 'rtl' ? '،' : ','} ${r.nl}` } : {}) }, picture: <PinIcon size={28} />,
  })), be];
}

/**
 * "Waar woon je?" on a page of its own: once, right before the first lesson about living
 * (src/lib/home.ts asksHome), and as the last question of the start for who learns for daily life
 * (no job, so no "In welk land werk je?"). Three cards and the back arrow.
 */
export function HomeCountryScreen({ lang, onDone, onBack }: { lang?: HelpLanguage; onDone: (c: HomeChoice) => void; onBack?: () => void }) {
  const title = ui('homeTitle', lang);
  return (
    <div className="screen onboarding sector-screen country-screen home-country max3-page" dir={lang?.dir}>
      {onBack && <ChromeHead lang={lang} onBack={onBack} />}
      <QuestionHead nl="Waar woon je?" text={title} hint={ui('homeHint', lang)} say auto lang={lang} />
      <ChoiceCards label={said(title)} onPick={onDone} options={homeOptions(lang)} dir={lang?.dir} />
    </div>
  );
}

/**
 * "In welk land werk je?" on a page of its own: in the first run right after the sector (both
 * tracks: the work rules and some tips differ per country), and once on opening the home for a
 * learner who started before the question existed (src/lib/onboarding.ts askCountry). Two cards
 * and nothing else to tap (the back arrow only in the first run). The choice can change later in
 * Settings.
 */
export function CountryScreen({ lang, onDone, onBack }: {
  lang?: HelpLanguage;
  onDone: (c: Country) => void;
  /** First run only: back to the sector. */
  onBack?: () => void;
}) {
  const title = ui('countryTitle', lang);
  return (
    <div className="screen onboarding sector-screen country-screen max3-page" dir={lang?.dir}>
      {onBack && <ChromeHead lang={lang} onBack={onBack} />}
      <QuestionHead nl="In welk land werk je?" text={title} hint={ui('countryHint', lang)} say auto lang={lang} />
      <ChoiceCards label={said(title)} onPick={onDone} options={countryOptions(lang)} dir={lang?.dir} />
    </div>
  );
}
