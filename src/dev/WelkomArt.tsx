import type { JSX } from 'react';
import { Bust } from '../pictures/bust';
import { lightDrawing } from '../pictures/licht';
import { PAL } from '../pictures/kit';
import '../pictures/stof';
import { blok, teken, tint, type Teken } from '../pictures/echt/teken';

/**
 * The drawing of the start screen (the owner, 25 December 2026: the welcome page in the new, realistic
 * style): the four colleagues close together, and behind them a Dutch street with a mill and a factory
 * in the morning sun. Only drawn here, on /?shot=welkom: `node scripts/icons/make-welkom.cjs` writes each
 * layer to public/welkom/*.svg, and src/components/Crew.tsx puts those files on top of each other, so
 * the drawing costs the app's start nothing. Every layer is 360 × 194.
 */
const RAAM = '#7f9db0';

/** The joints between the rows of bricks, as one line. */
const rijen = (van: number, stap: number, x0: number, x1: number) => {
  let d = '';
  for (let y = van; y < 780; y += stap) d += `M${x0} ${y}H${x1}`;
  return d;
};

/** One window with a white frame, in perspective-free front view. */
function raam(p: Teken, x: number, y: number, w: number, h: number) {
  p.p(blok(x - 4, y - 4, w + 8, h + 8), '#f3ead9');
  p.p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#a9c4d2'], [0.5, RAAM], [1, '#55707f']));
  p.p(`M${x} ${y + h * 0.7}L${x + w * 0.6} ${y}H${x + w * 0.9}L${x} ${y + h}Z`, '#ffffff', { o: 0.22 });
  p.l(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.38}H${x + w}`, '#f3ead9', 3.5, { cap: 'butt' });
  p.p(blok(x - 7, y + h + 4, w + 14, 6), '#d9ccb6');
}

type Gevel = 'trap' | 'hals' | 'klok' | 'punt' | 'lijst';
/** The outline of a gable on a front of width w, its foot at y. */
function gevel(x: number, y: number, w: number, soort: Gevel): string {
  const m = x + w / 2;
  switch (soort) {
    case 'trap': {
      const s = w / 9;
      let d = `L${x} ${y}`;
      for (let i = 0; i < 4; i++) d += `V${y - 22 * (i + 1)}H${x + s * (i + 1)}`;
      d += `V${y - 104}H${x + s * 5}`;
      for (let i = 3; i >= 0; i--) d += `V${y - 22 * (i + 1)}H${x + w - s * i}`;
      return `${d}V${y}`;
    }
    case 'hals':
      return `L${x} ${y}Q${x + w * 0.24} ${y - 4} ${x + w * 0.25} ${y - 44}V${y - 78}H${x + w * 0.22}V${y - 86}Q${m} ${y - 116} ${x + w * 0.78} ${y - 86}V${y - 78}H${x + w * 0.75}V${y - 44}Q${x + w * 0.76} ${y - 4} ${x + w} ${y}`;
    case 'klok':
      return `L${x} ${y}Q${x + w * 0.2} ${y - 8} ${x + w * 0.22} ${y - 40}Q${x + w * 0.26} ${y - 88} ${m} ${y - 94}Q${x + w * 0.74} ${y - 88} ${x + w * 0.78} ${y - 40}Q${x + w * 0.8} ${y - 8} ${x + w} ${y}`;
    case 'punt':
      return `L${x} ${y}L${m} ${y - 86}L${x + w} ${y}`;
    default:
      return `L${x} ${y}V${y - 16}H${x + w}V${y}`;
  }
}

function huis(p: Teken, x: number, w: number, top: number, kleur: string, soort: Gevel, ramen = 2) {
  const d = `M${x} 790${gevel(x, top, w, soort)}V790Z`;
  // The roof behind the gable, a little to the right (light from the top left)
  if (soort !== 'lijst') p.p(`M${x + w / 2} ${top - 76}L${x + w + 16} ${top + 6}V${top + 40}H${x + w / 2}Z`, '#7b5142');
  p.v(d, p.lin(x, 0, x + w, 0, [0, tint(kleur, 0.2)], [0.5, kleur], [1, tint(kleur, -0.22)]), () => {
    p.l(rijen(top - 92, 13, x, x + w), tint(kleur, -0.35), 1.2, { o: 0.28, cap: 'butt' });
  });
  p.l(`M${x} ${top + 2}${gevel(x, top, w, soort)}`, '#f3ead9', 6);
  if (soort !== 'lijst') raam(p, x + w / 2 - 9, top - 44, 18, 26);
  else p.p(blok(x - 6, top - 24, w + 12, 12, 2), '#e9ddc6');
  const b = Math.min(26, (w - 24) / ramen - 12);
  const stap = w / ramen;
  for (let y = top + 24; y < 760; y += 76) for (let i = 0; i < ramen; i++) raam(p, x + stap * (i + 0.5) - b / 2, y, b, 46);
}

const lucht = teken('welkom-lucht', (p) => {
  // The low morning sun, soft at its edge
  p.e(720, 420, 420, 420, p.rad(720, 420, 420, 420, [0, '#ffd9a0', 0.95], [0.55, '#fbbf7d', 0.75], [0.86, '#f6b071', 0.55], [1, '#f6b071', 0]));
  const wolk = (x: number, y: number, s: number) => p.g(`translate(${x} ${y}) scale(${s})`, () => {
    p.p('M-100 20C-128 20 -130 -8 -100 -10C-98 -40 -56 -46 -42 -24C-28 -58 28 -56 36 -20C62 -36 92 -16 84 4C110 4 112 20 92 20Z', p.lin(0, -46, 0, 22, [0, '#fffdf6', 0.95], [1, '#fff3df', 0.35]));
  });
  wolk(640, 92, 0.72);
  wolk(960, 176, 0.5);

  huis(p, 24, 118, 452, '#b4654a', 'trap');
  huis(p, 142, 100, 520, '#c99a63', 'klok');
  // The mill: a brick foot, a thatched body that narrows, a gallery and the cap
  p.p('M286 790L300 470H420L434 790Z', p.lin(286, 0, 434, 0, [0, '#c78462'], [0.45, '#a9624a'], [1, '#6f3d31']));
  p.l(rijen(486, 14, 296, 424), '#6f3d31', 1.3, { o: 0.35 });
  p.v('M300 470L324 226H396L420 470Z', p.lin(300, 0, 420, 0, [0, '#b79a72'], [0.4, '#8f7452'], [1, '#54432f']), () => {
    let riet = '';
    for (let y = 236; y < 470; y += 11) riet += `M290 ${y}Q360 ${y + 9} 430 ${y}`;
    p.l(riet, '#4a3a28', 1.6, { o: 0.32 });
    p.p('M372 226H396L420 470H384Z', '#2f2418', { o: 0.2 });
  });
  raam(p, 349, 300, 20, 28);
  raam(p, 347, 386, 24, 32);
  p.p('M282 462H438V474H282Z', p.lin(0, 462, 0, 474, [0, '#f3ead9'], [1, '#bca98a']));
  p.l('M286 462V440M312 462V440M338 462V440M364 462V440M390 462V440M416 462V440M434 462V440M284 440H436', '#efe4d0', 4);
  p.l('M296 474L306 500M424 474L414 500M330 474L334 498M390 474L386 498', '#8a6a48', 5);
  p.p('M316 230Q318 176 362 170Q402 174 404 230Q360 242 316 230Z', p.lin(316, 170, 404, 236, [0, '#8a7a66'], [0.5, '#5f5244'], [1, '#342c25']));
  p.p('M314 228Q360 242 406 228L404 238Q360 250 316 238Z', '#f3ead9');

  huis(p, 442, 112, 432, '#a8553f', 'hals');
  huis(p, 554, 104, 356, '#d0a878', 'klok');
  huis(p, 658, 118, 440, '#95503d', 'trap');
  huis(p, 776, 108, 380, '#bd7a55', 'hals');
  huis(p, 884, 100, 470, '#cfae85', 'punt');

  // The factory: brick, a saw-tooth roof with glass in every tooth
  const x0 = 1000;
  for (let i = 0; i < 3; i++) {
    const x = x0 + i * 138;
    p.p(`M${x} 330L${x + 104} 196H${x + 116}L${x + 138} 330Z`, p.lin(x, 196, x + 138, 330, [0, '#8d98a0'], [1, '#56626b']));
    p.p(`M${x + 16} 324L${x + 104} 212V324Z`, p.lin(x + 16, 212, x + 104, 324, [0, '#d6e6ec'], [0.5, '#96b5c4'], [1, '#64818f']));
    p.l(`M${x + 46} 324V286M${x + 75} 324V250M${x + 104} 324V212M${x + 40} 294H${x + 104}M${x + 70} 256H${x + 104}`, '#eef0ea', 3.4, { cap: 'butt' });
  }
  p.v(`M${x0} 328H1414V790H${x0}Z`, p.lin(x0, 0, 1414, 0, [0, '#bb7455'], [0.6, '#a45f47'], [1, '#7c4536']), () => {
    p.l(rijen(344, 13, x0, 1414), '#5f3328', 1.2, { o: 0.26 });
  });
  p.p(blok(x0 - 8, 322, 430, 14, 2), p.lin(0, 322, 0, 336, [0, '#efe6d6'], [1, '#b8aa94']));
  for (const y of [366, 470, 574]) for (let i = 0; i < 5; i++) {
    const x = x0 + 24 + i * 79;
    p.p(blok(x - 5, y - 5, 60, 78), '#8a4c3a');
    p.p(blok(x, y, 50, 68), p.lin(x, y, x + 50, y + 68, [0, '#b9d0da'], [0.5, '#7f9db0'], [1, '#4f6977']));
    p.l(`M${x + 17} ${y}V${y + 68}M${x + 34} ${y}V${y + 68}M${x} ${y + 23}H${x + 50}M${x} ${y + 45}H${x + 50}`, '#39474f', 2.4, { cap: 'butt' });
    p.p(`M${x} ${y + 50}L${x + 32} ${y}H${x + 46}L${x} ${y + 68}Z`, '#ffffff', { o: 0.2 });
  }
});

/** The four sails, round (360, 206): lattice and cloth. */
const wieken = teken('welkom-wieken', (p) => {
  for (const hoek of [0, 90, 180, 270]) {
    p.g(`rotate(${hoek + 18} 360 206)`, () => {
      p.p(blok(366, 26, 34, 132), p.lin(366, 0, 400, 0, [0, '#f2e4c8'], [1, '#d2bd97']), { o: 0.92 });
      p.l('M366 26H400V158H366M377 26V158M389 26V158M366 44H400M366 62H400M366 80H400M366 98H400M366 116H400M366 134H400M366 152H400', '#6b5339', 2.6, { cap: 'butt' });
      p.p('M355 206L357 16H363L365 206Z', p.lin(355, 0, 365, 0, [0, '#a07b52'], [1, '#5a4129']));
    });
  }
  p.e(360, 206, 14, 14, p.rad(355, 200, 18, 18, [0, '#b8b0a4'], [1, '#4a443d']));
});

const Mok = () => (
  <g>
    <path d="M325.6 128.6H331.4Q336.4 128.6 336.4 133.6V139.2Q336.4 144.2 331.4 144.2H325.6" fill="none" stroke={PAL.paperShade} strokeWidth="3.4" />
    <path d="M305 124H327L325.4 146.4Q325 150.4 321 150.4H311Q307 150.4 306.6 146.4Z" fill={PAL.white} />
    <path d="M305.4 131.4H326.5L326.2 137.2H305.8Z" fill={PAL.red} />
    <ellipse cx="316" cy="124" rx="11" ry="2.9" fill={PAL.brown} stroke={PAL.white} strokeWidth="1.6" />
  </g>
);

/** Every layer of the start screen, by the name of its file. */
export const WELKOM: Record<string, () => JSX.Element> = {
  huizen: () => <g opacity=".62">{lucht()}</g>,
  wieken: () => <g opacity=".8">{wieken()}</g>,
  // Behind: Amina and Henk; before them Bram and Jada. All four turn a little to the middle.
  amina: () => <g transform="translate(12 0)"><Bust who="amina" x={50} y={194} scale={0.98} expr="pleased" tilt={3} flip={false} /></g>,
  henk: () => <Bust who="henk" x={302} y={194} scale={1.02} expr="pleased" tilt={-3} flip reach={[{ side: 'r', pose: 'grip', x: 337, y: 158, rotate: -10, scale: 0.68, elbow: [349, 192], keep: true, hold: <g transform="translate(5 18)"><Mok /></g> }]} />,
  jada: () => <Bust who="jada" x={232} y={200} scale={1.02} expr="pleased" tilt={-4} flip />,
  bram: () => <g transform="translate(96 0)"><Bust who="bram" x={46} y={200} scale={1.12} expr="joy" tilt={3} flip={false} reach={[{ side: 'r', x: 108, y: 90, rotate: 7, scale: 0.84, fore: 31, move: { kind: 'wave', turn: -14 } }]} /></g>,
};

/** All layers, each in a box of its own for the script, and the whole scene on top of it. */
export function WelkomSheet() {
  const ids = Object.keys(WELKOM);
  const laag = (id: string) => <svg className="pic" viewBox="0 0 360 194" width="1080" height="582" style={{ position: 'absolute', left: 0, top: 0, maxWidth: 'none' }}><g ref={(g) => lightDrawing(g)}>{WELKOM[id]()}</g></svg>;
  return (
    <div style={{ background: '#ede1cb', width: 1080, position: 'fixed', left: 0, top: 0, zIndex: 9 }}>
      <div id="welkom-alles" style={{ position: 'relative', height: 582, overflow: 'hidden' }}>{ids.map((id) => <div key={id} id={`welkom-${id}`}>{laag(id)}</div>)}</div>
    </div>
  );
}
