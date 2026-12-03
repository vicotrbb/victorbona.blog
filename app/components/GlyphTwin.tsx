"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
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

type Post = { title: string; href: string };
const layerOf = (id: number): Layer | null => (id === 2 ? "systems" : id === 3 ? "papers" : id >= 4 ? "writing" : null);

// Home hero. The server sends the first frame of both grids and CSS shows one, so the scene
// is complete and its height is settled before any script runs. The scene can be turned by
// dragging or with the arrow keys, and its objects are links: the built assets, the pass, and
// one field mark per post.
export function GlyphTwin({ tracks, posts, initial }: { tracks: Track[]; posts: Post[]; initial: { wide: Run[][]; small: Run[][] } }) {
  const router = useRouter();
  const [lines, setLines] = useState(initial);
  const [legend, setLegend] = useState<Layer | null>(null);
  const [hover, setHover] = useState(0); // pick id under the pointer
  const [grabbing, setGrabbing] = useState(false);
  const cam = useRef({ angle: TWIN.angle as number, time: TWIN.time as number });
  const pick = useRef(new Int16Array(0));
  const size = useRef<{ cols: number; rows: number }>(TWIN);
  const held = useRef(false); // the orbit waits while the pointer is on the scene
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const focus = legend ?? layerOf(hover);

  const draw = (advance: boolean) => {
    if (advance) {
      if (!held.current) cam.current.angle += 0.012;
      cam.current.time += 0.1;
    }
    // Only the visible grid is redrawn.
    const small = matchMedia("(max-width: 639.98px)").matches;
    const grid = small ? { ...TWIN, ...TWIN_SMALL } : TWIN;
    if (pick.current.length !== grid.cols * grid.rows) pick.current = new Int16Array(grid.cols * grid.rows);
    size.current = grid;
    const frame = renderScene({ ...grid, ...cam.current, focus, marks: posts.length, pick: pick.current });
    setLines((prev) => (small ? { ...prev, small: frame } : { ...prev, wide: frame }));
  };
  const { ref: box, paused, canMove, toggle } = useGlyphLoop(draw, [focus]);

  // The object at the pointer, with one cell of slack: the targets are single characters.
  const idAt = (e: React.PointerEvent<HTMLDivElement>) => {
    const pre = Array.from(e.currentTarget.querySelectorAll("pre")).find((p) => p.offsetParent);
    if (!pre) return 0;
    const r = pre.getBoundingClientRect(), { cols, rows } = size.current;
    const cx = Math.floor(((e.clientX - r.left) / r.width) * cols), cy = Math.floor(((e.clientY - r.top) / r.height) * rows);
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const x = cx + dx, y = cy + dy;
      if (x >= 0 && x < cols && y >= 0 && y < rows && pick.current[y * cols + x] >= 2) return pick.current[y * cols + x];
    }
    return 0;
  };
  const hrefOf = (id: number) => (id >= 4 ? posts[id - 4]?.href : tracks.find((t) => t.id === layerOf(id))?.href);
  const turn = (by: number) => {
    cam.current.angle += by;
    draw(false);
  };
  const target = hover >= 4 ? posts[hover - 4]?.title : hover >= 2 ? `open ${layerOf(hover)}` : null;

  return (
    <div>
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-label="Synthetic site drawn in characters. Left and right arrows turn it."
        className="touch-pan-y select-none"
        style={{ cursor: hover ? "pointer" : grabbing ? "grabbing" : "grab" }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          turn(e.key === "ArrowLeft" ? 0.15 : -0.15);
        }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          held.current = true;
          const d = drag.current;
          if (!d) return setHover(idAt(e));
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) < 4) return;
          d.moved = true;
          d.x = e.clientX;
          setGrabbing(true);
          setHover(0);
          turn(-dx * 0.008);
        }}
        onPointerUp={(e) => {
          const href = drag.current && !drag.current.moved ? hrefOf(idAt(e)) : undefined;
          drag.current = null;
          setGrabbing(false);
          if (href) router.push(href);
        }}
        onPointerCancel={() => {
          drag.current = null;
          setGrabbing(false);
        }}
        onPointerLeave={() => {
          held.current = false;
          setHover(0);
        }}
      >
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
              onMouseEnter={() => setLegend(track.id)}
              onMouseLeave={() => setLegend(null)}
              onFocus={() => setLegend(track.id)}
              onBlur={() => setLegend(null)}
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
        <span data-target className={`min-w-0 sm:truncate ${target ? "text-[var(--text)]" : ""}`}>{target ?? "drag to turn it. click a mark, a line or the pass to open it."}</span>
        {canMove && <PauseButton paused={paused} toggle={toggle} />}
      </p>
    </div>
  );
}
