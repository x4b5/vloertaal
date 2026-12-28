import { JADA, Vat } from '../vak/delen';
import { Film } from '../film';
import { r1 } from '../kit';
import { at, plane, teken, vak, type Pt } from './teken';

/** Work with heat in "Echt licht": a pan on the gas, a weld. */

/** "koken": a steel pan of soup on a gas burner, seen from a little above, with a wooden spoon in it. */
const kookpan = teken('koken', (p) => {
  p.grond(240, 436, 200, 22, 0.36);
  // the burner: a black grate round a ring of flames
  p.p('M70 418H410L430 436Q430 446 420 446H60Q50 446 50 436Z', p.lin(0, 418, 0, 446, [0, '#59636a'], [0.35, '#2c343a'], [1, '#13181b']));
  p.e(240, 416, 112, 17, '#22292e').e(240, 412, 100, 13, p.lin(140, 0, 340, 0, [0, '#8b969d'], [0.4, '#c9d1d6'], [1, '#4d5860']));
  const vlam = (x: number, y: number, h: number) => {
    const d = `M${x} ${y - h}C${x + 5} ${y - h * 0.6} ${x + 13} ${y - h * 0.4} ${x + 11} ${y - 8}C${x + 9} ${y + 2} ${x - 9} ${y + 2} ${x - 11} ${y - 8}C${x - 13} ${y - h * 0.4} ${x - 4} ${y - h * 0.6} ${x} ${y - h}Z`;
    p.p(d, p.lin(0, y - h, 0, y, [0, '#7cc8f5', 0.75], [0.5, '#2f86e0'], [1, '#1b4fb0'])).p(`M${x} ${y - h * 0.5}Q${x + 7} ${y - 10} ${x} ${y - 3}Q${x - 7} ${y - 10} ${x} ${y - h * 0.5}Z`, '#d8f1ff', { o: 0.9 });
  };
  for (const x of [168, 204, 240, 276, 312]) vlam(x, 408 + Math.round((1 - Math.abs(x - 240) / 90) * 8), 44);
  for (const x of [84, 136, 344, 396]) p.p(`M${x - 6} 372H${x + 6}L${x + 9} 426H${x - 9}Z`, p.buis('#3a4248', x - 8, 0, x + 8, 0));
  p.p('M62 364H418Q424 364 424 370V374Q424 379 418 379H62Q56 379 56 374V370Q56 364 62 364Z', p.lin(0, 364, 0, 379, [0, '#6d777e'], [0.4, '#343c42'], [1, '#14181b']));
  // the handles
  for (const s of [1, -1]) {
    const t = s < 0 ? 'translate(480 0) scale(-1 1)' : undefined;
    p.l('M92 226H48Q30 226 30 240Q30 256 48 256H92', '#4b555c', 15, { t }).l('M92 223H48Q28 223 28 239', '#c9d1d6', 4, { t, o: 0.75 });
  }
  // the pan
  p.p('M80 186V330Q80 366 126 368H354Q400 366 400 330V186Z', p.lin(80, 0, 400, 0, [0, '#79858d'], [0.1, '#c5ced3'], [0.24, '#f3f6f7'], [0.36, '#b6c0c6'], [0.66, '#7d8991'], [0.88, '#515c64'], [1, '#79858d']));
  p.p('M80 322Q82 366 126 368H354Q398 366 400 322Q398 344 354 346H126Q82 344 80 322Z', '#2a3238', { o: 0.35 });
  p.l('M81 214C120 238 360 238 399 214', '#414b52', 2.4, { o: 0.45 });
  p.e(240, 184, 164, 44, p.lin(76, 0, 404, 0, [0, '#aab5bb'], [0.25, '#ffffff'], [0.6, '#a5b0b7'], [1, '#5d6971']));
  p.e(240, 185, 154, 38, p.lin(0, 147, 0, 223, [0, '#454f56'], [0.5, '#87939a'], [1, '#c9d1d6']));
  // the soup, with vegetables in it
  p.e(240, 194, 145, 29, p.rad(200, 186, 170, 40, [0, '#f7a94a'], [0.6, '#e57a22'], [1, '#b9530f']));
  p.gloed(178, 184, 62, 10, '#fff3cf', 0.6);
  for (const [x, y] of [[150, 200], [206, 210], [262, 212], [346, 194]] as Pt[]) p.e(x, y + 2, 15, 7, '#a8480c').e(x, y, 15, 7, p.lin(x - 14, y - 6, x + 14, y + 6, [0, '#ffc069'], [1, '#e8761a']));
  for (const [x, y, a] of [[180, 206, 20], [232, 200, -25], [318, 208, 10], [128, 190, -10], [284, 178, 30]]) p.p('M-13 0Q0 -9 13 0Q0 8 -13 0Z', p.lin(-13, 0, 13, 0, [0, '#8fc75a'], [1, '#3f8a35']), { t: `translate(${x} ${y}) rotate(${a})` });
});
const pollepel = teken('pollepel', (p) => {
  p.e(292, 199, 30, 9, '#a8480c', { o: 0.55 });
  p.p('M352 34Q362 26 370 36Q374 42 371 50L306 196Q296 204 280 197Z', p.lin(318, 110, 342, 120, [0, '#e2b57c'], [0.45, '#c08a4e'], [1, '#825327']));
  p.l('M356 46L296 188', '#f3d3a4', 3.4, { o: 0.7 });
  p.l('M270 199Q292 210 318 198', '#ffcf86', 3, { o: 0.8 });
});
const damp = teken('kookdamp', (p) => {
  // steam
  for (const [x, y] of [[132, 130], [206, 112], [276, 126]] as Pt[]) p.l(`M${x} ${y}C${x - 26} ${y - 28} ${x + 24} ${y - 46} ${x} ${y - 84}`, '#a9b4bb', 13, { o: 0.34 }).l(`M${x} ${y - 6}C${x - 22} ${y - 30} ${x + 22} ${y - 48} ${x + 2} ${y - 76}`, '#d5dce0', 6, { o: 0.7 });
});
/** The spoon goes round through the soup, along the bottom of the pan. */
export const koken = () => (
  <Film ms={4400} draw={(t) => {
    const a = t * Math.PI * 6;
    return (
      <g>
        {kookpan()}
        <g transform={`translate(${r1(-12 + 12 * Math.cos(a))} ${r1(3 * Math.sin(a))}) rotate(${r1(5 - 5 * Math.cos(a))} 73 49)`}>{pollepel()}<Vat op={[88, 16]} as={-66} s={0.55} arm={[40, 30]} wie={JADA} /></g>
        <g transform={`translate(${r1(1.500 * Math.sin(a))} ${r1(-1.500 + 1.500 * Math.cos(a * 2))})`}>{damp()}</g>
      </g>
    );
  }} />
);

/** The top of the two plates; the seam runs from the back to the front at u = 0.5. */
const BLAD = plane([112, 272], [404, 246], [462, 356], [22, 396]);
/** The place where the welding wire touches the steel. */
export const NAAD: Pt = BLAD(0.5, 0.5);
/** Along the seam: 0 at the front, 1 at NAAD. */
export const lasplek = (u: number): Pt => BLAD(0.5, 0.94 - 0.44 * u);

/** Two thick steel plates against each other, the seam between them. */
export const stalen = teken('lasplaten', (p) => {
  p.grond(246, 414, 226, 26, 0.38);
  const op = (u: number, v: number, z = 0): Pt => [BLAD(u, v)[0], BLAD(u, v)[1] + z];
  p.p(`M${at(op(1, 0))}L${at(op(1, 1))}L${at(op(1, 1, 28))}L${at(op(1, 0, 22))}Z`, p.lin(462, 356, 404, 246, [0, '#4a555d'], [1, '#232b30']));
  for (const [a, b, kleur] of [[0, 0.494, '#c3ccd2'], [0.506, 1, '#aab5bb']] as [number, number, string][]) {
    const [l, r] = [op(a, 1), op(b, 1)];
    p.p(`M${at(l)}L${at(r)}L${at(op(b, 1, 28))}L${at(op(a, 1, 28))}Z`, p.lin(l[0], 0, r[0], 0, [0, '#8a969e'], [1, '#56626a']));
    p.p(vak(BLAD, a, 0, b, 1), p.lin(l[0], l[1], op(b, 0)[0], op(b, 0)[1], [0, '#f3f6f7'], [0.45, kleur], [1, '#84919a']));
    // brushed steel
    p.op(BLAD, () => {
      for (let i = 1; i < 9; i++) p.l(`M${a + 0.02} ${i / 9}H${b - 0.02}`, '#ffffff', 1.5, { o: 0.26 });
    });
    p.l(`M${at(l)}L${at(r)}`, '#ffffff', 2.6, { o: 0.75 });
  }
  // the dark between the fronts
  p.l(`M${at(op(0.5, 1, 2))}L${at(op(0.5, 1, 26))}`, '#2c353b', 6, { cap: 'butt' });
  p.l(`M${at(op(0.5, 0))}L${at(op(0.5, 1))}`, '#20272c', 6);
});

/** The torch: a cable, a black grip with a red trigger, a bent neck and a copper nozzle. */
export const toorts = teken('lastoorts', (p) => {
  p.l('M424 134C468 150 470 196 446 236', '#14181b', 22).l('M424 131C462 148 464 192 441 230', '#59636a', 5, { o: 0.8 });
  p.l('M330 150C286 158 268 190 252 252', '#5d6971', 26).l('M326 145C282 154 262 186 247 246', '#c9d1d6', 9).l('M324 143C280 152 260 184 245 240', '#ffffff', 3, { o: 0.8 });
  p.p('M234 240L268 249L254 304L228 297Z', p.lin(232, 268, 264, 277, [0, '#f0b285'], [0.35, '#c8733f'], [1, '#6d3415']));
  p.l('M232 252L264 260.6', '#5b2a10', 3, { o: 0.6 });
  p.l(`M241 298L${at(NAAD)}`, '#aab4ba', 5);
  const greep = 'M312 134L408 108Q430 104 434 122Q438 140 418 146L322 172Q312 174 309 162L305 148Q304 137 312 134Z';
  p.v(greep, p.lin(360, 112, 374, 164, [0, '#e8604a'], [0.4, '#c93a2b'], [1, '#741a12']), () => {
    for (let i = 0; i < 6; i++) p.l(`M${336 + i * 13} ${120 - i * 3.5}L${350 + i * 13} ${172 - i * 3.5}`, '#5d130d', 4.5, { o: 0.65 });
    p.p('M296 128L326 120L338 176L306 184Z', p.lin(312, 128, 322, 176, [0, '#59636a'], [0.4, '#2c343a'], [1, '#101417']));
  });
  p.l('M330 134L412 112', '#ffb7a6', 4, { o: 0.75 });
  p.p('M350 166L384 157L380 178Q368 188 356 182Z', p.lin(352, 160, 380, 184, [0, '#4b555c'], [1, '#14181b']));
});

/** The arc: a white-blue light on the seam, and sparks that fly off it. */
export const boog = teken('lasboog', (p) => {
  const [x, y] = NAAD;
  p.gloed(x, y, 120, 92, '#6fc4ff', 0.75).gloed(x, y, 60, 46, '#ffffff', 1);
  let ster = '';
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    const l = i % 2 ? 15 : i % 4 ? 46 : 84;
    ster += `${i ? 'L' : 'M'}${at([x + Math.cos(a) * l, y + Math.sin(a) * l * 0.9])}`;
  }
  p.p(`${ster}Z`, p.rad(x, y, 84, 76, [0, '#ffffff'], [0.4, '#d9f1ff'], [1, '#5ab4f5']));
  const vonken: [number, number, number][] = [[-158, 66, 122], [-140, 74, 156], [-122, 66, 110], [-172, 78, 128], [-105, 80, 134], [168, 74, 112], [-150, 134, 176], [-28, 74, 118], [-12, 82, 140], [18, 76, 108]];
  for (const [hoek, van, tot] of vonken) {
    const a = (hoek * Math.PI) / 180;
    const op = (l: number): Pt => [x + Math.cos(a) * l, y + Math.sin(a) * l];
    p.l(`M${at(op(van))}L${at(op(tot))}`, '#f07a1c', 6).l(`M${at(op((van + tot) / 2))}L${at(op(tot))}`, '#ffd34d', 4);
    p.e(...op(tot), 5, 5, '#ffe89a');
  }
});

/** "lassen": the torch comes down to the seam between two steel plates, then the light and the sparks. */
