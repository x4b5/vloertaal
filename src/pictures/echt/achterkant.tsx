import { Arrow, Move, PAL } from "../kit";
import { Uitsnede } from "./gezicht";
import { bovenop, kijk, maten, voor, zij, type Plek } from "./ruimte";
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
import {
  AUTO_B,
  autoDak,
  autoInset,
  autoMaat,
  autoZij,
  bocht,
  GROND,
  schaduw,
  strook,
  VRACHT_B,
  VRACHT_LANGER,
  vrachtZij,
  wielen,
} from "./voertuigen";

/**
 * Vehicles from their back corner: the back to the right. `x` still runs from the back to the front of
 * the vehicle; what stands behind it has an `x` below 0.
 */
const om =
  (r: Plek, l: number): Plek =>
  (x, y, z) =>
    r(l - x, y, z);

interface Achter {
  /** The lamps burn. */
  licht?: boolean;
  /** The number plate: how much bigger than real. */
  plaat?: number;
}
/** The hatchback from its back corner, in the space of `r`. */
function autoAchter(
  p: Teken,
  r: Plek,
  kleur: string,
  { licht, plaat = 1 }: Achter = {},
): void {
  p.p(
    `M${at(r(436, 12, 24))}L${at(r(36, 12, 24))}L${at(r(36, AUTO_B - 12, 24))}L${at(r(36, AUTO_B - 12, 60))}L${at(r(436, 12, 60))}Z`,
    "#0c0f11",
  );
  p.op(zij(r, GROND, AUTO_B - 30), () => p.e(118, 378, 38, 38, "#0d1012"));
  const d = r(200, 40, 210);
  p.p(
    strook(r, AUTO_B, autoInset, autoDak()),
    p.lin(
      d[0],
      d[1] - 26,
      d[0] + 10,
      d[1] + 12,
      [0, tint(kleur, 0.12)],
      [1, tint(kleur, 0.45)],
    ),
  );
  // The tail door: its window slopes, then the back goes down to the bumper
  const ruit: Pt[] = [
    [116, 220],
    [40, 276],
  ];
  p.p(strook(r, AUTO_B, autoInset, ruit), tint(kleur, 0.1));
  p.op(
    (u, v) => {
      const [x, z] = [116 - 0.76 * v, 196 - 0.56 * v];
      const i = autoInset(x, z);
      return r(x, i + ((AUTO_B - 2 * i) * u) / 100, z);
    },
    () => {
      p.p("M8 8Q50 4 92 8L95 88Q50 92 5 88Z", "#171d21");
      p.p(
        "M12 13Q50 9 88 13L91 83Q50 87 9 83Z",
        p.lin(0, 10, 0, 86, [0, "#cfe5ee"], [0.5, "#7ea6b8"], [1, "#446577"]),
      );
      p.p("M22 12H46L32 84H12Z", "#ffffff", { o: 0.22 }).l(
        "M50 88L78 66",
        "#171d21",
        2.4,
      );
    },
  );
  const staart = bocht([40, 276], [28, 284], [22, 304], [21, 326]);
  staart.push([20, 346], [23, 368], [30, 388]);
  const T: Plane = (u, v) => {
    const i = Math.min(staart.length - 1.001, (v / 100) * (staart.length - 1));
    const [a, b] = [staart[Math.floor(i)], staart[Math.floor(i) + 1]];
    const f = i - Math.floor(i);
    const [x, y] = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    const s = autoInset(x, GROND - y);
    return r(
      x - 9 * (1 - ((u - 50) / 50) ** 2),
      s + ((AUTO_B - 2 * s) * u) / 100,
      GROND - y,
    );
  };
  p.op(T, () => {
    p.v(
      "M0 0Q50 0 100 0V100Q50 100 0 100Z",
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
        p.p("M0 0Q50 0 100 0V10Q50 10 0 10Z", tint(kleur, 0.35), { o: 0.6 });
        p.l("M24 4L26 78Q50 80 74 78L76 4", tint(kleur, -0.55), 2, { o: 0.8 });
        p.p("M0 82Q50 80 100 82V100Q50 100 0 100Z", "#20272c").p(
          "M66 92H82V98H66Z",
          "#8d989f",
        );
        const [w, h] = [36 * plaat, 13 * plaat];
        p.p(blok(50 - w / 2, 62 - h / 2, w, h, 2), "#f6c21c", {
          stroke: "#22292e",
          sw: 1.6,
        });
        p.p(blok(50 - w / 2, 62 - h / 2, w * 0.1, h, 1), "#1f56a8");
        p.text(
          50 + w * 0.05,
          62 + h * 0.24,
          h * 0.56,
          "V-LT-24",
          "#1b1b1b",
          {},
          "middle",
          w * 0.78,
        );
        for (const [a, b] of [
          [1, 21],
          [99, 79],
        ]) {
          const m = (a + b) / 2;
          p.p(
            `M${a} 30Q${m} 27 ${b} 33L${b - (b - a) * 0.12} 70Q${m} 74 ${a} 76Z`,
            licht
              ? "#ff3b2e"
              : p.lin(a, 28, b, 74, [0, "#e0453c"], [1, "#8e1712"]),
            { stroke: "#4c0c08", sw: 1.4 },
          );
          p.p(
            blok(Math.min(a + (b - a) * 0.12, b - (b - a) * 0.2), 56, 13, 9, 2),
            "#ffd9a0",
          );
          if (licht) p.gloed(m, 44, 9, 12, "#fff1ee", 0.95);
        }
      },
    );
  });
  autoZij(p, r, kleur, undefined, -1);
}

const autoVanAchter = (id: string, kleur: string, o?: Achter, hoek = 40) =>
  teken(id, (p) => {
    const r = om(
      autoMaat(kijk(476, AUTO_B, 178, { hoek, neer: 10, ver: 2600 })),
      476,
    );
    schaduw(p, r, 476, AUTO_B);
    autoAchter(p, r, kleur, o);
  });

/** The number of a car: its back, the yellow plate a good deal bigger than real, so it can be read. */
export const kenteken = autoVanAchter(
  "kenteken",
  "#b92a21",
  { plaat: 1.5 },
  66,
);

/** The car from behind, for a road it drives away on. */
export const autoWeg = autoVanAchter("autoWeg", "#2f78b4", undefined, 62);

const lampAan = autoVanAchter("achterlamp", "#2f78b4", { licht: true }, 48);
export const achterlamp = () => (
  <Uitsnede x={82} y={68} zoom={2.1}>
    <rect x="0" y="0" width="120" height="120" fill="#33424c" />
    {lampAan()}
    <g transform="translate(3.2 4.2)">
      <Move kind="show" once>
        <circle cx="80" cy="72" r="12" fill="#ff4a3a" opacity=".28" />
        <circle cx="80" cy="72" r="8" fill="#ff4a3a" opacity=".3" />
      </Move>
      <Move kind="show">
        <path
          d="M66 72H60M69 62L64 58M69 82L64 86"
          stroke="#ff6a55"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </Move>
    </g>
  </Uitsnede>
);

/** A parking space seen from a corner: the lines on the asphalt and a car between two of them. */
export const parkeerplaats = teken("parkeerplaats", (p) => {
  const ruimte = kijk(
    600,
    470,
    60,
    { hoek: 38, neer: 20, ver: 1900 },
    [4, 476, 440],
  );
  const r = autoMaat((x, y, z) => ruimte(540 - x, y + 140, z));
  const G = bovenop(r, 0);
  p.op(G, () => {
    p.p(
      blok(-56, -140, 592, 466, 20),
      p.lin(500, -140, 0, 320, [0, "#8b979f"], [1, "#5f6b73"]),
    );
    for (const y of [-120, -28, 214, 306])
      if (Math.abs(y - 93) < 130) p.p(blok(-30, y, 540, 13, 2), "#ffffff");
    p.p(blok(497, -130, 13, 446, 2), "#ffffff");
    p.gloed(238, 93, 300, 130, "#000000", 0.55);
  });
  autoAchter(p, r, "#b92a21");
});

/** A solid box with tape, in the space of `r` with its front at `x + l`. */
export function doos(
  p: Teken,
  r: Plek,
  x: number,
  y: number,
  z: number,
  l: number,
  b: number,
  h: number,
  kleur = "#d3a067",
  tape = true,
): void {
  const S = zij(r, z + h, y);
  const V = voor(r, z + h, x + l);
  const T = bovenop(r, z + h);
  p.op(T, () =>
    p.p(
      blok(x, y, l, b),
      p.lin(x, y, x + l, y + b, [0, tint(kleur, 0.3)], [1, tint(kleur, 0.5)]),
    ),
  );
  p.op(V, () =>
    p.p(
      blok(y, 0, b, h),
      p.lin(y, 0, y + b, h, [0, tint(kleur, -0.2)], [1, tint(kleur, -0.42)]),
    ),
  );
  p.op(S, () =>
    p.p(
      blok(x, 0, l, h),
      p.lin(x, 0, x + l, h, [0, tint(kleur, 0.12)], [1, tint(kleur, -0.12)]),
    ),
  );
  if (!tape) return;
  const m = x + l / 2;
  const w = l * 0.07;
  p.op(T, () => p.p(blok(m - w, y, w * 2, b), "#f0dcb8", { o: 0.75 }));
  p.op(S, () => p.p(blok(m - w, 0, w * 2, h * 0.3), "#f0dcb8", { o: 0.75 }));
}
/** A pallet: three blocks and the boards on them. */
export function pallet(
  p: Teken,
  r: Plek,
  x: number,
  y: number,
  z: number,
  l: number,
  b: number,
): void {
  const hout = "#c08a4e";
  p.op(voor(r, z + 24, x + l), () => p.p(blok(y, 0, b, 22), "#33200f"));
  p.op(zij(r, z + 24, y), () => p.p(blok(x, 0, l, 22), "#3f2812"));
  for (const i of [0, 0.42, 0.84]) {
    p.op(voor(r, z + 18, x + l), () =>
      p.p(blok(y + b * i, 0, b * 0.16, 18), tint(hout, -0.4)),
    );
    p.op(zij(r, z + 18, y), () =>
      p.p(blok(x + l * i, 0, l * 0.16, 18), tint(hout, -0.1)),
    );
  }
  doos(p, r, x, y, z + 16, l, b, 9, hout, false);
}

/** The space for a truck from behind: `l` long as drawn, with room in front (on the left) for its real length. */
const ruim = (
  l: number,
  k: Parameters<typeof kijk>[3],
  plek: Parameters<typeof kijk>[4],
): Plek => {
  const r = kijk(l + VRACHT_LANGER, VRACHT_B, 278, k, plek);
  return hoogte((x, y, z) => r(x + VRACHT_LANGER, y, z));
};
/** The real height and the real length of the truck, apart: what stands behind it has the first only. */
const hoogte = (r: Plek): Plek => maten(r, { hoog: 0.81 });
const lengte = (r: Plek): Plek =>
  maten(r, { van: 14, tot: 314, lang: 1 + VRACHT_LANGER / 300 });

/** How long the truck is in its side drawing. */
const TRUCK = 456;
interface Laad {
  cabine?: string;
  bak?: string;
  op?: (p: Teken) => void;
  /** What stands in the open box; without it the doors are closed. */
  in?: (p: Teken, r: Plek) => void;
}
/** A truck from its back corner. `r` is the space with the back of the truck at x = `TRUCK - 14`. */
function truckAchter(
  p: Teken,
  r: Plek,
  { cabine = "#b92a21", bak = "#e6ebee", op, in: lading }: Laad,
): void {
  const B = VRACHT_B;
  const q = lengte(om(r, TRUCK));
  const X = TRUCK - 14;
  p.p(
    `M${at(q(446, 14, 26))}L${at(q(22, 14, 26))}L${at(q(22, B - 14, 26))}L${at(q(22, B - 14, 80))}L${at(q(446, 14, 80))}Z`,
    "#0c0f11",
  );
  p.op(zij(q, GROND, B - 34), () =>
    p.e(78, 376, 40, 40, "#0d1012").e(160, 376, 40, 40, "#0d1012"),
  );
  p.op(zij(q, GROND, 6), () =>
    p.p(
      "M22 340H440V368H22Z",
      p.lin(0, 340, 0, 368, [0, "#3f484f"], [1, "#15191c"]),
    ),
  );
  p.p(
    strook(q, B, () => 4, [
      [326, 130],
      [344, 116],
      [408, 114],
      [420, 124],
    ]),
    tint(cabine, 0.28),
  );
  p.op(bovenop(q, 324), () => p.p(blok(14, 0, 300, B, 3), tint(bak, 0.6)));
  const V = voor(r, GROND, X);
  p.op(V, () =>
    p.p(
      blok(0, 92, B, 252, 3),
      p.lin(0, 0, B, 0, [0, tint(bak, -0.12)], [1, tint(bak, -0.34)]),
    ),
  );
  if (lading) {
    const gat = blok(11, 104, B - 22, 228, 2);
    p.op(V, () => p.p(gat, "#1a2025"));
    const pad = `M${[
      [11, 104],
      [B - 11, 104],
      [B - 11, 332],
      [11, 332],
    ]
      .map(([u, v]) => at(V(u, v)))
      .join("L")}Z`;
    p.in(pad, () => {
      p.op(voor(r, GROND, 160), () => p.p(blok(0, 92, B, 250), "#4d5960"));
      p.op(zij(r, GROND, B - 10), () =>
        p.p(
          blok(150, 92, 300, 250),
          p.lin(160, 0, X, 0, [0, "#5d6a72"], [1, "#c2ccd2"]),
        ),
      );
      p.op(bovenop(r, 84), () =>
        p.p(
          blok(150, 0, 300, B),
          p.lin(160, 0, X, 0, [0, "#4b3520"], [1, "#a87a48"]),
        ),
      );
      lading(p, r);
    });
  } else
    p.op(V, () => {
      p.l(`M${B / 2} 96V340`, "#5b666e", 3);
      for (const u of [62, 78, 112, 128]) p.l(`M${u} 100V336`, "#8d989f", 4);
      p.p(blok(66, 250, 8, 24, 2), "#39434a").p(
        blok(116, 250, 8, 24, 2),
        "#39434a",
      );
    });
  // The bumper with the lamps and the yellow plate
  p.op(V, () => {
    p.p(blok(0, 344, B, 22, 3), "#20272c")
      .p(blok(6, 347, 32, 15, 3), "#d5312a")
      .p(blok(B - 38, 347, 32, 15, 3), "#b3261f")
      .p(blok(74, 347, 44, 15, 2), "#f6c21c");
  });
  vrachtZij(p, q, cabine, bak, true, op);
  wielen(p, q, [78, 160, 386], 376, 40, 8, -1);
}
/** An open door of the box, turned right round against its side or standing out behind it. */
function deur(p: Teken, r: Plek, y: number, uit: number): void {
  const X = TRUCK - 14;
  const D: Plane = (u, v) => r(X + (u / 90) * uit, y, GROND - v);
  p.op(D, () =>
    p
      .p(
        blok(0, 94, 90, 248, 2),
        p.lin(0, 0, 90, 0, [0, "#c3ccd2"], [1, "#eef2f4"]),
        { stroke: "#8d989f", sw: 2 },
      )
      .l("M22 100V336", "#7d8c95", 4),
  );
}
const streep = (q: Teken) =>
  q.p("M14 214H314V232H14Z", "#2f78b4").p("M14 236H314V242H14Z", "#b92a21");

/** Unloading: the pallet has come out of the open truck. */
const losR = ruim(700, { hoek: 36, neer: 12, ver: 2000 }, [8, 472, 424]);
const losTruck = teken("lossen", (p) => {
  const [mx, my] = losR(300, 95, 0);
  p.grond(mx, my + 4, 200, 34, 0.5);
  truckAchter(p, losR, {
    op: streep,
    in: (q, r) => (
      doos(q, r, 180, 90, 84, 110, 90, 100),
      doos(q, r, 196, 96, 184, 80, 74, 70)
    ),
  });
  deur(p, losR, VRACHT_B, 90);
});
const losPallet = teken("lossenPallet", (p) => {
  const [mx, my] = losR(610, 95, 0);
  p.grond(mx, my + 6, 92, 22, 0.5);
  pallet(p, losR, 530, 20, 0, 160, 150);
  doos(p, losR, 540, 30, 25, 140, 130, 116);
});
export const lossen = () => (
  <g>
    {losTruck()}
    <Move kind="from" dx={-26} dy={-10}>
      {losPallet()}
    </Move>
    <Arrow from={[96, 26]} to={[112, 58]} color={PAL.sky} width={6} head={11} />
  </g>
);

/** The tail lift: half-way down, with a pallet on it. */
const klepR = ruim(660, { hoek: 36, neer: 12, ver: 2000 }, [8, 472, 424]);
export const laadklep = teken("laadklep", (p) => {
  const r = klepR;
  const [mx, my] = r(330, 95, 0);
  p.grond(mx, my + 4, 226, 38, 0.5);
  truckAchter(p, r, {
    cabine: "#2f78b4",
    in: (q, k) => doos(q, k, 200, 84, 84, 120, 92, 120),
  });
  const X = TRUCK - 14;
  for (const y of [40, 150])
    p.l(`M${at(r(X - 30, y, 60))}L${at(r(X + 40, y, 44))}`, "#7d8c95", 9);
  doos(p, r, X + 6, 0, 44, 196, VRACHT_B, 9, "#aab5bc", false);
  p.op(bovenop(r, 53), () => {
    for (let x = X + 22; x < X + 196; x += 18)
      p.l(`M${x} 8V${VRACHT_B - 8}`, "#8b979f", 3, { o: 0.7 });
  });
  p.op(voor(r, 53, X + 202), () =>
    p.p(
      "M0 0H30L18 9H0ZM60 0H90L78 9H48ZM120 0H150L138 9H108ZM180 0H190V9H168Z",
      "#e8542c",
    ),
  );
  pallet(p, r, X + 26, 26, 53, 150, 140);
  doos(p, r, X + 34, 34, 78, 134, 124, 104);
});

/** Moving day: the van full of boxes. */
const verhuisR = ruim(456, { hoek: 48, neer: 9, ver: 2000 }, [60, 474, 424]);
export const verhuiswagen = teken("verhuiswagen", (p) => {
  const r = verhuisR;
  const [mx, my] = r(230, 95, 0);
  p.grond(mx, my + 4, 206, 36, 0.5);
  truckAchter(p, r, {
    cabine: "#2f78b4",
    op: (q) =>
      q
        .p("M110 240V190L160 150L210 190V240Z", "#e8762c")
        .p(blok(146, 204, 28, 36, 2), "#ffffff"),
    in: (q, k) => {
      doos(q, k, 330, 100, 84, 96, 78, 92);
      doos(q, k, 336, 104, 176, 84, 72, 74, "#c99258");
      doos(q, k, 340, 12, 84, 92, 84, 78, "#c99258");
      doos(q, k, 346, 16, 162, 80, 74, 64);
      doos(q, k, 352, 22, 226, 66, 60, 52, "#dcae78");
    },
  });
});

/** The bin lorry from its back corner: green, with the dark hopper at the back. */
function vuilAchter(p: Teken, r: Plek): void {
  const X = TRUCK - 14;
  truckAchter(p, r, {
    cabine: "#e8edf0",
    bak: "#3c9a57",
    op: (q) => {
      q.p("M14 268H314V286H14Z", "#f6d21c");
      q.p("M14 92H66L46 342H14Z", "#2b343a").p(
        "M14 130H58L42 330H14Z",
        q.lin(14, 0, 58, 0, [0, "#0f1316"], [1, "#3a454c"]),
      );
    },
  });
  p.op(voor(r, GROND, X), () => {
    p.p(
      blok(2, 94, VRACHT_B - 4, 250, 4),
      p.lin(0, 0, VRACHT_B, 0, [0, "#46525a"], [1, "#222a2f"]),
    );
    // The mouth of the hopper
    p.p(blok(18, 190, VRACHT_B - 36, 112, 8), "#07090a").p(
      blok(18, 284, VRACHT_B - 36, 18, 4),
      "#7d8c95",
    );
    p.p("M2 104L46 94H76L2 120ZM112 94H142L188 104V112Z", "#f6d21c", {
      o: 0.9,
    });
    p.p(blok(12, 130, 34, 22, 5), "#eef5f8").p(
      blok(VRACHT_B - 46, 130, 34, 22, 5),
      "#d5312a",
    );
  });
}
/** Its backing beeper: the black box beside the plate, with waves going out. */
const piepR = ruim(456, { hoek: 52, neer: 9, ver: 2000 }, [4, 350, 420]);
const piepWagen = teken("piepen", (p) => {
  const [mx, my] = piepR(230, 95, 0);
  p.grond(mx, my + 4, 180, 32, 0.5);
  vuilAchter(p, piepR);
  p.op(voor(piepR, GROND, TRUCK), () => {
    p.p(blok(96, 304, 66, 56, 8), "#0c0f11", { stroke: "#5b666e", sw: 2.5 }).e(
      129,
      332,
      19,
      19,
      "#3f4a51",
    );
    for (const y of [324, 332, 340]) p.l(`M116 ${y}H142`, "#0c0f11", 3.4);
  });
});
export const piepen = () => {
  const [x, y] = piepR(TRUCK, 128, 84).map((n) => r1(n / 4));
  const golf = (a: number) =>
    `M${r1(x + a)} ${r1(y - a * 0.62)}Q${r1(x + a * 1.55)} ${y} ${r1(x + a)} ${r1(y + a * 0.62)}`;
  return (
    <g>
      {piepWagen()}
      <Move kind="pulse" dx={-10}>
        <path
          d={[12, 20, 28].map(golf).join("")}
          fill="none"
          stroke={PAL.orange}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      </Move>
    </g>
  );
};

/** A bin on wheels from its corner, in the space of `r`, its front to the back of the lorry. */
const kliko = teken("kiepbak", (p) => {
  const r = kijk(90, 90, 160, { hoek: 38, neer: 12, ver: 1200 }, [0, 116, 150]);
  const S = zij(r, 160, 0);
  const V = voor(r, 160, 90);
  p.op(V, () =>
    p.p(
      "M0 18H90L82 150H8Z",
      p.lin(0, 0, 90, 0, [0, "#2f8246"], [1, "#195229"]),
    ),
  );
  p.op(S, () =>
    p
      .p(
        "M0 18H90V150H10Z",
        p.lin(0, 18, 0, 150, [0, "#5cb974"], [1, "#2f8246"]),
      )
      .l("M22 54H74M24 74H74M26 94H74", "#256b3a", 4),
  );
  p.op(bovenop(r, 146), () => p.p(blok(-6, -6, 104, 104, 4), "#2a7440"));
  p.op(zij(r, 0, -4), () =>
    p.e(18, -14, 14, 14, "#14181b").e(18, -14, 5, 5, "#8d989f"),
  );
});
const kiepR = ruim(560, { hoek: 34, neer: 10, ver: 2000 }, [2, 440, 424]);
const kiepWagen = teken("kieplift", (p) => {
  const [mx, my] = kiepR(250, 95, 0);
  p.grond(mx, my + 4, 210, 34, 0.5);
  vuilAchter(p, kiepR);
  p.op(voor(kiepR, GROND, TRUCK + 4), () => {
    for (const u of [52, 128])
      p.p(
        blok(u, 180, 12, 150, 3),
        p.lin(u, 0, u + 12, 0, [0, "#e4eaed"], [1, "#7d8c95"]),
      );
  });
});
/** Where the lift turns the bin over. */
const AS = kiepR(TRUCK + 6, 40, 216).map((n) => r1(n / 4)) as Pt;
const DRAAI = 150;
export const kieplift = () => (
  <g>
    {kiepWagen()}
    <Move kind="show" once>
      <rect
        x={AS[0] - 7}
        y={AS[1] + 1}
        width="7"
        height="7"
        rx="1.4"
        fill={PAL.card}
        transform={`rotate(20 ${AS[0]} ${AS[1]})`}
      />
      <circle cx={AS[0] + 3} cy={AS[1] + 9} r="3.4" fill={PAL.leaf} />
    </Move>
    <Move kind="turn" turn={DRAAI} at={AS} once>
      <g transform={`rotate(${-DRAAI} ${AS[0]} ${AS[1]})`}>
        <path
          d={`M${AS[0]} ${AS[1]}l3 14`}
          stroke="#8d989f"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        <g transform={`translate(${AS[0]} ${AS[1] + 4})`}>{kliko()}</g>
        <circle cx={AS[0]} cy={AS[1]} r="3" fill="#39434a" />
      </g>
    </Move>
  </g>
);
