import type { JSX } from 'react';
import { BustBody, type Reach } from '../pictures/bustBody';
import { Kop } from '../pictures/leven/kop';
import type { CharacterId } from '../components/Characters';
import type { Expr } from '../components/Faces';
import { Lopend, tweeDozen } from '../pictures/echt/werkvloer';
import { Forklift } from '../pictures/echt/heffen';
import { lightDrawing } from '../pictures/licht';
import '../pictures/stof';
import '../pictures/potlood';
import { blok, teken, tint, type Teken } from '../pictures/echt/teken';

/**
 * The drawing of the start screen (the owner, 25 December 2026: the welcome page in the new, realistic
 * style): the four colleagues close together, and behind them the hall they work in, with the
 * morning sun in its windows (he asked for "het gevoel van een werkvloer" in place of the street with a mill). Only drawn here, on /?shot=welkom: `node scripts/icons/make-welkom.cjs` writes each
 * layer to public/welkom, and src/components/Crew.tsx puts those files on top of each other, so
 * the drawing costs the app's start nothing. Every layer is 360 × 194.
 */
/** The hall in one-point perspective: the eye is at (720, 440). `x` and `y` are distances from the eye
 *  on the sheet at depth 1 (the front edge); deeper is smaller. The back wall is at depth 2. */
const OOG = [720, 440] as const;
const pt = (x: number, y: number, z: number) => `${(OOG[0] + x / z).toFixed(1)} ${(OOG[1] + y / z).toFixed(1)}`;
/** How far the floor is below the eye. */
const GROND = 270;
/** A flat piece of a side wall (x fixed), from depth z0 to z1 and from height y0 to y1. */
const zij = (x: number, y0: number, y1: number, z0: number, z1: number) => `M${pt(x, y0, z0)}L${pt(x, y0, z1)}L${pt(x, y1, z1)}L${pt(x, y1, z0)}Z`;
/** A flat piece across the hall (depth fixed). */
const dwars = (x0: number, x1: number, y0: number, y1: number, z: number) => `M${pt(x0, y0, z)}L${pt(x1, y0, z)}L${pt(x1, y1, z)}L${pt(x0, y1, z)}Z`;

/** The high racking on the left, four bays deep: blue uprights, orange beams, pallets with boxes. */
function stelling(p: Teken) {
  const X = -560; const vloer = GROND; const lagen = [-330, -170, -10, 140]; const z = [0.86, 1.08, 1.32, 1.58, 1.86];
  p.p(zij(X - 60, -400, vloer, 0.86, 1.86), '#6d6258', { o: 0.35 });
  for (let v = 3; v >= 0; v--) {
    const [z0, z1] = [z[v], z[v + 1]];
    for (const [i, y] of lagen.entries()) {
      // Two pallets of boxes in every bay
      for (const k of [1, 0]) {
        const d = (z1 - z0) / 2; const [a, b] = [z0 + d * k + d * 0.1, z0 + d * (k + 1) - d * 0.08];
        const h = [96, 112, 84, 104][(v + i * 3 + k) % 4]; const kleur = ['#cf9d62', '#c08a4e', '#d8ab74', '#5f8fb0'][(v * 2 + i + k * 3) % 4];
        p.p(dwars(X - 74, X, y - h - 10, y - 12, a), tint(kleur, 0.12)).p(`M${pt(X - 74, y - h - 10, a)}L${pt(X - 74, y - h - 10, b)}L${pt(X, y - h - 10, b)}L${pt(X, y - h - 10, a)}Z`, tint(kleur, 0.3));
        p.p(zij(X, y - h - 10, y - 12, a, b), kleur).p(zij(X, y - 12, y, a, b), '#8a6238');
        const m = (a + b) / 2; p.l(`M${pt(X, y - h - 10, m)}L${pt(X, y - 12, m)}M${pt(X, y - h / 2 - 11, a)}L${pt(X, y - h / 2 - 11, b)}`, tint(kleur, -0.3), 1.8, { o: 0.7 });
        p.p(zij(X, y - h * 0.4, y - h * 0.4 + 16, a + (b - a) * 0.12, a + (b - a) * 0.34), '#fbf6ea', { o: 0.9 });
      }
      p.p(zij(X + 2, y, y + 13, z0, z1), '#e8792a').l(`M${pt(X + 2, y + 1, z0)}L${pt(X + 2, y + 1, z1)}`, '#ffb67a', 1.8);
    }
  }
  for (const d of [...z].reverse()) p.p(`M${pt(X - 9, -420, d)}L${pt(X + 9, -420, d)}L${pt(X + 9, vloer, d)}L${pt(X - 9, vloer, d)}Z`, p.lin(OOG[0] + (X - 9) / d, 0, OOG[0] + (X + 9) / d, 0, [0, '#5b8fc4'], [1, '#234c7c']));
}

/** The wall on the right: steel sheet, high windows with the morning sun, steel columns. */
function gevelwand(p: Teken) {
  const X = 600;
  p.p(zij(X, -440, GROND, 0.8, 2), p.lin(1470, 0, 1020, 0, [0, '#c9bda9'], [1, '#e6dac4']));
  let golf = ''; for (let z = 0.84; z < 2; z += 0.035 * z) golf += `M${pt(X, -440, z)}L${pt(X, GROND, z)}`;
  p.l(golf, '#8f8371', 1.2, { o: 0.35, cap: 'butt' });
  for (const [a, b] of [[0.84, 1.02], [1.09, 1.3], [1.38, 1.62], [1.7, 1.94]]) {
    p.p(zij(X, -352, -78, a - 0.012, b + 0.014), '#4c5a63').p(zij(X, -342, -88, a, b), p.lin(0, 140, 0, 370, [0, '#fff3d2'], [0.6, '#ffdca0'], [1, '#f9c27c']));
    const m = (a + b) / 2; p.l(`M${pt(X, -342, m)}L${pt(X, -88, m)}M${pt(X, -257, a)}L${pt(X, -257, b)}M${pt(X, -172, a)}L${pt(X, -172, b)}`, '#4c5a63', 3, { cap: 'butt' });
  }
  for (const z of [1.985, 1.66, 1.34, 1.055, 0.82]) p.p(`M${pt(X - 26, -440, z)}L${pt(X, -440, z)}L${pt(X, GROND, z)}L${pt(X - 26, GROND, z)}Z`, p.lin(OOG[0] + (X - 26) / z, 0, OOG[0] + X / z, 0, [0, '#8696a0'], [0.4, '#b9c5cb'], [1, '#54626b']));
}

/** The back wall: windows up high, a roller door. */
function achterwand(p: Teken) {
  p.p(dwars(-620, 620, -440, GROND, 2), p.lin(0, 220, 0, 650, [0, '#efe4cf'], [1, '#d9ccb4']));
  let golf = ''; for (let x = -610; x < 620; x += 22) golf += `M${pt(x, -440, 2)}L${pt(x, GROND, 2)}`;
  p.l(golf, '#a89a84', 1.2, { o: 0.4, cap: 'butt' });
  for (let i = 0; i < 5; i++) {
    const x = -540 + i * 222;
    p.p(dwars(x - 6, x + 198, -372, -214, 2), '#4c5a63').p(dwars(x, x + 192, -366, -220, 2), p.lin(0, 250, 0, 335, [0, '#fff8e4'], [1, '#ffd592']));
    p.l([48, 96, 144].map((k) => `M${pt(x + k, -366, 2)}L${pt(x + k, -220, 2)}`).join('') + `M${pt(x, -293, 2)}L${pt(x + 192, -293, 2)}`, '#4c5a63', 2.2, { cap: 'butt' });
  }
  // The roller door
  p.p(dwars(130, 500, -160, GROND, 2), '#4c5a63').p(dwars(146, 484, -146, GROND, 2), p.lin(0, 370, 0, 650, [0, '#4f86b4'], [1, '#2f5f8b']));
  let lat = ''; for (let y = -128; y < GROND; y += 20) lat += `M${pt(146, y, 2)}L${pt(484, y, 2)}`;
  p.l(lat, '#234c72', 1.6, { o: 0.6, cap: 'butt' });
}

const vloer = teken('welkom-werkvloer', (p) => {
  // The roof and the floor
  p.p(`M${pt(-620, -440, 0.8)}L${pt(620, -440, 0.8)}L${pt(620, -440, 2)}L${pt(-620, -440, 2)}Z`, p.lin(0, -60, 0, 220, [0, '#cdbfa8'], [1, '#e9ddc6']));
  p.p(`M${pt(-620, GROND, 2)}L${pt(620, GROND, 2)}L${pt(620, GROND, 0.8)}L${pt(-620, GROND, 0.8)}Z`, p.lin(0, 575, 0, 700, [0, '#cfc4b0'], [1, '#a99d89']));
  achterwand(p);
  gevelwand(p);
  stelling(p);
  // The yellow lines of the walkway
  p.p(`M${pt(-110, GROND, 2)}L${pt(-94, GROND, 2)}L${pt(-94, GROND, 0.8)}L${pt(-110, GROND, 0.8)}Z`, '#eeb01e').p(`M${pt(94, GROND, 2)}L${pt(110, GROND, 2)}L${pt(110, GROND, 0.8)}L${pt(94, GROND, 0.8)}Z`, '#eeb01e');
  // The steel of the roof: a lattice beam over the hall at every column
  for (const z of [1.66, 1.34, 1.055]) {
    const [a, b] = [-452, -372]; let tralie = '';
    for (let x = -600, i = 0; x < 600; x += 75, i++) tralie += `M${pt(x, i % 2 ? a : b, z)}L${pt(x + 75, i % 2 ? b : a, z)}`;
    p.l(tralie, '#6b7a84', 5 / z).p(dwars(-620, 620, a - 8, a + 8, z), '#54626b').p(dwars(-620, 620, b - 9, b + 9, z), p.lin(0, OOG[1] + (b - 9) / z, 0, OOG[1] + (b + 9) / z, [0, '#aebbc2'], [1, '#54626b']));
  }
  // The rail of the crane, far back in the hall, before the last lamps
  p.p(dwars(-548, 598, -330, -296, 1.45), p.lin(0, 212, 0, 236, [0, '#ffd766'], [0.5, '#eeb01e'], [1, '#a8750a'])).p(dwars(-548, 598, -301, -292, 1.45), '#8a5f08').l(`M${pt(-548, -329, 1.45)}L${pt(598, -329, 1.45)}`, '#fff0b8', 1.8);
  // The lamps between them
  for (const z of [1.82, 1.2]) for (const x of [-270, 270]) {
    const [u, v] = [OOG[0] + x / z, OOG[1] - 330 / z]; const s = 1 / z;
    p.l(`M${u} ${v - 70 * s}V${v}`, '#54626b', 3).p(`M${u - 44 * s} ${v + 30 * s}Q${u - 40 * s} ${v} ${u - 10 * s} ${v - 6 * s}H${u + 10 * s}Q${u + 40 * s} ${v} ${u + 44 * s} ${v + 30 * s}Z`, p.lin(u - 44 * s, 0, u + 44 * s, 0, [0, '#5d8a6c'], [1, '#2b4d3a'])).e(u, v + 30 * s, 44 * s, 9 * s, '#fff2c4').gloed(u, v + 44 * s, 90 * s, 60 * s, '#ffe9b0', 0.5);
  }
});

/** The depth of the crane's rail: far behind the four, so nobody stands under the load. */
const DIEP = 'translate(720 440) scale(.69) translate(-720 -440)';
/** The crane's trolley with a crate on its hook, by itself: it comes in along the rail. */
const kraan = teken('welkom-kraan', (p) => p.g(DIEP, () => {
  const x = 738;
  p.p(blok(x - 54, 118, 108, 46, 6), p.lin(0, 118, 0, 164, [0, '#6d7d87'], [1, '#2c383f'])).p(blok(x - 44, 126, 34, 22, 3), '#f0b61f').e(x - 32, 116, 11, 11, '#3a464e').e(x + 32, 116, 11, 11, '#3a464e').e(x - 32, 116, 4, 4, '#aab7be').e(x + 32, 116, 4, 4, '#aab7be');
  p.g('translate(0 -22)', () => {
    p.l(`M${x - 9} 186V206M${x + 9} 186V206`, '#39444c', 4).p(blok(x - 17, 202, 34, 24, 5), p.lin(x - 17, 0, x + 17, 0, [0, '#ffd766'], [1, '#b98312']));
    p.l(`M${x} 226V238C${x + 16} 240 ${x + 14} 260 ${x} 260C${x - 9} 260 ${x - 12} 253 ${x - 10} 248`, '#39444c', 6);
    p.l(`M${x} 256L${x - 62} 296M${x} 256L${x + 50} 296M${x} 256L${x + 78} 284`, '#e8792a', 4.5);
    // The crate
    p.p(`M${x - 66} 296H${x + 54}L${x + 82} 282H${x - 38}Z`, '#e6bd87').p(`M${x + 54} 296L${x + 82} 282V356L${x + 54} 374Z`, '#8f6233');
    p.p(blok(x - 66, 296, 120, 78), p.lin(x - 66, 296, x + 54, 374, [0, '#d8a768'], [1, '#b37d40'])).l(`M${x - 66} 322H${x + 54}M${x - 66} 348H${x + 54}`, '#7d5429', 2.4).p(blok(x - 66, 296, 14, 78), '#c48f50').p(blok(x + 40, 296, 14, 78), '#a87236').l(`M${x - 52} 296V374M${x + 40} 296V374`, '#7d5429', 2);
  });
}));

/** The head against the body, as the app's moving cast (`ZOOM` in Characters.tsx): behind the sign only the shoulders
 *  show, so with a bust's own head it was all heads (the owner, 28 December 2026: "nog in het oude formaat"). */
const HOOFD = 0.82;
function Collega({ who, x, y, scale, expr, gaze, flip, reach }: { who: CharacterId; x: number; y: number; scale: number; expr: Expr; gaze: [number, number]; flip: boolean; reach?: Reach[] }) {
  return <BustBody who={who} x={x} y={y} scale={scale} flip={flip} reach={reach} kop={(look) => <g transform={`translate(60 97) scale(${HOOFD}) translate(-60 -97)`}><Kop who={who} expr={expr} gaze={gaze} look={look} collar /></g>} />;
}

/** Every layer of the start screen, by the name of its file. */
export const WELKOM: Record<string, () => JSX.Element> = {
  werkvloer: () => <g opacity=".66">{vloer()}<g transform="translate(80 100) scale(.52)"><Forklift lift rechts /></g><g transform="translate(212 88) scale(.6)"><Lopend>{tweeDozen()}</Lopend></g></g>,
  kraan: () => <g opacity=".82">{kraan()}</g>,
  // Behind: Amina and Henk; before them Bram and Jada. A team photo: everybody looks at you, nobody at Bram
  // (the owner, 25 December 2026), and he only lifts his hand.
  amina: () => <g transform="translate(2 0)"><Collega who="amina" x={50} y={196} scale={1.16} expr="pleased" gaze={[-0.7, 0]} flip={false} /></g>,
  henk: () => <Collega who="henk" x={298} y={196} scale={1.1} expr="pleased" gaze={[-0.7, 0]} flip />,
  jada: () => <g transform="translate(184 0)"><Collega who="jada" x={46} y={200} scale={1.18} expr="pleased" gaze={[-0.6, 0]} flip={false} /></g>,
  bram: () => <g transform="translate(84 0)"><Collega who="bram" x={46} y={200} scale={1.26} expr="joy" gaze={[-0.6, 0]} flip={false} reach={[{ side: 'r', x: 112, y: 126, rotate: 8, scale: 0.72, elbow: [111, 182], move: { kind: 'wave', turn: -10 } }]} /></g>,
};

/** All layers, each in a box of its own for the script, and the whole scene on top of it. */
export function WelkomSheet() {
  const ids = Object.keys(WELKOM);
  const laag = (id: string) => <svg className={id === 'werkvloer' ? 'pic' : 'pic word-pic'} viewBox="0 0 360 194" width="1080" height="582" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none' }}><g ref={(g) => lightDrawing(g)}>{WELKOM[id]()}</g></svg>;
  return (
    <div style={{ background: '#ede1cb', width: 1080, position: 'fixed', left: 0, top: 0, zIndex: 9 }}>
      <div id="welkom-alles" style={{ position: 'relative', height: 582, overflow: 'hidden' }}>{ids.map((id) => <div key={id} id={`welkom-${id}`}>{laag(id)}</div>)}</div>
    </div>
  );
}
