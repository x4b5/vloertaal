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
      <path d={vorm} fill="#f8f3ec" />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={ix} cy={iy} rx={r1(r)} ry={r1(r * 1.1)} fill={iris} />
        <ellipse cx={ix} cy={r1(iy + r * 0.45)} rx={r1(r * 0.65)} ry={r1(r * 0.45)} fill={meng(iris, '#ffdca8', 0.4)} opacity=".6" />
        <ellipse cx={ix} cy={iy} rx={r1(r * 0.5)} ry={r1(r * 0.56)} fill="#120a08" />
        {ln(rand, '#4a2c22', w * 0.42, 0.26)}
        <circle cx={r1(ix - r * 0.34)} cy={r1(iy - r * 0.42)} r={r1(r * 0.26)} fill="#fff" />
      </g>
      {ln(rand, lid, lash ? 4 : 3.2)}
      {lash && ln(`M${x + uit * w} ${y + 1.5}l${uit * 5} -4`, lid, 3)}
      {f.open > 0.65 && ln(`M${r1(x - w * 0.9)} ${r1(y - top * 1.05)}C${r1(x - w * 0.4)} ${r1(y - top * 1.6)} ${r1(x + w * 0.4)} ${r1(y - top * 1.6)} ${r1(x + w * 0.9)} ${r1(y - top * 1.05)}`, h.diep, 1.8, 0.5)}
      {ln(`M${r1(x - w * 0.7)} ${r1(y + low * 0.75)}C${r1(x - w * 0.2)} ${r1(y + low * 1.1)} ${r1(x + w * 0.3)} ${r1(y + low * 1.08)} ${r1(x + w * 0.75)} ${r1(y + low * 0.7)}`, h.diep, 1.5, 0.45)}
    </>
  );
}

const DONKER = '#4a120f';
/** The mouth in the big box: its middle at x 33, y 66. */
function Lippen({ m, own, h }: { m: Mond; own: Trekken; h: ReturnType<typeof huid> }) {
  const vol = own.lash ? 1 : own.child ? 0.7 : 0.55;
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
        {ln(lijn, h.diep, 3)}
        {hoek > 5 && ln(`M${xl - 4} ${yl - 5}Q${xl - 4} ${yl + 1} ${xl + 1} ${yl + 3}M${xr + 3} ${yr - 5}Q${xr + 4} ${yr} ${xr} ${yr + 3}`, h.schaduw, 2.6, 0.9)}
        {hoek < -4 && ln(`M${xl - 3} ${yl + 1}l-3 6M${xr + 2} ${yr + 1}l3 6`, h.schaduw, 2.6, 0.8)}
      </>
    );
  }
  // An open mouth: its outline, the teeth, the tongue, the lips round it
  const VORM: Record<Extract<Mond, string>, [string, string?, string?]> = {
    praat: ['M8 62C18 57 28 54 35 56C41 54 50 56 58 61C57 77 47 85 34 85C21 85 11 76 8 62Z', 'M13 62C24 59 44 58 54 61C52 67 46 69 34 69C24 69 16 67 13 62Z', 'M18 79C24 73 42 73 48 78C44 84 40 85 34 85C27 85 21 83 18 79Z'],
    klein: ['M12 64C22 59 28 58 35 59C41 58 48 59 55 63C52 73 45 77 34 77C23 77 15 73 12 64Z', 'M17 64C26 61 42 61 50 63C46 67 42 68 34 68C26 68 21 67 17 64Z'],
    rond: ['M18 68C18 58 26 54 34 54C43 54 50 59 50 68C50 79 43 84 34 84C25 84 18 79 18 68Z'],
    lach: ['M0 54C16 59 48 59 65 52C63 74 50 84 35 84C19 84 5 74 0 54Z', 'M3 56C18 61 47 61 63 54C60 67 49 72 35 72C20 72 8 67 3 56Z', 'M18 79C26 72 44 72 51 78C46 83 41 84 35 84C28 84 22 82 18 79Z'],
    schreeuw: ['M2 54C16 47 50 46 64 53C68 74 58 98 34 98C10 98 -2 76 2 54Z', 'M7 56C20 50 48 50 60 55C59 62 50 63 34 63C18 63 9 62 7 56Z', 'M14 90C22 79 46 79 54 88C48 95 42 98 34 98C26 98 18 95 14 90Z'],
    pijn: ['M4 74C15 60 28 56 36 57C45 56 56 60 63 71C57 82 46 84 34 84C21 84 10 82 4 74Z', 'M9 73C20 62 47 61 58 71C52 80 43 81 34 81C23 81 14 80 9 73Z'],
    schrik: ['M12 74C12 58 24 52 34 52C45 52 55 58 55 72C53 82 45 86 34 86C22 86 14 82 12 74Z', 'M17 64C24 56 44 56 50 63C45 65 40 65 34 65C27 65 22 65 17 64Z'],
    tanden: ['M4 62C16 58 50 57 62 60C62 74 52 80 34 80C16 80 6 74 4 62Z', 'M8 64C18 61 48 60 58 62C57 72 49 76 34 76C19 76 10 72 8 64Z'],
  };
  const [vorm, tand, tong] = VORM[m];
  return (
    <>
      <path d={vorm} fill={DONKER} stroke={lip} strokeWidth={r1(3 + vol * 6)} strokeLinejoin="round" />
      <path d={vorm} fill={DONKER} />
      {tand && <path d={tand} fill="#fcf8f1" />}
      {(m === 'lach' || m === 'pijn' || m === 'tanden') && ln('M18 62V72M27 62V74M36 62V74M45 62V73M53 60V70', '#cdbfb0', 1, 0.7)}
      {tong && <path d={tong} fill="#c25a52" />}
      <Gloed x={34} y={91} rx={12} ry={3.4} c={h.licht} o={0.55} />
    </>
  );
}

export function Features({ own, skin, f, look, moustache = false, blink = 4.2 }: { own: Trekken; skin: string; f: Face; look: [number, number]; moustache?: boolean; blink?: number }) {
  const { brow, bw, older, child } = own;
  const h = huid(skin);
  const smile = child ? 0 : f.cheeks ?? 0;
  const [ni, no, na, fi, fo, fa] = f.brow;
  // The brow heights are in the character box, from the eyes
  const b = (v: number) => r1(-6 + v / 0.217 + 8);
  const d = bw * 1.7;
  const wb = (x0: number, y0: number, x1: number, y1: number, arch: number, dik0: number, dik1: number) => {
    const [mx, my] = [(x0 + x1) / 2, r1((y0 + y1) / 2 + arch * 4.2)];
    return `M${x0} ${r1(y0 - dik0 / 2)}Q${mx} ${r1(my - d * 0.55)} ${x1} ${r1(y1 - dik1 / 2)}L${x1} ${r1(y1 + dik1 / 2)}Q${mx} ${r1(my + d * 0.65)} ${x0} ${r1(y0 + dik0 / 2)}Z`;
  };
  return (
    <g transform={GROOT}>
      <g className={f.shut === undefined ? 'ch-eyes' : undefined} style={{ '--blink': `${blink}s` } as CSSProperties}>
        <Eye x={0} w={child ? 18 : 17.5} far={false} f={f} own={own} look={look} h={h} />
        <Eye x={58} w={child ? 15 : 13.5} far f={f} own={own} look={look} h={h} />
      </g>
      {(older || smile > 0.6) && ln('M-14 12Q0 18 13 12M48 12Q58 17 68 11', h.schaduw, 2.2, 0.55)}
      {/* The brows: full at the nose, thin at the temple */}
      <path d={wb(-22, b(no), 24, b(ni), na, d * 0.35, d)} fill={brow} />
      <path d={wb(45, b(fi), 77, b(fo), fa, d, d * 0.35)} fill={brow} />
      {f.frown && ln('M31 -36Q36 -30 34 -22M44 -36Q41 -30 42 -23', h.schaduw, 3)}
      {/* The nose: the far side in shade, light along its ridge, the wing and the nostrils */}
      {child ? (
        <>
          {ln('M44 24C50 29 50 36 43 38C38 40 32 39 29 36', h.schaduw, 3.6, 0.9)}
          <Gloed x={42} y={29} rx={9} ry={7} c={h.licht} o={0.8} />
        </>
      ) : (
        <>
          <path d="M46 -20C43 -8 48 8 58 23C63 31 59 39 50 40L43 36C48 30 48 24 44 14C40 2 39 -8 46 -20Z" fill={h.schaduw} opacity=".55" />
          {ln('M45 -8C46 2 50 12 58 23C63 31 59 39 51 40', h.diep, 2.2, 0.6)}
          <Gloed x={40} y={6} rx={6} ry={27} c={h.licht} o={0.8} r={-14} />
          <Gloed x={48} y={27} rx={9} ry={8} c={h.licht} o={0.85} />
          {ln('M22 27C17 31 18 40 25 40C30 38 34 41 39 43C44 44 48 42 52 40', h.diep, 2.2, 0.65)}
          <ellipse cx="33" cy="39" rx="5" ry="2.4" fill={h.diep} opacity=".8" />
          <ellipse cx="50" cy="39" rx="3" ry="1.8" fill={h.diep} opacity=".65" />
        </>
      )}
      {/* A child's lower face is short: a smaller mouth, higher and nearer the middle, or it hangs over the chin */}
      <g transform={moustache ? 'translate(0 5)' : child ? 'translate(27 53) scale(.8) translate(-33 -66)' : undefined}>
        <Lippen m={f.mouth} own={own} h={h} />
      </g>
      {!child && <Gloed x={34} y={99} rx={20} ry={5} c={h.schaduw} o={0.55} />}
      {/* The folds of a smile, and the lines of someone older */}
      {(smile > 0 || older) && ln('M17 40C7 45 -1 53 -4 63M64 40C69 46 71 53 70 59', h.schaduw, older ? 3 : 2.4, older ? 0.75 : r1(smile * 0.75))}
      {older && ln('M-24 -10L-34 -15M-24 -4L-36 -3M-23 2L-33 8M-14 -62C6 -69 40 -69 64 -62M-6 -76C14 -82 38 -82 58 -76', h.schaduw, 2.4, 0.6)}
    </g>
  );
}

export const FACE_D = 'M43.4 52C42.8 59 43.2 65.6 44.6 70C46.6 76.4 52.4 82 59.6 85.2C63.6 86.9 67.2 86 69.8 83C73.2 79 75.2 74.4 75.8 69.2C76 66.8 77 65.2 77.2 62.4C77.4 60 76.4 58 76.6 55C77.2 43 72 34 60 34C49 34 43.8 41 43.4 52Z';
/** More outlines of Bram's head, shared with the logo (Logo.tsx). */
export const SIDE_D = 'M71 37.4C75 42 77 48 76.6 55C76.4 58 77.4 60 77.2 62.4C77 65.2 76 66.8 75.8 69.2C75.2 74.4 73.2 79 69.8 83C67.8 85.3 65.2 86.4 62.4 86C68 82.6 71.2 77 72 70.6C72.2 68 73.4 66 73.6 63C73.8 60 72.8 58 73 55C73.4 48 72.8 42 71 37.4Z';
export const EAR_D = 'M45.6 55.6C41.6 53.2 38.6 56 39.2 60.4C39.8 64.6 42 68 45.6 67.4Z';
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
      {ln('M44.8 57C41.6 55.4 40.2 58 41 61.4M43.8 59.6C42.6 60.8 43.4 62.4 44.2 63.4C44.6 64.6 43.8 65.4 43 65.4', h.schaduw, 1, 0.9)}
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
    <g transform="translate(-3.4 -2.6) scale(1.02 1.05)">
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
        <path d="M41.2 45.6H48.4C48 50 47.4 53.6 45.6 57.2L42.6 55.4C41.4 52.4 41 49 41.2 45.6Z" fill="#6b3f22" />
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
        <path d="M41.6 57.4C39 46 41.4 34.6 50.4 30.4C59 26.6 71 28 76 35.6C78 39 78.4 43.6 77.2 48.6C75.6 44.6 73.4 41 69.4 39.6C63.6 38 57.6 38.6 53.6 41.2C49.8 43.6 48.8 47.4 48 52.4L45.8 57.6Z" fill="#b9c0c6" />
        {ln('M47.4 36.6C53 31.6 61 30.6 68.6 32.4M50.6 39C56 34.8 63 34.2 71.4 36.4M44.6 44.6C45 41.4 46 39.4 47.4 37.8', '#9aa2a9', 1.4)}
        {!bare && <g fill="#fff" fillOpacity=".16" stroke="#2f3b46" strokeWidth="1.5">
          <path d="M50.4 56.4Q50.4 55 51.8 55H61.2Q62.4 55 62.4 56.4L62 63.2Q61.8 65 60 65H53Q51 65 50.8 63.2Z" />
          <path d="M66 56.4Q66 55 67.2 55H74.4Q75.8 55 75.6 56.4L75 63.2Q74.8 65 73.2 65H68.2Q66.6 65 66.4 63.2Z" />
        </g>}
        {!bare && ln('M62.4 57.8Q64.2 56.8 66 57.8M50.4 57.6L43 58.8', '#2f3b46', 1.5)}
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
  const face: Face = frame === null ? f : { ...f, mouth: frame === 0 ? FACE.neutral.mouth : frame === 1 ? 'klein' : frame === 2 ? 'praat' : 'rond' };
  return (
    <>
      {BACK[who]}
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
