import { Move, PAL } from '../kit';
import { doos } from './doos';
import { stang, wiel } from './bouw';
import { bovenop, kijk, voor, zij } from './ruimte';
import { vrachtauto } from './voertuigen';
import { blok, teken, tint, type Teken } from './teken';

/** An oil can, a flat tyre, a harvest trolley, a mattress, a table with dust (25 December 2026). */

const STAAL = '#8d99a1';

export const oliekan = teken('oliekan', (p) => {
  p.grond(220, 430, 150, 18, 0.42);
  // The spout, the pump lever, the cone, the can
  p.p('M250 178L392 86L404 100L276 206Z', p.lin(320, 120, 336, 146, [0, '#eef2f4'], [0.45, '#a3afb6'], [1, '#4d5860'])).p('M388 84L416 74L420 88L402 102Z', '#c49a36');
  p.l('M186 196C130 160 92 170 82 206C74 240 84 300 96 334', '#14181b', 24).l('M182 192C130 158 90 166 78 206C72 236 80 290 90 326', '#7b878f', 6, { o: 0.75 });
  p.p('M114 264C130 226 176 206 196 172H284C304 206 344 226 360 264Z', p.buis('#8d99a1', 114, 0, 360, 0)).p('M190 152H290V178H190Z', p.buis('#c49a36', 190, 0, 290, 0)).e(240, 152, 50, 9, '#f0d27c');
  p.p('M110 262V400Q112 424 236 426Q362 424 364 400V262Z', p.buis('#c4332a', 110, 0, 364, 0)).e(237, 262, 127, 18, p.lin(110, 0, 364, 0, [0, '#e46a5f'], [1, '#7d1b15']));
  p.p('M110 296Q236 320 364 296V376Q236 400 110 376Z', p.buis('#efc443', 110, 0, 364, 0)).text(238, 368, 50, 'OLIE', '#1b2125');
  p.p('M112 396Q236 420 362 396V404Q236 428 112 404Z', '#5d120d', { o: 0.6 });
});
export const oliedruppel = teken('oliedruppel', (p) => {
  p.p('M412 112C426 140 438 156 438 174A26 26 0 0 1 386 174C386 156 398 140 412 112Z', p.rad(404, 164, 34, 44, [0, '#ffe38a'], [0.5, '#d99a1a'], [1, '#8a5608'])).e(402, 168, 5, 11, '#fff6d8', { o: 0.9 });
});

/* ---- The flat tyre ---- */

const lekBand = teken('lekke-band', (p) => {
  p.grond(228, 424, 220, 20, 0.5);
  const om = 'M58 240C58 146 136 70 232 70S406 146 406 240C406 296 432 326 434 366Q436 412 404 412H60Q28 412 30 366C32 326 58 296 58 240Z';
  p.p(om, '#0d1012', { t: 'translate(20 -6)' });
  for (const a of [0, 0.2, 0.4, 0.6, 0.8, 1]) p.l(`M${Math.round(232 + 176 * Math.cos(a))} ${Math.round(240 - 172 * Math.sin(a))}l16 -6`, '#4d5860', 5);
  p.v(om, p.lin(80, 60, 390, 420, [0, '#69747b'], [0.35, '#363f45'], [1, '#121619']), () => {
    p.l('M80 240C80 158 148 92 232 92S384 158 384 240', '#7b868d', 3, { o: 0.6 });
    p.l('M60 364C110 350 150 368 196 364S300 370 346 360S400 356 412 364', '#0b0d0f', 5, { o: 0.8 }).l('M50 384C130 370 180 390 236 384S360 390 420 380', '#59646b', 4, { o: 0.7 });
    p.p('M30 402H436V416H30Z', '#07090a');
  });
});
const velg = teken('lekke-velg', (p) => {
  p.g('translate(0 10)', () => {
  p.e(232, 250, 118, 118, '#0b0d0f').e(232, 250, 110, 110, p.lin(140, 150, 330, 350, [0, '#f4f7f8'], [0.5, '#a9b5bc'], [1, '#59656d'])).e(232, 250, 97, 97, '#20272c');
  for (let i = 0; i < 5; i++) p.p('M212 240L200 156Q232 146 264 156L252 240Z', p.lin(200, 0, 264, 0, [0, '#eef2f4'], [0.5, '#c3ccd2'], [1, '#7b878f']), { t: `rotate(${i * 72} 232 250)` });
  p.e(232, 250, 34, 34, p.rad(222, 238, 42, 42, [0, '#ffffff'], [1, '#8d99a1'])).e(232, 250, 15, 15, '#39434a');
  for (let i = 0; i < 5; i++) p.e(232, 226, 4.5, 4.5, '#39434a', { t: `rotate(${36 + i * 72} 232 250)` });
  });
});
const spijker = teken('spijker', (p) => {
  p.p('M366 176L424 150L428 158L372 186Z', p.lin(390, 156, 398, 174, [0, '#f4f7f8'], [1, '#6b777f'])).p('M418 136L426 134L440 168L432 170Z', '#97a3ab');
});
export const lek = () => (
  <g>
    <Move kind="sag" grow={1.18} once>{lekBand()}</Move>
    <Move kind="slow" dy={-9}>
      {velg()}
    </Move>
    {spijker()}
    <Move kind="show">
      <path d="M108 30L116 24M110 38H119M107 46L115 51" stroke={PAL.sky} strokeWidth="3.4" strokeLinecap="round" />
    </Move>
  </g>
);

/* ---- The harvest trolley on its pipes ---- */

const K = kijk(360, 130, 330, { hoek: 28, neer: 14, ver: 1900 }, [22, 462, 418]);
const buizen = teken('buisrails', (p) => {
  p.grond(...K(180, 62, 0), 220, 40, 0.4);
  for (const y of [106, 18]) stang(p, K, [[-60, y, 4], [440, y, 4]], 13, '#c9d1d6');
});
const tomaatjes = (p: Teken, x: number, z: number) => {
  for (const [a, b] of [[24, 78], [62, 80], [100, 78], [136, 80], [40, 46], [80, 48], [120, 46], [22, 18], [62, 20], [102, 18], [138, 20]]) {
    const [cx, cy] = K(x + a, b + 8, z);
    p.e(cx, cy - 5, 17, 15, p.rad(cx - 6, cy - 12, 24, 22, [0, '#ff9a86'], [0.4, '#d8372a'], [1, '#8c1810'])).l(`M${cx - 6} ${cy - 16}L${cx} ${cy - 13}L${cx + 6} ${cy - 17}`, '#2f7a34', 3.4);
  }
};
const krat = (p: Teken, x: number, z: number, vol: boolean) => {
  const [l, b, h] = [162, 112, 78];
  doos(p, K, x, 8, z, l, b, h, '#2f9150', false);
  p.op(zij(K, z + h, 8), () => {
    p.p(blok(x + 58, 14, 48, 14, 6), '#0f3a1f');
    for (let i = 0; i < 6; i++) p.p(blok(x + 12 + i * 24, 40, 14, 26, 3), '#1c5f33');
  });
  p.op(voor(K, z + h, x + l), () => {
    p.p(blok(42, 14, 40, 14, 6), '#0a2c17');
    for (let i = 0; i < 4; i++) p.p(blok(18 + i * 24, 40, 14, 26, 3), '#12472a');
  });
  p.op(bovenop(K, z + h), () => p.p(blok(x + 8, 15, l - 16, b - 14), '#123f22'));
  if (vol) tomaatjes(p, x, z + h);
};
const kar = teken('oogstkar', (p) => {
  for (const x of [50, 310]) for (const y of [100, 10]) wiel(p, K, x, y, 26, 18, { dik: 12 });
  doos(p, K, 0, 4, 44, 360, 122, 14, STAAL, false);
  stang(p, K, [[6, 118, 56], [6, 118, 320]], 13, '#eeb21e');
  krat(p, 22, 58, false);
  krat(p, 190, 58, true);
  krat(p, 22, 138, true);
  stang(p, K, [[6, 118, 320], [6, 14, 320]], 13, '#eeb21e');
  stang(p, K, [[6, 14, 56], [6, 14, 320]], 13, '#eeb21e');
});
export const plukkar = () => (
  <g>
    {buizen()}
    <Move kind="from" dx={-26} dy={-4} once>{kar()}</Move>
  </g>
);

/* ---- The mattress ---- */

export const matras = teken('matras', (p) => {
  const r = kijk(420, 230, 170, { hoek: 33, neer: 20, ver: 1900 }, [10, 470, 400]);
  const [mx, my] = r(210, 115, 0);
  p.grond(mx, my + 10, 236, 70, 0.42);
  for (const [x, y] of [[8, 206], [398, 206], [8, 6], [398, 6]]) doos(p, r, x, y, 0, 16, 16, 40, '#7d5024', false);
  doos(p, r, 0, 0, 36, 420, 230, 30, '#b57c42', false);
  doos(p, r, 6, 6, 66, 408, 218, 84, '#c5d8e6', false);
  const T = bovenop(r, 150);
  p.op(T, () => {
    p.p(blok(6, 6, 408, 218, 16), p.lin(6, 6, 414, 224, [0, '#ffffff'], [1, '#dfe9f0']));
    for (let x = 57; x < 400; x += 51) p.l(`M${x} 14V216`, '#b3c6d4', 2.2);
    for (let y = 60; y < 200; y += 55) p.l(`M14 ${y}H406`, '#b3c6d4', 2.2);
    for (let x = 57; x < 400; x += 51) for (let y = 60; y < 200; y += 55) p.e(x, y, 7, 7, '#8fa9ba');
  });
  p.op(zij(r, 150, 6), () => {
    p.l('M6 5H414M6 79H414', '#2f78b4', 6).p(blok(180, 26, 76, 30, 3), '#ffffff').l('M192 36H244M192 46H230', '#7b878f', 4);
    for (let x = 30; x < 400; x += 24) if (x < 170 || x > 262) p.l(`M${x} 14V70`, '#9fb8c8', 2);
  });
  p.op(voor(r, 150, 414), () => p.l('M6 5H224M6 79H224', '#1f5a8a', 6));
});

/* ---- A table top with its legs ---- */

const TR = kijk(420, 190, 250, { hoek: 25, neer: 22, ver: 1900 }, [14, 466, 440]);
/** A low wooden table: `stof` lays dust on it, with the clean line of a finger in it. */
const blad = (p: Teken, stof: boolean): void => {
  const c = '#a9672f';
  const [mx, my] = TR(210, 95, 0);
  p.grond(mx, my + 8, 230, 60, 0.35);
  for (const [x, y] of [[12, 160], [388, 160], [12, 8], [388, 8]]) doos(p, TR, x, y, 0, 20, 20, 170, tint(c, -0.15), false);
  doos(p, TR, 10, 10, 140, 400, 170, 30, tint(c, -0.1), false);
  doos(p, TR, 0, 0, 170, 420, 190, 16, c, false);
  p.op(bovenop(TR, 186), () => {
    p.p(blok(0, 0, 420, 190), p.lin(0, 0, 420, 190, [0, '#cf8e4f'], [1, '#a9672f']));
    p.l('M10 40C120 30 260 52 410 36M10 96C140 106 280 84 410 100M10 150C120 142 300 160 410 148', '#7d4a1e', 2.4, { o: 0.5 });
    if (!stof) return;
    p.p('M10 10H410V180H10Z', '#cfd2cf', { o: 0.82 });
    for (let i = 0; i < 46; i++) p.e(18 + ((i * 97) % 384), 16 + ((i * 53) % 158), 3 + (i % 3), 2.4 + (i % 2), i % 2 ? '#9aa09f' : '#eceeec', { o: 0.8 });
  });
};
export const TafelStof = teken('tafel-stof', (p) => blad(p, true));
/** The clean line of a finger in the dust, `h` twentieths of it, and where the finger is then (from the end of the line). */
const veeg = (h: number): [string, [number, number]] => {
  const t = h / 20;
  const mix = (a: number[], b: number[]) => a.map((v, i) => v + (b[i] - v) * t);
  const [a, b, c, d] = [[96, 104], [150, 78], [214, 120], [296, 74]];
  const [ab, bc, cd] = [mix(a, b), mix(b, c), mix(c, d)];
  const [abc, bcd] = [mix(ab, bc), mix(bc, cd)];
  const q = mix(abc, bcd);
  const [van, naar] = [TR(q[0], q[1], 186), TR(296, 74, 186)];
  return [`M${a.join(' ')}C${[ab, abc, q].map((w) => w.map((v) => v.toFixed(1)).join(' ')).join(' ')}`, [(van[0] - naar[0]) / 4, (van[1] - naar[1]) / 4]];
};
export const stofVeeg = (h: number) => teken(`stof-veeg${h}`, (p) => p.op(bovenop(TR, 186), () => p.l(veeg(h)[0], '#b5713a', 19).l(veeg(h)[0], '#c98748', 13)))();
export const vingerBij = (h: number) => veeg(h)[1];
export const TafelLeeg = teken('tafel-leeg', (p) => blad(p, false));

/* ---- A truck that broke down ---- */

export const pechTruck = teken('pechtruck', (p) => vrachtauto(p, '#2b6ca3'));
