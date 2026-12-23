import { useId, type CSSProperties, type ReactNode } from 'react';
import type { CharacterId } from './Characters';
import type { Expr, TalkFrame } from './Faces';
import { PAL, SKIN, r1 } from '../pictures/kit';

/**
 * The cast's heads with more life (the owner, 23 December 2026: "het lijkt nog te veel op houten
 * poppetjes"): turned a little to the right instead of straight at us, with a cheekbone, one ear, and
 * a face that shows what someone feels: the brows, the lids, the eyes' direction and the mouth work
 * together. In the 120 x 140 character box, the
 * neck base at (60, 96). The only head of the cast: the moving figures (Characters.tsx), the word pictures,
 * the celebrations and the logo busts all draw this one.
 */

const INK = '#2f2a28';
export const DARK = '#5e2723';
export const ln = (d: string, c: string, w: number, o?: number) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/** The eyes' middles: the near one (left) and the far one, a little narrower. */
const N = 56.4;
const F = 70;
const Y = 60;

export interface Face {
  /** Brow heights (inner, outer end) and arch: the near brow, the far brow. */
  brow: [number, number, number, number, number, number];
  /** How far the upper lid is open (1 = calm), how far the lower lid comes up (a smile). */
  open: number;
  low?: number;
  /** Closed eyes: a line that bends down (asleep, > 0), up (laughing, < 0), or squeezed. */
  shut?: number | 'tight';
  look?: [number, number];
  mouth: ReactNode | ((lip: string) => ReactNode);
  cheeks?: number;
  /** Two short lines between the brows. */
  frown?: boolean;
}

export const teeth = (d: string) => <path d={d} fill="#fff" />;
export const under = (lip: string) => ln('M61.8 81.4Q64.4 82.2 66.6 81.2', lip, 1.2, 0.35);

export const FACE: Record<Expr | 'talk', Face> = {
  neutral: { brow: [-9.2, -8, -1.8, -9.4, -7.8, -1.6], open: 1.12, mouth: (l) => <>{ln('M59.2 76.4C61.4 77.9 66 77.8 68.6 75.9', l, 1.7)}{under(l)}</> },
  thinking: { brow: [-7, -7.4, -0.8, -11, -9.2, -2], open: 0.95, look: [1, -1], mouth: (l) => <>{ln('M60.6 77.6C62.4 76.2 65.4 76.8 67.6 75.4', l, 1.8)}{under(l)}</> },
  pleased: { brow: [-9.4, -8, -2, -9.6, -7.8, -1.8], open: 1.08, low: 0.4, cheeks: 0.55, mouth: (l) => <>{ln('M57.8 74.8C60.2 79 66.8 79.2 69.8 74.2', l, 1.9)}{ln('M56.9 74.9Q57.4 73.9 58.5 73.8', l, 1.3, 0.7)}{under(l)}</> },
  joy: {
    brow: [-10.4, -8.6, -2.4, -10.6, -8.4, -2.2], open: 0.8, low: 0.8, cheeks: 0.75,
    mouth: (
      <>
        <path d="M56.9 73.2C60.6 74.8 67 74.6 70.6 72.6C70.6 78.4 67.4 81.6 63.6 81.5C59.9 81.3 57.2 78 56.9 73.2Z" fill={DARK} />
        {teeth('M58 74.1C61.2 75.2 66.8 75 69.8 73.4C69.6 74.9 69.2 75.8 68.6 76.4C65.6 77.3 61.8 77.3 59.2 76.7C58.6 76 58.2 75.2 58 74.1Z')}
        <path d="M60.8 80.1C62.4 78.6 65.6 78.6 67 79.6C65.6 81.6 62.6 81.9 60.8 80.1Z" fill="#b5544c" />
      </>
    ),
  },
  disappointed: { brow: [-10.4, -7, 0, -10.4, -6.8, 0], open: 0.72, look: [0.2, 0.7], mouth: (l) => <>{ln('M59.4 78.4C61.6 75.8 66 75.6 68.4 77.6', l, 1.8)}{under(l)}</> },
  talk: {
    brow: [-9.6, -8.4, -2, -9.8, -8.2, -1.8], open: 1,
    mouth: <><path d="M59.4 75.4C62 74.2 66.2 74 68.6 74.8C69 78.4 66.8 80.6 64.2 80.6C61.6 80.6 59.4 78.6 59.4 75.4Z" fill={DARK} />{teeth('M60.5 75.9C62.8 75.1 65.8 74.9 67.7 75.4L67.3 76.8C65 76.5 62.8 76.7 60.9 77.2Z')}<path d="M61.6 79.4C62.8 78.2 65.4 78.2 66.6 79.2C65.4 80.6 63 80.8 61.6 79.4Z" fill="#b5544c" /></>,
  },
};
/** Between closed and open, and a rounded mouth, while talking. */
const SMALL = <path d="M59.8 76C62.2 75.2 66 75 68.4 75.4C68 77.8 66 78.8 64 78.8C62 78.8 60.2 77.8 59.8 76Z" fill={DARK} />;
const ROUND = <ellipse cx="64" cy="77.6" rx="3.2" ry="3" fill={DARK} />;

/** What makes a face someone's own: the brows, the eyes, the lips. */
export interface Trekken { brow: string; bw: number; iris: string; lip: string; lash?: boolean; older?: boolean; /** A child: a small nose, rounder eyes, no lines in the skin. */ child?: boolean }
const LOOK: Record<CharacterId, Trekken> = {
  bram: { brow: '#6b3f22', bw: 2.5, iris: '#4f7a96', lip: '#9a5546' },
  amina: { brow: '#2b1d14', bw: 2, iris: '#5c3a22', lip: '#7c3d33', lash: true },
  henk: { brow: '#8b939a', bw: 2.5, iris: '#5f7f8f', lip: '#94523f', older: true },
  jada: { brow: '#1e1512', bw: 2.1, iris: '#4a2d1a', lip: '#54271d', lash: true },
};

function Eye({ cx, far, f, own, look }: { cx: number; far: boolean; f: Face; own: Trekken; look: [number, number] }) {
  const id = `oog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { iris, lash } = own;
  const w = far ? 3.1 : 3.8;
  if (f.shut === 'tight') {
    return ln(far ? `M${cx + 2.6} ${Y - 1.6}L${cx - 2.2} ${Y + 0.3}L${cx + 2.6} ${Y + 1.7}` : `M${cx - 3} ${Y - 1.6}L${cx + 2.6} ${Y + 0.3}L${cx - 3} ${Y + 1.7}`, INK, 1.7);
  }
  if (f.shut !== undefined) {
    return <>{ln(`M${r1(cx - w)} ${Y + 0.4}Q${cx} ${r1(Y + 0.4 + (f.shut as number) * 1.5)} ${r1(cx + w)} ${Y + 0.2}`, INK, 1.8)}{lash && f.shut > 0 && ln(far ? `M${cx + w} ${Y + 0.2}l1.4 .8` : `M${cx - w} ${Y + 0.4}l-1.5 .8`, INK, 1.1)}</>;
  }
  const top = 2.75 * f.open;
  const low = 1.9 - (f.low ?? 0) * 1.5;
  const shape = `M${r1(cx - w)} ${Y + 0.5}C${r1(cx - w * 0.5)} ${r1(Y - top)} ${r1(cx + w * 0.5)} ${r1(Y - top)} ${r1(cx + w)} ${Y + 0.2}C${r1(cx + w * 0.5)} ${r1(Y + low)} ${r1(cx - w * 0.5)} ${r1(Y + low)} ${r1(cx - w)} ${Y + 0.5}Z`;
  const ix = r1(cx + 0.5 + look[0] * 1.1);
  const iy = r1(Y - 0.1 + look[1] * 0.9);
  return (
    <>
      <clipPath id={id}><path d={shape} /></clipPath>
      <path d={shape} fill="#f8f1e8" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={ix} cy={iy} rx={(far ? 1.75 : 1.95) * (own.child ? 1.15 : 1)} ry={own.child ? 2.4 : 2.05} fill={iris} />
        <ellipse cx={ix} cy={iy} rx={far ? 1.05 : 1.2} ry="1.3" fill={INK} />
        <circle cx={ix + 0.7} cy={iy - 0.7} r=".55" fill="#fff" />
      </g>
      {/* The upper lid: the line that gives an eye its look */}
      {ln(`M${r1(cx - w)} ${Y + 0.5}C${r1(cx - w * 0.5)} ${r1(Y - top)} ${r1(cx + w * 0.5)} ${r1(Y - top)} ${r1(cx + w)} ${Y + 0.2}`, INK, 1.35)}
      {lash && ln(far ? `M${r1(cx + w)} ${Y + 0.2}l1.3 -1` : `M${r1(cx - w)} ${Y + 0.5}l-1.6 -1`, INK, 1.2)}
    </>
  );
}

export function Features({ own, shade, f, look, moustache = false, blink = 4.2 }: { own: Trekken; shade: string; f: Face; look: [number, number]; moustache?: boolean; blink?: number }) {
  const { brow, bw, lip, older, child } = own;
  const smile = child ? 0 : f.cheeks ?? 0;
  const [ni, no, na, fi, fo, fa] = f.brow;
  const mouthDown = moustache ? 1.4 : 0;
  return (
    <>
      <g className={f.shut === undefined ? 'ch-eyes' : undefined} style={{ '--blink': `${blink}s` } as CSSProperties}>
        <Eye cx={N} far={false} f={f} own={own} look={look} />
        <Eye cx={F} far f={f} own={own} look={look} />
      </g>
      {/* The lid's crease, and the lower lid that a smile pushes up */}
      {f.shut === undefined && f.open > 0.65 && ln(`M${N - 3} ${r1(Y - 3.3 * f.open)}Q${N} ${r1(Y - 4.9 * f.open)} ${N + 3.2} ${r1(Y - 3.2 * f.open)}M${F - 2.6} ${r1(Y - 3.3 * f.open)}Q${F} ${r1(Y - 4.8 * f.open)} ${F + 2.4} ${r1(Y - 3.2 * f.open)}`, shade, 1)}
      {(older || smile > 0.6) && ln(`M${N - 2.6} 63.7Q${N} 64.8 ${N + 2.6} 63.7M${F - 2.2} 63.5Q${F} 64.5 ${F + 2.2} 63.4`, shade, 1.1, 0.8)}
      {/* The brows, thicker at the nose */}
      {ln(`M${N - 4.8} ${r1(Y + no)}Q${N - 0.6} ${r1(Y + (ni + no) / 2 + na)} ${N + 4.2} ${r1(Y + ni)}`, brow, bw)}
      {ln(`M${F - 3.2} ${r1(Y + fi)}Q${F + 0.6} ${r1(Y + (fi + fo) / 2 + fa)} ${F + 3.8} ${r1(Y + fo)}`, brow, bw)}
      {f.frown && ln('M62.4 52.4L63 55.4M65.6 52.4L65.2 55.2', shade, 1.2)}
      {/* The nose: its ridge on the far side, the tip and the near wing */}
      {child ? ln('M66.4 65.2C67 66.6 67.8 67.8 67 68.8C66.2 69.6 65 69.5 64 69', shade, 1.6) : (
        <>
          {ln('M66 60.6C66.9 64 69 66.8 68.6 69C68.2 70.7 66 71 64 70.4', shade, 1.7)}
          {ln('M61.4 69.4Q60.8 70.6 61.8 71.2', shade, 1.3, 0.8)}
        </>
      )}
      {/* The folds of a smile */}
      {smile > 0 && ln(`M58.8 70C57 71.4 56 72.8 55.6 74.4M71.6 69.8Q72.4 71.2 72.4 72.6`, shade, 1.1, smile * 0.8)}
      {older && ln('M58.8 70.2C57 71.8 56.2 73.8 56.2 76M71.6 70Q72.2 72 71.8 74M49 57.6L46.8 56.6M49 60.4L46.6 60.6M55.6 46.6Q63 45 70.6 46.4', shade, 1.1, 0.75)}
      <g transform={mouthDown ? `translate(0 ${mouthDown})` : undefined}>{typeof f.mouth === 'function' ? f.mouth(lip) : f.mouth}</g>
    </>
  );
}

export const FACE_D = 'M43.4 52C42.8 59 43.2 65.6 44.6 70C46.6 76.4 52.4 82 59.6 85.2C63.6 86.9 67.2 86 69.8 83C73.2 79 75.2 74.4 75.8 69.2C76 66.8 77 65.2 77.2 62.4C77.4 60 76.4 58 76.6 55C77.2 43 72 34 60 34C49 34 43.8 41 43.4 52Z';
/** More outlines of Bram's head, shared with the logo (Logo.tsx). */
export const SIDE_D = 'M71 37.4C75 42 77 48 76.6 55C76.4 58 77.4 60 77.2 62.4C77 65.2 76 66.8 75.8 69.2C75.2 74.4 73.2 79 69.8 83C67.8 85.3 65.2 86.4 62.4 86C68 82.6 71.2 77 72 70.6C72.2 68 73.4 66 73.6 63C73.8 60 72.8 58 73 55C73.4 48 72.8 42 71 37.4Z';
export const EAR_D = 'M45.6 55.6C41.6 53.2 38.6 56 39.2 60.4C39.8 64.6 42 68 45.6 67.4Z';
export const NECK_SHADE_D = 'M50.8 77C55 84 62 88 68.7 86.4C68.8 88.4 69.2 90.4 69.8 92.4C61.6 92.6 54 88.4 50.3 82.4Z';
export const DOME_D = 'M39.6 45C38.8 30.4 47.6 21.6 60.4 21.4C73.4 21.4 81.4 30 81.6 43.4Z';
export const BRIM_D = 'M37.4 43.4C48 40.6 70 40 81 41.6C87.4 42.8 91.4 45.2 91 47C90.2 49 83.8 49 77.4 48.7C63 48 50 49.6 39 48.4C35.4 47.6 35 44.6 37.4 43.4Z';

/** The skull behind the face: the back of the head on the left. */
export function Skin({ who }: { who: CharacterId }) {
  const [skin, shade] = SKIN[who];
  return (
    <>
      <path d={FACE_D} fill={skin} />
      <path d={SIDE_D} fill={shade} opacity=".6" />
    </>
  );
}

export function Ear({ who }: { who: CharacterId }) {
  const [skin, shade] = SKIN[who];
  return (
    <>
      <path d={EAR_D} fill={skin} />
      {ln('M42 58.2C40.8 60.4 42 63.6 44 64.8M42.4 60.8Q43.8 60.2 44.4 61.6', shade, 1.2)}
    </>
  );
}

export function Neck({ who }: { who: CharacterId }) {
  const [skin, shade] = SKIN[who];
  return (
    <>
      <path d="M50.4 72C51 80 50.6 88 47.6 96.6H71.6C69.2 91 68.6 86 68.6 80Z" fill={skin} />
      <path d={NECK_SHADE_D} fill={shade} />
    </>
  );
}

const CURL = (() => {
  // Close curls round the head, a little further out at the back.
  let d = '';
  const n = 19;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (0.8 + (1.3 * i) / n);
    const x = 59 + Math.cos(a) * (Math.cos(a) < 0 ? 24 : 21.4);
    const y = 51 + Math.sin(a) * 25.4;
    d += i ? `A3.5 3.5 0 0 1 ${r1(x)} ${r1(y)}` : `M${r1(x)} ${r1(y)}`;
  }
  return `${d}L70 50L48 66Z`;
})();

const BACK: Record<CharacterId, ReactNode> = {
  bram: <path d="M41.4 42C39.4 50 40 58 43.4 64.6L47.6 60L48 42Z" fill="#5a331b" />,
  henk: <path d="M42.4 40C39 48 39.6 58 43.6 66L48 62L49 42Z" fill={'#9aa2a9'} />,
  jada: <><path d={CURL} fill="#2e201a" stroke="#6b4e3e" strokeWidth="2.2" paintOrder="stroke" />{ln('M39 46a3 3 0 0 1 3.4-3M44.6 35.4a3 3 0 0 1 4.2-1.8M54.4 30a3 3 0 0 1 4.6-.2M66 31.4a3 3 0 0 1 4 2M36.6 55.8a3 3 0 0 1 2.8-3', '#5a4236', 1.4)}</>,
  amina: (
    <>
      {/* The scarf behind the head, falling over the back shoulder */}
      <path d="M39 57C37.8 37 47.4 26 60.6 26C73.4 26 81 37 81 54.6C81 66 79.4 75.4 76.4 82.6C78.4 87.4 83.4 91 87.6 93.6C89.4 95.4 88.6 97.6 86 98.6C74 103.6 52 105 36.4 99C32.6 97.4 31.8 94.6 34 92C38 87.4 41.6 84 42 80C40 73 39.4 65 39 57Z" fill={PAL.purple} />
      <path d="M72.6 30.4C78.4 35.8 81 44.4 81 54.6C81 66 79.4 75.4 76.4 82.6C78.4 87.4 83.4 91 87.6 93.6C89.4 95.4 88.6 97.6 86 98.6C82.4 100.2 77.8 101.4 72.8 102.2C74.6 96 73.4 89 71 84C75 76 76.8 66 76.8 55C76.8 45 75.6 37 72.6 30.4Z" fill={PAL.purpleShade} />
    </>
  ),
};

const COLLAR: Record<CharacterId, ReactNode> = {
  bram: (
    <>
      <path d="M46.6 93.4L61 111L73 93.2Z" fill={PAL.blue} />
      <path d="M50.4 91.6C52.6 95.6 56 99.4 60 102.4L54.4 108L45.4 95ZM69.6 91.6C68.4 95.6 66 99.6 63.4 102.2L67.6 107.4L74 94.4Z" fill={PAL.blueLight} />
    </>
  ),
  amina: null,
  henk: (
    <>
      <path d="M48.2 93L61 109.6L71.8 92.8Z" fill={PAL.paper} />
      <path d="M50.4 91.4C52.6 95.4 56 99.2 59.8 102L54.6 107.4L45.8 94.8ZM69.6 91.4C68.2 95.4 66 99.4 63.6 102L67.4 107L73.6 94Z" fill={PAL.white} />
      <path d="M46.4 92.4C48.4 99 53.4 105.6 59 110L51.6 113L41.4 96ZM73.2 92.2C72 99 68 105.6 63 110L69 112.6L78 95.6Z" fill={PAL.navyLight} />
    </>
  ),
  jada: ln('M49.4 94.4C53 100.4 66 101.4 70.6 94.2', PAL.yellowShade, 2),
};

/** The hard hat's shell, the ridge over it and the rim all round (for the logo as well). */
export const SHELL_D = 'M39 44C38 28 47 19.5 60 19C74 19 82.4 28.5 82 43.6Z';
export const RIDGE_D = 'M53.8 20Q53.8 16.2 57.4 16L67 16.4Q70 16.6 71 19.8C74.4 27 75.4 35 75.2 43H58.6C58 33 56.8 26 53.8 20Z';
export const RIM_D = 'M34.6 42.6C46 39.8 72 39.4 85 41.6C88.8 42.4 89 45.8 86.8 47.2Q60 51.4 35.6 48C32.8 47 32.6 43.6 34.6 42.6Z';
const HAT = [PAL.yellow, PAL.yellowShade, PAL.yellowDark, PAL.yellowShine];
/** The hard hat: a raised ridge over the shell and a rim all round (a long peak to one side read as a cap, the owner, 23 December 2026). Bram's yellow one with the V, or a colleague's (its colour, shade, edge and shine). */
export function Helm({ hat = HAT }: { hat?: string[] }) {
  return (
    <>
      <path d={SHELL_D} fill={hat[0]} />
      <path d="M72 21C79.6 25.4 82.4 34 82 43.6H75Z" fill={hat[1]} />
      <path d={RIDGE_D} fill={hat[0]} />
      {ln('M53.8 20C56.8 26 58 33 58.6 42M71 19.8C74.4 27 75.4 35 75.2 42M46.6 25.6C43.8 30.4 43 35.6 43 41M48.6 37.4H52.4', hat[1], 1.4)}
      {hat === HAT && <path d="M0 0H4.6L6.55 6.4V12.5H4.7ZM14 0H9.4L7.45 6.4V12.5H9.3Z" transform="translate(61.8 26.8) scale(.72 .8)" fill="#1e2226" />}
      <path d={RIM_D} fill={hat[0]} />
      <path d="M77.4 40.7L85 41.6C88.8 42.4 89 45.8 86.8 47.2L77.4 48.7Z" fill={hat[1]} />
      {ln('M35.6 47.8Q60 51.2 86.8 47.2', hat[2], 1.4)}
      {ln('M46.6 33.4Q47.8 28 51 25', hat[3], 2.2, 0.9)}
    </>
  );
}

function Front({ who, bare }: { who: CharacterId; bare?: ReactNode }) {
  if (who === 'bram') {
    if (bare) return bare;
    return (
      <>
        <path d="M41.2 45.6H48.4C48 50 47.4 53.6 45.6 57.2L42.6 55.4C41.4 52.4 41 49 41.2 45.6Z" fill="#6b3f22" />
        {/* A little stubble */}
        <path d="M44.4 68.6C46.6 76.4 52.4 82 59.6 85.2C63.6 86.9 67.2 86 69.8 83C72.6 79.7 74.5 76 75.3 71.8C72.8 72 72.6 74.6 70.6 77C67 82.6 61 83 56.6 79.6C51.6 77.4 47.4 74 44.4 68.6Z" fill="#6b3f22" opacity=".13" />
        <Helm />
      </>
    );
  }
  if (who === 'henk') {
    return (
      <>
        {/* Grey hair, thin at the temple, combed to the side */}
        <path d="M41.6 57.4C39 46 41.4 34.6 50.4 30.4C59 26.6 71 28 76 35.6C78 39 78.4 43.6 77.2 48.6C75.6 44.6 73.4 41 69.4 39.6C63.6 38 57.6 38.6 53.6 41.2C49.8 43.6 48.8 47.4 48 52.4L45.8 57.6Z" fill="#b9c0c6" />
        {ln('M47.4 36.6C53 31.6 61 30.6 68.6 32.4M50.6 39C56 34.8 63 34.2 71.4 36.4M44.6 44.6C45 41.4 46 39.4 47.4 37.8', '#9aa2a9', 1.4)}
        <g fill="#fff" fillOpacity=".16" stroke="#2f3b46" strokeWidth="1.5">
          <path d="M50.4 56.4Q50.4 55 51.8 55H61.2Q62.4 55 62.4 56.4L62 63.2Q61.8 65 60 65H53Q51 65 50.8 63.2Z" />
          <path d="M66 56.4Q66 55 67.2 55H74.4Q75.8 55 75.6 56.4L75 63.2Q74.8 65 73.2 65H68.2Q66.6 65 66.4 63.2Z" />
        </g>
        {ln('M62.4 57.8Q64.2 56.8 66 57.8M50.4 57.6L43 58.8', '#2f3b46', 1.5)}
        <path d="M56.6 76C58.6 72.4 62.4 71.6 65.6 73C68.4 71.6 71.2 72.6 72.4 75.4C70 75.8 68 75.2 65.8 75.6C62.8 75 59.6 75.4 56.6 76Z" fill="#a9b1b8" />
      </>
    );
  }
  if (who === 'jada') {
    return (
      <>
        <path d="M42.8 57C41.8 43.6 49.6 34.6 60.6 34.6C71.4 34.6 77.6 43 77.4 54.6C76 50.4 74 47.8 71.2 46.8A3 3 0 0 0 66.4 45.4A3 3 0 0 0 60.8 45.2A3 3 0 0 0 55.4 46.2A3 3 0 0 0 50.8 49.2A3 3 0 0 0 47.4 53.4Z" fill="#2e201a" />
        {!bare && (
          <>
            {/* The safety glasses pushed up on her hair */}
            {ln('M36.6 45.4C42 41.6 50 39.6 58 39.2', PAL.skyShade, 2)}
            <g fill="#a9d8ef" stroke={PAL.skyShade} strokeWidth="1.5">
              <path d="M50.4 39.4L62 37.8Q63.4 37.8 63.4 39L63 43.4Q62.8 44.8 61.4 44.9L52.4 46Q51 46 50.8 44.6Z" />
              <path d="M67 37.8L75.8 38.6Q77 38.8 76.8 40.2L76.2 44Q76 45.2 74.8 45L68 44.6Q66.8 44.4 66.8 43.2Z" />
            </g>
          </>
        )}
        <circle cx="42.4" cy="70.2" r="2.1" fill="none" stroke={PAL.brass} strokeWidth="1.5" />
      </>
    );
  }
  return (
    <>
      {/* The scarf close round the turned face, the inner band on the forehead, folds under the chin */}
      <path d="M46.6 58C46.4 45 53.4 36.4 63 36.4C72.8 36.4 78 44.6 77.8 55.4C76.6 49.8 74.6 45.6 71 43.6C65.6 41 57.4 41.6 52.6 45.6C49.4 48.4 47.6 52.6 46.6 58Z" fill={PAL.purpleLight} />
      <path fillRule="evenodd" d="M39 57C37.8 37 47.4 26 60.6 26C73.4 26 81 37 81 54.6C81 66 79.4 75.4 76.4 82.6C78 88 71 96 60 96C50 96 41.4 90 42 80C40 73 39.4 65 39 57ZM45.6 58.6C45.6 71 51 80.6 59.6 84.8C63.8 86.6 67.4 85.8 70 82.8C74.8 77 77.4 67 77.8 56C78.2 43 72.6 35.4 63 35.4C52.6 35.4 45.6 45 45.6 58.6Z" fill={PAL.purple} />
      <path d="M72.6 30.4C78.4 35.8 81 44.4 81 54.6C81 66 79.4 75.4 76.4 82.6C77.6 87 73.4 92.4 66 95C70 91 71.4 87 70 82.8C74.8 77 77.4 67 77.8 56C78 47.4 75.6 41 71.6 37.8C73.4 36 73.6 33 72.6 30.4Z" fill={PAL.purpleShade} />
      {ln('M43 78C48 87 57 91.6 70 90.4M42.4 83.6C48 92.6 58 97 71 95.6M44.8 40C48.4 33.6 54.4 30.2 61 30.2', PAL.purpleShade, 1.5)}
      {ln('M50 33.4C53.6 30.4 58 29.2 62.4 29.6', PAL.purpleLight, 1.6, 0.9)}
    </>
  );
}

/**
 * A head of the cast. The app shows the calm faces (`expr`) and a talking mouth (`frame`); the word
 * pictures have more to show (feelings, a head without its helmet, turned the other way): they use
 * the `Kop` of src/pictures/leven/kop.tsx, which hands its face (`f`) to this one, so the first screen
 * does not load them.
 */
export function Kop({ who, expr = 'pleased', f = FACE[expr], gaze = [0.4, 0], neck = true, collar = false, bare, blink, frame = null, shift = 0 }: {
  who: CharacterId; expr?: Expr; f?: Face; gaze?: [number, number]; neck?: boolean; collar?: boolean;
  /** Without the hard hat (the hair to show instead) or the safety glasses. */
  bare?: ReactNode;
  /** Blink rhythm in seconds. */
  blink?: number;
  /** The mouth of this moment while talking (the app's moving figures). */
  frame?: TalkFrame | null;
  /** The features a little further round (px): the moving figures look away or back. */
  shift?: number;
}) {
  const face = frame === null ? f : { ...f, mouth: frame === 0 ? FACE.neutral.mouth : frame === 1 ? SMALL : frame === 2 ? FACE.talk.mouth : ROUND };
  return (
    <>
      {BACK[who]}
      {neck && who !== 'amina' && <Neck who={who} />}
      {collar && COLLAR[who]}
      <Skin who={who} />
      {who !== 'amina' && <Ear who={who} />}
      <g className="ch-j ch-turn" style={shift ? { translate: `${shift}px 0` } : undefined}>
        <Features own={LOOK[who]} shade={SKIN[who][1]} f={face} look={f.look ?? gaze} moustache={who === 'henk'} blink={blink} />
      </g>
      <Front who={who} bare={bare} />
    </>
  );
}
