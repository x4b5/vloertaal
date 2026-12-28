import type { JSX } from 'react';
import { tentDoek, tentFrame } from '../echt/bijdingen';
import { goot, stroom } from '../echt/klein';
import { steekwagenArt } from '../echt/rijwielen';
import { hefpalen } from '../echt/slotronde';
import { bandlichten, lichter } from '../echt/streng';
import { plugHuls, plugSchroef } from '../echt/veertiende';
import { autoOpBrug } from '../echt/vierde';
import { Clipboard } from '../evbike/parts';
import { Figure } from '../bust';
import { Film } from '../film';
import { recht } from '../gang';
import { Arrow } from '../kitMeer';
import { Ground, Hand, PAL, SKIN, r1 } from '../kit';
import { Tot, langs, zacht, zet } from './delen';

/* Jobs with one movement in them: a plug, a tent, a car on the lift, a tyre, a hand truck. */

export default {
  // "de plug": the wall plug — the screw is turned in to the right; where it comes, the plug is pressed apart: that is what
  // holds it in the wall.
  'w.plug': () => (
    <Film ms={4200} draw={(t) => {
      const r = recht(t, 0.08, 0.96);
      const x = -26 + 40 * r;
      return (
        <g>
          <Ground cx={62} cy={80} rx={46} ry={4.500} />
          <g transform={`rotate(-10 60 60) translate(0 60) scale(1 ${(1 + 0.18 * zacht(t, 0.45, 0.95)).toFixed(3)}) translate(0 -60) rotate(10 60 60)`}>{plugHuls()}</g>
          <g transform={zet(x, -x * 0.176)}><Tot id="plug" x={-60} w={108.500 - x} y={-60} h={220}>{plugSchroef(Math.round((1 - r) * 40) % 8)}</Tot></g>
        </g>
      );
    }} />
  ),

  // "afbouwen": to take down (a stall, a stage) — half of the tent has no cover any more; Bram takes a bar out of the roof
  // with both hands and brings it down, close to his body.
  'w.afbouwen': () => (
    <Film ms={3800} draw={(t) => {
      const [y, o] = langs(t, [0, -103, 0], [0.2, -103, 0], [0.36, -105.500, 2], [0.86, -70, 0], [1, -70, 0]);
      const l = (y + 103) / 33;
      return (
        <g strokeLinecap="round" strokeLinejoin="round">
          {tentFrame()}
          {tentDoek()}
          <Figure who="bram" x={78} y={104} s={0.82} step={0.2} expr="neutral" near={[[r1(14 + 5 * l), r1(-87 + 27 * l)], [15, r1(y + 2)]]} far={[[r1(-12 - 6 * l), r1(-87 + 27 * l)], [-13, r1(y + 2)]]}>
            <path d={`M-26 ${r1(y)}H30`} stroke={PAL.steel} strokeWidth="5.400" transform={zet(0, 0, o)} />
            <path d={`M-26 ${r1(y - 1.6)}H30`} stroke={PAL.mist} strokeWidth="1.500" transform={zet(0, 0, o)} />
          </Figure>
          <Arrow from={[107, 34]} to={[107, 82]} color={PAL.sky} width={6} head={10} />
        </g>
      );
    }} />
  ),

  // "de apk": the yearly check of a car — it goes up between the two posts, so that somebody can look under it; one tick
  // after another comes on the list.
  'w.apk': () => (
    <Film ms={4200} draw={(t) => (
      <g>
        <g transform="translate(-6 17) scale(.86)">
          {hefpalen()}
          <g transform={zet(0, 34 * (1 - zacht(t, 0.04, 0.6)))}>{autoOpBrug()}</g>
        </g>
        <Clipboard x={82} y={6} w={34} h={48} marks={(['ok', 'ok', 'ok'] as const).slice(0, t < 0.68 ? 0 : t < 0.8 ? 1 : t < 0.92 ? 2 : 3)} />
      </g>
    )} />
  ),

  // "de bandenlichter": the tyre lever — its tip goes under the edge of the tyre; the hand pulls it down to the spokes, and
  // the edge of the tyre comes out over the rim.
  'w.bandenlichter': () => (
    <Film ms={3600} draw={(t) => {
      const [h, uit] = langs(t, [0, -24, 16], [0.24, -24, 0], [0.34, -24, 0], [0.8, 0, 0], [1, 0, 0]);
      return (
        <g>
          {bandlichten(zacht(t, 0.34, 0.78))}
          <g transform={`${zet(0, uit)} rotate(${r1(h)} 68 56)`}>
            {lichter()}
            <Hand pose="grip" x={88} y={105} rotate={-66} scale={0.9} skin={SKIN.bram} sleeve={[PAL.blue, PAL.blueShade]} arm={60} />
          </g>
        </g>
      );
    }} />
  ),

  // "de dakgoot": the gutter — rain runs down the tiles into it, and through the pipe to the ground.
  'w.dakgoot': () => (
    <Film ms={4000} draw={(t) => (
      <g>
        {goot()}
        <g strokeLinecap="round" fill="none" stroke={PAL.sky}>
          {t > 0.2 && t < 1 && [14, 34, 52, 70, 88].map((x, i) => { const u = (t * 5 + i * 0.37) % 1; return <path key={x} d={`M${r1(x + 24 * (1 - u))} ${r1(8 + 28 * u)}l-2.600 3.600`} stroke="#bfe6fa" strokeWidth="1.800" opacity={r1(Math.min(1, 6 * (1 - u)) * 10) / 10} />; })}
          {[12, 32, 52, 74, 93].map((x, i) => { const u = t >= 1 ? 0.25 + i * 0.06 : (t * 7 + i * 0.4) % 1; return <path key={x} d={`M${r1(x + 3 - 7 * u)} ${r1(-8 + 26 * u)}l-3 8`} strokeWidth="2.400" />; })}
        </g>
        <Tot id="goot" y={-20} h={100 + 40 * zacht(t, 0.3, 0.45)}>{stroom()}</Tot>
      </g>
    )} />
  ),

  // "de steekwagen": the hand truck — first it is tipped back until the load leans on it, only then does it roll.
  'w.steekwagen': () => (
    <Film ms={3800} draw={(t) => {
      const [x, h] = langs(t, [0, 34, 8], [0.12, 34, 8], [0.34, 34, -11], [0.94, 0, -11], [1, 0, -11]);
      return <g transform={`${zet(x, 0)} rotate(${r1(h)} 33 90)`}>{steekwagenArt()}</g>;
    }} />
  ),
} as Record<string, () => JSX.Element>;
