import { DevelopmentPlaceholder } from "@/components/common/DevelopmentPlaceholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("About", "/about");

export default function AboutPage() {
  return <DevelopmentPlaceholder title="About" />;
}
