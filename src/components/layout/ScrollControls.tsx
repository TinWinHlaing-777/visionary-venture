"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import styles from "@/components/layout/ScrollControls.module.css";

/** Scroll feedback is independent of server-rendered page content and entrances. */
export function ScrollControls() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLSpanElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame: number | null = null;
    const update = () => {
      frame = null;
      const range = document.documentElement.scrollHeight - innerHeight;
      const progress =
        range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0;
      if (progressRef.current)
        progressRef.current.style.width = `${progress * 100}%`;
      setShowTop(scrollY > innerHeight * 0.75);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  function returnToTop() {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Move keyboard focus to the beginning as well as returning the viewport.
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <>
      <div className={styles.track} aria-hidden="true" data-reading-progress>
        <span ref={progressRef} />
      </div>
      {showTop && (
        <button
          type="button"
          className={`${styles.top} fade-enter`}
          onClick={returnToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ChevronUp aria-hidden="true" />
        </button>
      )}
    </>
  );
}
