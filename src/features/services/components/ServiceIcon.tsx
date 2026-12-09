import {
  ChartLine,
  Compass,
  Crosshair,
  Route,
  ScanSearch,
  Store,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/types/content";

const icons = {
  analysis: Store,
  experience: Route,
  positioning: Crosshair,
  growth: ChartLine,
  research: ScanSearch,
  advisory: Compass,
} satisfies Record<ServiceIconName, LucideIcon>;

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.8} aria-hidden="true" />;
}
