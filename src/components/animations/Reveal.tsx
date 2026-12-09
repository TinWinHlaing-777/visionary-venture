"use client";

import {
  createElement,
  useLayoutEffect,
  type ComponentPropsWithoutRef,
} from "react";
import { useAnimate } from "motion/react-mini";
import { useInView, useReducedMotion } from "motion/react";
import { fadeTransition } from "@/components/animations/motionSettings";

export interface RevealProps extends ComponentPropsWithoutRef<"div"> {
  as?: "div" | "li";
  delay?: number;
}

/** Content stays visible in server HTML; enhance it once when it enters view. */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  ...props
}: RevealProps) {
  const reduced = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement | HTMLLIElement>();
  const inView = useInView(scope, {
    once: true,
    amount: 0.1,
    margin: "0px 0px 48px 0px",
  });

  useLayoutEffect(() => {
    if (!inView || reduced) return;
    const element = scope.current;
    const playback = animate(
      element,
      { opacity: [0, 1] },
      { ...fadeTransition, delay },
    );

    return () => {
      playback.stop();
      element.style.opacity = "1";
    };
  }, [animate, delay, inView, reduced, scope]);

  // Keep the library-owned scope intact and pass it directly as the React ref.
  return createElement(
    as,
    { ...props, ref: scope, className, "data-scroll-reveal": "" },
    children,
  );
}
