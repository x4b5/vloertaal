import type { JSX } from 'react';
import { bovenop } from '../echt/ruimte';
import { rei } from '../echt/plaatsen';
import { snijR, tegelbank, tegelhefboom, tegelrails, tegelwagen } from '../echt/restjes';
import { krabber } from '../echt/straat';
import { kist } from '../echt/werkplaats';
import { blok, teken, tint, type Teken } from '../echt/teken';
import { Film } from '../film';
import { r1, type Pt } from '../kit';
import { AMINA, BRAM, HENK, Tot, Vat, langs, los, zacht, zet } from './delen';

/* Plastering, tiling and filling: the tool leans the way it goes, its trailing edge does the work. */

const RAND = blok(48, 44, 384, 400, 3);
/** A piece of wall seen from the front, with a little of its side and its top. */
const wand = (id: string, licht: string, donker: string, erop: (p: Teken) => void) => teken(id, (p) => {
  p.v(RAND, p.lin(48, 44, 432, 444, [0, licht], [1, donker]), () => erop(p));
  p.p('M432 44L444 38V438L432 444Z', tint(donker, -0.3)).p('M48 44L60 38H444L432 44Z', '#ffffff');
});
/** Fresh plaster as it is put on: lumps and ridges. */
const korrels = (p: Teken, n: number, kl: string[], y0 = 44, y1 = 444) => {
  for (let i = 0; i < n; i++) { const [x, y, a] = [48 + los(i) * 384, y0 + los(i + 90) * (y1 - y0), 10 + los(i + 7) * 20]; p.p(`M${r1(x)} ${r1(y)}q${r1(a * 0.5)} ${r1(-a * 0.55)} ${r1(a)} ${r1(-a * 0.1)}q${r1(a * 0.2)} ${r1(a * 0.4)} ${r1(-a * 0.3)} ${r1(a * 0.5)}q${r1(-a * 0.5)} ${r1(a * 0.1)} ${r1(-a * 0.7)} ${r1(-a * 0.4)}Z`, kl[i % 4], { o: 0.75 }); }
};
const RUW = ['#e6dccb', '#b3a690', '#d6cab5', '#a39680'];
const kaal = wand('vak-kaal', '#c9a48c', '#a77f66', (p) => {
  for (let r = 0; r < 14; r++) for (let k = -1; k < 6; k++) p.p(blok(50 + k * 78 + (r % 2) * 39, 47 + r * 29, 72, 23, 2), tint('#b87a5e', los(r * 7 + k) * 0.3 - 0.1), { o: 0.8 });
});
const glad = wand('vak-glad', '#f3ece0', '#d3c8b5', (p) => {
  for (let i = 0; i < 9; i++) p.l(`M${66 + i * 42} 60C${70 + i * 42} 180 ${62 + i * 42} 300 ${68 + i * 42} 444`, '#c1b49d', 1.6, { o: 0.4 });
  p.gloed(150, 250, 110, 150, '#ffffff', 0.5);
});
const ruw = wand('vak-ruw', '#cdc1ad', '#b9ac97', (p) => korrels(p, 330, RUW));

/** The wooden grip of a float, seen from behind: a bar on two posts, its middle at 0. */
const greep = (p: Teken) => {
  for (const x of [-52, 52]) p.p(blok(x - 7, -8, 14, 30, 4), p.lin(x - 7, 0, x + 7, 0, [0, '#7d8a93'], [1, '#2b353b']));
  p.p('M-78 -15C-50 -21 50 -21 78 -15Q86 -4 78 7C50 13 -50 13 -78 7Q-86 -4 -78 -15Z', p.lin(0, -20, 0, 12, [0, '#e8c08a'], [0.45, '#b57b41'], [1, '#6f4420'])).l('M-66 -11C-40 -15 30 -15 60 -12', '#ffe9c6', 3.2, { o: 0.8 });
};
/** The steel float on the wall: its upper edge is lifted off the wall, the lower edge smooths. */
const stucspaan = teken('vak-stucspaan', (p) => {
  p.p('M-108 -34H112L120 48H-100Z', '#4d3f2a', { o: 0.28 });
  p.p('M-108 -44H108V34H-108Z', p.lin(-100, -44, 100, 34, [0, '#f6f8f9'], [0.45, '#bcc7cd'], [1, '#7f8d96'])).p('M-108 -44H108V-39H-108Z', '#56646d').l('M-108 33H108', '#ffffff', 2.6).l('M-94 -26C-60 -34 -30 -34 4 -32', '#ffffff', 6, { o: 0.7 });
  greep(p);
});
/** The notched trowel at 45 to 60 degrees to the wall: so its plate looks narrow, the teeth on the wall. */
const lijmkam = teken('vak-lijmkam', (p) => {
  p.p('M-108 -24H118L122 46H-100Z', '#3b3a35', { o: 0.3 });
  let d = 'M-108 -34H108V22'; for (let x = 108; x > -108; x -= 24) d += `H${x - 12}V34H${x - 24}V22`;
  p.p(`${d}Z`, p.lin(-100, -34, 100, 30, [0, '#e9eef0'], [0.45, '#a9b6bd'], [1, '#6b7982'])).p('M-108 -34H108V-29H-108Z', '#43505a').l('M-94 -18C-60 -25 -30 -25 4 -23', '#ffffff', 5, { o: 0.7 });
  greep(p);
});
const LIJM = ['#d9d7cf', '#8f8d85', '#c4c2b9', '#7e7c74'];
const lijmruw = wand('vak-lijmruw', '#b4b2a9', '#9b998f', (p) => korrels(p, 300, LIJM));
/** Straight ridges next to each other, all in one direction. */
const lijmrillen = wand('vak-lijmrillen', '#a3a198', '#8c8a80', (p) => {
  for (let x = 54; x < 432; x += 24) p.p(blok(x, 40, 12, 410), p.lin(x, 0, x + 12, 0, [0, '#e4e2da'], [0.5, '#bdbbb2'], [1, '#77756c']));
});

/** The sponge float rubs in circles. */
const sponsspaan = teken('vak-sponsspaan', (p) => {
  p.p('M-100 -28H112L118 54H-92Z', '#4d3f2a', { o: 0.3 });
  p.p(blok(-104, -44, 208, 84, 8), p.lin(0, -44, 0, 40, [0, '#f6cf62'], [1, '#b87f16']));
  for (let i = 0; i < 26; i++) p.e(-98 + los(i) * 196, i % 2 ? 36 - los(i + 5) * 5 : -40 + los(i + 5) * 4, 1.6 + los(i + 9) * 3, 1.8, '#8a5a0c', { o: 0.8 });
  p.p(blok(-98, -38, 196, 68, 5), p.lin(-98, -38, 98, 30, [0, '#6cbf85'], [0.5, '#3f8f5a'], [1, '#246239'])).l('M-88 -30H60', '#bfe8cb', 3.4, { o: 0.7 });
  p.l('M-56 -4V-16C-56 -30 56 -30 56 -16V-4', '#0f3a1e', 25).l('M-56 -6V-18C-56 -32 56 -32 56 -18V-6', '#2f7a48', 20).l('M-50 -24C-30 -31 30 -31 48 -25', '#8fd3a4', 5, { o: 0.8 });
});
/** The path of the sponge: round and round, along the wall. */
const kring = (u: number): Pt => { const a = u * 2 * Math.PI * 4 - 1.2; return [39 + 38 * u + 9 * Math.cos(a), 45 + 29 * u + 9 * Math.sin(a)]; };

/** The wall with a hole a plug left, and the same hole with too much filler on it, and level. */
const gatwand = wand('vak-gat', '#cfe0ea', '#a9c1cf', (p) => {
  for (let i = 0; i < 60; i++) p.e(52 + los(i) * 376, 50 + los(i + 40) * 388, 2 + los(i) * 3, 1.4, i % 2 ? '#ffffff' : '#8ea8b8', { o: 0.35 });
  p.p('M196 214C188 196 210 186 224 190C236 178 258 186 262 200C278 206 276 232 262 238C256 256 228 258 220 246C202 246 192 232 196 214Z', '#7a6a58').p('M204 216C202 202 216 196 228 200C240 192 252 200 252 210C264 216 262 230 252 232C244 244 230 242 224 234C212 236 204 228 204 216Z', p.lin(204, 194, 262, 244, [0, '#241c14'], [1, '#6b5a48'])).l('M196 214C188 196 210 186 224 190C236 178 258 186 262 200', '#ffffff', 2.4, { o: 0.8 }).l('M262 238L292 262L300 284M222 190L206 168', '#6f8797', 2.4);
});
const vulling = teken('vak-vulling', (p) => {
  p.p('M130 168C160 138 216 150 262 176C306 198 330 236 318 268C292 296 238 276 196 252C150 230 116 198 130 168Z', '#8ea8b8', { o: 0.7, t: 'translate(4 8)' }).p('M130 168C160 138 216 150 262 176C306 198 330 236 318 268C292 296 238 276 196 252C150 230 116 198 130 168Z', p.lin(130, 150, 310, 280, [0, '#ffffff'], [0.6, '#eceeee'], [1, '#c6cccf'])).l('M150 178C200 180 270 214 304 254M146 194C190 206 240 236 286 268', '#b3bcc1', 3, { o: 0.7 });
});
const vlakgevuld = teken('vak-vlakgevuld', (p) => p.p('M194 214C186 194 210 184 224 188C236 176 260 184 264 198C280 206 278 234 264 240C258 258 228 260 218 248C200 248 190 232 194 214Z', p.lin(190, 180, 280, 260, [0, '#ffffff'], [1, '#e6ebee'])).p('M150 170C190 160 260 180 300 230C312 252 300 270 280 266C230 250 160 214 150 170Z', '#ffffff', { o: 0.35 }));
/** The filling knife seen from the front: the edge up to the left on the wall, the grip down to the right. 0 is the middle of the edge. */
const plamuurmes = teken('vak-plamuurmes', (p) => {
  p.p('M-58 0L58 0L24 92H-24Z', '#30424e', { o: 0.3, t: 'translate(8 10)' });
  p.p('M-60 0H60L24 90H-24Z', p.lin(-60, 0, 60, 0, [0, '#8a98a1'], [0.3, '#ffffff'], [0.55, '#b3bfc6'], [1, '#5f6e78'])).l('M-59 1.500H59', '#46545d', 3).p('M-24 88H24L17 112H-17Z', p.lin(-24, 0, 24, 0, [0, '#59656d'], [0.35, '#e9eef0'], [1, '#39434a']));
  p.p('M-17 108C-25 136 -20 158 -23 186C-27 226 -22 256 0 260C22 256 27 226 23 186C20 158 25 136 17 108Z', p.lin(-24, 0, 24, 0, [0, '#8a3a0c'], [0.3, '#ff9d52'], [0.5, '#e8702a'], [1, '#7a2f08'])).l('M-8 128C-12 160 -8 200 -9 236', '#ffd9b8', 4, { o: 0.7 });
});
const likje = teken('vak-likje', (p) => p.p('M-46 4C-40 24 -14 34 6 30C30 30 46 18 46 4Z', p.lin(0, 0, 0, 32, [0, '#ffffff'], [1, '#c6cccf'])));

/* Old paint: the scraper is pushed under it, away from the hand. The wood shows where it has been. */
const houtkaal = wand('vak-houtkaal', '#e6bd84', '#b98247', (p) => { for (let i = 0; i < 34; i++) p.l(`M48 ${52 + i * 12}C150 ${44 + i * 12} 300 ${62 + i * 12} 432 ${50 + i * 12}`, '#8a5a2c', 1.8, { o: 0.5 }); });
const oudeverf = wand('vak-oudeverf', '#86b3d6', '#255580', (p) => {
  p.p(RAND, p.lin(48, 44, 432, 444, [0, '#86b3d6'], [0.5, '#3f7fb5'], [1, '#255580']));
  for (let i = 0; i < 60; i++) { const [x, y] = [56 + los(i) * 360, 50 + los(i + 30) * 370]; p.l(`M${r1(x)} ${r1(y)}l${r1(6 + los(i) * 10)} ${r1(12 + los(i + 3) * 12)}l${r1(-6 + los(i + 5) * 4)} ${r1(10 + los(i) * 10)}`, '#1c3f60', 1.8, { o: 0.55 }); }
});
const schilfer = teken('vak-schilfer', (p) => {
  const d = 'M-30 -4L-20 -20L-6 -16L4 -26L22 -18L18 -8L32 2L20 14L8 10L-2 22L-14 12L-26 14Z';
  p.p(d, '#0c1a28', { o: 0.4, t: 'translate(4 9)' }).p(d, p.lin(-26, -20, 26, 18, [0, '#7fb2dc'], [0.5, '#3f7fb5'], [1, '#22507a'])).p('M-30 -4L-20 -20L-6 -16L4 -26L22 -18C8 -14 -10 -8 -18 0C-22 4 -24 10 -26 14Z', '#eef0ec');
});
/** How far the scraper is under the paint: three pushes, each a bit further, a short way back in between. */
const DUW: number[][] = [[0, 22], [0.05, 22], [0.24, 13], [0.36, 19], [0.54, 5], [0.66, 12], [0.88, -4], [1, -4]];
const krab = (t: number) => {
  const u = langs(t, ...DUW)[0];
  const ver = Math.min(u, ...DUW.filter(([m]) => m <= t).map(([, v]) => v));
  // The edge of the scraper runs from up left to down right; it goes down to the left
  const [nx, ny] = [-0.72, 0.69];
  const p = (a: number, b: number) => `${r1(60.5 - nx * a + 0.695 * b)} ${r1(69.7 - ny * a + 0.72 * b)}`;
  const rand = Array.from({ length: 9 }, (_, i) => p(ver + (i % 2 ? 1.4 : -1.2) * (0.4 + los(i)), -14 + i * 3.5));
  return (
    <g className="echt">
      {houtkaal()}
      <clipPath id="vak-verf"><path clipRule="evenodd" d={`M-20 -20H140V140H-20ZM${rand.join('L')}L${p(90, 14)}L${p(90, -14)}Z`} /></clipPath>
      <g clipPath="url(#vak-verf)">{oudeverf()}</g>
      {[[0.16, -9, 40, 6], [0.22, 8, 47, 100], [0.44, -3, 46, -40], [0.5, 12, 43, 160], [0.72, -11, 41, 60], [0.8, 3, 48, 200]].map(([m, b, v, h], i) => {
        if (t < m) return null;
        const w = Math.min(1, (t - m) / 0.2);
        const [x, y] = p(20 - i * 4, b).split(' ').map(Number);
        return <g key={i} transform={`${zet(x - 6 - i, y + 4 + w * w * v * (i % 2 ? 0.62 : 0.5), h + w * 90)} scale(${0.9 - (i % 3) * 0.14})`}>{schilfer()}</g>;
      })}
      <g transform={zet(-nx * u, -ny * u)}>
        {krabber()}
        <Vat op={[93, 38]} as={-44} s={0.94} arm={[54, 50]} wie={BRAM} />
      </g>
    </g>
  );
};

/* The tile cutter: the wheel scratches the glaze once, then the lever breaks the tile over that line. */
const V = (x: number, y: number, z: number): Pt => { const [a, b] = snijR(x, y, z); return [a / 4, b / 4]; };
const kras = teken('vak-kras', (p) => p.op(bovenop(snijR, 21.2), () => p.p('M58 62.4H248V65H58Z', '#5f6b73').p('M58 65H248V66.4H58Z', '#ffffff')));
const breuk = teken('vak-breuk', (p) => {
  p.op(bovenop(snijR, 21), () => p.p('M56 50H250V118H56Z', '#39434a'));
  kist(p, snijR, [58, 6, 12], 190, 50, 9, '#cfd8d6'); kist(p, snijR, [58, 74, 12], 190, 46, 9, '#cfd8d6');
  p.op(bovenop(snijR, 21), () => p.p('M58 74H248V120H58Z', p.lin(...snijR(58, 120, 21), ...snijR(248, 66, 21), [0, '#ffffff'], [1, '#d3dedb'])).p('M58 6H248V56H58Z', p.lin(...snijR(58, 56, 21), ...snijR(248, 6, 21), [0, '#ffffff'], [1, '#c3d0cd'])));
});
const snijden = (t: number) => {
  // Push the wheel over the tile, bring it back to the middle, press the lever down
  const [x, h] = langs(t, [0, 240, 0], [0.08, 240, 0], [0.48, 64, 0], [0.56, 64, -10], [0.74, 176, -10], [0.8, 176, -4], [0.88, 176, 14], [1, 176, 12]);
  const verst = langs(t, [0, 240], [0.08, 240], [0.48, 64], [1, 64])[0];
  const [ax, ay] = V(214, 66, 60);
  const [px, py] = V(x, 66, 60);
  const [kx, ky] = V(verst, 64, 21);
  return (
    <g className="echt">
      {tegelbank()}
      {t < 0.86 ? <Tot id="kras" x={kx} y={ky - 40} w={V(248, 64, 21)[0] - kx} h={100}>{kras()}</Tot> : breuk()}
      {tegelrails()}
      <g transform={zet(px - ax, py - ay)}>
        {tegelwagen()}
        <g transform={`rotate(${r1(h)} ${r1(ax)} ${r1(ay)})`}>
          {tegelhefboom()}
          <Vat v="reling" spiegel op={[ax + 27, ay - 12.5]} as={157} s={0.74} arm={[38, 60 - h]} wie={AMINA} />
        </g>
      </g>
    </g>
  );
};

export default {
  // "de lijmkam": the notched trowel — at a slant, its teeth on the wall, it combs the tile glue into straight ridges.
  'w.lijmkam': () => (
    <Film ms={3800} draw={(t) => {
      const [x, y] = langs(t, [0, 39, 97], [0.05, 39, 97], [0.42, 39, 24], [0.48, 44, 14], [0.58, 81, 90], [0.62, 81, 97], [0.93, 81, 38], [1, 81, 36]);
      const [a, b] = langs(t, [0, 97, 97], [0.05, 97, 97], [0.42, 24, 97], [0.62, 10, 97], [0.93, 10, 38], [1, 10, 36]);
      const op = t > 0.42 && t < 0.62;
      return (
        <g className="echt">
          {lijmruw()}
          <Tot id="lijm1" x={11.5} y={a + 8} w={54.5} h={112 - a}>{lijmrillen()}</Tot>
          <Tot id="lijm2" x={66} y={b + 8} w={50} h={112 - b}>{lijmrillen()}</Tot>
          <g transform={zet(x, y, op ? -6 * Math.sin(((t - 0.42) / 0.2) * Math.PI) : 0)}>
            {lijmkam()}
            <Vat v="reling" op={[2, -1]} as={-8} s={0.94} arm={[24, 74]} wie={BRAM} />
          </g>
        </g>
      );
    }} />
  ),

  // "de stucspaan": the plastering trowel — it puts the plaster on from the bottom to the top, lane beside lane.
  'w.stucspaan': () => (
    <Film ms={3800} draw={(t) => {
      const [x, y, h, op] = langs(t, [0, 39, 101, 3, 1], [0.05, 39, 100, 3, 1], [0.42, 40, 22, -3, 0.1], [0.48, 48, 14, -8, 0.1], [0.58, 82, 94, 4, 1], [0.62, 81, 100, 3, 1], [0.93, 80, 42, -4, 0.3], [1, 80, 40, -4, 0.3]);
      const [a, b] = langs(t, [0, 101, 100], [0.05, 100, 100], [0.42, 22, 100], [0.62, 9, 100], [0.93, 9, 42], [1, 9, 40]);
      return (
        <g className="echt">
          {kaal()}
          <Tot id="stuc1" x={11.5} y={a + 4} w={55.5} h={112 - a}>{glad()}</Tot>
          <Tot id="stuc2" x={54} y={b + 4} w={54.5} h={112 - b}>{glad()}</Tot>
          <g transform={zet(x, y, h)}>
            {op > 0.15 && <path d={`M-25 -9Q-20 ${r1(-11 - 9 * op)} -4 ${r1(-10 - 7 * op)}Q10 ${r1(-12 - 9 * op)} 25 -9Z`} fill="#e9e0d0" stroke="#b9ac97" strokeWidth=".6" />}
            {stucspaan()}
            <Vat v="reling" op={[2, -1]} as={-8} s={0.94} arm={[24, 74]} wie={HENK} />
          </g>
        </g>
      );
    }} />
  ),

  // "de sponsspaan": the sponge float — it rubs the damp plaster smooth in circles.
  'w.sponsspaan': () => (
    <Film ms={3800} draw={(t) => {
      const u = t < 0.9 ? t / 0.95 : 1 - ((1 - t) ** 2 / 0.19);
      const p = kring(u);
      const n = Math.max(1, Math.round(u * 60));
      const spoor = Array.from({ length: n + 1 }, (_, i) => kring((u * i) / n).map(r1).join(' '));
      return (
        <g className="echt">
          {ruw()}
          <mask id="vak-spons"><path d={`M${spoor.join('L')}`} fill="none" stroke="#fff" strokeWidth="27" strokeLinecap="round" strokeLinejoin="round" /></mask>
          <g mask="url(#vak-spons)">{glad()}</g>
          <g transform={zet(...p)}>
            {sponsspaan()}
            <Vat v="reling" op={[2, -6]} as={-8} s={0.9} arm={[24, 74]} wie={AMINA} />
          </g>
        </g>
      );
    }} />
  ),

  // "de rei": the straightedge — two hands draw it up the wall, a little from side to side: it takes off what is too much.
  'w.rei': () => (
    <Film ms={3800} draw={(t) => {
      const v = 1 - zacht(t, 0.82, 1);
      const x = 4.5 * Math.sin(t * Math.PI * 7) * v;
      const y = 40 * (1 - langs(t, [0, 0], [0.92, 0.97], [1, 1])[0]);
      return (
        <g className="echt">
          {glad()}
          <Tot id="rei" h={80 + y} y={-20}>{ruw()}</Tot>
          <g transform={zet(x, y, 2.4 * Math.cos(t * Math.PI * 7) * v, [60, 59])}>
            {rei()}
            {([[33, -1], [83, 1]] as const).map(([hx, k]) => <Vat key={k} v="reling" op={[hx, 58.5]} as={k < 0 ? 4 : -4} s={0.86} arm={[k * 9, 84]} wie={BRAM} />)}
          </g>
        </g>
      );
    }} />
  ),

  // "het plamuurmes": the filling knife — it presses filler into the hole, then takes off the rest, level with the wall.
  'w.plamuurmes': () => (
    <Film ms={3800} draw={(t) => {
      const [x, y, h] = langs(t, [0, 24, 26, -48], [0.08, 30, 33, -48], [0.4, 80, 69, -48], [0.48, 86, 66, -48], [0.62, 32, 32, -40], [0.66, 32, 34, -40], [0.92, 80, 66, -44], [1, 82, 67, -44]);
      const [een, twee] = [langs(t, [0, 30], [0.08, 33], [0.4, 84], [1, 90])[0], t < 0.66 ? 0 : x + 1];
      return (
        <g className="echt">
          {gatwand()}
          {t > 0.08 && <Tot id="vul1" x={Math.max(20, twee)} w={Math.max(0, een - Math.max(20, twee))}>{vulling()}</Tot>}
          {twee > 0 && <Tot id="vul2" w={twee + 20}>{vlakgevuld()}</Tot>}
          <g transform={zet(x, y, h)}>
            <g transform={`scale(1 ${r1(t < 0.4 ? 1 - t * 1.6 : t > 0.66 ? 0.4 + (t - 0.66) * 1.6 : 0.4)})`}>{likje()}</g>
            {plamuurmes()}
            <Vat op={[0, 46]} as={90} s={0.92} arm={[t < 0 ? 0 : -56, 46]} wie={HENK} />
          </g>
        </g>
      );
    }} />
  ),

  // "de verfkrabber": the paint scraper — it is pushed under the old blue paint, which comes off in flakes; the wood shows.
  'w.verfkrabber': () => <Film ms={3800} draw={krab} />,

  // "de tegelsnijder": the tile cutter — the wheel scratches a line over the tile, the lever breaks it in two.
  'w.tegelsnijder': () => <Film ms={4600} draw={snijden} />,
} as Record<string, () => JSX.Element>;
