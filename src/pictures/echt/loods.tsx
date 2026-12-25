import { CurveArrow, Tick } from '../kitMeer';
import { Move, PAL } from '../kit';
import { doos, pallet } from './achterkant';
import type { Punt } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { at, blok, teken, tint, type Teken } from './teken';

/** Pallets and what stands on them, the dock door, control boxes, a school (25 December 2026). */

const P = kijk(340, 230, 250, { hoek: 33, neer: 16, ver: 1900 }, [14, 466, 432]);
const grond = (p: Teken, r: Plek, l: number, b: number): void => {
  const [mx, my] = r(l / 2, b / 2, 0);
  p.grond(mx, my + 6, 226, 62, 0.42);
};

/** The empty pallet: the boards one by one, with the gaps between them. */
export const palletLeeg = teken('pallet-leeg', (p) => {
  const r = kijk(340, 230, 60, { hoek: 33, neer: 21, ver: 1900 }, [8, 472, 372]);
  const c = '#c9985a';
  grond(p, r, 340, 230);
  p.op(bovenop(r, 0), () => [0, 97, 194].forEach((y) => p.p(blok(0, y, 340, 36), '#5a3a18')));
  for (const y of [194, 97, 0]) {
    doos(p, r, 0, y, 0, 340, 36, 9, tint(c, -0.1), false);
    for (const x of [0, 146, 292]) doos(p, r, x, y, 9, 48, 36, 34, tint(c, -0.08), false);
  }
  for (const y of [194, 97, 0]) doos(p, r, 0, y, 43, 340, 36, 7, c, false);
  for (const x of [0, 74, 148, 222, 296]) {
    doos(p, r, x, 0, 50, 44, 230, 9, tint(c, 0.12), false);
    p.op(bovenop(r, 59), () => {
      p.l(`M${x + 12} 10V214M${x + 31} 20V224`, '#a9733a', 1.8, { o: 0.5 });
      for (const y of [18, 115, 212]) p.e(x + 14, y, 3, 3, '#5a4a38').e(x + 30, y, 3, 3, '#5a4a38');
    });
  }
});

/** Boxes in layers on a pallet; the ring round the top layer is drawn over it. */
export const laag = teken('palletlaag', (p) => {
  grond(p, P, 340, 230);
  pallet(p, P, 0, 0, 0, 340, 230);
  const [l, b, h] = [112, 112, 66];
  for (let z = 0; z < 3; z++) for (const y of [116, 2]) for (let x = 0; x < 3; x++) doos(p, P, 1 + x * 113, y, 26 + z * 67, l, b, h, (x + z + (y > 9 ? 1 : 0)) % 2 ? '#cf9a60' : '#d8a86f');
  const z0 = 26 + 134;
  const hoeken: Punt[] = [[-6, -6, z0], [345, -6, z0], [345, 236, z0], [345, 236, z0 + 72], [-6, 236, z0 + 72], [-6, -6, z0 + 72]];
  const q = hoeken.map((a) => at(P(...a)));
  p.l(`M${q.join('L')}Z`, '#ffffff', 19).l(`M${q.join('L')}Z`, '#1f86cf', 11);
});
const zak = (p: Teken, x: number, y: number, z: number): void => {
  const [a, b] = P(x, y, z);
  p.p(`M${a - 62} ${b - 6}C${a - 72} ${b - 50} ${a - 66} ${b - 110} ${a - 52} ${b - 142}L${a - 58} ${b - 166}Q${a - 30} ${b - 156} ${a} ${b - 158}Q${a + 30} ${b - 156} ${a + 56} ${b - 162}L${a + 52} ${b - 138}C${a + 66} ${b - 100} ${a + 72} ${b - 46} ${a + 64} ${b}Q${a} ${b + 16} ${a - 62} ${b - 6}Z`, p.lin(a - 66, 0, a + 70, 0, [0, '#f3e6c6'], [0.4, '#dcc596'], [1, '#a1834c']));
  p.l(`M${a - 50} ${b - 141}Q${a} ${b - 130} ${a + 50} ${b - 138}`, '#8a6c38', 4).l(`M${a - 30} ${b - 128}Q${a - 38} ${b - 90} ${a - 34} ${b - 60}M${a + 40} ${b - 124}Q${a + 50} ${b - 80} ${a + 46} ${b - 30}`, '#a88b56', 3, { o: 0.7 });
  p.p(blok(a - 38, b - 96, 72, 56, 4), '#d9a31c').text(a - 2, b - 58, 25, 'MEEL', '#3a2a08');
};
const lading = teken('levering', (p) => {
  grond(p, P, 340, 230);
  pallet(p, P, 0, 0, 0, 340, 230);
  doos(p, P, 170, 110, 26, 165, 112, 120);
  doos(p, P, 170, 4, 26, 165, 104, 120, '#cf9a60');
  // The crate of tomatoes on the box
  doos(p, P, 176, 10, 147, 152, 92, 50, '#2f9150', false);
  p.op(zij(P, 197, 10), () => {
    for (let i = 0; i < 6; i++) p.p(blok(186 + i * 23, 20, 14, 18, 3), '#1c5f33');
  });
  p.op(bovenop(P, 197), () => p.p(blok(184, 17, 136, 78), '#123f22'));
  for (const [x, y] of [[200, 82], [236, 84], [272, 82], [306, 84], [198, 48], [234, 50], [270, 48], [306, 50], [216, 22], [254, 22], [292, 22]]) {
    const [cx, cy] = P(x, y, 197);
    p.e(cx, cy - 5, 16, 14, p.rad(cx - 6, cy - 12, 22, 20, [0, '#ff9a86'], [0.4, '#d8372a'], [1, '#8c1810'])).l(`M${cx - 6} ${cy - 15}L${cx} ${cy - 12}L${cx + 6} ${cy - 16}`, '#2f7a34', 3.2);
  }
  zak(p, 88, 150, 26);
  zak(p, 84, 30, 26);
});
export const levering = () => (
  <g>
    <g transform="translate(0 4)">{lading()}</g>
    <CurveArrow from={[8, 26]} to={[42, 14]} bend={-8} color={PAL.sky} width={6} head={11} />
  </g>
);
const dok = teken('dokdeur', (p) => {
  p.p('M20 34H460V424H20Z', p.lin(0, 34, 0, 424, [0, '#dfe4e6'], [1, '#aeb7bc']));
  for (let x = 48; x < 460; x += 28) p.l(`M${x} 34V424`, '#97a3aa', 2, { o: 0.45 });
  p.p('M68 78H412V424H68Z', '#6b777f').p('M80 90H400V424H80Z', p.lin(0, 90, 0, 424, [0, '#14191c'], [0.6, '#2b343a'], [1, '#59656d']));
  p.p('M80 370H400V424H80Z', p.lin(0, 370, 0, 424, [0, '#6b777f'], [1, '#97a3aa']));
  p.p('M80 90H400V158H80Z', p.lin(0, 90, 0, 158, [0, '#a9b3b9'], [1, '#6b777f']));
  for (let y = 100; y < 156; y += 13) p.l(`M80 ${y}H400`, '#4d5860', 3).l(`M80 ${y + 4}H400`, '#d3dade', 2, { o: 0.7 });
  p.p('M80 154H400V164H80Z', '#20272c');
  for (const x of [30, 414]) p.v(blok(x, 330, 36, 94, 3), p.lin(x, 0, x + 36, 0, [0, '#f7d254'], [1, '#c79312']), () => [0, 1, 2, 3].forEach((i) => p.p(`M${x} ${350 + i * 26}L${x + 36} ${330 + i * 26}V${342 + i * 26}L${x} ${362 + i * 26}Z`, '#1b2125')));
});
const binnen = teken('dokpallet', (p) => {
  grond(p, P, 340, 230);
  pallet(p, P, 0, 0, 0, 340, 230);
  for (const y of [118, 4]) {
    doos(p, P, 2, y, 26, 166, 110, 112, '#cf9a60');
    doos(p, P, 172, y, 26, 166, 110, 136);
  }
  doos(p, P, 20, 40, 138, 130, 110, 70);
});
export const ontvangst = () => (
  <g>
    {dok()}
    <g transform="translate(22 38) scale(.64)">{binnen()}</g>
    <Tick x={98} y={26} r={14} />
  </g>
);

/* ---- A steel control box: its door towards us, a little of its side ---- */

export const KastKnop = teken('schakelkast', (p) => {
  p.grond(230, 424, 190, 16, 0.4);
  p.p('M352 78L390 56V396L352 418Z', p.lin(352, 0, 390, 0, [0, '#59656d'], [1, '#2b343a'])).p('M56 78L96 56H390L352 78Z', '#e3e8ea');
  p.p(blok(52, 78, 302, 340, 8), p.lin(52, 78, 354, 418, [0, '#d6dcdf'], [0.5, '#b4bec4'], [1, '#8b979f']));
  p.p(blok(64, 90, 278, 316, 6), 'none', { stroke: '#7b878f', sw: 3 }).l('M66 92H338', '#ffffff', 3, { o: 0.7 });
  for (const [x, y] of [[78, 104], [328, 104], [78, 392], [328, 392]]) p.e(x, y, 6, 6, '#6b777f').l(`M${x - 3} ${y - 3}L${x + 3} ${y + 3}`, '#e3e8ea', 1.6);
});

/* ---- The school ---- */

const SR = kijk(420, 190, 250, { hoek: 28, neer: 9, ver: 1900 }, [10, 470, 424]);
const raam = (p: Teken, x: number, y: number, w: number, h: number): void => {
  p.p(blok(x - 5, y - 5, w + 10, h + 10), '#f6f7f5').p(blok(x, y, w, h), p.lin(x, y, x + w, y + h, [0, '#cfe6ef'], [0.5, '#7fa9bd'], [1, '#466b7d'])).l(`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * 0.42}H${x + w}`, '#f6f7f5', 4);
};
const schoolArt = teken('schoolgebouw', (p) => {
  const [mx, my] = SR(210, 95, 0);
  p.grond(mx, my + 6, 232, 44, 0.42);
  const steen = '#bd6a49';
  const muren = (x: number, l: number, h: number, y: number, b: number) => {
    doos(p, SR, x, y, 0, l, b, h, steen, false);
    p.op(zij(SR, h, y), () => {
      for (let z = 12; z < h; z += 12) p.l(`M${x} ${z}H${x + l}`, tint(steen, -0.35), 1.2, { o: 0.45 });
      p.p(blok(x, h - 14, l, 14), '#7f8b93');
    });
    doos(p, SR, x - 8, y - 8, h, l + 16, b + 16, 14, '#4d5860', false);
  };
  muren(0, 420, 118, 0, 190);
  p.op(zij(SR, 118, 0), () => [16, 86, 276, 346].forEach((x) => raam(p, x, 26, 54, 56)));
  p.op(voor(SR, 118, 420), () => [24, 108].forEach((x) => raam(p, x, 26, 58, 56)));
  muren(152, 112, 178, -16, 150);
  p.op(zij(SR, 178, -16), () => {
    p.p(blok(180, 92, 56, 86), '#f6f7f5').p(blok(185, 97, 22, 81), '#2f7a4a').p(blok(209, 97, 22, 81), '#2f7a4a').p(blok(189, 102, 14, 32), '#a9cddb').p(blok(213, 102, 14, 32), '#a9cddb');
    p.p(blok(160, 56, 96, 26, 3), '#f6f7f5').text(208, 76, 22, 'SCHOOL', '#1f4f80');
    p.e(208, 30, 17, 17, '#ffffff', { stroke: '#39434a', sw: 3 }).l('M208 30V19M208 30H216', '#1b2125', 3);
  });
});
/** The school, its front corner to us: (x, y) the ground under its left end, `w` its width. */
export const School = ({ x, y, w }: { x: number; y: number; w: number }) => <g transform={`translate(${x} ${y}) scale(${w / 116}) translate(-2 -106)`}>{schoolArt()}</g>;

/* ---- The projector and its screen ---- */

const doek = teken('projectiedoek', (p) => {
  p.p('M22 34H292V46H22Z', p.buis('#6b777f', 0, 30, 0, 48)).p('M30 46H284V226H30Z', '#1b2125').p('M38 46H276V218H38Z', '#f4f6f6').p('M28 226H286V234H28Z', '#59656d').l('M157 234V252', '#59656d', 4);
});
const dia = teken('projectiebeeld', (p) => {
  p.v('M44 52H270V212H44Z', p.lin(0, 52, 0, 212, [0, '#6db7e6'], [1, '#dff1fa']), () => {
    p.e(214, 92, 19, 19, '#ffd95e').p('M44 176L104 108L150 158L186 124L270 190V212H44Z', '#5f9a4a').p('M44 196Q120 172 180 190T270 186V212H44Z', '#3f7a38').p('M104 108L124 130L110 134L98 126L88 126Z', '#eef6f8');
  });
});
const beamerArt = teken('beamer', (p) => {
  p.grond(344, 420, 124, 22, 0.42);
  // Seen from its front corner: the lens in the front, on our left
  p.p('M236 340L236 396Q238 404 246 406L344 424Q352 424 360 420L452 376Q458 372 458 364V314Z', '#a9b3b9');
  p.p('M236 336Q236 328 246 324L346 288Q352 286 360 288L450 304Q458 306 458 314L352 354Z', p.lin(236, 290, 458, 354, [0, '#ffffff'], [1, '#d3dade']));
  p.p('M236 336L352 354V424Q346 424 340 423L246 406Q236 404 236 396Z', p.lin(236, 336, 352, 424, [0, '#eef1f2'], [1, '#c0c9ce']));
  p.p('M352 354L458 314V364Q458 372 452 376L360 420Q356 424 352 424Z', p.lin(352, 0, 458, 0, [0, '#b4bec4'], [1, '#8b979f']));
  p.e(284, 374, 33, 31, '#2b343a').e(283, 373, 25, 24, p.rad(276, 364, 30, 30, [0, '#8fd0f0'], [0.45, '#2f6f96'], [1, '#0c1a24'])).e(275, 364, 6, 5, '#ffffff', { o: 0.9 });
  p.l('M328 366V404M338 368V406', '#8b979f', 4).l('M374 372L440 342M374 384L440 354M374 396L440 366', '#59656d', 4, { o: 0.8 });
  p.p('M330 312L372 300L400 306L358 319Z', '#59656d').e(366, 309, 6, 3, '#6fdc7a');
});
export const beamer = () => (
  <g>
    {doek()}
    <Move kind="show" once>
      {dia()}
      <path d="M71 90L11 13L67.5 53Z" fill="#fff3bd" opacity=".45" />
      <path d="M71 90L11 53L67.5 13Z" fill="#fff3bd" opacity=".32" />
    </Move>
    {beamerArt()}
  </g>
);
