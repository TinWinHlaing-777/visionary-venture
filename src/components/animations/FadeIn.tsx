"use client";

import { Reveal, type RevealProps } from "@/components/animations/Reveal";

/** All entrance helpers use the same opacity-only behavior. */
export function FadeIn(props: Omit<RevealProps, "as">) {
  return <Reveal {...props} />;
}
