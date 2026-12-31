import type { JSX } from 'react';
import { limb } from '../kit';
import { blok, r1, teken, tint, type Pt, type Teken } from './teken';

/** The gloves in "Echt licht": one hand for all kinds, the wrist at (200, 320), the thumb on the left. */
export type GloveKind = 'work' | 'mesh' | 'heat' | 'thermo' | 'rubber';
export interface Handschoen {
  x: number;
  y: number;
  rotate?: number;
  s?: number;
  side?: 'back' | 'palm';
  mirror?: boolean;
  kind?: GloveKind;
}

/** A finger: from its base to its tip, how wide it is at both. The thumb first. */
const VINGERS: [Pt, Pt, number, number][] = [
  [[164, 280], [98, 196], 50, 37],
  [[159, 212], [143, 94], 40, 34],
  [[194, 206], [190, 74], 41, 35],
  [[229, 210], [237, 88], 39, 33],
  [[258, 222], [277, 128], 35, 29],
];
const HAND = 'M140 322H264C270 292 278 256 275 224C262 194 156 192 140 214C134 246 136 288 140 322Z';

/** The hand in one colour, every finger round. */
function hand(p: Teken, c: string, dik = 0): void {
  for (const [a, b, w0, w1] of VINGERS) {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const l = Math.hypot(dx, dy);
    const [nx, ny] = [(-dy / l) * (w0 / 2), (dx / l) * (w0 / 2)];
    const s = nx < 0 ? 1 : -1;
    p.p(
      limb(a, b, w0 + dik, w1 + dik),
      p.lin(r1(b[0] + nx * s), r1(b[1] + ny * s), r1(b[0] - nx * s), r1(b[1] - ny * s), [0, tint(c, -0.12)], [0.3, tint(c, 0.32)], [0.6, c], [1, tint(c, -0.45)]),
    );
  }
  p.p(HAND, p.lin(138, 0, 276, 0, [0, tint(c, 0.12)], [0.35, tint(c, 0.22)], [0.7, c], [1, tint(c, -0.35)]));
}
/** Everything that is on the hand stays on it. */
const opHand = (p: Teken, draw: () => void) => p.in(VINGERS.map(([a, b, w0, w1]) => limb(a, b, w0, w1)).join('') + HAND, draw);
/** A knitted cuff with its ribs. */
function boord(p: Teken, c: string): void {
  p.p('M140 304Q202 316 264 304L268 366Q202 380 136 366Z', p.lin(138, 0, 266, 0, [0, tint(c, -0.2)], [0.3, tint(c, 0.35)], [0.6, c], [1, tint(c, -0.45)]));
  for (let x = 150; x < 262; x += 12) p.l(`M${x} 311L${x - 1} 369`, tint(c, -0.55), 3, { o: 0.65 });
  p.l('M137 358Q202 372 267 358', tint(c, 0.4), 4, { o: 0.6 });
}
const stap = ([a, b]: (typeof VINGERS)[number], t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const SOORT: Record<string, (p: Teken) => void> = {
  back: (p) => {
    const [O, G] = ['#ee7a1f', '#414b52'];
    hand(p, O);
    opHand(p, () => {
      // The dipped tips
      for (const v of VINGERS) {
        const [a, b] = [stap(v, 0.62), stap(v, 1.3)];
        p.l(`M${r1(a[0])} ${r1(a[1])}L${r1(b[0])} ${r1(b[1])}`, G, 56, { cap: 'butt' });
        const [c, d] = [stap(v, 0.7), stap(v, 1.02)];
        p.l(`M${r1(c[0] - 7)} ${r1(c[1])}L${r1(d[0] - 7)} ${r1(d[1])}`, '#8d989f', 6, { o: 0.55 });
      }
      p.gloed(200, 214, 76, 14, '#7a3305', 0.35);
      p.l('M160 214L166 300M194 208V300M229 212L224 300', '#b0540c', 3, { dash: '7 6', o: 0.8 });
    });
    // The pads over the knuckles and the joints
    for (const v of VINGERS.slice(1)) {
      const [m, k] = [stap(v, 0.05), stap(v, 0.4)];
      p.p(blok(m[0] - 13, m[1] - 15, 26, 28, 9), p.lin(0, m[1] - 15, 0, m[1] + 13, [0, '#66727a'], [0.4, G], [1, '#1b2125']));
      p.p(blok(k[0] - 10, k[1] - 8, 20, 17, 7), p.lin(0, k[1] - 8, 0, k[1] + 9, [0, '#66727a'], [1, '#1b2125']));
    }
    p.p('M168 252H238L232 288H172Z', p.lin(0, 252, 0, 288, [0, '#59656d'], [1, '#252d32'])).l('M180 264H226M182 275H222', '#9aa6ad', 3);
    boord(p, '#26466b');
  },
  palm: (p) => {
    const G = '#59656d';
    hand(p, G);
    opHand(p, () => {
      p.p('M120 290C150 296 176 288 204 294S256 296 290 288V340H120Z', '#ee7a1f').p('M120 290C150 296 176 288 204 294S256 296 290 288V296C256 304 236 302 204 302S150 304 120 298Z', '#b0540c', { o: 0.6 });
      // The crinkled grip and the folds of the hand
      for (let i = 0; i < 70; i++) p.l(`M${130 + ((i * 53) % 150)} ${88 + ((i * 97) % 196)}q5 -5 10 0`, i % 2 ? '#8d989f' : '#333d43', 2.6, { o: 0.5 });
      p.l('M150 232C178 246 226 246 262 230M158 262C160 240 178 224 204 220', '#2c353a', 5, { o: 0.55 }).gloed(172, 268, 34, 26, '#aab4bb', 0.4);
      for (const v of VINGERS.slice(1))
        for (const t of [0.3, 0.62]) {
          const [x, y] = stap(v, t);
          p.l(`M${r1(x - 14)} ${r1(y)}Q${r1(x)} ${r1(y + 6)} ${r1(x + 14)} ${r1(y)}`, '#2c353a', 4, { o: 0.6 });
        }
    });
    boord(p, '#26466b');
  },
  mesh: (p) => {
    hand(p, '#c3cbd0');
    opHand(p, () => {
      for (let y = 66; y < 330; y += 11) for (let x = 84 + ((y / 11) % 2) * 6; x < 300; x += 12) p.l(`M${x} ${y}a5 5 0 1 0 .1 0`, '#66737b', 2.2, { o: 0.75 });
      p.gloed(170, 180, 24, 110, '#ffffff', 0.4);
    });
    p.p('M134 296Q202 308 270 296V344Q202 358 134 344Z', p.lin(134, 0, 270, 0, [0, '#a5251d'], [0.3, '#ee6559'], [1, '#7c150f']));
    p.p(blok(222, 292, 32, 54, 4), p.lin(222, 0, 254, 0, [0, '#eef2f4'], [1, '#7d8a92'])).p(blok(230, 304, 16, 30, 2), '#a5251d').l('M238 300V338', '#59656d', 4);
  },
  heat: (p) => {
    const c = '#b9c3c9';
    p.p('M136 304Q200 314 268 304L280 404Q204 422 126 404Z', p.lin(130, 0, 278, 0, [0, tint(c, -0.3)], [0.25, '#ffffff'], [0.5, c], [0.75, tint(c, 0.4)], [1, tint(c, -0.5)]));
    hand(p, c, 5);
    opHand(p, () => p.l('M150 236L186 250L214 232L262 252M150 280L198 268L258 288M146 150L160 170M196 120L190 150M240 130L232 166', '#ffffff', 6, { o: 0.6 }).l('M152 243L186 257L214 239L262 259M150 287L198 275L258 295', '#5f6b73', 3, { o: 0.5 }));
    p.l('M136 312Q200 322 268 312M130 366Q202 380 274 366', '#6d7981', 4, { o: 0.7 });
  },
  thermo: (p) => {
    const c = '#3c5f8a';
    hand(p, c, 9);
    opHand(p, () => {
      p.l('M130 250Q200 266 280 250M130 292Q200 306 280 292', tint(c, -0.55), 5).l('M130 256Q200 272 280 256M130 298Q200 312 280 298', tint(c, 0.4), 3, { o: 0.6 });
      for (const v of VINGERS)
        for (const t of [0.35, 0.68]) {
          const [x, y] = stap(v, t);
          p.l(`M${r1(x - 20)} ${r1(y)}Q${r1(x)} ${r1(y + 8)} ${r1(x + 20)} ${r1(y)}`, tint(c, -0.55), 5).l(`M${r1(x - 20)} ${r1(y + 5)}Q${r1(x)} ${r1(y + 13)} ${r1(x + 20)} ${r1(y + 5)}`, tint(c, 0.4), 3, { o: 0.6 });
        }
    });
    boord(p, '#46525a');
  },
  rubber: (p) => {
    const c = '#d5382c';
    p.p('M138 300H266L282 420Q204 436 124 420Z', p.lin(128, 0, 280, 0, [0, tint(c, -0.25)], [0.28, tint(c, 0.4)], [0.55, c], [1, tint(c, -0.5)]));
    hand(p, c);
    opHand(p, () => p.gloed(166, 250, 12, 46, '#ffffff', 0.55).gloed(186, 110, 5, 34, '#ffffff', 0.6).gloed(139, 128, 5, 30, '#ffffff', 0.5));
    p.p('M126 408Q204 424 280 408L282 424Q204 440 124 424Z', tint(c, -0.35));
    p.p(blok(166, 336, 66, 62, 5), '#f6c92a', { stroke: '#a87412', sw: 2 }).p('M206 342L180 372H196L188 393L216 362H200L210 342Z', '#1b1b1b');
  },
};
const gemaakt: Record<string, () => JSX.Element> = {};
/** A glove: wrist at (x, y), fingers up, about 48 wide and 77 tall at s = 1; the thumb left, `mirror` puts it right. */
export function Glove({ x, y, rotate = 0, s = 1, side = 'back', mirror = false, kind = 'work' }: Handschoen) {
  const soort = kind === 'work' ? side : kind;
  gemaakt[soort] ??= teken(`handschoen${soort}`, SOORT[soort]);
  return <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${rotate}) scale(${mirror ? -s : s} ${s}) translate(-50 -80)`}>{gemaakt[soort]()}</g>;
}
