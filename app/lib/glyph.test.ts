import { test } from "node:test";
import assert from "node:assert/strict";
import { renderScene, renderView, seedOf } from "./glyph.ts";

const text = (rows: ReturnType<typeof renderScene>) => rows.map((r) => r.map((x) => x.text).join(""));

test("grid is exact and deterministic", () => {
  const a = renderScene({ cols: 60, rows: 20, angle: 0.7, time: 3 });
  assert.equal(a.length, 20);
  for (const line of text(a)) assert.equal(line.length, 60);
  assert.deepEqual(a, renderScene({ cols: 60, rows: 20, angle: 0.7, time: 3 }));
});

test("every layer draws, and focus dims the others", () => {
  const tones = (focus?: "systems") => new Set(renderScene({ cols: 92, rows: 32, angle: 0.7, time: 8, marks: 39, focus }).flat().map((r) => r.tone));
  for (const t of ["d", "p", "m", "l", "c", "v", "t"]) assert.ok(tones().has(t as never), t);
  for (const t of ["l", "v", "t"]) assert.ok(!tones("systems").has(t as never), t);
  assert.ok(tones("systems").has("c"));
});

test("a seed changes the terrain", () => {
  assert.notDeepEqual(text(renderScene({ cols: 60, rows: 20, angle: 0.7, seed: seedOf("a") })), text(renderScene({ cols: 60, rows: 20, angle: 0.7, seed: seedOf("b") })));
});

test("every view fills an exact grid, moves, and repeats for the same frame", () => {
  for (const view of ["site", "corridor", "search", "contour", "strata", "globe", "radar"] as const) {
    const at = (time: number) => renderView(view, { cols: 54, rows: 24, time, marks: 20 });
    assert.equal(at(5).length, 24, view);
    for (const line of text(at(5))) assert.equal(line.length, 54, view);
    assert.ok(text(at(5)).join("").trim().length > 40, view);
    assert.deepEqual(at(5), at(5), view);
    assert.notDeepEqual(at(5), at(7), view);
  }
});

test("pick names what each cell shows", () => {
  const pick = new Int16Array(92 * 38);
  renderScene({ cols: 92, rows: 38, angle: 0.7, time: 8, oy: 0.5, marks: 5, pick });
  const ids = new Set(Array.from(pick));
  for (const id of [0, 1, 2, 3]) assert.ok(ids.has(id), String(id));
  assert.ok(Array.from(ids).some((id) => id >= 4), "a field mark");
  assert.ok(Math.max(...Array.from(pick)) <= 8);
});
