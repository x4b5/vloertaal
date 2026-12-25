import { Move, PAL, Sparkle } from "../kit";
import { autoWeg, verhuiswagen } from "./achterkant";
import { Uitsnede } from "./gezicht";
import { teken, r1 } from "./teken";
import {
  Auto,
  autoOpen,
  Bus,
  motorkap as kap,
  steun,
  vrachtauto,
  type Plaats,
} from "./voertuigen";
import { trein } from "./trein";

/** What happens on the road, with the vehicles of `voertuigen.tsx` and `achterkant.tsx`. */

/** The headlight of `Auto` on our side, the other one, and the corner beside it where the indicator is. */
const [LX, LY] = [92, 77.3];

/** The headlight: the nose of the car close by, in the dark, its lamps on. */
export const koplamp = () => (
  <Uitsnede x={86} y={74} zoom={1.35}>
    <rect width="140" height="140" fill="#33424c" />
    <Auto x={60} y={104} />
    <Move kind="show" once>
      <path d="M107 71L150 59V93L107 76Z" fill="#fff3b8" opacity=".5" />
      <path
        d={`M${LX} ${LY - 2}L150 75V117L${LX} ${LY + 2}Z`}
        fill="#fff3b8"
        opacity=".6"
      />
      <circle cx={LX} cy={LY} r="8" fill="#fff6cf" opacity=".5" />
      <ellipse cx={LX} cy={LY} rx="4" ry="2.6" fill="#ffffff" />
      <circle cx="107.2" cy="74.4" r="5.5" fill="#fff6cf" opacity=".5" />
      <ellipse cx="107.2" cy="74.4" rx="1.8" ry="2.4" fill="#ffffff" />
    </Move>
  </Uitsnede>
);
/** The indicator: the orange lamp at the corner of the same nose. */
export const knipperlicht = () => (
  <Uitsnede x={90} y={76} zoom={2}>
    <rect width="140" height="140" fill="#33424c" />
    <Auto kleur="#eef1f3" x={60} y={104} />
    <g transform="translate(1.4 5.8)">
      <circle cx="87.5" cy="72.6" r="8" fill={PAL.orange} opacity=".4" />
      <path
        d="M86 68.800Q89.4 69 90.2 69.400L91 75.200Q88.6 75.4 87.4 75Q86 72 86 68.800Z"
        fill="#ff8a1c"
        stroke="#a84f06"
        strokeWidth=".5"
      />
      <path
        d="M87 70L88.4 74"
        stroke="#ffe2b0"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M78 65.500l-4.5 -3M76.5 73h-5.500M78 80.500l-4.5 3"
        stroke={PAL.orange}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  </Uitsnede>
);

export const motorkap = () => (
  <g transform="translate(0 5)">
    {autoOpen()}
    <Move kind="sag" grow={0.15} once>
      {kap()}
    </Move>
    <Move kind="show" once>
      {steun()}
    </Move>
  </g>
);

/** The traffic: a car and a van on their own side of the road. */
export const verkeer = () => (
  <g>
    <path d="M2 52L118 38V104L2 118Z" fill="#6b767d" />
    <path d="M2 52L118 38V41L2 55ZM2 115L118 101V104L2 118Z" fill="#dfe4e7" />
    <path
      d="M8 84L26 82M40 80L58 78M72 76.4L90 74.400M102 73L116 71.4"
      stroke="#ffffff"
      strokeWidth="2.6"
    />
    <Move kind="from" dx={26} dy={-4}>
      <Bus kleur="#2f78b4" x={72} y={72} s={0.52} spiegel />
    </Move>
    <Move kind="from" dx={-26} dy={3}>
      <Auto kleur="#b92a21" x={46} y={107} s={0.62} />
    </Move>
  </g>
);

/** The moving day: the day on the calendar, and the van full of boxes. */
export const verhuisdag = () => (
  <g>
    <Move kind="from" dx={-40} once>
      <g transform="translate(16 22) scale(.84)">{verhuiswagen()}</g>
    </Move>
    <g transform="translate(-6 -4) scale(.86)">
      <rect x="12" y="16" width="44" height="34" rx="6" fill={PAL.paperShade} />
      <rect x="12" y="12" width="44" height="34" rx="6" fill={PAL.white} />
      <path
        d="M12 18A6 6 0 0 1 18 12H50A6 6 0 0 1 56 18V22H12Z"
        fill={PAL.red}
      />
      <rect x="20" y="7" width="5" height="10" rx="2.5" fill={PAL.slate} />
      <rect x="43" y="7" width="5" height="10" rx="2.5" fill={PAL.slate} />
      {[17, 30].map((x) =>
        [27, 37].map((y) => (
          <rect
            key={`${x}${y}`}
            x={x}
            y={y}
            width="9"
            height="6"
            rx="1.5"
            fill={PAL.mist}
          />
        )),
      )}
      <circle cx="47.5" cy="35" r="6.5" fill={PAL.red} />
    </g>
  </g>
);

/** Like a train: the train, with the wind behind it. */
export const alsEenTrein = () => (
  <g>
    {trein()}
    <path
      d="M3 18H34M10 28H26M2 104H22M8 113H36"
      stroke={PAL.sky}
      strokeWidth="4"
      strokeLinecap="round"
      opacity=".85"
    />
  </g>
);

const wagen = teken("vrachtLos", (p) =>
  vrachtauto(p, "#b92a21", (q) => q.p("M14 214H314V232H14Z", "#2f78b4")),
);
/** The truck as a block, placed as `Auto`. */
const Vracht = ({ x = 60, y = 104, s = 1 }: Plaats) => (
  <g transform={`translate(${r1(x - 60 * s)} ${r1(y - 104 * s)}) scale(${s})`}>
    {wagen()}
  </g>
);

/** Two trucks beside each other on the rest stop. */
export const Rustend = () => (
  <g>
    <Vracht x={90} y={92} s={0.5} />
    <Vracht x={72} y={104} s={0.62} />
  </g>
);

/** Waiting time: the truck before a closed door of the hall. */
export const Wachtend = () => <Vracht x={72} y={105} s={0.66} />;
/** The trip: the truck under way. */
export const Onderweg = () => <Vracht x={64} y={82} s={0.32} />;

/** Staying the night: the curtains of the cab are drawn, a lamp burns behind them. */
const slaapwagen = teken("overnachten", (p) =>
  vrachtauto(
    p,
    "#2f78b4",
    (q) => q.p("M14 214H314V232H14Z", "#8fc3e6"),
    undefined,
    { gordijn: true },
  ),
);
export const overnachten = () => (
  <g>
    <path d="M20 4A12 12 0 1 0 32 22A9.5 9.5 0 1 1 20 4Z" fill={PAL.yellow} />
    <Sparkle x={44} y={9} r={4} />
    <Sparkle x={62} y={15} r={3} />
    <g transform="translate(9 17) scale(.87)">{slaapwagen()}</g>
  </g>
);

/** Icy roads: a car from behind, turned across the shining road, with its tracks. */
export const gladheid = () => (
  <g>
    <path d="M2 112L46 20H74L118 112Z" fill="#eef5f9" />
    <path d="M12 112L52 20H68L108 112Z" fill="#6f7c85" />
    <path d="M18 112L42 58Q60 52 80 58L102 112Z" fill="#bfe3f3" opacity=".9" />
    <path d="M51 42L55 28H65L69 42Q60 46 51 42Z" fill="#bfe3f3" opacity=".8" />
    <path
      d="M28 104L40 78M86 84L96 104M57 36L59 31"
      stroke="#ffffff"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M40 112Q50 104 44 97Q40 91 46 86M76 112Q84 104 78 97Q74 91 78 86"
      fill="none"
      stroke="#3d4a52"
      strokeWidth="3.4"
      strokeLinecap="round"
      opacity=".7"
    />
    <g transform="translate(61 64) rotate(-10) scale(.56) translate(-60 -66)">
      {autoWeg()}
    </g>
  </g>
);
