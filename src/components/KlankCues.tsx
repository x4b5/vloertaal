import type { ReactNode } from 'react';
import { ui } from '../i18n';
import type { UiKey } from '../i18n/types';
import type { HelpLanguage } from '../i18n/types';
import type { Klank } from '../content/klankMond';
import { klankCues, type HeightCue, type JawCue, type LipsCue, type PlaceCue, type PoseCues } from '../content/klankCues';

/**
 * The four tiles under the mouths of "Hoe zeg je het?" (src/content/klankCues.ts): the mouth, the
 * lips, the tongue and the length, each with a small pictogram and a short value in the learner's
 * language. The pictograms take the colours of the drawings above them (the lips' colour, the
 * tongue's pink), so the eye goes from a tile to the part of the drawing it is about. Not
 * buttons: the card's one button is the mouth itself.
 */

const LIP = '#b8705b';
const LIP_LOW = '#c98670';
const SKIN = '#f0c19c';
const TONGUE = '#d97a6f';
const INSIDE = '#5a2a24';
const INK = '#2a6496';

const JAW_GAP: Record<JawCue, number> = { closed: 4, half: 9, open: 15 };

/** The mouth: two lips with a gap, and a double arrow for how far. */
function JawIcon({ jaw }: { jaw: JawCue }) {
  const g = JAW_GAP[jaw];
  const top = 20 - g / 2;
  const bot = 20 + g / 2;
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill={SKIN} />
      <path d={`M8 ${top}Q20 ${top - 7} 32 ${top}Z`} fill={LIP} />
      <path d={`M8 ${bot}Q20 ${bot + 8} 32 ${bot}Z`} fill={LIP_LOW} />
      {g > 4 && <rect x="9" y={top} width="22" height={g} fill={INSIDE} />}
      <path d={`M36 ${top - 1}V${bot + 1}M34 ${top + 1.5}L36 ${top - 1}L38 ${top + 1.5}M34 ${bot - 1.5}L36 ${bot + 1}L38 ${bot - 1.5}`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The lips from the front: a ring (round), a wide slit with arrows out (wide), or a soft oval. */
function LipsIcon({ lips }: { lips: LipsCue }) {
  const arrowsIn = 'M3 20H8M6 17.5L8.5 20L6 22.5M37 20H32M34 17.5L31.5 20L34 22.5';
  const arrowsOut = 'M7 20H2.5M4.5 17.5L2 20L4.5 22.5M33 20H37.5M35.5 17.5L38 20L35.5 22.5';
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill={SKIN} />
      {(lips === 'forward' || lips === 'round') && (
        <>
          <ellipse cx="20" cy="20" rx={lips === 'forward' ? 9 : 10.5} ry={lips === 'forward' ? 9 : 9} fill={LIP} />
          <ellipse cx="20" cy="20" rx={lips === 'forward' ? 3.2 : 5} ry={lips === 'forward' ? 3.2 : 4.4} fill={INSIDE} />
          <path d={arrowsIn} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {(lips === 'wide' || lips === 'wideTight') && (
        <>
          <path d="M8 20Q20 12 32 20Q20 28 8 20Z" fill={LIP} />
          <path d="M11 20Q20 16 29 20Q20 23.5 11 20Z" fill={INSIDE} />
          <path d={arrowsOut} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {lips === 'relaxed' && (
        <>
          <path d="M10 20Q20 10 30 20Q20 31 10 20Z" fill={LIP} />
          <path d="M13 20Q20 14 27 20Q20 26 13 20Z" fill={INSIDE} />
        </>
      )}
    </svg>
  );
}

const DOT_X: Record<PlaceCue, number> = { front: 13, central: 21, back: 29 };
const DOT_Y: Record<HeightCue, number> = { high: 15, mid: 21, low: 27 };

/**
 * The tongue: the mouth from the side as in the drawing (the face looks left, the lips on the
 * left), the palate as an arch, and the tongue's highest point as a dot where it is.
 */
function TongueIcon({ height, place }: { height: HeightCue; place: PlaceCue }) {
  const x = DOT_X[place];
  const y = DOT_Y[height];
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill={SKIN} />
      {/* The lips and the front teeth, on the left. */}
      <path d="M3 13Q6 12.5 7 15V17H3.5Z" fill={LIP} />
      <path d="M3.5 24H7V26Q6 28.5 3 28Z" fill={LIP_LOW} />
      <path d="M7.5 14.5H10L9.4 19H8Z" fill="#fbf7f0" />
      {/* The palate. */}
      <path d="M8 13Q20 6 35 14" fill="none" stroke="#e3a59c" strokeWidth="2" strokeLinecap="round" />
      {/* The tongue: a hump with its top at the dot. */}
      <path d={`M8 31C9 28 ${x - 6} ${y} ${x} ${y}C${x + 6} ${y} 34 ${Math.min(30, y + 8)} 35 33V37H8Z`} fill={TONGUE} />
      <circle cx={x} cy={y} r="3.4" fill="#fff" stroke={INK} strokeWidth="1.8" />
    </svg>
  );
}

/** Long or short: a long bar or a short one, the sound's length. */
function LengthIcon({ length }: { length: 'short' | 'long' }) {
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill={SKIN} />
      <rect x="7" y="16" width={length === 'long' ? 26 : 9} height="8" rx="4" fill={INK} />
      {length === 'short' && <rect x="19" y="18.5" width="14" height="3" rx="1.5" fill={INK} opacity=".25" />}
    </svg>
  );
}

const JAW_KEY: Record<JawCue, UiKey> = { closed: 'cueJawClosed', half: 'cueJawHalf', open: 'cueJawOpen' };
const LIPS_KEY: Record<LipsCue, UiKey> = { forward: 'cueLipsForward', round: 'cueLipsRound', wideTight: 'cueLipsWideTight', wide: 'cueLipsWide', relaxed: 'cueLipsRelaxed' };
const HEIGHT_KEY: Record<HeightCue, UiKey> = { high: 'cueHigh', mid: 'cueMid', low: 'cueLow' };
const PLACE_KEY: Partial<Record<PlaceCue, UiKey>> = { front: 'cueFront', back: 'cueBack' };

/** A value in the learner's language, or in English (the Dutch track: in Dutch). */
const say = (key: UiKey, lang?: HelpLanguage) => {
  const t = ui(key, lang);
  return t.help ?? t.en;
};
const tongueText = (c: PoseCues, lang?: HelpLanguage) => {
  const place = PLACE_KEY[c.place];
  return place ? `${say(HEIGHT_KEY[c.height], lang)}, ${say(place, lang)}` : say(HEIGHT_KEY[c.height], lang);
};

/** A moving sound whose tongue stays front or back: only its height moves ("in the middle → high, at the front"). */
const tongueMove = (s: PoseCues, e: PoseCues | undefined, lang?: HelpLanguage) => {
  if (!e || (e.height === s.height && e.place === s.place)) return tongueText(s, lang);
  if (e.place !== s.place) return `${tongueText(s, lang)} → ${tongueText(e, lang)}`;
  const place = PLACE_KEY[s.place];
  const heights = `${say(HEIGHT_KEY[s.height], lang)} → ${say(HEIGHT_KEY[e.height], lang)}`;
  return place ? `${heights}, ${say(place, lang)}` : heights;
};

function Tile({ icon, head, value, lang }: { icon: ReactNode; head: UiKey; value: string; lang?: HelpLanguage }) {
  return (
    <li className="klank-cue">
      {icon}
      <span className="klank-cue-text">
        <span className="klank-cue-head">{say(head, lang)}</span>
        <span className="klank-cue-value">{value}</span>
      </span>
    </li>
  );
}

export function KlankCues({ klank, lang }: { klank: Klank; lang?: HelpLanguage }) {
  const c = klankCues(klank);
  const s = c.start;
  const e = c.end;
  /** "half open → almost closed" for a moving sound where it changes. */
  const both = (a: string, b?: string) => (b && b !== a ? `${a} → ${b}` : a);
  const rtl = lang?.dir === 'rtl';
  return (
    <ul className="klank-cues" dir={rtl ? 'rtl' : undefined} lang={lang?.code === 'nl' ? 'nl' : lang?.code ?? 'en'}>
      <Tile icon={<JawIcon jaw={s.jaw} />} head="cueMouth" lang={lang} value={both(say(JAW_KEY[s.jaw], lang), e && say(JAW_KEY[e.jaw], lang))} />
      <Tile icon={<LipsIcon lips={s.lips} />} head="cueLips" lang={lang} value={both(say(LIPS_KEY[s.lips], lang), e && say(LIPS_KEY[e.lips], lang))} />
      <Tile icon={<TongueIcon height={s.height} place={s.place} />} head="cueTongue" lang={lang} value={tongueMove(s, e, lang)} />
      <Tile icon={<LengthIcon length={c.length} />} head="cueLength" lang={lang} value={say(c.length === 'short' ? 'cueShort' : 'cueLong', lang)} />
    </ul>
  );
}
