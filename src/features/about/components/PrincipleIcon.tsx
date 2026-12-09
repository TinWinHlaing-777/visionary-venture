import { Eye, Scale, Wrench, type LucideIcon } from "lucide-react";
import type { PrincipleIcon as PrincipleIconName } from "@/types/content";

const icons = { eye: Eye, scale: Scale, tools: Wrench } satisfies Record<
  PrincipleIconName,
  LucideIcon
>;

export function PrincipleIcon({ name }: { name: PrincipleIconName }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" strokeWidth={1.8} />;
}
