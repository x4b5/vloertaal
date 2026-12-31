import type { CSSProperties } from 'react';

/** Raise it when public/welkom/* changes, so a phone does not keep the old drawing. */
const V = 6;

/** From back to front: who stands where (src/dev/WelkomArt.tsx). `ogen`: how often they blink. */
const CREW = [['amina', '5.1s'], ['henk', '4.7s'], ['jada', '3.8s'], ['bram', '4.2s']] as const;

/** One layer of the drawing: every file has the same size, so they lie exactly on top of each other. */
function Laag({ id, className }: { id: string; className?: string }) {
  return <img className={className} src={`./welkom/${id}?v=${V}`} width="360" height="194" alt="" draggable="false" />;
}

/**
 * The four colleagues of the start screen and the language choice, standing behind the name on the work
 * floor of a hall (the owner's choice, 25 December 2026): a crane brings a crate in and Bram waves.
 * The drawing is in files of its own, public/welkom, made by scripts/icons/make-welkom.cjs from
 * src/dev/WelkomArt.tsx: it costs the start file nothing. The styles and the motion are in index.html
 * (the splash shows before any stylesheet is here), under `.crew`. `enter`: they come up from behind
 * the name, only in index.html's own copy, so nothing jumps down again when React takes over.
 */
export function Crew({ enter = false }: { enter?: boolean }) {
  return (
    <div className={`crew ${enter ? 'crew-enter' : ''}`} aria-hidden="true" dir="ltr">
      <Laag id="werkvloer.svg" className="crew-back" />
      <Laag id="kraan.webp" className="crew-crane" />
      {CREW.map(([who, blink], i) => (
        <span key={who} className="crew-one" style={{ '--i': i, '--blink': blink } as CSSProperties}>
          <Laag id={`${who}.webp`} />
          <Laag id={`ogen-${who}.webp`} className={`crew-eyes crew-${who}`} />
          {who === 'bram' && <Laag id="arm.webp" className="crew-arm" />}
        </span>
      ))}
    </div>
  );
}
