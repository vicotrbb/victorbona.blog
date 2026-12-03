// Pure module: imported directly by node in tests, so no next/* or path aliases.
// The glyph twin: one synthetic site cut out of the ground as a block (terrain, a benched pit,
// strata on its cut faces, a pipeline, a powerline, field marks and a satellite pass), drawn on
// a character grid. Glyph density is light.

export type Layer = "compendium" | "systems" | "papers" | "writing";
// d/p/m/l: phosphor from deep to lit. c: copper (software), e: ember, copper when it carries
// a signal. v: verdigris (research). t: text.
export type Tone = "" | "d" | "p" | "m" | "l" | "c" | "e" | "v" | "t";
export type Run = { text: string; tone: Tone };

export type Scene = {
  cols: number;
  rows: number;
  angle: number;
  time?: number; // drives the pass, the flow in the pipe, the signal on the wires, the marks
  seed?: number; // 0 is the site itself; any other value is a different terrain (covers)
  zoom?: number;
  oy?: number; // vertical centre, as a fraction of rows
  focus?: Layer | null; // every other layer falls back to the dark ground tones
  marks?: number; // field marks drawn for the writing layer
  // Filled with what each cell shows: 0 nothing, 1 ground, 2 built assets, 3 the pass, 4 + k field mark k.
  pick?: Int16Array;
};

const RAMP = ".,:;-=+*#%@";
const STRATA = "=:.";
const BASE = -0.45; // world height of the block's underside

// The home hero's first frame, shared by the server render and the live scene.
export const TWIN = { cols: 92, rows: 38, angle: 0.7, time: 8, oy: 0.5 } as const;
// Below 640px the grid has fewer, larger cells.
export const TWIN_SMALL = { cols: 60, rows: 26, oy: 0.47 } as const;

export function seedOf(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296 * 40 + 1;
}

const frac = (n: number) => n - Math.floor(n);
const noise = (a: number, b: number) => frac(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);

export function renderScene({ cols, rows, angle, time = 0, seed = 0, zoom = 1, oy = 0.5, focus = null, marks = 0, pick }: Scene): Run[][] {
  let id = 0;
  pick?.fill(0);
  const n = cols * rows;
  const ch = new Array<string>(n).fill(" ");
  const tone = new Array<Tone>(n).fill("");
  const zb = new Float32Array(n).fill(-9);
  const ca = Math.cos(angle), sa = Math.sin(angle);
  const U = cols * 0.33 * zoom; // cells per world unit, horizontally
  const V = 0.526 * U; // cells per world unit of height

  const h = (x: number, z: number) => {
    const v = 0.22 * Math.sin(3 * x + 1 + seed) * Math.cos(2.3 * z + seed * 0.7) + 0.13 * Math.sin(5.1 * x + 2 * z + seed * 1.3) + 0.08 * Math.cos(7 * z - x);
    const d = Math.exp(-((x - 0.35) ** 2 + (z + 0.3) ** 2) / 0.04);
    return v - (Math.round(d * 5) / 5) * 0.4; // quantised depth: the pit's benches
  };
  const on = (layer: Layer) => !focus || focus === layer;
  const put = (sx: number, sy: number, d: number, c: string, t: Tone) => {
    if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) return;
    const i = sy * cols + sx;
    if (d >= zb[i]) { zb[i] = d; ch[i] = c; tone[i] = t; if (pick) pick[i] = id; }
  };
  const at = (x: number, y: number, z: number) => {
    const zr = x * sa + z * ca;
    return [Math.round(cols / 2 + (x * ca - z * sa) * U), Math.round(rows * oy + zr * 0.295 * U - y * V), zr] as const;
  };
  const plot = (x: number, y: number, z: number, c: string, t: Tone, bias = 0) => {
    const [sx, sy, d] = at(x, y, z);
    put(sx, sy, d + bias, c, t);
  };

  // compendium: the ground. Each sample also closes the cells under it, so a slope facing the
  // camera reads as a face instead of a gap, and the block's cut edges show their strata.
  const ground = on("compendium");
  id = 1;
  const N = Math.min(420, Math.ceil(U * 3.2)); // about 1.6 samples per cell
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const x = (i / N) * 2 - 1, z = (j / N) * 2 - 1, y = h(x, z);
    const lum = Math.max(0, Math.min(1, 0.42 + y * 0.9 + (h(x + 0.03, z) - y) * 6 - (h(x, z + 0.03) - y) * 3));
    const [sx, sy, d] = at(x, y, z);
    put(sx, sy, d, RAMP[Math.round(lum * (RAMP.length - 1))], ground ? (lum > 0.72 ? "l" : lum > 0.42 ? "m" : "p") : lum > 0.6 ? "m" : "p"); // out of focus the ground keeps its shape, not its light
    if (i === 0 || i === N || j === 0 || j === N) {
      const end = sy + Math.round((y - BASE) * V);
      for (let s = sy + 1; s <= end; s++) {
        // layers two cells thick, set by the world height of the cell so they run true along the face
        const band = Math.floor(((rows * oy + d * 0.295 * U - s) / 2) + 400) % 3;
        put(sx, s, d - 0.03, STRATA[band], band === 0 && ground ? (focus ? "m" : "p") : "d");
      }
    } else {
      const shade = RAMP[Math.round(lum * 0.5 * (RAMP.length - 1))];
      put(sx, sy + 1, d - 0.05, shade, "p");
      put(sx, sy + 2, d - 0.05, shade, "d");
    }
  }

  // systems: the built assets. Flow runs down the pipe; a signal runs along the wires.
  id = 2;
  const sys: Tone = on("systems") ? "c" : "p", live: Tone = on("systems") ? "e" : "p";
  const step = 0.3 / U;
  for (let u = 0; u <= 1; u += step) {
    const x = -0.95 + 1.9 * u, z = 0.5 + 0.2 * Math.sin(4 * u);
    plot(x, h(x, z) + 0.04, z, "=", frac(u * 5 - time * 0.12) < 0.07 ? live : sys, 0.3);
  }
  const towers = Array.from({ length: 6 }, (_, k) => { const x = -0.82 + 0.33 * k, z = -0.78 + 0.08 * Math.sin(k * 2); return [x, h(x, z), z] as const; });
  const spark = frac(time * 0.08) * (towers.length - 1);
  towers.forEach((p, k) => {
    for (let s = 1; s <= 3; s++) plot(p[0], p[1] + 0.055 * s, p[2], s === 3 ? "T" : "|", sys, 0.1);
    const q = towers[k + 1];
    if (q) for (let u = 0.08; u < 0.95; u += 0.06) plot(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + 0.165 - 0.05 * Math.sin(Math.PI * u), p[2] + (q[2] - p[2]) * u, "~", Math.abs(k + u - spark) < 0.12 ? live : sys, 0.1);
  });

  // writing: field marks on a fixed low-discrepancy walk. Now and then one reports in.
  for (let k = 0; k < marks; k++) {
    id = 4 + k;
    const x = ((k * 0.618034) % 1) * 1.8 - 0.9, z = ((k * 0.754878) % 1) * 1.8 - 0.9;
    const lit = on("writing") && (k * 7 + Math.floor(time * 1.2)) % 17 === 0;
    plot(x, h(x, z) + 0.02, z, lit ? "*" : "+", !on("writing") ? "p" : lit ? "l" : "t", 0.06);
  }

  // papers: the satellite pass, its track, and a beam down to the first thing it sees.
  if (rows > 4) {
    const pap: Tone = on("papers") ? "v" : "p";
    const sx = Math.floor((time * 5) % (cols + 16)) - 8;
    for (let k = 3; k < 12; k += 2) { const x = sx - k; if (x >= 0 && x < cols && ch[cols + x] === " ") { ch[cols + x] = "."; tone[cols + x] = "d"; } }
    "<o>".split("").forEach((c, i) => { const x = sx - 1 + i; if (x >= 0 && x < cols) { ch[cols + x] = c; tone[cols + x] = pap; if (pick) pick[cols + x] = 3; } });
    if (sx >= 0 && sx < cols) {
      let hit = 2;
      while (hit < rows && ch[hit * cols + sx] === " ") hit++;
      // no beam over empty space: it only draws when it lands on the site
      if (hit < rows) {
        for (let y = 2; y < hit; y++) if ((y + Math.floor(time * 4)) % 3) { ch[y * cols + sx] = ":"; tone[y * cols + sx] = pap; if (pick) pick[y * cols + sx] = 3; }
        if (on("papers")) for (let k = -1; k <= 1; k++) if (sx + k >= 0 && sx + k < cols && ch[hit * cols + sx + k] !== " ") tone[hit * cols + sx + k] = "l";
      }
    }
  }

  // a few far lights in the empty cells, so the block sits in a space
  for (let i = 0; i < n; i++) if (ch[i] === " " && noise(i % cols, Math.floor(i / cols)) < 0.007) {
    ch[i] = ".";
    tone[i] = noise(i, Math.floor(time / 2.5)) < 0.3 ? "p" : "d";
  }

  return toRuns(ch, tone, cols, rows);
}

function toRuns(ch: string[], tone: Tone[], cols: number, rows: number): Run[][] {
  const out: Run[][] = [];
  for (let y = 0; y < rows; y++) {
    const line: Run[] = [];
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x, last = line[line.length - 1];
      if (last && last.tone === tone[i]) last.text += ch[i]; else line.push({ text: ch[i], tone: tone[i] });
    }
    out.push(line);
  }
  return out;
}

// The inner pages. Each one is a different instrument from the two companies:
// site:     the whole twin, turning (Tesar)
// corridor: an inspection pass along a pipeline and a powerline (Tesar, systems)
// search:   agents search wide, a proof decides which branch survives (Daedalus lab, papers)
// contour:  a survey sweep over a contour map; the marks are the posts (Tesar, writing)
// strata:   a core drilled through nine layers, one per annex (Tesar, compendium)
// globe:    an orbit around the planet (profile)
// radar:    a sweep that finds nothing (404)
export type View = "site" | "corridor" | "search" | "contour" | "strata" | "globe" | "radar";
export type Frame = { cols: number; rows: number; time: number; seed?: number; marks?: number };

export function renderView(view: View, { cols, rows, time, seed = 0, marks = 0 }: Frame): Run[][] {
  if (view === "site") return renderScene({ cols, rows, angle: 0.7 + time * 0.12, time, marks, oy: 0.47 });
  const ch = new Array<string>(cols * rows).fill(" ");
  const tone = new Array<Tone>(cols * rows).fill("");
  const set = (x: number, y: number, c: string, t: Tone) => {
    x = Math.round(x); y = Math.round(y);
    if (x >= 0 && x < cols && y >= 0 && y < rows) { ch[y * cols + x] = c; tone[y * cols + x] = t; }
  };
  const text = (x: number, y: number, str: string, t: Tone) => str.split("").forEach((c, i) => set(x + i, y, c, t));
  const cx = (cols - 1) / 2, cy = (rows - 1) / 2;
  const TAU = Math.PI * 2;

  if (view === "corridor") {
    const pan = Math.floor(time * 3), SPAN = 18;
    const g = (wx: number) => Math.round(rows * 0.68 + 1.3 * Math.sin(wx * 0.07 + seed) + 0.9 * Math.sin(wx * 0.031 + 2));
    for (let x = 0; x < cols; x++) {
      const wx = x + pan, gy = g(wx), m = ((wx % SPAN) + SPAN) % SPAN;
      for (let y = gy; y < rows; y++) set(x, y, y === gy ? "-" : y - gy < 3 ? ":" : ".", y === gy ? "m" : y - gy < 3 ? "p" : "d");
      set(x, gy - 1, "=", frac((wx - time * 8) / 16) < 0.14 ? "e" : "c"); // flow in the pipe
      if (m === 0) {
        for (let y = gy - 7; y <= gy - 2; y++) set(x, y, "|", "c");
        set(x, gy - 8, "T", "c");
      } else {
        const a = wx - m, u = m / SPAN;
        const wy = g(a) - 8 + (g(a + SPAN) - g(a)) * u + 2.2 * Math.sin(Math.PI * u);
        set(x, wy, "~", frac((wx - time * 13) / 45) < 0.07 ? "e" : "c"); // signal on the wire
      }
    }
    // the inspection: it looks down and lights what it lands on
    const sx = Math.round(cx + Math.sin(time * 0.3) * cols * 0.3);
    text(sx - 1, 0, "<o>", "v");
    for (let y = 1; y < rows; y++) {
      if (ch[y * cols + sx] !== " ") { for (let k = -1; k <= 1; k++) if (ch[y * cols + sx + k] !== " ") tone[y * cols + sx + k] = "l"; break; }
      if ((y + Math.floor(time * 4)) % 3) set(sx, y, ":", "v");
    }
  }

  if (view === "search") {
    const T = 20, cyc = Math.floor(time / T), p = time - cyc * T; // the last third holds the result
    const win = Math.floor(noise(seed + 1, cyc) * 12), wa = win >> 2, wb = (win >> 1) & 1, wc = win & 1;
    const xs = [2, 14, 27, 40].map((x) => Math.round((x * cols) / 54));
    const edge = (x0: number, y0: number, x1: number, y1: number, start: number, t: Tone, end: string) => {
      const f = Math.max(0, Math.min(1, (p - start) / 1.6)), len = x1 - x0 - 1, dy = Math.abs(y1 - y0), sg = Math.sign(y1 - y0);
      for (let i = 1; i <= Math.floor(len * f); i++) set(x0 + i, y0 + sg * Math.min(i, dy), i <= dy ? (sg > 0 ? "\\" : "/") : "-", t);
      if (f === 1) set(x1, y1, end, t);
    };
    const root = Math.round(cy);
    for (let a = 0; a < 3; a++) {
      const k1 = a === wa ? 99 : 8.5 + noise(a, cyc + seed);
      const y1 = Math.round(cy + (a - 1) * rows * 0.29);
      for (let b = 0; b < 2; b++) {
        const k2 = Math.min(k1, a === wa && b === wb ? 99 : 6.5 + noise(a * 2 + b + 7, cyc + seed) * 3.5);
        const y2 = y1 + (b ? 2 : -2);
        for (let c = 0; c < 2; c++) {
          const leaf = a * 4 + b * 2 + c, won = leaf === win;
          const k3 = Math.min(k2, won ? 99 : 7 + noise(leaf + 20, cyc + seed) * 4);
          const y3 = y2 + (c ? 1 : -1);
          edge(xs[2], y2, xs[3], y3, 5.2 + noise(leaf, seed) * 1.5, p > k3 ? "d" : won && p > 12 ? "l" : "v", p > k3 ? "x" : "o");
          if (won && p > 12.5) text(xs[3] + 2, y3, "qed", "l");
        }
        edge(xs[1], y1, xs[2], y2, 2.6 + noise(a * 2 + b, seed), p > k2 ? "d" : a === wa && b === wb && p > 12 ? "l" : "v", "o");
      }
      edge(xs[0], root, xs[1], y1, 0.4 + a * 0.4, p > k1 ? "d" : a === wa && p > 12 ? "l" : "v", "o");
    }
    set(xs[0], root, "o", p > 12 ? "l" : "v");
  }

  if (view === "contour") {
    const W = cols * 2, k = TAU / W, pan = Math.floor(time * 1.2);
    const hh = (wx: number, y: number) => Math.floor((Math.sin(wx * k + seed) * Math.cos(y * 0.3 + seed * 0.7) + 0.6 * Math.sin(wx * k * 2 + y * 0.22 + seed * 1.3) + 0.4 * Math.cos(wx * k * 3 - y * 0.45)) * 2.2 + 8);
    const sweep = Math.floor((time * 7) % (cols + 12));
    const fresh = (x: number) => sweep - x >= 0 && sweep - x < 5; // just surveyed
    for (let y = 1; y < rows; y++) for (let x = 0; x < cols; x++) {
      const wx = x + pan, lv = hh(wx, y), r = hh(wx + 1, y), d = hh(wx, y + 1);
      if (lv !== r || lv !== d) set(x, y, lv === r ? "-" : lv === d ? "|" : (r > lv) === (d > lv) ? "/" : "\\", fresh(x) ? "l" : lv >= 9 ? "m" : lv >= 7 ? "p" : "d");
      else if (x === sweep && y % 2) set(x, y, ":", "v");
    }
    for (let i = 0; i < marks; i++) {
      const x = (((frac(i * 0.618034) * W - pan) % W) + W) % W;
      if (x < cols) set(x, 1 + frac(i * 0.754878) * (rows - 2), fresh(Math.round(x)) ? "*" : "+", fresh(Math.round(x)) ? "l" : "t");
    }
    text(sweep - 1, 0, "<o>", "v");
  }

  if (view === "strata") {
    const L = 9, FILL = "-.=:~,#;+";
    const T = 13, cyc = Math.floor(time / T), p = time - cyc * T;
    const bx = Math.floor(6 + noise(cyc, seed + 3) * (cols - 12));
    const bound = (i: number, x: number) => 3 + (i * (rows - 4)) / L + 1.1 * Math.sin(x * 0.09 + i * 1.3 + seed) + 0.5 * Math.sin(x * 0.23 + i * 2.1);
    const layer = (x: number, y: number) => { let i = -1; while (i + 1 < L && bound(i + 1, x) <= y) i++; return i; };
    const top = Math.ceil(bound(0, bx)), head = Math.min(rows - 1, top + Math.floor(p * 2.4)), at = layer(bx, head);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = layer(x, y);
      // logged layers keep their tone, the one at the drill head is lit, the rest wait in the dark
      if (i >= 0) set(x, y, FILL[i], i > at ? "d" : i < at ? (i % 2 ? "p" : "m") : Math.abs(x - bx) < 5 ? "l" : "m");
    }
    text(bx - 1, top - 1, "[#]", "t");
    for (let y = top; y < head; y++) set(bx, y, "|", "t");
    set(bx, head, "V", "l");
  }

  if (view === "globe") {
    const R = rows * 0.42;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const u = (x - cx) / (R * 2), v = (y - cy) / R, r2 = u * u + v * v;
      if (r2 > 1) continue;
      const z = Math.sqrt(1 - r2), lon = Math.atan2(u, z) + time * 0.22 + seed, lat = Math.asin(v);
      const land = Math.sin(lon * 2) * Math.cos(lat * 2.3) + 0.55 * Math.sin(lon * 5 + lat * 3) + 0.3 * Math.cos(lat * 6 - lon) > 0.25;
      const lum = Math.max(0, Math.min(1, (z * 0.76 - u * 0.5 - v * 0.4) * 0.8));
      if (land) set(x, y, RAMP[Math.round(lum * (RAMP.length - 1))], lum > 0.7 ? "l" : lum > 0.4 ? "m" : "p");
      else set(x, y, r2 > 0.88 ? ":" : ".", "d");
    }
    for (let j = 9; j >= 0; j--) {
      const a = time * 0.7 - j * 0.09, ox = Math.cos(a) * 1.28, oy = 0.4 * Math.sin(a + 1);
      if (Math.sin(a) < 0 && ox * ox + oy * oy < 1) continue; // behind the planet
      if (j) set(cx + ox * R * 2, cy + oy * R, ".", "v"); else text(Math.round(cx + ox * R * 2) - 1, Math.round(cy + oy * R), "<o>", "v");
    }
  }

  if (view === "radar") {
    const R = rows * 0.46;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const u = (x - cx) / (R * 2), v = (y - cy) / R, r = Math.hypot(u, v);
      if (r > 1.03) continue;
      const behind = (((time * 1.1 - Math.atan2(v, u)) % TAU) + TAU) % TAU; // how long ago the sweep passed
      if (behind < 0.14) set(x, y, "*", "l");
      else if (behind < 1) set(x, y, behind < 0.45 ? ":" : ".", behind < 0.45 ? "m" : "p");
      else if (Math.abs(r - 1) < 0.07 || Math.abs(r - 0.55) < 0.06) set(x, y, ".", "d");
    }
    set(cx, cy, "+", "t");
  }

  return toRuns(ch, tone, cols, rows);
}
