import { useId, type CSSProperties, type ReactNode } from 'react';
import type { CharacterId } from './Characters';
import type { Expr, TalkFrame } from './Faces';
import { PAL, SKIN, r1 } from '../pictures/kit';
import { soft } from '../pictures/licht';

/**
 * The cast's heads with more life (the owner, 23 December 2026: "het lijkt nog te veel op houten
 * poppetjes"): turned a little to the right instead of straight at us, with a cheekbone, one ear, and
 * a face that shows what someone feels: the brows, the lids, the eyes' direction and the mouth work
 * together. In the 120 x 140 character box, the
 * neck base at (60, 96). The only head of the cast: the moving figures (Characters.tsx), the word pictures,
 * the celebrations and the logo busts all draw this one.
 */

export const DARK = '#5e2723';
export const ln = (d: string, c: string, w: number, o?: number) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;


export interface Face {
  /** Brow heights (inner, outer end) and arch: the near brow, the far brow. */
  brow: [number, number, number, number, number, number];
  /** How far the upper lid is open (1 = calm), how far the lower lid comes up (a smile). */
  open: number;
  low?: number;
  /** Closed eyes: a line that bends down (asleep, > 0), up (laughing, < 0), or squeezed. */
  shut?: number | 'tight';
  look?: [number, number];
  mouth: Mond;
  cheeks?: number;
  /** Two short lines between the brows. */
  frown?: boolean;
}

/**
 * A mouth. Closed: how much the corners go up (+) or down (-), and how far the middle of the line
 * bends (`mid`, + down), with `scheef` for a corner that goes the other way. Open: which shape.
 */
export type Mond = { hoek: number; mid?: number; scheef?: number; dun?: boolean } | 'praat' | 'klein' | 'rond' | 'lach' | 'schreeuw' | 'pijn' | 'schrik' | 'tanden';

export const FACE: Record<Expr | 'talk', Face> = {
  neutral: { brow: [-9.2, -8, -1.8, -9.4, -7.8, -1.6], open: 1.12, mouth: { hoek: 1.5 } },
  thinking: { brow: [-7, -7.4, -0.8, -11, -9.2, -2], open: 0.95, look: [1, -1], mouth: { hoek: -1, scheef: 4, dun: true } },
  pleased: { brow: [-9.4, -8, -2, -9.6, -7.8, -1.8], open: 1.02, low: 0.4, cheeks: 0.55, mouth: { hoek: 9, mid: 3 } },
  joy: { brow: [-10.4, -8.6, -2.4, -10.6, -8.4, -2.2], open: 0.86, low: 0.8, cheeks: 0.8, mouth: 'lach' },
  disappointed: { brow: [-10.4, -7, 0, -10.4, -6.8, 0], open: 0.72, look: [0.2, 0.7], mouth: { hoek: -7, mid: -2 } },
  talk: { brow: [-9.6, -8.4, -2, -9.8, -8.2, -1.8], open: 1, mouth: 'praat' },
};

/** A colour part of the way to another one. */
export const meng = (a: string, b: string, k: number): string =>
  `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
/** Skin goes warm in the shade (toward red brown), not grey: its light, its shade, its deepest lines, its lips and its cheeks. */
const tones = new Map<string, Record<'licht' | 'schaduw' | 'diep' | 'lip' | 'wang', string>>();
export function huid(skin: string) {
  let t = tones.get(skin);
  if (!t) {
    tones.set(skin, (t = {
      licht: meng(skin, '#fff0d8', 0.42), schaduw: meng(skin, '#7a2f1c', 0.4), diep: meng(skin, '#3d130c', 0.7), lip: meng(skin, '#a8323a', 0.44), wang: meng(skin, '#d6543c', 0.34),
    }));
  }
  return t;
}
/** A soft spot of light or shade. */
export const Gloed = ({ x, y, rx, ry, c, o = 0.6, r }: { x: number; y: number; rx: number; ry: number; c: string; o?: number; r?: number }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={soft(c)} opacity={o} transform={r ? `rotate(${r} ${x} ${y})` : undefined} />
);

/** Strands of hair (or the hairs of a brow): `n` lines between the curves a and b (eight numbers each), dark and light by turns. */
export const lokken = (a: number[], b: number[], n: number, c: [string, string], w: number) =>
  [0, 1].map((k) => {
    let d = '';
    for (let i = k; i < n; i += 2) {
      const v = a.map((x, j) => r1(x + ((b[j] - x) * (i + 0.5)) / n));
      d += `M${v.slice(0, 2).join(' ')}C${v.slice(2).join(' ')}`;
    }
    return <g key={k} className="pic-fine">{ln(d, c[k], w, 0.75)}</g>;
  });

/** The hair and the scarf above the eyes, a little lower: with them the eyes are half-way down the head, as in life (the owner, 25 December 2026: "te groot voorhoofd?"). */
export const KRUIN = 'translate(0 4.1) scale(1 .95)';
/** The features this much higher than the box they were drawn in. */
const HOGER = 'translate(0 -4)';

/** The big box a face is drawn in: the middle of the face at 0, 0, the chin at 114, the hairline at -110. */
const GROOT = 'translate(58.2 61.3) scale(.217)';

/** What makes a face someone's own: the brows, the eyes, the lips. */
export interface Trekken { brow: string; bw: number; iris: string; lip: string; lash?: boolean; older?: boolean; /** A child: a small nose, rounder eyes, no lines in the skin. */ child?: boolean }
const LOOK: Record<CharacterId, Trekken> = {
  bram: { brow: '#6b3f22', bw: 2.5, iris: '#4f7a96', lip: '#b87460' },
  amina: { brow: '#2b1d14', bw: 2, iris: '#5c3a22', lip: '#7c3d33', lash: true },
  henk: { brow: '#8b939a', bw: 2.5, iris: '#5f7f8f', lip: '#94523f', older: true },
  jada: { brow: '#1e1512', bw: 2.1, iris: '#4a2d1a', lip: '#54271d', lash: true },
};

/** An eye in the big box, `w` half its width: white in its own shade, iris, light, lid, crease, lashes. */
function Eye({ x, w, far, f, own, look, h }: { x: number; w: number; far: boolean; f: Face; own: Trekken; look: [number, number]; h: ReturnType<typeof huid> }) {
  const id = `oog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const y = -6;
  const { iris, lash, child } = own;
  const lid = lash ? '#1d100c' : h.diep;
  const socket = !child && <Gloed x={x} y={y - 3} rx={w * 1.6} ry={w * 1.25} c={h.schaduw} o={0.45} />;
  const uit = far ? 1 : -1; // where the outer corner is
  if (f.shut !== undefined) {
    const bend = f.shut === 'tight' ? 6 : f.shut * 4.5;
    return (
      <>
        {socket}
        {ln(`M${x - w} ${y + 1}C${x - w * 0.4} ${r1(y + 1 + bend * 1.3)} ${x + w * 0.4} ${r1(y + 1 + bend * 1.3)} ${x + w} ${y + 1}`, lid, 4.6)}
        {lash && f.shut !== 'tight' && ln(`M${x + uit * w} ${y + 1}l${uit * 7} ${bend > 0 ? 4 : -4}M${x + uit * w * 0.6} ${r1(y + bend * 0.7)}l${uit * 5} ${bend > 0 ? 6 : -5}`, lid, 3)}
        {f.shut === 'tight' && ln(`M${x - w * 0.8} ${y - 8}C${x - w * 0.3} ${y - 11} ${x + w * 0.4} ${y - 11} ${x + w * 0.85} ${y - 7}M${x - w * 0.6} ${y + 14}C${x - w * 0.1} ${y + 17} ${x + w * 0.4} ${y + 16} ${x + w * 0.7} ${y + 13}M${x + uit * (w + 4)} ${y - 5}l${uit * 9} -5M${x + uit * (w + 4)} ${y + 3}l${uit * 10} 2`, h.schaduw, 2.4)}
      </>
    );
  }
  const top = w * 0.66 * f.open;
  const low = w * (0.5 - (f.low ?? 0) * 0.26);
  const rand = `M${x - w} ${y + (far ? -1 : 2)}C${r1(x - w * 0.5)} ${r1(y - top)} ${r1(x + w * 0.45)} ${r1(y - top * 1.04)} ${x + w} ${y + (far ? 2 : -1)}`;
  const vorm = `${rand}C${r1(x + w * 0.5)} ${r1(y + low)} ${r1(x - w * 0.5)} ${r1(y + low)} ${x - w} ${y + (far ? -1 : 2)}Z`;
  const ix = r1(x + 2 + look[0] * w * 0.28);
  const iy = r1(y - 0.6 + look[1] * 4);
  const r = w * (child ? 0.6 : 0.5);
  return (
    <>
      {socket}
      <clipPath id={id}><path d={vorm} /></clipPath>
      <path d={vorm} fill="#f1e9e1" />
      <g clipPath={`url(#${id})`}>
        <Gloed x={x - uit * w} y={y + 1} rx={w * 0.45} ry={7} c="#c4695c" o={0.8} />
        <ellipse cx={ix} cy={iy} rx={r1(r)} ry={r1(r * 1.08)} fill={meng(iris, '#120a08', 0.6)} />
        <ellipse cx={ix} cy={iy} rx={r1(r * 0.84)} ry={r1(r * 0.92)} fill={iris} />
        <Gloed x={ix + r * 0.1} y={iy + r * 0.5} rx={r * 0.75} ry={r * 0.55} c={meng(iris, '#ffdca8', 0.6)} o={0.9} />
        <ellipse cx={ix} cy={iy} rx={r1(r * 0.42)} ry={r1(r * 0.46)} fill="#120a08" />
        {ln(rand, '#3a2019', w * 0.44, 0.3)}
        <circle cx={r1(ix - r * 0.36)} cy={r1(iy - r * 0.4)} r={r1(r * 0.22)} fill="#fff" />
      </g>
      {/* The upper lid over the ball of the eye, its fold, the lashes: thick in the middle, thin at the corners */}
      {f.open > 0.65 && <path d={`${rand}C${r1(x + w * 0.5)} ${r1(y - top * 1.62)} ${r1(x - w * 0.5)} ${r1(y - top * 1.62)} ${x - w} ${y + (far ? -1 : 2)}Z`} fill={h.schaduw} opacity=".4" />}
      <path d={`${rand}C${r1(x + w * 0.45)} ${r1(y - top * 1.04 - (lash ? 5.4 : 4))} ${r1(x - w * 0.5)} ${r1(y - top - (lash ? 5 : 3.6))} ${x - w} ${y + (far ? -1 : 2)}Z`} fill={lid} stroke={lid} strokeWidth=".9" strokeLinejoin="round" />
      {lash && ln(`M${x + uit * w} ${y + 1.5}l${uit * 5} -4M${x + uit * w * 0.72} ${r1(y - top * 0.5)}l${uit * 4.4} -5`, lid, 2.2)}
      {f.open > 0.65 && ln(`M${r1(x - w * 0.9)} ${r1(y - top * 1.05)}C${r1(x - w * 0.4)} ${r1(y - top * 1.6)} ${r1(x + w * 0.4)} ${r1(y - top * 1.6)} ${r1(x + w * 0.9)} ${r1(y - top * 1.05)}`, h.diep, 1.5, 0.45)}
      {/* The wet rim of the lower lid, and the soft pouch under it */}
      {ln(`M${r1(x - w * 0.75)} ${r1(y + low * 0.7)}C${r1(x - w * 0.2)} ${r1(y + low * 1.04)} ${r1(x + w * 0.3)} ${r1(y + low * 1.02)} ${r1(x + w * 0.8)} ${r1(y + low * 0.62)}`, meng(h.licht, '#e08a78', 0.35), 1.8, 0.8)}
      <Gloed x={x} y={y + low + 5} rx={w * 0.9} ry={4.4} c={h.schaduw} o={child ? 0.25 : 0.6} />
    </>
  );
}

const DONKER = '#4a120f';
/** The mouth in the big box: its middle at x 33, y 66. */
function Lippen({ m, own, h }: { m: Mond; own: Trekken; h: ReturnType<typeof huid> }) {
  const vol = own.lash ? 0.86 : own.child ? 0.7 : 0.55;
  const lip = own.lip;
  const boven = meng(lip, h.diep, 0.24);
  if (typeof m === 'object') {
    // Two lips round the line between them; the corners up in a smile, down in sadness
    const { hoek, mid = 0, scheef = 0 } = m;
    const v = m.dun ? vol * 0.6 : vol;
    const [xl, xr] = [6 - Math.max(0, hoek) * 0.5, 60 + Math.max(0, hoek) * 0.35];
    const [yl, yr] = [r1(66 - hoek), r1(64 - hoek * 0.9 - scheef)];
    const q = 67 + mid;
    const lijn = `M${xl} ${yl}C${xl + 12} ${r1(q - 1)} 26 ${r1(q - 1)} 34 ${q}C43 ${r1(q - 1)} ${xr - 9} ${r1(q - 2)} ${xr} ${yr}`;
    return (
      <>
        <path d={`${lijn}C${xr - 6} ${r1(q - 8 * v - 2)} 42 ${r1(q - 11 * v - 2)} 35 ${r1(q - 8 * v - 1)}C27 ${r1(q - 11 * v - 2)} ${xl + 12} ${r1(q - 8 * v - 1)} ${xl} ${yl}Z`} fill={boven} />
        <path d={`${lijn}C${xr - 7} ${r1(q + 10 * v + 2)} 45 ${r1(q + 13 * v + 4)} 34 ${r1(q + 13 * v + 4)}C22 ${r1(q + 13 * v + 4)} ${xl + 9} ${r1(q + 9 * v + 2)} ${xl} ${yl}Z`} fill={lip} />
        <Gloed x={34} y={q + 6 * v + 3} rx={13} ry={4} c={h.licht} o={0.5} />
        {ln(lijn, h.diep, 2.2)}
        <Gloed x={xl} y={yl} rx={5} ry={4} c={h.diep} o={0.6} />
        <Gloed x={xr} y={yr} rx={4} ry={4} c={h.diep} o={0.5} />
        {hoek > 5 && ln(`M${xl - 4} ${yl - 5}Q${xl - 4} ${yl + 1} ${xl + 1} ${yl + 3}M${xr + 3} ${yr - 5}Q${xr + 4} ${yr} ${xr} ${yr + 3}`, h.schaduw, 2.2, 0.55)}
        {hoek < -4 && ln(`M${xl - 3} ${yl + 1}l-3 6M${xr + 2} ${yr + 1}l3 6`, h.schaduw, 2.6, 0.8)}
      </>
    );
  }
  // An open mouth: the dark inside, one soft band of teeth in the shade of the lip, the tongue, and the two
  // lips each with its own form (the upper with its bow, the lower full in the middle), thin at the corners
  const [xl, yl, xr, yr, top, bot, tand = 0, tong] = OPEN[m];
  const w = xr - xl;
  const cx = xl + w * 0.52;
  const u = 3 + vol * 4;
  const o = 3.4 + vol * 6;
  const p = (...v: number[]) => v.map(r1).join(' ');
  const boog = `M${p(xl, yl)}C${p(xl + w * 0.16, yl * 0.3 + top * 0.7, cx - w * 0.2, top - 0.4, cx, top)}C${p(cx + w * 0.2, top - 0.6, xr - w * 0.15, yr * 0.3 + top * 0.7, xr, yr)}`;
  const kom = (d: number, k: number) => `C${p(xr - w * 0.05, yr + (bot - yr) * k, cx + w * 0.27, bot + d, cx, bot + d)}C${p(cx - w * 0.29, bot + d, xl + w * 0.05, yl + (bot - yl) * k, xl, yl)}Z`;
  return (
    <>
      <path d={boog + kom(0, 0.62)} fill={DONKER} />
      {tand > 0 && (
        <>
          <path d={`${boog}C${p(xr - w * 0.13, top + tand * 0.9, cx + w * 0.24, top + tand, cx, top + tand)}C${p(cx - w * 0.24, top + tand, xl + w * 0.12, top + tand * 0.9, xl, yl)}Z`} fill="#efe8dc" />
          {ln(`M${p(cx - w * 0.1, top + 2)}v${r1(tand * 0.66)}M${p(cx + w * 0.03, top + 2)}v${r1(tand * 0.7)}M${p(cx + w * 0.15, top + 2)}v${r1(tand * 0.62)}`, '#b9a892', 0.8, 0.4)}
          {tand > 14 && ln(`M${p(xl + w * 0.12, (top + bot) / 2)}Q${p(cx, (top + bot) / 2 + 2, xr - w * 0.12, (top + bot) / 2 - 1)}`, '#8d7460', 1.4, 0.7)}
          {ln(boog, DONKER, 3.6, 0.3)}
        </>
      )}
      {tong && <path d={`M${p(cx - w * 0.27, bot - 3.4)}C${p(cx - w * 0.16, bot - 9, cx + w * 0.14, bot - 9, cx + w * 0.25, bot - 3.6)}C${p(cx + w * 0.12, bot + 0.6, cx - w * 0.14, bot + 0.6, cx - w * 0.27, bot - 3.4)}Z`} fill="#a9493f" />}
      {/* The lips */}
      <path d={`${boog}C${p(xr - w * 0.16, yr * 0.35 + top * 0.65 - u * 0.8, cx + w * 0.16, top - u * 1.25, cx + w * 0.07, top - u * 1.2)}Q${p(cx + 0.6, top - u * 0.7, cx - w * 0.06, top - u * 1.2)}C${p(cx - w * 0.17, top - u * 1.25, xl + w * 0.16, yl * 0.35 + top * 0.65 - u * 0.8, xl, yl)}Z`} fill={boven} />
      <path d={`M${p(xl, yl)}C${p(xl + w * 0.05, yl + (bot - yl) * 0.62, cx - w * 0.29, bot, cx, bot)}C${p(cx + w * 0.27, bot, xr - w * 0.05, yr + (bot - yr) * 0.62, xr, yr)}${kom(o, 0.86)}`} fill={lip} />
      <Gloed x={r1(cx + 1)} y={r1(bot + o * 0.5)} rx={r1(w * 0.18)} ry={r1(o * 0.36)} c={h.licht} o={0.6} />
      {/* The corners sink into the cheek */}
      {ln(`M${p(xl - 1.6, yl - 2.6)}Q${p(xl - 1.2, yl + 0.6, xl + 1.4, yl + 2.4)}M${p(xr + 1.4, yr - 2.4)}Q${p(xr + 1.2, yr + 0.4, xr - 0.8, yr + 2.2)}`, h.diep, 1.8, 0.5)}
      <Gloed x={r1(cx)} y={r1(bot + o + 6)} rx={r1(w * 0.24)} ry={3.2} c={h.schaduw} o={0.6} />
    </>
  );
}
/** The open mouths: the corners, the top and the bottom of the opening, how far the teeth come down, the tongue. */
const OPEN: Record<Extract<Mond, string>, [number, number, number, number, number, number, number?, boolean?]> = {
  praat: [11, 63, 57, 61.6, 58.4, 77, 6.6, true],
  klein: [13, 64, 55, 62.8, 60, 72.5, 5.4],
  rond: [20, 68, 49, 67, 57, 81],
  lach: [5, 57, 62, 55, 61.4, 77.6, 9.4, true],
  schreeuw: [4, 63, 63, 61.6, 51, 94, 7.6, true],
  pijn: [6, 72, 62, 70, 61.6, 80, 17],
  schrik: [15, 70, 54, 69, 55, 85, 5.6],
  tanden: [6, 63, 62, 61, 60.4, 77, 15.6],
};

export function Features({ own, skin, f, look, moustache = false, blink = 4.2 }: { own: Trekken; skin: string; f: Face; look: [number, number]; moustache?: boolean; blink?: number }) {
  const { brow, bw, older, child } = own;
  const h = huid(skin);
  const smile = child ? 0 : f.cheeks ?? 0;
  const [ni, no, na, fi, fo, fa] = f.brow;
  // The brow heights are in the character box, from the eyes
  // The brow lies on the bone just over the eye, not half-way up the forehead (the owner, 25 December 2026)
  const b = (v: number) => r1(child ? 2 + v / 0.217 : own.lash ? -8 + v / 0.34 : -6.4 + v / 0.35);
  const d = bw * (own.lash || child ? 1.7 : 2.1);
  const wb = (x0: number, y0: number, x1: number, y1: number, arch: number, dik0: number, dik1: number) => {
    const [mx, my] = [(x0 + x1) / 2, r1((y0 + y1) / 2 + arch * (child ? 4.2 : 3))];
    return `M${x0} ${r1(y0 - dik0 / 2)}Q${mx} ${r1(my - d * 0.55)} ${x1} ${r1(y1 - dik1 / 2)}L${x1} ${r1(y1 + dik1 / 2)}Q${mx} ${r1(my + d * 0.65)} ${x0} ${r1(y0 + dik0 / 2)}Z`;
  };
  return (
    <g transform={child ? GROOT : `${GROOT} ${HOGER}`}>
      <g className={f.shut === undefined ? 'ch-eyes' : undefined} style={{ '--blink': `${blink}s` } as CSSProperties}>
        <Eye x={0} w={child ? 18 : 17.5} far={false} f={f} own={own} look={look} h={h} />
        <Eye x={58} w={child ? 15 : 13.5} far f={f} own={own} look={look} h={h} />
      </g>
      {(older || smile > 0.6) && ln('M-14 12Q0 18 13 12M48 12Q58 17 68 11', h.schaduw, 2.2, 0.55)}
      {/* The brows: full at the nose, thin at the temple; the hairs grow outward */}
      {([[24, b(ni), -22, b(no), na], [45, b(fi), 77, b(fo), fa]] as const).map(([x0, y0, x1, y1, a], i) => {
        const [k, my] = [(x1 - x0) / 3, (y0 + y1) / 2 + a * 3];
        return (
          <g key={i}>
            <path d={wb(x0, y0, x1, y1, a, d, d * 0.35)} fill={brow} opacity={child ? 1 : 0.86} />
            {!child && ln([0, 1, 2, 3, 4, 5, 6, 7, 8].map((j) => {
              const t = j / 9;
              const y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1;
              return `M${r1(x0 + (x1 - x0) * t)} ${r1(y + d * (0.4 - t * 0.3))}q${r1(k * 0.15)} ${r1(-d * (0.8 - t * 0.5))} ${r1(k * 0.42)} ${r1(-d * (0.95 - t * 0.75))}`;
            }).join(''), brow, d * 0.17)}
          </g>
        );
      })}
      {f.frown && ln('M31 -36Q36 -30 34 -22M44 -36Q41 -30 42 -23', h.schaduw, 3)}
      {/* The nose: the far side in shade, light along its ridge, the wing and the nostrils */}
      {child ? (
        <>
          {ln('M44 24C50 29 50 36 43 38C38 40 32 39 29 36', h.schaduw, 3.6, 0.9)}
          <Gloed x={42} y={29} rx={9} ry={7} c={h.licht} o={0.8} />
        </>
      ) : (
        <>
          <Gloed x={52} y={8} rx={9} ry={33} c={h.schaduw} o={0.95} r={-20} />
          <Gloed x={29} y={-14} rx={7} ry={16} c={h.schaduw} o={0.5} />
          <Gloed x={39} y={42} rx={19} ry={5.4} c={h.schaduw} o={0.95} />
          <Gloed x={21} y={31} rx={8} ry={9} c={h.schaduw} o={0.55} />
          {ln('M55.6 18C61.4 26 62 33 56.4 38', h.diep, 1.7, 0.5)}
          <Gloed x={40} y={6} rx={5.4} ry={28} c={h.licht} o={0.85} r={-14} />
          <Gloed x={46} y={26} rx={9} ry={8} c={h.licht} o={0.9} />
          <Gloed x={45} y={24} rx={3.4} ry={3} c="#fff" o={0.5} />
          <Gloed x={26} y={30} rx={4.4} ry={5} c={h.licht} o={0.5} />
          {/* The wing, the two nostrils and the groove down to the lip */}
          <path d="M20.6 26.6C15.4 30.6 16.4 40.4 24.6 40.6C20.4 37.6 19 31.6 20.6 26.6Z" fill={h.diep} opacity=".5" />
          <path d="M25.6 40.4C27.4 36.4 34 36 38.6 41.2C34.4 42.4 29 42.6 25.6 40.4ZM45.6 41.6C47.4 37.8 53 37 55 39.4C52.8 41.8 49 42.8 45.6 41.6Z" fill={h.diep} opacity=".85" />
          <Gloed x={37} y={50} rx={3.6} ry={6} c={h.schaduw} o={0.6} />
        </>
      )}
      {/* A child's lower face is short: a smaller mouth, higher and nearer the middle, or it hangs over the chin */}
      <g transform={`translate(${moustache ? '35 71' : child ? '27 53' : '35 66'}) scale(${child ? 0.74 : 0.86}) translate(-34 -66)`}>
        <Lippen m={f.mouth} own={own} h={h} />
      </g>
      {!child && <Gloed x={34} y={99} rx={20} ry={5} c={h.schaduw} o={0.55} />}
      {!child && <Gloed x={4} y={50} rx={5} ry={17} c={h.schaduw} o={0.42} r={28} />}
      {/* The folds of a smile, and the lines of someone older */}
      {(smile > 0 || older) && ln('M17 40C7 45 -1 53 -4 63M64 40C69 46 71 53 70 59', h.schaduw, older ? 3 : 2.4, older ? 0.75 : r1(smile * 0.75))}
      {older && ln('M-24 -10L-34 -15M-24 -4L-36 -3M-23 2L-33 8M-14 -62C6 -69 40 -69 64 -62M-6 -76C14 -82 38 -82 58 -76', h.schaduw, 2.4, 0.6)}
    </g>
  );
}

export const FACE_D = 'M43.4 52C42.8 59 43.2 65.6 44.6 70C46.6 76.4 52.4 82 59.6 85.2C63.6 86.9 67.2 86 69.8 83C73.2 79 75.2 74.4 75.8 69.2C76 66.8 77 65.2 77.2 62.4C77.4 60 76.4 58 76.6 55C77.2 43 72 34 60 34C49 34 43.8 41 43.4 52Z';
/** More outlines of Bram's head, shared with the logo (Logo.tsx). */
export const SIDE_D = 'M71 37.4C75 42 77 48 76.6 55C76.4 58 77.4 60 77.2 62.4C77 65.2 76 66.8 75.8 69.2C75.2 74.4 73.2 79 69.8 83C67.8 85.3 65.2 86.4 62.4 86C68 82.6 71.2 77 72 70.6C72.2 68 73.4 66 73.6 63C73.8 60 72.8 58 73 55C73.4 48 72.8 42 71 37.4Z';
export const EAR_D = 'M47.8 58.4C47.4 55 45.4 53.3 43 53.5C40 53.8 38.9 56.6 39.3 59.8C39.6 62.4 41 64 41.6 66C42.1 67.8 43 69.3 44.7 69.1C46.2 68.9 46.6 67.2 47 65.4L48.4 62Z';
export const NECK_SHADE_D = 'M50.8 77C55 84 62 88 68.7 86.4C68.8 88.4 69.2 90.4 69.8 92.4C61.6 92.6 54 88.4 50.3 82.4Z';

/** The face's skin: the temple, the cheekbone, the jaw and the chin as soft planes. */
export function Vel({ skin }: { skin: string }) {
  const h = huid(skin);
  const id = `vel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  return (
    <g transform={GROOT}>
      <clipPath id={id}><path d={GELAAT} /></clipPath>
      <path d={GELAAT} fill={skin} />
      <g clipPath={`url(#${id})`}>
        <Gloed x={86} y={0} rx={40} ry={112} c={h.schaduw} o={0.85} />
        <Gloed x={-62} y={44} rx={48} ry={66} c={h.schaduw} o={0.55} />
        <Gloed x={-20} y={62} rx={38} ry={24} c={h.schaduw} o={0.4} r={38} />
        <Gloed x={18} y={122} rx={72} ry={26} c={h.schaduw} o={0.85} />
        <Gloed x={-10} y={28} rx={30} ry={20} c={h.wang} o={0.6} />
        <Gloed x={64} y={30} rx={14} ry={16} c={h.wang} o={0.5} />
        <Gloed x={14} y={-70} rx={54} ry={32} c={h.licht} o={0.7} />
        <Gloed x={-18} y={12} rx={24} ry={11} c={h.licht} o={0.6} r={18} />
        <Gloed x={26} y={104} rx={18} ry={10} c={h.licht} o={0.55} />
        <Gloed x={-34} y={48} rx={17} ry={40} c={h.schaduw} o={0.36} r={-24} />
        <Gloed x={66} y={52} rx={12} ry={24} c={h.schaduw} o={0.5} r={16} />
        <Gloed x={26} y={-34} rx={46} ry={11} c={h.schaduw} o={0.28} />
      </g>
    </g>
  );
}
const GELAAT = 'M-68 -40C-64 -100 -12 -126 26 -124C62 -122 82 -90 82 -60C82 -46 79 -38 78 -28C77 -18 82 -6 83 6C84 26 76 46 70 62C66 78 61 92 50 104C40 116 16 118 2 112C-24 104 -52 80 -62 52C-70 30 -72 0 -68 -40Z';

/** The skull behind the face: the back of the head on the left. */
export const Skin = ({ who }: { who: CharacterId }) => <Vel skin={SKIN[who][0]} />;

export function Ear({ who }: { who: CharacterId }) {
  const [skin] = SKIN[who];
  const h = huid(skin);
  return (
    <>
      <path d={EAR_D} fill={skin} />
      {/* The rim that curls over, the fold inside it, the shell with its hollow, the little lid in front of it and the lobe */}
      <Gloed x={44} y={62} rx={3.4} ry={6} c={h.schaduw} o={0.7} />
      <path d="M46.6 59.8C45.2 58 43.2 59 43.4 61.4C43.6 63.6 44.8 65.4 46 64.8C47 64.2 47.4 61.2 46.6 59.8Z" fill={h.diep} opacity=".55" />
      {ln('M46.7 57.4C45.8 55.5 43.9 54.9 42.4 55.6C40.7 56.5 40.7 59 41.2 60.8C41.6 62.4 42.5 63.4 42.8 65', h.diep, 0.7, 0.5)}
      {ln('M45.4 57.3C43.4 56.8 42.2 58.2 42.5 60.2C42.7 61.6 43.4 62.8 43.6 64.4', h.licht, 0.8, 0.75)}
      {ln('M40.1 59.4C39.8 56.6 41 54.6 43.2 54.3', h.licht, 0.6, 0.7)}
      <path d="M48.2 60.2C46.6 60.4 46 62 46.8 63.2C47.4 63.8 48.2 63.6 48.6 63Z" fill={skin} />
      <Gloed x={44.4} y={67.1} rx={1.7} ry={1.5} c={h.licht} o={0.8} />
    </>
  );
}

export function Neck({ who }: { who: CharacterId }) {
  const [skin] = SKIN[who];
  const h = huid(skin);
  return (
    <>
      <path d="M50.4 72C51 80 50.6 88 47.6 96.6H71.6C69.2 91 68.6 86 68.6 80Z" fill={skin} />
      <path d={NECK_SHADE_D} fill={h.schaduw} opacity=".75" />
      {ln('M66.4 87C66 90.4 64.6 93.4 62.4 95.6', h.schaduw, 1.1, 0.7)}
    </>
  );
}

/** A fixed number between 0 and 1 for each place: the same head every time, but no pattern in it. */
const los = (i: number) => (Math.sin(i * 127.1) * 43758.5) % 1;
/** One curl: an open ring, turned any way. */
const krul = (x: number, y: number, r: number, a: number) => `M${r1(x)} ${r1(y)}a${r1(r)} ${r1(r * 0.86)} 0 1 1 ${r1(Math.cos(a) * r)} ${r1(Math.sin(a) * r)}`;
/** The outline of her short, close curls: uneven, as real hair (the owner, 25 December 2026: "het haar ziet er nog te gemaakt uit"). */
const CURL = (() => {
  let d = '';
  for (let i = 0; i <= 30; i++) {
    const a = Math.PI * (0.8 + (1.22 * i) / 30);
    const uit = 1 + los(i + 3) * 0.035;
    const [x, y] = [59 + Math.cos(a) * (Math.cos(a) < 0 ? 24.4 : 21.8) * uit, 51 + Math.sin(a) * 25.8 * uit];
    d += i ? `A${r1(2 + los(i) * 0.5)} 2.2 0 0 1 ${r1(x)} ${r1(y)}` : `M${r1(x)} ${r1(y)}`;
  }
  return `${d}C80 57 78.4 60 76.4 58L70 50L48 66Z`;
})();
/** The curls over her head, scattered: all of them, those in the light, and the loose ones on the outline and the hairline. */
const KRULLEN = ['', '', ''];
for (let i = 1; i < 260; i++) {
  const [r, a] = [Math.sqrt(i / 260), i * 2.39996];
  const [x, y] = [59.4 + Math.cos(a) * 22.6 * r + los(i), 51 + Math.sin(a) * 24.4 * r + los(i + 9)];
  // Not over the face
  if (y > 45.4 - Math.abs(x - 62) * 0.05 + Math.max(0, 50 - x) * 1.9 + Math.max(0, x - 72) * 1.6 || y > 62) continue;
  const k = krul(x, y, 1.15 + los(i + 5) * 0.4, los(i + 2) * 6.3);
  KRULLEN[0] += k;
  if (los(i + 7) + (62 - x) * 0.03 + (38 - y) * 0.05 > 0) KRULLEN[1] += k;
}
for (let i = 0; i < 26; i++) {
  const a = Math.PI * (0.84 + (0.92 * i) / 26);
  if (i % 2) KRULLEN[2] += krul(59 + Math.cos(a) * (i < 13 ? 23.4 : 19.6), 51 + Math.sin(a) * 25.2, 0.9, los(i) * 6.3);
  KRULLEN[2] += krul(48 + i * 1.12, 45.2 + ((i - 12) / 12) ** 2 * 4.6 + los(i + 4) * 0.8, 1, los(i + 1) * 6.3);
}

const BACK: Record<CharacterId, ReactNode> = {
  bram: <path d="M41.4 42C39.4 50 40 58 43.4 64.6L47.6 60L48 42Z" fill="#5a331b" />,
  henk: <path d="M42.4 40C39 48 39.6 58 43.6 66L48 62L49 42Z" fill={'#9aa2a9'} />,
  jada: <path d={CURL} fill="#2a1c16" />,
  amina: (
    <>
      {/* The scarf behind the head, falling over the back shoulder */}
      <path d="M39 57C37.8 37 47.4 26 60.6 26C73.4 26 81 37 81 54.6C81 66 79.4 75.4 76.4 82.6C78.4 87.4 83.4 91 87.6 93.6C89.4 95.4 88.6 97.6 86 98.6C74 103.6 52 105 36.4 99C32.6 97.4 31.8 94.6 34 92C38 87.4 41.6 84 42 80C40 73 39.4 65 39 57Z" fill={PAL.purple} />
      <path d="M72.6 30.4C78.4 35.8 81 44.4 81 54.6C81 66 79.4 75.4 76.4 82.6C78.4 87.4 83.4 91 87.6 93.6C89.4 95.4 88.6 97.6 86 98.6C82.4 100.2 77.8 101.4 72.8 102.2C74.6 96 73.4 89 71 84C75 76 76.8 66 76.8 55C76.8 45 75.6 37 72.6 30.4Z" fill={PAL.purpleShade} />
    </>
  ),
};

/** The collar of a shirt, its top button open: the throat in the opening, the button band, the two leaves that roll over from the neck, their stitching and the shade under them. */
export const Boord = ({ c, d, doek, hals }: { c: string; d: string; doek: string; hals: string }) => (
  <>
    <path d="M53 100L56 112H65.4L68.4 100Z" fill={doek} />
    <path className="pic-stil" d="M47.4 90.4C49 97.4 54.6 103.4 60.6 108C66 103.4 70.6 97.4 72 90.4C66 94 54 94 47.4 90.4Z" fill={hals} />
    <path d={KRAAG} fill="#0c1a2a" opacity=".26" transform="translate(.9 2)" />
    <path d={KRAAG} fill={c} />
    {ln('M42.8 97.2C45.4 102.6 48.6 106.8 52.2 109.8C54.4 108.4 56.4 106.8 58.2 105.2M76.4 96.8C74.2 102 71.4 106.4 68 109.6C66 108.4 64.2 106.8 62.8 105.2', d, 0.7, 0.5)}
    {ln('M47.8 91.4C49.4 96.4 53.4 101.4 59 105M71.4 91.2C70 96.4 66.6 101.2 62 105', '#fff', 1.1, 0.4)}
  </>
);
const KRAAG = 'M47.4 89.8C48.8 95.4 53.4 101 60.2 105.4C57.8 107.6 55.2 109.8 52 111.8C47.6 108.4 43.6 103 41 96.8C42.6 93.8 44.8 91.4 47.4 89.8ZM71.8 89.6C70.6 95.4 66.6 101 60.8 105.4C62.8 107.8 65.2 110 68 111.6C72.2 108 75.8 102.6 78 96.4C76.6 93.4 74.4 91.2 71.8 89.6Z';

const COLLAR: Record<CharacterId, ReactNode> = {
  bram: <Boord c={PAL.blueLight} d={PAL.blueShade} doek={PAL.blue} hals={SKIN.bram[0]} />,
  amina: null,
  henk: (
    <>
      <path d="M51 98L60.6 126L70 98Z" fill={PAL.paper} />
      {ln('M60.6 106V124', PAL.line, 1, 0.7)}
      <circle cx="60.8" cy="113.4" r="1" fill={PAL.line} />
      <Boord c={PAL.white} d={PAL.steel} doek={PAL.paper} hals={SKIN.henk[0]} />
      {/* The jacket's collar: it rolls over from the neck and opens to the zip */}
      <path d="M45.4 91.4C42 93 38.6 95.6 36.8 98.6C41.4 107 49.6 115 60 120.8L60.4 116.6C53 111.8 47.4 103.6 45.4 91.4ZM74.2 91.2C77.6 93 80.6 95.4 82.4 98.2C78.8 107 71.4 115 61.4 120.8L60.4 116.6C67.6 111.8 72.6 103.6 74.2 91.2Z" fill={PAL.navyLight} />
      {ln('M38.4 99.4C43.2 107 50.6 113.8 59.4 118.8M81 99C76.8 107 70 113.8 61.8 118.8', PAL.navyShade, 0.9, 0.6)}
    </>
  ),
  // A round neck: the ribbed band lies on the skin
  jada: (
    <>
      <path d="M47.6 92.4C51 103.6 68.6 104.4 72.6 92.2L70.2 91.4C66.6 100.4 53.6 99.8 50.2 91.6Z" fill={PAL.yellowShade} />
      {ln('M49.4 95.4l1.6-1M53 99.2l1-1.6M57.6 101.2l.4-1.8M62.6 101.2l-.2-1.8M67 99.2l-1-1.6M70.6 95.4l-1.6-1', PAL.yellowDark, 0.7, 0.5)}
    </>
  ),
};

/** The hard hat's shell, the ridge over it and the rim all round (for the logo as well). */
export const SHELL_D = 'M39 44C38 28 47 19.5 60 19C74 19 82.4 28.5 82 43.6Z';
export const RIDGE_D = 'M53.8 20Q53.8 16.2 57.4 16L67 16.4Q70 16.6 71 19.8C74.4 27 75.4 35 75.2 43H58.6C58 33 56.8 26 53.8 20Z';
export const RIM_D = 'M34.6 42.6C46 39.8 72 39.4 85 41.6C88.8 42.4 89 45.8 86.8 47.2Q60 51.4 35.6 48C32.8 47 32.6 43.6 34.6 42.6Z';
const HAT = [PAL.yellow, PAL.yellowShade, PAL.yellowDark, PAL.yellowShine];
/** The hard hat: a raised ridge over the shell and a rim all round (a long peak to one side read as a cap, the owner, 23 December 2026). Bram's yellow one with the V, or a colleague's (its colour, shade, edge and shine). */
export function Helm({ hat = HAT }: { hat?: string[] }) {
  return (
    <g transform="translate(-3.4 -1.5) scale(1.02 1.05)">
      <path d={SHELL_D} fill={hat[0]} />
      <path d="M72 21C79.6 25.4 82.4 34 82 43.6H75Z" fill={hat[1]} />
      <path d={RIDGE_D} fill={hat[0]} />
      {ln('M53.8 20C56.8 26 58 33 58.6 42M71 19.8C74.4 27 75.4 35 75.2 42M46.6 25.6C43.8 30.4 43 35.6 43 41M48.6 37.4H52.4', hat[1], 1.4)}
      {hat === HAT && <path d="M0 0H4.6L6.55 6.4V12.5H4.7ZM14 0H9.4L7.45 6.4V12.5H9.3Z" transform="translate(61.8 26.8) scale(.72 .8)" fill="#1e2226" />}
      <path d={RIM_D} fill={hat[0]} />
      <path d="M77.4 40.7L85 41.6C88.8 42.4 89 45.8 86.8 47.2L77.4 48.7Z" fill={hat[1]} />
      {ln('M35.6 47.8Q60 51.2 86.8 47.2', hat[2], 1.4)}
      {ln('M46.6 33.4Q47.8 28 51 25', hat[3], 2.2, 0.9)}
    </g>
  );
}

function Front({ who, bare }: { who: CharacterId; bare?: ReactNode }) {
  if (who === 'bram') {
    if (bare) return bare;
    return (
      <>
        <path d="M41.2 45.6H49.8C49.8 50 49.6 54.4 48.6 58.6L47.4 57.6C46.8 54.8 45.2 53 42.6 53.3C41.4 51 41 48.6 41.2 45.6Z" fill="#6b3f22" />
        {lokken([42.2, 46, 42, 49, 42.6, 51, 43.6, 52.8], [49.4, 46, 49.4, 49.6, 49, 54, 48.2, 57.6], 9, ['#4c2a14', '#94623d'], 0.5)}
        {/* A little stubble */}
        <path d="M45.6 69.6C47.6 76 52.8 81 59.4 84.4C63.2 86 66.4 85.4 68.8 82.4C70.6 80 71.8 77.4 72.6 74.4C70.4 75.6 69.6 77.6 67.6 79.4C64.4 82 60.4 81.6 56.4 78.6C51.6 76.6 48.2 74 45.6 69.6Z" fill="#6b3f22" opacity=".1" />
        {/* The shadow of the rim on the forehead: the hat sits on the head */}
        {ln('M44.6 47.6Q58 50.8 76.6 47.6', '#7a2f1c', 3.4, 0.22)}
        <Helm />
      </>
    );
  }
  if (who === 'henk') {
    return (
      <>
        {/* Grey hair, thin at the temple, combed to the side */}
        <g transform={KRUIN}>
          <path d="M41.8 52.4C39.4 44 41.8 34.6 50.4 30.4C59 26.6 71 28 76 35.6C78 39 78.4 43.6 77.2 48.6C75.6 44.6 73.4 41 69.4 39.6C63.6 38 57.6 38.6 53.6 41.2C49.8 43.6 49.6 47.4 49.4 52.4L48.4 57C47.4 53.6 45 51.4 41.8 52.4Z" fill="#b9c0c6" />
          {lokken([47, 38, 51, 29, 64, 27, 75.6, 36.4], [51, 42, 55, 37, 66, 36, 77, 46], 16, ['#98a1a8', '#d3d9dd'], 0.5)}
          {lokken([42, 51.6, 40.8, 45, 43, 37, 48, 33], [48.8, 54, 48.8, 48, 49.4, 44, 51.6, 40.6], 10, ['#98a1a8', '#d3d9dd'], 0.5)}
        </g>
        {!bare && (
          <g transform="translate(0 -.8)">
            {/* His glasses: thin rims that follow the turn of the head, the arm over the temple and behind the ear, their shadow on the skin */}
            {ln('M50.6 59.6C51 64.6 53 66.8 56.8 66.6C60.4 66.4 62.2 64.4 62.8 60.6M66.6 60.4C67.2 64.6 68.6 66.4 71.2 66.2C74 66 75.4 63.8 76 60.6M50 57.6L47 58.6', '#7a3f2a', 1.1, 0.22)}
            <path d="M50.4 55.7L46.2 56.6C45.8 56.8 45.8 57.8 46.4 57.9L50.5 57.2Z" fill="#39434c" />
            <path d="M50 57C49.8 55.2 51.2 54.5 54 54.4C57.8 54.2 61 54.5 62.1 55.4C63 56.2 62.8 58.6 62.3 60.8C61.6 63.8 59.8 65.3 56.7 65.4C53.2 65.5 51.2 64.2 50.5 61.4C50.2 59.9 50 58.4 50 57ZM65.9 57C65.8 55.4 66.9 54.6 69.4 54.4C72.6 54.2 75 54.5 75.9 55.3C76.7 56.1 76.4 58.4 75.9 60.4C75.2 63.5 73.7 65.1 71.1 65.2C68.3 65.3 66.9 63.8 66.3 61.2C66 59.7 65.9 58.4 65.9 57Z" fill="#eef7fb" fillOpacity=".14" stroke="#4a5660" strokeWidth=".8" />
            {ln('M50 57.2C49.8 55.2 51.2 54.6 54 54.5C57.8 54.3 61 54.6 62.1 55.5C62.7 56.2 62.7 57 62.6 57.8C63.6 56.4 65 56.3 66 57.6C65.8 55.6 66.9 54.7 69.4 54.5C72.6 54.3 75 54.6 75.9 55.4C76.3 55.8 76.4 56.6 76.3 57.4', '#2b343c', 1.3)}
            {ln('M53.4 57.4L51.8 60.4M56 56.8L52.8 62.4M69 56.8L67.4 60', '#fff', 0.8, 0.5)}
          </g>
        )}
        {/* His moustache: hair by hair from the groove under the nose down to the corners of the mouth, its shadow on the lip */}
        <Gloed x={65.4} y={76} rx={8.4} ry={1.9} c={huid(SKIN.henk[0]).diep} o={0.45} />
        <g transform="translate(0 -.9)">
          <path d="M66.3 71.7C64.4 70.5 61.8 71.3 59.8 73C58.4 74.2 57.4 75.6 56.8 77.4C58.4 77.3 59.8 76.8 61.2 76.3C63 75.7 64.8 75.9 66.3 75.2C67.8 75.8 69 75.5 70.3 76C71.2 76.4 72 76.9 72.9 76.9C72.7 75.3 72 73.9 71 72.8C69.6 71.4 67.7 70.8 66.3 71.7Z" fill="#a3abb1" />
          {lokken([66, 71.9, 63.8, 70.9, 60.4, 72.2, 57.2, 77], [66.2, 75.2, 65, 75.4, 63.4, 75.4, 61.4, 76.2], 13, ['#7f8890', '#e6eaec'], 0.36)}
          {lokken([66.5, 71.9, 68.4, 70.9, 71, 72.4, 72.6, 76.6], [66.4, 75.2, 67.4, 75.4, 68.8, 75.3, 70.2, 75.9], 11, ['#7f8890', '#e6eaec'], 0.36)}
        </g>
      </>
    );
  }
  if (who === 'jada') {
    return (
      <>
{/* Her short curls: one mass from the hairline over the crown, with the curls scattered in it */}
        <g transform={KRUIN}>
          <path d="M42.4 58C38.4 44 44 28.4 59.6 27.4C74.6 27 80.4 41 77.6 55.4C76.4 50.8 74.6 48.2 71.4 46.6C66 44.4 57 44.6 52.4 47.6C48.8 50 47.2 54 45 58Z" fill="#2a1c16" />
          {ln(KRULLEN[2], '#2a1c16', 1.2)}
          {ln(KRULLEN[0], '#120a07', 0.9, 0.7)}
          <g className="pic-fine" transform="translate(-.4 -.5)">{ln(KRULLEN[0], '#5b4235', 0.55, 0.6)}{ln(KRULLEN[1], '#9a7a64', 0.5, 0.55)}</g>
        </g>
        <circle cx="44.6" cy="71.2" r="2.1" fill="none" stroke={PAL.brass} strokeWidth="1.5" />
      </>
    );
  }
  return (
    <g transform={KRUIN}>
      {/* The scarf close round the turned face, the inner band on the forehead, folds under the chin */}
      <path d="M46.6 58C46.4 45 53.4 36.4 63 36.4C72.8 36.4 78 44.6 77.8 55.4C76.6 49.8 74.6 45.6 71 43.6C65.6 41 57.4 41.6 52.6 45.6C49.4 48.4 47.6 52.6 46.6 58Z" fill={PAL.purpleLight} />
      <path fillRule="evenodd" d="M39 57C37.8 37 47.4 26 60.6 26C73.4 26 81 37 81 54.6C81 66 79.4 75.4 76.4 82.6C78 88 71 96 60 96C50 96 41.4 90 42 80C40 73 39.4 65 39 57ZM45.6 58.6C45.6 71 51 80.6 59.6 84.8C63.8 86.6 67.4 85.8 70 82.8C74.8 77 77.4 67 77.8 56C78.2 43 72.6 35.4 63 35.4C52.6 35.4 45.6 45 45.6 58.6Z" fill={PAL.purple} />
      <path d="M72.6 30.4C78.4 35.8 81 44.4 81 54.6C81 66 79.4 75.4 76.4 82.6C77.6 87 73.4 92.4 66 95C70 91 71.4 87 70 82.8C74.8 77 77.4 67 77.8 56C78 47.4 75.6 41 71.6 37.8C73.4 36 73.6 33 72.6 30.4Z" fill={PAL.purpleShade} />
      {ln('M43 78C48 87 57 91.6 70 90.4M42.4 83.6C48 92.6 58 97 71 95.6M44.8 40C48.4 33.6 54.4 30.2 61 30.2', PAL.purpleShade, 1.5)}
      {ln('M50 33.4C53.6 30.4 58 29.2 62.4 29.6', PAL.purpleLight, 1.6, 0.9)}
    </g>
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
  /** Without the hard hat (the hair to show instead). */
  bare?: ReactNode;
  /** Blink rhythm in seconds. */
  blink?: number;
  /** The mouth of this moment while talking (the app's moving figures). */
  frame?: TalkFrame | null;
  /** The features a little further round (px): the moving figures look away or back. */
  shift?: number;
}) {
  const face: Face = frame === null ? f : { ...f, mouth: frame === 0 ? FACE.neutral.mouth : frame === 1 ? 'klein' : frame === 2 ? 'praat' : 'rond' };
  return (
    <>
      <g transform={KRUIN}>{BACK[who]}</g>
      {neck && who !== 'amina' && <Neck who={who} />}
      {collar && COLLAR[who]}
      <Skin who={who} />
      {who !== 'amina' && <Ear who={who} />}
      <g className="ch-j ch-turn" style={shift ? { translate: `${shift}px 0` } : undefined}>
        <Features own={LOOK[who]} skin={SKIN[who][0]} f={face} look={f.look ?? gaze} moustache={who === 'henk'} blink={blink} />
      </g>
      <Front who={who} bare={bare} />
    </>
  );
}
