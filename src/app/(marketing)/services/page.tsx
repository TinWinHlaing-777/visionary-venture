import { NextStepSection } from "@/components/common/NextStepSection";
import { serviceEngagements, servicesPageContent } from "@/content/services";
import { ServicesHeroSection } from "@/features/services/components/ServicesHeroSection";
import { ServiceEngagementSection } from "@/features/services/components/ServiceEngagementSection";
import { ServicesScopeSection } from "@/features/services/components/ServicesScopeSection";
import { MyanmarContextSection } from "@/features/services/components/MyanmarContextSection";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Services", "/services");

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      {serviceEngagements.map((service, index) => (
        <ServiceEngagementSection
          key={service.id}
          service={service}
          reversed={index % 2 === 1}
        />
      ))}
      <ServicesScopeSection />
      <MyanmarContextSection />
      <NextStepSection
        id="services-next-step-heading"
        {...servicesPageContent.nextStep}
      />
    </>
  );
}
