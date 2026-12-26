import type { CharacterId } from '../../components/Characters';
import type { Emotion, Expr } from '../../components/Faces';
import { FACE as CALM, Features, Gloed, KRUIN, Kop as AppKop, MEER_GEZICHT, ln, lokken, type Face, type Trekken } from '../../components/Kop';
import { r1 } from '../kit';

/**
 * What the word pictures add to the cast's head (src/components/Kop.tsx): the feelings, the head turned
 * the other way, a head without its helmet, and the features alone for a child.
 */

MEER_GEZICHT.dicht = (x, y, w, uit, shut, lid, lash, h) => {
  const bend = shut === 'tight' ? 6 : shut * 4.5;
  return (
    <>
      {ln(`M${x - w} ${y + 1}C${x - w * 0.4} ${r1(y + 1 + bend * 1.3)} ${x + w * 0.4} ${r1(y + 1 + bend * 1.3)} ${x + w} ${y + 1}`, lid, 4.6)}
      {lash && shut !== 'tight' && ln(`M${x + uit * w} ${y + 1}l${uit * 7} ${bend > 0 ? 4 : -4}M${x + uit * w * 0.6} ${r1(y + bend * 0.7)}l${uit * 5} ${bend > 0 ? 6 : -5}`, lid, 3)}
      {shut === 'tight' && ln(`M${x - w * 0.8} ${y - 8}C${x - w * 0.3} ${y - 11} ${x + w * 0.4} ${y - 11} ${x + w * 0.85} ${y - 7}M${x - w * 0.6} ${y + 14}C${x - w * 0.1} ${y + 17} ${x + w * 0.4} ${y + 16} ${x + w * 0.7} ${y + 13}M${x + uit * (w + 4)} ${y - 5}l${uit * 9} -5M${x + uit * (w + 4)} ${y + 3}l${uit * 10} 2`, h.schaduw, 2.4)}
    </>
  );
};
MEER_GEZICHT.kindneus = (h) => (
  <>
    {ln('M44 24C50 29 50 36 43 38C38 40 32 39 29 36', h.schaduw, 3.6, 0.9)}
    <Gloed x={42} y={29} rx={9} ry={7} c={h.licht} o={0.8} />
  </>
);

/** What a head can feel: the app's own list, tired (heavy lids, the brows up to keep them open) serious (a straight mouth, level brows) and reading (the eyes down at the page). */
export type Gevoel = Emotion | 'tired' | 'serious' | 'leest';

const FACE: Record<Expr | Gevoel | 'talk', Face> = {
  ...CALM,
  angry: { brow: [-4.6, -9.4, -0.6, -4.8, -9.2, -0.6], open: 0.72, low: 0.35, frown: true, mouth: { hoek: -7, mid: -3, dun: true } },
  afraid: { brow: [-12, -8.4, -1, -12, -8.2, -1], open: 1.35, mouth: 'schrik' },
  pain: { brow: [-5, -8.6, 0.4, -5.2, -8.4, 0.4], open: 1, shut: 'tight', frown: true, cheeks: 0.6, mouth: 'pijn' },
  sick: { brow: [-9.6, -7, 0, -9.6, -6.8, 0], open: 0.5, look: [0, 0.8], mouth: { hoek: -6, mid: 1, dun: true } },
  worried: { brow: [-11.4, -7, -0.4, -11.6, -6.8, -0.4], open: 1.1, mouth: { hoek: -4, mid: -1, scheef: 3 } },
  sad: { brow: [-11, -6.4, 0.2, -11, -6.2, 0.2], open: 0.6, look: [0, 0.9], mouth: { hoek: -10, mid: -4 } },
  serious: { brow: [-6.6, -8, -0.8, -6.8, -7.8, -0.8], open: 0.92, mouth: { hoek: 0 } },
  confused: { brow: [-6, -7.6, -0.6, -11.6, -9.4, -2.6], open: 1.02, look: [0.5, -0.3], mouth: { hoek: -4, scheef: 9, dun: true } },
  rest: { brow: [-7.6, -6.6, -1.4, -7.8, -6.4, -1.2], open: 1, shut: 1.9, mouth: { hoek: 4, mid: 1 } },
  tired: { brow: [-10, -7.4, -1, -10.2, -7.2, -1], open: 0.42, look: [0, 0.7], cheeks: 0.35, mouth: { hoek: -4, mid: -1 } },
  leest: { brow: [-7.6, -7, -1, -7.8, -6.8, -1], open: 0.5, look: [0.1, 1], mouth: { hoek: 2 } },
  proud: { brow: [-10, -8.6, -2.4, -10.2, -8.4, -2.2], open: 1, shut: -2.3, cheeks: 0.8, mouth: 'lach' },
};

/** Bram's own brown hair, cut short, a little to the side. */
const HAIR = (
  <g transform={KRUIN}>
    <path d="M41.8 52.6C39.4 44 41 32.6 52 28.6C62 25.4 73.4 28 76.8 37C78 41 78 45.6 77 50C75.6 45.4 73 42.4 69 41.6C63 41.8 57 42.6 51.6 41C49.4 44.6 49.6 49 49.4 53L48.4 57.4C47.4 53.8 45 51.6 41.8 52.6Z" fill="#6b3f22" />
    {lokken([44, 40, 49, 28, 63, 25, 75.6, 37], [51, 40.6, 56, 38, 66, 37, 76.6, 47], 16, ['#532f17', '#865634'], 0.5)}
    {lokken([42, 51.8, 40.6, 45, 42, 38, 46, 34], [48.8, 54, 48.8, 48, 49.4, 44, 51, 40.6], 10, ['#532f17', '#865634'], 0.5)}
  </g>
);

export function Kop({ who, expr = 'pleased', emotion, gaze, talk = false, neck, collar, look = 'r', bare = false }: {
  who: CharacterId; expr?: Expr; emotion?: Gevoel; gaze?: [number, number]; talk?: boolean; neck?: boolean; collar?: boolean;
  /** Which way the head is turned. */
  look?: 'l' | 'r';
  /** Without the hard hat: under another hat, or in bed. */
  bare?: boolean;
}) {
  // Talking in anger or in fear is shouting: the mouth wide open
  const f = talk ? { ...FACE.talk, ...(emotion ? { brow: FACE[emotion].brow, open: FACE[emotion].open, frown: FACE[emotion].frown } : {}), ...(emotion === 'angry' || emotion === 'afraid' ? { mouth: 'schreeuw' as const } : {}) } : FACE[emotion ?? expr];
  // `gaze` 0, 0 was "straight at us" on the old frontal head; turned, the eyes go where the head goes
  const [gx, gy] = gaze && (gaze[0] || gaze[1]) ? gaze : [0.4, 0];
  const head = <AppKop who={who} f={f} gaze={[look === 'l' ? Math.abs(gx) : gx, gy]} neck={neck} collar={collar} bare={bare ? HAIR : undefined} />;
  return look === 'l' ? <g transform="translate(120 0) scale(-1 1)">{head}</g> : head;
}

/** The turned face's features alone, for a head that is not one of the cast (a child: src/pictures/child.tsx). */
export function Gezicht({ own, skin, expr = 'pleased', emotion, mouth, gaze }: {
  own: Trekken; skin: string; expr?: Expr; emotion?: Gevoel; mouth?: 'o' | 'open'; gaze?: [number, number];
}) {
  const f = { ...FACE[emotion ?? expr], ...(mouth ? { mouth: mouth === 'o' ? ('rond' as const) : emotion === 'angry' ? ('schreeuw' as const) : ('praat' as const) } : {}) };
  // A child's eyes are larger and rounder
  if (own.child && f.open > 0.6) f.open = Math.max(1.2, f.open * 1.25);
  return <Features own={own} skin={skin} f={f} look={f.look ?? gaze ?? [0.4, 0]} />;
}
