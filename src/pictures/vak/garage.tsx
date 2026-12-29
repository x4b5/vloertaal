import type { JSX } from 'react';
import { peilbuis } from '../echt/achttiende';
import { motor } from '../echt/alledag';
import { wisselArm, wisselKop, wisselOnder, wisselWiel } from '../echt/apparaten';
import { oliedruppel, peilstok } from '../echt/gieten';
import { oliekan, smeertand } from '../echt/huisspul';
import { blok, teken } from '../echt/teken';
import { carter, lekbak, plug, vetHendel, vetspuit } from '../echt/werkdingen';
import { Film } from '../film';
import { Ground, PAL, r1, type Pt } from '../kit';
import { draai } from '../mens/hand';
import { AMINA, BRAM, HENK, JADA, Tot, Vat, langs, zet } from './delen';

/* The garage. */

/** The side of a car, close by: the wheel arch, the door and the sill the jack goes under. */
const zijkant = teken('vak-autozijde', (p) => {
  p.p('M20 -80H500V96H-20Z', p.lin(0, -80, 0, 96, [0, '#dcebf2'], [1, '#7f9fb0'])).p('M270 -80H296L286 96H252Z', '#1d2a33');
  p.p('M-40 84H520V300H262A142 142 0 0 0 -22 300H-40Z', p.lin(0, 84, 0, 300, [0, '#7fb0dc'], [0.16, '#3f7fb8'], [0.6, '#2a639a'], [1, '#17406a']));
  p.p('M262 300H520V326H254C258 318 262 310 262 300Z', p.lin(0, 300, 0, 326, [0, '#59646c'], [1, '#1b2125'])).l('M-40 92H520', '#d5e8f6', 4, { o: 0.7 });
  p.l('M262 300A142 142 0 0 0 -22 300', '#0f2c4a', 7).l('M286 90V228C284 262 274 284 266 300', '#0f2c4a', 4).l('M290 92V228', '#8dbbe0', 2, { o: 0.7 }).l('M-40 176C120 164 300 164 520 176', '#a9d0ef', 4, { o: 0.45 });
  p.p(blok(330, 124, 62, 16, 8), '#17406a').p(blok(328, 119, 62, 14, 7), p.lin(0, 119, 0, 133, [0, '#cfe3f2'], [1, '#4c86b8']));
});
const voorwiel = teken('vak-voorwiel', (p) => {
  p.e(120, 300, 119, 119, p.rad(120, 300, 119, 119, [0, '#2b343a'], [0.8, '#22292e'], [0.92, '#39434a'], [1, '#0d1113'])).e(120, 300, 96, 96, 'none', { stroke: '#4b565e', sw: 2 });
  p.e(120, 300, 80, 80, p.lin(60, 230, 180, 370, [0, '#f4f7f8'], [0.6, '#9aa7af'], [1, '#59646c'])).e(121, 301, 70, 70, '#1d2428');
  for (let i = 0; i < 5; i++) p.p('M108 288L104 232H136L132 288Z', p.lin(104, 0, 136, 0, [0, '#ffffff'], [0.5, '#c8d2d8'], [1, '#8b98a1']), { t: `rotate(${i * 72} 120 300)` });
  p.e(120, 300, 25, 25, p.lin(100, 280, 140, 320, [0, '#ffffff'], [1, '#8b98a1'])).e(120, 300, 8, 8, '#59646c');
});

const st = (d: string, kleur: string, w: number, k = '') => <path key={d + k} d={d} fill="none" stroke={kleur} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const lijn = (...q: Pt[]) => q.map((a, i) => `${i ? 'L' : 'M'}${r1(a[0])} ${r1(a[1])}`).join('');
/** A bar with a dark edge and a light side. */
const staaf = (kleur: string, licht: string, w: number, ...q: Pt[]) => <g key={lijn(...q)}>{st(lijn(...q), PAL.slateDark, w + 1)}{st(lijn(...q), kleur, w)}<g transform="translate(-.4 -.6)">{st(lijn(...q), licht, w * 0.3)}</g></g>;

export default {
  // "de krik": the jack — the crank turns the screw, the screw pulls the two corners together, so the top goes up. First
  // the car rises on its springs, only then does the wheel come off the ground.
  'w.krik': () => (
    <Film ms={4600} draw={(t) => {
      const u = langs(t, [0, 0], [0.06, 0], [0.9, 1], [1, 1])[0];
      const op = 12 * u;
      const top: Pt = [82, 81.5 - op];
      const B: Pt = [82, 104];
      const h = (B[1] - top[1] - 3) / 2;
      const w = Math.sqrt(19 * 19 - h * h);
      const my = (B[1] + top[1] + 1) / 2;
      const [L, R]: Pt[] = [[82 - w * 0.9, my - w * 0.16], [82 + w * 0.9, my + w * 0.16]];
      const g = u * 360 * 5 + 20;
      const [c, s] = [Math.cos((g * Math.PI) / 180), Math.sin((g * Math.PI) / 180)];
      const C: Pt = [R[0] + 8, R[1] + 1.6];
      const K: Pt = [C[0] + 2.4 * c, C[1] + 6 * s];
      const E: Pt = [K[0] + 15, K[1] + 3];
      return (
        <g className="echt">
          <Ground cx={62} cy={106} rx={62} ry={4} />
          <clipPath id="vak-krik"><rect x="2" y="3" width="116" height="103" rx="8" /></clipPath>
          <g clipPath="url(#vak-krik)">
            <circle cx="30" cy={r1(75 - op)} r="35.4" fill="#0f1417" />
            <g transform={zet(0, -op)}>{zijkant()}</g>
            <g transform={zet(0, -Math.max(0, op - 5))}>{voorwiel()}</g>
          </g>
          <path d="M70 107L73 103H92L95 107Z" fill="#39434a" />
          {staaf('#d9a400', '#ffe27a', 3.4, [top[0] - 1, top[1] + 2], L, [B[0] - 1, B[1] - 1])}
          {st(lijn([L[0] - 3, L[1] - 0.6], C), '#59646c', 2.4)}{st(lijn([L[0] - 3, L[1] - 0.6], C), '#dfe6ea', 1)}
          {staaf('#ffc400', '#fff0a8', 3.4, [top[0] + 1, top[1] + 2], R, [B[0] + 1, B[1] - 1])}
          {[L, R].map((q) => <circle key={q[0]} cx={r1(q[0])} cy={r1(q[1])} r="2.6" fill="#59646c" stroke="#20272c" strokeWidth=".6" />)}
          <path d={`M74.500 ${r1(top[1])}H89.500V${r1(top[1] + 3)}H74.500Z`} fill="#39434a" />
          {staaf('#8d99a1', '#ffffff', 2, C, K, E)}
          <Vat v="mes" op={[E[0] - 5, E[1] - 1]} as={11} s={0.6} arm={[42, -40]} wie={BRAM} />
        </g>
      );
    }} />
  ),

  // "de bandenwisselaar": the tyre changer — the head comes down onto the rim, then the table turns the wheel under it.
  'w.bandenwisselaar': () => (
    <Film ms={4600} draw={(t) => {
      const [z, g] = langs(t, [0, -24, 0], [0.2, 0, 0], [0.28, 0, 0], [0.94, 0, 400], [1, 0, 400]);
      return (
        <g className="echt">
          {wisselOnder()}
          {wisselWiel(g + 20)}
          <g transform={zet(0, z)}>{wisselKop()}</g>
          {wisselArm()}
        </g>
      );
    }} />
  ),

  // "de aftapplug": the drain plug — unscrewed out of the bottom of the sump; the oil runs out, the tray fills.
  'w.aftapplug': () => (
    <Film ms={4600} draw={(t) => {
      const [x, y, draaid] = langs(t, [0, -53, -19, 0], [0.12, -53, -17, 1], [0.24, -53, -11, 2], [0.36, -53, -4, 3], [0.44, -40, 0, 3], [0.6, -9, 0, 3], [1, -9, 0, 3]);
      const wrik = Math.sin(draaid * Math.PI * 2) * 7;
      const straal = langs(t, [0, 0], [0.37, 0], [0.47, 45], [1, 45])[0];
      const vol = langs(t, [0, 0], [0.46, 0], [1, 1])[0];
      const b = 43 + straal;
      return (
        <g className="echt">
          {lekbak()}
          {vol > 0 && <ellipse cx="43" cy={r1(91.5 - vol * 3)} rx={r1(8 + 19.5 * Math.min(1, vol * 1.8))} ry={r1(1 + 1.4 * Math.min(1, vol * 1.8))} fill="#8a5c0e" />}
          {vol > 0 && <ellipse cx="43" cy={r1(91.2 - vol * 3)} rx={r1(5.5 + 1.2 * Math.sin(t * 90))} ry="1.1" fill="#e0a92c" />}
          {carter()}
          {straal > 0 && (
            <>
              <path d={`M40.500 43H45.500C44.800 ${r1(43 + straal * 0.4)} 45 ${r1(43 + straal * 0.8)} 46 ${r1(b)}Q43 ${r1(b + 2.6)} 40.200 ${r1(b)}C41.300 ${r1(43 + straal * 0.8)} 41.200 ${r1(43 + straal * 0.4)} 40.500 43Z`} fill="#9c6a12" />
              <path d={`M42 44C42.300 ${r1(43 + straal * 0.5)} 42 ${r1(43 + straal * 0.8)} 41.800 ${r1(b - 1)}`} fill="none" stroke="#ffe39a" strokeWidth=".9" opacity=".75" />
            </>
          )}
          <Tot id="plug" y={x < -45 ? 43 : -20} h={160}><g transform={zet(x, y)}><g transform="translate(96 70) scale(.75) translate(-96 -70)">{plug()}</g></g></Tot>
          <Vat v="mes" op={[96 + x, 72.5 + y]} as={90 + wrik} s={1.15} arm={[60, 22]} wie={AMINA} />
        </g>
      );
    }} />
  ),

  // "de oliepeilstok": the dipstick — drawn up out of its tube, then held level: the oil on its tip shows how much there is.
  'w.oliepeilstok': () => {
    const G: Pt = [20, 57];
    return (
      <Film ms={4400} draw={(t) => {
        // (x, y) is the ring, h the direction of the stick from ring to tip
        const [x, y, h] = langs(t, [0, 24.5, 45, 112], [0.12, 24.5, 45, 112], [0.5, 47, -9, 112], [0.62, 46, 2, 95], [0.85, 33, 22, 38], [1, 33, 22, 38]);
        const binnen = t < 0.5;
        const [gx, gy] = draai([15, 0], h);
        return (
          <g className="echt">
            <g transform="translate(-6 46) scale(.6)">{motor()}</g>
            {peilbuis()}
            <Tot id="stok" h={binnen ? 20 + G[1] + 0.6 : 180}><g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(h)}) scale(.72)`}>{peilstok()}</g></Tot>
            {t > 0.86 && <g opacity={r1((t - 0.86) * 7.2)}><g transform="translate(-13 -5)">{oliedruppel()}</g></g>}
            <Vat v="mes" op={[x + gx, y + gy]} as={h} s={0.66} arm={draai([60, 0], h * 0.8 - 58)} wie={HENK} />
          </g>
        );
      }} />
    );
  },

  // "het smeerpistool": the grease gun — its coupler sits on the nipple; with every squeeze fresh grease comes out by the shaft.
  'w.smeerpistool': () => (
    <Film ms={4400} draw={(t) => {
      const [k, vet] = langs(t, [0, 1, 0], [0.08, 1, 0], [0.24, 0, 0.35], [0.36, 1, 0.35], [0.52, 0, 0.7], [0.64, 1, 0.7], [0.82, 0, 1], [1, 0, 1]);
      const r = 3 + 6 * vet;
      return (
        <g className="echt" strokeLinejoin="round">
          <Ground cx={86} cy={104} rx={26} ry={4} />
          <polygon points="106,104 106,84 113.2,74.4 113.2,94.4" fill={PAL.slate} />
          <polygon points="70,84 106,84 113.2,74.4 77.2,74.4" fill={PAL.mist} />
          <rect x="70" y="84" width="36" height="20" fill={PAL.steel} />
          {vet > 0.02 && <path d={Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const q = r * (1 + 0.13 * Math.sin(i * 2.6)); return `${i ? 'L' : 'M'}${r1(88 + q * Math.cos(a))} ${r1(95 + q * Math.sin(a) + vet)}`; }).join('') + 'Z'} fill={PAL.yellowShade} stroke={PAL.yellowShade} strokeWidth="2" />}
          {vet > 0.3 && <path d={`M${r1(88 - r * 0.8)} ${r1(95 - r * 0.45)}A${r1(r * 0.95)} ${r1(r * 0.95)} 0 0 1 88 ${r1(95 - r * 0.85)}`} fill="none" stroke={PAL.yellowLight} strokeWidth="1.4" strokeLinecap="round" />}
          <circle cx="88" cy="95" r="5" fill={PAL.mist} /><circle cx="88" cy="95" r="2.4" fill={PAL.slate} />
          <rect x="88.100" y="73.200" width="7" height="6" rx="1" fill={PAL.slateDark} />
          <path d="M80 40Q104 40 91.600 49.200V63.200" fill="none" stroke={PAL.ink} strokeWidth="4.4" strokeLinecap="round" />
          <path d="M80 40Q104 40 91.600 49.200" fill="none" stroke={PAL.slate} strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
          <rect x="86.600" y="61.200" width="10" height="13" rx="2.500" fill={PAL.steel} />
          <g transform={zet(0, 0, -13 * k + 9, [76, 42])}>{vetHendel()}</g>
          {vetspuit()}
          <Vat v="pistool" op={[69 + 1.2 * k, 61]} as={99 - 4 * k} s={0.95 + 0.04 * k} arm={[-60, 14]} wie={BRAM} />
        </g>
      );
    }} />
  ),

  // "het oliekannetje": the oil can — tipped until a drop falls on the teeth; then the wheel turns and takes the oil along.
  'w.oliekannetje': () => (
    <Film ms={4400} draw={(t) => {
      const [h, val, g] = langs(t, [0, -24, 0, 0], [0.24, 0, 0, 0], [0.34, 0, 0.12, 0], [0.48, 0, 1, 0], [0.56, 0, 1, 0], [0.96, 0, 1, 65.5], [1, 0, 1, 65.5]);
      const S: Pt = [12, 56];
      const nog = t > 0.7 ? langs(t, [0.7, 0], [0.9, 0.12], [1, 0.12])[0] : 0;
      const v = t < 0.5 ? val : nog;
      const drup = t < 0.24 || (t > 0.5 && t < 0.7) ? 0 : Math.min(1, v * 8);
      return (
        <g className="echt" transform="translate(26 32) scale(.6)">
          <Ground cx={93} cy={109} rx={22} ry={3.6} />
          <g transform={`translate(94 88.500) rotate(${r1(g)})`}>{smeertand()}</g>
          {drup > 0 && <path transform={`translate(102.500 ${r1(52 + (t < 0.5 ? v * 16 : v * 8))}) scale(${r1(drup)})`} d="M0 -4Q4 1.500 4 4.500A4 4 0 0 1 -4 4.500Q-4 1.500 0 -4Z" fill={PAL.yellowShade} stroke="#8a5a0c" strokeWidth=".5" />}
          {t > 0.48 && <ellipse cx="0" cy="0" rx="6" ry="2.4" fill="#d99a1c" opacity=".85" transform={`rotate(${r1(g)} 94 88.500) translate(101 70) rotate(20)`} />}
          <g transform={zet(0, 0, h, S)}>
            {oliekan()}
            <path d="M50 24L23 28" stroke="#5d6a72" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M50 24L23 28" stroke="#c3ced4" strokeWidth="3.4" strokeLinecap="round" />
            <Vat v="zijgreep" spiegel op={[10.5, 47]} as={-68} s={2} arm={[-60, -5]} wie={JADA} />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
