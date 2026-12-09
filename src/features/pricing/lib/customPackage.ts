import { services } from "@/content/services";
import {
  customEngagementPreferences,
  pricingPageContent,
} from "@/content/pricing";

/** Only canonical, non-private selection IDs become an enquiry brief. */
export function resolveCustomPackage(scope: unknown, cadence: unknown): string {
  const input =
    typeof scope === "string"
      ? [scope]
      : Array.isArray(scope) && scope.length <= services.length
        ? scope.filter((value): value is string => typeof value === "string")
        : [];
  const selected = services.filter((service) => input.includes(service.id));
  const preference =
    customEngagementPreferences.find((item) => item.id === cadence) ??
    customEngagementPreferences[0];
  const content = pricingPageContent.custom;
  return [
    content.messageHeading,
    `${content.areasLabel}:`,
    selected.length
      ? selected.map((service) => `• ${service.title}`).join("\n")
      : content.openScope,
    `${content.cadenceLabel}: ${preference.label}`,
    content.scopeNote,
  ].join("\n\n");
}
