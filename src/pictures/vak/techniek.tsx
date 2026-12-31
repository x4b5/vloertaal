import type { JSX } from 'react';
import { buisAchter, buisVoor, luchtschroever, popBoven, popOnder, snijder } from '../echt/apparaten';
import { kabelbundel, tiestaart } from '../echt/drieendertigste';
import { bekLos, bekVast, boorHendel, boorHuis, boorVoet, boorkop, kraanlijf, schroefVoet, spilkop, werkstuk } from '../echt/metaal';
import { steek, zeskant } from '../echt/sleutels';
import { pompAchter, pompAs, pompVoor } from '../echt/tangen';
import { blok, tint, teken } from '../echt/teken';
import { autowiel, plaatdeel, schroefje, slagsleutel } from '../echt/vijfde';
import { NAAD, boog, lasplek, stalen, toorts } from '../echt/vuur';
import { hendels, lasklemDraad, lasklemHuis, tapBlok, tapStift } from '../echt/werktuig';
import { stripDraad, stripHelft, stripPen, striptangHuls } from '../echt/werkspul';
import { Film } from '../film';
import { Ground, PAL, r1, type Pt } from '../kit';
import { draai, HandEcht, omDing } from '../mens/hand';
import { AMINA, BRAM, HENK, JADA, Vat, langs, los, zacht, zet } from './delen';

/* The fitter, the electrician and the welder. */

/** A round bar lying flat that turns about its middle: seen from a little above, it gets shorter as it points at us. */
const staaf = (g: number, r: number, plat: number): Pt => { const a = (g * Math.PI) / 180; return [r * Math.cos(a), r * plat * Math.sin(a)]; };
const D = (p: Pt[]) => p.map((q, i) => `${i ? 'L' : 'M'}${r1(q[0])} ${r1(q[1])}`).join('');

/** Two thin plates in cross-section, a hole through both of them; the rivet comes from the left. */
const platen = teken('vak-platen', (p) => {
  for (const [x, c] of [[476, '#8d99a1'], [489, '#3d86c2']] as const) for (const [y, h] of [[120, 88], [250, 96]]) {
    p.p(blok(x, y, 12, h, 1), p.lin(x, 0, x + 12, 0, [0, tint(c, 0.5)], [1, tint(c, -0.3)]));
    for (let i = 0; i < h / 10; i++) p.l(`M${x} ${y + 8 + i * 10}L${x + 12} ${y + i * 10}`, tint(c, -0.5), 1.4, { o: 0.6 });
  }
});
const klemblok = teken('vak-klemblok', (p) => p.p('M138 264L152 252H242L228 264Z', '#cfe0ee').p('M228 264L242 252V282L228 294Z', '#1b4b75').p('M138 264H228V292H138Z', p.lin(138, 264, 228, 292, [0, '#6da6d6'], [1, '#28598a'])));

export default {
  // "de steeksleutel": the open spanner — it turns the nut a sixth, comes off, goes back and takes the next two faces.
  'w.steeksleutel': () => (
    <Film ms={4400} draw={(t) => {
      const [a, uit] = langs(t, [0, -58, 0], [0.05, -58, 0], [0.32, 0, 0], [0.4, 0, -17], [0.54, -58, -17], [0.62, -58, 0], [0.9, 0, 0], [1, 0, 0]);
      const moer = t < 0.32 ? a : t < 0.62 ? 0 : a;
      const h = 140 + a;
      const [ux, uy] = draai([uit, 0], h);
      const [px, py] = draai([50, 0], h);
      return (
        <g className="echt">
          <Ground cx={62} cy={108} rx={46} ry={3} />
          <g transform={`translate(85 30) rotate(${r1(140 + moer)}) scale(1.1)`}>{zeskant()}</g>
          <g transform={`translate(${r1(85 - ux)} ${r1(30 - uy)}) rotate(${r1(h)})`}>{steek()}</g>
          <Vat v="steel" op={[85 - ux + px * 1.16, 30 - uy + py * 1.16]} as={h} s={1.5} arm={[-40, -60]} wie={BRAM} />
        </g>
      );
    }} />
  ),

  // "de waterpomptang": the water pump pliers — they close round a nut, then the whole hand turns; open, back, once more.
  'w.waterpomptang': () => {
    const as: Pt = draai([15, -40.5], 38);
    const M: Pt = [59 + as[0], 59 + as[1]];
    return (
      <Film ms={4400} draw={(t) => {
        const [h, op] = langs(t, [0, -28, 1], [0.12, -28, 0], [0.42, 6, 0], [0.5, 6, 0.8], [0.62, -28, 0.8], [0.68, -28, 0], [0.94, 0, 0], [1, 0, 0]);
        const moer = t < 0.46 ? h - 6 : t < 0.65 ? 0 : h + 28;
        const gr = draai([0, 42], 38 + h);
        const c = draai([59 - M[0], 59 - M[1]], h);
        return (
          <g className="echt" transform="translate(14 3) scale(.86)">
            <g transform={zet(0, 0, h, M)}>
              {pompAchter()}
              <g transform={zet(0, 0, -12.5 - op * 12, [59, 59])}>{pompVoor()}</g>
              {pompAs()}
            </g>
            <g transform={`${zet(M[0], M[1])} rotate(${r1(moer + 24)}) scale(.86)`}>{zeskant()}</g>
            <Vat v="tang" op={[M[0] + c[0] + gr[0] + 3, M[1] + c[1] + gr[1] + 1.5]} as={128 + h} s={1.7} arm={[-40, -60]} wie={HENK} />
          </g>
        );
      }} />
    );
  },

  // "de striptang": the wire strippers — they close, the wire is pulled through: its jacket stays behind and drops off.
  'w.striptang': () => {
    const s: Pt = [Math.sin((32 * Math.PI) / 180), Math.cos((32 * Math.PI) / 180)];
    return (
      <Film ms={3800} draw={(t) => {
        const [d, op, val] = langs(t, [0, 17, 12, 0], [0.12, 17, 12, 0], [0.24, 17, 0, 0], [0.32, 17, 0, 0], [0.72, 0, 0, 0], [0.8, 0, 0, 2], [1, 0, 0, 14]);
        return (
          <g className="echt" transform="translate(30 -1) scale(.84) rotate(-18 62.4 51.4)">
            <Vat v="tangAchter" op={[20.8, 79.2]} as={148} s={1.9} arm={[-46, -40]} wie={JADA} />
            {stripHelft[1](zet(0, 0, -op, [62.4, 51.4]))}
            <g transform={zet(d * s[0], d * s[1])}>{stripDraad()}</g>
            <g transform={zet(s[0] * (val - 22), s[1] * (val - 22) + val * 0.3)}>{striptangHuls()}</g>
            {stripHelft[0](zet(0, 0, op, [62.4, 51.4]))}
            {stripPen()}
            <HandEcht v="tangVoor" {...omDing('tangVoor', [20.8, 79.2], 148, 1.9)} scale={1.9} skin={JADA.skin} />
          </g>
        );
      }} />
    );
  },

  // "de lasklem": the lever connector — lever up, the bare end all the way in, lever down.
  'w.lasklem': () => (
    <Film ms={4400} draw={(t) => (
      <g className="echt">
        {lasklemHuis()}
        {hendels.map(([x, hendel], i) => {
          const a = i * 0.44;
          const [h, u] = langs(t, [0, 0, 1], [a + 0.02, 0, 1], [a + 0.14, 1, 1], [a + 0.32, 1, 0], [a + 0.36, 1, 0], [a + 0.5, 0, 0], [1.2, 0, 0]);
          return (
            <g key={x}>
              <g transform={zet(-14 * u, 19 * u)}>{lasklemDraad[i]()}</g>
              <g transform={zet(0, 0, h * 62, [(x + 64) / 4, 25])}>{hendel()}</g>
            </g>
          );
        })}
      </g>
    )} />
  ),

  // "lassen": to weld — the torch goes slowly along the seam, the weld grows behind it and cools down from white to grey.
  'w.lassen': () => {
    const van: Pt = lasplek(0);
    return (
      <Film ms={4400} draw={(t) => {
        const u = langs(t, [0, 0], [0.06, 0], [0.97, 1], [1, 1])[0];
        const wie = 0.6 * Math.sin(t * 60);
        const [x, y] = [van[0] + (NAAD[0] - van[0]) * u, van[1] + (NAAD[1] - van[1]) * u];
        const [dx, dy] = [(x - NAAD[0]) / 4 + wie * (t < 1 ? 1 : 0), (y - NAAD[1]) / 4];
        const n = Math.round(u * 14);
        return (
          <g className="echt">
            {stalen()}
            {Array.from({ length: n + 1 }, (_, i) => {
              const [px, py] = lasplek(i / 14);
              const heet = Math.max(0, 1 - (u * 14 - i) / 6);
              return (
                <g key={i}>
                  <ellipse cx={r1(px / 4)} cy={r1(py / 4 + 0.4)} rx="3.7" ry="2.3" fill="#3a4248" /><ellipse cx={r1(px / 4)} cy={r1(py / 4)} rx="3.3" ry="1.9" fill="#a9b3b9" />
                  <ellipse cx={r1(px / 4 - 0.7)} cy={r1(py / 4 - 0.5)} rx="1.3" ry=".7" fill="#eef2f4" />
                  {heet > 0 && <ellipse cx={r1(px / 4)} cy={r1(py / 4)} rx="3.5" ry="2.1" fill={heet > 0.6 ? '#ffe48f' : '#ff8a3c'} opacity={r1(heet)} />}
                </g>
              );
            })}
            <g transform={zet(dx, dy)}>
              {toorts()}
              <g transform={t < 1 ? zet(0, 0, los(Math.round(t * 60)) * 40 - 20, [NAAD[0] / 4, NAAD[1] / 4]) : undefined} opacity={t < 1 ? 0.75 + 0.25 * los(Math.round(t * 75) + 5) : undefined}>{boog()}</g>
              <Vat spiegel op={[91, 35]} as={165} s={0.9} arm={[46, 50]} wie={HENK} />
            </g>
          </g>
        );
      }} />
    );
  },

  // "de draadtap": the tap — half a turn on, a quarter back to break the chip; so it cuts its thread down into the hole.
  'w.draadtap': () => (
    <Film ms={4600} draw={(t) => {
      const g = -540 + langs(t, [0, 0], [0.04, 0], [0.2, 200], [0.25, 200], [0.34, 130], [0.38, 130], [0.54, 330], [0.58, 330], [0.67, 260], [0.71, 260], [0.95, 540], [1, 540])[0];
      const diep = langs(t, [0, -8], [0.03, 0], [0.2, 4], [0.34, 3], [0.38, 3], [0.54, 8], [0.67, 7], [0.71, 7], [0.95, 13], [1, 13])[0];
      const [x, y] = staaf(-29 + g, 55, 0.36);
      const c: Pt = [55, 35 + diep];
      const eind = (k: number, u = 1): Pt => [c[0] + x * k * u, c[1] + y * k * u];
      const kant = y * 1 > 0 ? 1 : -1; // the half that points at us is drawn over the hub
      const arm = (k: number) => (
        <g strokeLinecap="round" fill="none">
          <path d={D([c, eind(k)])} stroke="#4b565e" strokeWidth="6.6" /><path d={D([c, eind(k)])} stroke="#a7b2b9" strokeWidth="4.6" /><path d={D([eind(k, 0.02), eind(k)])} stroke="#ffffff" strokeWidth="1.3" transform="translate(0 -1.2)" />
          <path d={D([eind(k, 0.62), eind(k)])} stroke="#1b2125" strokeWidth="8" /><path d={D([eind(k, 0.64), eind(k)])} stroke="#69747b" strokeWidth="2" transform="translate(0 -1.7)" />
        </g>
      );
      const groef = ((g + 540) % 360 + 360) % 360;
      return (
        <g className="echt">
          {tapBlok()}
          <clipPath id="vak-gat"><path d="M0 -40H120V73.5H63.5C62 77.5 48 77.5 46.5 73.5H0Z" /></clipPath>
          <g clipPath="url(#vak-gat)"><g transform={zet(0, diep)}>
            {tapStift()}
            {[0, 120, 240].map((f) => { const a = ((groef + f) * Math.PI) / 180; return Math.cos(a) > 0.15 && <path key={f} d={`M${r1(55 - 4.6 * Math.sin(a) - 1.3 * Math.cos(a))} 48V76H${r1(55 - 4.6 * Math.sin(a) + 1.3 * Math.cos(a))}V48Z`} fill="#20272c" opacity=".8" />; })}
          </g></g>
          {[0, 1, 2, 3].map((i) => t > 0.25 + i * 0.09 && <path key={i} d={`M${46 - i * 4} ${75 + (i % 2) * 3}q2 -3 4 0t3 -1`} fill="none" stroke="#dfe5e8" strokeWidth="1.2" />)}
          {arm(-kant)}
          <ellipse cx={c[0]} cy={r1(c[1] + 1.5)} rx="12.5" ry="9.5" fill="#59656d" /><ellipse cx={c[0]} cy={r1(c[1] - 1)} rx="12" ry="8" fill="#c3ccd1" /><ellipse cx={r1(c[0] - 3)} cy={r1(c[1] - 3)} rx="6" ry="3" fill="#ffffff" opacity=".7" />
          {arm(kant)}
          <g transform={`translate(${c[0]} ${r1(c[1] - 2)}) scale(1 .62) rotate(${r1(g)})`}><path d="M-4 -4H4V4H-4Z" fill="#20272c" /><path d="M-3 -3H3V3H-3Z" fill="#8d99a1" /></g>
        </g>
      );
    }} />
  ),

  // "de kolomboormachine": the pillar drill — the work clamped down; the lever brings the turning bit into it, and up again.
  'w.kolomboormachine': () => (
    <Film ms={4400} draw={(t) => {
      const u = langs(t, [0, 0], [0.12, 0], [0.3, 0.45], [0.75, 1.12], [0.82, 1.12], [1, 0.45])[0];
      const s = (t * 26) % 1;
      return (
        <g className="echt">
          {boorVoet()}
          <g transform={zet(0, u * 9 - 7.5)}>
            {boorkop()}
            {t < 1 && [0, 1].map((i) => <path key={i} d={`M46.2 ${r1(66 + ((i + 1 - s) % 2) * 2.5)}L48.6 ${r1(64.6 + ((i + 1 - s) % 2) * 2.5)}`} stroke="#2b343a" strokeWidth=".7" />)}
          </g>
          {klemblok()}
          {t > 0.32 && Array.from({ length: Math.min(7, Math.round((t - 0.3) * 14)) }, (_, i) => <path key={i} d={`M${r1(42 + los(i) * 11)} ${r1(65.5 - los(i + 4) * 1.5)}q1 -2.2 2.2 0`} fill="none" stroke="#e8edf0" strokeWidth=".9" />)}
          {boorHuis()}
          <g transform={zet(0, 0, (u - 0.45) * 130, [88, 38])}>{boorHendel()}</g>
          {/* A hand round the lever's knob: it pulls the lever down and lets it come up again */}
          {(() => { const h = (u - 0.45) * 130; const d = draai([19, -4.5], h); return <Vat v="reling" spiegel op={[88 + d[0], 38 + d[1]]} as={166 + h * 0.5} s={0.62} arm={[46, 40]} wie={BRAM} />; })()}
        </g>
      );
    }} />
  ),

  // "de bankschroef": the vice — the bar turns the screw clockwise, the loose jaw comes up to the work and holds it.
  'w.bankschroef': () => (
    <Film ms={3800} draw={(t) => {
      const u = langs(t, [0, 0], [0.06, 0], [0.86, 1], [1, 1])[0];
      const a = -((1 - u) * 720 * Math.PI) / 180;
      const x = -18 * (1 - Math.min(1, u * 1.04));
      // The bar turns in a plane that we see almost from its edge
      const e: Pt = [2 * Math.cos(a) + 5.5 * Math.sin(a), 25.5 * Math.cos(a)];
      const m: Pt = [15.5, 60.5];
      const [p, q]: Pt[] = [[m[0] - e[0], m[1] - e[1]], [m[0] + e[0], m[1] + e[1]]];
      return (
        <g className="echt">
          {schroefVoet()}
          {werkstuk()}
          <g transform={zet(x, 0)}>{bekLos()}</g>
          {bekVast()}
          <g transform={zet(x, 0)}>
            {spilkop()}
            <path d={D([p, q])} stroke="#39434b" strokeWidth="4.3" strokeLinecap="round" /><path d={D([p, q])} stroke="#c3ccd1" strokeWidth="2" strokeLinecap="round" />
            {[p, q].map((k, i) => <g key={i}><circle cx={r1(k[0])} cy={r1(k[1])} r="4.2" fill="#4e5960" /><circle cx={r1(k[0] - 0.7)} cy={r1(k[1] - 0.8)} r="2.6" fill="#c3ccd1" /></g>)}
          </g>
        </g>
      );
    }} />
  ),

  // "de pijpsnijder": the pipe cutter — it goes round and round the pipe, the wheel pressed in a little deeper each time.
  'w.pijpsnijder': () => (
    <Film ms={4200} draw={(t) => {
      const g = langs(t, [0, -720], [0.06, -720], [0.42, -360], [0.5, -360], [0.92, 0], [1, 0])[0];
      return (
        <g className="echt" transform="translate(5 9) scale(.88)">
          {buisAchter()}
          <g transform={zet(0, 0, g, [62, 42.5])}>{snijder()}</g>
          {buisVoor()}
        </g>
      );
    }} />
  ),

  // "de popnageltang": the rivet gun — the rivet through both plates, a squeeze: its far end swells, the pin breaks off.
  'w.popnageltang': () => (
    <Film ms={4200} draw={(t) => {
      const [w, k, trek] = langs(t, [0, -20, 0, 0], [0.2, 0, 0, 0], [0.28, 0, 0, 0], [0.52, 0, 1, 1], [0.56, 0, 1, 1.7], [0.66, 0, 0.9, 1.7], [0.9, -14, 0.2, 1.7], [1, -14, 0.2, 1.7]);
      const bol = zacht(t, 0.3, 0.52);
      const los1 = t >= 0.54;
      const nagel = t < 0.2 ? w : 0;
      return (
        <g className="echt">
          <Ground cx={58} cy={106} rx={42} ry={3} />
          <g transform="translate(80 72) rotate(8) scale(.72) translate(-76 -66)">
            {platen()}
            <g transform={zet(nagel, 0)}>
              {/* The pin with its head, the sleeve, the flange */}
              {!los1 && <path d={`M${r1(118 - trek * 3)} 56H${r1(135 - bol * 4)}V59.5H${r1(118 - trek * 3)}Z`} fill="#7d8991" />}
              <path d={`M118 53H${r1(131 - bol * 5)}V62H118Z`} fill="#c3ccd1" /><path d={`M118 53H${r1(131 - bol * 5)}V55.2H118Z`} fill="#ffffff" />
              <ellipse cx={r1(130 - bol * 2.5)} cy="57.5" rx={r1(2.5 + bol)} ry={r1(4.6 + bol * 4.4)} fill="#a9b4bb" /><ellipse cx={r1(130 - bol * 2.5)} cy={r1(55.5 - bol)} rx={r1(1.5 + bol * 0.4)} ry={r1(1.8 + bol)} fill="#ffffff" opacity=".8" />
              <path d="M115 49.5C118 50 118.8 54 118.8 57.5S118 65 115 65.5Z" fill="#c3ccd1" />
            </g>
            <g transform={zet(w, 0)}>
              {los1 && <path d="M100 56H121V59H100Z" fill="#7d8991" />}
              {(() => { const G = [30, 70, 165, 1.9] as const; return <>
              <Vat v="tangAchter" op={[G[0], G[1]]} as={G[2]} s={G[3]} arm={[-40, -50]} wie={AMINA} />
              <g transform={zet(0, 0, 16 - 24 * (1 - k), [70, 65])}>{popOnder()}</g>
              {popBoven()}
              <HandEcht v="tangVoor" {...omDing('tangVoor', [G[0], G[1]], G[2], G[3])} scale={G[3]} skin={AMINA.skin} /></>; })()}
            </g>
          </g>
        </g>
      );
    }} />
  ),

  // "de schroefmachine": the screwdriver on air — straight on the screw, until its head is flush.
  'w.schroefmachine': () => (
    <Film ms={3400} draw={(t) => {
      const [y, h] = langs(t, [0, -16, 0], [0.16, -12, 0], [0.24, -12, 0], [0.8, 0, 0], [0.86, 0, 3], [0.94, 0, 0], [1, 0, 0]);
      const uit = t > 0.2 && t < 0.82;
      return (
        <g className="echt">
          {plaatdeel()}
          <g transform={zet(0, Math.max(-12, y))}>
            {schroefje()}
            {uit && <path d={`M${r1(65.5 + ((t * 30) % 1) * 4.5)} 80.5l1.5 5`} stroke="#39434a" strokeWidth="1" />}
          </g>
          <g transform={zet(uit ? 0.3 * Math.sin(t * 300) : 0, y, h, [68, 60])}>
            <path d="M68 12C67 -2 78 2 84 -8" fill="none" stroke={PAL.greenShade} strokeWidth="5" /><path d="M67 12C66 -2 77 2 83 -8" fill="none" stroke={PAL.green} strokeWidth="2.6" />
            <g transform="translate(68 41) rotate(90) scale(.76)">{luchtschroever()}</g>
            <Vat v="reling" spiegel op={[67, 36]} as={90} s={1} arm={[-60, 6]} wie={BRAM} />
          </g>
        </g>
      );
    }} />
  ),

  // "de slagmoersleutel": the impact wrench — the socket over the nut, then it hammers the nut loose.
  'w.slagmoersleutel': () => (
    <Film ms={3600} draw={(t) => {
      const x = langs(t, [0, 24], [0.22, 0], [1, 0])[0];
      const aan = t > 0.3 && t < 0.92;
      const tik = aan ? 0.7 * Math.sin(t * 260) : 0;
      return (
        <g className="echt">
          {autowiel()}
          <g transform={zet(49.4 + x + Math.abs(tik) * 0.6, 49.6 + tik * 0.4, tik * 0.6, [40, 10])}>
            {slagsleutel()}
            {aan && [0, 1].map((i) => <path key={i} d={`M1.5 ${r1(-3.3 + (((t * 34 + i / 2) % 1) * 6.6))}H8`} stroke="#4b565e" strokeWidth="1" />)}
            <Vat v="zaag" op={[42, 18]} as={76} s={0.78} arm={[60, 30]} wie={BRAM} />
          </g>
        </g>
      );
    }} />
  ),

  // "de tiewrap": the cable tie — the tail is pulled through the head, tooth by tooth, until it is tight.
  'w.tiewrap': () => (
    <Film ms={3200} draw={(t) => {
      const u = 1 - langs(t, [0, 0], [0.1, 0], [0.32, 0.42], [0.42, 0.42], [0.62, 0.78], [0.7, 0.78], [0.9, 1], [1, 1])[0];
      return (
        <g className="echt" transform="translate(0 26) scale(.8)">
          <g transform={zet(-26 * u, 18 * u, 8 * u, [62, 40])}>
            {tiestaart()}
            <Vat v="pincet" op={[93, 17]} as={-46} s={1.5} arm={[60, -20]} wie={JADA} />
          </g>
          {kabelbundel()}
        </g>
      );
    }} />
  ),

  // "de afsluiter": the ball valve — a quarter turn: with the lever along the pipe it is open, across the pipe it is shut.
  'w.afsluiter': () => (
    <Film ms={3400} draw={(t) => {
      const g = 78 * (1 - langs(t, [0, 0], [0.16, 0], [0.7, 1.03], [0.8, 1], [1, 1])[0]);
      const e = staaf(g, 47, 0.42);
      const c: Pt = [60, 34];
      const punt: Pt = [c[0] + e[0], c[1] + e[1]];
      const h = (Math.atan2(e[1], e[0]) * 180) / Math.PI;
      const mid: Pt = [c[0] + e[0] * 0.74, c[1] + e[1] * 0.74];
      return (
        <g className="echt" transform="translate(12 22) scale(.8)">
          {kraanlijf()}
          <g strokeLinecap="round" fill="none">
            <path d={D([c, punt])} stroke="#5e0f0a" strokeWidth="11.5" transform="translate(.4 2.2)" /><path d={D([c, punt])} stroke="#c93424" strokeWidth="11" /><path d={D([c, punt])} stroke="#e85a49" strokeWidth="5" transform="translate(0 -2.2)" /><path d={D([c, punt])} stroke="#ffd3ca" strokeWidth="1.3" transform="translate(0 -3.8)" />
          </g>
          <ellipse cx={c[0]} cy={c[1] + 2} rx="10" ry="8.6" fill="#7f150c" /><ellipse cx={c[0]} cy={c[1]} rx="10" ry="8.6" fill="#d9402f" />
          <g transform={`translate(${c[0]} ${c[1]}) scale(1 .72) rotate(${r1(g)})`}><path d="M5 0L2.5 4.3H-2.5L-5 0L-2.5 -4.3H2.5Z" fill="#a9b4bb" /><circle r="2.2" fill="#59646c" /></g>
          <Vat v="reling" spiegel op={mid} as={h * 0.9 + 180} s={1.3} arm={[34, -60]} wie={HENK} />
        </g>
      );
    }} />
  ),
} as Record<string, () => JSX.Element>;
