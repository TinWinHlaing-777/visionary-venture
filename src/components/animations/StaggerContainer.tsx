"use client";

import {
  m,
  stagger,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";

/** Children may define matching visible variants. Requires MotionProvider. */
export function StaggerContainer({
  children,
  ...props
}: HTMLMotionProps<"div">) {
  const reduced = useReducedMotion();
  return (
    <m.div
      initial={false}
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: { transition: { delayChildren: reduced ? 0 : stagger(0.08) } },
      }}
      {...props}
    >
      {children}
    </m.div>
  );
}
