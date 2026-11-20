import { DevelopmentPlaceholder } from "@/components/common/DevelopmentPlaceholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Pricing", "/pricing");

export default function PricingPage() {
  return <DevelopmentPlaceholder title="Pricing" />;
}
