/**
 * Faces for the Vloertaal cast, style B "Volwassener" (2 December 2026, the owner's choice from the
 * style study): calm, adult faces. One system for all four (the same small eyes with an upper lid,
 * the same nose and mouth), with small personal differences:
 *
 *  - Bram: straight, fairly thick brows.
 *  - Amina: thin arched brows and a fine lash line.
 *  - Henk: grey brows, frown lines when he thinks (his glasses and moustache are in Characters.tsx);
 *    the mouth sits lower, under the moustache.
 *  - Jada: a fine lash line, her right brow a touch higher.
 *
 * Eyes are small, under a lid crease in the skin's shade: since 6 December 2026 (the owner's choice,
 * variant D) a little eye white, a coloured iris, a dark pupil and a small catch-light; the nose one shade line, and every calm mouth stays closed. Expressions are
 * subtle: thinking lifts one brow and looks aside; pleased narrows the eyes, lifts the cheeks and
 * shows the folds from nose to mouth (no blush); disappointed lifts the inner brows and turns the
 * mouth down; joy opens the smile. While talking the mouth only opens a little (TALK_SEQUENCE in
 * Characters.tsx).
 *
 * Coordinates are in the 120×140 character box; the face sits in x 42–78, y 31–86, with the eyes on
 * y 60.4 at x 52.2 and 67.8 and the mouth around y 76: about a third of the way from the nose (70.4)
 * to the chin (84), not halfway (raised on 6 December 2026: the owner saw mouths sitting too low).
 */
import type { ReactNode } from 'react';

export type Expr = 'neutral' | 'thinking' | 'pleased' | 'disappointed' | 'joy';
/**
 * Clear feelings for the word pictures (boos, bang, pijn, ziek...), on top of the calm `Expr`
 * set. Still adult and flat: the feeling is carried by the brow angle, the eye shape and a
 * mouth line, never by big eyes, open laughs or blush.
 *
 *  - angry: inner brows pulled down hard, narrowed eyes, a tight down-turned mouth.
 *  - afraid: inner brows pulled up, slightly wider eyes, the mouth a little open.
 *  - pain: brows pulled together, eyes squeezed shut, a tense open grimace.
 *  - sick: tired brows, heavy half-closed lids, a small down-turned mouth.
 *  - worried: inner brows up, a wavering mouth.
 *  - sad: inner brows up, heavy lids looking down, a clearly down-turned mouth.
 *  - confused: one brow up, the other down, a slanted mouth.
 *  - rest: eyes calmly closed, relaxed brows, a soft smile.
 *  - proud: smiling eyes (closed upward arcs), raised brows, an open smile.
 */
export type Emotion = 'angry' | 'afraid' | 'pain' | 'sick' | 'worried' | 'sad' | 'confused' | 'rest' | 'proud';
/** 0 closed, 1 small open, 2 a little more open, 3 rounded. */
export type TalkFrame = 0 | 1 | 2 | 3;

const INK = '#2f2a28';
const MOUTH_DARK = '#5a2a24';

export interface FaceKit {
  /** Eyes and their lids (they blink together). */
  eyes: (e: Expr, shade: string) => ReactNode;
  brows: (e: Expr, color: string) => ReactNode;
  nose: (shade: string) => ReactNode;
  /** The skin's lines of an expression: raised cheeks and smile folds, Henk's frown. */
  lines: (e: Expr, shade: string) => ReactNode;
  mouth: (e: Expr) => ReactNode;
  talk: (f: TalkFrame) => ReactNode;
  /** A clear feeling (word pictures): eyes, brows and mouth together. */
  emote: (e: Emotion, brow: string, shade: string) => { eyes: ReactNode; brows: ReactNode; mouth: ReactNode; open: boolean };
}

const line = (d: string, color: string, w: number, opacity?: number) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={opacity} />
);
const r = (n: number) => Math.round(n * 100) / 100;

/** Eye centres (x) and height (y), eye radii: the same for all four. */
const L = 52.2;
const R = 67.8;
const Y = 60.4;
const EX = 1.46;
const EY = 1.57;
/** The eye style. The owner chose 'iris-white' (variant D) from the sample sheet of 6 December 2026; the others stay for comparison sheets. */
export const EYE_STYLE: 'dot' | 'glint' | 'iris' | 'iris-white' = 'iris-white';

/**
 * One open eye: a dark pupil in a coloured iris with a small catch-light, so the eye looks at
 * someone instead of staring (6 December 2026, the owner: pupils alone looked absent and distant).
 */
function eyeBall(cx: number, cy: number, rx: number, ry: number, iris: string) {
  const glint = <circle cx={r(cx + rx * 0.38)} cy={r(cy - ry * 0.42)} r={r(Math.min(rx, ry) * 0.3)} fill="#fff" opacity=".9" />;
  if (EYE_STYLE === 'dot') return <ellipse cx={r(cx)} cy={r(cy)} rx={r(rx)} ry={r(ry)} fill={INK} />;
  if (EYE_STYLE === 'glint') return <>{<ellipse cx={r(cx)} cy={r(cy)} rx={r(rx)} ry={r(ry)} fill={INK} />}{glint}</>;
  const white = EYE_STYLE === 'iris-white';
  return (
    <>
      {white && <ellipse cx={r(cx)} cy={r(cy)} rx={r(rx * 1.75)} ry={r(ry * 0.98)} fill="#f4ece2" />}
      <ellipse cx={r(cx)} cy={r(cy)} rx={r(rx * (white ? 1 : 1.08))} ry={r(ry * (white ? 0.98 : 1.05))} fill={iris} stroke={INK} strokeWidth=".35" />
      <ellipse cx={r(cx)} cy={r(cy)} rx={r(rx * 0.52)} ry={r(ry * 0.55)} fill={INK} />
      {glint}
    </>
  );
}
/** Half the mouth's width. */
const W = 3.9;

interface Spec {
  /** A fine lash line over the outer half of each eye. */
  lash?: boolean;
  /** The colour of the iris. */
  iris: string;
  brow: Record<Expr, string>;
  browW: number;
  mouthY: number;
  lip: string;
  /** How strong the folds from nose to mouth show when smiling (Henk's are deeper). */
  folds: number;
  /** Two short frown lines between the brows when thinking or disappointed (Henk). */
  frown?: boolean;
}

/** Eye gaze per expression. */
const GAZE: Record<Expr, [number, number]> = {
  neutral: [0.3, 0],
  thinking: [1, -0.9],
  pleased: [0, 0],
  disappointed: [0, 0.6],
  joy: [0, 0],
};

/** The upper lid crease over an eye (drooping a little when disappointed). */
const lid = (cx: number, shade: string, low = false) =>
  line(low ? `M${r(cx - 3)} 59.2Q${cx} 58.1 ${r(cx + 3)} 59.6` : `M${r(cx - 3)} 58.9Q${cx} 57.3 ${r(cx + 3)} 58.9`, shade, 1.3);

function kit(s: Spec): FaceKit {
  const m = s.mouthY;
  const narrow = (e: Expr) => e === 'pleased' || e === 'joy';
  const eye = (cx: number, e: Expr, shade: string) => {
    const [gx, gy] = GAZE[e];
    const side = cx < 60 ? -1 : 1;
    return (
      <g key={cx}>
        {eyeBall(cx + gx, Y + gy + (narrow(e) ? 0.2 : 0), EX, narrow(e) ? 1.13 : EY, s.iris)}
        {lid(cx, shade, e === 'disappointed')}
        {s.lash && line(`M${r(cx + side * 0.4)} 57.9Q${r(cx + side * 2.4)} 57.8 ${r(cx + side * 3.6)} 58.9`, INK, 1.1)}
      </g>
    );
  };
  const closed = line(`M56.1 ${m}Q60 ${r(m + 0.8)} 63.9 ${r(m - 0.2)}`, s.lip, 1.5);
  return {
    eyes: (e, shade) => (
      <>
        {eye(L, e, shade)}
        {eye(R, e, shade)}
      </>
    ),
    brows: (e, c) => line(s.brow[e], c, s.browW),
    nose: (shade) => line('M61.1 62L62.6 69.4Q61.3 70.7 58.9 70.3', shade, 1.5),
    lines: (e, shade) => (
      <>
        {narrow(e) && (
          <>
            {line(`M${r(L - 2.4)} 62.8Q${L} 61.8 ${r(L + 2.4)} 62.8M${r(R - 2.4)} 62.8Q${R} 61.8 ${r(R + 2.4)} 62.8`, shade, 1.2)}
            {line(`M54.6 ${r(m - 6)}Q53.1 ${r(m - 2.6)} 54.4 ${r(m + 0.6)}M65.4 ${r(m - 6)}Q66.9 ${r(m - 2.6)} 65.6 ${r(m + 0.6)}`, shade, 1.2, s.folds)}
          </>
        )}
        {s.frown && (e === 'thinking' || e === 'disappointed') && line('M57.4 50.2V47.8M62.6 50.2V47.8', shade, 1.2, 0.6)}
      </>
    ),
    mouth: (e) => {
      switch (e) {
        case 'thinking':
          return line(`M56.5 ${r(m + 0.5)}L63.5 ${r(m - 0.5)}`, s.lip, 1.5);
        case 'disappointed':
          return line(`M55.9 ${r(m + 1)}Q60 ${r(m - 0.6)} 64.1 ${r(m + 1)}`, s.lip, 1.5);
        case 'pleased':
          return line(`M55.2 ${r(m - 0.8)}Q60 ${r(m + 2.1)} 64.8 ${r(m - 1)}`, s.lip, 1.6);
        case 'joy':
          // An open smile: a dark crescent, no teeth.
          return (
            <path
              d={`M54.8 ${r(m - 1.1)}Q60 ${r(m + 3.9)} 65.2 ${r(m - 1.3)}Q60 ${r(m + 0.9)} 54.8 ${r(m - 1.1)}Z`}
              fill={MOUTH_DARK}
              stroke={MOUTH_DARK}
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          );
        default:
          return closed;
      }
    },
    talk: (f) => {
      // Subtle: the closed mouth, or a small dark opening (no teeth, no tongue).
      if (f === 0) return closed;
      const [rx, ry] = f === 1 ? [W * 0.8, 1.2] : f === 2 ? [W * 0.85, 2] : [W * 0.55, 1.7];
      return <ellipse cx="60" cy={r(m + 0.6)} rx={r(rx)} ry={ry} fill={MOUTH_DARK} />;
    },
    emote: (e, brow, shade) => emote(s, e, brow, shade),
  };
}

/** The feeling faces, from the same places (eyes, brow weight, mouth) as the calm ones. */
function emote(s: Spec, e: Emotion, color: string, shade: string) {
  const m = s.mouthY;
  const w = W;
  const bw = r(s.browW + 0.6);
  /** Both brows from the inner end (y offset from the eyes) to the outer end; arch < 0 bends up. */
  const brows = (inner: number, outer: number, arch = 0, inner2 = inner, outer2 = outer) =>
    line(
      `M${r(L - 4.4)} ${r(Y + outer)}Q${L} ${r(Y + (inner + outer) / 2 + arch)} ${r(L + 4)} ${r(Y + inner)}` +
        `M${r(R - 4)} ${r(Y + inner2)}Q${R} ${r(Y + (inner2 + outer2) / 2 + arch)} ${r(R + 4.4)} ${r(Y + outer2)}`,
      color,
      bw,
    );
  /** Open eyes under their lids. */
  const dots = (sx = 1, sy = 1, dx = 0, dy = 0) => (
    <>
      {eyeBall(L + dx, Y + dy, EX * sx, EY * sy, s.iris)}
      {eyeBall(R + dx, Y + dy, EX * sx, EY * sy, s.iris)}
      {lid(L, shade)}
      {lid(R, shade)}
    </>
  );
  /** Heavy lids: the lower half of each eye under a straight lid line. */
  const lids = (dy = 0) => (
    <>
      {[L, R].map((cx) => (
        <g key={cx}>
          <path d={`M${r(cx - EX - 0.2)} ${r(Y + dy - 0.3)}A${r(EX + 0.2)} ${EY} 0 0 0 ${r(cx + EX + 0.2)} ${r(Y + dy - 0.3)}Z`} fill={INK} />
          {line(`M${r(cx - EX - 1)} ${r(Y + dy - 0.5)}L${r(cx + EX + 1)} ${r(Y + dy - 0.5)}`, INK, 1.3)}
        </g>
      ))}
    </>
  );
  const arcs = (bend: number, dy = 0, wdt = 1.6) =>
    line([L, R].map((cx) => `M${r(cx - 2.6)} ${r(Y + dy)}Q${cx} ${r(Y + dy + bend)} ${r(cx + 2.6)} ${r(Y + dy)}`).join(''), INK, wdt);
  const mouthLine = (d: string, wdt = 1.8) => line(d, s.lip, wdt);
  switch (e) {
    case 'angry':
      return {
        open: true,
        brows: (
          <>
            {brows(-4, -8.4, 0.3)}
            {line(`M59 ${r(Y - 6.6)}L59.4 ${r(Y - 3.8)}M61 ${r(Y - 6.6)}L60.6 ${r(Y - 3.8)}`, shade, 1.1)}
          </>
        ),
        eyes: (
          <>
            {[L, R].map((cx) => {
              const inner = cx < 60 ? 1 : -1;
              // A narrowed eye whose upper lid slopes down towards the nose.
              return (
                <path
                  key={cx}
                  d={`M${r(cx - inner * (EX + 0.8))} ${r(Y - 1)}L${r(cx + inner * (EX + 0.8))} ${r(Y + 0.2)}Q${r(cx + inner * (EX + 0.4))} ${r(Y + 1.6)} ${cx} ${r(Y + 1.6)}Q${r(cx - inner * (EX + 0.6))} ${r(Y + 1.4)} ${r(cx - inner * (EX + 0.8))} ${r(Y - 1)}Z`}
                  fill={INK}
                />
              );
            })}
          </>
        ),
        mouth: mouthLine(`M${r(60 - w * 0.95)} ${r(m + 1.4)}Q60 ${r(m - 1.2)} ${r(60 + w * 0.95)} ${r(m + 1.4)}`, 2),
      };
    case 'afraid':
      return {
        open: true,
        brows: brows(-10, -7, -0.6),
        eyes: dots(1.15, 1.25, 0, -0.3),
        mouth: (
          <path
            d={`M${r(60 - w * 0.8)} ${r(m + 0.4)}Q60 ${r(m - 1.8)} ${r(60 + w * 0.8)} ${r(m + 0.4)}Q60 ${r(m + 2.6)} ${r(60 - w * 0.8)} ${r(m + 0.4)}Z`}
            fill={MOUTH_DARK}
          />
        ),
      };
    case 'pain':
      return {
        open: false,
        brows: brows(-4.6, -7.2, 0.6),
        // Eyes squeezed shut: a short pinched line each, pulled in towards the nose.
        eyes: line(
          [L, R]
            .map((cx) => {
              const i = cx < 60 ? 1 : -1;
              return `M${r(cx - i * 2.8)} ${r(Y - 1.5)}L${r(cx + i * 2.4)} ${r(Y + 0.1)}L${r(cx - i * 2.8)} ${r(Y + 1.5)}`;
            })
            .join(''),
          INK,
          1.6,
        ),
        mouth: (
          <g>
            <rect x={r(60 - w * 1.05)} y={r(m - 1.7)} width={r(w * 2.1)} height="3.6" rx="1" fill={MOUTH_DARK} />
            <rect x={r(60 - w * 0.85)} y={r(m - 1.3)} width={r(w * 1.7)} height="1.2" rx=".4" fill="#fff" opacity=".9" />
          </g>
        ),
      };
    case 'sick':
      return {
        open: true,
        brows: brows(-8, -6.2, 0),
        eyes: lids(0.4),
        mouth: mouthLine(`M${r(60 - w * 0.7)} ${r(m + 1)}Q60 ${r(m - 0.6)} ${r(60 + w * 0.7)} ${r(m + 1)}`, 1.6),
      };
    case 'worried':
      return {
        open: true,
        brows: brows(-10, -6, -0.2),
        eyes: dots(1, 1.08),
        mouth: mouthLine(
          `M${r(60 - w)} ${r(m + 0.8)}Q${r(60 - w * 0.5)} ${r(m - 1)} 60 ${r(m + 0.3)}Q${r(60 + w * 0.5)} ${r(m + 1.6)} ${r(60 + w)} ${r(m - 0.1)}`,
          1.7,
        ),
      };
    case 'sad':
      return {
        open: true,
        brows: brows(-9.2, -6, 0),
        eyes: lids(0.9),
        mouth: mouthLine(`M${r(60 - w * 0.95)} ${r(m + 1.8)}Q60 ${r(m - 1.6)} ${r(60 + w * 0.95)} ${r(m + 1.8)}`, 1.9),
      };
    case 'confused':
      return {
        open: true,
        // One brow lifted and arched, the other pulled down: "huh?"
        brows: brows(-8.4, -8, -2.4, -5, -6.6),
        eyes: dots(1, 1.04, 0.5, -0.3),
        mouth: mouthLine(`M${r(60 - w * 0.8)} ${r(m + 1.1)}L${r(60 + w * 0.85)} ${r(m - 0.7)}`, 1.8),
      };
    case 'rest':
      return {
        open: false,
        brows: brows(-7, -6.6, -0.8),
        eyes: arcs(1.7, 0.2),
        mouth: mouthLine(`M${r(60 - w * 0.9)} ${r(m)}Q60 ${r(m + 2)} ${r(60 + w * 0.9)} ${r(m - 0.2)}`, 1.7),
      };
    case 'proud':
    default:
      return {
        open: false,
        brows: brows(-8.2, -7.8, -1),
        eyes: arcs(-2, 0.9, 1.7),
        mouth: (
          <path
            d={`M${r(60 - w * 1.4)} ${r(m - 1.1)}Q60 ${r(m + 4.2)} ${r(60 + w * 1.4)} ${r(m - 1.1)}Q60 ${r(m + 1.1)} ${r(60 - w * 1.4)} ${r(m - 1.1)}Z`}
            fill={MOUTH_DARK}
            stroke={MOUTH_DARK}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        ),
      };
  }
}

/** The brows per expression (the same lines for all; the weight and the colour differ). */
const BROWS: Record<Expr, string> = {
  neutral: 'M47.7 53Q52 51.3 56.3 52.6M63.7 52.6Q68 51.3 72.3 53',
  thinking: 'M47.7 53.7Q52 53 56.3 53.4M63.7 51.5Q68 49.1 72.3 51.1',
  pleased: 'M47.7 52.4Q52 50.6 56.3 51.9M63.7 51.9Q68 50.6 72.3 52.4',
  disappointed: 'M47.7 53.4Q52 52.6 56.3 51.3M63.7 51.3Q68 52.6 72.3 53.4',
  joy: 'M47.7 51.7Q52 50 56.3 51.3M63.7 51.3Q68 50 72.3 51.7'
};

/* ---------- Bram: straight, fairly thick brows ---------- */

const bram = kit({
  iris: '#4f7a96',
  browW: 2.2,
  brow: BROWS,
  mouthY: 76, lip: '#9a5a48', folds: 0.45,
});

/* ---------- Amina: thin arched brows and a lash line ---------- */

const amina = kit({
  iris: '#6b4428',
  lash: true,
  browW: 1.6,
  brow: BROWS,
  mouthY: 76, lip: '#6e3a2c', folds: 0.45,
});

/* ---------- Henk: grey brows, frown lines, the mouth under the moustache ---------- */

const henk = kit({
  iris: '#5f7f8f',
  browW: 1.8,
  frown: true,
  brow: BROWS,
  mouthY: 77.6, lip: '#9a5a48', folds: 0.75,
});

/* ---------- Jada: lash line, her right brow a little higher ---------- */

const jada = kit({
  iris: '#5c3a22',
  lash: true,
  browW: 1.7,
  brow: {
    neutral: 'M47.7 53Q52 51.3 56.3 52.6M63.7 51.7Q68 50.4 72.3 52.1',
    thinking: 'M47.7 53.7Q52 53 56.3 53.4M63.7 50.6Q68 48.2 72.3 50.2',
    pleased: 'M47.7 52.4Q52 50.6 56.3 51.9M63.7 51Q68 49.7 72.3 51.5',
    disappointed: 'M47.7 53.4Q52 52.6 56.3 51.3M63.7 50.4Q68 51.7 72.3 52.5',
    joy: 'M47.7 51.7Q52 50 56.3 51.3M63.7 50.4Q68 49.1 72.3 50.8',
  },
  mouthY: 76, lip: '#4a241a', folds: 0.45,
});

export const FACES = { bram, amina, henk, jada };
