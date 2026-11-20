"use client";

import { m, useReducedMotion, type HTMLMotionProps } from "motion/react";

export function FadeIn({ children, ...props }: HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  return (
    <m.div
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      {...props}
    >
      {children}
    </m.div>
  );
}
