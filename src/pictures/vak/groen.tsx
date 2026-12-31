import type { JSX } from 'react';
import { hangslotDicht } from '../echt/dagelijks';
import { grasstrook } from '../echt/figspul2';
import { maaier } from '../echt/heffen';
import { gazon, hoogGras, snippers } from '../echt/magazijn';
import { grondKoppeling, koppelstuk, pijpLinks, pijpRechts } from '../echt/metaal';
import { hegLijf, hegMes, kettingNeer, kettingOp, zaagmotor, zwaard } from '../echt/snijden';
import { brander, gasfles, onkruid } from '../echt/straat';
import { tint } from '../echt/teken';
import { bosmaaier } from '../echt/tuin';
import { krammetje } from '../echt/tweede';
import { overval } from '../echt/werkplaats';
import { Figure } from '../bust';
import { Film } from '../film';
import { loop } from '../gang';
import { PAL, r1 } from '../kit';
import { Tot, langs, zet } from './delen';

/* Garden machines, and two things of the fitter: what turns, turns; what is cut, is cut where the blade is. */

/** One blade of grass rooted at (x, y): h tall, its tip leaning `lean` sideways. */
const spriet = (x: number, y: number, h: number, lean: number, w = 7) => `M${x - w / 2} ${y}Q${r1(x - w / 4 + lean * 0.2)} ${r1(y - h * 0.6)} ${r1(x + lean)} ${r1(y - h)}Q${r1(x + w / 4 + lean * 0.45)} ${r1(y - h * 0.55)} ${x + w / 2} ${y}Z`;

/** A hex nut on a lying pipe, turned `g` degrees: the faces that are in sight, the upper ones in the light. */
function Moer({ x, g }: { x: number; g: number }) {
  const [cy, s, w] = [58, 26.5, 22];
  const hoeken = [-150, -90, -30, 30, 90, 150].map((a) => a + ((((g % 60) + 60) % 60))).filter((a) => a >= -90 && a <= 90);
  const y = (a: number) => r1(cy + s * Math.sin((a * Math.PI) / 180));
  const rand = [-90, ...hoeken, 90];
  return (
    <g>
      {rand.slice(1).map((a, i) => {
        const m = (a + rand[i]) / 2;
        const [y0, y1] = [y(rand[i]), y(a)];
        const k = Math.min(1.5, (y1 - y0) / 2);
        return y1 - y0 > 0.3 && <path key={i} d={`M${x + 2} ${y0}H${x + w - 2}L${x + w} ${r1(y0 + k)}V${r1(y1 - k)}L${x + w - 2} ${y1}H${x + 2}L${x} ${r1(y1 - k)}V${r1(y0 + k)}Z`} fill={tint('#d9a93a', -m / 150)} />;
      })}
      {hoeken.map((a) => <path key={a} d={`M${x + 2} ${y(a)}H${x + w - 2}`} stroke={a < 0 ? '#fff3c9' : '#5a3f0b'} strokeWidth=".8" opacity=".8" />)}
    </g>
  );
}

export default {
  // "de kettingzaag": the chainsaw — the chain runs round the bar: away from the motor along the top, back along the bottom.
  'w.kettingzaag': () => (
    <Film ms={3000} draw={(t) => {
      const s = (langs(t, [0, 0], [0.12, 2], [0.9, 88], [1, 90])[0]) % 7.5;
      const tril = t > 0.1 && t < 0.92 ? 0.25 * Math.sin(t * 300) : 0;
      return (
        <g transform={zet(-1, -2 + tril)}>
          <ellipse className="pic-ground" cx="58" cy="90" rx="52" ry="4.500" fill="#000" opacity=".2" />
          <clipPath id="vak-zaagketting"><rect x="60" y="46" width="49" height="34" /></clipPath>
          <g clipPath="url(#vak-zaagketting)">
            <g transform={zet(s - 22.5, 0)}>{kettingOp()}</g>
            <g transform={zet(-s, 0)}>{kettingNeer()}</g>
          </g>
          {zwaard()}
          {zaagmotor()}
        </g>
      );
    }} />
  ),

  // "de heggenschaar": the hedge trimmer — its two blades slide over each other: what comes between the teeth is cut.
  'w.heggenschaar': () => (
    <Film ms={3000} draw={(t) => {
      const aan = langs(t, [0, 0], [0.1, 1], [0.88, 1], [1, 0])[0];
      const d = 3.25 * aan * Math.sin(t * 56);
      return (
        <g>
          <ellipse className="pic-ground" cx="50" cy="92" rx="42" ry="4.500" fill="#000" opacity=".2" />
          <g transform="rotate(-10 60 60)">
            {hegMes()}
            <g transform={zet(d + 3.25, 0)} opacity=".92">{hegMes()}</g>
            {hegLijf()}
          </g>
        </g>
      );
    }} />
  ),

  // "de bosmaaier": the brush cutter — the disc spins, the tool sweeps from right to left: where the disc has been, the grass is short.
  'w.bosmaaier': () => (
    <Film ms={4200} draw={(t) => {
      const [dx, dy] = langs(t, [0, 14, -3], [0.12, 14, 0], [0.6, -4, 0], [0.72, -4, -2], [1, 0, 0]);
      let laagst = 99;
      for (let i = 0; i <= 50; i++) { const u = (i / 50) * Math.min(t, 0.6); laagst = Math.min(laagst, 30 + langs(u, [0, 14, -3], [0.12, 14, 0], [0.6, -4, 0])[0] - 17); }
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          <g transform="translate(-6 40) scale(.72 .6)">{grasstrook()}</g>
          {[[4, 26, -3], [9, 30, 2], [14, 25, 3], [19, 31, -2], [24, 27, 3]].map(([x, h, l]) => <path key={x} d={spriet(x, 101, x + 1 > laagst ? 6 : h, x + 1 > laagst ? l / 4 : l)} fill={PAL.green} />)}
          <g transform={`${zet(dx, dy)} translate(30 95) scale(.9) translate(-30 -95)`}>
            {bosmaaier()}
            <ellipse cx="30" cy="94.500" rx="19.500" ry="5.400" fill="none" stroke="#f4f7f8" strokeWidth="1.2" strokeDasharray="2.500 5.500" strokeDashoffset={r1(-t * 260)} opacity=".9" />
          </g>
        </g>
      );
    }} />
  ),

  // "maaien": to mow — the mower goes into the long grass; behind it the grass is short, the cuttings fly out.
  'w.maaien': () => (
    <Film ms={4400} draw={(t) => {
      // A whole person walks behind the mower, both hands on the bar (29 December 2026)
      const gaat = loop(t, { x: 24, s: 0.92, step: 0.8, n: 2 });
      const dx = gaat.x - 24;
      return (
        <g>
          <g transform="translate(15 8) scale(.87)">{gazon()}</g>
          <g transform={zet(dx, 0)}>
            <g transform="translate(40 44) scale(.6)">
              <g transform={zet(0, t < 0.94 ? Math.sin(t * 70) * 0.8 : 0)}>{snippers()}</g>
              <g transform="translate(-3 9) scale(.86)">{maaier()}</g>
            </g>
          </g>
          <g transform="translate(15 8) scale(.87)">
            <Tot id="gras" x={97 + dx / 0.87} w={160}>
              {[-34, -17, 0].map((x) => <g key={x} transform={zet(x, 0)}>{hoogGras()}</g>)}
            </Tot>
          </g>
          <Figure who="bram" x={gaat.x} gang={gaat.gang} y={104} s={0.92} step={0.8} expr="neutral" gaze={[1, 0.3]} near={[[8, -52], [22, -50]]} far={[[12, -54], [26, -51]]} />
        </g>
      );
    }} />
  ),

  // "de onkruidbrander": the weed burner — the flame goes over the weed for a moment: it goes dark and limp. It need not burn.
  'w.onkruidbrander': () => (
    <Film ms={4000} draw={(t) => {
      const [a, slap] = langs(t, [0, 25, 0], [0.1, 25, 0], [0.4, 0, 0], [0.5, 0, 0.1], [0.9, 0, 1], [1, 0, 1]);
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {gasfles()}
          <g transform={`translate(24 105) rotate(${r1(-5 * slap)}) scale(1 ${r1(1 - 0.22 * slap)}) translate(-24 -105)`}>
            {onkruid()}
            {slap > 0 && [[-150, 15], [-118, 19.500], [-90, 21.500], [-62, 19], [-30, 14.500]].map(([h, l]) => <path key={h} d={`M0 0Q${l / 2} -3.400 ${l} 0Q${l / 2} 3.400 0 0Z`} transform={`translate(24 105) rotate(${h})`} fill="#4a3a14" opacity={r1(0.6 * slap)} />)}
          </g>
          <g transform={zet(0, 0, a, [82, 30])}>{brander()}</g>
        </g>
      );
    }} />
  ),

  // "de koppeling": the pipe fitting — the pipes go in, then the two nuts are turned on, each its own way: tight.
  'w.koppeling': () => (
    <Film ms={4200} draw={(t) => {
      const [d, g, los] = langs(t, [0, 16, 0, 3], [0.06, 16, 0, 3], [0.3, 0, 0, 3], [0.36, 0, 0, 3], [0.9, 0, 300, 0], [1, 0, 300, 0]);
      return (
        <g>
          {grondKoppeling()}
          <g transform={zet(-d, 0)}>{pijpLinks()}</g>
          <g transform={zet(d, 0)}>{pijpRechts()}</g>
          {koppelstuk()}
          <Moer x={26 - los} g={g} />
          <Moer x={73 + los} g={-g} />
        </g>
      );
    }} />
  ),

  // "het hangslot": the lockout padlock — it hangs in the tab of the switch box; the body is pushed up onto the shackle: locked.
  'w.hangslot': () => (
    <Film ms={3000} draw={(t) => {
      const z = langs(t, [0, 6], [0.3, 6], [0.5, 6], [0.62, -0.6], [0.7, 0], [1, 0])[0];
      const slot = <g transform="translate(15 13) scale(.75)">{hangslotDicht()}</g>;
      return (
        <g>
          {overval()}
          <Tot id="beugel" h={20 + 51.800}>{slot}</Tot>
          {z > 0 && <path d={`M72.400 51.500H79.100V${r1(52.500 + z)}H72.400Z`} fill="#a9b4bb" stroke="#2d373e" strokeWidth=".9" />}
          <g transform={zet(0, z)}><Tot id="kast" y={51.800}>{slot}</Tot></g>
          {krammetje()}
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
