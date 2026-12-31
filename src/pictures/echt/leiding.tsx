import { mengkraan } from './negentiende';
import { Arrow } from '../kitMeer';
import { Move, PAL, r1 } from '../kit';
import { doos } from './doos';
import { bovenop, kijk, voor, zij } from './ruimte';
import { at, blok, rond, teken, tint } from './teken';
import { Film } from '../film';
import { zacht } from '../gang';

/** A blocked sink, a mug that cools, a label printer, a hole in the ground (25 December 2026). */

/* ---- The blocked sink: the water stands in it, the clog sits in the pipe ---- */

const gootsteen = teken('verstopt', (p) => {
  const buis = (d: string, w: number) => p.l(d, '#59656d', w).l(d, '#a9b5bc', w - 7).l(d, '#e9eef0', w * 0.2, { t: 'translate(-6 -5)', o: 0.9 });
  // The pipe with its bend, cut open where the clog is
  buis('M226 268V356C226 440 330 440 330 356V338H452', 46);
  p.l('M226 318V356C226 440 330 440 330 380', '#4b7f9b', 24, { cap: 'butt' });
  p.p('M206 330H246V362C250 392 270 408 292 408V430C246 434 206 404 206 362Z', p.rad(226, 366, 70, 70, [0, '#8a5a2e'], [1, '#3a2210']));
  p.l('M212 344C226 336 234 352 244 346M214 370C230 362 236 380 250 374M232 396C246 390 252 404 268 402', '#c08a52', 4, { o: 0.8 });
  p.p('M200 290H252V310H200Z', p.buis('#8d99a1', 200, 0, 252, 0)).p('M356 312H376V364H356Z', p.buis('#8d99a1', 0, 312, 0, 364));
  // The basin: its round body, the rim, the water up to the rim
  p.p('M34 148C44 236 124 276 226 278C328 276 408 236 418 148Z', p.lin(34, 0, 418, 0, [0, '#f4f7f8'], [0.4, '#ffffff'], [1, '#97a5ad'])).p('M80 214C130 262 330 262 374 212C336 262 280 278 226 278S112 262 80 214Z', '#8b99a1', { o: 0.35 });
  p.e(226, 146, 200, 58, '#7b8a93').e(226, 141, 200, 58, p.lin(26, 90, 420, 200, [0, '#ffffff'], [1, '#cfd8dc'])).e(226, 143, 176, 46, '#8b9aa3');
});
const gootwater = teken('gootwater', (p) => {
  p.e(226, 146, 174, 43, p.lin(60, 110, 380, 190, [0, '#8fb3bd'], [0.5, '#6d8f94'], [1, '#48686e'])).l('M92 138C140 118 200 112 262 114M280 176C320 172 348 164 366 154', '#e3f1f4', 5, { o: 0.8 });
  for (const [x, y, s] of [[170, 156, 10], [196, 166, 6], [152, 168, 5], [288, 140, 8], [306, 148, 5]]) p.e(x, y, s, s * 0.5, '#dfeef0', { o: 0.85 });
});
const gootkraan = teken('gootkraan', (p) => {
  // The tap behind it
  mengkraan(p);
});
/** The clog holds: the water in the basin does not go down, it comes up. */
export const verstopt = () => (
  <>
    {gootsteen()}
    <clipPath id="gootsteen"><ellipse cx="56.500" cy="36.200" rx="44" ry="11.600" /></clipPath>
    <Film ms={4000} draw={(t) => {
      const u = 1 - zacht(t, 0.06, 0.94);
      return <g clipPath="url(#gootsteen)"><g transform={`translate(56.500 ${r1(36.500 + 9 * u)}) scale(${(1 - 0.36 * u).toFixed(3)} ${(1 - 0.3 * u).toFixed(3)}) translate(-56.500 -36.500)`}>{gootwater()}</g></g>;
    }} />
    {gootkraan()}
  </>
);

/* ---- Cooling down ---- */

export const Mok = teken('warme-mok', (p) => {
  p.grond(156, 420, 128, 16, 0.42);
  p.l('M250 250C330 236 334 356 246 356', '#1f4f7d', 26).l('M250 248C322 238 326 348 246 352', '#5f9ccf', 7, { o: 0.8 });
  p.p('M50 218L64 394Q68 416 154 418Q240 416 244 394L258 218Z', p.buis('#2f74ae', 50, 0, 258, 0));
  p.e(154, 218, 104, 27, p.lin(50, 0, 258, 0, [0, '#8fc0e6'], [1, '#1f4f7d'])).e(154, 220, 94, 22, '#173d61').e(154, 226, 88, 17, p.rad(130, 220, 90, 22, [0, '#8a5530'], [1, '#3a1f0c'])).l('M94 222C120 214 160 212 190 216', '#c79468', 4, { o: 0.7 });
});
const thermo = teken('koelthermometer', (p) => {
  p.p(blok(310, 40, 56, 312, 28), '#7b8a93', { t: 'translate(3 3)' }).e(338, 370, 44, 44, '#7b8a93', { t: 'translate(3 3)' });
  p.p(blok(310, 40, 56, 312, 28), p.lin(310, 0, 366, 0, [0, '#e3eaed'], [0.35, '#ffffff'], [1, '#b4c0c6'])).e(338, 370, 44, 44, p.rad(326, 356, 52, 52, [0, '#8fd0f0'], [0.5, '#2b86c5'], [1, '#12486f']));
  p.p(blok(328, 62, 20, 286, 10), '#c9d3d8').p(blok(328, 252, 20, 100), p.lin(328, 0, 348, 0, [0, '#6db7e6'], [1, '#1f6ea6']));
  for (let y = 80; y < 330; y += 25) p.l(`M352 ${y}H${y % 50 ? 362 : 372}`, '#39434a', 4);
  p.e(322, 354, 9, 12, '#ffffff', { o: 0.8 });
});
const rood = teken('koelwarm', (p) => p.p(blok(328, 96, 20, 160, 10), p.lin(328, 0, 348, 0, [0, '#e88378'], [1, '#b03a30']), { o: 0.4 }));
export const afkoelen = () => (
  <g>
    {Mok()}
    <Film ms={4200} draw={(t) => {
      const s = 1 - 0.35 * zacht(t, 0, 0.9);
      return <path d="M30 46Q24 39 30 32Q36 25 30 18M46 44Q42 39 46 34Q50 29 46 25" fill="none" stroke="#a9b3b9" strokeWidth={r1(5 * s + 0.75)} strokeLinecap="round" opacity={r1(1.2 * s)} transform={`translate(${r1(1.500 * Math.sin(t * Math.PI * 8))} 0)`} />;
    }} />
    {thermo()}
    {rood()}
    {/* The coffee cools down: the red column sinks to the blue */}
    <Film ms={4200} draw={(t) => <rect x="82" y={r1(24 + 39 * zacht(t, 0.06, 0.94))} width="5" height={r1(39.500 * (1 - zacht(t, 0.06, 0.94)))} rx="1" fill="#d8453a" />} />
    <Arrow from={[107, 26]} to={[107, 74]} color={PAL.sky} width={6} head={11} />
  </g>
);

/* ---- The label printer ---- */

const PR = kijk(230, 250, 230, { hoek: 34, neer: 16, ver: 1700 }, [96, 440, 372]);
const kast = teken('labelprinter', (p) => {
  const [mx, my] = PR(115, 125, 0);
  p.grond(mx, my + 6, 210, 50, 0.42);
  doos(p, PR, 0, 0, 0, 230, 250, 120, '#4d5860', false);
  doos(p, PR, 0, 0, 122, 230, 250, 96, '#aeb9bf', false);
  p.op(zij(PR, 218, 0), () => {
    p.p(blok(18, 16, 128, 66, 8), '#d9e8ee', { o: 0.75 }).e(82, 49, 28, 28, '#ffffff').e(82, 49, 9, 9, '#59656d').p(blok(18, 16, 128, 66, 8), 'none', { stroke: '#59656d', sw: 4 });
  });
  p.op(voor(PR, 218, 230), () => {
    p.p(blok(24, 18, 118, 58, 6), '#1b2227').p(blok(31, 25, 104, 44, 3), p.lin(31, 25, 135, 69, [0, '#bfe6f5'], [1, '#3f86a8'])).l('M42 38H104M42 52H84', '#1d4d66', 6);
    p.e(186, 32, 15, 15, '#4bb563').e(186, 66, 15, 15, '#e0ab23');
    p.p(blok(20, 122, 210, 30, 5), '#0f1316');
  });
});
const strook = teken('labelstrook', (p) => {
  const q = (u: number, v: number): [number, number] => PR(230 + v, 34 + u, Math.max(4, 82 - v * 0.2 - (v * v) / 420));
  const n = 8;
  const rand = (u: number) => Array.from({ length: n + 1 }, (_, i) => at(q(u, (150 * i) / n)));
  p.p(`M${rand(0).join('L')}L${rand(180).reverse().join('L')}Z`, p.lin(...q(90, 0), ...q(90, 150), [0, '#c9d1d5'], [0.4, '#ffffff'], [1, '#e3e8ea']), { stroke: '#8b979f', sw: 2 });
  p.op(q, () => {
    p.p(blok(16, 24, 148, 104, 5), '#ffffff', { stroke: '#a9b5bc', sw: 1.6 });
    for (let i = 0; i < 17; i++) p.l(`M${26 + i * 7.6} 34V80`, '#1b2125', i % 3 ? 2.4 : 5, { cap: 'butt' });
    p.l('M28 96H112M28 112H88', '#59656d', 6);
  });
});
export const printer = () => (
  <g transform="translate(-14 4) scale(.94)">
    {kast()}
    <Move kind="from" dx={-14} dy={-8}>{strook()}</Move>
  </g>
);

/* ---- The hole in the ground ---- */

const GR = kijk(420, 300, 130, { hoek: 26, neer: 24, ver: 1900 }, [6, 474, 440]);
const grond = teken('gat', (p) => {
  const aarde = '#8a5a30';
  doos(p, GR, 0, 0, 0, 420, 300, 118, aarde, false);
  for (let i = 0; i < 26; i++) {
    const [x, z] = [16 + ((i * 149) % 390), 16 + ((i * 67) % 88)];
    p.op(zij(GR, 118, 0), () => p.e(x, z, 5 + (i % 4), 4 + (i % 3), i % 2 ? '#5e3a1a' : '#b5834f', { o: 0.75 }));
  }
  const T = bovenop(GR, 120);
  p.op(T, () => p.p(blok(0, 0, 420, 300, 6), p.lin(0, 0, 420, 300, [0, '#8cc05a'], [1, '#4f8a35'])));
  p.op(zij(GR, 120, 0), () => { for (let x = 0; x < 418; x += 14) p.p(`M${x} 0H${x + 14}L${x + 9} ${12 + ((x * 7) % 11)}L${x + 3} ${7 + ((x * 5) % 9)}Z`, '#5f9a3c'); });
  // The hole: its earth wall goes down into the dark
  p.p(rond(T, 186, 130, 134, 96, 40), '#6b4320');
  const [a, b] = [GR(186, 226, 120), GR(186, 40, 120)];
  p.v(rond(T, 186, 130, 124, 88, 40), p.lin(0, a[1], 0, b[1], [0, '#7a4e28'], [0.45, '#3a2210'], [1, '#0d0805']), () => {
    for (let i = 0; i < 14; i++) { const [x, y] = GR(80 + ((i * 53) % 220), 200 - (i % 3) * 14, 104 - (i % 4) * 12); p.e(x, y, 6, 4, i % 2 ? '#a5713e' : '#4d2f14', { o: 0.8 }); }
  });
  // The heap of earth, the spade in it
  const [hx, hy] = GR(350, 236, 120);
  p.l(`M${hx + 4} ${hy - 40}L${hx + 34} ${hy - 190}`, '#6e4418', 15).l(`M${hx + 2} ${hy - 40}L${hx + 32} ${hy - 190}`, '#d9a868', 6).l(`M${hx + 12} ${hy - 196}L${hx + 58} ${hy - 188}`, '#2b343a', 15);
  p.p(`M${hx - 84} ${hy + 18}C${hx - 62} ${hy - 28} ${hx - 24} ${hy - 62} ${hx + 4} ${hy - 62}C${hx + 38} ${hy - 58} ${hx + 60} ${hy - 20} ${hx + 78} ${hy + 14}C${hx + 40} ${hy + 38} ${hx - 50} ${hy + 40} ${hx - 84} ${hy + 18}Z`, p.lin(hx - 60, hy - 60, hx + 60, hy + 34, [0, tint(aarde, 0.35)], [0.5, aarde], [1, tint(aarde, -0.5)]));
  for (let i = 0; i < 18; i++) p.e(hx - 52 + ((i * 37) % 108), hy - 16 + ((i * 19) % 40), 6, 4.4, i % 2 ? '#b5834f' : '#5e3a1a', { o: 0.8 });
});
export const gat = () => (
  <g>
    {grond()}
    <Arrow from={[44, 12]} to={[44, 62]} color={PAL.sky} width={7} head={12} />
  </g>
);
