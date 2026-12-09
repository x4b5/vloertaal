import { Fragment, type ReactNode } from 'react';
import { langTag, type Bilingual } from '../i18n';
import type { HelpLanguage } from '../i18n/types';
import { allMatches } from '../lib/matches';
import { SpeakerIcon } from './Icons';

/**
 * "Tik op 🔊": the speaker in a text is the app's own speaker icon (SVG), not the emoji (the
 * owner's rule: only SVG). Works on a string or on the parts isolateLatin made.
 */
export function iconize(node: ReactNode): ReactNode {
  const one = (s: string, k: number | string): ReactNode => {
    if (!s.includes('🔊')) return s;
    const bits = s.split('🔊');
    return bits.flatMap((b, i) => (i === 0 ? [b] : [<SpeakerIcon key={`${k}-${i}`} size={18} className="inline-icon" />, b]));
  };
  if (typeof node === 'string') return one(node, 's');
  if (Array.isArray(node)) return node.map((n, i) => (typeof n === 'string' ? one(n, i) : n));
  return node;
}

/**
 * Bilingual text. With a help language, that language comes first in the large type and the
 * English sits small underneath: the learner reads their own language, English is support.
 * Without one, it is just the English. (The main line keeps the class bi-en and the small line
 * bi-help, so every screen's sizing keeps working.)
 */
export function Bi({ text, className }: { text: Bilingual; className?: string }) {
  // The work-rules track reads in Dutch only: the Dutch line, and no English in the page at all
  // (not hidden: left out, so a screen reader never reads it either).
  if (text.lang?.code === 'nl') {
    return (
      <span className={`bi ${className ?? ''}`}>
        <span className="bi-en" lang="nl">{iconize(text.help ?? text.en)}</span>
      </span>
    );
  }
  if (text.help && text.lang) {
    // A right-to-left help language makes the whole pair one right-to-left block, so the
    // English line under it starts on the same (right) side and nothing zig-zags. The English
    // keeps its own direction, so its full stop or question mark stays at its end.
    const rtl = text.lang.dir === 'rtl';
    return (
      <span className={`bi bi-swap ${className ?? ''}`} dir={rtl ? 'rtl' : undefined}>
        <HelpText text={text.help} lang={text.lang} className="bi-en" />
        {/* Shown only where a context lays the pair out on one line (see .bi-sep). */}
        <span className="bi-sep" aria-hidden>·</span>
        <span className="bi-help" lang="en" dir={rtl ? 'ltr' : undefined}>{iconize(text.en)}</span>
        <CoachLine nl={text.nl} />
      </span>
    );
  }
  return (
    <span className={`bi ${className ?? ''}`}>
      {/* English only: English (the page itself is Dutch, lang="nl"). */}
      <span className="bi-en" lang="en">{iconize(text.en)}</span>
      <CoachLine nl={text.nl} />
    </span>
  );
}

/**
 * The same text in Dutch, for the coach who reads along (the "NL" button in a lesson,
 * src/lib/coachDutch.ts). Only there once the Dutch texts are loaded; shown by styles.css while
 * <html> has `nl-on`, hidden (and not read out) otherwise.
 */
export function CoachLine({ nl }: { nl?: string }) {
  if (!nl) return null;
  return <span className="bi-nl" lang="nl" dir="ltr">{iconize(nl)}</span>;
}

/** Help languages written in the Latin script: a Dutch phrase in them needs no isolating. */
const LATIN_SCRIPT = new Set(['pl', 'ro', 'tr', 'nl', 'es', 'pt', 'fr', 'de', 'so']);

/** A line in the help language, with its own language and direction. */
export function HelpText({ text, lang, className = 'bi-help' }: { text: string; lang: HelpLanguage; className?: string }) {
  return (
    <span className={className} lang={langTag(lang.code)} dir={lang.dir}>
      {iconize(lang.dir === 'rtl' || !LATIN_SCRIPT.has(lang.code) ? isolateLatin(text) : text)}
    </span>
  );
}

// A run of Latin-script words (a Dutch phrase quoted in an Arabic or Persian sentence), with
// the "!", "?" or "…" that closes it when a quote mark follows ("«Zeg maar jij, hoor!»"). A
// quoted message of a few sentences is one run too ("«… te laat. Sorry! Groet, Ali»").
const L = 'A-Za-z\\u00C0-\\u024F';
const WORD = `[${L}0-9][${L}0-9'’\\-]*`;
// A time or an amount ("8:30", "6,50", "1.200") is one run: isolating "8" and "30" apart would
// show "30:8" in right-to-left text.
const NUM = '[0-9]+(?:[:.,][0-9]+)+';
const TOKEN = `(?:${NUM}|${WORD})`;
const OPEN_QUOTE = '«„“"\'‘';
const CLOSE_QUOTE = '»”“"\'’';
/** Quotes up to this many characters stay on one line. */
const SHORT_QUOTE = 20;
const LATIN_RUN = new RegExp(`${TOKEN}(?:[.,:;!?…]?\\s+${TOKEN})*(?:\\s?(?:…|[!?.])+(?=[»”"“«']))?`, 'g');

/**
 * In right-to-left text the bidi algorithm reorders the punctuation around an embedded
 * left-to-right phrase ("«!Zeg maar jij, hoor»"). Isolating each Latin run in a <bdi dir="ltr">
 * keeps the phrase intact and puts it in its place in the sentence. Done at render time so the
 * translation files stay plain text.
 */
export function isolateLatin(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of allMatches(text, LATIN_RUN)) {
    let at = m.index ?? 0;
    let end = at + m[0].length;
    // A quoted phrase takes its quote marks along, so they stay with it (and the right way
    // round) in right-to-left text: «Zeg maar jij, hoor!», never «!Zeg … hoor» split up.
    const quoted = at > last && OPEN_QUOTE.includes(text[at - 1]) && CLOSE_QUOTE.includes(text[end] ?? '');
    if (quoted) { at -= 1; end += 1; }
    if (at > last) parts.push(text.slice(last, at));
    const phrase = text.slice(at, end);
    // A short quote is never broken over two lines (a long one still wraps where it must).
    const keep = quoted && m[0].length <= SHORT_QUOTE;
    // A phrase with letters is Dutch (a quote, a word, a name like Bram or Vloertaal): lang="nl", so
    // a screen reader says it with a Dutch voice, not the help language's. A time or an amount
    // alone keeps the sentence's language (it is read as part of it).
    const words = /[A-Za-z\u00C0-\u024F]/.test(m[0]);
    parts.push(<bdi key={at} dir="ltr" lang={words ? 'nl' : undefined} className={keep ? 'nl-quote' : undefined}>{phrase}</bdi>);
    last = end;
  }
  if (!parts.length) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/**
 * A tip's line with its Dutch key terms in bold ("bedrijfsarts", "uitzendbureau"): the words the
 * learner will hear at work, the same in every help language (the owner, 8 November 2026). Only
 * the first time a term is on the page (`seen` is shared by the page's lines), whole words only,
 * any case. The rest is shown as HelpText shows it (a Latin run isolated in a non-Latin script).
 */
export function withTerms(text: string, lang: HelpLanguage | undefined, terms: readonly string[], seen: Set<string>): ReactNode {
  const isolate = Boolean(lang && (lang.dir === 'rtl' || !LATIN_SCRIPT.has(lang.code)));
  const plain = (t: string, k: number) => <Fragment key={k}>{iconize(isolate ? isolateLatin(t) : t)}</Fragment>;
  const todo = terms.filter((t) => !seen.has(t.toLowerCase()));
  if (!todo.length) return plain(text, 0);
  const esc = [...todo].sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // The letter before is matched (not looked behind: an old iPhone cannot, tests/oldPhones.test.ts).
  const re = new RegExp(`(^|[^\\p{L}\\p{N}])(${esc.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of allMatches(text, re)) {
    const word = m[2];
    const key = word.toLowerCase();
    const term = todo.find((t) => t.toLowerCase() === key);
    if (!term || seen.has(key)) continue;
    seen.add(key);
    const at = (m.index ?? 0) + m[1].length;
    if (at > last) parts.push(plain(text.slice(last, at), last));
    const bold = <strong className="tip-term" lang="nl">{word}</strong>;
    parts.push(isolate ? <bdi key={`t${at}`} dir="ltr">{bold}</bdi> : <Fragment key={`t${at}`}>{bold}</Fragment>);
    last = at + word.length;
  }
  if (last < text.length) parts.push(plain(text.slice(last), last));
  return parts;
}
