import type { CharacterId } from '../../components/Characters';
import type { Emotion, Expr } from '../../components/Faces';
import { DARK, FACE as CALM, Features, Kop as AppKop, ln, teeth, under, type Face, type Trekken } from '../../components/Kop';

/**
 * What the word pictures add to the cast's head (src/components/Kop.tsx): the feelings, the head turned
 * the other way, a head without its helmet, and the features alone for a child.
 */

const closed = (d: string, w = 1.7) => (lip: string) => ln(d, lip, w);

/** What a head can feel: the app's own list, tired (heavy lids, the brows up to keep them open) and serious (a straight mouth, level brows). */
export type Gevoel = Emotion | 'tired' | 'serious';

const FACE: Record<Expr | Gevoel | 'talk', Face> = {
  ...CALM,
  angry: { brow: [-4.6, -9.4, -0.6, -4.8, -9.2, -0.6], open: 0.62, low: 0.35, frown: true, mouth: (l) => <>{ln('M58.8 78.6C61 75.4 66.6 75.2 69.2 77.8', l, 2.2)}{ln('M61.8 81.6Q64.2 80.8 66.8 81.4', l, 1.3, 0.5)}</> },
  afraid: {
    brow: [-12, -8.4, -1, -12, -8.2, -1], open: 1.35,
    mouth: <><path d="M59.8 77.6C60.4 74.4 67 74.2 67.8 77.2C68 80.4 66 81.4 63.8 81.4C61.4 81.4 59.6 80.4 59.8 77.6Z" fill={DARK} />{teeth('M61 75.9C63 75 65.4 75 66.9 75.7L66.6 76.9C64.8 76.6 63 76.6 61.2 77Z')}</>,
  },
  pain: {
    brow: [-5, -8.6, 0.4, -5.2, -8.4, 0.4], open: 1, shut: 'tight', frown: true, cheeks: 0.6,
    mouth: <><path d="M57.8 74.6C61.6 73.6 66.8 73.4 70 74.2C70.6 77 69.6 80 68.4 80.4C65.4 79.6 62.4 79.8 59.4 80.8C58 79.6 57.2 76.8 57.8 74.6Z" fill={DARK} />{teeth('M58.9 75.5C62.4 74.7 66.6 74.5 69.2 75L69 77C65.8 76.7 62.6 76.9 59.2 77.6Z')}{ln('M62 75.1V77M65.4 74.8V76.7', '#cfc4bb', 0.7)}</>,
  },
  sick: { brow: [-9.6, -7, 0, -9.6, -6.8, 0], open: 0.5, look: [0, 0.8], mouth: closed('M60.4 78.4C62.2 76.4 65.6 76.4 67.6 78', 1.8) },
  worried: { brow: [-11.4, -7, -0.4, -11.6, -6.8, -0.4], open: 1.1, mouth: closed('M59 78C60.8 75.6 62.8 76.2 64.4 77.2C66 78.2 67.6 77.6 69 76', 1.8) },
  sad: { brow: [-11, -6.4, 0.2, -11, -6.2, 0.2], open: 0.6, look: [0, 0.9], mouth: (l) => <>{ln('M59 79.2C61.2 75.4 66.4 75.2 68.8 78.4', l, 1.9)}{under(l)}</> },
  serious: { brow: [-6.6, -8, -0.8, -6.8, -7.8, -0.8], open: 0.92, mouth: (l) => <>{ln('M59.4 77.2C62 76.8 65.8 76.7 68.6 76.6', l, 1.8)}{under(l)}</> },
  confused: { brow: [-6, -7.6, -0.6, -11.6, -9.4, -2.6], open: 1.02, look: [0.5, -0.3], mouth: closed('M59.6 78.4C62 77.8 65.4 76.8 68 74.8', 1.9) },
  rest: { brow: [-7.6, -6.6, -1.4, -7.8, -6.4, -1.2], open: 1, shut: 1.9, mouth: closed('M60 76C62 77.6 65.8 77.6 68 75.6', 1.7) },
  tired: { brow: [-10, -7.4, -1, -10.2, -7.2, -1], open: 0.42, look: [0, 0.7], cheeks: 0.35, mouth: (l) => <>{ln('M59.6 77.4C61.8 76.4 65.8 76.2 68 77.4', l, 1.8)}{under(l)}</> },
  proud: { brow: [-10, -8.6, -2.4, -10.2, -8.4, -2.2], open: 1, shut: -2.3, cheeks: 0.8, mouth: CALM.joy.mouth },
};
const SHOUT = (
  <>
    <path d="M58 73.6C61.6 71.6 67 71.4 70 73C71.6 78 69.6 83 64.6 83.2C59.6 83.2 57 78.6 58 73.6Z" fill={DARK} />
    {teeth('M59 74C62.2 72.4 66.4 72.2 69.2 73.4L68.8 75.6C65.8 75 62.4 75.2 59.2 76.4Z')}
    <path d="M60.6 81.2C62.4 78.8 66.4 78.8 68 80.6C66 83 62.6 83.2 60.6 81.2Z" fill="#b5544c" />
  </>
);

/** Bram's own brown hair, cut short, a little to the side. */
const HAIR = (
  <>
    <path d="M41.6 58C39 45 41 32.6 52 28.6C62 25.4 73.4 28 76.8 37C78 41 78 45.6 77 50C75.6 45.4 73 42.4 69 41.6C63 41.8 57 42.6 51.6 41C49.4 44.6 48.6 49 48 53L45.6 58Z" fill="#6b3f22" />
    {ln('M48 35.6C54 31.6 62 30.8 69.4 33.4M52 38C58 36 64 36 71 38', '#8a5632', 1.4)}
  </>
);

export function Kop({ who, expr = 'pleased', emotion, gaze, talk = false, neck, collar, look = 'r', bare = false }: {
  who: CharacterId; expr?: Expr; emotion?: Gevoel; gaze?: [number, number]; talk?: boolean; neck?: boolean; collar?: boolean;
  /** Which way the head is turned. */
  look?: 'l' | 'r';
  /** Without the hard hat or the safety glasses: under another hat, or in bed. */
  bare?: boolean;
}) {
  // Talking in anger is shouting: the mouth wide open
  const f = talk ? { ...FACE.talk, ...(emotion ? { brow: FACE[emotion].brow, open: FACE[emotion].open, frown: FACE[emotion].frown } : {}), ...(emotion === 'angry' ? { mouth: SHOUT } : {}) } : FACE[emotion ?? expr];
  // `gaze` 0, 0 was "straight at us" on the old frontal head; turned, the eyes go where the head goes
  const [gx, gy] = gaze && (gaze[0] || gaze[1]) ? gaze : [0.4, 0];
  const head = <AppKop who={who} f={f} gaze={[look === 'l' ? Math.abs(gx) : gx, gy]} neck={neck} collar={collar} bare={bare ? HAIR : undefined} />;
  return look === 'l' ? <g transform="translate(120 0) scale(-1 1)">{head}</g> : head;
}

/** The turned face's features alone, for a head that is not one of the cast (a child: src/pictures/child.tsx). */
export function Gezicht({ own, shade, expr = 'pleased', emotion, mouth, gaze }: {
  own: Trekken; shade: string; expr?: Expr; emotion?: Gevoel; mouth?: 'o' | 'open'; gaze?: [number, number];
}) {
  const f = { ...FACE[emotion ?? expr], ...(mouth ? { mouth: mouth === 'o' ? FACE.afraid.mouth : FACE.talk.mouth } : {}) };
  // A child's eyes are larger and rounder
  if (own.child && f.open > 0.6) f.open = Math.max(1.2, f.open * 1.25);
  // A child's lower face is short: the mouth a little smaller, higher and nearer the middle, or it hangs
  // over the chin (the owner, 24 December 2026)
  if (own.child) {
    const m = f.mouth;
    f.mouth = (lip) => <g transform="translate(62.8 74.6) scale(.8) translate(-64.2 -77.4)">{typeof m === 'function' ? m(lip) : m}</g>;
  }
  return <Features own={own} shade={shade} f={f} look={f.look ?? gaze ?? [0.4, 0]} />;
}
