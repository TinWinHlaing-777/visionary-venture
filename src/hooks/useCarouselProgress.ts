"use client";

import { useLayoutEffect, useRef } from "react";

interface CarouselProgressOptions {
  active: number;
  enabled: boolean;
  running: boolean;
  reducedMotion: boolean;
  intervalMs: number;
  onAdvance: () => void;
}

/** The fill and the slide deadline share one clock; pauses preserve elapsed time. */
export function useCarouselProgress({
  active,
  enabled,
  running,
  reducedMotion,
  intervalMs,
  onAdvance,
}: CarouselProgressOptions) {
  const progressRef = useRef<HTMLSpanElement>(null);
  const elapsed = useRef({ slide: active, milliseconds: 0 });

  useLayoutEffect(() => {
    if (elapsed.current.slide !== active)
      elapsed.current = { slide: active, milliseconds: 0 };
    const fill = progressRef.current;
    const initial = elapsed.current.milliseconds;
    const paint = (milliseconds: number) => {
      fill?.style.setProperty(
        "--slide-progress",
        String(reducedMotion ? 1 : Math.min(1, milliseconds / intervalMs)),
      );
    };
    paint(initial);
    if (!enabled || !running) return;

    const started = performance.now();
    let completed = false;
    let frame = 0;
    const tick = () => {
      paint(initial + performance.now() - started);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const timer = window.setTimeout(
      () => {
        completed = true;
        paint(intervalMs);
        onAdvance();
      },
      Math.max(0, intervalMs - initial),
    );

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      elapsed.current.milliseconds = completed
        ? 0
        : Math.min(intervalMs, initial + performance.now() - started);
      paint(completed ? intervalMs : elapsed.current.milliseconds);
    };
  }, [active, enabled, intervalMs, onAdvance, reducedMotion, running]);

  return progressRef;
}
