import { createPageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/common/PageHero";
import { NextStepSection } from "@/components/common/NextStepSection";
import { AboutIntroductionSection } from "@/features/about/components/AboutIntroductionSection";
import { AboutApproachSection } from "@/features/about/components/AboutApproachSection";
import { AboutValuesSection } from "@/features/about/components/AboutValuesSection";
import { FounderProfileSection } from "@/features/about/components/FounderProfileSection";
import { EngagementTermsSection } from "@/features/about/components/EngagementTermsSection";
import { aboutPageContent } from "@/content/about";

export const metadata = createPageMetadata(
  "About",
  "/about",
  aboutPageContent.metaDescription,
);

export default function AboutPage() {
  return (
    <>
      <PageHero id="about-heading" {...aboutPageContent.hero} />
      <AboutIntroductionSection />
      <AboutApproachSection />
      <AboutValuesSection />
      <FounderProfileSection />
      <EngagementTermsSection />
      <NextStepSection
        id="about-next-step-heading"
        {...aboutPageContent.nextStep}
      />
    </>
  );
}
