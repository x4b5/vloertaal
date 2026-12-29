import type { JSX } from 'react';
import { bloed, bloednaald, buisdop, stuwband } from '../echt/achter';
import { slagersmes, wetstaal } from '../echt/elfde';
import { gieterKan } from '../echt/gewas';
import { fileermes, plank, vleesMetBot } from '../echt/huisraad';
import { mes, schijfjes, snijplank, wortel } from '../echt/snijden';
import { gaas, gaasrol, gaasstrook } from '../echt/streng';
import { huisDeksel, huisOpen, losseBout } from '../echt/werktuig';
import { Film } from '../film';
import { klap, recht } from '../gang';
import { HandRug } from '../handrug';
import { CurveArrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN, Shine, r1 } from '../kit';
import { Onderarm } from '../onderarm';
import { BRAM, Tot, Vat, langs, zacht, zet } from './delen';

/* The kitchen, care, the garden: cutting, wrapping, pouring as somebody who learned it does it. */

const WIT: [string, string] = [PAL.white, PAL.paperShade];

/** A light bulb hanging screw-up, the middle of its globe at (x, y); `h`: how far it is turned. */
const peer = (x: number, y: number, glas: string, schaduw: string, draad: string, h: number, stuk?: boolean) => {
  const s = Math.cos(h * Math.PI / 180);
  const v = (((h / 90) % 1) + 1) % 1 * 4.5;
  return (
    <g>
      <rect x={x - 7} y={r1(y - 30)} width="14" height="13" rx="2.500" fill={draad} />
      <path d={[0, 1, 2].map((i) => `M${x - 7} ${r1(y - 29 + i * 4.5 + v * 0.8)}L${x + 7} ${r1(y - 30.4 + i * 4.5 + v * 0.8)}`).join('')} stroke={PAL.slate} strokeWidth="1.500" opacity=".5" />
      <path d={`M${x - 8} ${r1(y - 18)}H${x + 8}L${x + 12} ${r1(y - 10)}A16 16 0 1 1 ${x - 12} ${r1(y - 10)}Z`} fill={glas} />
      <path d={`M${x + 12} ${r1(y - 10)}A16 16 0 0 1 ${x - 4} ${r1(y + 15.4)}A18 18 0 0 0 ${x + 12} ${r1(y - 10)}Z`} fill={schaduw} />
      {stuk && <path d={`M${r1(x - 4 * s)} ${r1(y - 12)}L${r1(x - s)} ${r1(y - 5)}L${r1(x + 2 * s)} ${r1(y - 9)}L${r1(x + 5 * s)} ${r1(y - 2)}`} fill="none" stroke={PAL.slate} strokeWidth="2" strokeLinecap="round" />}
      {!stuk && <Shine d={`M${x - 10} ${r1(y - 8)}Q${x - 11} ${r1(y)} ${x - 7} ${r1(y + 6)}`} color={PAL.yellowShine} width={3.4} opacity={0.9} />}
    </g>
  );
};

export default {
  // "de aanzetstaal": the sharpening steel — the knife goes down along it from its heel to its tip, the edge first, at a
  // small angle; one stroke on the one side of the steel, the next on the other side.
  'w.aanzetstaal': () => (
    <Film ms={4600} draw={(t) => {
      const n = 4;
      const u = t >= 1 ? n - 1 + 0.36 : t * (n - 1 + 0.36);
      const k = Math.min(n - 1, Math.floor(u));
      const f = u - k;
      const d = zacht(f, 0, 0.64) + (k === n - 1 ? 0 : 0);
      const terug = zacht(f, 0.66, 1);
      const s = d * (1 - terug);
      const los = Math.sin(Math.PI * terug) * 9;
      const [x, y] = [54 + 38 * s + los, 16 + 55 * s];
      const mesje = (
        <g transform={`${zet(x, y)} rotate(14)`}>
          <g transform="scale(.66)">{slagersmes()}</g>
          <Vat v="vuist" op={[17, 0]} as={0} s={0.7} arm={[46, 40]} wie={BRAM} />
        </g>
      );
      const achter = k % 2 === 0;
      return (
        <g className="echt">
          {achter && mesje}
          <g transform="translate(52 82)">{wetstaal()}</g>
          <Vat v="steel" op={[52, 99]} as={90} s={0.74} arm={[-60, 34]} wie={BRAM} />
          {!achter && mesje}
        </g>
      );
    }} />
  ),

  // "uitbenen": to bone — the narrow blade goes along the bone, its edge against it, in short strokes; the other hand
  // holds the meat in a glove of steel rings.
  'w.uitbenen': () => (
    <Film ms={4000} draw={(t) => {
      const d = t >= 1 ? 0 : (1 - Math.cos(2 * Math.PI * 4 * t)) / 2;
      const z = 1 - zacht(t, 0, 0.95);
      return (
        <g>
          {plank()}
          {vleesMetBot()}
          <g className="echt" transform={zet(d * 8, -d * 4.4 - z * 4)}>
            <g transform="translate(62 76) rotate(-29) scale(.72) translate(-17.500 -61.500)">
              {fileermes()}
              <Vat v="vuist" op={[91, 55.500]} as={2} s={1.4} arm={[40, -34]} wie={BRAM} />
            </g>
          </g>
          <HandRug x={4} y={78} rotate={62} scale={0.72} skin={['#b4c0c8', '#6f7d87']} sleeve={['#c8372c', '#8a1f17']} arm={40} mirror />
        </g>
      );
    }} />
  ),

  // "snijden": to cut — a cook's knife that rocks on its tip, the tip stays on the board; between two cuts the other hand,
  // its fingers bent, pushes the carrot on. The slices come off at the left.
  'w.snijden': () => (
    <Film ms={4000} draw={(t) => {
      const h = klap(t, 4);
      // Up is when the carrot moves
      const r = 0.5 + t * 3.5;
      const i = Math.floor(r);
      const p = t >= 1 ? 3 : i + zacht(r - i, 0.1, 0.5) - 1;
      const v = 9 * (1 - Math.min(1, Math.max(0, p / 3)));
      return (
        <g transform="translate(-4 3) scale(.94)">
          {snijplank()}
          {schijfjes.map((plak, k) => [3, 1, 0, 2][k] <= p + 0.5 && <g key={k}>{plak()}</g>)}
          <g transform={zet(v, 0)}>{wortel()}</g>
          <g transform={`rotate(${r1(-15 * h)} 22 86)`}>
            <g transform="translate(17 13) rotate(-14 30 70) scale(.92)">{mes()}</g>
            <Vat v="vuist" op={[104, 46]} as={-14} s={1.3} arm={[20, -60]} wie={{ skin: SKIN.jada, kleur: WIT }} />
          </g>
          <g transform={zet(v, 0)}><HandRug pose="om" x={107} y={101} rotate={-34} scale={0.66} skin={SKIN.jada} sleeve={WIT} arm={40} /></g>
        </g>
      );
    }} />
  ),

  // "bloed prikken": to take blood — the band sits a hand above the elbow; the needle goes in flat, under 30 degrees, in the
  // direction of the vein; then the tube fills.
  'w.bloedprikken': () => (
    <Film ms={4400} draw={(t) => {
      const [weg, vol] = langs(t, [0, 15, 0], [0.24, 1.6, 0], [0.32, 0, 0], [0.42, 0, 0], [0.94, 0, 1], [1, 0, 1]);
      return (
        <g strokeLinecap="round">
          <Onderarm from={[-6, 74]} to={[84, 90]} skin={SKIN.amina} scale={0.86} />
          {stuwband()}
          <g className="echt">
            {weg < 0.2 && <ellipse cx="46.500" cy="78" rx="2" ry="1.100" fill="#a8231c" opacity=".7" />}
            <g transform={`${zet(46 + weg * 0.97, 77.8 - weg * 0.24)} rotate(76)`}>
              {bloednaald()}
              {vol > 0 && <Tot id="bloed" y={-22 - 30.5 * vol} h={22 + 30.5 * vol}>{bloed()}</Tot>}
              {buisdop()}
            </g>
          </g>
          <g transform={zet(weg * 0.97, -weg * 0.24)}><Vat v="kam" op={[93, 66]} as={-14} s={0.72} arm={[22, -40]} wie={{ skin: ['#9fd0ea', '#4f8fb8'], kleur: WIT }} /></g>
        </g>
      );
    }} />
  ),

  // "het verband": the bandage — the roll goes round the hand from the wrist up to the fingers, in front and behind, and
  // each turn lies half over the one before.
  'w.verband': () => (
    <Film ms={4600} draw={(t) => {
      const n = 4;
      const u = Math.min(1, t / 0.92) * n;
      const k = Math.min(n - 1, Math.floor(u));
      const f = u - k;
      const voor = f > 0.45 || t >= 0.92;
      const heen = voor ? zacht(f, 0.45, 1) : 1 - zacht(f, 0, 0.45);
      const klaar = t >= 0.92;
      // The roll: along the front to the right, back behind the hand
      const y = 106 - 40 * Math.min(1, (k + (voor ? 1 : 0.4)) / n);
      const [x, ry] = klaar ? [96, 52] : [16 + 62 * heen, y - 4];
      const g = zacht(t, 0.86, 0.94);
      const [rx, rry] = [x + (96 - x) * g, ry + (52 - ry) * g];
      const rol = (
        <g>
          {g >= 1 ? gaasstrook() : <path d={`M${r1(30 + 34 * heen)} ${r1(y - 5)}L${r1(rx)} ${r1(rry - 9)}V${r1(rry + 9)}L${r1(30 + 34 * heen)} ${r1(y + 6)}Z`} fill="#e3eaed" />}
          <g transform={`${zet(rx - 96, rry - 52)}`}>{gaasrol()}</g>
        </g>
      );
      return (
        <g strokeLinejoin="round">
          {!voor && rol}
          <Hand pose="open" x={46} y={100} scale={1.6} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={40} />
          <g className="echt">
            {klaar ? gaas() : <Tot id="gaas" y={y + 6}>{gaas()}</Tot>}
            {voor && !klaar && <Tot id="gaas2" y={y - 6} x={0} w={30 + 34 * heen}>{gaas()}</Tot>}
          </g>
          {voor && rol}
        </g>
      );
    }} />
  ),

  // "vervangen": to replace — the old lamp is turned out of its socket to the left and put down, the new one is turned in to
  // the right until its thread is in the socket.
  'w.vervangen': () => (
    <Film ms={4600} draw={(t) => {
      const [ox, oy, oh, od] = langs(t, [0, 42, -30, 24, 0], [0.24, 42, -21, 24, -300], [0.42, 0, 0, 0, -300], [1, 0, 0, 0, -300]);
      const [nx, ny, nh] = langs(t, [0, 8, 90, -540], [0.5, 8, 80, -540], [0.66, 0, 10, -540], [0.94, 0, 0, 0], [1, 0, 0, 0]);
      const wrik = (h: number) => 9 * Math.sin((h * Math.PI) / 90);
      const hand = (x: number, y: number, h: number, bol: JSX.Element) => (
        <g transform={zet(x, y)}>
          <Hand pose="vel" x={72} y={82} rotate={r1(-6 + wrik(h))} scale={0.84} skin={SKIN.amina} sleeve={['#357646', '#2a5e38']} arm={60} />
          {bol}
          <Hand pose="velduim" x={72} y={82} rotate={r1(-6 + wrik(h))} scale={0.84} skin={SKIN.amina} />
        </g>
      );
      const oud = (h: number) => <g transform={`rotate(${r1(-24 + oh)} 26 78)`}>{peer(26, 78, PAL.mist, PAL.steel, PAL.line, h, true)}</g>;
      return (
        <g strokeLinejoin="round">
          <path d="M68 0V6" stroke={PAL.slate} strokeWidth="3" />
          {t >= 0.42 && oud(-300)}
          {t < 0.42 ? <g transform={zet(ox, oy)}><g transform="translate(-42 30)">{hand(0, 0, od, <g transform="translate(42 -30)">{oud(od)}</g>)}</g></g>
            : hand(nx + (t < 0.5 ? -42 * (1 - zacht(t, 0.42, 0.5)) : 0), t < 0.5 ? 30 + 60 * zacht(t, 0.42, 0.5) : ny, nh, <g opacity={t < 0.5 ? 0 : 1}>{peer(68, 48, PAL.yellow, PAL.yellowShade, PAL.steel, nh)}</g>)}
          <rect x="57" y="5" width="22" height="22" rx="4" fill={PAL.slate} />
          <rect x="72" y="5" width="7" height="22" rx="2.500" fill={PAL.slateDark} />
        </g>
      );
    }} />
  ),

  // "demonteren": to take apart — first the four bolts come out, turned to the left, and lie beside it; only then the cover
  // comes off, and the gears are in sight.
  'w.demonteren': () => (
    <Film ms={4600} draw={(t) => {
      const d = zacht(t, 0.64, 0.94);
      const weg = zacht(t, 0.92, 1);
      // Where the cover lies, and its holes there
      const dek = `translate(${r1(-32 * (1 - d))} ${r1(31 * (1 - d))}) rotate(${r1(-14 * d)} 74 30) translate(42 30.500) scale(${r1((1.13 - 0.13 * d) * 100) / 100} ${r1((1.05 - 0.05 * d) * 100) / 100}) translate(-42 -30.500)`;
      const gat = (x: number, y: number): [number, number] => [42 + (x - 42) * 1.13 - 32, 30.5 + (y - 30.5) * 1.05 + 31];
      const bouten: [number, number, number, number, number][] = [[47.5, 28.8, 6.5, 105, -12], [62.5, 20, 20, 110, 8], [114, 20, 109.5, 106, -32], [99.5, 28.8, 99.5, 101, 24]];
      return (
        <g strokeLinejoin="round">
          {huisOpen()}
          <g transform={dek}>{huisDeksel()}</g>
          {bouten.map(([gx, gy, x, y, h], i) => {
            const t0 = 0.02 + i * 0.13;
            const [a, b] = [zacht(t, t0, t0 + 0.13), zacht(t, t0 + 0.12, t0 + 0.24)];
            const [px, py] = gat(gx, gy);
            const [bx, by] = [px + (x - px) * b, py - 9 * a + (y - py + 9) * b - 8 * Math.sin(Math.PI * b)];
            return <g key={i} transform={`${zet(bx, by)} rotate(${r1(90 + (h - 90) * b)}) scale(1 ${r1((b > 0 || a >= 1 ? 1 : 0.55 + 0.45 * Math.abs(Math.cos(a * 9))) * 100) / 100})`}><Tot id={`bout${i}`} x={-6} w={b > 0 ? 20 : 7 + 9 * a} y={-6} h={12}>{losseBout()}</Tot></g>;
          })}
          {weg > 0 && <g opacity={r1(weg * 10) / 10}><CurveArrow from={[24, 46]} to={[36, 20]} bend={-10} color={PAL.sky} width={6} head={10} /></g>}
        </g>
      );
    }} />
  ),

  // "de gieter": the watering can — it is tipped until the head of the spout is lower than the water in it; then it rains out.
  'w.gieter': () => (
    <Film ms={4000} draw={(t) => {
      const h = langs(t, [0, 0], [0.3, 42], [1, 42])[0];
      const aan = recht(t, 0.24, 0.34);
      return (
        <g strokeLinejoin="round">
          <Ground cx={58} cy={109} rx={r1(44 - h * 0.12)} ry={4} />
          {aan > 0 && Array.from({ length: 14 }, (_, i) => {
            const u = t >= 1 ? ((i * 0.618) % 1) : ((t * 5 + i * 0.618) % 1);
            const s = (((i * 5) % 7) - 3) / 3;
            return u < aan * 4 && <path key={i} transform={zet(97.5 + s * 5 + u * (9 + s * 5), 70 - s * 4 + u * u * 38)} d="M0 -3.200Q2 0 2 1A2 2 0 0 1 -2 1Q-2 0 0 -3.200Z" fill={PAL.sky} opacity={r1((1 - u ** 5) * 10) / 10} />;
          })}
          <g transform={`translate(${r1(2 + h * 0.03)} ${r1(14 - h * 0.25)}) rotate(${r1(h)} 40 50) scale(.84)`}>{gieterKan()}</g>
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
