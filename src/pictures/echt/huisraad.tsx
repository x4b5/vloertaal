import { Arrow } from '../kitMeer';
import { HandRug } from '../handrug';
import { Hand, Move, PAL, SKIN } from '../kit';
import { doos } from './doos';
import { varken } from './dieren';
import { vis, vlees } from './eten';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { at, blok, rond, teken, tint, type Teken } from './teken';
import { bovenstuk } from './textiel';
import { Auto, autoKijk } from './voertuigen';

/** Books, a set table, blankets, salt, teeth, a cable, meat and fish on the board (25 December 2026). */

const HOUT = '#c98d4e';

/* ---- Thick, thin, small ---- */

/** A closed book lying down, its cut pages to us; `h` is how thick it is. */
function boek(p: Teken, r: Plek, h: number, kleur: string, z = 0): void {
  const [l, b, k] = [300, 220, Math.min(9, h * 0.16)];
  doos(p, r, 0, 0, z, l, b, k, kleur, false);
  doos(p, r, 6, 7, z + k, l - 14, b - 14, h - 2 * k, '#f3ecdc', false);
  const n = Math.max(2, Math.round(h / 7));
  p.op(zij(r, z + h - k, 7), () => {
    for (let i = 1; i < n; i++) p.l(`M8 ${((h - 2 * k) * i) / n}H${l - 9}`, '#b9ab8c', 1.4, { o: 0.75 });
  });
  p.op(voor(r, z + h - k, l - 8), () => {
    for (let i = 1; i < n; i++) p.l(`M8 ${((h - 2 * k) * i) / n}H${b - 9}`, '#8f8264', 1.4, { o: 0.75 });
  });
  doos(p, r, 0, 0, z + h - k, l, b, k, kleur, false);
  p.op(bovenop(r, z + h), () => p.p(blok(20, 20, l - 40, b - 40, 6), 'none', { stroke: tint(kleur, 0.65), sw: 4 }).p(blok(76, 78, 150, 26, 4), '#f3e3b4').p(blok(102, 122, 98, 14, 4), '#f3e3b4', { o: 0.85 }));
}
const maatpijl = (naar: 'uit' | 'in', y0: number, y1: number) => (
  <path
    d={naar === 'uit' ? `M109 ${y0 + 1}V${y1 - 1}M103 ${y0 + 7}L109 ${y0}L115 ${y0 + 7}M103 ${y1 - 7}L109 ${y1}L115 ${y1 - 7}` : `M109 ${y0 - 22}V${y0 - 2}M103 ${y0 - 8}L109 ${y0 - 1}L115 ${y0 - 8}M109 ${y1 + 22}V${y1 + 2}M103 ${y1 + 8}L109 ${y1 + 1}L115 ${y1 + 8}`}
    fill="none" stroke={PAL.sky} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round"
  />
);
const BR = kijk(300, 220, 170, { hoek: 34, neer: 20, ver: 1700 }, [8, 424, 420]);
const boekArt = (id: string, h: number, kleur: string) => teken(id, (p) => {
  const [mx, my] = BR(150, 110, 0);
  p.grond(mx, my + 8, 210, 62, 0.42);
  boek(p, BR, h, kleur);
});
const dikBoek = boekArt('dik-boek', 150, '#b3322a');
const dunBoek = boekArt('dun-boek', 20, '#2b6ca3');
export const dik = () => <g>{dikBoek()}{maatpijl('uit', 46, 92)}</g>;
export const dun = () => <g>{dunBoek()}{maatpijl('in', 73, 82)}</g>;
const groot = teken('grote-doos', (p) => {
  const r = kijk(230, 190, 270, { hoek: 34, neer: 13, ver: 1700 }, [168, 474, 424]);
  const [mx, my] = r(115, 95, 0);
  p.grond(mx, my + 6, 168, 36, 0.4);
  doos(p, r, 0, 0, 0, 230, 190, 270);
});
const kleintje = teken('kleine-doos', (p) => {
  const r = kijk(74, 62, 66, { hoek: 34, neer: 13, ver: 1700 }, [26, 134, 420]);
  const [mx, my] = r(37, 31, 0);
  p.grond(mx, my + 5, 66, 14, 0.4);
  doos(p, r, 0, 0, 0, 74, 62, 66, '#e8702a');
});
export const klein = () => (
  <g>
    {groot()}
    {kleintje()}
    <Arrow from={[20, 46]} to={[20, 78]} color={PAL.sky} width={6.4} head={11} />
  </g>
);

/* ---- A dirty shirt ---- */

export const vuil = teken('vuil-shirt', (p) => p.g('translate(0 -6)', () => bovenstuk(p, {
  c: '#d9dfe2',
  mouw: 'kort',
  op: (q) => {
    const vlek = (d: string) => q.p(d, '#5a3a1c', { o: 0.9 }).p(d, 'none', { stroke: '#8a6238', sw: 7, o: 0.45 });
    vlek('M176 170C196 146 226 158 236 172C262 160 280 186 266 206C284 226 262 250 240 242C226 262 192 256 190 236C164 236 156 206 172 196C164 188 168 178 176 170Z');
    vlek('M250 306C272 290 300 298 304 318C324 324 322 352 300 356C288 374 258 368 256 348C238 342 236 316 250 306Z');
    vlek('M160 320C174 312 188 322 184 336C178 350 156 346 154 334Z');
    for (const [x, y, s] of [[288, 222, 7], [206, 288, 6], [222, 300, 4], [300, 268, 5], [170, 268, 5], [240, 384, 6]]) q.e(x, y, s, s * 0.9, '#5a3a1c', { o: 0.85 });
    q.l('M196 262C206 284 204 300 212 322M286 246C292 262 288 276 294 290', '#7a5530', 5, { o: 0.5 });
  },
})));

/* ---- The set table, folded blankets ---- */

const TR = kijk(460, 330, 30, { hoek: 9, neer: 46, ver: 1900 }, [6, 474, 426]);
export const servet = teken('servet', (p) => {
  doos(p, TR, 0, 0, 0, 460, 330, 22, HOUT, false);
  const T = bovenop(TR, 22);
  p.op(T, () => {
    for (const y of [66, 132, 198, 264]) p.l(`M0 ${y}H460`, tint(HOUT, -0.35), 2.4, { o: 0.6 });
    p.l('M20 30C140 22 300 40 440 28M20 98C160 106 280 88 440 100M20 232C160 224 300 242 440 230', tint(HOUT, -0.3), 2, { o: 0.4 });
  });
  const cirkel = (cx: number, cy: number, s: number, c: string, dz = 0) => p.p(rond(bovenop(TR, 22 + dz), cx, cy, s, s, 40), c);
  cirkel(306, 158, 122, '#7a5228', 0);
  const [a, b] = [TR(200, 260, 30), TR(410, 60, 30)];
  cirkel(300, 165, 118, '#c3ccd0', 5);
  cirkel(300, 165, 118, p.lin(a[0], a[1], b[0], b[1], [0, '#ffffff'], [1, '#dfe5e8']), 11);
  cirkel(300, 165, 108, '#2f78b4', 11.5);
  cirkel(300, 165, 102, '#fdfefe', 11.6);
  cirkel(300, 165, 76, p.lin(a[0], a[1], b[0], b[1], [0, '#ccd5da'], [1, '#ffffff']), 11.7);
  // The napkin: linen, folded in three, in the light
  doos(p, TR, 34, 24, 22, 122, 280, 7, '#d5695a', false);
  doos(p, TR, 38, 24, 29, 118, 280, 7, '#dd7466', false);
  p.op(bovenop(TR, 36), () => {
    p.p(blok(38, 24, 118, 280), p.lin(38, 24, 156, 304, [0, '#f2a598'], [0.5, '#e07c6d'], [1, '#c9584a']));
    p.l('M48 34H146V294H48Z', '#fbe3dd', 3, { dash: '7 5' }).l('M76 24V304', '#b34a3d', 3, { o: 0.45 });
    // The fork on it
    p.p('M89 280Q88 288 97 288Q106 288 105 280L101 176H93Z', '#7b878f', { t: 'translate(3 -3)' });
    p.p('M89 280Q88 288 97 288Q106 288 105 280L101 176Q114 168 114 148V92H109V142H104V90H99.5V142H94.5V90H90V142H85V92H80V148Q80 168 93 176Z', p.lin(80, 90, 114, 288, [0, '#ffffff'], [0.5, '#c3ccd2'], [1, '#97a3aa']));
  });
  // The knife on the right
  p.op(T, () => p.p('M438 60Q452 80 450 170H440Z', p.lin(438, 60, 450, 170, [0, '#ffffff'], [1, '#97a3aa'])).p(blok(438, 170, 13, 116, 6), '#39434a'));
});
export const deken = teken('dekens', (p) => {
  const r = kijk(380, 240, 250, { hoek: 30, neer: 17, ver: 1800 }, [18, 466, 424]);
  const [mx, my] = r(190, 120, 0);
  p.grond(mx, my + 8, 226, 60, 0.42);
  const laag = (z: number, h: number, c: string, ruit: boolean) => {
    // Folded double: two thicknesses with round folds on our right
    for (const k of [0, 1]) {
      const [z0, d] = [z + (h / 2) * k, h / 2];
      const S = zij(r, z0 + d, 0);
      const V = voor(r, z0 + d, 380);
      p.op(bovenop(r, z0 + d), () => p.p(blok(0, 0, 380, 240, 10), p.lin(0, 0, 380, 240, [0, tint(c, 0.35)], [1, tint(c, 0.12)])));
      p.op(V, () => p.p(`M0 0H240V${d}H0Z`, p.lin(0, 0, 0, d, [0, tint(c, 0.02)], [0.5, tint(c, -0.25)], [1, tint(c, -0.6)])));
      p.op(S, () => p.p(blok(0, 0, 380, d, d * 0.32), p.lin(0, 0, 0, d, [0, tint(c, 0.32)], [0.45, c], [1, tint(c, -0.5)])));
      if (!ruit) continue;
      p.op(S, () => { for (let x = 40; x < 380; x += 66) p.l(`M${x} 1V${d - 1}`, '#f3d28a', 11, { cap: 'butt' }).l(`M${x + 14} 1V${d - 1}`, '#c9452f', 4, { cap: 'butt' }); });
      p.op(V, () => { for (let x = 30; x < 240; x += 66) p.l(`M${x} 1V${d - 1}`, '#c9a35a', 11, { cap: 'butt' }); });
    }
    if (ruit)
      p.op(bovenop(r, z + h), () => {
        for (let x = 40; x < 380; x += 66) p.l(`M${x} 2V238`, '#f3d28a', 11, { cap: 'butt', o: 0.9 }).l(`M${x + 14} 2V238`, '#c9452f', 4, { cap: 'butt' });
        for (let y = 30; y < 240; y += 66) p.l(`M2 ${y}H378`, '#f3d28a', 11, { cap: 'butt', o: 0.75 }).l(`M2 ${y + 14}H378`, '#c9452f', 4, { cap: 'butt' });
      });
  };
  laag(0, 76, '#7f8b93', false);
  laag(78, 76, '#b5563f', false);
  laag(156, 80, '#28598a', true);
});

/* ---- Salt, a tooth, a set of teeth ---- */

export const zout = teken('zout', (p) => p.g('translate(74 0)', () => {
  p.grond(150, 430, 124, 16, 0.4);
  p.p('M34 426Q70 398 112 372Q138 354 160 372Q206 398 246 426Q146 444 34 426Z', p.lin(60, 360, 230, 440, [0, '#ffffff'], [0.5, '#dbe2e6'], [1, '#97a5ad']));
  for (let i = 0; i < 46; i++) {
    const [x, y] = [58 + ((i * 83) % 170), 392 + ((i * 29) % 38)];
    if (Math.abs(x - 144) < (y - 366) * 1.7) p.p(blok(x, y, 5, 5), i % 2 ? '#ffffff' : '#a9b5bc');
  }
  for (let i = 0; i < 34; i++) p.p(blok(Math.round(118 + ((i * 47) % 62) + Math.sin(i) * 14), 232 + ((i * 53) % 130), 6, 6), i % 3 ? '#c3cdd3' : '#8fa0aa');
  // The glass shaker, tipped, its steel cap with the holes to the pile
  p.g('translate(108 172) rotate(-52)', () => {
    p.p('M-54 0L-66 -190Q-66 -206 -50 -206H50Q66 -206 66 -190L54 0Z', p.lin(-66, 0, 66, 0, [0, '#8fbccf'], [0.25, '#e6f4fa'], [0.7, '#c3dfea'], [1, '#6f9db3']));
    p.p('M-52 -4L-62 -168L52 -14V-4Z', p.lin(-58, 0, 58, 0, [0, '#d3dade'], [0.35, '#ffffff'], [1, '#aeb9bf']));
    p.l('M-40 -186L-34 -10', '#ffffff', 8, { o: 0.75 }).p('M-54 0L-66 -190Q-66 -206 -50 -206H50Q66 -206 66 -190L54 0Z', 'none', { stroke: '#5f8ba2', sw: 3.4 });
    p.p('M-60 -14H60V26Q56 62 0 66Q-56 62 -60 26Z', p.buis('#a9b5bc', -60, 0, 60, 0)).l('M-60 2H60M-60 14H60', '#5f6c74', 2.6, { o: 0.6 });
    for (const [x, y] of [[-26, 40], [0, 46], [26, 40], [-13, 54], [13, 54]]) p.e(x, y, 5, 4, '#20272c');
  });
}));
const TAND = 'M240 84C206 62 134 58 120 122C108 186 142 222 150 282C158 342 160 416 190 420C222 420 208 316 240 314C272 316 258 420 290 420C320 416 322 342 330 282C338 222 372 186 360 122C346 58 274 62 240 84Z';
export const tand = teken('kies', (p) => {
  p.p(TAND, '#8d9aa2', { t: 'translate(5 5)' });
  p.v(TAND, p.rad(196, 140, 210, 300, [0, '#ffffff'], [0.45, '#f1f0ea'], [0.8, '#cfd0c8'], [1, '#989c98']), () => {
    p.p('M120 250C170 226 210 262 240 246C272 262 310 226 364 250V430H116Z', p.lin(0, 240, 0, 420, [0, '#ead9b0'], [1, '#c4a566']), { o: 0.75 });
    p.l('M184 96C214 124 262 126 298 96M240 116C236 132 238 146 242 156', '#a7a8a0', 5, { o: 0.6 });
    p.gloed(166, 146, 24, 52, '#ffffff', 0.95, 'rotate(14 166 146)');
    p.p('M330 90C362 130 344 200 326 270L370 260V80Z', '#7d8a92', { o: 0.25 });
  });
});
export const gebit = teken('gebit', (p) => {
  p.grond(240, 420, 170, 20, 0.35);
  const roze = (d: string, y0: number, y1: number) => p.p(d, p.lin(0, y0, 0, y1, [0, '#f0a3a0'], [0.5, '#d9706e'], [1, '#a9474a']));
  // The dark of the mouth, then each jaw in its round: front teeth big, the ones at the sides going away
  p.p('M84 196C100 160 380 160 396 196L386 330C350 372 130 372 94 330Z', '#4a1418');
  const kies = (x: number, y: number, w: number, h: number, op: 1 | -1, k: number) => {
    const d = `M${x} ${y}Q${x + w / 2} ${y - 9 * op} ${x + w} ${y}L${x + w * 0.95} ${y + h * 0.82 * op}Q${x + w * 0.9} ${y + h * op} ${x + w / 2} ${y + h * op}Q${x + w * 0.1} ${y + h * op} ${x + w * 0.05} ${y + h * 0.82 * op}Z`;
    p.p(d, p.lin(x, y, x + w, y + h * op, [0, tint('#fbfaf4', -0.02 - k)], [0.35, k > 0.2 ? '#d5d3c8' : '#ffffff'], [1, tint('#d9d7cc', -k)]), { stroke: '#a39f90', sw: 1.6 });
  };
  const w = [25, 28, 33, 30, 42, 42, 30, 33, 28, 25];
  let x = 240 - w.reduce((a, b) => a + b) / 2;
  const boven: [number, number, number, number][] = w.map((b, i) => { const m = x + b / 2 - 240; x += b; return [m + 240 - b / 2, 190 - (m * m) / 1450, b, 76 - Math.abs(m) * 0.14 - (i === 3 || i === 6 ? 8 : 0)]; });
  const lw = [25, 29, 30, 27, 26, 26, 27, 30, 29, 25];
  x = 240 - lw.reduce((a, b) => a + b) / 2;
  const onder: [number, number, number, number][] = lw.map((b) => { const m = x + b / 2 - 240; x += b; return [m + 240 - b / 2, 338 - (m * m) / 1700, b, 66 - Math.abs(m) * 0.1]; });
  onder.forEach(([a, y, b, h]) => kies(a, y, b, h, -1, Math.abs(a + b / 2 - 240) / 420));
  boven.forEach(([a, y, b, h]) => kies(a, y, b, h, 1, Math.abs(a + b / 2 - 240) / 420));
  roze(`M62 172C70 84 410 84 418 172L${boven[9][0] + boven[9][2]} ${boven[9][1] + 5}${[...boven].reverse().map(([a, y, b]) => `Q${a + b / 2} ${y - 12} ${a} ${y + 5}`).join('')}Z`, 100, 200);
  roze(`M66 326C84 428 396 428 414 326L${onder[9][0] + onder[9][2]} ${onder[9][1] - 5}${[...onder].reverse().map(([a, y, b]) => `Q${a + b / 2} ${y + 12} ${a} ${y - 5}`).join('')}Z`, 410, 316);
  p.l('M110 138C170 112 300 110 360 134', '#ffffff', 7, { o: 0.5 }).l('M130 374C190 396 290 396 350 374', '#ffffff', 5, { o: 0.35 });
});

/* ---- A coil of cable ---- */

export const kabel = teken('kabelrol', (p) => {
  p.grond(226, 404, 190, 32, 0.45);
  const lus = (dy: number, k: number, c = '#e8702a') => {
    const d = `M${226 - 158 * k} ${300 + dy}C${226 - 158 * k} ${212 + dy} ${226 + 158 * k} ${212 + dy} ${226 + 158 * k} ${300 + dy}C${226 + 158 * k} ${388 + dy} ${226 - 158 * k} ${388 + dy} ${226 - 158 * k} ${300 + dy}Z`;
    p.l(d, tint(c, -0.55), 27).l(d, c, 21, { t: 'translate(-1 -2)' }).l(d, tint(c, 0.5), 5, { t: 'translate(-2 -8)', o: 0.8 });
  };
  lus(56, 0.97);
  lus(34, 1.02);
  lus(12, 0.96);
  lus(-10, 1);
  // The end that hangs over it, with its plug
  const eind = 'M336 236C372 190 330 138 366 96';
  p.l(eind, tint('#e8702a', -0.55), 27).l(eind, '#e8702a', 21, { t: 'translate(-1 -1)' }).l(eind, tint('#e8702a', 0.5), 5, { t: 'translate(-7 -2)', o: 0.8 });
  p.g('translate(368 92) rotate(24)', () => {
    p.p('M-15 6Q-24 -14 -26 -38H26Q24 -14 15 6Z', p.lin(-26, 0, 26, 0, [0, '#6b777f'], [0.4, '#39434a'], [1, '#0f1316'])).p(blok(-30, -52, 60, 16, 4), p.lin(-30, 0, 30, 0, [0, '#8b979f'], [1, '#20272c']));
    for (const x of [-16, 9]) p.p(blok(x, -88, 8, 37, 4), p.buis('#c9ced2', x, 0, x + 8, 0));
  });
  // Two black ties round the coil
  p.l('M70 296V384M382 296V384', '#14181b', 13, { cap: 'butt' }).l('M66 298V382M378 298V382', '#59656d', 3);
});

/* ---- Pig, meat and fish ---- */

export const varkensvlees = () => (
  <g>
    <g transform="translate(29 -8) scale(.6)">{varken()}</g>
    <g transform="translate(6 27) scale(.9)">{vlees()}</g>
  </g>
);
const plank = teken('visplank', (p) => {
  p.grond(240, 424, 226, 18, 0.42);
  p.p('M18 380H462V404Q462 412 452 412H28Q18 412 18 404Z', p.lin(0, 380, 0, 412, [0, '#c48f50'], [1, '#80552a'])).p('M18 382L58 282Q62 274 72 274H408Q418 274 422 282L462 382Z', p.lin(60, 274, 420, 382, [0, '#efd0a0'], [1, '#d3a365']));
  p.l('M50 356C160 346 300 362 436 350M74 310C180 302 310 316 414 306', '#a9753a', 2.4, { o: 0.4 });
});
const filet = teken('visfilet', (p) => {
  const om = 'M62 336C96 306 168 300 236 312C300 320 356 318 404 332C420 340 414 354 396 356C330 366 260 374 190 370C130 370 80 362 62 336Z';
  p.p(om, '#7a2f12', { t: 'translate(3 10)', o: 0.7 }).p(om, '#c96a3c', { t: 'translate(1 6)' });
  p.v(om, p.lin(60, 306, 400, 370, [0, '#ffb58a'], [0.5, '#f5895a'], [1, '#d9643a']), () => {
    for (let x = 96; x < 400; x += 26) p.l(`M${x} 298Q${x + 26} 334 ${x - 2} 376`, '#ffdcc4', 4.6, { o: 0.8 });
    p.l('M70 336C170 334 300 338 404 342', '#d9643a', 3, { o: 0.6 });
  });
});
export const fileren = () => (
  <g>
    {plank()}
    <g transform="translate(4 2) scale(.9)">{vis()}</g>
    <g transform="translate(-1 2)">{filet()}</g>
    <Move kind="from" dx={22}>
      <g transform="translate(2 24) scale(.94) rotate(-6 60 60)">{fileermes()}</g>
    </Move>
  </g>
);
const fileermes = teken('fileermes', (p) => {
  p.p('M70 246C150 210 240 206 314 208V240C230 240 150 246 70 246Z', p.lin(0, 206, 0, 246, [0, '#ffffff'], [0.4, '#aab5bc'], [0.7, '#e9eef0'], [1, '#7b878f']), { stroke: '#7b878f', sw: 2 });
  p.p('M312 202H326V246H312Z', p.buis('#8d99a1', 0, 202, 0, 246)).p('M326 204C370 196 420 200 454 206Q468 214 464 230Q458 246 440 244C400 240 366 246 326 244Z', p.lin(0, 200, 0, 246, [0, '#4f86b8'], [0.4, '#2b5f91'], [1, '#12304f'])).l('M336 211C376 205 420 206 450 212', '#a9cbe6', 4, { o: 0.7 });
});
const bout = teken('bout', (p) => {
  p.e(236, 350, 176, 20, '#5a2a14', { o: 0.35 });
  // The bone: its near end free, the knob at the right
  p.p('M296 262L404 200C396 174 420 156 436 172C458 160 478 182 464 200C478 218 458 238 440 230L322 306Z', p.lin(360, 200, 390, 260, [0, '#fffaf0'], [0.5, '#eadfc8'], [1, '#a9977a']));
  const om = 'M52 306C40 246 104 196 184 194C256 192 318 224 336 270C348 312 322 346 270 354C186 366 66 362 52 306Z';
  p.p(om, '#6e1512', { t: 'translate(3 8)' });
  p.v(om, p.rad(160, 240, 200, 150, [0, '#e2625a'], [0.55, '#bd2f2d'], [1, '#7f1517']), () => {
    p.l('M60 268C90 218 170 196 240 204C290 210 326 236 336 268', '#ffeadb', 24).l('M92 312C140 282 200 296 252 280M120 340C170 322 230 332 290 314M150 250C190 240 230 250 270 242', '#ffc9b8', 4.6, { o: 0.75 });
    p.p('M230 300C260 262 300 252 344 246V330H250Z', '#5e0f12', { o: 0.45 });
    p.gloed(150, 238, 60, 16, '#ffffff', 0.5, 'rotate(-16 150 238)');
  });
  p.p('M262 292L312 256L336 292L284 326Q258 322 262 292Z', p.lin(280, 260, 310, 320, [0, '#fff6e6'], [1, '#b5a382']));
});
export const uitbenen = () => (
  <g>
    {plank()}
    {bout()}
    <Move kind="from" dx={-14} dy={-12}>
      <g transform="translate(118 1) scale(-.86 .86) rotate(-34 60 60)">{fileermes()}</g>
      <Hand pose="grip" x={46} y={20} rotate={213} scale={0.76} skin={SKIN.henk} sleeve={[PAL.white, PAL.paperShade]} arm={50} />
    </Move>
    <HandRug x={4} y={78} rotate={62} scale={0.72} skin={SKIN.henk} sleeve={[PAL.white, PAL.paperShade]} arm={40} mirror />
  </g>
);

/* ---- A car park: the car drives into the bay between its lines ---- */

const vakken = teken('parkeervakken', (p) => {
  const r = autoKijk();
  const g = (x: number, y: number) => at(r(x, y, 0));
  p.p(`M${g(-70, -110)}L${g(640, -110)}L${g(640, 560)}L${g(-70, 560)}Z`, p.lin(0, 200, 0, 460, [0, '#7d8890'], [1, '#59646c']));
  for (const y of [-62, 246, 540]) p.p(`M${g(-40, y)}L${g(600, y)}L${g(600, y + 16)}L${g(-40, y + 16)}Z`, '#f4f6f6');
  p.p(`M${g(590, -62)}L${g(606, -62)}L${g(606, 556)}L${g(590, 556)}Z`, '#f4f6f6');
});
const bord = teken('parkeerbord', (p) => {
  p.p('M52 92H62V330H52Z', p.buis('#8d99a1', 52, 0, 62, 0)).p(blok(12, 22, 90, 90, 8), '#0f3f73', { t: 'translate(4 4)' }).p(blok(12, 22, 90, 90, 8), p.lin(12, 22, 102, 112, [0, '#3b8bd0'], [1, '#1a5c9c'])).p(blok(18, 28, 78, 78, 5), 'none', { stroke: '#ffffff', sw: 4 });
  p.text(57, 92, 72, 'P', '#ffffff');
});
export const parkeren = () => {
  const r = autoKijk();
  const [a, b] = [r(0, 0, 0), r(0, 308, 0)];
  const [dx, dy] = [(b[0] - a[0]) / 4, (b[1] - a[1]) / 4];
  return (
    <g>
      <clipPath id="parkeren-kaart"><rect width="120" height="120" rx="8" /></clipPath>
      <g clipPath="url(#parkeren-kaart)">
        <g transform="translate(2 32) scale(.74)">
          {vakken()}
          <g transform={`translate(${dx} ${dy})`}><Auto kleur="#8d99a1" /></g>
          <Move kind="from" dx={-46} dy={-6} once><Auto kleur="#c8362c" /></Move>
        </g>
      </g>
      {bord()}
    </g>
  );
};
