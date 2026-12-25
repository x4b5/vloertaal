import type { JSX } from "react";
import { Move } from "../kit";
import { bovenop, kijk, maten, voor, zij, type Plek } from "./ruimte";
import {
  at,
  blok,
  plane,
  r1,
  rond,
  teken,
  tint,
  vak,
  type Plane,
  type Pt,
  type Teken,
} from "./teken";

/**
 * Vehicles in "Echt licht". `Auto` and `Bus` are blocks for other pictures too (a car on the lift, a van
 * being loaded): they are seen from their front corner, the front to the right, in the 120 box, with the wheels on y 104 and the middle at x 60.
 */

const GLAS = "#54798c";

/** It comes driving in on the intro card (docs/tekenstijl.md, "Beweging"). */
export const rijdt =
  (art: () => JSX.Element, kind: "from" | "slow", dx: number, dy = 0) =>
  () => (
    <Move kind={kind} dx={dx} dy={dy} once>
      {art()}
    </Move>
  );

/** The ground under the wheels in the side drawings: everything is measured up from here. */
export const GROND = 416;

/** A wheel on the near side: tyre, rim with spokes, hub. */
function wiel(p: Teken, x: number, y: number, r: number, spaken = 5): void {
  p.e(
    x,
    y,
    r,
    r,
    p.rad(
      x - r * 0.2,
      y - r * 0.3,
      r * 1.3,
      r * 1.3,
      [0, "#4a5259"],
      [0.7, "#23292e"],
      [1, "#101316"],
    ),
  );
  p.e(x, y, r * 0.66, r * 0.66, "#0f1214");
  p.e(
    x,
    y,
    r * 0.62,
    r * 0.62,
    p.lin(
      x - r * 0.4,
      y - r * 0.5,
      x + r * 0.4,
      y + r * 0.5,
      [0, "#f1f4f5"],
      [0.5, "#b4bec4"],
      [1, "#76828a"],
    ),
  );
  for (let i = 0; i < spaken; i++)
    p.p(
      `M${x - r * 0.13} ${y - r * 0.2}L${x - r * 0.2} ${y - r * 0.54}Q${x} ${y - r * 0.62} ${x + r * 0.2} ${y - r * 0.54}L${x + r * 0.13} ${y - r * 0.2}Z`,
      "#2a3137",
      {
        t: `rotate(${(360 / spaken) * (i + 0.5)} ${x} ${y})`,
        o: 0.85,
      },
    );
  p.e(x, y, r * 0.15, r * 0.15, "#dfe5e8").e(
    x,
    y,
    r * 0.08,
    r * 0.08,
    "#6a757c",
  );
}
/** The wheels: the tread behind the near face, as far as the arch shows it, so a tyre has its width. `kant` -1: the front is on the left. */
export function wielen(
  p: Teken,
  r: Plek,
  xs: number[],
  y: number,
  straal: number,
  spaken?: number,
  kant: 1 | -1 = 1,
): void {
  for (const x of xs) {
    const q = r.recht?.(x) ?? r;
    p.op(zij(q, GROND), () =>
      p.in(
        `M${x - 47} 387C${x - 50} 318 ${x + 50} 318 ${x + 47} 387H${x + 110 * kant}V440H${x - 60 * kant}V387${kant < 0 ? `H${x - 47}` : ""}Z`,
        () => {
          for (const [diep, c] of [
            [40, "#14181b"],
            [28, "#1a1f23"],
            [14, "#22282d"],
          ] as const)
            p.op(
              (u, v) => [u + diep * 0.62 * kant, v - diep * 0.12],
              () => p.e(x, y, straal, straal, c),
            );
        },
      ),
    );
    p.op(zij(q, GROND, 1), () => wiel(p, x, y, straal, spaken));
  }
}
const glas = (p: Teken, d: string, y0: number, y1: number): void => {
  p.p(
    d,
    p.lin(
      0,
      y0,
      0,
      y1,
      [0, "#d3e8f1"],
      [0.5, "#86adbf"],
      [0.52, "#6c97ab"],
      [1, GLAS],
    ),
  );
};
const kast = (p: Teken, kleur: string, y0: number, y1: number): string =>
  p.lin(
    0,
    y0,
    0,
    y1,
    [0, tint(kleur, 0.38)],
    [0.26, tint(kleur, 0.04)],
    [0.44, tint(kleur, 0.14)],
    [0.5, tint(kleur, -0.2)],
    [0.7, tint(kleur, -0.1)],
    [1, tint(kleur, -0.5)],
  );
/** The shadow under a thing with this footprint. */
export const schaduw = (p: Teken, r: Plek, l: number, b: number): void => {
  const [mx, my] = r(l / 2, b / 2, 0);
  p.grond(mx, my + 6, 226, 46, 0.5);
};
/** A strip across the body between two lines of the side drawing: the bonnet, the windscreen, the front. */
export function strook(
  r: Plek,
  b: number,
  inset: (x: number, z: number) => number,
  lijn: Pt[],
): string {
  const pt = ([x, y]: Pt, ver: boolean) => {
    const i = inset(x, GROND - y);
    return at(r(x, ver ? b - i : i, GROND - y));
  };
  return `M${lijn.map((q) => pt(q, false)).join("L")}L${[...lijn]
    .reverse()
    .map((q) => pt(q, true))
    .join("L")}Z`;
}
/** A curve of the side drawing as points. */
export function bocht(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 10): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const k = 1 - t;
    return [0, 1].map(
      (j) =>
        k * k * k * p0[j] +
        3 * k * k * t * p1[j] +
        3 * k * t * t * p2[j] +
        t * t * t * p3[j],
    ) as Pt;
  });
}

export const AUTO_B = 186;
/** The cabin leans in above the belt, the nose and the tail are rounded. */
export const autoInset = (x: number, z: number): number =>
  Math.max(0, z - 146) * 0.46 +
  (x > 396 ? ((x - 396) / 60) ** 2 * 26 : 0) +
  (x < 60 ? ((60 - x) / 40) ** 2 * 16 : 0);
/** The roof of the hatchback in its side drawing, from the back. */
export const autoDak = (): Pt[] => [
  ...bocht([116, 220], [134, 210], [172, 206], [206, 206]),
  ...bocht([206, 206], [232, 206], [250, 208], [264, 216]),
];
/** A car is about 4.3 m long, 1.8 wide and 1.5 high. */
export const autoMaat = (r: Plek): Plek => maten(r, { hoog: 0.76 });
export const autoKijk = (): Plek =>
  autoMaat(kijk(476, AUTO_B, 178, { hoek: 36, neer: 9, ver: 2600 }));
/** The near side of the hatchback, with its wheels and its mirror; `kant` -1: the front is on the left. */
export function autoZij(
  p: Teken,
  r: Plek,
  kleur: string,
  op?: (p: Teken) => void,
  kant: 1 | -1 = 1,
): void {
  const donker = tint(kleur, -0.55);
  p.op(zij(r, GROND, autoInset), () => {
    const d =
      "M30 386C22 372 20 346 22 326C22 306 26 286 40 276C64 268 92 236 116 220C134 210 172 206 206 206C232 206 250 208 264 216L326 262C366 264 408 272 434 286C450 296 456 318 456 344C456 366 454 380 446 386Z";
    p.v(d, kast(p, kleur, 206, 386), () => {
      p.p(
        "M20 290C120 276 340 274 460 298V310C340 288 120 290 20 304Z",
        tint(kleur, 0.5),
        { o: 0.5 },
      );
      p.p("M20 352H460V390H20Z", donker, { o: 0.5 });
      op?.(p);
      p.l(
        "M196 212V366M196 366H318C330 350 330 300 316 264M98 262C92 300 96 330 124 338",
        donker,
        2.2,
      );
    });
    p.p(
      "M78 268C98 244 118 226 134 220C152 214 180 213 206 213C234 213 248 216 260 224L312 266Z",
      "#1b2227",
    );
    glas(
      p,
      "M90 262C106 244 120 232 134 227C150 221 174 220 190 220V262Z",
      220,
      264,
    );
    glas(p, "M204 220C230 219 244 222 254 228L298 262H204Z", 220, 264);
    p.p(
      "M120 262L142 224H162L140 262ZM222 262L240 222L252 227L234 262Z",
      "#ffffff",
      { o: 0.2 },
    );
    p.p(blok(206, 288, 26, 7, 3), tint(kleur, -0.4)).p(
      blok(104, 288, 22, 7, 3),
      tint(kleur, -0.4),
    );
    p.p(
      "M24 300C36 296 44 300 46 308L44 328L22 330Z",
      p.lin(22, 0, 46, 0, [0, "#8e1712"], [1, "#d5312a"]),
    );
    for (const x of [118, 364])
      p.p(
        `M${x - 47} 387C${x - 50} 318 ${x + 50} 318 ${x + 47} 387Z`,
        "#0c0f11",
      );
  });
  wielen(p, r, [118, 364], 378, 38, undefined, kant);
  // The mirror stands out from the side
  p.op(zij(r, GROND, -10), () =>
    p
      .p("M296 250Q316 246 318 258V270H298Z", kast(p, kleur, 244, 276))
      .p("M312 250Q318 250 318 258V270H311Z", "#14181b"),
  );
}
/** Under the open bonnet: the dark bay with the engine, the battery and the tank for the washer. */
function motorruim(p: Teken, r: Plek): void {
  p.op(
    (u, v) => r(322 + 1.1 * v, 20 + 1.46 * u, 152 - 0.0022 * v * v),
    () => {
      p.p("M0 0H100L96 92H4Z", "#0f1316");
      p.p(
        blok(26, 14, 46, 58, 5),
        p.lin(26, 14, 72, 72, [0, "#c9d1d6"], [1, "#6b777f"]),
      ).l("M34 24H64M34 36H64M34 48H64M34 60H64", "#4a555c", 4);
      p.e(38, 78, 5, 6, "#f2c21c");
      p.p(blok(78, 12, 16, 34, 3), "#2f3a41")
        .p(blok(80, 15, 5, 7, 1), "#d5312a")
        .p(blok(88, 15, 5, 7, 1), "#2f78b4");
      p.p(blok(6, 44, 14, 32, 3), "#e8f0f3").p(blok(9, 40, 8, 8, 2), "#2f78b4");
    },
  );
}
/** A hatchback from its front corner; `op` is painted on the side. */
function auto(
  p: Teken,
  kleur: string,
  op?: (p: Teken) => void,
  dak?: (p: Teken, r: Plek) => void,
  los = false,
  open = false,
): void {
  const r = autoKijk();
  if (!los) schaduw(p, r, 476, AUTO_B);
  const inset = autoInset;
  p.p(
    strook(r, AUTO_B, () => 12, [
      [40, 372],
      [40, 398],
      [440, 398],
      [440, 372],
    ]),
    "#0c0f11",
  );
  p.p(
    `M${at(r(40, 12, 24))}L${at(r(440, 12, 24))}L${at(r(440, AUTO_B - 12, 24))}L${at(r(440, AUTO_B - 12, 60))}L${at(r(40, 12, 60))}Z`,
    "#0c0f11",
  );
  p.op(zij(r, GROND, AUTO_B - 30), () => p.e(364, 378, 38, 38, "#0d1012"));
  // Roof, windscreen, bonnet and front, from the back to us
  const dakrand = autoDak();
  const ruit: Pt[] = [
    [264, 216],
    [326, 262],
  ];
  const kap = bocht([326, 262], [366, 264], [408, 272], [434, 286]);
  const neus = bocht([434, 286], [450, 296], [456, 318], [456, 344]);
  neus.push([455, 366], [446, 386]);
  const [d0] = [r(200, 40, 210), 0];
  p.p(
    strook(r, AUTO_B, inset, dakrand),
    p.lin(
      d0[0],
      d0[1] - 26,
      d0[0] + 10,
      d0[1] + 12,
      [0, tint(kleur, 0.12)],
      [1, tint(kleur, 0.45)],
    ),
  );
  dak?.(p, r);
  const [k0, k1] = [r(330, 90, 154), r(440, 90, 126)];
  p.p(
    strook(r, AUTO_B, inset, kap),
    p.lin(
      k0[0],
      k0[1],
      k1[0],
      k1[1],
      [0, tint(kleur, 0.2)],
      [0.5, tint(kleur, 0.42)],
      [1, kleur],
    ),
  );
  if (open) motorruim(p, r);
  p.p(strook(r, AUTO_B, inset, ruit), "#171d21");
  // On the slope of the windscreen: (0..100 across, 0..100 down)
  const W: Plane = (u, v) => {
    const [x, z] = [264 + 0.62 * v, 200 - 0.46 * v];
    const i = inset(x, z);
    return r(x, i + ((AUTO_B - 2 * i) * u) / 100, z);
  };
  p.op(W, () => {
    p.p(
      "M6 5H94L97 95H3Z",
      p.lin(0, 5, 0, 95, [0, "#cfe5ee"], [0.5, "#7ea6b8"], [1, "#446577"]),
    );
    p.p(
      "M14 58C14 40 34 40 34 58V95H12ZM62 58C62 40 82 40 82 58V95H60Z",
      "#22313b",
      { o: 0.45 },
    );
    p.p("M20 5H44L30 95H4Z", "#ffffff", { o: 0.22 });
    p.p(blok(44, 6, 13, 13, 3), "#171d21").l(
      "M20 92L52 84M58 92L88 84",
      "#171d21",
      2,
    );
  });
  const N = (u: number, v: number): Pt => {
    // The front: u across (0..100), v along the curve of the nose (0..100)
    const i = Math.min(neus.length - 1.001, (v / 100) * (neus.length - 1));
    const [a, b2] = [neus[Math.floor(i)], neus[Math.floor(i) + 1]];
    const f = i - Math.floor(i);
    const [x, y] = [a[0] + (b2[0] - a[0]) * f, a[1] + (b2[1] - a[1]) * f];
    const s = inset(x, GROND - y);
    // The nose is round from left to right too
    return r(
      x + 12 * (1 - ((u - 50) / 50) ** 2),
      s + ((AUTO_B - 2 * s) * u) / 100,
      GROND - y,
    );
  };
  p.op(N, () => {
    p.p("M0 0Q50 0 100 0Z", tint(kleur, 0.35), {
      stroke: tint(kleur, 0.35),
      sw: 2,
    });
    const rand = "M0 0Q50 0 100 0V100Q50 100 0 100Z";
    p.v(
      rand,
      p.lin(
        0,
        40,
        100,
        40,
        [0, tint(kleur, 0.06)],
        [0.4, tint(kleur, -0.1)],
        [1, tint(kleur, -0.42)],
      ),
      () => {
        p.p("M0 0Q50 0 100 0V14Q50 14 0 14Z", tint(kleur, 0.35), { o: 0.6 });
        p.p("M27 22Q50 22 73 22L69 42Q50 42 31 42Z", "#14181b").l(
          "M29 29Q50 29 71 29M30 36Q50 36 70 36",
          "#6b777f",
          1.8,
        );
        p.p(blok(46, 24, 8, 13, 3), "#dfe5e8");
        p.p("M8 72Q50 70 92 72L88 92Q50 92 12 92Z", "#14181b");
        p.p(blok(33, 50, 34, 15, 2), "#f6c21c");
        if (!los) p.text(50, 62, 11, "V-LT-24", "#1b1b1b", {}, "middle");
        for (const [a, b2] of [
          [2, 24],
          [98, 76],
        ] as const) {
          const w = b2 - a;
          p.p(
            `M${a} 16Q${a + w * 0.6} 17 ${b2} 24L${b2 - w * 0.12} 42Q${a + w * 0.5} 42 ${a} 38Z`,
            p.lin(a, 16, b2, 42, [0, "#ffffff"], [1, "#a9bcc6"]),
            { stroke: "#3a444b", sw: 1.6 },
          );
          p.e(a + w * 0.52, 30, 5, 8, "#dbe7ed", {
            stroke: "#7d8c95",
            sw: 1.4,
          }).e(a + w * 0.5, 28, 2, 3, "#ffffff");
        }
        p.e(14, 80, 4, 5, "#e9eef0").e(86, 80, 4, 5, "#e9eef0");
      },
    );
  });
  autoZij(p, r, kleur, op);
}

export interface BusKleuren {
  /** Windows along the side (a minibus) instead of a closed cargo box. */
  ramen?: boolean;
  /** What is painted on the side. */
  op?: (p: Teken) => void;
  /** What stands on the roof. */
  dak?: (p: Teken, r: Plek) => void;
  /** What is painted on the bonnet: ambulance. */
  neus?: string;
}
const BUS_B = 184;
const BUS_H = 276;
/** A van from its front corner. */
function busje(
  p: Teken,
  kleur: string,
  { ramen, op, dak, neus: tekst }: BusKleuren = {},
): void {
  const r = maten(kijk(462, BUS_B, 224, { hoek: 36, neer: 8, ver: 2600 }), {
    hoog: 0.735,
  });
  schaduw(p, r, 462, BUS_B);
  const inset = (x: number, z: number) =>
    Math.max(0, z - 170) * 0.13 + (x > 410 ? ((x - 410) / 48) ** 2 * 18 : 0);
  const S = zij(r, GROND, inset);
  p.p(
    `M${at(r(40, 12, 22))}L${at(r(444, 12, 22))}L${at(r(444, BUS_B - 12, 22))}L${at(r(444, BUS_B - 12, 60))}L${at(r(40, 12, 60))}Z`,
    "#0c0f11",
  );
  p.op(zij(r, GROND, BUS_B - 30), () => p.e(372, 378, 38, 38, "#0d1012"));
  const boven: Pt[] = [
    [40, 142],
    [280, 142],
    ...bocht([280, 142], [302, 142], [314, 148], [322, 162], 5),
  ];
  const ruit: Pt[] = [
    [322, 162],
    [364, 240],
  ];
  const kap = bocht([364, 240], [396, 246], [424, 258], [440, 276]);
  const front = bocht([440, 276], [452, 290], [456, 314], [456, 342]);
  front.push([455, 366], [446, 388]);
  const a = r(160, 0, BUS_H);
  p.p(
    strook(r, BUS_B, inset, boven),
    p.lin(
      a[0],
      a[1] - 40,
      a[0] + 8,
      a[1] + 6,
      [0, tint(kleur, -0.05)],
      [1, tint(kleur, 0.4)],
    ),
  );
  dak?.(p, r);
  const [k0, k1] = [r(366, 100, 176), r(440, 100, 140)];
  p.p(
    strook(r, BUS_B, inset, kap),
    p.lin(
      k0[0],
      k0[1],
      k1[0],
      k1[1],
      [0, tint(kleur, 0.16)],
      [0.5, tint(kleur, 0.38)],
      [1, kleur],
    ),
  );
  p.p(strook(r, BUS_B, inset, ruit), "#171d21");
  p.op(
    (u, v) => {
      const [x, z] = [322 + 0.42 * v, 254 - 0.78 * v];
      const i = inset(x, z);
      return r(x, i + ((BUS_B - 2 * i) * u) / 100, z);
    },
    () => {
      p.p(
        "M5 5H95L97 94H3Z",
        p.lin(0, 5, 0, 94, [0, "#cfe5ee"], [0.5, "#7ea6b8"], [1, "#446577"]),
      );
      p.p(
        "M14 56C14 38 34 38 34 56V94H12ZM62 56C62 38 82 38 82 56V94H60Z",
        "#22313b",
        { o: 0.45 },
      );
      p.p("M22 5H46L32 94H8Z", "#ffffff", { o: 0.2 }).l(
        "M18 92L52 82M58 92L90 82",
        "#171d21",
        2.2,
      );
    },
  );
  if (tekst)
    p.op(
      (u, v) => r(372 + 0.62 * v, 14 + 1.72 * u, 175 - 0.34 * v),
      () => p.text(50, 78, 21, tekst, "#1f56a8", {}, "middle", 78),
    );
  p.op(
    (u, v) => {
      const i = Math.min(front.length - 1.001, (v / 100) * (front.length - 1));
      const [q, w] = [front[Math.floor(i)], front[Math.floor(i) + 1]];
      const f = i - Math.floor(i);
      const [x, y] = [q[0] + (w[0] - q[0]) * f, q[1] + (w[1] - q[1]) * f];
      const s = inset(x, GROND - y);
      return r(
        x + 10 * (1 - ((u - 50) / 50) ** 2),
        s + ((BUS_B - 2 * s) * u) / 100,
        GROND - y,
      );
    },
    () => {
      p.v(
        "M0 0Q50 0 100 0V100Q50 100 0 100Z",
        p.lin(
          0,
          40,
          100,
          40,
          [0, tint(kleur, 0.04)],
          [0.4, tint(kleur, -0.12)],
          [1, tint(kleur, -0.42)],
        ),
        () => {
          p.p("M27 12Q50 12 73 12L70 40Q50 40 30 40Z", "#14181b")
            .l("M29 21Q50 21 71 21M30 31Q50 31 70 31", "#6b777f", 1.8)
            .p(blok(45, 16, 10, 16, 4), "#dfe5e8");
          p.p("M0 68Q50 66 100 68V100Q50 100 0 100Z", "#20272c").p(
            "M20 76Q50 75 80 76L78 92Q50 92 22 92Z",
            "#0c0f11",
          );
          p.p(blok(33, 50, 34, 14, 2), "#f6c21c").text(
            50,
            61,
            11,
            "V-LT-24",
            "#1b1b1b",
            {},
            "middle",
          );
          for (const [c, d] of [
            [2, 25],
            [98, 75],
          ] as const) {
            const w = d - c;
            p.p(
              `M${c} 8Q${c + w * 0.6} 6 ${d} 12L${d - w * 0.1} 42Q${c + w * 0.5} 44 ${c} 40Z`,
              p.lin(c, 8, d, 42, [0, "#ffffff"], [1, "#a9bcc6"]),
              { stroke: "#3a444b", sw: 1.6 },
            );
            p.e(c + w * 0.5, 27, 5.5, 10, "#dbe7ed", {
              stroke: "#7d8c95",
              sw: 1.4,
            }).e(c + w * 0.48, 24, 2, 4, "#ffffff");
          }
        },
      );
    },
  );
  p.op(S, () => {
    const d =
      "M22 388V172C22 152 32 142 52 142H280C302 142 314 148 326 166L364 240C396 246 424 258 440 276C452 290 456 314 456 342C456 370 452 388 442 388Z";
    p.v(d, kast(p, kleur, 142, 390), () => {
      op?.(p);
      p.p("M20 354H460V390H20Z", "#1c2328", { o: 0.85 });
      p.l(
        "M246 150V354M136 150V354M246 354H350C360 330 356 280 344 244",
        tint(kleur, -0.5),
        2.2,
        { o: 0.8 },
      );
      p.l("M30 262H244", tint(kleur, -0.4), 2, { o: 0.5 });
    });
    if (ramen)
      for (const [x, w] of [
        [36, 90],
        [146, 90],
      ]) {
        p.p(blok(x, 164, w, 74, 8), "#1b2227");
        glas(p, blok(x + 5, 169, w - 10, 64, 6), 168, 234);
        p.p(
          `M${x + 30} 233L${x + 48} 169H${x + 62}L${x + 44} 233Z`,
          "#ffffff",
          { o: 0.18 },
        );
      }
    p.p("M256 164H304C312 166 316 170 320 178L352 244H256Z", "#1b2227");
    glas(p, "M262 170H303C308 172 311 176 314 182L342 238H262Z", 168, 240);
    p.p("M274 238L292 170H303L284 238Z", "#ffffff", { o: 0.2 });
    p.p(blok(258, 262, 26, 7, 3), "#2a3137").p(
      blok(216, 262, 24, 7, 3),
      "#2a3137",
    );
    p.p(
      blok(22, 262, 9, 58, 4),
      p.lin(22, 0, 31, 0, [0, "#96201a"], [1, "#e0453c"]),
    );
    for (const x of [108, 372])
      p.p(
        `M${x - 47} 389C${x - 50} 318 ${x + 50} 318 ${x + 47} 389Z`,
        "#0c0f11",
      );
  });
  wielen(p, r, [108, 372], 378, 38);
  p.op(zij(r, GROND, -14), () =>
    p
      .p(blok(322, 206, 24, 42, 7), "#20272c")
      .p(blok(326, 210, 9, 34, 4), "#3c464d"),
  );
  p.op(zij(r, GROND, BUS_B + 12), () =>
    p.p(blok(336, 206, 20, 40, 7), "#20272c"),
  );
}

const autos: Record<string, () => JSX.Element> = {};
export interface Plaats {
  kleur?: string;
  x?: number;
  y?: number;
  s?: number;
  /** The front to the left. */
  spiegel?: boolean;
}
const plaats = ({ x = 60, y = 104, s = 1, spiegel }: Plaats): string =>
  `translate(${r1(x - (spiegel ? -60 : 60) * s)} ${r1(y - 104 * s)}) scale(${spiegel ? -s : s} ${s})`;
/** A car in this colour; (x, y) is the ground under its middle, `s` its scale (1 = 113 wide, 66 high). */
export function Auto({ kleur = "#2f78b4", ...waar }: Plaats) {
  autos[kleur] ??= teken(`auto${kleur.slice(1)}`, (p) =>
    auto(p, kleur, undefined, undefined, true),
  );
  return <g transform={plaats(waar)}>{autos[kleur]()}</g>;
}
/** The red car with its bonnet up; the bonnet is apart, so that it can go up on the intro card. */
export const autoOpen = teken("autoOpen", (p) =>
  auto(p, "#b92a21", undefined, undefined, false, true),
);
/** The lining of the open bonnet: from its hinge under the windscreen up and forward. */
const kapVlak =
  (r: Plek): Plane =>
  (u, v) =>
    r(
      330 + 0.62 * v - 0.0012 * v * v,
      14 + ((AUTO_B - 28) * u) / 100 + (50 - u) * 0.0016 * v,
      152 + 1.12 * v,
    );
/** The rod that holds the bonnet up. */
export const steun = teken("motorkapsteun", (p) => {
  const r = autoKijk();
  p.l(`M${at(r(420, 150, 128))}L${at(kapVlak(r)(84, 78))}`, "#8d989f", 5);
});
export const motorkap = teken("motorkap", (p) => {
  const r = autoKijk();
  const K = kapVlak(r);
  p.op(K, () => {
    p.p(
      "M0 0H100V94Q98 104 88 105Q50 110 12 105Q2 104 0 94Z",
      p.lin(0, 0, 0, 104, [0, "#e2574c"], [1, "#f2857b"]),
    );
    p.p(
      "M4 3H96V91Q95 99 86 100Q50 104 14 100Q5 99 4 91Z",
      p.lin(0, 0, 100, 100, [0, "#a5251d"], [1, "#6d120d"]),
    );
    p.p("M14 10H44V84L18 88ZM56 10H86L82 88L56 84Z", "#570d09", { o: 0.75 });
  });
});
const bussen: Record<string, () => JSX.Element> = {};
/** A van in this colour, placed as `Auto`. */
export function Bus({
  kleur = "#eef2f4",
  ramen = false,
  ...waar
}: Plaats & { ramen?: boolean }) {
  const key = `${kleur}${ramen}`;
  bussen[key] ??= teken(`bus${kleur.slice(1)}${ramen ? "r" : ""}`, (p) =>
    busje(p, kleur, { ramen }),
  );
  return <g transform={plaats(waar)}>{bussen[key]()}</g>;
}

/** A blue light bar across the roof, from `x` to `x + l`, at height `z`. */
function zwaailicht(
  p: Teken,
  r: Plek,
  x: number,
  l: number,
  y0: number,
  y1: number,
  z: number,
): void {
  const [mx, my] = r(x + l / 2, (y0 + y1) / 2, z + 10);
  p.gloed(mx, my - 6, 92, 44, "#49a8ff", 0.6);
  const hoog = 20;
  p.op(bovenop(r, z), () =>
    p.p(blok(x - 3, y0 - 3, l + 6, y1 - y0 + 6, 3), "#22292e"),
  );
  p.op(bovenop(r, z + hoog), () => p.p(blok(x, y0, l, y1 - y0, 4), "#9dd2ff"));
  p.op(zij(r, z + hoog, y0), () =>
    p.p(
      blok(x, 0, l, hoog, 2),
      p.lin(0, 0, 0, hoog, [0, "#6db7fb"], [0.5, "#2478dc"], [1, "#0f4596"]),
    ),
  );
  p.op(voor(r, z + hoog, x + l), () =>
    p.p(
      blok(y0, 0, y1 - y0, hoog, 2),
      p.lin(0, 0, 0, hoog, [0, "#4a9ef2"], [0.5, "#1c63c4"], [1, "#0c3a80"]),
    ),
  );
}
/** The slanted blue and red stripes of the emergency services, between two heights of the side drawing. */
function strepen(p: Teken, y0: number, y1: number, stap: number): void {
  const s = (y1 - y0) * 0.55;
  for (let x = -40; x < 480; x += stap)
    p.p(
      `M${x} ${y1}L${x + s} ${y0}H${x + s + stap * 0.42}L${x + stap * 0.42} ${y1}Z`,
      "#1f56a8",
    ).p(
      `M${x + stap * 0.46} ${y1}L${x + s + stap * 0.46} ${y0}H${x + s + stap * 0.7}L${x + stap * 0.7} ${y1}Z`,
      "#d8352b",
    );
}

/** The police car: white with the blue and red slanted stripes. */
const politieauto = teken("politie", (p) => {
  auto(
    p,
    "#eef1f3",
    (q) => {
      strepen(q, 304, 350, 46);
      q.text(277, 299, 19, "POLITIE", "#1f56a8", {}, "middle", 76);
    },
    (q, r) => zwaailicht(q, r, 184, 26, 46, AUTO_B - 46, 208),
  );
});
export const politie = rijdt(politieauto, "from", -40, -5);

/** The Dutch ambulance: yellow, with the blue and red stripes and the star. */
const ziekenauto = teken("ambulance", (p) => {
  busje(p, "#f5c518", {
    dak: (q, r) => zwaailicht(q, r, 250, 30, 26, BUS_B - 26, BUS_H - 2),
    neus: "AMBULANCE",
    op: (q) => {
      strepen(q, 292, 352, 52);
      for (const a of [0, 60, 120])
        q.p(blok(80, 168, 24, 84, 2), "#1f56a8", { t: `rotate(${a} 92 210)` });
      q.l(
        "M92 182V238M92 192C80 197 104 206 92 210C80 215 104 223 92 228",
        "#ffffff",
        4,
      );
      q.text(192, 254, 21, "AMBULANCE", "#1f56a8", {}, "middle", 100);
    },
  });
});
export const ambulance = rijdt(ziekenauto, "from", -40, -5);
export const personenbusje = rijdt(
  teken("minibus", (p) => busje(p, "#2a8fd0", { ramen: true })),
  "from",
  -40,
  -5,
);
export const bestelbus = rijdt(
  teken("bestelbus", (p) =>
    busje(p, "#eef2f4", { op: (q) => q.p("M20 210H470V226H20Z", "#f2781c") }),
  ),
  "from",
  -40,
  -5,
);

export const VRACHT_B = 190;
/** A truck of two axles behind is about 9 m long, 2.55 wide and 3.7 high: its box is longer than its drawing, and lower. */
const LANG = 1.4;
const LAAG = 0.81;
export const VRACHT_LANGER = 300 * (LANG - 1);
export const vrachtMaat = (r: Plek): Plek =>
  maten(r, { hoog: LAAG, van: 14, tot: 314, lang: LANG });
/** On the side of the box: what keeps its own shape there (a logo), about (x, y). */
const recht = (p: Teken, x: number, y: number, draw: () => void): void => {
  p.op((u, v) => [x + (u - x) / LANG, y + (v - y) / LAAG], draw);
};
interface Laadbak {
  /** The colour of the closed box. */
  bak?: string;
  /** On the roof of the box and the cab. */
  dak?: (p: Teken, r: Plek) => void;
  /** Something else than a closed box behind the cab. */
  opbouw?: (p: Teken, r: Plek) => void;
  /** The curtains are drawn, a lamp burns behind them. */
  gordijn?: boolean;
}
/** The near side of the truck: the cab and, with `kist`, its closed box. */
export function vrachtZij(
  p: Teken,
  r: Plek,
  cabine: string,
  bak: string,
  kist = true,
  op?: (p: Teken) => void,
): void {
  p.op(zij(r, GROND), () => {
    p.v(
      "M326 374V136C326 124 332 118 344 116C376 112 404 112 420 124L442 206L456 296V374Z",
      kast(p, cabine, 112, 376),
      () => {
        p.l(
          "M334 150V336M334 336H396C410 330 412 280 408 222",
          tint(cabine, -0.5),
          2.4,
        );
        p.p("M326 320H460V380H326Z", "#1c2328", { o: 0.85 });
      },
    );
    p.p("M342 150H408L426 234H342Z", "#1b2227");
    glas(p, "M348 156H403L418 228H348Z", 154, 230);
    p.p("M362 228L380 156H394L376 228Z", "#ffffff", { o: 0.2 });
    p.p(blok(350, 254, 28, 8, 3), "#22292e");
    if (kist) {
      p.v(
        blok(14, 92, 300, 250, 3),
        p.lin(
          0,
          92,
          0,
          342,
          [0, tint(bak, 0.7)],
          [0.2, tint(bak, 0.25)],
          [0.75, tint(bak, -0.06)],
          [1, tint(bak, -0.26)],
        ),
        () => {
          for (let x = 60; x < 310; x += 50)
            p.l(`M${x} 100V336`, tint(bak, -0.22), 2, { o: 0.7 });
          op?.(p);
        },
      );
      p.p(blok(14, 92, 300, 8, 2), "#8d989f").p(
        blok(14, 334, 300, 9, 2),
        "#8d989f",
      );
    }
    p.p(blok(18, 344, 22, 14, 3), "#c8342b");
    p.p(
      blok(214, 346, 88, 40, 4),
      p.lin(0, 346, 0, 386, [0, "#aab4bb"], [1, "#5b666e"]),
    );
    for (const x of [78, 160, 386])
      p.p(
        `M${x - 43} 376C${x - 46} 318 ${x + 46} 318 ${x + 43} 376Z`,
        "#0c0f11",
      );
  });
}
/** A truck with a closed box, from its front corner; `op` is what is on the box, `kop` what is on its front. */
export function vrachtauto(
  p: Teken,
  cabine: string,
  op?: (p: Teken) => void,
  kop?: (p: Teken, r: Plek) => void,
  { bak = "#e6ebee", dak, opbouw, gordijn }: Laadbak = {},
): void {
  const B = VRACHT_B;
  const H = 324;
  const r = vrachtMaat(
    kijk(462 + VRACHT_LANGER, B, 278, { hoek: 36, neer: 7, ver: 2800 }),
  );
  schaduw(p, r, 462, B);
  p.p(
    `M${at(r(22, 14, 26))}L${at(r(446, 14, 26))}L${at(r(446, B - 14, 26))}L${at(r(446, B - 14, 80))}L${at(r(22, 14, 80))}Z`,
    "#0c0f11",
  );
  p.op(zij(r, GROND, B - 34), () => p.e(386, 376, 40, 40, "#0d1012"));
  p.op(zij(r, GROND, 6), () =>
    p.p(
      "M22 340H440V368H22Z",
      p.lin(0, 340, 0, 368, [0, "#3f484f"], [1, "#15191c"]),
    ),
  );
  // The box: top, front, side
  if (!opbouw) {
    p.op(bovenop(r, H), () => p.p(blok(14, 0, 300, B, 3), tint(bak, 0.6)));
    p.op(voor(r, GROND, 314), () =>
      p.p(
        blok(0, 92, B, 250, 3),
        p.lin(0, 0, B, 0, [0, tint(bak, -0.16)], [1, tint(bak, -0.36)]),
      ),
    );
  }
  kop?.(p, r);
  // The cab: roof, windscreen, front
  const vooraan = (y: number) =>
    442 +
    14 * Math.min(1, Math.max(0, y - 206) / 90) -
    (y < 206 ? ((206 - y) / 90) * 24 : 0);
  p.p(
    strook(r, B, () => 4, [
      [326, 130],
      [344, 116],
      [408, 114],
      [420, 124],
    ]),
    tint(cabine, 0.28),
  );
  const F: Plane = (u, v) =>
    r(vooraan(v) + 5 * (1 - ((u - B / 2) / (B / 2)) ** 2), u, GROND - v);
  p.op(F, () => {
    p.p(
      `M0 124Q${B / 2} 122 ${B} 124L${B} 206V300V384Q${B / 2} 384 0 384V206Z`,
      p.lin(
        0,
        0,
        B,
        0,
        [0, tint(cabine, 0.04)],
        [0.4, tint(cabine, -0.1)],
        [1, tint(cabine, -0.42)],
      ),
    );
    p.p(
      `M14 142Q${B / 2} 140 ${B - 14} 142L${B - 8} 234Q${B / 2} 236 8 234Z`,
      "#171d21",
    );
    p.p(
      `M19 148Q${B / 2} 146 ${B - 19} 148L${B - 14} 228Q${B / 2} 230 14 228Z`,
      p.lin(0, 146, 0, 230, [0, "#cfe5ee"], [0.5, "#7ea6b8"], [1, "#446577"]),
    );
    p.p(
      "M34 200C34 184 62 184 62 200V228H28ZM126 200C126 184 154 184 154 200V228H120Z",
      "#22313b",
      { o: 0.45 },
    ).p("M46 147H84L62 229H24Z", "#ffffff", { o: 0.2 });
    if (gordijn)
      p.p(
        `M19 148Q${B / 2} 146 ${B - 19} 148L${B - 14} 228Q${B / 2} 230 14 228Z`,
        p.lin(0, 146, 0, 230, [0, "#8a6bb0"], [1, "#5d4384"]),
      ).l(
        "M34 150L30 226M52 149L49 227M70 149L69 228M95 149V228M120 149L121 228M138 149L141 227M156 150L160 226",
        "#46306a",
        3,
      );
    p.l("M34 226L92 214M104 226L160 214", "#171d21", 2.4);
    // The sun visor over the windscreen
    p.p(
      `M10 136Q${B / 2} 132 ${B - 10} 136L${B - 14} 156Q${B / 2} 153 14 156Z`,
      "#20272c",
      { o: 0.92 },
    );
    p.p(
      `M20 246Q${B / 2} 244 ${B - 20} 246L${B - 30} 316Q${B / 2} 318 30 316Z`,
      "#14181b",
    )
      .l(
        "M26 258H164M28 270H162M30 282H160M32 294H158M34 306H156",
        "#59656d",
        2.2,
      )
      .p(blok(82, 250, 26, 11, 3), "#dfe5e8");
    p.p(`M0 322Q${B / 2} 322 ${B} 322V386Q${B / 2} 386 0 386Z`, "#20272c")
      .p(blok(66, 346, 58, 18, 2), "#f6c21c")
      .text(95, 360, 13, "24-VLT-2", "#1b1b1b", {}, "middle", 50);
    for (const x of [6, B - 46])
      p.p(
        blok(x, 304, 40, 26, 6),
        p.lin(x, 304, x + 40, 330, [0, "#ffffff"], [1, "#a9bcc6"]),
        { stroke: "#3a444b", sw: 2 },
      ).e(x + 20, 317, 9, 9, "#eef5f8", { stroke: "#7d8c95", sw: 1.6 });
  });
  dak?.(p, r);
  // The near side of the cab and of the box
  vrachtZij(p, r, cabine, bak, !opbouw, op);
  wielen(p, r, [78, 160, 386], 376, 40, 8);
  if (gordijn)
    p.op(zij(r, GROND), () => {
      p.p(
        "M348 156H403L418 228H348Z",
        p.lin(348, 156, 410, 228, [0, "#ffe9a8"], [1, "#f0b84a"]),
      );
      p.p(
        "M374 156H403L418 228H376Z",
        p.lin(374, 0, 416, 0, [0, "#8a6bb0"], [1, "#5d4384"]),
      ).l("M384 158L387 226M394 158L401 226", "#46306a", 3);
    });
  p.op(zij(r, GROND, -14), () => p.p(blok(426, 152, 22, 56, 6), "#20272c"));
  opbouw?.(p, r);
  p.op(zij(r, GROND, B + 12), () => p.p(blok(430, 152, 20, 52, 6), "#20272c"));
}
export const vrachtwagen = rijdt(
  teken("vrachtwagen", (p) =>
    vrachtauto(p, "#b92a21", (q) =>
      q.p("M14 214H314V232H14Z", "#2f78b4").p("M14 236H314V242H14Z", "#b92a21"),
    ),
  ),
  "slow",
  -44,
  -5,
);
const vlok = (p: Teken, x: number, y: number, r: number): void => {
  for (let a = 0; a < 180; a += 60)
    p.l(
      `M${x} ${y - r}V${y + r}M${x - r * 0.3} ${y - r * 0.85}L${x} ${y - r * 0.55}L${x + r * 0.3} ${y - r * 0.85}M${x - r * 0.3} ${y + r * 0.85}L${x} ${y + r * 0.55}L${x + r * 0.3} ${y + r * 0.85}`,
      "#2a8fd0",
      8,
      {
        t: `rotate(${a} ${x} ${y})`,
      },
    );
};
/** The refrigerated truck: a snowflake on the box, the cooling unit on its front, above the cab. */
export const koelwagen = teken("koelwagen", (p) =>
  vrachtauto(
    p,
    "#2f78b4",
    (q) => recht(q, 162, 214, () => vlok(q, 162, 214, 66)),
    (q, r) => {
      q.op(bovenop(r, 318), () => q.p(blok(314, 26, 34, 138, 3), "#ffffff"));
      q.op(voor(r, GROND, 348), () => {
        q.p(
          blok(26, 98, 138, 40, 4),
          q.lin(26, 0, 164, 0, [0, "#e6ebee"], [1, "#a8b3ba"]),
        );
        q.l("M38 108H152M38 117H152", "#5b666e", 4);
      });
      q.op(zij(r, GROND, 26), () => q.p(blok(314, 98, 34, 40, 2), "#eef2f4"));
    },
  ),
);

/** The refrigerated truck as a block, placed as `Auto`. */
export const Koelauto = (waar: Plaats) => (
  <g transform={plaats(waar)}>{koelwagen()}</g>
);

/** The fire engine: roller shutters along the side, the yellow band, the ladder and the blue lights on top. */
export const brandweer = rijdt(
  teken("brandweer", (p) =>
    vrachtauto(
      p,
      "#bb231a",
      (q) => {
        for (const x of [28, 124, 220]) {
          q.p(blok(x, 116, 86, 142, 5), "#7e8a92").p(
            blok(x + 4, 120, 78, 134, 3),
            q.lin(
              0,
              120,
              0,
              254,
              [0, "#f4f7f8"],
              [0.5, "#c5ced4"],
              [1, "#939ea6"],
            ),
          );
          for (let y = 132; y < 250; y += 12)
            q.l(`M${x + 4} ${y}H${x + 82}`, "#8b979f", 1.8, { o: 0.8 });
          q.p(blok(x + 32, 238, 22, 7, 2), "#39434a");
        }
        q.p("M14 272H314V298H14Z", "#f6d21c").p(
          "M14 304H314V312H14Z",
          "#ffffff",
        );
      },
      undefined,
      {
        bak: "#bb231a",
        dak: (q, r) => {
          zwaailicht(q, r, 352, 26, 20, 170, 304);
          q.op(zij(r, 352, 40), () => {
            q.l("M20 6H306M20 24H306", "#dfe6ea", 6);
            for (let x = 34; x < 304; x += 24) q.l(`M${x} 6V24`, "#aab5bc", 4);
          });
        },
      },
    ),
  ),
  "from",
  -40,
  -5,
);

/** The bin lorry: a green body with the loading hopper at the back and an orange beacon. */
const vuilnisauto = teken("vuilniswagen", (p) =>
  vrachtauto(
    p,
    "#e8edf0",
    (q) => {
      q.p("M14 268H314V286H14Z", "#f6d21c");
      q.p("M14 92H66L46 342H14Z", "#2b343a").p(
        "M14 130H58L42 330H14Z",
        q.lin(14, 0, 58, 0, [0, "#0f1316"], [1, "#3a454c"]),
      );
      recht(q, 200, 192, () => {
        q.p(blok(158, 150, 84, 84, 6), "#ffffff", { o: 0.92 });
        // Three arrows round: waste that is used again
        for (const a of [0, 120, 240])
          q.p("M-10 -32H12V-40L30 -26L12 -12V-20H-10Z", "#2f8a4a", {
            t: `translate(200 192) rotate(${a})`,
          });
      });
    },
    undefined,
    {
      bak: "#3c9a57",
      dak: (q, r) => {
        const [x, y] = r(372, 60, 306);
        q.gloed(x, y - 14, 46, 32, "#ffb03a", 0.65);
        q.p(
          `M${x - 15} ${y}V${y - 14}Q${x - 14} ${y - 27} ${x} ${y - 27}Q${x + 14} ${y - 27} ${x + 15} ${y - 14}V${y}Z`,
          q.lin(
            x - 14,
            0,
            x + 14,
            0,
            [0, "#ffc062"],
            [0.5, "#f58a1a"],
            [1, "#b85a06"],
          ),
        );
      },
    },
  ),
);
export const vuilniswagen = rijdt(vuilnisauto, "slow", -40, -5);
export const Vuilnisauto = (waar: Plaats) => (
  <g transform={plaats(waar)}>{vuilnisauto()}</g>
);

/** The drum is drawn flat, over the frame from x 14 to 314: this puts it there. */
const trommel = (r: Plek): Plane => {
  const [a, b, c] = [r(24, 95, 88), r(314, 95, 88), r(24, 95, 330)];
  return (u, v) => {
    const [i, j] = [(u - 30) / 262, (326 - v) / 250];
    return [
      a[0] + (b[0] - a[0]) * i + (c[0] - a[0]) * j,
      a[1] + (b[1] - a[1]) * i + (c[1] - a[1]) * j,
    ];
  };
};
/** The concrete mixer: the drum with its spiral stripes lies tilted on the truck. */
const mixer = teken("betonmixer", (p) =>
  vrachtauto(p, "#2f78b4", undefined, undefined, {
    opbouw: (q, r) =>
      q.op(trommel(r), () => {
        const d =
          "M34 176C28 152 40 120 66 112L226 78C262 74 296 112 298 164C300 214 280 262 244 262L78 238C52 232 38 204 34 176Z";
        q.p(
          "M52 330L82 232H104L92 330ZM216 330L232 254H262L268 330Z",
          q.lin(0, 230, 0, 330, [0, "#5b676f"], [1, "#262e33"]),
        );
        q.v(
          d,
          q.lin(
            150,
            84,
            176,
            262,
            [0, "#ffb964"],
            [0.35, "#f0862a"],
            [0.75, "#c75f10"],
            [1, "#7c3705"],
          ),
          () => {
            for (const x of [40, 116, 192, 268])
              q.p(
                `M${x} 60C${x + 46} 120 ${x + 46} 200 ${x - 6} 280H${x + 24}C${x + 80} 200 ${x + 78} 120 ${x + 32} 60Z`,
                q.lin(
                  0,
                  80,
                  0,
                  270,
                  [0, "#ffffff"],
                  [0.6, "#e8e2d8"],
                  [1, "#a59b8c"],
                ),
              );
            q.gloed(160, 120, 120, 18, "#ffffff", 0.5, "rotate(-11 160 120)");
          },
        );
        q.e(
          44,
          178,
          15,
          48,
          q.lin(30, 0, 58, 0, [0, "#4a555c"], [1, "#14181b"]),
          { t: "rotate(-8 44 178)" },
        );
        q.p(
          "M40 214L18 296L34 300L62 226Z",
          q.lin(18, 0, 60, 0, [0, "#9aa6ad"], [1, "#4c575e"]),
        );
      }),
  }),
);
export const Betonmixer = (waar: Plaats) => (
  <g transform={plaats(waar)}>{mixer()}</g>
);

/** The city bus, line 12 to the station; its doors are on the right, as here. */
const stadsbus = teken("stadsbus", (p) => {
  p.grond(256, 384, 226, 24, 0.45);

  p.g("translate(472 8) scale(-.97 .97)", () => {
    const S = plane([138, 142], [466, 200], [466, 338], [138, 392]);
    const F = plane([18, 164], [138, 142], [138, 392], [18, 366]);
    // underside
    p.p(
      `M${at(S(0, 0.93))}L${at(S(1, 0.93))}L${at(S(1, 1.02))}L${at(S(0, 1.0))}Z`,
      "#15191d",
    );
    // side
    p.p(
      vak(S, 0, 0, 1, 0.95, 0.012, 0.03),
      p.lin(
        0,
        96,
        0,
        390,
        [0, "#c9463a"],
        [0.3, "#b8352a"],
        [0.42, "#cf5448"],
        [0.48, "#ab2c22"],
        [1, "#74190f"],
      ),
    );
    p.p(
      vak(S, 0, 0, 1, 0.05),
      p.lin(138, 0, 466, 0, [0, "#dd7a6d"], [1, "#bd4d41"]),
    );
    // window band
    p.p(vak(S, 0.015, 0.13, 0.985, 0.52, 0.01, 0.02), "#1b2329");
    const gl = (d: string) =>
      p.p(
        d,
        p.lin(
          180,
          110,
          300,
          330,
          [0, "#a9cddd"],
          [0.45, "#5f8ba2"],
          [0.46, "#4b768d"],
          [1, "#2f5468"],
        ),
      );
    for (const [a, b] of [
      [0.155, 0.31],
      [0.325, 0.48],
      [0.655, 0.81],
      [0.825, 0.965],
    ]) {
      gl(vak(S, a, 0.165, b, 0.5, 0.008, 0.02));
      p.p(vak(S, a, 0.165, b, 0.24), "#d4ecf5", { o: 0.25 });
    }
    // heads inside
    for (const u of [0.2, 0.265, 0.4, 0.7, 0.76, 0.88]) {
      p.p(rond(S, u, 0.4, 0.02, 0.05), "#22313b", { o: 0.75 }).p(
        vak(S, u - 0.03, 0.45, u + 0.03, 0.5, 0.01, 0.02),
        "#22313b",
        { o: 0.75 },
      );
    }
    // doors
    for (const [a, b] of [
      [0.03, 0.145],
      [0.495, 0.64],
    ]) {
      p.p(vak(S, a, 0.13, b, 0.93, 0.005, 0.01), "#20282e");
      const m = (a + b) / 2;
      for (const [c, d] of [
        [a + 0.008, m - 0.004],
        [m + 0.004, b - 0.008],
      ]) {
        gl(vak(S, c, 0.17, d, 0.86, 0.005, 0.012));
        p.l(
          `M${at(S(d - 0.008, 0.5))}L${at(S(d - 0.008, 0.66))}`,
          "#e8b72c",
          2.4,
        );
      }
    }
    // stripe
    for (const [a, b] of [
      [0.147, 0.493],
      [0.642, 0.99],
    ])
      p.p(vak(S, a, 0.57, b, 0.6), "#f3ece2");
    p.l(
      `M${at(S(0.16, 0.72))}L${at(S(0.49, 0.72))}M${at(S(0.66, 0.72))}L${at(S(0.98, 0.72))}`,
      "#7f1d15",
      1.6,
    );
    // wheels
    for (const u of [0.25, 0.8]) {
      const ru = 0.05,
        rv = 0.14,
        cv = 0.9;
      p.p(
        rond(S, u, cv, ru * 1.22, rv * 1.2, 30, Math.PI, 2 * Math.PI),
        "#14181b",
      );
      p.p(
        rond(S, u, cv, ru, rv),
        p.lin(0, 320, 0, 410, [0, "#3a4147"], [1, "#14171a"]),
      );
      p.p(rond(S, u, cv, ru * 0.62, rv * 0.62), "#8d979e").p(
        rond(S, u, cv, ru * 0.52, rv * 0.52),
        p.lin(0, 340, 0, 390, [0, "#dfe5e8"], [1, "#8c969d"]),
      );
      p.p(rond(S, u, cv, ru * 0.2, rv * 0.2), "#4d565d");
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        p.p(
          rond(
            S,
            u + ru * 0.36 * Math.cos(a),
            cv + rv * 0.36 * Math.sin(a),
            ru * 0.055,
            rv * 0.055,
            8,
          ),
          "#4d565d",
        );
      }
    }
    // front
    p.p(
      vak(F, 0, 0, 1, 0.96, 0.07, 0.035),
      p.lin(18, 0, 138, 0, [0, "#8f2219"], [0.3, "#b8352a"], [1, "#c44136"]),
    );
    p.p(vak(F, 0.05, 0.135, 0.95, 0.6, 0.06, 0.03), "#182026");
    p.p(
      vak(F, 0.08, 0.15, 0.92, 0.585, 0.05, 0.025),
      p.lin(
        50,
        130,
        170,
        290,
        [0, "#cfe6ef"],
        [0.42, "#8db4c6"],
        [0.43, "#6d99ae"],
        [1, "#38596a"],
      ),
    );
    // driver & wheel behind glass
    p.in(vak(F, 0.08, 0.15, 0.92, 0.585, 0.05, 0.025), () => {
      p.p(rond(F, 0.33, 0.345, 0.075, 0.042), "#2b3a44", { o: 0.8 }).p(
        vak(F, 0.16, 0.395, 0.48, 0.6, 0.08, 0.04),
        "#2b3a44",
        { o: 0.8 },
      );
      p.p(
        `M${at(F(0.1, 0.15))}L${at(F(0.36, 0.15))}L${at(F(0.14, 0.58))}L${at(F(0.08, 0.58))}Z`,
        "#fff",
        { o: 0.28 },
      );
    });
    p.l(
      `M${at(F(0.2, 0.58))}L${at(F(0.46, 0.33))}M${at(F(0.55, 0.585))}L${at(F(0.82, 0.36))}`,
      "#10151a",
      2.6,
    );
    // destination sign
    p.p(vak(F, 0.1, 0.035, 0.9, 0.12, 0.03, 0.015), "#12171b");
    const a = "#ffb52e";
    const [bx, by] = F(0.9, 0.08);
    const [cx, cy] = F(0.1, 0.08);
    p.g(`matrix(${(cx - bx) / 100} ${(cy - by) / 100} 0 1 ${bx} ${by})`, () =>
      p
        .text(4, 7, 19, "12", a, {}, "start")
        .text(34, 6, 16, "Station", a, {}, "start", 62),
    );
    // lower front
    p.p(vak(F, 0, 0.84, 1, 0.965, 0.05, 0.03), "#2a3137");
    p.p(vak(F, 0.3, 0.66, 0.7, 0.69, 0.02, 0.01), "#f3ece2", { o: 0.0 });
    for (const [u, v] of [
      [0.05, 0.3],
      [0.7, 0.95],
    ]) {
      p.p(vak(F, u, 0.7, v, 0.8, 0.05, 0.03), "#20272c")
        .p(rond(F, (u + v) / 2 - 0.045, 0.75, 0.06, 0.034), "#fdf6d8")
        .p(rond(F, (u + v) / 2 + 0.07, 0.75, 0.036, 0.024), "#f0a33a");
    }
    p.p(vak(F, 0.36, 0.865, 0.64, 0.925, 0.02, 0.01), "#f2c62f");
    // mirrors
    p.l(`M${at(F(1, 0.1))}C150 150 158 156 158 166`, "#1a2025", 4.4).p(
      "M151 164Q163 160 165 169V198Q164 205 156 205Q149 205 149 198Z",
      "#1f262b",
    );
    p.l(`M${at(F(0.02, 0.1))}C12 170 7 175 7 183`, "#1a2025", 4).p(
      "M0 182Q11 178 14 186V212Q13 218 6 218Q-1 218 -1 212Z",
      "#1f262b",
    );
    // roof unit
    p.p(
      `M${at(S(0.3, 0))}L${at(S(0.34, -0.05))}L${at(S(0.78, -0.05))}L${at(S(0.82, 0))}Z`,
      "#d9dee1",
    ).p(
      `M${at(S(0.3, 0))}L${at(S(0.315, -0.02))}L${at(S(0.808, -0.02))}L${at(S(0.82, 0))}Z`,
      "#a9b1b7",
    );
  });
});
export const bus = rijdt(stadsbus, "slow", -40, -8);
