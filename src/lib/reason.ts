import type { UiKey } from '../i18n/types';
import type { Progress } from './progress';

/**
 * "Waarom leer jij Nederlands?": the learner's own reason (the owner's request, 8 November 2026).
 * In the spirit of motivational interviewing: the app does not tell why Dutch matters, it asks,
 * and later gives the learner's own words back at a moment of doubt (back after a pause). Pictures
 * to tap, no typing (A0). Asked once, on the home after a few lessons, not in the first run (it
 * stays short). On this phone only: not in the backup, gone with "Voortgang wissen".
 */
export const REASONS = [
  { id: 'work', emoji: '👷', nl: 'Mijn werk goed doen', key: 'reasonWork' },
  { id: 'kids', emoji: '👨‍👧', nl: 'Mijn kinderen', key: 'reasonKids' },
  { id: 'colleagues', emoji: '🤝', nl: 'Praten met collega’s', key: 'reasonColleagues' },
  { id: 'arrange', emoji: '✉️', nl: 'Zelf dingen regelen', key: 'reasonArrange' },
  { id: 'job', emoji: '📈', nl: 'Een betere baan', key: 'reasonJob' },
  { id: 'home', emoji: '🏠', nl: 'Me thuis voelen in Nederland', key: 'reasonHome' },
] as const satisfies readonly { id: string; emoji: string; nl: string; key: UiKey }[];

export type ReasonId = (typeof REASONS)[number]['id'];

/** All of them may be chosen (the owner, 12 December 2026; one or two before). */
export const MAX_REASONS = 6;
/** A reason of one's own: one short line. */
export const OWN_MAX = 120;

/** A reason of one's own that can be read: a string, trimmed, at most OWN_MAX; "" is none. */
export function readReasonOwn(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined;
  const own = v.trim().slice(0, OWN_MAX).trim();
  return own || undefined;
}
/** Finished lessons before the card comes. */
export const REASON_AFTER = 3;

const KNOWN = new Set<string>(REASONS.map((r) => r.id));

/** The reasons that can be read: known ones, each once, at most MAX_REASONS. */
export function readReasons(v: unknown): ReasonId[] | undefined {
  if (!Array.isArray(v)) return undefined;
  const ids = [...new Set(v.filter((x): x is ReasonId => typeof x === 'string' && KNOWN.has(x)))].slice(0, MAX_REASONS);
  return ids.length ? ids : undefined;
}

type ReasonState = Pick<Progress, 'reasonAsked'>;

/** The card on the home: after REASON_AFTER lessons, until it is answered or put off. */
export function reasonDue(p: ReasonState, lessonsDone: number): boolean {
  return !p.reasonAsked && lessonsDone >= REASON_AFTER;
}

/** The progress after the card: the chosen reasons and one's own (none = "Later"); it does not come back. */
export function withReasons<P extends Pick<Progress, 'reasons' | 'reasonOwn' | 'reasonAsked'>>(p: P, ids: readonly ReasonId[], ownText?: string): P {
  const reasons = readReasons(ids);
  const own = readReasonOwn(ownText);
  const { reasons: _old, reasonOwn: _oldOwn, ...rest } = p;
  return { ...rest, ...(reasons ? { reasons } : {}), ...(own ? { reasonOwn: own } : {}), reasonAsked: true } as P;
}
