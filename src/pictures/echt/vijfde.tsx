import { JAS } from '../leven/vreemde';
import type { JSX, ReactNode } from 'react';
import { Bust, Figure } from '../bust';
import { GRIP, Ground, Hand, Move, PAL, SKIN } from '../kit';
import { Bubble, Tick } from '../kitMeer';
import { appelkist } from './dagding';
import { Kruin } from './groen';
import { metselwerk } from './steen';
import { blok, teken, tint, type Teken } from './teken';
import { Zon } from './vast';

/** Out of the critical review of 26 December 2026 (group 4): what could not be so in the real world. */

/** Breakfast on the table, seen from the chair: bread with cheese flat on the plate, an egg, a glass of milk. */
const ontbijttafel = teken('ontbijt', (p) => {
  p.p('M44 210H436L474 396H6Z', p.lin(0, 210, 0, 396, [0, '#c8955a'], [1, '#e0b27a'])).p('M6 396H474V420H6Z', '#94622f');
  for (const [a, b] of [[142, 112], [240, 240], [338, 368]]) p.l(`M${a} 211L${b} 395`, '#94622f', 1.6, { o: 0.45 });
  // The plate and its rim
  p.e(196, 330, 160, 58, '#3a200c', { o: 0.25 }).e(192, 318, 160, 58, p.lin(40, 280, 340, 370, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#b7c4cb'])).e(192, 314, 158, 55, '#fbfcfd').e(192, 317, 116, 38, p.lin(80, 280, 300, 350, [0, '#dbe3e7'], [1, '#ffffff']));
  // A slice of bread lying down, with its crust, the butter and the cheese
  const brood = 'M112 330C96 322 92 306 108 298C104 284 130 272 156 280C180 268 214 270 232 282C262 278 284 292 274 306C288 316 282 330 266 334C220 348 158 346 112 330Z';
  p.p(brood, '#7a4a20', { t: 'translate(2 13)' }).p(brood, '#a8672e', { t: 'translate(1 6)' }).p(brood, p.lin(100, 276, 270, 344, [0, '#fbe6bd'], [1, '#e2b877']), { stroke: '#b87a3a', sw: 4 });
  p.p('M126 312L170 284L262 298L222 336Z', '#b87a0c', { t: 'translate(1 6)' }).p('M126 312L170 284L262 298L222 336Z', p.lin(130, 284, 250, 336, [0, '#ffe27a'], [1, '#f0b429']));
  for (const [x, y, r] of [[168, 304, 8], [206, 314, 10], [222, 298, 6], [186, 322, 5]]) p.e(x, y, r, r * 0.5, '#c98a10').e(x + 1, y + 1.5, r * 0.8, r * 0.34, '#f7cf55');
  // The knife beside the plate
  p.p('M374 292C386 292 392 306 394 330L380 332Z', p.lin(374, 0, 394, 0, [0, '#ffffff'], [1, '#93a1aa'])).p('M381 332L394 330L404 380C404 388 392 390 389 382Z', p.lin(380, 0, 404, 0, [0, '#59646c'], [1, '#14181b']));
  // An egg in its cup
  p.e(66, 262, 32, 9, '#3a200c', { o: 0.25 }).p('M40 214C40 238 50 248 56 250V256H42V262H86V256H72V250C80 248 90 238 90 214Z', p.lin(40, 0, 90, 0, [0, '#5aa9e0'], [0.4, '#2a8fd6'], [1, '#155a8c'])).p('M44 216C40 186 52 166 65 166C78 166 90 186 86 216Z', p.rad(58, 188, 26, 44, [0, '#fff3e4'], [0.6, '#f0cfa8'], [1, '#c4966a']));
  // A glass of milk
  p.e(338, 262, 46, 11, '#3a200c', { o: 0.25 }).p('M296 126H372L364 256Q334 266 304 256Z', '#dff0f7', { o: 0.75 }).p('M299 152H369L363 253Q334 262 305 253Z', p.lin(299, 0, 369, 0, [0, '#ffffff'], [0.5, '#fbfcfd'], [1, '#c4d0d6'])).e(334, 152, 35, 8, '#ffffff').e(334, 126, 38, 8, 'none', { stroke: '#aac4d0', sw: 3 }).l('M308 140L314 244', '#ffffff', 5, { o: 0.9 });
});
export const ontbijt = () => <g><Zon x={24} y={22} r={11} />{ontbijttafel()}</g>;

/** A brick wall with a plumb line from a nail at its top: the edge and the string run the same way. */
const loodmuur = teken('loodmuur', (p) => {
  p.grond(190, 412, 160, 14);
  metselwerk(p, 36, 60, 190, 350, { sl: 76, sh: 29 });
  p.p('M226 60L262 48V396L226 410Z', p.lin(226, 0, 262, 0, [0, '#7d3826'], [1, '#4f1f12'])); for (let i = 1; i < 12; i++) p.l(`M226 ${60 + i * 29}L262 ${48 + i * 29}`, '#a5988a', 2.4);
  p.p('M36 60L74 48H262L226 60Z', '#cf8a6c').p(blok(196, 26, 106, 18, 3), p.lin(0, 26, 0, 44, [0, '#e4bd88'], [1, '#94622f'])).p('M196 44H302L290 50H206Z', '#6b4320', { o: 0.5 });
  // The string from the slot in the wood, the brass bob with its point
  p.l('M290 30V320', '#f2f5f6', 5).l('M290 30V320', '#c9372c', 2.6).e(290, 30, 5, 5, '#39434a').p(blok(283, 316, 14, 12, 3), '#8a5e10');
  p.p('M272 330Q290 322 308 330L306 366L290 404L274 366Z', p.lin(272, 0, 308, 0, [0, '#8a5e10'], [0.3, '#ffe49a'], [0.55, '#d9a22e'], [1, '#6e480a'])).l('M273 346H307M274 364H306', '#6e480a', 2.4);
});
export const rechtlijn = () => <g>{loodmuur()}<Tick x={98} y={52} r={14} /></g>;

const CROWN = [[60, 34, 22], [38, 50, 18], [82, 50, 18], [60, 56, 22]] as const;
/** The same tree in the four seasons. */
export const Season = ({ ground, crown, children }: { ground: string; crown?: string; children?: ReactNode }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="60" cy="103" rx="48" ry="8" fill={ground} />
    <path d="M54 104Q57 84 55 62H65Q63 84 66 104Z" fill={PAL.brown} />
    <path d="M59 68L40 44M61 66L80 42M60 62V28M48 54L36 54M72 52L86 54M60 44L70 32M60 48L50 34" fill="none" stroke={PAL.brown} strokeWidth="4.4" />
    {crown && <Kruin bollen={CROWN} kleur={crown} />}
    {children}
  </g>
);
/** The time of the harvest: the trees full of fruit, the crates full beside them. */
export const seizoen = () => (
  <g>
    <Zon x={100} y={20} r={10} />
    <g transform="translate(-12 -4) scale(.88)">
      <Season ground={PAL.leaf} crown="#3a8a45">
        {[[34, 46], [50, 30], [70, 36], [84, 50], [58, 52], [44, 62], [74, 66], [62, 18]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="4.4" fill={PAL.red} /><path d={`M${x} ${y - 4}V${y - 7}`} stroke={PAL.brown} strokeWidth="1.4" /></g>)}
      </Season>
    </g>
    <g transform="translate(56 44) scale(.6)">{appelkist()}</g>
    <g transform="translate(12 62) scale(.5)">{appelkist()}</g>
  </g>
);

/** A two-pole tester with its points on the bare ends: the window reads 0 volt, no lamp is lit. */
const tester = teken('spanningsloos', (p) => {
  const kern = ['#8a5a30', '#2a78b4'];
  p.p('M0 268H150V348H0Z', p.lin(0, 268, 0, 348, [0, '#8b98a1'], [0.4, '#59646c'], [1, '#20282e'])).e(150, 308, 12, 40, '#39434a');
  for (const [i, k] of kern.entries()) { const y = 292 + i * 34; p.l(`M146 ${y}H232`, tint(k, -0.4), 21, { cap: 'butt' }).l(`M146 ${y - 2}H232`, k, 15, { cap: 'butt' }).l(`M146 ${y - 6}H232`, tint(k, 0.5), 3, { cap: 'butt' }).l(`M232 ${y}H274`, '#8f4a1c', 11).l(`M232 ${y - 2}H272`, '#f0a860', 4); }
  // The leads and the two points
  for (const [d, k] of [['M330 206C330 236 316 250 300 262L268 288', '#c9372c'], ['M392 206C400 300 350 352 300 336L270 328', '#20282e']] as const) p.l(d, '#14181b', 11).l(d, k, 7);
  for (const [x, y, a, k] of [[304, 259, 141, '#c9372c'], [318, 340, 194, '#20282e']] as const) p.g(`translate(${x} ${y}) rotate(${a})`, () => p.p('M-34 -11H8L18 -6V6L8 11H-34Z', p.lin(0, -11, 0, 11, [0, tint(k, 0.45)], [0.5, k], [1, tint(k, -0.4)])).p('M18 -4H40L46 0L40 4H18Z', '#dfe6e9').l('M-24 -9V9M-14 -9V9M-4 -9V9', '#0a0d0f', 2, { o: 0.5 }));
  p.p(blok(292, 32, 138, 182, 16), '#0a0d0f', { o: 0.3, t: 'translate(6 7)' }).p(blok(292, 32, 138, 182, 16), p.lin(292, 32, 430, 214, [0, '#ffd45e'], [0.5, '#f0ae1c'], [1, '#b87a0c'])).p(blok(306, 48, 110, 152, 9), '#22292e');
  p.p(blok(316, 60, 90, 60, 5), p.lin(316, 60, 406, 120, [0, '#dcebd6'], [1, '#a9c0a2'])).text(361, 108, 46, '0 V', '#1b2125');
  for (let i = 0; i < 4; i++) p.e(326 + i * 23, 142, 8, 8, '#4a555c').e(324 + i * 23, 140, 3, 3, '#8b98a1');
  p.e(361, 176, 16, 16, p.rad(356, 170, 18, 18, [0, '#aab5bc'], [1, '#4a555c']));
});
export const spanningsloos = () => <g>{tester()}<Tick x={30} y={32} r={18} color={PAL.ok} shade={PAL.okShade} /></g>;

/** Jan, one letter at a time: he points at the one he says. */
const naamkaartjes = teken('spellen', (p) => {
  for (const [i, c] of ['J', 'A', 'N'].entries()) { const [x, a] = [150 + i * 84, i === 1]; p.p(blok(x, 58, 74, 92, 7), '#3a4a55', { o: 0.25, t: 'translate(3 5)' }).p(blok(x, 58, 74, 92, 7), a ? '#ffd45e' : '#ffffff', { stroke: a ? '#c98a10' : '#aab5bc', sw: 4 }).text(x + 37, 130, 72, c, '#1f3550'); }
});
export const spellen = () => (
  <g>
    <Bubble x={32} y={8} w={72} h={36} naar={[44, 82, 58]} zak={7}>{naamkaartjes()}</Bubble>
    <Bust who="bram" x={36} y={128} scale={0.7} talk bold reach={[{ side: 'r', pose: 'point', x: 82, y: 82, rotate: -8, scale: 0.6, elbow: [88, 116] }]} />
  </g>
);

/** A baby's bib, flat: the neck hole with its press studs, the piped edge, the tray that catches the crumbs. */
export const slabbetje = teken('slabbetje', (p) => {
  p.gloed(244, 424, 150, 14, '#22313a', 0.35);
  const vorm = 'M170 52C140 60 122 96 126 136C92 168 78 230 84 312C92 392 160 422 240 422S388 392 396 312C402 230 388 168 354 136C358 96 340 60 310 52C288 46 278 66 292 78C312 96 312 150 240 152C168 150 168 96 188 78C202 66 192 46 170 52Z';
  p.p(vorm, '#155a8c', { t: 'translate(5 8)' });
  p.v(vorm, p.lin(90, 60, 390, 420, [0, '#d8eefb'], [0.5, '#a9d6f2'], [1, '#6cb0dc']), () => {
    // Terry cloth with little stars, a stain of carrot
    let z = 3; const w = () => (z = (z * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) { const [x, y] = [90 + w() * 300, 140 + w() * 270]; p.l(`M${x} ${y}l3 3`, '#ffffff', 2, { o: 0.55 }); }
    for (const [x, y, a] of [[132, 214, 10], [214, 200, -12], [300, 218, 20], [350, 186, 4], [172, 268, 30], [262, 266, -4], [340, 276, 14]]) p.p('M0 -14L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z', '#f6c21c', { t: `translate(${x} ${y}) rotate(${a})` });
    p.p('M228 172C246 164 268 174 262 188C274 200 252 210 240 202C226 210 214 188 228 172Z', '#ef7d22', { o: 0.9 }).e(238, 184, 6, 3, '#ffc08a');
  });
  p.p(vorm, 'none', { stroke: '#2a78b4', sw: 9 }).p(vorm, 'none', { stroke: '#8cc6ea', sw: 2 });
  // The pocket stands open
  p.p('M88 322C150 346 330 346 392 322C392 392 320 422 240 422S90 392 88 322Z', p.lin(0, 322, 0, 422, [0, '#8fcbef'], [1, '#3f8fc6'])).p('M88 322C150 300 330 300 392 322C330 346 150 346 88 322Z', '#2f6f9f').l('M88 322C150 346 330 346 392 322', '#2a78b4', 8).p('M196 324l16 -10l10 9l-12 10ZM262 326l14 -8l10 8l-14 7Z', '#ef7d22');
  for (const [x, y] of [[176, 68], [306, 68]]) p.e(x, y, 11, 11, p.rad(x - 3, y - 3, 13, 13, [0, '#ffffff'], [1, '#8b98a1'])).e(x, y, 4, 4, '#59646c');
});

/** A tree in the sun, and its own shape dark on the grass at the other side. */
const SCHIM = [[60, 28, 21], [40, 44, 17], [80, 44, 17], [60, 52, 21]] as const;
const gras = teken('grasveld', (p) => p.p('M8 300C70 262 400 258 472 298V436C380 452 90 452 8 436Z', p.lin(0, 268, 0, 446, [0, '#a6cf6e'], [1, '#6a9c3c'])));
export const schaduw = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <Zon x={20} y={20} r={12} />
    {gras()}
    {/* What the sun does: the trunk's foot stays, the top falls away to the right */}
    <g transform="translate(42 82) matrix(1 0 -.72 -.34 0 0) scale(.78) translate(-60 -96)" fill="#1d3a16" stroke="#1d3a16" opacity=".5">
      <path d={`M54 98V60H66V98Z${SCHIM.map(([x, y, r]) => `M${x - r - 2} ${y}a${r + 2} ${r + 2} 0 1 1 ${2 * r + 4} 0a${r + 2} ${r + 2} 0 1 1 ${-2 * r - 4} 0Z`).join('')}`} />
    </g>
    <g transform="translate(42 82) scale(.78) translate(-60 -96)">
      <path d="M52 98Q57 84 55 58H65Q63 84 68 98Z" fill={PAL.brown} />
      <Kruin bollen={SCHIM} />
    </g>
  </g>
);

/** The small kitchen of an office: a tiled wall, cupboards on it, a worktop with a tap, a kettle and a coffee machine. */
export const pantry = teken('pantry', (p) => {
  const hout = (x: number, y: number, w: number, h: number) => p.p(blok(x, y, w, h, 3), p.lin(x, y, x + w, y + h, [0, '#ecca98'], [1, '#c08a4e'])).p(blok(x + 6, y + 6, w - 12, h - 12, 2), 'none', { stroke: '#a5713e', sw: 1.6, o: 0.6 });
  const greep = (x: number, y: number) => p.p(blok(x, y, 6, 34, 3), p.lin(x, 0, x + 6, 0, [0, '#dfe6e9'], [1, '#59646c']));
  p.p(blok(24, 30, 432, 384), p.lin(24, 30, 456, 414, [0, '#f6f3ea'], [1, '#e0dacb'])).p(blok(24, 160, 432, 104), '#e8f1f4');
  for (let x = 24; x <= 456; x += 36) p.l(`M${x} 160V264`, '#bccbd2', 1.6); for (let y = 160; y < 264; y += 26) p.l(`M24 ${y}H456`, '#bccbd2', 1.6);
  // The wall cupboards and the shade they throw on the tiles
  p.p(blok(44, 150, 392, 22), '#3a4a55', { o: 0.22 }).p(blok(40, 40, 400, 112, 3), '#8a5a30'); for (let i = 0; i < 4; i++) { hout(43 + i * 99, 43, 96, 104); greep(i % 2 ? 50 + i * 99 : 126 + i * 99, 104); }
  // The kettle on its base
  p.p(blok(70, 256, 66, 9, 3), '#20282e').p('M74 256L80 206Q104 194 128 206L134 256Z', p.lin(74, 0, 134, 0, [0, '#66747c'], [0.3, '#f4f7f8'], [1, '#59646c'])).p('M80 214L62 204L66 200L84 204Z', '#aab5bc').l('M126 212C152 208 152 246 134 248', '#20282e', 8).p('M84 204Q104 188 124 204Z', '#20282e').e(104, 194, 6, 4, '#20282e');
  // The tap over the sink
  p.l('M226 262V204C226 178 268 178 268 204V214', '#59646c', 12).l('M225 262V204C225 178 267 178 267 204V212', '#eef2f4', 5).p(blok(216, 252, 20, 12, 3), '#8b98a1').l('M236 246L254 240', '#8b98a1', 6);
  // The coffee machine with a mug
  p.p(blok(336, 176, 88, 90, 7), p.lin(336, 0, 424, 0, [0, '#4a555c'], [1, '#14181b'])).p(blok(346, 214, 52, 42, 3), '#0a0d0f').p(blok(344, 184, 56, 18, 3), '#7cc4e8').e(412, 194, 5, 5, '#e0533f').p(blok(362, 214, 20, 9, 2), '#aab5bc').p(blok(362, 236, 20, 20, 3), '#ffffff').l('M382 240C392 240 392 252 382 252', '#ffffff', 4).p(blok(344, 256, 58, 6, 2), '#77858f');
  // The worktop, with the sink let into it, and the cupboards below
  p.p('M34 262H446L462 284H18Z', p.lin(0, 262, 0, 284, [0, '#8b98a1'], [1, '#66747c'])).p(blok(18, 284, 444, 13, 2), p.lin(0, 284, 0, 297, [0, '#4a555c'], [1, '#20282e'])).p('M196 266H304L312 280H188Z', '#dfe6e9').p('M204 269H296L302 279H198Z', '#59646c');
  p.p(blok(30, 297, 420, 122), '#7a4a20').p(blok(40, 404, 400, 15), '#2b1a0c');
  for (let i = 0; i < 3; i++) { hout(33 + i * 104, 300, 101, 102); greep(i === 1 ? 145 : i ? 249 : 118, 312); }
  for (let i = 0; i < 3; i++) { hout(345, 300 + i * 34, 102, 32); p.p(blok(378, 312 + i * 34, 36, 6, 3), '#77858f'); }
});

/** A car wheel that faces the right, five nuts round its hub. */
const autowiel = teken('wiel-met-moeren', (p) => {
  p.grond(170, 418, 150, 14);
  p.p('M62 60C20 60 6 150 6 236S20 412 62 412H170V60Z', p.lin(6, 0, 170, 0, [0, '#0a0d0f'], [0.5, '#2f383e'], [1, '#14181b']));
  for (let i = 0; i < 13; i++) { const y = 74 + i * 26.5; const d = 34 * Math.sqrt(Math.max(0, 1 - ((y - 236) / 176) ** 2)); p.l(`M${64 - d} ${y}L${108 - d} ${y + 6}`, '#000000', 5, { o: 0.7 }); }
  p.e(170, 236, 90, 176, p.lin(90, 80, 250, 400, [0, '#4a555c'], [0.5, '#22292e'], [1, '#0a0d0f'])).e(170, 236, 78, 154, 'none', { stroke: '#59646c', sw: 2 }).e(172, 236, 62, 124, p.lin(110, 120, 230, 350, [0, '#f4f7f8'], [0.6, '#8b98a1'], [1, '#4a555c'])).e(174, 236, 55, 112, '#22292e');
  const P = (a: number, r: number): [number, number] => [174 + Math.cos(a) * r * 0.5, 236 + Math.sin(a) * r];
  for (let i = 0; i < 5; i++) { const a = -0.25 + i * 1.2566; const [q, w, e, r] = [P(a - 0.3, 34), P(a - 0.2, 114), P(a + 0.2, 114), P(a + 0.3, 34)]; p.p(`M${q}L${w}L${e}L${r}Z`, '#59646c', { t: 'translate(-4 4)' }).p(`M${q}L${w}L${e}L${r}Z`, p.lin(120, 130, 230, 340, [0, '#ffffff'], [0.55, '#b7c4cb'], [1, '#77858f'])); }
  p.e(174, 236, 30, 58, p.lin(150, 180, 200, 290, [0, '#ffffff'], [1, '#8b98a1'])).e(176, 236, 9, 18, '#59646c');
  for (let i = 0; i < 5; i++) { const [x, y] = P(-0.25 + i * 1.2566 + 0.63, 42); p.e(x, y, 7.5, 11, '#39434a').p(`M${x - 5} ${y - 6}L${x + 1} ${y - 9}L${x + 6} ${y - 4}V${y + 5}L${x} ${y + 9}L${x - 5} ${y + 5}Z`, '#cfd9df'); }
});
/** The impact wrench: the socket at (0, 0), the body to the right, the grip down. */
const slagsleutel = teken('slagsleutel', (p) => {
  p.p(blok(0, -14, 34, 28, 4), p.lin(0, -14, 0, 14, [0, '#eef2f4'], [0.4, '#8b98a1'], [1, '#39434a'])).p(blok(34, -9, 16, 18), '#aab5bc').e(1, 0, 5, 13, '#59646c');
  p.p('M50 -18L84 -30H100V32H84L50 18Z', p.lin(0, -30, 0, 32, [0, '#66747c'], [0.35, '#2b343a'], [1, '#0a0d0f'])).l('M62 -20V20M74 -25V25', '#77858f', 2, { o: 0.6 });
  p.p('M150 24L176 24C186 60 196 92 204 122H158C150 90 144 60 140 34Z', p.lin(146, 0, 200, 0, [0, '#4a555c'], [0.5, '#22292e'], [1, '#0a0d0f']));
  p.p('M96 -34H196C220 -34 230 -16 230 2S220 36 196 36H96Z', p.lin(0, -34, 0, 36, [0, '#f0705f'], [0.3, '#d23a2c'], [1, '#7d1b15'])).p('M206 -33C224 -30 230 -14 230 2S224 32 206 35Z', '#22292e').l('M213 -18H226M213 -6H229M213 6H229M213 18H226', '#59646c', 3).l('M106 -25H190', '#ffffff', 5, { o: 0.45 }).p(blok(116, -10, 66, 22, 4), '#f4f7f8', { o: 0.95 }).l('M124 1H172', '#c9372c', 6);
  p.p('M136 36C128 50 130 62 140 72L148 68C142 58 142 50 148 38Z', '#c9372c');
  p.p(blok(140, 120, 92, 40, 7), p.lin(0, 120, 0, 160, [0, '#4a555c'], [1, '#0a0d0f'])).p(blok(140, 120, 92, 9, 3), '#c9372c');
});
export const slagmoersleutel = () => (
  <g strokeLinejoin="round">
    {autowiel()}
    <Move kind="from" dx={22}>
      <g transform="translate(49.4 49.6) scale(1)">
        {slagsleutel()}
        <Hand pose="fist" x={44} y={18.5} rotate={-78} scale={0.7} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
      </g>
    </Move>
  </g>
);

/** What a knock did to the van: the panel pushed in, the paint scraped off, the headlamp broken. */
const kras = teken('schade', (p) => {
  const deuk = 'M88 262C100 240 140 232 172 240C196 246 204 262 196 280C186 300 150 312 118 304C92 298 80 280 88 262Z';
  p.p(deuk, p.lin(90, 240, 190, 306, [0, '#4a555c'], [0.45, '#8b98a1'], [0.8, '#e6ecee'], [1, '#ffffff'])).p('M92 264C108 244 146 236 176 246C150 246 128 256 116 270C108 280 104 290 104 298C92 290 86 276 92 264Z', '#2b343a', { o: 0.7 });
  p.l('M120 306C152 312 188 300 198 278', '#ffffff', 5);
  p.l('M104 262L150 256L166 257M112 276L160 268L196 269M178 262L212 260M96 290L140 284', '#39434a', 2, { o: 0.8 });
});
const scherven = teken('scherven', (p) => {
  // The lamp: a dark hole with cracks, its glass on the ground; the bumper hangs loose
  p.p('M318 296L352 306L356 326L340 330L322 316Z', '#14181b').l('M322 300L344 326M336 302L330 322M350 308L334 322', '#dfeef5', 2.4).p('M330 306L338 310L336 318Z', '#cfe5ee');
  for (const [x, y, a] of [[336, 420, 0], [362, 432, 40], [312, 434, 80], [386, 424, 120], [352, 446, 10]]) p.p('M0 0L13 -5L10 5Z', p.lin(0, -5, 13, 5, [0, '#ffffff'], [1, '#8fb3c4']), { t: `translate(${x} ${y}) rotate(${a})`, stroke: '#59788a', sw: 1 });
});
export const schade = (wagen: JSX.Element, teken: JSX.Element) => <g>{wagen}{kras()}{scherven()}{teken}</g>;

/** The air screwdriver stands straight on its screw, a hand round the grip, the hose out of the top. */
const plaatdeel = teken('plaatdeel', (p) => {
  p.grond(262, 424, 190, 14).p('M110 356H400L444 326H154Z', p.lin(110, 326, 444, 356, [0, '#eef2f4'], [1, '#aab5bc'])).p(blok(110, 356, 290, 56), p.lin(0, 356, 0, 412, [0, '#8b98a1'], [1, '#59646c'])).p('M400 356L444 326V380L400 412Z', '#4a555c');
  p.e(272, 341, 15, 6, '#14181b'); for (const x of [180, 364]) p.e(x, 341, 19, 7, '#77858f').e(x, 339, 18, 6.6, p.lin(x - 18, 0, x + 18, 0, [0, '#ffffff'], [1, '#8b98a1'])).l(`M${x - 8} 339H${x + 8}M${x} 336V342`, '#39434a', 3);
});
const schroefje = teken('schroefje', (p) => {
  p.p('M263 320H281V341Q272 346 263 341Z', p.lin(263, 0, 281, 0, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#4a555c'])).l('M263 326L281 330M263 334L281 338', '#59646c', 2.4);
  p.p('M252 310Q272 304 292 310L282 322H262Z', p.lin(252, 0, 292, 0, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#59646c'])).e(272, 310, 20, 6, '#dfe6e9').e(272, 310, 7, 2.4, '#22292e');
});
export const schroefmachine = (tool: JSX.Element) => (
  <g strokeLinejoin="round">
    {plaatdeel()}
    <Move kind="from" dy={-12}>{schroefje()}</Move>
    <Move kind="from" dy={-12}>
      <path d="M68 12C67 -2 78 2 84 -8" fill="none" stroke={PAL.greenShade} strokeWidth="5" /><path d="M67 12C66 -2 77 2 83 -8" fill="none" stroke={PAL.green} strokeWidth="2.6" />
      <g transform="translate(68 41) rotate(90) scale(.76)">{tool}</g>
      <Hand pose="fist" x={43} y={41} rotate={82} scale={0.66} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
    </Move>
  </g>
);

/** Two hands lift a shovel with broken bricks out of the heap. */
const S = 0.66;
const schepblad = teken('puinschepblad', (p) => {
  p.p('M22 252L148 228V254Q90 288 26 290Z', p.lin(20, 230, 60, 290, [0, '#aab5bc'], [1, '#39434a']));
  for (const [x, y, a, c] of [[52, 226, -14, '#b9583a'], [100, 214, 12, '#c0623f'], [78, 200, 34, '#b3b2ab']] as const) p.p('M-24 -14L16 -18L26 -8L22 16L-20 18Z', p.lin(-20, -16, 20, 18, [0, tint(c, 0.35)], [1, tint(c, -0.35)]), { t: `translate(${x} ${y}) rotate(${a})` }).p('M16 -18L26 -8L22 16L14 8Z', tint(c, -0.5), { t: `translate(${x} ${y}) rotate(${a})` });
});
export const puinruimen = (hoop: JSX.Element) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <g transform="translate(-4 30) scale(.72)">{hoop}</g>
    <g transform="translate(5 -15) rotate(-27 60 60)">
      <rect x="34" y="57.6" width="74" height="4.8" rx="1" fill={PAL.wood} />
      <path d="M106 60L115 53V67Z" fill="none" stroke={PAL.slate} strokeWidth="3.4" />
      {schepblad()}
      {[64, 96].map((x) => <Hand key={x} pose="grip" x={x} y={60 - GRIP[1] * S} scale={S} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={123} />)}
    </g>
  </g>
);

/** The same pipe twice: it leaks over the floor; then it has a clamp round it and the floor is dry. */
const leiding = (p: Teken, x: number, heel: boolean) => p.g(`translate(${x} 0)`, () => {
  p.p(blok(0, 96, 206, 290, 10), p.lin(0, 96, 0, 386, [0, '#f4f7f8'], [1, '#d3dce1'])).p('M0 330H206V376Q206 386 196 386H10Q0 386 0 376Z', p.lin(0, 330, 0, 386, [0, '#b7c4cb'], [1, '#8b98a1']));
  p.p(blok(0, 156, 206, 48), p.lin(0, 156, 0, 204, [0, '#8a5a30'], [0.25, '#f0b684'], [0.55, '#c47a42'], [1, '#6b3a18']));
  if (heel) p.p(blok(70, 146, 66, 68, 6), p.lin(0, 146, 0, 214, [0, '#8b98a1'], [0.25, '#ffffff'], [0.6, '#aab5bc'], [1, '#4a555c'])).l('M84 150V210M122 150V210', '#59646c', 3).p(blok(92, 134, 22, 16, 3), '#59646c').e(103, 134, 13, 6, '#8b98a1');
  else {
    p.p('M92 180L104 170L112 182L124 176L116 194L102 200Z', '#14181b').p('M100 196C92 232 96 270 88 326H126C120 270 122 232 114 194Z', p.lin(90, 0, 124, 0, [0, '#7cc4e8'], [0.4, '#e3f5ff'], [1, '#2a8fd6']), { o: 0.9 });
    p.p('M112 180C140 184 158 214 160 246C146 222 130 206 108 198ZM98 186C72 194 58 220 56 248C70 226 82 212 100 200Z', '#7cc4e8', { o: 0.85 }).e(104, 346, 84, 17, p.lin(30, 330, 180, 362, [0, '#a9dcf5'], [1, '#2a8fd6'])).e(98, 342, 40, 5, '#e3f5ff', { o: 0.9 });
  }
});
const oplossing = teken('oplossen', (p) => { leiding(p, 20, false); leiding(p, 254, true); p.p('M206 262H244V246L276 274L244 302V286H206Z', '#ffffff', { stroke: '#ffffff', sw: 12 }).p('M206 262H244V246L276 274L244 302V286H206Z', p.lin(0, 246, 0, 302, [0, '#4aa8e8'], [1, '#1c6aa8'])); });
export const oplossen = () => <g>{oplossing()}<Tick x={92} y={20} r={12} color={PAL.ok} shade={PAL.okShade} /></g>;

/** The boss gives him the sheet with the work, in front of the company's hall. */
const werkblad = teken('werkblad', (p) => p.g('translate(256 252) rotate(-6)', () => {
  p.p(blok(-32, -44, 64, 86, 3), p.lin(-32, -44, 32, 42, [0, '#ffffff'], [1, '#dbe3e7']), { stroke: '#8b98a1', sw: 2 }).l('M-22 -32H12', '#1f3550', 6);
  for (const y of [-14, 4, 22]) p.p(blok(-22, y - 5, 10, 10, 1), '#ffffff', { stroke: '#2a8fd6', sw: 2.4 }).l(`M-6 ${y}H22`, '#8b98a1', 4);
}));
export const opdracht = (hal: JSX.Element) => (
  <g>
    <g transform="translate(26 -6) scale(.78)">{hal}</g>
    <Ground cx={64} cy={113} rx={54} ry={4} />
    <Figure who="henk" x={36} y={113} s={0.92} step={0.15} expr="pleased" near={[[14, -57], [25, -55]]} />
    {werkblad()}
    <Figure who="bram" x={96} y={113} s={0.92} step={0.15} left expr="pleased" gaze={[1, 0.4]} near={[[13, -56], [28, -52]]} />
  </g>
);

/** A dripping tap over a basin: a hand turns the nut under it with a pair of pliers. */
const kraanlek = teken('kraanlek', (p) => {
  p.p(blok(20, 340, 440, 26, 5), p.lin(0, 340, 0, 366, [0, '#ffffff'], [1, '#c4d0d6'])).p('M196 340H430C426 402 384 422 312 422S200 402 196 340Z', p.lin(196, 340, 430, 422, [0, '#ffffff'], [0.5, '#e4eaed'], [1, '#a3b1b9'])).p('M206 341H420L408 354H218Z', '#8b98a1');
  // The swan neck, the body with its lever, the nut on the basin
  const d = 'M136 178V120C136 40 312 40 312 124V164'; p.l(d, '#59646c', 38).l(d, '#c4ced4', 30).l(d, '#ffffff', 9, { t: 'translate(-6 -4)' }).p(blok(292, 158, 40, 20, 4), p.lin(292, 0, 332, 0, [0, '#ffffff'], [0.5, '#aab5bc'], [1, '#59646c']));
  p.p(blok(110, 164, 54, 124, 7), p.lin(110, 0, 164, 0, [0, '#8b98a1'], [0.3, '#ffffff'], [0.6, '#c4ced4'], [1, '#59646c'])).p('M160 200L214 182L220 194L164 218Z', p.lin(160, 186, 168, 216, [0, '#ffffff'], [1, '#77858f'])).e(137, 164, 27, 7, '#eef2f4');
  p.p('M98 288H176L186 300V324L176 338H98L88 324V300Z', p.lin(88, 0, 186, 0, [0, '#8b98a1'], [0.3, '#f4f7f8'], [0.6, '#aab5bc'], [1, '#4a555c'])).l('M118 289V337M156 289V337', '#59646c', 3);
  for (const [y, s] of [[184, 0.8], [252, 1.15]] as const) p.p('M0 0C10 16 16 24 16 34A16 16 0 0 1 -16 34C-16 24 -10 16 0 0Z', p.lin(-14, 0, 14, 46, [0, '#bfe6fa'], [1, '#1c78ba']), { t: `translate(312 ${y}) scale(${s})` });
});
/** The spanner lies flat round the nut: its near jaw goes in front of it. */
const kraansleutel = teken('kraansleutel', (p) => {
  const staal = p.lin(0, 296, 0, 340, [0, '#ffffff'], [0.4, '#aab5bc'], [1, '#4a555c']);
  p.p('M-40 322L112 302L118 322L-38 346Z', '#22292e', { t: 'translate(2 7)' }).p('M-40 322L112 302L118 322L-38 346Z', staal).l('M-20 334L96 316', '#59646c', 3, { o: 0.7 });
  p.p('M104 300C120 294 136 296 146 302L148 318C176 326 222 324 250 312L268 318C250 342 176 348 136 336C112 330 98 316 104 300Z', '#22292e', { t: 'translate(0 7)' }).p('M104 300C120 294 136 296 146 302L148 318C176 326 222 324 250 312L268 318C250 342 176 348 136 336C112 330 98 316 104 300Z', staal);
});
export const reparatie = () => (
  <g>
    <g transform="translate(14 0)">{kraanlek()}</g>
    {kraansleutel()}
    <Hand pose="fist" x={19} y={98} rotate={-14} scale={0.8} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={50} />
  </g>
);

/** A shelter outside with a bench and an ash post; the smoker stands by it. */
const rookhok = teken('rookhok', (p) => {
  p.p('M16 414H464L440 436H-4Z', p.lin(0, 414, 0, 436, [0, '#b7c4cb'], [1, '#8b98a1']));
  // Glass walls in a steel frame, the roof with its front edge
  p.p(blok(60, 96, 330, 316), p.lin(60, 96, 390, 412, [0, '#dff0f7', 0.95], [0.5, '#b9dbe8', 0.75], [1, '#8fbccd', 0.85])).p('M100 96L74 412H120L166 96ZM270 96L230 412H250L292 96Z', '#ffffff', { o: 0.35 });
  for (const x of [54, 218, 384]) p.p(blok(x, 92, 11, 324, 2), p.lin(x, 0, x + 11, 0, [0, '#8b98a1'], [0.4, '#4a555c'], [1, '#20282e']));
  p.p('M28 70H424L444 92H8Z', p.lin(0, 70, 0, 92, [0, '#8b98a1'], [1, '#66747c'])).p(blok(8, 92, 436, 17, 2), p.lin(0, 92, 0, 109, [0, '#4a555c'], [1, '#20282e']));
  // The bench: slats of the back, the seat with its front edge, steel feet
  for (const x of [92, 186]) p.p(`M${x} 270H${x + 9}V414H${x}Z`, '#39434a');
  for (const y of [262, 286]) p.p(blok(74, y, 142, 17, 3), p.lin(0, y, 0, y + 17, [0, '#d9a867'], [1, '#94622f']));
  p.p('M78 326H212L222 346H66Z', p.lin(0, 326, 0, 346, [0, '#e4bd88'], [1, '#c08a4e'])).l('M73 336H217', '#8a5a30', 2.4).p(blok(66, 346, 156, 11, 2), '#8a5a30');
  // The ash post: a steel pillar with a slot and a bowl of sand
  p.e(390, 424, 40, 8, '#20282e', { o: 0.35 }).p(blok(364, 284, 48, 142, 4), p.lin(364, 0, 412, 0, [0, '#8b98a1'], [0.3, '#f4f7f8'], [0.6, '#aab5bc'], [1, '#4a555c'])).e(388, 284, 32, 9, '#59646c').e(388, 282, 27, 7, '#d8c39a').l('M380 280L386 270M396 282L400 273', '#ffffff', 5).l('M385 272L386 270M399 275L400 273', '#d98a4a', 5);
});
const peuk = teken('peuk', (p) => p.g('translate(66 14) rotate(-8 290 156)', () => p.l('M284 158L300 156', '#c49050', 6, { cap: 'butt' }).l('M300 156L326 152', '#ffffff', 6, { cap: 'butt' }).l('M326 152L331 151', '#e0533f', 6, { cap: 'butt' })));
export const rookplek = () => (
  <g>
    {rookhok()}
    <Figure who="stranger" trui={JAS} x={64} y={108} s={0.94} step={0.12} expr="neutral" gaze={[1, 0.2]} near={[[15, -58], [25, -66]]} />
    {peuk()}
    <Move kind="rise" dy={12}><path d="M100 36Q96 31 101 27T100 17" fill="none" stroke={PAL.mist} strokeWidth="3" strokeLinecap="round" /></Move>
  </g>
);
