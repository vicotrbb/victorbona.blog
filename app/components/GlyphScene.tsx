"use client";

import { useEffect, useRef, useState } from "react";
import { renderView, type Frame, type Run, type View } from "app/lib/glyph";
import { GlyphLines } from "./Glyph";

const KEY = "glyph-paused";
const EVENT = "glyph-pause";
const stored = () => {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

// One loop for every scene: 10 frames a second, only while on screen, never under reduced
// motion, and paused by one switch that every scene on every page shares.
export function useGlyphLoop(draw: (advance: boolean) => void, deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null);
  const fn = useRef(draw);
  const [paused, setPaused] = useState(false);
  const [canMove, setCanMove] = useState(false);

  useEffect(() => {
    fn.current = draw;
  });

  useEffect(() => {
    const sync = () => setPaused(stored());
    sync();
    addEventListener(EVENT, sync);
    return () => removeEventListener(EVENT, sync);
  }, []);

  useEffect(() => {
    fn.current(false);
    const moves = matchMedia("(prefers-reduced-motion: no-preference)").matches;
    setCanMove(moves);
    if (!moves || paused) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !id) id = setInterval(() => fn.current(true), 100);
      else if (!entry.isIntersecting && id) {
        clearInterval(id);
        id = undefined;
      }
    });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, ...deps]);

  const toggle = () => {
    try {
      localStorage.setItem(KEY, paused ? "0" : "1");
    } catch {}
    setPaused(!paused);
    dispatchEvent(new Event(EVENT));
  };
  return { ref, paused, canMove, toggle };
}

export function PauseButton({ paused, toggle }: { paused: boolean; toggle: () => void }) {
  return (
    <button type="button" onClick={toggle} className="-my-2 cursor-pointer px-1 py-2 font-mono text-xs text-[var(--dim)] underline-offset-4 hover:text-[var(--text)] hover:underline">
      {paused ? "resume" : "pause"}
    </button>
  );
}

// A plate on an inner page: one instrument, running.
// control={false} drops the pause button where another scene on the page already carries the shared one.
export function GlyphBlock({ view, frame, initial, control = true, className = "" }: { view: View; frame: Frame; initial: Run[][]; control?: boolean; className?: string }) {
  const [lines, setLines] = useState(initial);
  const time = useRef(frame.time);
  const { ref, paused, canMove, toggle } = useGlyphLoop((advance) => {
    if (advance) time.current += 0.1;
    setLines(renderView(view, { ...frame, time: time.current }));
  }, []);

  return (
    <div ref={ref} className={`w-[min(100%,26rem)] ${className}`}>
      <div className="glyph-fit" style={{ "--cols": frame.cols } as React.CSSProperties}>
        <GlyphLines lines={lines} />
      </div>
      {canMove && control && (
        <p className="text-right">
          <PauseButton paused={paused} toggle={toggle} />
        </p>
      )}
    </div>
  );
}
