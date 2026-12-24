import { r1, type Pt, type Teken } from './teken';

/**
 * People in "Echt licht". A head is seen at three quarters, never flat from the side: both eyes, the
 * near ear, the roundness of the skull. All heads look to the right; `spiegel` turns one to the left.
 * Local box of a head: the middle of the face at 0,0, the top of the skull at y -140, the chin at y 114.
 */

/** A colour part of the way to another one. */
export function meng(a: string, b: string, k: number): string {
  return `#${[1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

export interface Huid {
  licht: string;
  basis: string;
  schaduw: string;
  diep: string;
  lip: string;
}
/** Skin goes warm in the shade (toward red brown), not grey. */
export const huid = (basis: string): Huid => ({ licht: meng(basis, '#fff0d8', 0.38), basis, schaduw: meng(basis, '#7a2f1c', 0.36), diep: meng(basis, '#3d130c', 0.66), lip: meng(basis, '#a8323a', 0.42) });

/** A limb: a smooth outline round a line of points, each with its own half width. */
export function lid(pts: Pt[], w: number[]): string {
  const n = pts.length;
  const L: Pt[] = [];
  const R: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [nx, ny] = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l];
    L.push([pts[i][0] + nx * w[i], pts[i][1] + ny * w[i]]);
    R.push([pts[i][0] - nx * w[i], pts[i][1] - ny * w[i]]);
  }
  const glad = (q: Pt[]) =>
    q
      .slice(1)
      .map((p, i) => {
        const p0 = q[Math.max(0, i - 1)];
        const p1 = q[i];
        const p3 = q[Math.min(q.length - 1, i + 2)];
        return `C${r1(p1[0] + (p[0] - p0[0]) / 6)} ${r1(p1[1] + (p[1] - p0[1]) / 6)} ${r1(p[0] - (p3[0] - p1[0]) / 6)} ${r1(p[1] - (p3[1] - p1[1]) / 6)} ${r1(p[0])} ${r1(p[1])}`;
      })
      .join('');
  const e = w[n - 1];
  return `M${r1(L[0][0])} ${r1(L[0][1])}${glad(L)}A${e} ${e} 0 0 0 ${r1(R[n - 1][0])} ${r1(R[n - 1][1])}${glad([...R].reverse())}Z`;
}

export type Gezicht = 'praat' | 'luister' | 'lach' | 'pijn';
export interface Kop {
  huid: Huid;
  gezicht: Gezicht;
  iris?: string;
  wenkbrauw: string;
  /** Older: lines at the eyes, the forehead and the mouth. */
  ouder?: boolean;
  /** Longer lashes and fuller lips. */
  zacht?: boolean;
}

/** One eye, `w` half its width; `kant` -1 has its outer corner on the left. */
function oog(p: Teken, x: number, y: number, w: number, kant: 1 | -1, k: Kop): void {
  const h = w * 0.52;
  const d = `M${x - w} ${y + 1.5 * (kant === 1 ? 1 : -0.6)}C${x - w * 0.5} ${y - h * 1.25} ${x + w * 0.45} ${y - h * 1.3} ${x + w} ${y + 1.5 * (kant === 1 ? -0.6 : 1)}C${x + w * 0.5} ${y + h * 0.95} ${x - w * 0.5} ${y + h * 0.95} ${x - w} ${y + 1.5 * (kant === 1 ? 1 : -0.6)}Z`;
  p.gloed(x, y - 2, w * 1.5, h * 2.4, k.huid.schaduw, 0.5);
  if (k.gezicht === 'pijn') {
    p.l(`M${x - w} ${y - 1}C${x - w * 0.4} ${y + h * 0.8} ${x + w * 0.4} ${y + h * 0.8} ${x + w} ${y - 1}`, k.huid.diep, 3.6);
    p.l(`M${x - w * 0.8} ${y - h * 1.1}C${x - w * 0.3} ${y - h * 1.5} ${x + w * 0.4} ${y - h * 1.5} ${x + w * 0.85} ${y - h * 0.9}`, k.huid.schaduw, 2.2);
    p.l(`M${x - w * 0.6} ${y + h * 1.7}C${x - w * 0.1} ${y + h * 2.1} ${x + w * 0.4} ${y + h * 1.9} ${x + w * 0.7} ${y + h * 1.5}`, k.huid.schaduw, 1.8, { o: 0.8 });
    return;
  }
  const ix = x + w * 0.2;
  p.v(d, '#f8f3ec', () => {
    p.e(ix, y - 0.8, w * 0.46, h * 0.98, k.iris ?? '#4a2a17').e(ix, y - 0.8, w * 0.23, h * 0.5, '#120a08');
    p.e(ix, y + h * 0.4, w * 0.28, h * 0.36, meng(k.iris ?? '#4a2a17', '#e8b070', 0.35), { o: 0.7 });
    p.p(`M${x - w} ${y - h * 1.3}H${x + w}V${y - h * 0.5}C${x + w * 0.4} ${y - h * 0.95} ${x - w * 0.4} ${y - h * 0.9} ${x - w} ${y - h * 0.4}Z`, '#5a3a2c', { o: 0.32 });
    p.e(ix - w * 0.16, y - h * 0.42, w * 0.11, w * 0.11, '#ffffff');
  });
  // The upper lid with its lashes, the crease above it, a faint lower lid
  p.l(`M${x - w} ${y + 1.5 * (kant === 1 ? 1 : -0.6)}C${x - w * 0.5} ${y - h * 1.25} ${x + w * 0.45} ${y - h * 1.3} ${x + w} ${y + 1.5 * (kant === 1 ? -0.6 : 1)}`, k.zacht ? '#1d100c' : k.huid.diep, k.zacht ? 3.4 : 2.6);
  if (k.zacht && kant === -1) p.l(`M${x - w} ${y - 1}L${x - w - 4} ${y - 4}`, '#1d100c', 2.6);
  p.l(`M${x - w * 0.9} ${y - h * 1.05}C${x - w * 0.4} ${y - h * 1.85} ${x + w * 0.4} ${y - h * 1.85} ${x + w * 0.9} ${y - h * 1.05}`, k.huid.diep, 1.5, { o: 0.55 });
  p.l(`M${x - w * 0.7} ${y + h * 0.75}C${x - w * 0.2} ${y + h * 1.12} ${x + w * 0.3} ${y + h * 1.1} ${x + w * 0.75} ${y + h * 0.7}`, k.huid.diep, 1.2, { o: 0.5 });
}

function mond(p: Teken, k: Kop): void {
  const { lip, diep, schaduw } = k.huid;
  const boven = meng(lip, diep, 0.22);
  const vol = k.zacht ? 1 : 0.62;
  if (k.gezicht === 'praat') {
    p.p('M8 62C18 56 28 53 35 55C41 53 50 55 58 61C56 78 46 86 34 86C21 86 12 76 8 62Z', '#4a120f');
    p.p('M14 63C24 60 44 59 54 62C52 68 46 70 34 70C24 70 17 68 14 63Z', '#fbf6ee');
    p.p('M18 79C24 73 42 73 48 78C44 84 40 86 34 86C27 86 21 83 18 79Z', '#c8645a');
    p.p(`M6 62C16 ${56 - 3 * vol} 28 ${52 - 3 * vol} 35 ${55 - 3 * vol}C41 ${52 - 3 * vol} 51 ${54 - 3 * vol} 60 61C52 60 42 60 35 61C26 60 16 61 6 62Z`, boven);
    p.p(`M8 62C13 76 22 83 34 83C46 83 55 75 58 61C58 ${80 + 4 * vol} 48 ${90 + 5 * vol} 34 ${90 + 5 * vol}C20 ${90 + 5 * vol} 10 ${80 + 4 * vol} 8 62Z`, lip);
    p.gloed(34, 89, 10, 3, k.huid.licht, 0.7);
  } else if (k.gezicht === 'lach') {
    p.p('M2 56C16 60 48 60 63 54C60 74 48 82 35 82C20 82 7 72 2 56Z', '#4a120f').p('M5 58C18 62 47 62 61 56C58 68 48 73 35 73C21 73 10 68 5 58Z', '#fdf9f2');
    p.l('M18 61L19 71M27 62V73M36 62V73M45 61V72M53 59L51 69', '#d9cfc2', 0.9, { o: 0.7 });
    p.p(`M0 55C14 ${54 - 2 * vol} 28 ${54 - 3 * vol} 35 ${56 - 3 * vol}C42 ${54 - 3 * vol} 54 ${52 - 2 * vol} 65 53C54 60 16 62 0 55Z`, boven).p(
      `M2 56C8 72 20 79 35 79C48 79 59 71 63 54C64 ${74 + 3 * vol} 50 ${85 + 4 * vol} 35 ${85 + 4 * vol}C18 ${85 + 4 * vol} 5 ${75 + 3 * vol} 2 56Z`,
      lip,
    );
    p.l('M-6 50C-3 53 0 55 2 57M66 50C66 53 65 55 63 56', schaduw, 2.4);
  } else if (k.gezicht === 'pijn') {
    p.p('M6 74C16 62 28 58 36 59C44 58 54 62 60 71C54 80 44 82 34 82C22 82 12 80 6 74Z', '#5a1814')
      .p('M11 73C20 64 46 63 55 71C50 78 42 79 34 79C24 79 16 78 11 73Z', '#fbf6ee')
      .l('M10 72C22 72 44 72 56 71M20 67V78M28 65V79M36 65V79M44 66V78M50 68V76', '#cdbfb0', 1);
    p.l('M6 74C16 62 28 58 36 59C44 58 54 62 60 71', boven, 4.4 * vol + 1.6).l('M6 74C14 82 24 84 34 84C46 84 54 80 60 71', lip, 5 * vol + 1.8);
    p.l('M0 78C2 76 4 75 6 74M65 74L61 71', schaduw, 2.4);
  } else {
    p.p(`M4 66C16 ${60 - 3 * vol} 28 ${57 - 3 * vol} 35 ${60 - 3 * vol}C41 ${57 - 3 * vol} 52 ${59 - 3 * vol} 61 63C50 67 20 69 4 66Z`, boven).p(
      `M4 66C20 69 50 67 61 63C56 ${74 + 4 * vol} 46 ${78 + 5 * vol} 35 ${78 + 5 * vol}C22 ${78 + 5 * vol} 12 ${74 + 3 * vol} 4 66Z`,
      lip,
    );
    p.l('M2 65C16 69 28 66 35 67C43 66 52 66 63 61', diep, 2.4);
    p.gloed(33, 75, 11, 3.4, k.huid.licht, 0.55);
  }
  p.gloed(34, 97, 20, 5, schaduw, 0.6);
}

/** The face itself: from the hairline to the chin, without hair and ears. */
export function gezicht(p: Teken, k: Kop): void {
  const h = k.huid;
  const vorm = 'M-64 -40C-60 -100 -10 -128 30 -124C62 -120 80 -90 80 -60C80 -46 77 -38 76 -28C75 -18 80 -6 81 6C82 26 74 46 68 62C64 78 60 92 50 104C40 116 16 118 2 112C-24 104 -50 80 -60 52C-68 30 -68 0 -64 -40Z';
  p.v(vorm, p.rad(-2, -34, 118, 168, [0, h.licht], [0.45, h.basis], [0.85, meng(h.basis, h.schaduw, 0.6)], [1, h.schaduw]), () => {
    // Planes: the temple, the far cheek, under the cheekbone, the jaw
    p.gloed(84, -10, 26, 90, h.schaduw, 0.75);
    p.gloed(-58, 40, 40, 62, h.schaduw, 0.55);
    p.gloed(-20, 58, 34, 22, h.schaduw, 0.35, 'rotate(38 -20 58)');
    p.gloed(20, 118, 60, 22, h.schaduw, 0.8);
    p.gloed(-8, 28, 28, 18, meng(h.lip, h.licht, 0.35), 0.5);
    p.gloed(64, 30, 14, 15, meng(h.lip, h.licht, 0.3), 0.4);
    p.gloed(18, -74, 46, 26, h.licht, 0.55);
    p.gloed(-14, 10, 20, 9, h.licht, 0.5, 'rotate(18 -14 10)');
    p.gloed(26, 104, 16, 9, h.licht, 0.45);
  });
  oog(p, 6, -6, 18, -1, k);
  oog(p, 62, -6, 13, 1, k);
  // Eyebrows
  const pijn = k.gezicht === 'pijn';
  const br = (d: string) => p.p(d, k.wenkbrauw);
  if (pijn)
    br('M-18 -27C-6 -33 14 -28 31 -15L32 -21C18 -37 -6 -41 -19 -31Z')
      .p('M48 -16C56 -26 66 -31 77 -27L76 -31C66 -37 54 -34 47 -22Z', k.wenkbrauw)
      .l('M37 -20C35 -26 36 -32 38 -36M43 -20C45 -26 44 -32 43 -36', h.schaduw, 2.4);
  else {
    const op = k.gezicht === 'praat' ? -3 : 0;
    p.g(op ? `translate(0 ${op})` : undefined, () => {
      if (k.zacht) br('M-18 -25C-6 -36 12 -38 29 -31L29 -26C12 -32 -4 -31 -18 -25Z').p('M50 -27C57 -35 67 -36 76 -27C67 -31 58 -30 51 -23Z', k.wenkbrauw);
      else br('M-20 -24C-10 -38 14 -40 31 -31L30 -23C14 -30 -6 -29 -20 -24Z').p('M49 -24C56 -35 69 -37 78 -26C70 -30 60 -28 50 -19Z', k.wenkbrauw);
    });
  }
  // The nose: the far side in shade, light along the ridge, the wing and the nostril
  p.p('M48 -20C45 -8 50 8 60 23C65 31 61 39 52 40L45 36C50 30 50 24 46 14C42 2 41 -8 48 -20Z', h.schaduw, { o: 0.62 });
  p.l('M49 -18C47 -8 51 8 60 23C65 31 61 39 53 40', h.diep, 1.8, { o: 0.65 });
  p.gloed(43, 6, 6, 26, h.licht, 0.75, 'rotate(-14 43 6)').gloed(50, 27, 8, 7, h.licht, 0.8);
  p.p('M22 36C20 27 27 22 32 27C36 34 34 40 30 40C26 41 23 40 22 36Z', h.schaduw, { o: 0.35 });
  p.l('M24 27C19 31 20 40 27 40C32 38 36 41 41 43C46 44 50 42 54 40', h.diep, 1.9, { o: 0.7 });
  p.e(35, 39, 5, 2.4, h.diep, { o: 0.85 }).e(52, 39, 3, 1.8, h.diep, { o: 0.7 });
  p.gloed(37, 47, 6, 6, h.schaduw, 0.4);
  mond(p, k);
  // The fold from the nose to the mouth
  if (k.gezicht === 'lach' || k.ouder || pijn) p.l('M19 38C8 44 -1 52 -4 63M66 40C70 46 71 52 70 58', h.schaduw, k.ouder ? 2.4 : 1.8, { o: 0.75 });
  if (k.ouder) p.l('M-18 -10L-30 -16M-18 -5L-32 -4M-17 0L-29 7M-14 -66C6 -74 40 -74 64 -66M-8 -80C12 -87 38 -87 58 -80M-6 8C2 14 14 14 20 9', h.schaduw, 1.8, { o: 0.65 });
}

export function oor(p: Teken, h: Huid, x = -66, y = 4): void {
  p.g(`translate(${x} ${y})`, () => {
    p.p('M10 -26C0 -38 -18 -34 -19 -14C-20 2 -14 12 -11 24C-8 36 6 36 9 24Z', p.rad(-6, -10, 24, 36, [0, h.licht], [0.6, h.basis], [1, h.schaduw]));
    p.l('M6 -20C-2 -29 -13 -25 -13 -12C-13 0 -8 8 -6 18M4 -8C-3 -13 -7 -7 -3 0C1 6 -1 12 -5 14', h.schaduw, 3, { o: 0.85 });
  });
}

/** A scarf round the head and the neck; the face shows in the opening. */
export function hoofddoek(p: Teken, kleur: string, k: Kop, schouder = true): void {
  const [li, sc, di] = [meng(kleur, '#ffffff', 0.32), meng(kleur, '#1c0b3a', 0.4), meng(kleur, '#120626', 0.66)];
  const open = 'M34 -106C64 -106 82 -82 83 -44C85 -4 82 30 70 64C62 92 46 114 22 114C-8 112 -40 80 -47 30C-54 -22 -34 -98 34 -106Z';
  // Round the skull and the neck
  p.v(
    'M34 -146C-54 -154 -112 -104 -114 -34C-116 14 -106 52 -92 84C-90 112 -92 132 -100 150H84C76 134 72 118 74 96C88 66 100 20 96 -44C94 -104 74 -142 34 -146Z',
    p.rad(-30, -70, 150, 210, [0, li], [0.38, kleur], [0.8, sc], [1, di]),
    () => {
      p.l('M22 -140C-40 -138 -88 -98 -90 -34C-92 14 -80 58 -56 92M28 -132C-20 -128 -68 -92 -70 -34C-72 10 -60 52 -36 84', sc, 5, { o: 0.4 });
      p.l('M18 -136C-34 -132 -82 -94 -84 -34C-85 8 -76 48 -54 84M26 -127C-16 -121 -61 -86 -63 -34C-65 6 -54 44 -34 74', li, 2.6, { o: 0.5 });
      p.gloed(70, 70, 34, 80, di, 0.55);
    },
  );
  p.in(open, () => {
    p.p(open, k.huid.schaduw);
    gezicht(p, k);
    // The shade of the cloth on the forehead and the cheek
    p.l('M34 -106C-34 -98 -54 -22 -47 30C-40 80 -8 112 22 114', meng(k.huid.diep, kleur, 0.25), 15, { o: 0.3 });
    p.l('M34 -108C64 -106 82 -82 83 -44', k.huid.diep, 13, { o: 0.32 });
  });
  p.l(open, di, 3, { o: 0.45 });
  p.l('M36 -111C-40 -104 -60 -24 -53 32C-46 84 -10 119 22 120', li, 4, { o: 0.6 });
  if (!schouder) return;
  // The cloth that goes under the chin and over the shoulder
  p.v('M-92 74C-66 98 -28 118 18 116C46 114 62 98 74 74C82 92 90 112 104 132C70 176 -70 184 -122 152C-104 130 -94 104 -92 74Z', p.lin(-90, 70, 70, 180, [0, li], [0.35, kleur], [0.75, sc], [1, di]), () => {
    p.l('M-88 98C-50 128 10 140 78 104M-98 124C-50 152 30 158 92 122', sc, 5, { o: 0.55 });
    p.l('M-88 92C-50 121 10 133 76 97M-99 117C-50 145 30 151 90 115', li, 2.6, { o: 0.5 });
  });
}

/** Short hair, combed; `front` is how far it comes over the forehead. */
export function kortHaar(p: Teken, kleur: string, h: Huid): void {
  const [li, sc] = [meng(kleur, '#ffffff', 0.4), meng(kleur, '#1a0f0c', 0.45)];
  p.v(
    'M-50 26C-58 8 -58 -14 -52 -32C-48 -50 -34 -62 -26 -84C6 -74 48 -82 80 -72C88 -110 58 -146 6 -146C-60 -146 -106 -106 -108 -48C-110 -8 -98 34 -78 60C-70 56 -56 40 -50 26Z',
    p.rad(-24, -96, 110, 130, [0, li], [0.45, kleur], [1, sc]),
    () => {
      for (const d of [
        'M-20 -92C6 -98 42 -102 78 -84',
        'M-26 -100C6 -114 46 -120 76 -98',
        'M-34 -106C0 -130 40 -136 66 -116',
        'M-44 -108C-14 -138 20 -146 46 -134',
        'M-34 -84C-56 -66 -70 -40 -70 -4',
        'M-46 -92C-74 -70 -86 -40 -84 0',
        'M-60 -98C-90 -72 -100 -40 -96 10',
        'M-28 -78C-50 -58 -60 -36 -60 -8',
        'M-88 14C-84 30 -78 42 -72 50',
      ])
        p.l(d, sc, 2.6, { o: 0.4 }).l(d, li, 1.6, { o: 0.55, t: 'translate(2 -4)' });
    },
  );
  oor(p, h);
}
