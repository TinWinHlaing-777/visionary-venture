"use client";

import { m, useReducedMotion, type HTMLMotionProps } from "motion/react";

export function Reveal({ children, ...props }: HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  return (
    <m.div
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0, 1], y: [12, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      {...props}
    >
      {children}
    </m.div>
  );
}
