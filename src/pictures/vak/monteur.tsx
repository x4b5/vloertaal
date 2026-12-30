import { pakt } from '../mens/meet';
import type { JSX } from 'react';
import { bekLos, bekVast, schroefVoet, spilkop, werkstuk } from '../echt/metaal';
import { moersleutel, openmachine } from '../echt/figspul';
import { profielBand, profielHuis, profielPen } from '../echt/gieten';
import { crank, kettingblad, kettingkrans, kettingpad, oliedrup, trapper } from '../echt/signaal';
import { bluscilinder, vlam } from '../echt/vijfentwintigste';
import { kraanlek, kraansleutel } from '../echt/vijfde';
import { bandOverLading, ratel, ratelHendel } from '../echt/vijftiende';
import { vijl } from '../echt/zevende';
import { Figure } from '../bust';
import { Film } from '../film';
import { gewricht, recht } from '../gang';
import { Ground, Hand, PAL, SKIN, r1, type Pt } from '../kit';
import { Onderarm, draai } from '../mens/hand';
import { AMINA, BRAM, Vat, zacht, zet } from './delen';

/* The mechanic, the fire extinguisher, and the load that is tied down. */

/** Ratchet strokes on a nut: `n` times from `a` degrees back to 0, off the nut on the way back. The turn, and how far off. */
const slagen = (t: number, n: number, a: number): [number, number] => {
  if (t >= 1) return [0, 0];
  const r = t * (n - 0.4);
  const p = r - Math.floor(r);
  return p < 0.6 ? [a * (1 - zacht(p, 0.04, 0.56)), 0] : [a * zacht(p, 0.68, 0.92), zacht(p, 0.6, 0.68) - zacht(p, 0.92, 1)];
};
const DRUP = 'M0 0C2.500 4 4 6 4 8.500A4 4 0 0 1 -4 8.500C-4 6 -2.500 4 0 0Z';
const K = ({ d, f }: { d: string; f: string }) => <path d={d} fill={f} />;
const ring = (p: Pt[]) => `${p.map((q, i) => `${i ? 'L' : 'M'}${r1(q[0])} ${r1(q[1])}`).join('')}Z`;

export default {
  // "de onderhoudsmonteur": the maintenance technician — Jada in blue overalls turns the nut of the machine tight, to the
  // right; a red padlock hangs from her belt (to lock the machine off before she works on it).
  'w.onderhoudsmonteur': () => (
    <Film ms={4200} draw={(t) => {
      const [a, uit] = slagen(t, 3, -42);
      const h = 35 + a;
      const [gx, gy] = draai([-27.500 - uit * 3, -4.500], h);
      // Her hand round the handle from behind it: the fingers come round to us
      const g = pakt('jada', 'vuist', [(84 + gx - 41) / 0.94, (63 + gy - 105) / 0.94], h + 180, false, 1.2);
      const hand: Pt = g.pols;
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <Ground cx={60} cy={104} rx={50} ry={4} />
          {openmachine()}
          <g transform={`${zet(84, 63, h)} translate(${r1(-84 - uit * 5)} -63)`}>{moersleutel()}</g>
          <Figure who="jada" x={41} y={105} s={0.94} step={0.35} expr="neutral" gaze={[1, 0.8]} clothes={[PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade, PAL.blue, PAL.blueShade]} hand={false} near={[gewricht([5, -72], hand, 15, 14, -1), hand]}
            wear={<>
              <path d="M-8.600 -51.600Q0 -49.400 8.800 -51.200" fill="none" stroke={PAL.slate} strokeWidth="2.600" />
              <path d="M-6 -48V-50.400Q-6 -53 -3 -53Q0 -53 0 -50.400V-48" fill="none" stroke={PAL.steel} strokeWidth="1.800" />
              <rect x="-7.600" y="-48.400" width="9.200" height="8" rx="1.400" fill={PAL.red} />
            </>}>{g.hand}</Figure>
        </g>
      );
    }} />
  ),

  // "de reparatie": the repair — the spanner turns the nut under the tap tight, to the right (away from us at the left);
  // with each stroke the tap drips less. In the still picture one drop falls: that is what is repaired.
  'w.reparatie': () => (
    <Film ms={4600} draw={(t) => {
      const [a, uit] = slagen(t, 3, 1);
      const c = Math.cos(a * 0.9);
      const s = Math.sin(a * 0.9);
      // The spanner lies flat: it turns in a plane that we see from a little above
      const vlak = (x: number, y: number): Pt => [48.500 + (x - 48.500) * c - uit * 7, y - (x - 48.500) * s * 0.42 + uit * 2];
      const [hx, hy] = vlak(12, 81);
      const val = t >= 1 ? [0, 0.55] : [0.02, 0.17, 0.34, 0.56, 0.84].map((m) => (t - m) / 0.16);
      return (
        <g>
          <g transform="translate(14 0)">{kraanlek()}</g>
          {val.map((u, i) => u >= 0 && u < 1 && <path key={i} d={DRUP} transform={`${zet(92, 45 + 42 * u * u)} scale(${r1(Math.min(1, 0.75 + u))})`} fill="#3a97d4" />)}
          <g transform={`translate(${r1(48.500 - uit * 7)} ${r1(78 + uit * 2)}) matrix(${c.toFixed(3)} ${(-s * 0.42).toFixed(3)} 0 1 0 0) translate(-48.500 -78)`}>{kraansleutel()}</g>
          <Hand pose="fist" x={r1(hx + 7)} y={r1(hy + 17)} rotate={r1(-14 - a * 12)} scale={0.8} mirror skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={50} />
        </g>
      );
    }} />
  ),

  // "blussen": to put out a fire — the nozzle points at the foot of the fire and sweeps from side to side; the flames get
  // lower. One hand squeezes the levers on top, the other holds the nozzle.
  'w.blussen': () => (
    <Film ms={4600} draw={(t) => {
      const aan = recht(t, 0.03, 0.14);
      const w = t >= 1 ? 0 : Math.sin(t * Math.PI * 6) * (1 - zacht(t, 0.85, 1));
      const h = 1.16 - 0.3 * zacht(t, 0.16, 0.95);
      const l = t >= 1 ? 0 : Math.sin(t * 60) * 0.03;
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <g transform={`translate(88.500 105) scale(${(h * 0.5 + 0.48 - l).toFixed(3)} ${(h + l).toFixed(3)}) translate(-88.500 -105)`}>{vlam()}</g>
          {bluscilinder()}
          <Hand pose="grip" x={11.500} y={33} rotate={30} mirror scale={0.6} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} arm={95} />
          <g transform={`rotate(${r1(w * 4)} 47 80)`}>
            <path d="M42 77.700L65 85.400" stroke={PAL.slateDark} strokeWidth="7" />
            <Hand pose="grip" x={49.200} y={89.600} rotate={18} scale={0.6} skin={SKIN.jada} sleeve={['#f0bb22', PAL.yellowShade]} arm={73} />
            {aan > 0 && (
              <g transform={`translate(64 86) scale(${aan.toFixed(2)} ${(aan * (1 + l)).toFixed(3)}) skewY(${r1(w * 4)}) translate(-64 -86)`}>
                <K d="M65 82.600C72 80 78 80 84 81Q92 79 96 84Q104 82 108 87Q115 88 114 94Q118 99 112 104Q104 109 94 107Q84 109 78 103C73 99 69 92 63.600 88Z" f="#c9d4db" />
                <K d="M65 83.600C72 82 79 82.600 85 83Q91 82 95 86Q102 84 106 89Q112 90 111 95Q113.600 99 108 102.400Q101 106 93 104Q85 105.600 80 100.600C75 97 70 91 64.400 87Z" f="#eef3f6" />
                <path d="M84 86Q88 84 92 88Q86 90 88 95M100 89Q105 91 102 96M88 100Q93 97 98 100.600" transform={`translate(${r1(((t * 40) % 5) * (t < 1 ? 1 : 0))} 0)`} fill="none" stroke="#b9c7d0" strokeWidth="2" />
              </g>
            )}
          </g>
        </g>
      );
    }} />
  ),

  // "de folie": the wrap — the pallet turns on the table of the wrapping machine; the roll begins at the bottom, over the
  // edge of the pallet, and goes up, each turn half over the one before.
  'w.folie': () => (
    <Film ms={4600} draw={(t) => {
      const n = 3;
      const g = 28 + 360 * n * (t - 1);
      const op = 36 + 52 * (1 - recht(t, 0.1, 0.92));
      const [cx, R] = [46, 33];
      // The corners of a square block seen from a little above, turned by `g`
      const hoek = (i: number, r = R): Pt => { const a = ((g + 45 + i * 90) * Math.PI) / 180; return [cx + r * Math.SQRT2 * 0.78 * Math.sin(a), 11 * (r / R) * Math.cos(a)]; };
      const zijden = [0, 1, 2, 3].filter((i) => hoek(i + 1)[0] > hoek(i)[0]);
      const lap = (i: number, y0: number, y1: number, a = 0, b = 1, r = R): Pt[] => {
        const [p, q] = [hoek(i, r), hoek(i + 1, r)];
        const m = (k: number, y: number): Pt => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k + y];
        return [m(a, y0), m(b, y0), m(b, y1), m(a, y1)];
      };
      const dek = (y: number, r = R) => ring([0, 1, 2, 3].map((i) => { const [x, z] = hoek(i, r); return [x, z + y] as Pt; }));
      const licht = (i: number) => hoek(i + 1)[1] > hoek(i)[1];
      const rand = Math.max(...[0, 1, 2, 3].map((i) => hoek(i)[0]));
      return (
        <g strokeLinejoin="round" className="echt">
          <ellipse cx={cx} cy="99" rx="43" ry="12" fill="#59656c" />
          <ellipse cx={cx} cy="96.500" rx="43" ry="12" fill="#aab6bc" />
          <ellipse cx={cx} cy="96.500" rx="40" ry="10.800" fill="#c9d3d8" />
          {/* The pallet and the boxes on it */}
          {zijden.map((i) => <g key={i}><K d={ring(lap(i, 86, 95))} f="#6b4522" />{[0, 0.4, 0.8].map((a) => <K key={a} d={ring(lap(i, 88, 95.500, a, a + 0.2))} f={licht(i) ? '#c58f55' : '#97683a'} />)}<K d={ring(lap(i, 85.500, 88.500))} f={licht(i) ? '#dcaa70' : '#a8743f'} /></g>)}
          {zijden.map((i) => <g key={i}><K d={ring(lap(i, 38, 85.500, 0, 1, 31))} f={licht(i) ? '#dcab70' : '#b17d42'} />{[38, 62].map((y) => <K key={y} d={ring(lap(i, y, y + 7, 0.2, 0.3, 31)) + ring(lap(i, y, y + 7, 0.7, 0.8, 31))} f="#f1dcb4" />)}<path d={`M${lap(i, 62, 62, 0, 1, 31).slice(0, 2).map((q) => q.map(r1).join(' ')).join('L')}M${lap(i, 38, 85.5, 0.5, 0.5, 31).slice(1, 3).map((q) => q.map(r1).join(' ')).join('L')}`} stroke="#7d5426" strokeWidth="1.200" fill="none" /></g>)}
          <K d={dek(38, 31)} f="#eecb98" />
          {/* The film that is round it */}
          {t > 0.02 && zijden.map((i) => (
            <g key={i}>
              <K d={ring(lap(i, op, 91))} f={licht(i) ? 'rgba(178,226,247,.62)' : 'rgba(120,186,220,.62)'} />
              <K d={ring(lap(i, op + 2, 90, 0.12, 0.2)) + ring(lap(i, op + 2, 90, 0.26, 0.29))} f="rgba(255,255,255,.7)" />
              {[80, 69, 58, 47].map((y) => y > op && <path key={y} d={`M${lap(i, y, y).slice(0, 2).map((q) => q.map(r1).join(' ')).join('L')}`} stroke="#fff" strokeWidth=".9" opacity=".7" />)}
            </g>
          ))}
          {t > 0.92 && <K d={dek(38, 33)} f="rgba(178,226,247,.45)" />}
          {/* The film from the roll to the corner, the mast, and the roll on its carriage */}
          <K d={`M${r1(rand)} ${r1(op)}L103 ${r1(op - 2)}V${r1(op + 20)}L${r1(rand)} ${r1(op + 19)}Z`} f="rgba(150,210,238,.6)" />
          <path d="M112 12V103" stroke="#39434a" strokeWidth="9" strokeLinecap="round" />
          <path d="M110.500 13V101" stroke="#7d8b94" strokeWidth="2.500" strokeLinecap="round" />
          <path d="M102 105H118" stroke="#20282e" strokeWidth="5" strokeLinecap="round" />
          <g transform={zet(0, op)}>
            <path d="M103 -4H112M103 24H112" stroke="#d8632a" strokeWidth="4" strokeLinecap="round" />
            <rect x="97.500" y="-2" width="11" height="24" rx="2" fill="#7cc4e6" />
            <rect x="99" y="-1" width="3" height="22" rx="1.500" fill="#e2f5fd" />
            <ellipse cx="103" cy="-2" rx="5.500" ry="2" fill="#4a9fc9" /><ellipse cx="103" cy="-2" rx="2.400" ry=".9" fill="#8a5a30" />
          </g>
        </g>
      );
    }} />
  ),

  // "de spanband": the ratchet strap — the lever goes up and down; at each pull the wheel winds up some strap, and the slack
  // goes out until the strap lies tight on the boxes. At the end the lever is shut.
  'w.spanband': () => (
    <Film ms={4600} draw={(t) => {
      const n = 4;
      const f = t >= 1 ? 0 : (1 - Math.cos(2 * Math.PI * n * t)) / 2;
      const los = 1 - Math.min(1, (Math.floor(t * n) + zacht((t * n) % 1, 0.5, 1)) / n);
      const golf = (y0: number, y1: number, m: number) => {
        const rij = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [m + 2.4 * los * Math.sin(u * Math.PI * 2), y0 + (y1 - y0) * u]; });
        return rij.map(([x, y], i) => `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`).join('');
      };
      const y = 70 - 29 * (1 - 0.92 * f);
      return (
        <g>
          {bandOverLading()}
          <g className="echt" fill="none">
            {[[34.5, 58], [81, 98]].map(([a, b]) => (
              <g key={a}>
                <path d={golf(a, b, 52.750)} stroke="#a84f0c" strokeWidth="9.500" /><path d={golf(a, b, 52.300)} stroke="#f08a34" strokeWidth="8.400" />
                <path d={golf(a, b, 49.500) + golf(a, b, 56)} stroke="#fff0dc" strokeWidth=".8" />
              </g>
            ))}
          </g>
          {ratel()}
          <g transform={`translate(52.750 70) scale(${(1 + 0.16 * f).toFixed(3)} ${(1 - 0.92 * f).toFixed(3)}) translate(-52.750 -70)`}>{ratelHendel()}</g>
          {f > 0.3 && <rect x="38" y={r1(y - 3.4)} width="29.500" height="6.800" rx="3" fill="#20282e" />}
          <Vat v="reling" op={[57, r1(y)]} as={0} s={0.72} arm={[12, 40]} wie={BRAM} />
        </g>
      );
    }} />
  ),

  // "de profielmeter": the tread depth gauge — its foot stands flat on two blocks of the tyre; the pin is pushed down to the
  // bottom of the groove, and the slide shows how deep that is.
  'w.profielmeter': () => (
    <Film ms={3600} draw={(t) => {
      const op = 17 * (1 - zacht(t, 0.34, 0.78));
      const los = 12 * (1 - zacht(t, 0, 0.26));
      return (
        <g transform="translate(29 55) scale(.5)">
          {profielBand()}
          <g transform={zet(0, -los)}>
            <g transform={zet(0, -op)}>
              {profielPen()}
              <Onderarm v="wijs" x={86.1} y={-49.4} rotate={-154} scale={2.07} el={[130, -160]} skin={SKIN.amina} kleur={AMINA.kleur} />
            </g>
            {profielHuis()}
          </g>
        </g>
      );
    }} />
  ),

  // "de vijl": the file — it cuts when it is pushed away, flat over the work in the vise; on the way back it is lifted. One
  // hand on the handle, the other on the tip.
  'w.vijl': () => (
    <Film ms={4200} draw={(t) => {
      const n = 4;
      const r = t >= 1 ? 0.6 : (t * (n - 0.4)) % 1;
      const heen = r < 0.6 ? zacht(r, 0, 0.6) : 1 - zacht(r, 0.62, 1);
      const op = r < 0.6 ? 0 : 3 * Math.sin(Math.PI * recht(r, 0.62, 1));
      const x = -9 + 18 * heen;
      return (
        <g>
          <g transform="translate(12 30) scale(.76)">{schroefVoet()}{werkstuk()}{bekLos()}{bekVast()}{spilkop()}</g>
          {r < 0.6 && Array.from({ length: 5 }, (_, i) => { const u = (t * 6 + i * 0.37) % 1; return <path key={i} d={`M${r1(63 + i * 1.4 + u * 6)} ${r1(48 + u * u * 26)}h1.600`} stroke="#6d7a83" strokeWidth="1.200" opacity={r1((1 - u) * 10) / 10} />; })}
          <g transform={zet(x, -op)}>
            <g transform="translate(62 40) rotate(32) scale(.84) translate(-56 -63)">{vijl()}</g>
            <Vat v="mes" op={[21, 41]} as={180} s={0.74} arm={[-40, 40]} wie={BRAM} />
            <Vat v="kam" op={[94, 41]} as={-20} s={0.8} arm={[20, -60]} wie={BRAM} />
          </g>
        </g>
      );
    }} />
  ),

  // "de ketting": the chain — it runs round the chainring and the sprocket, tooth by tooth: over the top it is pulled to
  // the front, where the pedal is. Before that a drop of oil falls on it.
  'w.ketting': () => (
    <Film ms={4000} draw={(t) => {
      const s = 900 * (1 - recht(t, 0.02, 1));
      const g = (r: number) => r1((s / r) * (180 / Math.PI));
      const [cx, cy, a] = [41, 64, (g(112) * Math.PI) / 180];
      const [px, py] = [-14 * Math.cos(a) - 38 * Math.sin(a), -14 * Math.sin(a) + 38 * Math.cos(a)];
      return (
        <g transform="translate(0 4)">
          <g transform={`rotate(${g(112)} ${cx} ${cy})`}>{kettingblad()}</g>
          <g transform={`rotate(${g(42)} 96 64)`}>{kettingkrans()}</g>
          <g className="echt" transform="scale(.25)" stroke="#171d22" strokeWidth="1.600">
            {kettingpad(((s % 1000) + 1000) % 1000).map(([x, y, h], i) => <path key={i} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1((h * 180) / Math.PI)})`} fill={i % 2 ? '#8b98a1' : '#39434a'} d="M-11 -7.600C-4 -8 -3 -4.600 0 -4.600S4 -8 11 -7.600C17 -5 17 5 11 7.600C4 8 3 4.600 0 4.600S-4 8 -11 7.600C-17 5 -17 -5 -11 -7.600Z" />)}
          </g>
          <g transform={`rotate(${g(112)} ${cx} ${cy})`}>{crank()}</g>
          <g transform={zet(px + 14, py - 38)}>{trapper()}</g>
          {(t < 0.2 || t >= 1) && <g transform={zet(0, t >= 1 ? 0 : 20 * recht(t, 0, 0.2) ** 2)}>{oliedrup()}</g>}
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
