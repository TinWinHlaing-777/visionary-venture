"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";
import { fadeTransition } from "@/components/animations/motionSettings";

/** Opt-in: wrap only animated subtrees, not the whole application. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={fadeTransition}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
