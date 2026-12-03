"use client";

import { useRef, useState } from "react";
import { renderScene, TWIN, TWIN_SMALL, type Layer, type Run } from "app/lib/glyph";
import { GlyphLines } from "./Glyph";
import { PauseButton, useGlyphLoop } from "./GlyphScene";

export type Track = { id: Layer; label: string; href: string; count: number };

// The legend teaches the scene: each track shows the glyph that draws it.
const swatch: Record<Layer, [string, string]> = {
  systems: ["=", "g-c"],
  papers: ["<o>", "g-v"],
  writing: ["+", "g-t"],
  compendium: ["#", "g-m"],
};

// Home hero. The server sends the first frame of both grids and CSS shows one, so the scene
// is complete and its height is settled before any script runs.
export function GlyphTwin({ tracks, initial }: { tracks: Track[]; initial: { wide: Run[][]; small: Run[][] } }) {
  const [lines, setLines] = useState(initial);
  const [focus, setFocus] = useState<Layer | null>(null);
  const cam = useRef({ angle: TWIN.angle as number, time: TWIN.time as number });
  const marks = tracks.find((t) => t.id === "writing")?.count;
  const { ref: box, paused, canMove, toggle } = useGlyphLoop((advance) => {
    if (advance) {
      cam.current.angle += 0.012;
      cam.current.time += 0.1;
    }
    // Only the visible grid is redrawn.
    const small = matchMedia("(max-width: 639.98px)").matches;
    const frame = renderScene({ ...TWIN, ...(small ? TWIN_SMALL : {}), ...cam.current, focus, marks });
    setLines((prev) => (small ? { ...prev, small: frame } : { ...prev, wide: frame }));
  }, [focus, marks]);

  return (
    <div>
      <div ref={box}>
        {/* The visibility classes sit on wrappers: .glyph-fit sets its own display. */}
        <div className="sm:hidden">
          <div className="glyph-fit" style={{ "--cols": TWIN_SMALL.cols } as React.CSSProperties}>
            <GlyphLines lines={lines.small} />
          </div>
        </div>
        <div className="hidden sm:block">
          <div className="glyph-fit" style={{ "--cols": TWIN.cols } as React.CSSProperties}>
            <GlyphLines lines={lines.wide} />
          </div>
        </div>
      </div>
      <ol className="mt-4 grid grid-cols-2 border-l border-t border-[var(--line)] font-mono text-xs">
        {tracks.map((track) => (
          <li key={track.id} className="border-b border-r border-[var(--line)]">
            <a
              href={track.href}
              onMouseEnter={() => setFocus(track.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(track.id)}
              onBlur={() => setFocus(null)}
              className={`flex items-baseline gap-2 px-3 py-3 transition-colors duration-150 ${focus === track.id ? "font-bold text-[var(--text)]" : "text-[var(--dim)]"}`}
            >
              <span aria-hidden="true" className={swatch[track.id][1]}>{swatch[track.id][0]}</span>
              <span>{track.label}</span>
              <span className="ml-auto tabular-nums text-[var(--text)]">{track.count}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-baseline justify-between gap-4 font-mono text-xs text-[var(--dim)]">
        <span>synthetic site, drawn live in characters</span>
        {canMove && <PauseButton paused={paused} toggle={toggle} />}
      </p>
    </div>
  );
}
