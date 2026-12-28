import { Move, r1 } from '../kit';
import { hoekje, prisma, stang, vel, wiel, type Punt } from './bouw';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { blok, rond, teken, tint, type Pt, type Teken } from './teken';
import { Film } from '../film';
import { zacht } from '../gang';

/** Tools and materials of a workshop, a kiln and a bike shed, built in space and seen from a corner. */

const HOUT = '#c98f55';
const STAAL = '#a9b5bc';
export const kist = (p: Teken, r: Plek, [x, y, z]: Punt, l: number, b: number, h: number, kleur: string): void => {
  p.op(bovenop(r, z + h), () => p.p(`M${x} ${y}H${x + l}V${y + b}H${x}Z`, tint(kleur, 0.28)));
  p.op(voor(r, z + h, x + l), () => p.p(`M${y} 0H${y + b}V${h}H${y}Z`, tint(kleur, -0.32)));
  const [a, c] = [r(x, y, z + h), r(x + l, y, z)];
  p.op(zij(r, z + h, y), () => p.p(`M${x} 0H${x + l}V${h}H${x}Z`, p.lin(a[0], a[1], c[0], c[1], [0, tint(kleur, 0.12)], [1, tint(kleur, -0.14)])));
};
export const grond = (p: Teken, r: Plek, l: number, b: number, w: number, h: number): void => {
  const [x, y] = r(l / 2, b / 2, 0);
  p.grond(x, y, w, h, 0.4);
};

/** A plank or a steel bar on the table with the tape measure along its near edge. */
const meetplek = kijk(430, 150, 200, { hoek: 22, neer: 22, ver: 1700 }, [10, 470, 420]);
const stukArt = (id: string, hout: boolean, streep = false) =>
  teken(id, (p) => {
    const r = meetplek;
    grond(p, r, 430, 150, 226, 40);
    kist(p, r, [0, 10, 0], 430, 140, hout ? 44 : 60, hout ? HOUT : STAAL);
    const top = hout ? 44 : 60;
    if (hout) {
      p.op(bovenop(r, top + 0.5), () => { for (let i = 0; i < 6; i++) p.l(`M4 ${34 + i * 21}C120 ${22 + i * 21} 260 ${46 + i * 21} 426 ${30 + i * 21}`, '#8a5a2c', 2, { o: 0.4 }); });
      p.op(voor(r, top, 430.5), () => p.l('M24 10C60 30 110 30 138 8M40 6C70 16 100 16 122 4M14 24C60 42 110 42 146 26', '#6d3d17', 2, { o: 0.5 }));
    } else p.op(bovenop(r, top + 0.5), () => p.p('M60 10H120L40 150H0V120Z', '#ffffff', { o: 0.35 }));
    if (streep) p.op(bovenop(r, top + 1), () => p.l('M344 4L344 34', '#1c2226', 5));
  });
const lintArt = (id: string, top: number, deel?: 'lint' | 'haak' | 'kast') =>
  teken(id + (deel ?? ''), (p) => {
    const r = meetplek;
    if (!deel || deel === 'lint') {
    // The tape: hooked over the far end, its marks, the shadow under it
    p.op(bovenop(r, top + 1), () => p.p('M96 44H424V76H96Z', '#2a1606', { o: 0.25 }));
    p.op(bovenop(r, top + 3), () => {
      p.p('M90 36H426V68H90Z', p.lin(90, 36, 90, 68, [0, '#ffe58a'], [0.5, '#f6c92a'], [1, '#d49c12']));
      for (let i = 0; i < 33; i++) p.l(`M${104 + i * 10} 36V${i % 5 ? 46 : 58}`, '#22282c', i % 5 ? 1.6 : 3);
    });
    }
    if (!deel || deel === 'haak') {
    vel(p, r, [[426, 32, top + 4], [430, 32, top + 4], [430, 72, top + 4], [426, 72, top + 4]], '#eef2f4');
    vel(p, r, [[431, 32, top + 5], [431, 72, top + 5], [431, 72, top - 20], [431, 32, top - 20]], '#7d8a92');
    }
    if (deel && deel !== 'kast') return;
    // The case, standing on the thing
    const huis: Pt[] = [[14, top + 2], ...hoekje([14, top + 60], [16, top + 92], [44, top + 94]), ...hoekje([74, top + 94], [104, top + 90], [106, top + 56]), [110, top + 2]];
    prisma(p, r, huis, 24, 82, '#f0b91f');
    p.op(zij(r, top + 94, 23.5), () => {
      p.p('M14 92V34Q16 4 44 1H52V92Z', '#2b343a').l('M18 40H32M18 52H32M18 64H32', '#59646c', 4);
      p.e(68, 50, 25, 25, '#1c2226').e(68, 50, 20, 20, p.rad(62, 42, 26, 26, [0, '#fff0a8'], [1, '#e3a615'])).e(68, 50, 6, 6, '#1c2226');
    });
  });
export const balk = stukArt('meetbalk', true);
export const balkStreep = stukArt('meetbalkstreep', true, true);
export const staalblok = stukArt('meetstaal', false);
export const meetlint = lintArt('meetlint', 44);
const [lintUit, lintHaak, lintKast] = (['lint', 'haak', 'kast'] as const).map((d) => lintArt('meetlint', 44, d));
/** The tape is pulled out of its case, along the plank to its far end. */
export const meetlintUit = () => (
  <Film ms={3200} draw={(t) => {
    const u = 120 + 306 * zacht(t, 0.1, 0.88);
    const [[ex, ey], [x, y]] = [meetplek(426, 52, 47), meetplek(u, 52, 47)].map(([a, b]) => [a / 4, b / 4]);
    const uit = [[60, 14], [u, 14], [u, 90], [60, 90]].map(([a, b]) => meetplek(a, b, 47).map((n) => r1(n / 4)).join(' ')).join('L');
    return (
      <>
        <clipPath id="lint-uit"><path d={`M${uit}Z`} /></clipPath>
        <g clipPath={t < 1 ? 'url(#lint-uit)' : undefined}>{lintUit()}</g>
        <g transform={`translate(${r1(x - ex)} ${r1(y - ey)})`}>{lintHaak()}</g>
        {lintKast()}
      </>
    );
  }} />
);
export const meetlintHoog = lintArt('meetlinthoog', 60);

/** A block that fits the slot of another one; the block is drawn apart, so it can come down. */
const pas = kijk(300, 130, 250, { hoek: 26, neer: 18, ver: 1700 }, [50, 420, 430]);
export const passenBlok = teken('passenblok', (p) => {
  grond(p, pas, 300, 130, 200, 36);
  // Seen from behind to front: the far wall of the slot, then the near side with its notch
  vel(p, pas, [[100, 0, 40], [200, 0, 40], [200, 130, 40], [100, 130, 40]], '#59646c');
  vel(p, pas, [[100, 0, 40], [100, 130, 40], [100, 130, 130], [100, 0, 130]], '#6b767e');
  kist(p, pas, [0, 0, 0], 300, 130, 40, STAAL);
  vel(p, pas, [[100, 0, 40], [200, 0, 40], [200, 130, 40], [100, 130, 40]], '#4a555d');
  kist(p, pas, [0, 0, 40], 100, 130, 90, STAAL);
});
export const passenVoor = teken('passenvoor', (p) => {
  kist(p, pas, [200, 0, 40], 100, 130, 90, STAAL);
  p.op(voor(pas, 130, 300.5), () => p.p('M0 90H130V130H0Z', '#737f87'));
});
export const passenStuk = teken('passenstuk', (p) => {
  kist(p, pas, [102, 0, 60], 96, 130, 130, '#f0b91f');
  p.op(zij(pas, 190, -0.5), () => p.p('M112 10H124V118H112Z', '#ffffff', { o: 0.4 }));
});

/** The rivet through two plates, cut through the middle. */
export const klinknagel = teken('klinknagel', (p) => {
  const r = kijk(400, 170, 190, { hoek: 18, neer: 20, ver: 1800 }, [20, 460, 380]);
  grond(p, r, 400, 170, 200, 30);
  kist(p, r, [0, 0, 52], 400, 170, 40, '#2f5f96');
  kist(p, r, [0, 0, 92], 400, 170, 44, '#4a9bd4');
  p.op(zij(r, 136, -0.5), () => {
    for (let i = 0; i < 22; i++) p.l(`M${8 + i * 17} 42L${22 + i * 17} 4`, '#ffffff', 2, { o: 0.3 }).l(`M${8 + i * 17} 50L${20 + i * 17} 80`, '#0b2742', 2, { o: 0.4 });
    p.l('M0 44H400', '#123250', 3);
    const staal = p.lin(120, 0, 290, 0, [0, '#76828a'], [0.3, '#f4f7f8'], [0.6, '#aab6bd'], [1, '#59646c']);
    p.p('M168 -2H232V88H168Z', staal);
    p.p('M112 0C114 -34 150 -58 200 -58C250 -58 286 -34 288 0C288 6 112 6 112 0Z', staal).gloed(166, -32, 30, 14, '#ffffff', 0.8, 'rotate(-20 166 -32)');
    p.p('M126 84H274C278 98 262 116 238 122C216 126 184 126 162 122C138 116 122 98 126 84Z', staal).l('M126 86H274', '#39434b', 3, { o: 0.5 });
  });
});

/** A clay tile lying on the table: half of it bare, half of it with the shiny glaze. */
export const glazuur = teken('glazuur', (p) => {
  const r = kijk(330, 330, 60, { hoek: 34, neer: 46, ver: 1500 }, [18, 462, 424]);
  grond(p, r, 330, 330, 226, 70);
  kist(p, r, [0, 0, 0], 330, 330, 34, '#c4714a');
  p.op(bovenop(r, 34.5), () => {
    p.p('M0 0H330V330H0Z', p.lin(0, 0, 330, 330, [0, '#d88a62'], [1, '#b8633d']));
    for (let i = 0; i < 46; i++) p.e(8 + ((i * 47) % 150), 8 + ((i * 83) % 312), 2 + (i % 3), 2 + (i % 3), '#8c4526', { o: 0.55 });
  });
  p.op(bovenop(r, 36), () => p.p('M156 0C140 40 176 70 160 112C146 150 180 176 164 220C152 256 176 290 162 330H168C182 290 158 256 170 220C186 176 152 150 166 112C182 70 146 40 162 0Z', '#0b2742', { o: 0.35 }));
  p.op(bovenop(r, 39), () => p.p('M158 0H330V330H164C178 290 154 256 166 220C182 176 148 150 162 112C178 70 142 40 158 0Z', p.lin(160, 0, 330, 330, [0, '#6cc0ee'], [0.4, '#2480c2'], [1, '#0f4f86'])));
  p.op(voor(r, 39, 330.5), () => p.p('M0 0H330V10C300 20 280 8 250 14C210 24 190 8 150 14C110 22 80 8 40 14C20 18 8 12 0 14Z', '#0f4f86'));
});
/** The light that slides over the glaze. */
export const glazuurGlans = teken('glazuurglans', (p) => {
  const r = kijk(330, 330, 60, { hoek: 34, neer: 46, ver: 1500 }, [18, 462, 424]);
  p.op(bovenop(r, 39.5), () => p.p('M196 40H250L236 292H182Z', '#ffffff', { o: 0.55 }).p('M264 40H278L264 292H250Z', '#ffffff', { o: 0.4 }));
});

/** The verge: a country road in perspective with the grass and its white posts beside it. */
export const berm = teken('berm', (p) => {
  p.v(blok(16, 16, 448, 448, 20), p.lin(0, 20, 0, 200, [0, '#a5d6f0'], [1, '#e8f5fb']), () => {
    p.p('M0 176C90 150 170 168 260 158C340 150 420 170 480 158V230H0Z', '#5f9457').p('M0 200H480V480H0Z', p.lin(0, 200, 0, 460, [0, '#8cc152'], [1, '#4c8f2f']));
    p.p('M20 200H52L230 460H-120Z', '#4a545b').p('M20 200H52L230 460H60Z', '#5b666d').p('M48 200H51.5L222 460H196Z', '#ffffff');
    // Tufts of long grass, larger as they come nearer
    for (let i = 0; i < 150; i++) {
      const v = Math.sqrt(i / 150);
      const y = 204 + v * 262;
      const x0 = 60 + v * 182;
      const x = x0 + ((i * 0.618) % 1) * (470 - x0);
      const s = 4 + v * 24;
      p.l(`M${x.toFixed(0)} ${y.toFixed(0)}q${(-s * 0.1).toFixed(1)} ${(-s * 0.6).toFixed(1)} ${(-s * 0.5).toFixed(1)} ${(-s).toFixed(1)}m${(s * 0.5).toFixed(1)} ${s.toFixed(1)}q${(s * 0.1).toFixed(1)} ${(-s * 0.7).toFixed(1)} ${(s * 0.1).toFixed(1)} ${(-s * 1.3).toFixed(1)}m${(-s * 0.1).toFixed(1)} ${(s * 1.3).toFixed(1)}q${(s * 0.2).toFixed(1)} ${(-s * 0.6).toFixed(1)} ${(s * 0.7).toFixed(1)} ${(-s * 0.9).toFixed(1)}`, ['#3a7a24', '#6fb23c', '#a8d468'][i % 3], 1.2 + v * 2.2);
    }
    const paal = (x: number, y: number, k: number) =>
      p.g(`translate(${x} ${y}) scale(${k})`, () => {
        p.gloed(20, 0, 50, 9, '#17330c', 0.55).p('M-17 0L-15 -200C-14 -212 14 -222 17 -212L19 0Z', p.lin(-17, 0, 19, 0, [0, '#ffffff'], [0.6, '#eef2f4'], [1, '#aab6be'])).p('M-15.5 -178L17.8 -190V-140L-15.7 -128Z', '#1c2226').p('M-7 -168L9 -174V-150L-7 -144Z', '#ef6a2a');
        p.l('M-20 2q-2 -16 -10 -28M-8 4q0 -18 -4 -30M6 4q2 -18 8 -30M18 2q2 -16 12 -26', '#3a7a24', 4);
      });
    paal(96, 214, 0.2);
    paal(140, 254, 0.42);
    paal(270, 400, 1.12);
  });
});

/** The press: the frame with its bed; `persPlaat` is the plate on its rod that comes down, `persStapel` the cardboard. */
const pers = kijk(300, 200, 360, { hoek: 28, neer: 14, ver: 1700 }, [24, 392, 440]);
export const persStapel = teken('persstapel', (p) => {
  grond(p, pers, 300, 200, 210, 44);
  kist(p, pers, [0, 0, 0], 300, 200, 34, '#4d5a63');
  for (let i = 0; i < 9; i++) {
    const [dx, dy] = [((i * 7) % 5) * 5, ((i * 11) % 4) * 5];
    kist(p, pers, [22 + dx, 18 + dy, 34 + i * 13], 236, 150, 11, ['#d2a066', '#c4905a', '#dcae78'][i % 3]);
    p.op(zij(pers, 45 + i * 13, 17.5 + dy), () => { for (let j = 0; j < 30; j++) p.l(`M${26 + dx + j * 7.8} 9L${30 + dx + j * 7.8} 2`, '#8a5a2c', 1.4, { o: 0.6 }); });
  }
});
export const persPlaat = teken('persplaat', (p) => {
  kist(p, pers, [6, 6, 152], 288, 188, 46, '#2f7fb8');
  p.op(zij(pers, 198, 5.5), () => { p.p('M14 30H286V38H14Z', '#f6c92a'); for (let i = 0; i < 12; i++) p.p(`M${20 + i * 23} 38L${28 + i * 23} 30H${38 + i * 23}L${30 + i * 23} 38Z`, '#1c2226'); });
  const [a, b] = [pers(150, 100, 200), pers(150, 100, 480)];
  p.p(`M${a[0] - 40} ${a[1]}V${a[1] - 24}C${a[0] - 40} ${a[1] - 36} ${a[0] + 40} ${a[1] - 36} ${a[0] + 40} ${a[1] - 24}V${a[1]}C${a[0] + 40} ${a[1] + 14} ${a[0] - 40} ${a[1] + 14} ${a[0] - 40} ${a[1]}Z`, p.lin(a[0] - 40, 0, a[0] + 40, 0, [0, '#7d8a92'], [0.3, '#eef2f4'], [1, '#4a555d']));
  p.p(`M${a[0] - 22} ${a[1] - 24}V${b[1]}H${a[0] + 22}V${a[1] - 24}C${a[0] + 22} ${a[1] - 16} ${a[0] - 22} ${a[1] - 16} ${a[0] - 22} ${a[1] - 24}Z`, p.lin(a[0] - 22, 0, a[0] + 22, 0, [0, '#8a969e'], [0.26, '#ffffff'], [0.6, '#aab6bd'], [1, '#59646c']));
});

/** The tunnel kiln: a long brick oven on rails; the cart of tiles that rides in is drawn apart. */
const tunnel = kijk(470, 130, 200, { hoek: 30, neer: 14, ver: 1900 }, [6, 474, 420]);
const wagen = (p: Teken, r: Plek, x: number, c: string) => {
  for (const w of [x + 14, x + 64]) wiel(p, r, w, 26, 12, 12, { dik: 10, naaf: '#8a969e' });
  kist(p, r, [x, 22, 20], 78, 86, 10, '#4d5a63');
  for (let i = 0; i < 5; i++) kist(p, r, [x + 6, 28, 30 + i * 13], 66, 74, 11, c);
};
export const tunneloven = teken('tunneloven', (p) => {
  const r = tunnel;
  grond(p, r, 470, 130, 236, 46);
  for (const y of [30, 98]) stang(p, r, [[0, y, 2], [470, y, 2]], 6, '#76828a');
  // The oven: its brick side, the steel frame, the roof with a chimney, the glowing mouth at the near end
  kist(p, r, [104, 6, 0], 250, 118, 130, '#b5583a');
  p.op(zij(r, 130, 5.5), () => {
    for (let i = 0; i < 9; i++) { p.l(`M104 ${14 + i * 14}H354`, '#e6b49c', 1.5, { o: 0.55 }); for (let j = 0; j < 10; j++) p.l(`M${112 + j * 25 + (i % 2) * 12} ${i * 14}V${14 + i * 14}`, '#e6b49c', 1.5, { o: 0.45 }); }
    for (const x of [104, 184, 264, 342]) p.p(`M${x} 0H${x + 12}V130H${x}Z`, '#59646c').p(`M${x} 0H${x + 4}V130H${x}Z`, '#8a969e');
    for (const x of [128, 208, 288]) p.p(blok(x, 40, 44, 34, 5), '#2b343a').p(blok(x + 5, 45, 34, 24, 3), p.rad(x + 22, 60, 24, 20, [0, '#fff4b8'], [0.5, '#ffb52e'], [1, '#e0560f'])).gloed(x + 22, 57, 34, 26, '#ffb52e', 0.35);
  });
  p.op(voor(r, 130, 354.5), () => p.p('M18 130V46C18 20 100 20 100 46V130Z', '#4a1d0e').p('M26 130V50C26 28 92 28 92 50V130Z', p.lin(0, 30, 0, 130, [0, '#ff9b2a'], [1, '#7a2408'])));
  kist(p, r, [98, 0, 130], 262, 130, 12, '#6b767e');
  kist(p, r, [210, 46, 142], 34, 34, 50, '#76828a');
  wagen(p, r, 376, '#c4562f');
});
export const ovenwagen = teken('ovenwagen', (p) => wagen(p, tunnel, 6, '#e6dccb'));

/** A wooden puzzle for a small child, lying down: the shapes in their holes, a knob on each; the last piece apart. */
const plank = kijk(380, 300, 40, { hoek: 20, neer: 44, ver: 1500 }, [10, 470, 428]);
const vormen: [string, string, number, number][] = [
  ['M104 38C130 38 150 58 150 84C150 110 130 130 104 130C78 130 58 110 58 84C58 58 78 38 104 38Z', '#d5402f', 104, 84],
  ['M282 268L336 174H228Z', '#f0b91f', 282, 204],
  ['M62 176H146V260H62Z', '#2c7fc0', 104, 218],
  ['M282 32L336 86L282 140L228 86Z', '#3a9a50', 282, 86],
];
const stukje = (p: Teken, [d, kleur, x, y]: (typeof vormen)[number], op: number): void => {
  for (const h of [0, 4, 8]) p.op(bovenop(plank, op + h), () => p.p(d, tint(kleur, -0.35)));
  p.op(bovenop(plank, op + 11), () => p.p(d, p.lin(x - 50, y - 50, x + 50, y + 50, [0, tint(kleur, 0.35)], [0.5, kleur], [1, tint(kleur, -0.12)])));
  const [a, b] = plank(x, y, op + 11);
  p.gloed(a + 5, b + 4, 17, 8, '#10181c', 0.5).e(a, b - 3, 6, 7, tint(kleur, -0.5)).e(a, b - 13, 14, 11, p.rad(a - 4, b - 18, 18, 15, [0, '#ffe3b8'], [0.5, '#d9a366'], [1, '#8a5a2c']));
};
export const puzzelPlank = teken('puzzelplank', (p) => {
  grond(p, plank, 380, 300, 236, 80);
  kist(p, plank, [0, 0, 0], 380, 300, 26, '#dcae78');
  p.op(bovenop(plank, 26.5), () => { for (let i = 0; i < 9; i++) p.l(`M4 ${18 + i * 33}C120 ${6 + i * 33} 250 ${34 + i * 33} 376 ${16 + i * 33}`, '#9a6a38', 2, { o: 0.32 }); });
  for (const v of vormen) p.op(bovenop(plank, 26.6), () => p.p(v[0], '#7c4c20', { stroke: '#5f3713', sw: 5 }));
  for (const v of vormen.slice(0, 3)) stukje(p, v, 22);
});
export const puzzelStuk = teken('puzzelstuk', (p) => stukje(p, vormen[3], 22));

/** The bike wheel standing by itself, for the inner tube and the tyre levers. */
const wielPlek = (l: number, rechts: number): Plek => kijk(l, 60, 240, { hoek: 26, neer: 9, ver: 1700 }, [10, rechts, 432]);
export const binnenband = teken('binnenband', (p) => {
  const r = wielPlek(400, 474);
  grond(p, r, 260, 40, 150, 20);
  wiel(p, r, 120, 6, 120, 120, { dik: 28, band: 24, spaken: 20 });
  // The tube still lies in the rim on the left; on the right it hangs out in a big loop
  const boog = (van: number, tot: number, s: number, y: number) => Array.from({ length: 15 }, (_, i) => { const a = ((van + ((tot - van) * i) / 14) * Math.PI) / 180; return [120 + Math.cos(a) * s, y, 120 + Math.sin(a) * s] as Punt; });
  stang(p, r, boog(62, 292, 95, 0), 9, '#c23a2e');
  const los: Punt[] = [[164, 0, 204], [206, -4, 222], [262, -8, 224], [318, -8, 204], [356, -8, 160], [364, -8, 112], [344, -8, 62], [300, -8, 28], [246, -6, 14], [198, -4, 22], [160, 0, 34]];
  stang(p, r, los, 27, '#cf3e32', 34);
  const [x, y] = r(360, -8, 134);
  p.g(`rotate(8 ${x} ${y})`, () => p.p(blok(x + 8, y - 8, 14, 16, 3), '#2b343a').p(blok(x + 20, y - 5, 26, 10, 2), p.lin(0, y - 5, 0, y + 5, [0, '#fff0bd'], [0.5, '#d9ae42'], [1, '#7d5a12'])).p(blok(x + 44, y - 6, 10, 12, 3), '#1c2226'));
});
export const bandenlichter = teken('bandenlichter', (p) => {
  const r = wielPlek(260, 452);
  grond(p, r, 260, 40, 190, 22);
  wiel(p, r, 130, 6, 124, 124, { dik: 34, band: 26, spaken: 20 });
  // The edge of the tyre lifted off the rim between the two levers
  p.op(zij(r, 248, 0), () => p.l('M66 48C90 22 170 22 194 48', '#0b0f12', 17).l('M68 46C92 20 168 20 192 46', '#4a555d', 8));
  for (const [x, dx] of [[80, 10], [180, -10]] as const) {
    p.op(zij(r, 248, -6), () => {
      const d = `M${x - 13} 34C${x - 13} 20 ${x + 13} 20 ${x + 13} 34L${x + 11 + dx} 124C${x + 11 + dx} 136 ${x - 11 + dx} 136 ${x - 11 + dx} 124Z`;
      p.p(d, '#0f3f69', { t: 'translate(5 4)' }).p(d, p.lin(x - 13, 0, x + 13, 0, [0, '#7cc4f0'], [0.4, '#2c86cc'], [1, '#17588f'])).l(`M${x - 4} 44L${x - 4 + dx} 112`, '#ffffff', 4, { o: 0.6 });
    });
  }
});

/** A plastic measuring jug: `vol` from 0 to 1, with its lines and its handle. */
export const kan = (id: string, vol: number, maat = true) =>
  teken(id, (p) => {
    p.grond(226, 436, 150, 20, 0.36);
    p.l('M330 128C412 116 432 168 422 236C414 296 386 330 330 334', '#8aa9ba', 30).l('M328 126C406 116 426 168 416 234C408 290 382 322 328 328', '#e6f3f9', 19).l('M340 118C390 116 412 148 410 190', '#ffffff', 5);
    const y = 404 - vol * 292;
    const s = (v: number) => ((404 - v) / 330) * 22;
    p.p('M96 74L64 52C58 46 66 40 76 40H350L334 420C330 440 134 440 130 420L110 118Z', p.lin(96, 0, 350, 0, [0, '#a9c8d8', 0.85], [0.14, '#f7fcff', 0.7], [0.5, '#e6f4fa', 0.55], [0.85, '#ffffff', 0.75], [1, '#8fb2c6', 0.9]));
    if (vol) {
      p.p(`M${132 - s(y)} ${y}L132 412C140 430 324 430 332 412L${332 + s(y) * 0.7} ${y}Z`, p.lin(110, 0, 350, 0, [0, '#1d6da6', 0.92], [0.2, '#5fb4e4', 0.86], [0.55, '#8fd0f2', 0.8], [0.85, '#3f97cf', 0.88], [1, '#155a8c', 0.95]));
      p.e((464 + s(y) * -0.3) / 2, y, (200 + s(y) * 1.7) / 2, 15, p.lin(120, y - 14, 340, y + 14, [0, '#5aa9d8'], [0.5, '#def4fd'], [1, '#7cc4ec']));
      for (const [a, b, c] of [[190, 380, 5], [250, 340, 4], [282, 390, 5], [220, 300, 3.5]] as const) if (b > y + 24) p.e(a, b, c, c, '#ffffff', { o: 0.6 });
    }
    if (maat) for (let i = 0; i <= 8; i++) p.l(`M${150 - i * 1.6} ${388 - i * 36.5}H${(i % 2 ? 176 : 206) - i * 1.6}`, '#c0392b', i % 2 ? 4 : 6);
    p.l('M148 110L160 390', '#ffffff', 9, { o: 0.55 }).l('M318 100L308 380', '#ffffff', 5, { o: 0.5 });
    p.p('M64 50C58 42 66 36 76 36C160 24 270 24 350 38C360 42 356 50 348 50C270 64 170 66 108 62C92 66 78 62 64 50Z', 'none', { stroke: '#7fa3b6', sw: 6 }).p('M64 48C58 41 66 35 76 35C160 23 270 23 350 37C360 41 356 49 348 49C270 63 170 65 108 61C92 65 78 61 64 48Z', 'none', { stroke: '#ffffff', sw: 3 });
  });
export const kanVol = kan('kanvol', 1.1);
export const kanLiter = kan('kanliter', 0.72);
export const kanHalf = kan('kanhalf', 0.42);

/** The slide of the caliper with its jaw. */
const schuif = (p: Teken): void => {
  const d = 'M264 146H286L262 84L254 90V146ZM252 146H372C378 146 382 150 382 156V226C382 232 378 236 372 236H312V300L296 396C280 374 266 344 264 300V236H252Z';
  p.p(d, '#22282c', { t: 'translate(7 9)' }).p(d, p.lin(250, 90, 360, 390, [0, '#f4f7f8'], [0.4, '#aab6bd'], [1, '#76828a']));
  p.p(blok(268, 156, 104, 36, 5), '#2b343a').p(blok(276, 162, 74, 24, 3), p.lin(276, 162, 350, 186, [0, '#dbe8d2'], [1, '#a9bfa0'])).l('M284 170V178M294 168V180M306 168V180M318 170V178', '#22282c', 5);
  p.e(396, 236, 17, 17, '#1c2226').e(392, 232, 15, 15, p.rad(388, 226, 18, 18, [0, '#e3e9ec'], [1, '#59646c']));
};
/** The caliper lying round a steel disc. */
const maat = (id: string, slede: boolean) => teken(id, (p) => {
  const st = p.lin(0, 60, 0, 420, [0, '#ffffff'], [0.3, '#c9d2d7'], [1, '#6b767e']);
  p.g('rotate(-14 240 240)', () => {
    if (slede) {
      schuif(p);
      return;
    }
    p.gloed(250, 330, 210, 26, '#1c2a33', 0.35);
    p.e(206, 300, 58, 58, '#39434b', { t: 'translate(7 8)' }).e(206, 300, 58, 58, p.lin(150, 244, 262, 356, [0, '#ffffff'], [0.4, '#aab6bd'], [1, '#59646c'])).e(206, 300, 24, 24, '#eef2f4').e(206, 300, 20, 20, '#59646c');
    // The beam with its fixed jaw, then the slide with the other one
    const lat = 'M40 172C40 164 46 160 54 160H76L110 84L118 90V160H470V218H148V300C146 344 132 374 116 396L100 300V218H54C46 218 40 212 40 204Z';
    p.p(lat, '#4a555d', { t: 'translate(6 8)' }).p(lat, st).l('M150 172H466', '#ffffff', 3, { o: 0.9 }).l('M150 210H466', '#59646c', 2, { o: 0.6 });
    for (let i = 0; i < 40; i++) p.l(`M${158 + i * 7.6} 218V${i % 5 ? 208 : 200}`, '#22282c', i % 5 ? 1.5 : 2.6);
  });
});

const [maatLat, maatSlede] = [maat('schuifmaat', false), maat('schuifmaat-slede', true)];
/** It closes on the disc. */
export const schuifmaat = () => <g>{maatLat()}<Move kind="from" dx={28} dy={-7}>{maatSlede()}</Move></g>;

/** The railing of a high floor: round yellow tubes on posts, the grating to stand on. */
export const leuning = teken('leuning', (p) => {
  const r = kijk(480, 110, 330, { hoek: 16, neer: 10, ver: 1900 }, [-14, 494, 452]);
  kist(p, r, [0, 0, 0], 480, 110, 26, '#76828a');
  p.op(bovenop(r, 26.5), () => { for (let i = 0; i < 40; i++) p.l(`M${i * 12.500} 0L${i * 12.500} 110`, '#39434b', 3, { o: 0.55 }); for (let i = 1; i < 5; i++) p.l(`M0 ${i * 22}H480`, '#39434b', 2, { o: 0.5 }); });
  const G = '#f0b91f';
  for (const x of [34, 240, 446]) { p.op(bovenop(r, 27), () => p.p(blok(x - 22, 6, 44, 36, 4), '#7d5a12')); stang(p, r, [[x, 24, 30], [x, 24, 292]], 22, G); }
  kist(p, r, [0, 16, 30], 480, 6, 40, G);
  stang(p, r, [[-20, 24, 168], [500, 24, 168]], 19, G);
  stang(p, r, [[-20, 24, 300], [500, 24, 300]], 27, G);
});

/** The scrubbing brush: a wooden back, bristles in tufts, a long handle. The foam lies on the floor. */
export const borstel = teken('borstel', (p) => {
  const r = kijk(300, 120, 300, { hoek: 28, neer: 18, ver: 1700 }, [30, 420, 430]);
  grond(p, r, 260, 110, 190, 34);
  for (let y = 100; y >= 6; y -= 13) for (let x = 6; x <= 256; x += 9) {
    const uit = (x - 130) * 0.09;
    const [a, b] = [r(x, y, 66), r(x + uit, y - 3, 2 + ((x * 7) % 5))];
    p.l(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, ['#f7fbfc', '#d3dde2', '#aebcc4', '#ffffff'][(x + y) % 4], 5.2);
  }
  const kop: Pt[] = [[0, 64], [0, 90], ...hoekje([20, 104], [130, 112], [240, 104]), [260, 90], [260, 64]];
  prisma(p, r, kop, 0, 108, '#2c7fc0');
  stang(p, r, [[130, 54, 104], [150, 54, 132], [330, 54, 330]], 27, '#2c7fc0', 30);
  for (const [x, y, s] of [[64, 420, 20], [92, 432, 15], [46, 436, 13], [352, 402, 18], [378, 414, 13], [330, 424, 12], [120, 442, 11]] as const) p.e(x, y, s, s, p.rad(x - s * 0.4, y - s * 0.5, s * 1.5, s * 1.5, [0, '#ffffff', 0.95], [0.6, '#dff1fa', 0.85], [1, '#7fb6d4', 0.95])).e(x - s * 0.35, y - s * 0.4, s * 0.22, s * 0.16, '#ffffff');
});

/** The dustpan on the floor with the crumbs in it. */
export const blik = teken('blik', (p) => {
  const r = kijk(330, 190, 150, { hoek: 28, neer: 26, ver: 1600 }, [4, 330, 434]);
  grond(p, r, 230, 180, 160, 44);
  stang(p, r, [[34, 90, 60], [-14, 90, 90], [-62, 90, 108]], 24, '#2c7fc0', 20);
  const K = '#2c7fc0';
  vel(p, r, [[30, 0, 8], [30, 180, 8], [240, 180, 0], [240, 0, 0]], tint(K, -0.12));
  vel(p, r, [[30, 0, 8], [30, 180, 8], [18, 180, 76], [18, 0, 76]], tint(K, 0.15));
  vel(p, r, [[30, 180, 8], [18, 180, 76], [150, 180, 40], [240, 180, 0]], tint(K, 0.22));
  for (let i = 0; i < 26; i++) {
    const [x, y] = r(90 + ((i * 53) % 150), 24 + ((i * 37) % 136), 5);
    const s = 3.6 + (i % 3) * 1.6;
    p.e(x, y + 2, s + 1.5, s * 0.6, '#0b2742', { o: 0.4 }).e(x, y - s * 0.4, s, s * 0.75, ['#a8713a', '#7c4c20', '#d9a366'][i % 3]);
  }
  vel(p, r, [[30, 0, 8], [18, 0, 76], [150, 0, 40], [240, 0, 0]], tint(K, 0.05));
  p.l(`M${r(18, 0, 77).join(' ')}L${r(150, 0, 41).join(' ')}L${r(240, 0, 1).join(' ')}`, tint(K, 0.6), 4).l(`M${r(18, 0, 77).join(' ')}L${r(18, 180, 77).join(' ')}`, tint(K, 0.6), 5);
  for (let i = 0; i < 9; i++) { const [x, y] = r(256 + ((i * 31) % 70), 20 + ((i * 47) % 130), 2); p.e(x, y, 4.500, 3.500, ['#a8713a', '#7c4c20', '#d9a366'][i % 3]); }
});
/** The hand brush that goes with it. */
export const handveger = teken('handveger', (p) => {
  const r = kijk(230, 60, 130, { hoek: 28, neer: 20, ver: 1600 }, [214, 470, 440]);
  grond(p, r, 130, 60, 80, 18);
  for (let y = 54; y >= 2; y -= 10) for (let x = 2; x <= 126; x += 7) {
    const [a, b] = [r(x, y, 46), r(x - 10 + x * 0.07, y - 2, (x * 3) % 5)];
    p.l(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, ['#39434b', '#1c2226', '#59646c'][(x + y) % 3], 5);
  }
  prisma(p, r, [[0, 44], [0, 58], [16, 67], [96, 68], [134, 62], [146, 50], [130, 44]], 0, 58, HOUT);
  stang(p, r, [[128, 28, 55], [160, 28, 66], [200, 28, 84], [240, 28, 100]], 18, HOUT, 16);
});

/** The foot bath with purple disinfectant; `laars` stands in it in between the two halves. */
const badplek = kijk(400, 250, 90, { hoek: 24, neer: 24, ver: 1700 }, [6, 474, 444]);
export const voetbad = teken('voetbad', (p) => {
  const r = badplek;
  grond(p, r, 400, 250, 236, 56);
  vel(p, r, [[14, 240, 70], [386, 240, 70], [386, 240, 8], [14, 240, 8]], '#1c2226');
  vel(p, r, [[14, 10, 70], [14, 240, 70], [14, 240, 8], [14, 10, 8]], '#2b343a');
  p.op(bovenop(r, 40), () => p.p('M14 10H386V240H14Z', p.lin(14, 10, 386, 240, [0, '#b79be6'], [0.5, '#8a63cf'], [1, '#5f3da6'])).l('M40 40C90 30 130 50 180 40M250 200C290 190 330 210 366 200M60 210C100 200 130 216 170 208', '#e6d9fb', 5, { o: 0.7 }));
});
export const voetbadRand = teken('voetbadrand', (p) => {
  const r = badplek;
  const K = '#39434b';
  p.op(voor(r, 70, 400), () => p.p('M0 0H250V70H0Z', tint(K, -0.35)));
  p.op(zij(r, 70, 0), () => p.p('M0 0H400V70H0Z', p.lin(0, 0, 0, 70, [0, tint(K, 0.2)], [1, tint(K, -0.25)])).l('M20 34H380', tint(K, -0.5), 4));
  p.op(bovenop(r, 71), () => p.p('M0 0H400V250H0ZM14 12V238H386V12Z', tint(K, 0.35)));
});

/** The boot washer: a steel tray with round brushes; the boot stands between them. */
const wasplek = kijk(330, 210, 330, { hoek: 26, neer: 16, ver: 1700 }, [30, 452, 446]);
const rolborstel = (p: Teken, r: Plek, a: Punt, b: Punt, w: number) => {
  const [q, s] = [r(...a), r(...b)];
  const l = Math.hypot(s[0] - q[0], s[1] - q[1]);
  const [ux, uy] = [(s[0] - q[0]) / l, (s[1] - q[1]) / l];
  for (let i = 0; i <= l; i += 4) for (const [k, c] of [[1, '#17588f'], [0.8, '#2c7fc0'], [0.45, '#7cc4f0']] as const) {
    const [x, y] = [q[0] + ux * i, q[1] + uy * i];
    const d = (w / 2) * k * (1 + 0.1 * Math.sin(i * 1.9));
    p.l(`M${(x - uy * d - ux * 3).toFixed(1)} ${(y + ux * d - uy * 3).toFixed(1)}L${(x + uy * d * (k < 1 ? 0.6 : 1)).toFixed(1)} ${(y - ux * d * (k < 1 ? 0.6 : 1)).toFixed(1)}`, c, 3.4);
  }
};
export const wasser = teken('wasser', (p) => {
  const r = wasplek;
  grond(p, r, 330, 210, 214, 46);
  kist(p, r, [0, 0, 0], 330, 210, 56, STAAL);
  p.op(bovenop(r, 57), () => p.p('M14 14H316V196H14Z', '#4a555d').p('M22 26H308V196H22Z', '#2f3a42'));
  stang(p, r, [[300, 176, 56], [300, 176, 330], [40, 176, 330], [40, 176, 56]], 15, '#c3ccd2', 34);
  rolborstel(p, r, [40, 150, 62], [40, 150, 232], 48);
  rolborstel(p, r, [292, 150, 62], [292, 150, 232], 48);
  rolborstel(p, r, [34, 62, 62], [300, 62, 62], 42);
});

/** The handlebar with the brass bell that rings; the grip on the right is free for the hand. */
const BEL = 'translate(262 328) scale(.58) translate(-200 -326)';
export const stuur = teken('stuurbel', (p) => {
  p.l('M150 470C156 420 176 380 214 344', '#1c2226', 30).l('M147 466C153 416 172 378 210 342', '#7d8a92', 14);
  p.l('M-10 322C70 296 130 330 210 338S330 330 480 330', '#4a555d', 32).l('M-10 316C70 290 130 324 210 332S330 324 480 324', '#c9d2d7', 17).l('M-10 311C70 285 130 319 210 327S330 319 480 319', '#ffffff', 5);
  p.p(blok(318, 300, 180, 58, 22), p.lin(0, 300, 0, 358, [0, '#6b767e'], [0.35, '#2b343a'], [1, '#0f1417']));
  for (let i = 0; i < 12; i++) p.l(`M${338 + i * 13} 306V352`, '#0b0f12', 4, { o: 0.6 });
  // The bell is small and sits right beside the hand (28 December 2026, the owner: it sat too far to the left and too big)
  p.g(BEL, () => {
  p.p('M170 290H232L240 350C236 362 166 362 162 350Z', p.lin(162, 0, 240, 0, [0, '#6b767e'], [0.4, '#2b343a'], [1, '#0f1417'])).e(200, 292, 40, 11, '#1c2226');
  p.g('translate(99 142) scale(.51)', () => {
  // The dome: one round piece of brass with its rim
  p.p('M62 256C62 270 120 292 202 292S342 270 342 256L336 246H68Z', '#6b4a0c');
  p.p('M66 252C62 146 122 82 202 82S342 146 338 252C310 274 262 282 202 282S94 274 66 252Z', p.rad(146, 140, 220, 200, [0, '#fff6d0'], [0.25, '#f3cf72'], [0.6, '#cf9a2c'], [1, '#6b4a0c']));
  p.l('M68 250C98 272 146 280 202 280S306 272 336 250', '#ffe9a8', 4, { o: 0.8 }).gloed(134, 150, 26, 54, '#ffffff', 0.85, 'rotate(28 134 150)').gloed(292, 220, 30, 46, '#fff0bd', 0.4);
  p.e(202, 82, 17, 9, '#7d5a12').e(200, 76, 14, 10, p.rad(195, 71, 16, 12, [0, '#ffffff'], [0.5, '#c9d2d7'], [1, '#59646c']));
  });
  });
});
export const belhendel = teken('belhendel', (p) => {
  p.g(BEL, () => p.p('M204 298L250 300C286 304 312 322 334 344C344 356 336 368 322 364C300 352 280 334 248 326L206 318Z', p.lin(230, 296, 220, 356, [0, '#ffffff'], [0.4, '#aab6bd'], [1, '#4a555d'])).e(212, 306, 13, 11, '#59646c').e(210, 304, 6, 5, '#e6ebee'));
});

/** The front lamp of a bike on its bracket, a bit of the handlebar; the light falls to the right. */
export const lichtbundel = teken('lichtbundel', (p) => {
  p.p('M232 150L480 60V400L232 262Z', p.lin(232, 200, 476, 230, [0, '#ffe98a', 0.95], [0.4, '#fff3b8', 0.6], [1, '#fff8d8', 0]));
  p.p('M232 176L480 146V310L232 236Z', p.lin(232, 200, 476, 220, [0, '#ffffff', 0.9], [1, '#fff8d8', 0]));
});
export const fietslamp = teken('fietslamp', (p) => {
  const r = kijk(300, 160, 300, { hoek: 58, neer: 10, ver: 1600 }, [6, 330, 470]);
  // The head tube with the handlebar, the fork over the tyre
  stang(p, r, [[96, 80, -60], [66, 80, 150]], 46, '#2c7fc0');
  stang(p, r, [[66, 80, 150], [52, 80, 250]], 26, '#aab6bd');
  stang(p, r, [[52, 176, 262], [52, 80, 252], [52, -10, 262]], 21, '#aab6bd', 20);
  stang(p, r, [[52, -10, 262], [30, -70, 262]], 31, '#2b343a');
  stang(p, r, [[52, 176, 262], [30, 230, 262]], 31, '#2b343a');
  stang(p, r, [[70, 60, 172], [124, 60, 182], [140, 60, 150]], 13, '#59646c', 14);
  // The lamp: a black round housing with its chrome ring and the lit glass
  // The lamp is small beside the handlebar, so that both grips show (28 December 2026, the owner: the handlebar looked strange)
  p.g('translate(134 206) scale(.6) translate(-134 -206)', () => {
  p.p('M112 206C108 172 150 146 214 148L226 266C164 268 116 244 112 206Z', p.lin(112, 146, 180, 268, [0, '#8a969e'], [0.35, '#39434b'], [1, '#0b0f12'])).gloed(156, 172, 34, 10, '#ffffff', 0.5, 'rotate(-18 156 172)');
  p.p(rond((a, b) => [a, b], 224, 207, 26, 62), '#4a555d').p(rond((a, b) => [a, b], 229, 207, 25, 60), p.lin(204, 147, 254, 267, [0, '#ffffff'], [0.5, '#aab6bd'], [1, '#59646c'])).p(rond((a, b) => [a, b], 232, 207, 20, 50), p.rad(234, 207, 24, 54, [0, '#ffffff'], [0.45, '#fff3b0'], [1, '#f0b91f']));
  });
});

/** The tachograph in the dashboard: a dark unit seen from a corner, the driver's card half in its slot. */
export const tachograaf = teken('tachograaf', (p) => {
  const r = kijk(440, 120, 210, { hoek: 18, neer: 16, ver: 1600 }, [6, 474, 418]);
  grond(p, r, 440, 120, 230, 30);
  kist(p, r, [0, 0, 0], 440, 120, 210, '#8a969e');
  p.op(zij(r, 210, -1), () => {
    p.p(blok(18, 18, 404, 168, 14), '#39434b').p(blok(24, 24, 392, 156, 10), p.lin(24, 24, 416, 180, [0, '#4a555d'], [0.4, '#262e33'], [1, '#14191c']));
    p.p(blok(42, 44, 158, 62, 6), '#0b0f12').p(blok(48, 50, 146, 50, 3), p.lin(48, 50, 194, 100, [0, '#d6ef9a'], [1, '#93b84c'])).l('M60 64H136M150 64H180M60 78H110M122 78H176M60 90H94', '#2f4a14', 5);
    for (let i = 0; i < 4; i++) p.p(blok(46 + i * 39, 126, 30, 26, 5), '#0b0f12').p(blok(46 + i * 39, 124, 30, 24, 5), p.lin(0, 124, 0, 148, [0, '#dfe5e8'], [1, '#8a969e']));
    p.p(blok(226, 46, 172, 14, 5), '#050708').l('M228 62H396', '#59646c', 2.5).p(blok(226, 108, 172, 14, 5), '#050708').l('M228 125H396', '#59646c', 2.5);
  });
  // The card comes out towards us
  const kaart: Punt[] = [[240, 0, 95], [384, 0, 95], [384, -110, 88], [240, -110, 88]];
  vel(p, r, kaart.map(([x, y, z]) => [x + 6, y - 4, z - 8] as Punt), '#0b0f12', 0.35);
  const [a, b] = [r(...kaart[0]), r(...kaart[2])];
  vel(p, r, kaart, p.lin(a[0], a[1], b[0], b[1], [0, '#1b5f98'], [0.4, '#4aa3dd'], [1, '#2478b8']));
  p.op((u, v) => r(u, -v, 95 - (v / 110) * 7 + 0.5), () => p.p(blok(258, 48, 34, 30, 5), p.lin(258, 48, 292, 78, [0, '#fff0bd'], [1, '#b8871c'])).l('M258 63H270M280 63H292M275 48V78', '#7d5a12', 2).l('M306 56H366M306 70H350M258 94H366', '#d6ecf9', 5, { o: 0.85 }));
});

/** A blue sheet with eyelets, one corner folded back: soft folds, no plate. */
export const zeil = teken('zeil', (p) => {
  p.gloed(244, 390, 220, 40, '#1c2a33', 0.42);
  const d = 'M62 176C130 152 210 168 280 150C340 138 396 152 440 144C446 200 436 250 452 306C420 330 392 350 366 392C290 376 200 404 28 384C40 312 44 244 62 176Z';
  p.p(d, '#123f69', { t: 'translate(4 9)' });
  p.v(d, p.lin(60, 150, 440, 400, [0, '#6cb6e8'], [0.35, '#2f86c8'], [1, '#195a92']), () => {
    for (const [a, b] of [['M60 220C160 250 240 200 330 236S430 220 460 236', 1], ['M40 300C130 268 220 330 300 296S400 280 440 300', 1], ['M170 150C150 230 190 300 160 400', 0], ['M330 140C300 220 330 300 296 400', 0]] as const) p.l(a, '#0f3f69', b ? 20 : 14, { o: 0.28 }).l(a, '#bfe3f8', b ? 9 : 7, { o: 0.42, t: 'translate(-3 -11)' });
    p.l('M76 190C140 168 214 182 284 164C340 152 390 166 428 158M44 372C200 390 290 364 360 378', '#bfe3f8', 3, { o: 0.7, dash: '9 7' });
  });
  // The folded corner shows the grey back
  p.p('M366 392C348 362 344 330 356 300C392 312 424 312 452 306C420 330 392 350 366 392Z', p.lin(350, 300, 420, 360, [0, '#eef2f4'], [0.6, '#b9c4ca'], [1, '#76828a'])).l('M366 392C348 362 344 330 356 300C392 312 424 312 452 306', '#0f3f69', 4, { o: 0.35, t: 'translate(-4 -3)' });
  for (const [x, y] of [[80, 196], [186, 181], [300, 166], [418, 166], [48, 366], [152, 377], [262, 376]] as const) p.e(x, y, 12, 9, '#7d5a12').e(x - 1, y - 1.5, 11, 8, p.rad(x - 4, y - 5, 14, 11, [0, '#ffffff'], [0.6, '#d3b46a'], [1, '#8a6a22'])).e(x, y - 1, 5, 3.6, '#22282c');
});

/** The hasp of a cupboard, for the padlock that hangs through it. */
export const overval = teken('overval', (p) => {
  p.p('M40 0H440V210H40Z', p.lin(0, 0, 0, 210, [0, '#8a969e'], [1, '#5f6b73'])).p('M236 0H244V210H236Z', '#22282c').l('M40 208H440', '#39434b', 5);
  p.p(blok(66, 34, 238, 58, 8), '#22282c', { t: 'translate(5 7)', o: 0.5 }).p(blok(66, 34, 238, 58, 8), p.lin(0, 34, 0, 92, [0, '#ffffff'], [0.4, '#c3ccd2'], [1, '#76828a']));
  for (const x of [92, 132]) for (const y of [50, 76]) p.e(x, y, 8, 8, '#59646c').e(x - 1, y - 1, 6, 6, '#dfe5e8');
  p.p(blok(204, 44, 72, 38, 18), '#1c2226');
});

/** A heap of dust and crumbs on the floor. */
export const stofhoop = teken('stofhoop', (p) => {
  p.gloed(90, 432, 86, 14, '#1c2a33', 0.4);
  p.p('M6 432C14 412 34 408 46 396C58 382 84 380 98 392C116 394 132 408 142 418C156 420 170 428 176 436C140 444 30 444 6 432Z', p.lin(0, 380, 0, 440, [0, '#c9bfb2'], [0.5, '#a2968a'], [1, '#6f655b']));
  for (let i = 0; i < 40; i++) p.e(16 + ((i * 41) % 190), 440 - ((i * 23) % 40) * (1 - Math.abs(((i * 41) % 190) - 80) / 130), 2 + (i % 4), 1.6 + (i % 3), ['#7a6c5f', '#e3dacd', '#59503f', '#b39b7c'][i % 4]);
  p.l('M34 416C46 408 54 412 62 402M92 400C104 402 108 412 120 414', '#5b5146', 2.5, { o: 0.6 });
});

/** A water tap on the wall at the left, its spout at (236, 150); `tapStraal` is the water that runs from it. */
export const kraantje = teken('kraantje', (p) => {
  const chroom = (y0: number, y1: number) => p.lin(0, y0, 0, y1, [0, '#ffffff'], [0.3, '#c9d2d7'], [0.55, '#7d8a92'], [0.75, '#dfe5e8'], [1, '#59646c']);
  p.p('M0 22H24C34 22 38 34 38 58S34 94 24 94H0Z', chroom(22, 94));
  p.p('M34 34H176C222 34 258 62 258 108V146H214V112C214 92 200 82 178 82H34Z', '#3e4950').p('M34 34H176C222 34 256 62 256 108V146H216V112C216 90 200 78 178 78H34Z', p.lin(90, 34, 200, 130, [0, '#f7fafb'], [0.3, '#c9d2d7'], [0.62, '#8a969e'], [1, '#c3ccd2'])).l('M44 44H176C214 44 246 70 246 112V140', '#ffffff', 6, { o: 0.85 });
  p.p('M208 134H264V152C264 160 208 160 208 152Z', p.lin(208, 0, 264, 0, [0, '#8a969e'], [0.3, '#ffffff'], [0.7, '#aab6bd'], [1, '#59646c'])).e(236, 154, 24, 5, '#39434b');
  p.p('M106 34V14H138V34C138 40 106 40 106 34Z', p.lin(106, 0, 138, 0, [0, '#8a969e'], [0.35, '#ffffff'], [1, '#59646c']));
  p.p('M70 8C62 -4 76 -14 92 -10C104 -16 140 -16 152 -10C168 -14 182 -4 174 8C178 18 160 26 148 20C134 26 110 26 96 20C84 26 66 18 70 8Z', p.rad(108, -6, 80, 34, [0, '#ff9a86'], [0.45, '#d5402f'], [1, '#7a1710']), { t: 'translate(0 14)' });
});
/** Water from (x, y) down to `tot`, `w` wide. */
export const tapStraal = teken('tapstraal', (p) => {
  p.p('M220 156H252C250 210 254 280 250 330H222C218 280 222 210 220 156Z', p.lin(218, 0, 254, 0, [0, '#5fb4e4', 0.9], [0.3, '#e8f7fe', 0.9], [0.6, '#a5d9f4', 0.85], [1, '#3f97cf', 0.9])).l('M230 164C228 220 232 280 230 324', '#ffffff', 4, { o: 0.8 });
  p.e(236, 330, 44, 9, '#e8f7fe', { o: 0.8 }).e(236, 330, 28, 5, '#ffffff', { o: 0.9 });
});
