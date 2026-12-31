/**
 * Interface icons as inline SVG, so they look identical on every phone
 * (emoji differ per platform and can't follow the theme colour).
 */
type IconProps = { size?: number; className?: string };

function Svg({ size = 24, className, children, viewBox = '0 0 24 24' }: IconProps & {
  children: React.ReactNode;
  viewBox?: string;
}) {
  return (
    <svg
      className={`icon ${className ?? ''}`}
      viewBox={viewBox}
      width={size}
      height={size}
      aria-hidden
      focusable="false"
    >
      {children}
    </svg>
  );
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 6l12 12M18 6L6 18" {...stroke} /></Svg>
);

export const BackIcon = (p: IconProps) => (
  <Svg {...p}><path d="M15 5l-7 7 7 7" {...stroke} /></Svg>
);

/** Points forward: mirrored in right-to-left text (styles.css, .icon-fwd), or with `icon-flip`. */
export const ChevronIcon = (p: IconProps) => (
  <Svg {...p} className={`icon-fwd ${p.className ?? ''}`}><path d="M9 5l7 7-7 7" {...stroke} /></Svg>
);

/** A forward arrow ("next"): mirrored in right-to-left text like the chevron. */
export const ArrowIcon = (p: IconProps) => (
  <Svg {...p} className={`icon-fwd ${p.className ?? ''}`}><path d="M4.5 12h14M13 6l6 6-6 6" {...stroke} /></Svg>
);

export const CheckIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" {...stroke} strokeWidth={3.4} /></Svg>
);

export const SpeakerIcon = (p: IconProps) => (
  <Svg {...p} viewBox="0 0 32 32">
    <path d="M4 12.5a2 2 0 0 1 2-2h4l7-5.6c.9-.7 2-.1 2 1V25.1c0 1.1-1.1 1.7-2 1l-7-5.6H6a2 2 0 0 1-2-2z" fill="currentColor" />
    <path d="M22.5 11.5a6 6 0 0 1 0 9M25.5 8a10.5 10.5 0 0 1 0 16" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/** Speaker with a cross: "Without sound". */
export const SpeakerOffIcon = (p: IconProps) => (
  <Svg {...p} viewBox="0 0 32 32">
    <path d="M4 12.5a2 2 0 0 1 2-2h4l7-5.6c.9-.7 2-.1 2 1V25.1c0 1.1-1.1 1.7-2 1l-7-5.6H6a2 2 0 0 1-2-2z" fill="currentColor" />
    <path d="M22.5 12.5l7 7M29.5 12.5l-7 7" {...stroke} strokeWidth={2.6} />
  </Svg>
);

/** A Wi-Fi sign struck through: no internet (the sound can't come now: src/components/LessonPlayer.tsx). */
export const NoInternetIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.5 9.2a14 14 0 0 1 19 0M5.7 12.6a9.4 9.4 0 0 1 12.6 0M9 16a4.6 4.6 0 0 1 6 0" {...stroke} strokeWidth={2.2} />
    <circle cx="12" cy="19.4" r="1.6" fill="currentColor" />
    <path d="M4 3.5l16 17" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/**
 * Snail-pace speaker: a turtle, for "play slowly". Drawn whole since 12 December 2026 (the owner:
 * the shell alone did not read as a turtle): a domed shell with its plates and rim, a head with an
 * eye on a raised neck, two feet and a tail.
 */
export const SlowIcon = (p: IconProps) => (
  <Svg {...p} viewBox="0 0 32 32">
    <path d="M22 18.6c1.8-.3 3-1.6 3.6-3.4" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
    <ellipse cx="27.3" cy="13.4" rx="3.4" ry="2.9" fill="currentColor" />
    <circle cx="28.5" cy="12.6" r="1" fill="var(--icon-cut, #fff)" />
    <path d="M4.4 19.4L1.2 21.4l3.8.1z" fill="currentColor" />
    <path d="M6.6 20.6h3.8v3.4a1.4 1.4 0 0 1-1.4 1.4H8a1.4 1.4 0 0 1-1.4-1.4zM17.4 20.6h3.8v3.4a1.4 1.4 0 0 1-1.4 1.4h-1a1.4 1.4 0 0 1-1.4-1.4z" fill="currentColor" />
    <path d="M4.4 19.6C4.4 12.4 8.7 7.6 14 7.6s9.6 4.8 9.6 12z" fill="currentColor" />
    <rect x="3" y="19" width="22" height="2.6" rx="1.3" fill="currentColor" />
    <path d="M11 14.6l1.6-2.9h2.8l1.6 2.9-1.6 2.9h-2.8zM11 14.6H5.6M17 14.6h5.4M12.6 11.7l-1.4-3M15.4 11.7l1.4-3M12.6 17.5l-.6 1.6M15.4 17.5l.6 1.6M4.6 19.1h18.8" fill="none" stroke="var(--icon-cut, #fff)" strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" opacity=".7" />
  </Svg>
);

export const GlobeIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" {...stroke} strokeWidth={2} />
    <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" {...stroke} strokeWidth={2} />
  </Svg>
);

export const LockIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" {...stroke} />
  </Svg>
);

/** "Not yet": a lesson that opens after the one before it (the padlock is for the full version). */
export const HourglassIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6.5 3.5h11M6.5 20.5h11" {...stroke} />
    <path d="M8 3.5v2.2c0 2.2 4 4.1 4 6.3 0-2.2 4-4.1 4-6.3V3.5M8 20.5v-2.2c0-2.2 4-4.1 4-6.3 0 2.2 4 4.1 4 6.3v2.2" {...stroke} strokeWidth={2.2} />
    <path d="M9.6 19.2c0-1.4 2.4-2.6 2.4-3.4 0 .8 2.4 2 2.4 3.4z" fill="currentColor" />
  </Svg>
);

export const CrownIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 8l4.5 4 4-6.5 4 6.5 4.5-4-1.8 10.5H5.3z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </Svg>
);

export const AlertIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.3 3.9a2 2 0 0 1 3.4 0l8 13.8a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3z" fill="#c2412d" />
    <path d="M12 9v5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="12" cy="17.3" r="1.5" fill="#fff" />
  </Svg>
);

export const SunIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4.2" fill="currentColor" />
    <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" {...stroke} strokeWidth={2.2} />
  </Svg>
);

export const MoonIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor" />
  </Svg>
);

export const AutoThemeIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
  </Svg>
);

/** Calendar page with a tick: the day streak in the top bar (orange accent). */
export const CalendarIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="#ff7a00" />
    <rect x="5.5" y="9.5" width="13" height="9" rx="1.2" fill="#fffdf8" />
    <path d="M8 3v4M16 3v4" stroke="#1e2226" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M8.8 14l2.2 2.2 4.4-4.4" fill="none" stroke="#ff7a00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

/** Kraft cardboard box: words learned (top bar, result, Woorden). */
export const CrateIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 2.8l8.5 4.4v9.6L12 21.2l-8.5-4.4V7.2z" fill="#c8955b" stroke="#7e5428" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M3.8 7.3L12 11.6l8.2-4.3M12 11.6v9.4" fill="none" stroke="#7e5428" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M7.6 5L16 9.4v3.2" fill="none" stroke="#ebd6b5" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Svg {...p}><path d="M6 9l6 6 6-6" {...stroke} /></Svg>
);

/** Warehouse loading door: the "Route" tab (the lesson path). */
export const RouteIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 20V9.5L12 4.5l8.5 5V20" {...stroke} strokeWidth={2.4} />
    <path d="M7.5 20v-7.5h9V20M7.5 15.5h9M7.5 18h9" {...stroke} strokeWidth={2} />
  </Svg>
);

/** Ruled list: the "Woorden" tab (emergency phrases and workplace tips). */
export const ListIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 6.5h15M4.5 12h15M4.5 17.5h10" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/** A calculator: "Reken het uit" (a drawn card with a sum, work-rules track). */
export const CalcIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="5" y="3" width="14" height="18" rx="2.4" {...stroke} strokeWidth={2.2} />
    <path d="M8.5 7.5h7" {...stroke} strokeWidth={2.2} />
    <path d="M9 12h.01M12 12h.01M15 12h.01M9 15.5h.01M12 15.5h.01M15 15.5h.01" {...stroke} strokeWidth={2.8} />
  </Svg>
);

/** A lifebuoy: the "Hulp" tab (emergency phrases and workplace tips). */
export const LifebuoyIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.6" {...stroke} strokeWidth={2.4} />
    <circle cx="12" cy="12" r="3.6" {...stroke} strokeWidth={2.4} />
    <path d="M6 6l3.4 3.4M18 6l-3.4 3.4M6 18l3.4-3.4M18 18l-3.4-3.4" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/** An "i" in a circle: the "Over" tab (about Vloertaal). */
export const InfoIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" {...stroke} strokeWidth={2.4} />
    <path d="M12 11v6" {...stroke} strokeWidth={2.6} />
    <circle cx="12" cy="7.4" r="1.6" fill="currentColor" />
  </Svg>
);

/** A gear: the "Instellingen" tab. */
export const GearIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10.30 4.90 L10.72 2.49 L13.28 2.49 L13.70 4.90 L15.81 5.78 L17.82 4.37 L19.63 6.18 L18.22 8.19 L19.10 10.30 L21.51 10.72 L21.51 13.28 L19.10 13.70 L18.22 15.81 L19.63 17.82 L17.82 19.63 L15.81 18.22 L13.70 19.10 L13.28 21.51 L10.72 21.51 L10.30 19.10 L8.19 18.22 L6.18 19.63 L4.37 17.82 L5.78 15.81 L4.90 13.70 L2.49 13.28 L2.49 10.72 L4.90 10.30 L5.78 8.19 L4.37 6.18 L6.18 4.37 L8.19 5.78Z" {...stroke} strokeWidth={2.1} />
    <circle cx="12" cy="12" r="3.2" {...stroke} strokeWidth={2.2} />
  </Svg>
);

/* Sector icons (the sector choice): simple line drawings in the stroke style above. */

/** Forklift with a box on its forks: logistics. */
export const ForkliftIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 16.8V11.5h5.2l2.6 5.3M3 16.8h11.5" {...stroke} strokeWidth={1.9} />
    <path d="M4.6 11.5V7.2h3l1.4 4.3" {...stroke} strokeWidth={1.9} />
    <path d="M14.5 4.5v15h7" {...stroke} strokeWidth={1.9} />
    <rect x="16.6" y="12.6" width="4.9" height="4.6" rx="0.5" {...stroke} strokeWidth={1.9} />
    <circle cx="6" cy="19.2" r="1.6" {...stroke} strokeWidth={1.9} />
    <circle cx="11.3" cy="19.2" r="1.6" {...stroke} strokeWidth={1.9} />
  </Svg>
);

/** Hard hat: construction. */
export const HelmetIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 17v-2a7.5 7.5 0 0 1 15 0v2" {...stroke} strokeWidth={2} />
    <path d="M10 7.8v5.4M14 7.8v5.4" {...stroke} strokeWidth={2} />
    <path d="M2.5 17.5h19" {...stroke} strokeWidth={2.6} />
  </Svg>
);

/** A gear over a conveyor belt: production. */
export const ConveyorIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="7.5" r="3" {...stroke} strokeWidth={2} />
    <path
      d="M12 2.6v1.4M12 11v1.4M7.1 7.5h1.4M15.5 7.5h1.4M8.6 4.1l1 1M15.4 4.1l-1 1M8.6 10.9l1-1M15.4 10.9l-1-1"
      {...stroke}
      strokeWidth={2}
    />
    <path d="M5 15.2h14a2.6 2.6 0 0 1 0 5.2H5a2.6 2.6 0 0 1 0-5.2z" {...stroke} strokeWidth={2} />
    <circle cx="5.2" cy="17.8" r="0.9" fill="currentColor" />
    <circle cx="12" cy="17.8" r="0.9" fill="currentColor" />
    <circle cx="18.8" cy="17.8" r="0.9" fill="currentColor" />
  </Svg>
);

/** A heart held in an open hand: care. */
export const CareIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 12.6s-4.6-2.8-4.6-6.1A2.5 2.5 0 0 1 12 5.1a2.5 2.5 0 0 1 4.6 1.4c0 3.3-4.6 6.1-4.6 6.1z" {...stroke} strokeWidth={2} />
    <path d="M2.5 15h3l3.2 2.2h5.1a1.4 1.4 0 0 1 0 2.8H9.5" {...stroke} strokeWidth={2} />
    <path d="M2.5 21H14l6.2-4.3a1.5 1.5 0 0 0-1.9-2.3l-3.4 2.3" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A steaming cup on a saucer: hospitality. */
export const CupIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 10h10.5v4.8a4.6 4.6 0 0 1-4.6 4.6H9.6A4.6 4.6 0 0 1 5 14.8z" {...stroke} strokeWidth={2} />
    <path d="M15.5 11.3h1.4a2.5 2.5 0 0 1 0 5h-1.6" {...stroke} strokeWidth={2} />
    <path d="M3 21.5h15.5" {...stroke} strokeWidth={2} />
    <path d="M8.4 3.2c-1 1.2 1 2.1 0 3.6M12.2 3.2c-1 1.2 1 2.1 0 3.6" {...stroke} strokeWidth={1.8} />
  </Svg>
);

/** A spray bottle: cleaning. */
export const SprayIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6.8 12.5h7.4l.8 7.5a1.5 1.5 0 0 1-1.5 1.6H7.5A1.5 1.5 0 0 1 6 20z" {...stroke} strokeWidth={2} />
    <path d="M8.5 12.5V9.5h4v3" {...stroke} strokeWidth={2} />
    <path d="M7.5 9.5V5.5h6.8l1.7 2.2M12.6 9.5l1.6 2" {...stroke} strokeWidth={2} />
    <circle cx="19" cy="4.6" r="1" fill="currentColor" />
    <circle cx="20.8" cy="7.4" r="1" fill="currentColor" />
    <circle cx="19" cy="10.2" r="1" fill="currentColor" />
  </Svg>
);

/** A sprout under a greenhouse roof: horticulture (tuinbouw en kas). */
export const SproutIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 10.5L12 4l9 6.5" {...stroke} strokeWidth={2} />
    <path d="M12 21v-6.5" {...stroke} strokeWidth={2} />
    <path d="M12 16c-3.4 0-5-1.8-5-4.6 3.2 0 5 1.6 5 4.6zM12 14.5c0-3 1.8-4.6 5-4.6 0 2.8-1.6 4.6-5 4.6z" {...stroke} strokeWidth={1.8} />
    <path d="M7 21h10" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A wrench over a lightning bolt: technical work (metaal, elektro, installatie). */
export const WrenchIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14.6 3.4a4.6 4.6 0 0 0-5.3 6.1L3.6 15.2a1.9 1.9 0 0 0 2.7 2.7L12 12.2a4.6 4.6 0 0 0 6.1-5.3l-2.7 2.7-2.4-.6-.6-2.4z" {...stroke} strokeWidth={2} />
    <path d="M18.6 13.2l-2.4 4h3l-2.4 4" {...stroke} strokeWidth={1.9} />
  </Svg>
);

/** A car, side on: the garage. */
export const CarIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 16.5v-3.2c0-.9.6-1.6 1.5-1.8l2.6-.5 2.6-3.5h6.4l2.8 3.5 1.7.4c.9.2 1.4 1 1.4 1.9v3.2H3z" {...stroke} strokeWidth={2} />
    <path d="M9.7 7.5v3.5M7.1 11h12.3" {...stroke} strokeWidth={1.8} />
    <circle cx="7.4" cy="17" r="2" {...stroke} strokeWidth={2} />
    <circle cx="16.8" cy="17" r="2" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A round tree on its trunk, with grass at its foot: green-space work (Groen, 23 November 2026). */
export const TreeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3.5a5.5 5.5 0 0 0-4.6 8.5A4 4 0 0 0 9.5 17H14.5a4 4 0 0 0 2.1-5A5.5 5.5 0 0 0 12 3.5z" {...stroke} strokeWidth={2} />
    <path d="M12 21v-8M12 15.5l-2.2-2M12 14l2.2-2" {...stroke} strokeWidth={2} />
    <path d="M4 21h16" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A desk bell on a counter: facility services (Facilitair, 23 November 2026). */
export const DeskBellIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 17a7 7 0 0 1 14 0z" {...stroke} strokeWidth={2} />
    <path d="M12 10V8M10.5 7.5h3" {...stroke} strokeWidth={2} />
    <path d="M3 20h18" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A shield with a check mark: security guards (Beveiliging, 23 November 2026). */
export const ShieldIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3l7 2.8V11c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V5.8z" {...stroke} strokeWidth={2} />
    <path d="M8.8 12l2.2 2.2 4.2-4.4" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A loaf of bread with three cuts: the food industry (Voedingsindustrie, 23 November 2026). */
export const LoafIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 18.5V11a4.5 4.5 0 0 1 3-4.3C8.3 5.5 10 5 12 5s3.7.5 5 1.7a4.5 4.5 0 0 1 3 4.3v7.5z" {...stroke} strokeWidth={2} />
    <path d="M8.5 10l1.5 2M11.5 9.5l1.5 2M14.5 10l1.5 2" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A wheelie bin with its lid and wheel: waste and recycling (Afval en recycling, 23 November 2026). */
export const BinIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h16M10 4.5h4" {...stroke} strokeWidth={2} />
    <path d="M5.5 7l1.2 11.5h10.6L18.5 7" {...stroke} strokeWidth={2} />
    <path d="M10 10.5v5M14 10.5v5" {...stroke} strokeWidth={2} />
    <circle cx="8" cy="20.5" r="1.3" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A baby's rattle: childcare (Kinderopvang, 23 November 2026). */
export const RattleIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="9" cy="9" r="5" {...stroke} strokeWidth={2} />
    <path d="M12.6 12.6l6.4 6.4M17.5 20.5l3-3" {...stroke} strokeWidth={2} />
    <path d="M7 9h4" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A paw: the sector Dieren (4 December 2026). */
export const PawIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 12.5c-2.6 0-5 2.6-5 5 0 1.6 1.2 2.5 2.6 2.5 1 0 1.6-.6 2.4-.6s1.4.6 2.4.6c1.4 0 2.6-.9 2.6-2.5 0-2.4-2.4-5-5-5z" {...stroke} strokeWidth={2} />
    <circle cx="5.5" cy="10" r="1.8" {...stroke} strokeWidth={2} />
    <circle cx="9.3" cy="5.8" r="1.8" {...stroke} strokeWidth={2} />
    <circle cx="14.7" cy="5.8" r="1.8" {...stroke} strokeWidth={2} />
    <circle cx="18.5" cy="10" r="1.8" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A tent with its door: hotel and recreation (the campsite, the holiday park, the festival). */
export const TentIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 20L12 5l9 15z" {...stroke} strokeWidth={2} />
    <path d="M12 20l-3-6h6l-3 6" {...stroke} strokeWidth={2} />
    <path d="M2 20h20" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A question mark in a circle: "not sure yet". */
/** A house: "Ik leer voor het dagelijks leven" (src/components/Sector.tsx). */
export const HouseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 11.5 12 4.5l8 7" {...stroke} strokeWidth={2.2} />
    <path d="M6.3 10v9.2h11.4V10" {...stroke} strokeWidth={2.2} />
    <path d="M10 19v-5h4v5" {...stroke} strokeWidth={2} />
  </Svg>
);
export const QuestionIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" {...stroke} strokeWidth={2} />
    <path d="M9.4 9.4a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.7v.5" {...stroke} strokeWidth={2.2} />
    <circle cx="12" cy="17" r="1.3" fill="currentColor" />
  </Svg>
);

/*
 * Exercise pictograms on the kraft tag above each exercise: one fixed picture per kind of
 * exercise, so a learner who does not read yet still knows what to do. Stencil style: solid
 * shapes with small bridges (gaps), like letters sprayed through a cut-out sheet.
 */

/** Listen: an ear. */
export const EarIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 2.6-1.6 3.7-2.7 4.8-1 1-1.1 1.9-1.4 3.2-.3 1.6-1.4 2.5-2.9 2.5A2.9 2.9 0 0 1 7.6 18" {...stroke} strokeWidth={2.8} />
    <path d="M10 9.6a2.1 2.1 0 0 1 4.2 0c0 1.1-.8 1.6-1.5 2.1" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/** A sound card ("Hoe zeg je het?"): lips, slightly open. */
export const MouthIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.6 12c2.4-3.6 5.2-5.2 7.3-4.5.8.3 1.4.9 2.1.9s1.3-.6 2.1-.9c2.1-.7 4.9.9 7.3 4.5-2.4 4-5.6 5.8-9.4 5.8S5 16 2.6 12z" {...stroke} strokeWidth={2.4} />
    <path d="M5.4 12.1c2.2.9 4.4 1.3 6.6 1.3s4.4-.4 6.6-1.3" {...stroke} strokeWidth={2.2} />
  </Svg>
);

/**
 * "Zeg het hardop" (src/components/Exercises.tsx SayAloudLine): the lips, with two sound waves
 * coming out (the owner, 12 December 2026: it replaces three dots, which on a phone read as
 * "busy" or "more"). Standing still it already says "speak"; on "your turn" the lips move and
 * the waves light up one after the other (styles.css). Wider than high: `size` is its height.
 */
export const SayIcon = ({ size = 24, className }: IconProps) => (
  <svg className={`icon say-icon ${className ?? ''}`} viewBox="0 0 34 24" width={Math.round((size * 34) / 24)} height={size} aria-hidden focusable="false">
    <g className="say-icon-lips">
      <path d="M2.6 12c2.4-3.6 5.2-5.2 7.3-4.5.8.3 1.4.9 2.1.9s1.3-.6 2.1-.9c2.1-.7 4.9.9 7.3 4.5-2.4 4-5.6 5.8-9.4 5.8S5 16 2.6 12z" {...stroke} strokeWidth={2.4} />
      <path d="M5.4 12.1c2.2.9 4.4 1.3 6.6 1.3s4.4-.4 6.6-1.3" {...stroke} strokeWidth={2.2} />
    </g>
    <path className="say-icon-wave" d="M25 9.2a3.6 3.6 0 0 1 0 5.6" {...stroke} strokeWidth={2.4} />
    <path className="say-icon-wave" d="M28.6 6.4a7.4 7.4 0 0 1 0 11.2" {...stroke} strokeWidth={2.4} />
  </svg>
);

/** Writing: a pencil (dictation's "I can't write this yet"). */
export const PencilIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M15.2 4.6l4.2 4.2L9 19.2l-5 .8.8-5z" {...stroke} strokeWidth={2.4} />
    <path d="M13 6.8l4.2 4.2" {...stroke} strokeWidth={2.2} />
  </Svg>
);

/** Type: a keyboard. */
export const KeyboardIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="6" width="19" height="12.5" rx="2.2" {...stroke} strokeWidth={2.2} />
    <path d="M6 9.6h1.6M9.6 9.6h1.6M13.2 9.6h1.6M16.6 9.6h1.4M7.6 12.4h1.6M11.2 12.4h1.6M14.8 12.4h1.6M8 15.2h8" {...stroke} strokeWidth={2} />
  </Svg>
);

/** Match: two cards with a link between them. */
export const PairIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="1.8" y="4.5" width="8" height="11" rx="1.6" fill="currentColor" />
    <rect x="14.2" y="8.5" width="8" height="11" rx="1.6" fill="currentColor" />
    <path d="M10.8 10h1.2a1.6 1.6 0 0 1 1.6 1.6v2.4" {...stroke} strokeWidth={2} />
  </Svg>
);

/** Build a sentence: blocks stacked. */
export const BlocksIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2" y="13" width="9.2" height="7.5" rx="1.2" fill="currentColor" />
    <rect x="12.8" y="13" width="9.2" height="7.5" rx="1.2" fill="currentColor" />
    <rect x="7.4" y="3.8" width="9.2" height="7.5" rx="1.2" fill="currentColor" />
  </Svg>
);

/** Chat: two speech bubbles. */
export const BubblesIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 3.5h10a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H8.2L5 15.2v-2.7H3.5A1.5 1.5 0 0 1 2 11V5a1.5 1.5 0 0 1 1.5-1.5z" fill="currentColor" />
    <path d="M17 9.2h3a1.4 1.4 0 0 1 1.4 1.4v5.6a1.4 1.4 0 0 1-1.4 1.4h-1v2.6l-3.1-2.6h-4.5a1.4 1.4 0 0 1-1.4-1.4v-1.4" {...stroke} strokeWidth={2} />
  </Svg>
);

/** Picture choice: a framed picture (a hill and the sun). */
export const PictureIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="4" width="19" height="16" rx="1.8" {...stroke} strokeWidth={2.2} />
    <path d="M5 17.5l4.6-5.6 3.2 3.6 2.4-2.6 3.8 4.6z" fill="currentColor" />
    <circle cx="15.8" cy="8.6" r="1.8" fill="currentColor" />
  </Svg>
);

/** Meaning: a speech bubble with a question mark. */
export const AskIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 3.5h15a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H11l-4.5 4v-4h-2a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2z" {...stroke} strokeWidth={2.2} />
    <path d="M9.7 8.4a2.4 2.4 0 1 1 3.3 2.2c-.7.3-1 .8-1 1.4v.3" {...stroke} strokeWidth={2.2} />
    <circle cx="12" cy="14.6" r="1.2" fill="currentColor" />
  </Svg>
);

/** Situation: a signpost, two ways to go. */
export const SignpostIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M11 2.5h2v19h-2z" fill="currentColor" />
    <path d="M14 4h5.4l2.6 2.7-2.6 2.7H14z" fill="currentColor" />
    <path d="M10 11H4.6L2 13.7l2.6 2.7H10z" fill="currentColor" />
  </Svg>
);

/** Tip: a light bulb. */
export const BulbIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 2.5a6.5 6.5 0 0 0-3.9 11.7c.6.5.9 1 .9 1.8v.5h6V16c0-.8.3-1.3.9-1.8A6.5 6.5 0 0 0 12 2.5z" fill="currentColor" />
    <path d="M9.2 18.8h5.6M10.2 21.4h3.6" {...stroke} strokeWidth={2} />
    <path d="M12 6.5a3 3 0 0 0-3 3" fill="none" stroke="var(--icon-cut, #fff)" strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
  </Svg>
);

/** New word: a sparkle. */
export const SparkleIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M10 2.5l1.9 5.6 5.6 1.9-5.6 1.9L10 17.5l-1.9-5.6L2.5 10l5.6-1.9z" fill="currentColor" />
    <path d="M18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="currentColor" />
  </Svg>
);

/** Letter tiles: four small tiles with a stroke each, instead of a keyboard. */
export const LettersIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.5" y="3.5" width="8.2" height="8.2" rx="1.8" {...stroke} strokeWidth={2} />
    <rect x="13.3" y="3.5" width="8.2" height="8.2" rx="1.8" {...stroke} strokeWidth={2} />
    <rect x="2.5" y="13.3" width="8.2" height="8.2" rx="1.8" {...stroke} strokeWidth={2} />
    <rect x="13.3" y="13.3" width="8.2" height="8.2" rx="1.8" fill="currentColor" />
    <path d="M6.6 5.9v3.4M15.6 7.6h3.6M6.6 15.6v3.4" {...stroke} strokeWidth={2} />
  </Svg>
);

/** A circular arrow: start again (the home's resume state). */
export const RestartIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4.6 12a7.4 7.4 0 1 0 2.2-5.3M6.4 2.8v4.4h4.4" {...stroke} /></Svg>
);

/** A flag on a pole: "Iets melden" for testers (src/lib/report.ts). */
export const FlagIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 21V4" {...stroke} />
    <path d="M6 4.5h10.5l-2.4 4 2.4 4H6" {...stroke} />
  </Svg>
);

/** Stop: a filled square in a ring (the pause sheet's "Stop lesson"). */
export const StopIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <rect x="8.4" y="8.4" width="7.2" height="7.2" rx="1.4" fill="currentColor" />
  </Svg>
);

/**
 * Read aloud in the help language: a speech bubble with sound lines inside. Deliberately not the
 * Dutch speaker (a loudspeaker cone), so the two never look like the same button.
 */
export const HelpVoiceIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5 4.5h14a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2h-7.4L7 20.6v-3.5H5a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M8 9.2v3.4M12 7.8v6.2M16 9.2v3.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </Svg>
);

/** A key (the password page: "your teacher, coach or employer gives you the code"). Not a padlock or a login. */
export const KeyIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="8" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M12.2 12H21M17.5 12v3.2M20.5 12v2.4" {...stroke} strokeWidth={2.4} />
  </Svg>
);

/** An envelope: write us an e-mail (ask for a code). */
export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M3.8 7l8.2 6.2L20.2 7" {...stroke} strokeWidth={2.2} />
  </Svg>
);

/** A phone: "everything stays on this phone". */
export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.6" fill="none" stroke="currentColor" strokeWidth="2.3" />
    <path d="M10.5 17.6h3" {...stroke} strokeWidth={2.3} />
  </Svg>
);

/** A telephone handset: "tap to call" (the Hulp tab of the work-rules track). */
export const CallIcon = (p: IconProps) => (
  <Svg {...p}>
    <path
      d="M6.6 3.5h2.6l1.4 4.1-2 1.5a12 12 0 0 0 6.3 6.3l1.5-2 4.1 1.4v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1z"
      {...stroke} strokeWidth={2.2}
    />
  </Svg>
);

export const SearchIcon = (p: IconProps) => (
  <Svg {...p}><circle cx="10.5" cy="10.5" r="6" {...stroke} /><path d="M15 15l5 5" {...stroke} /></Svg>
);

export const CartIcon = (p: IconProps) => (
  <Svg {...p}><path d="M3 4h2.4l2.2 10.2h10.2L20 7H6.4" {...stroke} /><circle cx="9.4" cy="19" r="1.6" {...stroke} /><circle cx="16.6" cy="19" r="1.6" {...stroke} /></Svg>
);

/** "Spelmodus" (src/lib/play.ts): a star; `on` adds two small sparks. */
export const PlayIcon = ({ size = 24, on = true }: { size?: number; on?: boolean }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
    <path d="M12 3.5l2.5 5.2 5.6.7-4.1 3.9 1 5.6L12 16.2l-5 2.7 1-5.6-4.1-3.9 5.6-.7z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    {on && <path d="M20.5 3v2.4M19.3 4.2h2.4M3.5 17.5v2.4M2.3 18.7h2.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
  </svg>
);

/** A map pin, for "Waar woon je?" (the region). */
export const PinIcon = ({ size = 24 }: { size?: number }) => (
  <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden focusable="false">
    <path d="M12 21.2s-6.6-6.1-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.1-6.6 11.2-6.6 11.2Z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="2.4" fill="currentColor" />
  </svg>
);
