import { Move } from "../kit";
import { stang } from "./bouw";
import { bovenop, kijk, zij } from "./ruimte";
import {
  at,
  blok,
  r1,
  teken,
  tint,
  type Plane,
  type Pt,
  type Teken,
} from "./teken";
import { bocht, strook } from "./voertuigen";

/**
 * The yellow and blue intercity (25 December 2026, the owner: "de trein lijkt nog teveel op een tram": it was one
 * short box with an upright front). In centimetres: a long nose that slopes, carriages of 26 m one behind the
 * other, high above the rails on bogies, a pantograph under the wire, a bed of ballast with sleepers.
 */
const [L, B, H] = [2900, 290, 400];
/** Where the last carriage in view begins: the front one runs from here to the nose. */
const KOPPEL = 900;
const r = kijk(L, B, H, { hoek: 47, neer: 6, ver: 2700 }, [4, 452, 420]);
const GEEL = "#f2b90f";
const BLAUW = "#123a78";
/** The roof leans in, the nose narrows. */
const inset = (x: number, z: number): number =>
  (z > 320 ? ((z - 320) / 80) ** 2 * 44 : 0) +
  (x > L - 460 ? ((x - L + 460) / 460) ** 2 * 62 : 0);
const NEUS = [
  ...bocht([L - 560, 0], [L - 380, 4], [L - 250, 40], [L - 150, 130], 9),
  ...bocht([L - 150, 130], [L - 70, 196], [L - 10, 236], [L, 290], 7),
  [L - 4, 348] as Pt,
];

const baan = teken("spoorbaan", (p) => {
  const G = bovenop(r, -16);
  p.op(G, () => {
    p.p(
      blok(-200, -190, L + 700, 660),
      p.lin(0, -190, L, 400, [0, "#a39c92"], [1, "#7d766d"]),
    );
    for (let x = -150; x < L + 460; x += 118)
      p.p(blok(x, -30, 46, 350), "#c5c0b8").p(
        blok(x + 34, -30, 14, 350),
        "#6f6961",
      );
  });
  for (const y of [60, 230])
    p.p(
      `M${at(r(-200, y, 0))}L${at(r(L + 500, y, 0))}L${at(r(L + 500, y, -16))}L${at(r(-200, y, -16))}Z`,
      "#59636a",
    ).l(`M${at(r(-200, y, 0))}L${at(r(L + 500, y, 0))}`, "#dfe5e8", 2.4);
});

/** One carriage side: `tot` is where its body ends. */
function ramen(p: Teken, van: number, tot: number, deuren: number[]): void {
  p.p(blok(van, 92, tot - van, 122, 16), "#0f171e");
  let x = van + 26;
  while (x + 150 < tot) {
    const deur = deuren.find((d) => x < d + 150 && x + 170 > d);
    if (deur !== undefined) {
      x = deur + 166;
      continue;
    }
    p.p(
      blok(x, 104, 150, 96, 12),
      p.lin(
        0,
        104,
        0,
        200,
        [0, "#d3e8f1"],
        [0.5, "#86adbf"],
        [0.56, "#4f7689"],
        [1, "#33576a"],
      ),
    );
    p.p(`M${x + 34} 200L${x + 74} 104H${x + 104}L${x + 64} 200Z`, "#ffffff", {
      o: 0.14,
    });
    x += 168;
  }
  for (const d of deuren) {
    p.p(blok(d, 62, 146, 272, 8), tint(BLAUW, -0.4));
    for (const i of [0, 1]) {
      const a = d + 5 + i * 70;
      p.p(
        blok(a, 68, 66, 262, 5),
        p.lin(
          0,
          68,
          0,
          330,
          [0, tint(BLAUW, 0.2)],
          [0.5, BLAUW],
          [1, tint(BLAUW, -0.35)],
        ),
      );
      p.p(
        blok(a + 12, 100, 42, 116, 10),
        p.lin(0, 100, 0, 216, [0, "#b9d5e1"], [0.5, "#4f7689"], [1, "#274555"]),
      );
    }
  }
}

const treinstel = teken("trein", (p) => {
  const S = zij(r, H, inset);
  // Under the floor: dark, with the bogies in it
  p.op(zij(r, H, 34), () => {
    p.p(blok(0, 330, L - 330, 56), "#14181b");
    for (const x of [330, 600, 1180, 1450, 2060, 2330])
      p.e(x, 356, 45, 45, "#23292e")
        .e(x, 356, 30, 30, "#59636a")
        .e(x, 356, 11, 11, "#a9b4bb");
    for (const x of [280, 1130, 2010])
      p.p(blok(x, 336, 370, 26, 10), "#39434a");
  });
  // The roof with its grey units
  p.p(
    strook(r, B, inset, [
      [0, 0],
      [L - 560, 0],
    ]),
    "#7d878e",
  );
  p.op(zij(r, H, 60), () => {
    for (const [x, l] of [
      [200, 500],
      [1150, 300],
      [1800, 380],
    ])
      p.p(
        blok(x, -26, l, 30, 8),
        p.lin(0, -26, 0, 4, [0, "#c3ccd2"], [1, "#7d878e"]),
      );
  });
  // The near side
  p.op(S, () => {
    const zijkant = `M0 0H${L - 560}${NEUS.map(([x, y]) => `L${x} ${y}`).join("")}H0Z`;
    p.v(
      zijkant,
      p.lin(
        0,
        0,
        0,
        348,
        [0, "#ffe27a"],
        [0.16, tint(GEEL, 0.14)],
        [0.5, GEEL],
        [0.8, tint(GEEL, -0.06)],
        [1, tint(GEEL, -0.26)],
      ),
      () => {
        p.p(blok(0, 0, L, 26), "#a8b2b8");
        p.p(
          blok(0, 246, L - 700, 62),
          p.lin(0, 246, 0, 308, [0, tint(BLAUW, 0.12)], [1, tint(BLAUW, -0.2)]),
        ).p(
          `M${L - 700} 246L${L - 420} 246Q${L - 520} 300 ${L - 700} 308Z`,
          tint(BLAUW, -0.05),
        );
        ramen(p, 0, KOPPEL - 60, [260]);
        ramen(p, KOPPEL + 70, L - 760, [KOPPEL + 270, L - 960]);
        // The window of the driver, along the slope of the nose
        p.p(
          `M${L - 640} 92H${L - 330}L${L - 210} 176Q${L - 200} 190 ${L - 226} 192H${L - 640}Z`,
          "#0f171e",
        );
        p.p(
          `M${L - 616} 104H${L - 350}L${L - 250} 178H${L - 616}Z`,
          p.lin(
            0,
            104,
            0,
            180,
            [0, "#b9d5e1"],
            [0.5, "#4f7689"],
            [1, "#274555"],
          ),
        );
        p.p(blok(0, 322, L, 30), "#2a3238");
        p.p(blok(KOPPEL - 22, 0, 44, 352), "#14181b");
      },
    );
  });
  // The nose: the windscreen lies back, below it the yellow front with the lamps
  const naarN =
    (van: number, tot: number): Plane =>
    (u, v) => {
      const i = Math.min(NEUS.length - 1.001, van + (v / 100) * (tot - van));
      const [a, b] = [NEUS[Math.floor(i)], NEUS[Math.floor(i) + 1]];
      const f = i - Math.floor(i);
      const [x, y] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      const s = inset(x, H - y);
      return r(
        x + 34 * (1 - ((u - 50) / 50) ** 2),
        s + ((B - 2 * s) * u) / 100,
        H - y,
      );
    };
  const N = naarN(0, NEUS.length - 1);
  // A patch of the nose from height v0 to v1, its sides at u0(v) and 100 - u0(v), following the curve
  const lap = (v0: number, v1: number, u0: number, u1 = u0): string => {
    const n = 12;
    const kant = Array.from(
      { length: n + 1 },
      (_, i) => [u0 + ((u1 - u0) * i) / n, v0 + ((v1 - v0) * i) / n] as Pt,
    );
    return `M${kant.map(([u, v]) => `${r1(u)} ${r1(v)}`).join("L")}Q50 ${v1} ${r1(100 - u1)} ${v1}L${[
      ...kant,
    ]
      .reverse()
      .map(([u, v]) => `${r1(100 - u)} ${r1(v)}`)
      .join("L")}Q50 ${v0} ${r1(u0)} ${v0}Z`;
  };
  p.op(N, () => {
    p.p(
      lap(0, 100, 0),
      p.lin(
        0,
        60,
        100,
        60,
        [0, tint(GEEL, 0.14)],
        [0.35, GEEL],
        [1, tint(GEEL, -0.36)],
      ),
      { stroke: GEEL, sw: 1 },
    );
    p.p(lap(20, 54, 13, 7), "#0f171e");
    p.p(
      lap(23, 51, 17, 11),
      p.lin(
        50,
        22,
        50,
        52,
        [0, "#d3e8f1"],
        [0.45, "#7ea6b8"],
        [0.5, "#547b8d"],
        [1, "#2c4a5a"],
      ),
    );
    p.p("M24 23H42L34 51H14Z", "#ffffff", { o: 0.2 });
    p.l("M52 51L32 36", "#0f171e", 1.8);
    p.p(lap(85, 100, 0), "#2a3238");
    p.p(lap(63, 80, 7, 9), "#171f25");
    for (const [a, b] of [
      [12, 32],
      [88, 68],
    ])
      p.p(`M${a} 65L${b} 66L${b} 73L${a + (b - a) * 0.2} 75Z`, "#fffbe6");
  });
  for (const u of [22, 78]) {
    const [x, y] = N(u, 69);
    p.gloed(x, y, 20, 13, "#fff7d0", 0.75);
  }
  // The pantograph up to the wire
  stang(
    p,
    r,
    [
      [1720, 145, 408],
      [1570, 145, 500],
      [1740, 145, 590],
    ],
    4.4,
    "#4a555c",
  );
  stang(
    p,
    r,
    [
      [1740, 60, 592],
      [1740, 230, 592],
    ],
    4,
    "#2c353a",
  );
});
const draad = teken("bovenleiding", (p) => {
  p.l(`M${at(r(-200, 145, 596))}L${at(r(L + 500, 145, 596))}`, "#59636a", 1.8);
  p.l(
    `M${at(r(-200, 145, 690))}Q${at(r(650, 145, 610))} ${at(r(1500, 145, 690))}Q${at(r(2400, 145, 610))} ${at(r(L + 500, 145, 690))}`,
    "#7d878e",
    1.6,
  );
  for (const x of [300, 1500]) {
    const [a, b] = [r(x, 520, 0), r(x, 520, 760)];
    p.l(`M${at(a)}L${at(b)}`, "#8d989f", r1(3 + x / 500)).l(
      `M${at(r(x, 520, 700))}L${at(r(x, 120, 690))}`,
      "#8d989f",
      2.4,
    );
  }
});
export const trein = () => (
  <g transform="translate(0 -11)">
    {baan()}
    {draad()}
    <Move kind="slow" dx={-44} dy={-9} once>
      {treinstel()}
    </Move>
  </g>
);
