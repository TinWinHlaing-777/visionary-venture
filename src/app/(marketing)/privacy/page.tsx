import { DevelopmentPlaceholder } from "@/components/common/DevelopmentPlaceholder";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Privacy Policy (draft)",
  "/privacy",
);

export default function PrivacyPage() {
  return <DevelopmentPlaceholder title="Privacy Policy (draft)" />;
}
