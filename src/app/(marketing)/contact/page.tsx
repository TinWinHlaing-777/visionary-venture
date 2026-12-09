import { ContactSection } from "@/features/contact/components/ContactSection";
import { createPageMetadata } from "@/lib/metadata";
import { services } from "@/content/services";
import { pricingPlans, pricingSectionContent } from "@/content/pricing";
import { resolveCustomPackage } from "@/features/pricing/lib/customPackage";

export const metadata = createPageMetadata("Contact", "/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string | string[];
    plan?: string | string[];
    inquiry?: string | string[];
    package?: string | string[];
    scope?: string | string[];
    cadence?: string | string[];
  }>;
}) {
  const {
    service: serviceId,
    plan: planId,
    inquiry,
    package: packageId,
    scope,
    cadence,
  } = await searchParams;
  const service =
    typeof serviceId === "string"
      ? services.find((item) => item.id === serviceId)
      : undefined;
  const plan =
    typeof planId === "string"
      ? pricingPlans.find((item) => item.id === planId)
      : undefined;
  const customRequested =
    inquiry === pricingSectionContent.customEngagement.id ||
    packageId === "custom";
  const customSubject = customRequested
    ? pricingSectionContent.customEngagement.actionLabel
    : undefined;
  const sourcePackage =
    typeof packageId === "string"
      ? pricingPlans.find((item) => item.tier.toLowerCase() === packageId)
      : undefined;
  return (
    <ContactSection
      selectedPackage={
        service
          ? undefined
          : (plan?.tier ?? (customRequested ? "Custom" : sourcePackage?.tier))
      }
      initialMessage={
        !service && !plan && customRequested
          ? resolveCustomPackage(scope, cadence)
          : undefined
      }
      subject={
        service?.title ?? plan?.name ?? customSubject ?? sourcePackage?.name
      }
    />
  );
}
