import type { JSX } from 'react';
import { Bust } from '../pictures/bust';
import { lightDrawing } from '../pictures/licht';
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

/**
 * The mill, as the tall town mills in Holland are (the owner, 25 December 2026: "die molen klopt niet"):
 * eight-sided, so three sides show, each with its own light; a brick foot, a gallery all round, a
 * thatched body that curves in, and a cap like a boat upside down that the sails' shaft comes out of.
 * It stands free of the houses. The shaft is at (300, 212), on the sheet at (300, 330); a sail is as long as the body is high.
 */
function molen(p: Teken) {
  const voet: [number, number][] = [[222, 214], [262, 258], [338, 342], [378, 386]];
  const vlak = ['#c98564', '#ad664c', '#754133'];
  // The brick foot
  for (let i = 0; i < 3; i++) {
    const [[a, c], [b, d]] = [voet[i], voet[i + 1]];
    p.v(`M${a} 506H${b}L${d} 790H${c}Z`, p.lin(a, 0, b, 0, [0, tint(vlak[i], 0.08)], [1, tint(vlak[i], -0.1)]), () => p.l(rijen(520, 13, a - 10, b + 10), '#5f3328', 1.2, { o: 0.3, cap: 'butt' }));
  }
  p.l('M262 512L258 790M338 512L342 790', '#5f3328', 2, { o: 0.4 });
  raam(p, 287, 560, 26, 44);
  // The beams that turn the cap, behind the body
  p.l('M222 240H378', '#5a4530', 9).l('M226 242L252 420M374 242L348 420', '#6d553b', 6);
  // The thatch: three sides that curve in, with a cut edge above the gallery
  const riet = ['#b89c74', '#97794f', '#5b4931'];
  const top = [256, 280, 320, 344]; const onder = [218, 260, 340, 382]; const bocht = [246, 275, 325, 354];
  for (let i = 0; i < 3; i++) {
    const [t, u, k, l, m, n] = [top[i], top[i + 1], bocht[i], bocht[i + 1], onder[i], onder[i + 1]];
    p.v(`M${t} 250H${u}C${l} 340 ${l + (n - l) * 0.3} 420 ${n} 494H${m}C${k + (m - k) * 0.3} 420 ${k} 340 ${t} 250Z`, p.lin(m, 0, n, 0, [0, tint(riet[i], 0.1)], [1, tint(riet[i], -0.1)]), () => {
      let d = '';
      for (let y = 262; y < 494; y += 9) for (let x = m - 4 + ((y * 7) % 11); x < n + 8; x += 11) d += `M${x} ${y}l${(i - 1) * 2} 8`;
      p.l(d, '#3d2f1e', 1.4, { o: 0.3, cap: 'butt' }).p(`M${m - 6} 480H${n + 6}V496H${m - 6}Z`, '#33271a', { o: 0.3 });
    });
  }
  raam(p, 290, 318, 20, 28);
  raam(p, 288, 402, 24, 34);
  // The gallery: brackets, the deck and its railing
  p.l('M190 508L228 556M236 510L250 556M364 510L350 556M410 508L372 556', '#6d553b', 6);
  p.p('M180 496L214 488H386L420 496V507H180Z', p.lin(0, 488, 0, 507, [0, '#f3ead9'], [1, '#a8967a']));
  p.l('M182 496V466M206 496V466M232 496V466M260 496V466M288 496V466M312 496V466M340 496V466M368 496V466M394 496V466M418 496V466M180 466H420', '#efe4d0', 4).l('M181 481H419', '#efe4d0', 2.4);
  // The cap, with the painted board under the shaft
  p.p('M246 254C244 214 262 172 300 158C338 172 356 214 354 254C330 264 270 264 246 254Z', p.lin(246, 158, 354, 258, [0, '#a08c70'], [0.45, '#6f5d47'], [1, '#382d22']));
  p.p('M264 248C264 216 276 190 300 178C324 190 336 216 336 248Z', p.lin(264, 0, 336, 0, [0, '#4f7a62'], [1, '#2c4a3b'])).l('M282 246V196M300 246V180M318 246V196', '#213a2e', 1.8, { o: 0.6 });
  p.p('M258 240Q300 256 342 240V254Q300 270 258 254Z', '#f3ead9').l('M264 249Q300 263 336 249', '#b4503c', 3);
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
  p.g(LAAG, () => molen(p));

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

/** The mill is lower than it was drawn (the owner: "veel te hoog"): its cap is level with the gables. */
const LAAG = 'translate(36 143.4) scale(.88)';

/** The four sails, round (300, 330), square to each other: the long pole, the lattice behind it with the
 *  cloth on it, and the narrow wind board before it. They turn to the left, as mills do. */
const wieken = teken('welkom-wieken', (p) => {
  for (const hoek of [0, 90, 180, 270]) {
    p.g(`${LAAG} rotate(${hoek} 300 212)`, () => {
      p.p('M302 20H331V166H302Z', p.lin(302, 0, 331, 0, [0, '#f6ead1'], [1, '#d8c49e']), { o: 0.94 });
      let d = 'M331 20V166M316 20V166';
      for (let y = 20; y <= 167; y += 14.6) d += `M300 ${y.toFixed(1)}H331`;
      p.l(d, '#6b5339', 2.4, { cap: 'butt' });
      p.p('M297 20L289 24V160L297 166Z', p.lin(289, 0, 297, 0, [0, '#b99468'], [1, '#8a6a45']));
      p.p('M295 212L297 12H303L305 212Z', p.lin(295, 0, 305, 0, [0, '#a07b52'], [1, '#5a4129']));
    });
  }
  p.p(blok(286, 198, 28, 28, 5), p.lin(286, 198, 314, 226, [0, '#8d8579'], [1, '#3d3831']), { t: `${LAAG} rotate(45 300 212)` }).e(300, 330, 8, 8, p.rad(297, 326, 11, 11, [0, '#d8d0c2'], [1, '#5a534a']));
});

/** Every layer of the start screen, by the name of its file. */
export const WELKOM: Record<string, () => JSX.Element> = {
  huizen: () => <g opacity=".62">{lucht()}</g>,
  wieken: () => <g opacity=".8">{wieken()}</g>,
  // Behind: Amina and Henk; before them Bram and Jada. A team photo: everybody looks at you, nobody at Bram
  // (the owner, 25 December 2026), and he only lifts his hand.
  amina: () => <g transform="translate(12 0)"><Bust who="amina" x={50} y={194} scale={0.98} expr="pleased" gaze={[-0.7, 0]} flip={false} /></g>,
  henk: () => <Bust who="henk" x={302} y={194} scale={1.02} expr="pleased" gaze={[-0.7, 0]} flip />,
  jada: () => <g transform="translate(191 0)"><Bust who="jada" x={46} y={200} scale={1.02} expr="pleased" gaze={[-0.6, 0]} flip={false} /></g>,
  bram: () => <g transform="translate(96 0)"><Bust who="bram" x={46} y={200} scale={1.12} expr="joy" gaze={[-0.6, 0]} flip={false} reach={[{ side: 'r', x: 98, y: 132, rotate: 6, scale: 0.68, fore: 25, move: { kind: 'wave', turn: -10 } }]} /></g>,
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
