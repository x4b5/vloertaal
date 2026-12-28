import type { JSX } from 'react';
import { metselwerk } from '../echt/steen';
import { specie } from '../echt/zevende';
import { teken, tint, blok, type Teken } from '../echt/teken';
import { Film } from '../film';
import { r1 } from '../kit';
import { Onderarm } from '../mens/hand';
import { BRAM, JADA, Tot, Vat, langs, los, zacht, zet } from './delen';

/* Laying bricks and pointing the joints. */

/** A brick seen from the front and a little from above: its length, its height and how far its top goes back. */
const [L, H, DX, DY] = [146, 40, 44, 34];
const steen = (p: Teken, x: number, y: number, i: number, l = L, kop = false) => {
  const c = tint('#b0573c', los(i) * 0.3 - 0.15);
  p.p(blok(x, y, l, H, 2), p.lin(0, y, 0, y + H, [0, tint(c, 0.12)], [1, tint(c, -0.2)]));
  p.p(`M${x} ${y}L${x + DX} ${y - DY}H${x + l + DX}L${x + l} ${y}Z`, p.lin(x, y - DY, x + l, y, [0, tint(c, 0.42)], [1, tint(c, 0.16)]));
  if (kop) p.p(`M${x + l} ${y}L${x + l + DX} ${y - DY}V${y + H - DY}L${x + l} ${y + H}Z`, tint(c, -0.42));
  for (let k = 0; k < 7; k++) p.e(x + 8 + los(i * 9 + k) * (l - 16), y + 6 + los(i * 5 + k * 3) * (H - 12), 2 + los(k + i) * 3, 1.6, k % 2 ? tint(c, -0.35) : tint(c, 0.3), { o: 0.6 });
  p.l(`M${x + 2} ${y}H${x + l - 2}`, tint(c, 0.5), 1.6, { o: 0.7 });
};
const MORTEL = '#b9b5ab';
/** The wall so far: two courses in half bond, and the first brick of the next one. */
const muur = teken('vak-muur', (p) => {
  p.grond(250, 448, 230, 12);
  p.p(`M8 352L${8 + DX} ${352 - DY}H${464 + DX}V${440 - DY}L464 440H8Z`, tint(MORTEL, -0.18));
  steen(p, 8, 400, 1, 68); steen(p, 84, 400, 2); steen(p, 238, 400, 3); steen(p, 392, 400, 4, 72, true);
  p.p(`M8 392L${464} 392L${464 + DX} ${392 - DY}V${400 - DY}L464 400H8Z`, MORTEL);
  steen(p, 8, 352, 5); steen(p, 162, 352, 6); steen(p, 316, 352, 7, 148, true);
  p.p(`M8 344H76L${76 + DX} ${344 - DY}V${352 - DY}L76 352H8Z`, MORTEL);
  steen(p, 8, 304, 8, 68, true);
});
const nieuw = teken('vak-steen', (p) => steen(p, 0, 0, 12, L, true));

/** Fresh mortar on the course from `a` to `b`: a rough bed, a little back from the front edge. */
const bed = (a: number, b: number) => {
  if (b - a < 6) return null;
  const n = Math.max(2, Math.ceil((b - a) / 14));
  const x = (i: number) => a + ((b - a) * i) / n;
  const k = Math.round(a / 14);
  const voor = Array.from({ length: n + 1 }, (_, i) => `${r1(x(i))} ${r1(350 + los(i + k) * 5)}`);
  const top = Array.from({ length: n + 1 }, (_, i) => `${r1(x(i) + 5)} ${r1(340 - los(i * 3 + k) * 5)}`);
  const ver = Array.from({ length: n + 1 }, (_, i) => `${r1(x(i) + DX - 8)} ${r1(317 - los(i * 7 + k) * 5)}`);
  return (
    <>
      <path d={`M${voor.join('L')}L${[...ver].reverse().join('L')}Z`} fill={tint(MORTEL, 0.12)} />
      <path d={`M${voor.join('L')}L${[...top].reverse().join('L')}Z`} fill={tint(MORTEL, -0.22)} />
      <path d={`M${top.join('L')}`} fill="none" stroke="#efeee9" strokeWidth="2.4" opacity=".7" />
      {Array.from({ length: n * 2 }, (_, i) => <circle key={i} cx={r1(a + 8 + los(i * 3 + 1) * (b - a - 10) + DX / 2)} cy={r1(322 + los(i * 5) * 16)} r={r1(1.4 + los(i))} fill={i % 2 ? '#6c6a63' : '#f2f1ec'} opacity=".7" />)}
    </>
  );
};

/** The trowel, flat with its point to the left and its handle up to the right, `last` of mortar on it (0..1). The middle of the blade at 0, in the 120 box. */
const troffel = teken('vak-troffel', (p) => {
  const d = 'M-122 34C-100 -4 -52 -36 10 -44C60 -48 104 -30 112 -6C116 18 88 40 30 46C-30 52 -96 50 -122 34Z';
  p.p(d, '#3a454c', { t: 'translate(0 8)' }).p(d, p.lin(-90, -30, 90, 46, [0, '#f1f5f7'], [0.45, '#b7c3ca'], [1, '#73818a']));
  p.l('M-100 26C-78 0 -44 -22 4 -32', '#ffffff', 7, { o: 0.75 });
  p.l('M66 -4C84 -16 78 -52 92 -72L118 -98', '#2b353b', 19).l('M64 -8C80 -20 74 -54 88 -76L114 -102', '#8b9aa3', 8);
  p.g('translate(118 -98) rotate(-45)', () => p.p('M0 -14H8V14H0Z', '#cfd8dd').p('M8 -13C40 -19 70 -17 92 -15Q102 -13 102 0Q102 13 92 15C70 17 40 19 8 13Z', p.lin(0, -18, 0, 18, [0, '#e8c08a'], [0.4, '#b57b41'], [1, '#6f4420'])).l('M20 -9C46 -13 70 -11 88 -9', '#ffe9c6', 3.4, { o: 0.8 }));
});
const Troffel = ({ x, y, h, last }: { x: number; y: number; h: number; last: number }) => (
  <g transform={`${zet(x, y, h)} scale(.72)`}>
    {troffel()}
    {last > 0.02 && <g transform={`translate(-2 6) scale(${r1(last * 10) / 10} ${r1(last * 9) / 10}) translate(-47 -78)`}>{specie()}</g>}
    <Vat op={[42.5, -37.5]} as={-45} s={1.02} arm={[52, 50]} wie={BRAM} />
  </g>
);

/** The hand that holds a brick at its middle (`x`, `y`): the mason stands on our side, his fingers go over the top to the back. */
const Steenhand = ({ x, y, s = 0.62 }: { x: number; y: number; s?: number }) => <Onderarm v="rust" x={x - 7 * s} y={y + 20 * s} rotate={24} scale={s} el={[x - 58, y + 78]} {...BRAM} />;

const metselen = (t: number): JSX.Element => {
  // Spread the bed, lay the brick, press it down and against the other one, cut off what comes out
  const [tx, ty, th, last] = langs(t, [0, 74, 46, -16, 1], [0.1, 37, 72, -8, 1], [0.4, 88, 74, 6, 0.3], [0.48, 100, 60, 0, 0.26], [0.62, 96, 58, -4, 0.24], [0.72, 32, 91, 10, 0.24], [0.76, 34, 89.5, 6, 0.24], [0.92, 66, 89, 4, 0.42], [1, 84, 72, 0, 0.5]);
  const gelegd = langs(t, [0, 0], [0.1, 0], [0.4, 1], [1, 1])[0];
  const [sx, sy] = langs(t, [0, 60, -60], [0.38, 60, -60], [0.52, 104, 262], [0.6, 92, 289], [0.66, 84, 296], [1, 84, 296]);
  const [hx, hy] = langs(t, [0, 0, 0], [0.67, 0, 0], [0.82, -90, 40], [1, -330, 300]);
  const uit = zacht(t, 0.58, 0.68) * 7;
  const af = langs(t, [0, 84], [0.76, 84], [0.9, 232], [1, 232])[0];
  return (
    <g className="echt">
      {muur()}
      <g transform="scale(.25)">{bed(84, 84 + 296 * gelegd)}</g>
      {t > 0.38 && <g transform={zet(sx / 4, sy / 4)}>{nieuw()}</g>}
      {uit > 0.5 && af < 231 && <path d={`M${r1(af / 4)} 85.6${Array.from({ length: 9 }, (_, i) => { const x = af + ((232 - af) * (i + 0.5)) / 9; return `Q${r1(x / 4)} ${r1(86.6 + uit * (0.35 + los(i + 3) * 0.35))} ${r1((af + ((232 - af) * (i + 1)) / 9) / 4)} 87.4`; }).join('')}V84.4H${r1(af / 4)}Z`} fill={tint(MORTEL, -0.05)} />}
      {t > 0.36 && t < 1 && <Steenhand x={(sx + 70 + hx) / 4} y={(sy + hy) / 4} />}
      <Troffel x={tx} y={ty} h={th} last={last} />
    </g>
  );
};

/* "de metseltouw": the brick is laid until its top edge is level with the line. */
const lijnmuur = teken('vak-lijnmuur', (p) => {
  p.grond(240, 402, 220, 14);
  metselwerk(p, 20, 170, 440, 226, { sl: 74, sh: 28.2, kap: 'M20 396V170H94V198H131V226H168V282H312V226H349V198H386V170H460V396Z' });
  p.p(blok(170, 276, 144, 8, 3), '#cbbfae');
});
const lijn = teken('vak-lijn', (p) => {
  p.l('M94 254H386', '#8f3f06', 7, { o: 0.5, t: 'translate(0 3)' }).l('M94 253H386', '#ff8a2a', 4.6);
  for (const x of [72, 380]) p.p(blok(x, 240, 28, 28, 3), p.lin(0, 240, 0, 268, [0, '#edc994'], [1, '#a5713e'])).l(`M${x + 9} 240V268M${x + 17} 240V268`, '#ff8a2a', 4);
});
const lijnsteen = teken('vak-lijnsteen', (p) => p.p(blok(172, 255, 70, 22, 2), p.lin(0, 255, 0, 277, [0, '#cf7a5c'], [1, '#8f4430'])).l('M174 256.500H240', '#eeb59f', 1.8, { o: 0.8 }));

/* "het voegijzer": the mortar goes from the hawk into the raked joint, a bit at a time, and is struck smooth. */
const voegmuur = teken('vak-voegmuur', (p) => {
  metselwerk(p, 8, 120, 464, 252, { sl: 156, sh: 84, voeg: 20, mortel: '#7d7468' });
  p.p(blok(8, 194, 464, 20), p.lin(0, 194, 0, 214, [0, '#2e2925', 0.75], [1, '#5b5249', 0.4]));
});
const voeg = teken('vak-voeg', (p) => p.p(blok(8, 193, 464, 21), p.lin(0, 193, 0, 214, [0, '#a9a49a'], [0.3, '#dedad2'], [1, '#c3beb4'])).l('M8 195H472', '#6f695f', 2, { o: 0.6 }));
const voegbord = teken('vak-voegbord', (p) => {
  p.p('M-92 0H92L78 16H-78Z', p.lin(0, 0, 0, 16, [0, '#c08a4e'], [1, '#7d5227'])).p('M-92 0L-74 -14H100L92 0Z', p.lin(-92, 0, 92, 0, [0, '#f0cb98'], [1, '#c58f4f']));
  p.p('M-14 16H14L11 70Q0 76 -11 70Z', p.lin(-14, 0, 14, 0, [0, '#c58f4f'], [0.4, '#e4bd88'], [1, '#7d5227']));
});
const voegijzer = teken('vak-voegijzer', (p) => {
  p.p('M-118 -7H20V7H-112Q-120 4 -118 -7Z', p.lin(0, -7, 0, 7, [0, '#f1f5f7'], [0.5, '#a7b4bc'], [1, '#56646d']));
  p.l('M18 0C40 0 34 34 50 40L72 47', '#56646d', 12).l('M18 -3C40 -3 36 30 52 36L72 43', '#dbe3e7', 4);
  p.g('translate(70 46) rotate(18)', () => p.p('M0 -11H9V11H0Z', '#cfd8dd').p('M9 -12C40 -18 74 -17 98 -13Q106 0 98 13C74 17 40 18 9 12Z', p.lin(0, -17, 0, 17, [0, '#e8c08a'], [0.45, '#b57b41'], [1, '#6f4420'])));
});
const VOEG: number[][] = [[0, 26, 0], [0.06, 30, 13], [0.16, 34, 0], [0.26, 58, 0], [0.33, 54, 13], [0.43, 58, 0], [0.55, 80, 0], [0.62, 76, 13], [0.71, 78, 0], [0.8, 92, 0], [0.86, 50, -5], [0.9, 40, 0], [1, 92, 0]];
const voegen = (t: number) => {
  // Three times: take a strip off the hawk, push it into the joint; then one long stroke to finish it
  const [x, z] = langs(t, ...VOEG);
  const vol = Math.max(...VOEG.filter(([m, , d]) => m <= t && d === 0).map(([, v]) => v), z < 1 ? x : 0) ;
  const bx = langs(t, [0, 34], [0.26, 50], [0.55, 72], [0.8, 84], [1, 84])[0];
  const rest = 1 - 0.7 * zacht(t, 0.05, 0.7);
  const by = langs(t, [0, 60], [0.78, 60], [0.9, 72], [1, 72])[0];
  return (
    <g className="echt">
      {voegmuur()}
      <Tot id="voeg" w={vol + 18}>{voeg()}</Tot>
      <Vat v="sleutel" op={[bx - 12, by + 13]} as={90} s={0.7} arm={[-62, 26]} wie={JADA} />
      <g transform={zet(bx - 12, by)}>
        {voegbord()}
        <path d={`M-17 -1.6Q-16 ${r1(-9 * rest - 2)} -4 ${r1(-11 * rest - 2)}Q10 ${r1(-10 * rest - 2)} ${r1(14 + 4 * rest)} -1.6Q0 .8 -17 -1.6Z`} fill="#c3beb4" />
        <path d={`M-13 ${r1(-6 * rest - 2)}Q-8 ${r1(-9.500 * rest - 2)} 2 ${r1(-9.500 * rest - 2)}`} fill="none" stroke="#efece6" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g transform={zet(x, 50.900 + z, z > 0 ? z * 0.6 : z)}>
        {voegijzer()}
        <Vat op={[30.500, 15.500]} as={18} s={0.86} arm={[22, 62]} wie={JADA} />
      </g>
    </g>
  );
};

export default {
  // "de metseltroffel": the mason's trowel — it spreads the mortar, the brick goes in it, the trowel cuts off what comes out.
  'w.metseltroffel': () => <Film ms={5000} draw={metselen} />,

  // "de metseltouw": the builder's line — a brick is laid level with the line that hangs along the wall.
  'w.metseltouw': () => (
    <g className="echt">
      {lijnmuur()}
      <Film ms={3000} draw={(t) => {
        const [x, y, hx, hy] = langs(t, [0, 22, -58, 0, 0], [0.4, 5, -9, 0, 0], [0.56, 1.5, -2, 0, 0], [0.64, 0, -0.9, 0, 0], [0.7, 0, 0, 0, 0], [0.76, 0, 0, 0, 0], [1, 0, 0, -78, 60]);
        return (
          <>
            <g transform={zet(x, y)}>{lijnsteen()}</g>
            {lijn()}
            {t < 1 && <Steenhand x={51.500 + x + hx} y={64 + y + hy} s={0.5} />}
          </>
        );
      }} />
    </g>
  ),

  // "het voegijzer": the jointer — from the hawk it pushes mortar into the joint between the bricks and strikes it smooth.
  'w.voegijzer': () => <Film ms={4800} draw={voegen} />,
} as Record<string, () => JSX.Element>;
