import { Move } from '../kit';
import { Uitsnede } from './gezicht';
import { bovenop, kijk, voor, zij, type Plek } from './ruimte';
import { Rol } from './bouw';
import { at, blok, daar, r1, teken, tint, type Pt, type Teken } from './teken';
import { GROND, schaduw, Vuilnisauto, vrachtauto } from './voertuigen';

/** Heavy machines from their front corner, the front to the right. */

const GEEL = '#f0b71c';
const GROEN = '#3a9150';

/** A big tyre with its width: `y` is its near side, `d` how wide it is, `noppen` the lugs on its tread. */
function band(p: Teken, r: Plek, x: number, y: number, s: number, d: number, velg: string, noppen = 0): void {
  const stap = 7;
  for (let i = stap; i >= 0; i--) p.op(zij(r, GROND, y + (d * i) / stap), () => p.e(x, GROND - s, s, s, i % 2 ? '#1c2125' : '#272d32'));
  p.op(zij(r, GROND, y), () => {
    const cy = GROND - s;
    for (let i = 0; i < noppen; i++) p.p(blok(x - s * 0.09, cy - s * 1.05, s * 0.18, s * 0.3, 3), '#14181b', { t: `rotate(${(360 / noppen) * i} ${x} ${cy})` });
    p.e(x, cy, s * 0.97, s * 0.97, p.rad(x - s * 0.2, cy - s * 0.3, s * 1.3, s * 1.3, [0, '#4d565d'], [0.7, '#262c31'], [1, '#121619']));
    p.e(x, cy, s * 0.6, s * 0.6, tint(velg, -0.5));
    p.e(x, cy, s * 0.55, s * 0.55, p.lin(x - s * 0.4, cy - s * 0.4, x + s * 0.4, cy + s * 0.4, [0, tint(velg, 0.45)], [0.5, velg], [1, tint(velg, -0.35)]));
    p.e(x, cy, s * 0.24, s * 0.24, tint(velg, -0.3)).e(x, cy, s * 0.15, s * 0.15, '#cfd8dc');
    // The wheel nuts and two spokes of shade on the rim, so you see it roll (`Rol`)
    p.los(
      <g transform={daar(p.plek, x, cy)}>
        <Rol>
          {[0, 180].map((h) => <path key={h} d={`M${r1(-s * 0.07)} ${r1(-s * 0.27)}L${r1(-s * 0.12)} ${r1(-s * 0.52)}H${r1(s * 0.12)}L${r1(s * 0.07)} ${r1(-s * 0.27)}Z`} transform={`rotate(${h})`} fill={tint(velg, -0.45)} opacity=".7" />)}
          {[0, 60, 120, 180, 240, 300].map((h) => <circle key={h} cy={r1(-s * 0.38)} r={r1(s * 0.04)} transform={`rotate(${h})`} fill="#3a444b" />)}
        </Rol>
      </g>,
    );
  });
}
/** A block with rounded edges: top, front and near side in one colour. */
function stuk(p: Teken, r: Plek, x: number, y: number, z: number, l: number, b: number, h: number, kleur: string): void {
  p.op(bovenop(r, z + h), () => p.p(blok(x, y, l, b, 3), p.lin(x, y, x + l, y + b, [0, tint(kleur, 0.2)], [1, tint(kleur, 0.5)])));
  p.op(voor(r, z + h, x + l), () => p.p(blok(y, 0, b, h, 3), p.lin(y, 0, y + b, h, [0, tint(kleur, -0.08)], [1, tint(kleur, -0.4)])));
  p.op(zij(r, z + h, y), () => p.p(blok(x, 0, l, h, 3), p.lin(0, 0, 0, h, [0, tint(kleur, 0.3)], [0.4, kleur], [1, tint(kleur, -0.3)])));
}
/** A cab with glass all round: posts, a roof and a seat with the wheel in it. */
function glaskooi(p: Teken, r: Plek, x: number, y: number, z: number, l: number, b: number, h: number, kleur: string, dak = kleur): void {
  p.op(zij(r, z + h, y + b), () => p.p(blok(x, 0, l, h), '#b9d6e2'));
  // The seat and the steering wheel, seen through the glass
  const m = y + b * 0.5;
  p.op(zij(r, z + h, m), () => {
    p.p(blok(x + l * 0.16, h * 0.3, l * 0.2, h * 0.5, 8), '#2a3137').p(blok(x + l * 0.16, h * 0.7, l * 0.42, h * 0.14, 8), '#1c2226');
    p.l(`M${x + l * 0.86} ${h}L${x + l * 0.72} ${h * 0.62}`, '#1c2226', 7).l(`M${x + l * 0.62} ${h * 0.52}L${x + l * 0.8} ${h * 0.7}`, '#14181b', 9);
  });
  p.op(voor(r, z + h, x + l), () => {
    p.p(blok(y, 0, b, h, 4), tint(kleur, -0.45)).p(blok(y + 8, 6, b - 16, h - 14, 4), p.lin(y, 0, y + b, h, [0, '#c9e2ec'], [1, '#6f98aa']), { o: 0.72 });
    p.p(`M${y + b * 0.3} 6H${y + b * 0.55}L${y + b * 0.3} ${h - 8}H${y + 8}V${h * 0.6}Z`, '#ffffff', { o: 0.25 });
  });
  p.op(zij(r, z + h, y), () => {
    p.p(blok(x + 8, 6, l - 16, h - 14, 4), p.lin(0, 0, 0, h, [0, '#d9ecf4'], [1, '#86adbf']), { o: 0.55 });
    p.p(`M${x + l * 0.5} 6H${x + l * 0.72}L${x + l * 0.4} ${h - 8}H${x + l * 0.18}Z`, '#ffffff', { o: 0.25 });
    p.l(`M${x + 5} 2V${h - 2}M${x + l - 5} 2V${h - 2}M${x + 5} ${h - 5}H${x + l - 5}M${x + l * 0.5} 4V${h - 4}`, kleur, 9);
  });
  stuk(p, r, x - 12, y - 8, z + h, l + 26, b + 16, 16, dak);
}

const trekkerArt = teken('trekker', (p) => {
  const r = kijk(450, 210, 330, { hoek: 36, neer: 10, ver: 1900 });
  schaduw(p, r, 450, 210);
  // The wheels on the far side
  band(p, r, 122, 170, 104, 50, '#f0c02a');
  band(p, r, 378, 170, 62, 34, '#f0c02a');
  stuk(p, r, 60, 60, 70, 350, 90, 40, '#30383d');
  glaskooi(p, r, 74, 40, 150, 146, 130, 150, '#2c353a', GROEN);
  // The bonnet with its grille, the exhaust on it
  stuk(p, r, 214, 58, 104, 222, 94, 88, GROEN);
  p.op(voor(r, 192, 437), () => {
    p.p(blok(64, 10, 82, 70, 6), '#171c1f');
    for (let y = 20; y < 76; y += 10) p.l(`M70 ${y}H140`, '#5f6b73', 3);
    p.e(76, 24, 9, 9, '#fff6d8').e(134, 24, 9, 9, '#fff6d8');
  });
  p.op(zij(r, 192, 57), () => {
    p.p(blok(226, 24, 196, 12, 3), '#f2cf3c');
    for (let x = 330; x < 420; x += 12) p.p(blok(x, 46, 6, 30, 2), '#1f5a30');
  });
  p.op(zij(r, 330, 78), () => p.p(blok(296, 44, 13, 96, 5), p.buis('#59656d', 296, 0, 309, 0)).p(blok(292, 88, 21, 34, 7), p.buis('#3a444b', 292, 0, 313, 0)));
  // The mudguard over the big wheel, then the near wheels
  p.op(bovenop(r, 218), () => p.p(blok(64, 0, 116, 44, 4), tint(GROEN, 0.4)));
  band(p, r, 122, -4, 104, 52, '#f0c02a', 18);
  p.op(zij(r, GROND, -6), () => p.p('M8 260C28 186 88 170 130 176C180 180 222 206 240 260L222 266C204 220 176 198 126 196C80 194 46 214 26 266Z', p.lin(0, 176, 0, 266, [0, tint(GROEN, 0.4)], [1, tint(GROEN, -0.2)])));
  band(p, r, 378, 6, 62, 36, '#f0c02a', 14);
});

/** The tractor drives in, its wheels rolling. */
export const trekker = () => <Move kind="from" dx={-34} dy={-7} once>{trekkerArt()}</Move>;

/** The wheel loader: the bucket on the ground in front, the arms to it, four huge tyres. */
const shovelArt = teken('shovel', (p) => {
  const r = kijk(560, 230, 330, { hoek: 36, neer: 11, ver: 2000 });
  schaduw(p, r, 560, 230);
  const s = 72;
  band(p, r, 96, 178, s, 48, '#d79c12');
  band(p, r, 330, 178, s, 48, '#d79c12');
  stuk(p, r, 30, 50, 70, 330, 130, 50, '#3a444b');
  stuk(p, r, 6, 34, 104, 156, 162, 86, GEEL);
  p.op(zij(r, 190, 33), () => {
    for (let x = 24; x < 84; x += 12) p.p(blok(x, 20, 6, 42, 2), '#7d5b06');
    p.p(blok(6, 70, 156, 10), '#22292e');
  });
  p.op(zij(r, 260, 70), () => p.p(blok(60, 34, 12, 50, 4), p.buis('#4a555c', 60, 0, 72, 0)));
  stuk(p, r, 160, 44, 104, 128, 142, 40, GEEL);
  glaskooi(p, r, 160, 50, 144, 116, 130, 140, '#2c353a', GEEL);
  // The far arm, the bucket, the near arm
  const arm = (y: number) =>
    p.op(zij(r, GROND, y), () => {
      p.p('M282 232L306 214Q392 226 452 330L470 372L444 382L420 340Q374 262 300 262Z', p.lin(290, 220, 440, 370, [0, tint(GEEL, 0.35)], [0.5, GEEL], [1, tint(GEEL, -0.35)]));
      p.e(300, 238, 9, 9, '#4a3a08').e(452, 366, 9, 9, '#4a3a08');
    });
  arm(168);
  p.op(zij(r, GROND, 112), () => p.l('M300 270L396 300', '#cfd8dc', 13).l('M300 270L350 285', '#59656d', 20));
  const bak = '#69767e';
  // The bucket: open to the front, its floor flat on the ground
  p.op(zij(r, 110, 226), () => p.p('M452 4L556 108H458Q440 60 452 4Z', tint(bak, -0.25)));
  p.p(`M${at(r(452, 4, 106))}L${at(r(452, 226, 106))}L${at(r(446, 226, 50))}L${at(r(460, 226, 2))}L${at(r(460, 4, 2))}L${at(r(446, 4, 50))}Z`, p.lin(330, 300, 430, 400, [0, tint(bak, -0.5)], [1, tint(bak, -0.2)]));
  p.op(bovenop(r, 3), () => {
    p.p('M458 2H556V228H458Z', p.lin(458, 0, 556, 0, [0, tint(bak, -0.35)], [1, tint(bak, 0.35)]));
    for (let y = 8; y < 220; y += 34) p.p(blok(550, y, 24, 14, 3), '#cfd8dc');
  });
  p.op(zij(r, 110, 2), () => p.p('M452 4L556 108H458Q440 60 452 4Z', p.lin(450, 0, 540, 110, [0, tint(bak, 0.35)], [1, tint(bak, -0.1)]), { stroke: '#39434a', sw: 2 }));
  arm(48);
  band(p, r, 96, 0, s, 50, '#d79c12', 16);
  band(p, r, 330, 0, s, 50, '#d79c12', 16);
});
export const shovel = () => (
  <Move kind="from" dx={-40} dy={-8} once>
    {shovelArt()}
  </Move>
);

/** The tow truck: a heavy yellow truck with an amber light bar, the crane boom behind the cab going up to the back. */
export const takelwagen = teken('takelwagen', (p) =>
  vrachtauto(p, GEEL, undefined, undefined, {
    dak: (q, r) => {
      const [mx, my] = r(366, 95, 316);
      q.gloed(mx, my, 90, 34, '#ffb03a', 0.55);
      stuk(q, r, 354, 30, 304, 26, 130, 18, '#f58a1a');
    },
    opbouw: (q, r) => {
      stuk(q, r, 14, 0, 86, 300, 190, 54, GEEL);
      q.op(zij(r, GROND, -1), () => {
        for (let x = 14; x < 300; x += 44) q.p(`M${x} 314L${x + 18} 296H${x + 40}L${x + 22} 314Z`, '#22292e');
        for (const x of [40, 130]) q.p(blok(x, 290 - 4, 60, 4, 2), '#8a6506');
      });
      stuk(q, r, 210, 52, 140, 66, 86, 52, '#4a555c');
      // The boom in two parts, its ram, the cable with the hook
      const P = (x: number, y: number, z: number): Pt => r(x, y, z);
      q.l(`M${at(P(160, 95, 146))}L${at(P(120, 95, 236))}`, '#cfd8dc', 13);
      q.l(`M${at(P(244, 95, 180))}L${at(P(80, 95, 292))}`, '#a87404', 34, { cap: 'butt' }).l(`M${at(P(244, 95, 184))}L${at(P(80, 95, 296))}`, GEEL, 25, { cap: 'butt' });
      q.l(`M${at(P(90, 95, 290))}L${at(P(6, 95, 346))}`, '#5b666e', 19, { cap: 'butt' }).l(`M${at(P(90, 95, 293))}L${at(P(6, 95, 349))}`, '#aab5bc', 9, { cap: 'butt' });
      const [x, y] = P(6, 95, 346);
      q.e(x, y, 13, 13, '#2c353a').e(x, y, 5, 5, '#aab5bc');
      q.l(`M${r1(x - 10)} ${r1(y)}v78`, '#39434a', 4);
      q.p(blok(x - 21, y + 74, 22, 24, 5), '#d5312a').l(`M${r1(x - 10)} ${r1(y + 98)}v14a14 14 0 1 1 -16 10`, '#5b666e', 9);
    },
  }),
);

/** Where the driver sits: the front of the bin lorry close by. */
export const cabine = () => (
  <Uitsnede x={88} y={57} zoom={1.5}>
    <Vuilnisauto x={60} y={104} />
  </Uitsnede>
);
