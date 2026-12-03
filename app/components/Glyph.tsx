import { renderView, seedOf, type Frame, type Run, type View } from "app/lib/glyph";
import { GlyphBlock } from "./GlyphScene";

const TONES = ["d", "p", "m", "l", "c", "e", "v", "t"] as const;

// No hooks here: the server renders first frames with it and the live scenes reuse it.
// One full-grid layer per tone, stacked. A frame only swaps text inside boxes that never
// move, so a running scene causes no layout shift (runs as inline spans did, ten times a second).
export function GlyphLines({ lines }: { lines: Run[][] }) {
  return (
    <div className="glyph" aria-hidden="true">
      {TONES.map((tone) => (
        <pre key={tone} className={`g-${tone}`}>
          {lines.map((line) => line.map((run) => (run.tone === tone ? run.text : " ".repeat(run.text.length))).join("")).join("\n")}
        </pre>
      ))}
    </div>
  );
}

// Each inner page runs its own instrument; a post or paper seeds its own from the slug.
// The server draws the first frame, the client keeps it running.
const plates = {
  systems: { view: "corridor", time: 4 },
  papers: { view: "search", time: 13 },
  proof: { view: "search", time: 13 },
  writing: { view: "contour", time: 3 },
  cover: { view: "contour", time: 3 },
  compendium: { view: "strata", time: 8 },
  station: { view: "globe", time: 2 },
  tesar: { view: "site", time: 0 },
  daedalus: { view: "search", time: 13 },
  lost: { view: "radar", time: 1, rows: 15 },
} satisfies Record<string, { view: View; time: number; rows?: number }>;

export function GlyphPlate({ scene, seed, marks, control, className = "" }: { scene: keyof typeof plates; seed?: string; marks?: number; control?: boolean; className?: string }) {
  const { view, ...rest } = plates[scene];
  const frame: Frame = { cols: 54, rows: 24, marks, seed: seed ? seedOf(seed) : 0, ...rest };
  return <GlyphBlock view={view} frame={frame} initial={renderView(view, frame)} control={control} className={className} />;
}
