"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import type { ImageStorySlide } from "@/types/content";
import { useCarouselProgress } from "@/hooks/useCarouselProgress";
import styles from "@/components/common/ImageCarousel.module.css";

const AUTOPLAY_INTERVAL = 8000;
const subscribeHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;
const visibleSnapshot = () => document.visibilityState === "visible";
function subscribeVisibility(notify: () => void) {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
}

interface ImageCarouselProps {
  label: string;
  slides: readonly ImageStorySlide[];
}

/** Native horizontal reading without JS; enhance to an accessible cross-fading story. */
export function ImageCarousel({ label, slides }: ImageCarouselProps) {
  const root = useRef<HTMLDivElement>(null);
  const pointerPlayback = useRef(true);
  const instructionsId = useId();
  const choices = useRef<(HTMLButtonElement | null)[]>([]);
  const contexts = useRef<(HTMLDetailsElement | null)[]>([]);
  const enhanced = useSyncExternalStore(
    subscribeHydration,
    clientSnapshot,
    serverSnapshot,
  );
  const visible = useSyncExternalStore(
    subscribeVisibility,
    visibleSnapshot,
    serverSnapshot,
  );
  const reduced = useReducedMotion();
  const inView = useInView(root, { amount: 0.25 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  // Motion preferences are browser-only; keep SSR and the hydration render identical.
  const autoplay = enhanced && playing && reduced === false;
  const advance = useCallback(
    () => setActive((index) => (index + 1) % slides.length),
    [slides.length],
  );
  const progressRef = useCarouselProgress({
    active,
    enabled: enhanced,
    running:
      enhanced &&
      visible &&
      inView &&
      !hovered &&
      autoplay &&
      slides.length > 1,
    reducedMotion: Boolean(reduced),
    intervalMs: AUTOPLAY_INTERVAL,
    onAdvance: advance,
  });

  function selectSlide(index: number) {
    setPlaying(false);
    for (const context of contexts.current) if (context) context.open = false;
    setActive((index + slides.length) % slides.length);
  }

  function navigateChoices(event: KeyboardEvent<HTMLDivElement>) {
    let index: number;
    if (event.key === "ArrowRight") index = (active + 1) % slides.length;
    else if (event.key === "ArrowLeft")
      index = (active - 1 + slides.length) % slides.length;
    else if (event.key === "Home") index = 0;
    else if (event.key === "End") index = slides.length - 1;
    else return;
    event.preventDefault();
    selectSlide(index);
    choices.current[index]?.focus();
  }

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={styles.carousel}
      data-enhanced={enhanced ? "true" : undefined}
      data-playing={autoplay ? "true" : "false"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPlaying(false)}
    >
      <div
        className={styles.viewport}
        aria-live={autoplay ? "off" : "polite"}
        aria-atomic="false"
      >
        {slides.map((slide, index) => {
          const inactive = enhanced && index !== active;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.label}`}
              aria-hidden={inactive || undefined}
              inert={inactive || undefined}
              className={styles.slide}
              data-active={index === active ? "true" : undefined}
            >
              <div className={styles.visual}>
                <Image
                  {...slide.image}
                  alt={slide.image.alt}
                  sizes="(min-width: 1024px) 48vw, 85vw"
                  className={styles.image}
                />
              </div>
              <div className={styles.copy}>
                <p className={styles.eyebrow}>
                  {slide.label}
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(slides.length).padStart(2, "0")}
                  </span>
                </p>
                <h3>{slide.title}</h3>
                <p className={styles.takeaway}>{slide.takeaway}</p>
                <ul className={styles.points}>
                  {slide.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <details
                  className={styles.context}
                  ref={(element) => {
                    contexts.current[index] = element;
                  }}
                  onToggle={(event) => {
                    if (event.currentTarget.open) setPlaying(false);
                  }}
                >
                  <summary>Read full context</summary>
                  <p className="fade-answer">{slide.context}</p>
                </details>
              </div>
            </div>
          );
        })}
      </div>
      {enhanced ? (
        <div className={styles.controls}>
          <p id={instructionsId} className="sr-only">
            Choose a progress bar to select a slide. Use the arrow keys, Home or
            End to navigate.
            {!reduced &&
              " Activate the current bar to pause or resume automatic playback."}
          </p>
          <div
            role="group"
            aria-label="Choose a perspective"
            className={styles.choices}
            onKeyDown={navigateChoices}
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                ref={(element) => {
                  choices.current[index] = element;
                }}
                aria-label={`Show slide ${index + 1}: ${slide.label}`}
                aria-current={index === active ? "true" : undefined}
                aria-describedby={instructionsId}
                title={
                  index === active && !reduced
                    ? autoplay
                      ? "Pause autoplay"
                      : "Resume autoplay"
                    : slide.label
                }
                data-carousel-choice
                onPointerDown={() => {
                  pointerPlayback.current = playing;
                }}
                onClick={(event) => {
                  if (index === active && !reduced)
                    setPlaying(
                      !(event.detail === 0 ? playing : pointerPlayback.current),
                    );
                  else selectSlide(index);
                }}
              >
                <span className={styles.track} aria-hidden="true">
                  <span
                    ref={index === active ? progressRef : undefined}
                    className={styles.fill}
                    data-complete={index < active ? "true" : undefined}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <p className={styles.nativeHint}>
          Scroll through the images to explore each perspective.
        </p>
      )}
    </div>
  );
}
