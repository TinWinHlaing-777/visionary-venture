"use client";

import { Reveal, type RevealProps } from "@/components/animations/Reveal";

/** Compatibility helper: containers now share the site's single fade entrance. */
export function StaggerContainer(props: Omit<RevealProps, "as">) {
  return <Reveal {...props} />;
}
