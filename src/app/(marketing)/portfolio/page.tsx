import { DevelopmentPlaceholder } from "@/components/common/DevelopmentPlaceholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Portfolio", "/portfolio");

export default function PortfolioPage() {
  return <DevelopmentPlaceholder title="Portfolio" />;
}
