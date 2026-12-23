import type { CSSProperties } from 'react';
import { Character, type CharacterId, type Mood } from './Characters';

/** Who stands where on the start screens, and what they do: Bram waves, the others keep their own pose. */
const CREW: readonly { who: CharacterId; mood: Mood }[] = [
  { who: 'amina', mood: 'pleased' },
  { who: 'bram', mood: 'wave' },
  { who: 'jada', mood: 'pleased' },
  { who: 'henk', mood: 'pleased' },
];

/** One gabled house of the skyline, its foot on the ground line (y 150). */
const house = (x: number, w: number, h: number) => `M${x} 150V${150 - h}L${x + w / 2} ${150 - h - w * 0.55}L${x + w} ${150 - h}V150Z`;

/** Behind the four: a low sun and a Dutch street with a mill and a factory, in one quiet tone (decor: nothing to tap). */
function Skyline() {
  return (
    <svg className="crew-back" viewBox="0 -44 360 194" aria-hidden focusable="false">
      <circle className="crew-sun" cx="180" cy="64" r="96" />
      <g className="crew-town">
        <path d={house(4, 34, 72) + house(38, 30, 92) + house(118, 32, 104) + house(150, 28, 122) + house(178, 34, 100) + house(212, 30, 116) + house(240, 16, 88)} />
        {/* The factory: a saw-tooth roof with a skylight in each tooth, and a row of windows (no
            chimney: the owner's choice, 23 December 2026) */}
        <path fillRule="evenodd" d="M256 150V10L288 -22V10L320 -22V10L352 -22V150ZM272 5L283 -6V5ZM304 5L315 -6V5ZM336 5L347 -6V5ZM264 24V40H278V24ZM330 24V40H344V24ZM330 50V66H344V50ZM264 50V66H278V50Z" />
        {/* The mill: a tapering body, a cap, and four sails that turn */}
        <path d="M68 150L79 20H101L112 150ZM77 20Q90 -2 103 20Z" />
        <g className="crew-sails">
          <path d="M88.8 14V-36H91.2V14ZM91.2 -32H99V4H91.2ZM88.8 14V64H91.2V14ZM88.8 24H81V60H88.8ZM90 12.8H140V15.2H90ZM100 15.2H136V23H100ZM90 12.8H40V15.2H90ZM80 12.8H44V5H80Z" />
        </g>
      </g>
    </svg>
  );
}

/**
 * The four colleagues of the start screen and the language choice, standing behind the name. The
 * styles and the motion are in index.html (the splash shows before any stylesheet is here), under
 * `.crew`. `enter`: they come up from behind the name, only in index.html's own copy, so nothing
 * jumps down again when React takes over.
 */
export function Crew({ enter = false }: { enter?: boolean }) {
  return (
    <div className={`crew ${enter ? 'crew-enter' : ''}`} aria-hidden="true" dir="ltr">
      <Skyline />
      <div className="crew-row">
        {CREW.map(({ who, mood }, i) => (
          <span key={who} className="crew-one" style={{ '--i': i } as CSSProperties}><Character who={who} mood={mood} size={116} /></span>
        ))}
      </div>
    </div>
  );
}
