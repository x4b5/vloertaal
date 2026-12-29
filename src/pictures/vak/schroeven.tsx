import type { JSX } from 'react';
import { remKlauw, remSchijf } from '../echt/maten';
import { luchtje, opvangdoek, radiatorHoek, sleuteltje } from '../echt/spulletjes';
import { draaier, kopBoven, schroefdraad, schroeflens, schroefplank } from '../echt/twaalfde';
import { autoruit, geveegd, wisser } from '../echt/tweeendertigste';
import { loodmuur, schietlood } from '../echt/vijfde';
import { kruisschacht, kruisstang, wielboutLos, wielMetMoeren } from '../echt/werkdingen';
import { Film } from '../film';
import { Hand, PAL, SKIN, r1 } from '../kit';
import { Tick } from '../kitMeer';
import { BRAM, Tot, Vat, langs, zacht, zet } from './delen';

/* Screwing, tightening and checking: turned to the right it goes in. */

const RIB = Math.PI / 180;
/** A driver that turns its screw into the plank: from above clockwise, so the ribs in front go to the left. */
function Schroef({ plat, kleur }: { plat: boolean; kleur: string }) {
  const kop = plat ? 'plat' : 'kruis';
  return (
    <Film ms={4200} draw={(t) => {
      // A turn of the wrist, a new hold, the next turn; the screw only goes down while it turns
      const n = 5;
      const u = Math.min(1, t / 0.94) * n;
      const i = Math.min(n - 1, Math.floor(u));
      const slagen = t >= 0.94 ? n : i + zacht(u - i, 0, 0.72);
      const y = -8.5 * (1 - slagen / n);
      const a = slagen * 144;
      return (
        <g className="echt">
          {schroefplank()}
          <Tot id={`draad-${kop}`} h={104.6}>{y < -0.1 && <g transform={zet(0, y)}>{schroefdraad()}</g>}</Tot>
          <g transform={zet(0, y)}>
            {plat ? platte() : kruis()}
            <g transform="scale(.25)">
              {[0, 1, 2, 3, 4, 5].map((k) => {
                const h = (k * 60 - a) * RIB;
                const c = Math.cos(h);
                const x = 188 + Math.sin(h) * 25;
                const w = 4.6 * c;
                return c > 0.12 && <path key={k} d={`M${r1(x - w)} 74Q${r1(x)} 64 ${r1(x + w)} 74L${r1(x + w * 0.85)} 144Q${r1(x)} 152 ${r1(x - w * 0.85)} 144Z`} fill={kleur} opacity=".86" />;
              })}
            </g>
            {/* The hand round the handle: it turns it from the wrist */}
            <g transform={`translate(47 0) scale(${r1((1 - 0.08 * Math.sin((slagen % 1) * Math.PI)) * 100) / 100} 1) translate(-47 0)`}><Vat v="vuist" op={[47, 27]} as={-90} s={0.78} arm={[-52, 30]} wie={BRAM} /></g>
          </g>
          {schroeflens()}
          <g transform={`rotate(${r1(a)} 87 43.250)`}>{plat ? platBoven() : kruisBoven()}</g>
        </g>
      );
    }} />
  );
}
const kruis = draaier(false, '#eeb422');
const platte = draaier(true, '#d5352c');
const [kruisBoven, platBoven] = [kopBoven(false), kopBoven(true)];

/** A wheel nut of the five, the top one 0, to the right around. */
const moer = (i: number): [number, number] => [Math.cos((i * 72 - 90) * RIB) * 62, Math.sin((i * 72 - 90) * RIB) * 62];

export default {
  // "de kruisschroevendraaier": the Phillips screwdriver — its pointed tip in the cross of a screw, which it turns
  // into a plank: clockwise from above, a turn of the wrist at a time, and the screw goes down until it is flush.
  'w.kruisschroevendraaier': () => <Schroef plat={false} kleur="#20282d" />,

  // "de platte schroevendraaier": the flat screwdriver — the same with its straight tip in the one slot.
  'w.platteschroevendraaier': () => <Schroef plat kleur="#20282d" />,

  // "de wielbout": the wheel bolt — the five bolts of a wheel are tightened crosswise: each time the next but one, so that
  // the rim sits flat. The bar of the cross wrench turns clockwise. In front a bolt by itself, with its cone.
  'w.wielbout': () => (
    <Film ms={4600} draw={(t) => {
      const rij = [3, 0, 2, 4, 1];
      const u = Math.min(0.999, t / 0.97) * 5;
      const k = Math.floor(u);
      const f = u - k;
      const [x1, y1] = moer(1);
      // On the nut, turn, off, on to the next
      const [van, naar] = [moer(rij[k]), moer(rij[Math.min(4, k + 1)])];
      const g = t >= 0.97 ? 0 : zacht(f, 0.66, 1);
      const [x, y] = [van[0] + (naar[0] - van[0]) * g - x1, van[1] + (naar[1] - van[1]) * g - y1];
      const er = Math.sin(Math.PI * g) * 20;
      const c = t >= 0.97 ? 1 : Math.cos(zacht(f, 0, 0.64) * 2 * Math.PI);
      return (
        <g className="echt">
          <g transform="translate(26 -2) scale(.78)">
            {wielMetMoeren()}
            <g transform={`translate(${r1((x + er) / 4)} ${r1((y - er * 0.45) / 4)}) translate(68.750 56.750) rotate(-24)`}>
              {kruisschacht()}
              <g transform={`translate(14.500 0) scale(1 ${r1(c * 10) / 10 || 0.05}) translate(-14.500 0)`}>{kruisstang()}</g>
            </g>
          </g>
          <g transform="translate(-1 44)">{wielboutLos()}</g>
        </g>
      );
    }} />
  ),

  // "de rem": the brake — the steel disc turns with the wheel; the red caliper squeezes it and it comes to a stop.
  'w.rem': () => (
    <Film ms={3800} draw={(t) => {
      const h = t < 0.4 ? t * 2.1 : 0.84 + 0.63 * (1 - (1 - Math.min(1, (t - 0.4) / 0.6)) ** 2);
      const a0 = (h - 1.47) * 2 * Math.PI;
      const knijp = zacht(t, 0.36, 0.44);
      return (
        <g className="echt">
          {remSchijf()}
          <g transform="translate(60 62) rotate(-8) scale(.25)">
            {Array.from({ length: 45 }, (_, n) => {
              const r = [112, 134, 154][n % 3];
              const a = Math.floor(n / 3) * 0.4189 + (r - 112) * 0.006 + a0;
              return <ellipse key={n} cx={r1(Math.cos(a) * r)} cy={r1(Math.sin(a) * r * 1.081)} rx="5.400" ry="6" fill="#2d373e" />;
            })}
            {[0, 1, 2, 3, 4].map((n) => {
              const a = n * 1.2566 - 0.6 + a0;
              const [x, y] = [r1(Math.cos(a) * 73), r1(Math.sin(a) * 79)];
              return <g key={n}><ellipse cx={x + 3} cy={y + 3} rx="11" ry="12" fill="#12181c" /><ellipse cx={x} cy={y} rx="10" ry="11" fill="#c4ced4" /><ellipse cx={x - 1.5} cy={y - 1.5} rx="7" ry="8" fill="#eef2f4" /><ellipse cx={x} cy={y} rx="4.400" ry="5" fill="#39434a" /></g>;
            })}
          </g>
          <g transform={zet(2.4 * (1 - knijp), -1.6 * (1 - knijp))}>{remKlauw()}</g>
        </g>
      );
    }} />
  ),

  // "recht" (a straight line): a plumb line on a brick wall — the brass bob swings out until it hangs still;
  // then the string is upright and the wall can be read against it.
  'w.rechtlijn': () => (
    <Film ms={4400} draw={(t) => {
      const h = t >= 0.9 ? 0 : 11 * Math.exp(-4.6 * t) * Math.cos(t * 26) * (1 - zacht(t, 0.75, 0.9));
      const v = zacht(t, 0.86, 0.96);
      return (
        <g>
          {loodmuur()}
          <g transform={`rotate(${r1(-Math.abs(h) * (h > 0 ? 1 : 0.35))} 72.500 7.500)`}>{schietlood()}</g>
          {v > 0 && <g transform={`translate(${r1(98 - 98 * v)} ${r1(52 - 52 * v)}) scale(${r1(v * 100) / 100})`}><Tick x={98} y={52} r={14} /></g>}
        </g>
      );
    }} />
  ),

  // "de ruitenwisser": the windscreen wiper — a red car in the rain: the blade goes to and fro about its pivot, and the
  // glass is clean where it has been.
  'w.ruitenwisser': () => (
    <Film ms={4200} draw={(t) => {
      const h = langs(t, [0, -72], [0.3, 0], [0.62, -72], [0.94, 0], [1, 0])[0];
      const ver = t > 0.3 ? 0 : h;
      // The sector from the far left to where the blade is
      const p = (a: number) => `${r1(53.75 + 90 * Math.cos(a * RIB))} ${r1(86 + 90 * Math.sin(a * RIB))}`;
      return (
        <g className="echt">
          {autoruit()}
          <clipPath id="vak-wis"><path d={ver > -0.5 ? 'M0 0H120V120H0Z' : `M53.750 86L${p(-150)}A90 90 0 0 1 ${p(-45 + ver)}Z`} /></clipPath>
          <g clipPath="url(#vak-wis)">{geveegd()}</g>
          <g transform={`rotate(${r1(h)} 53.750 86)`}>{wisser()}</g>
        </g>
      );
    }} />
  ),

  // "ontluchten": to bleed a radiator — the small key opens the valve half a turn to the left, the air hisses out;
  // when water comes instead of air, it is done. A cloth under the valve catches the drops.
  'w.ontluchten': () => (
    <Film ms={4400} draw={(t) => {
      const d = langs(t, [0, 0], [0.08, 0], [0.24, 1], [1, 1])[0];
      const c = Math.cos(d * Math.PI);
      const sis = zacht(t, 0.2, 0.28);
      const val = t >= 1 ? 1 : t < 0.66 ? -1 : ((t - 0.66) / 0.34) * 2 % 1;
      const dr = t < 1 ? val * 7 : 1;
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <g transform="translate(-20 0)">
            {radiatorHoek()}
            {opvangdoek()}
            {val >= 0 && <path transform={zet(0, dr - 1)} d="M85 58.6Q88 63 88 65A3 3 0 0 1 82 65Q82 63 85 58.6Z" fill={PAL.sky} />}
            <Hand pose="grip" x={113} y={88} rotate={-84} scale={0.84} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
            {sis > 0 && <g opacity={r1(sis * (t < 0.66 || t >= 1 ? 1 : 0.55) * 10) / 10} transform={`translate(${r1(t < 1 ? 0.8 * Math.sin(t * 70) : 0)} ${r1(44 - 44 * sis)}) scale(1 ${r1(sis * 100) / 100})`}>{luchtje()}</g>}
            <g transform={`translate(0 50.250) scale(1 ${r1((Math.abs(c) < 0.15 ? 0.15 : Math.abs(c)) * 100) / 100}) translate(0 -50.250)`}>{sleuteltje()}</g>
            <Hand pose="pinch" x={133} y={52 - 1.6 * Math.sin(d * Math.PI)} rotate={-90 - 9 * Math.sin(d * Math.PI)} scale={0.86} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} />
          </g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
