import { DevelopmentPlaceholder } from "@/components/common/DevelopmentPlaceholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Terms of Service (draft)",
  "/terms",
);

export default function TermsPage() {
  return <DevelopmentPlaceholder title="Terms of Service (draft)" />;
}
