import { Reveal } from "@/components/animations/Reveal";
import { NextStepSection } from "@/components/common/NextStepSection";
import { PricingHeroSection } from "@/features/pricing/components/PricingHeroSection";
import { PricingPackageSection } from "@/features/pricing/components/PricingPackageSection";
import { PricingComparisonSection } from "@/features/pricing/components/PricingComparisonSection";
import { PricingExclusionsSection } from "@/features/pricing/components/PricingExclusionsSection";
import { CustomPackageSection } from "@/features/pricing/components/CustomPackageSection";
import { PricingFAQSection } from "@/features/pricing/components/PricingFAQSection";
import {
  pricingPageContent,
  pricingPackageDetails,
  pricingPlans,
} from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Pricing", "/pricing");

export default function PricingPage() {
  return (
    <>
      <PricingHeroSection />
      {pricingPackageDetails.map((detail) => {
        const plan = pricingPlans.find((item) => item.id === detail.planId);
        return plan ? (
          <PricingPackageSection key={plan.id} plan={plan} detail={detail} />
        ) : null;
      })}
      <section aria-label="Pricing terms" className={styles.feeNotice}>
        <Reveal>
          <p>{pricingPageContent.feeNote}</p>
        </Reveal>
      </section>
      <PricingComparisonSection />
      <PricingExclusionsSection />
      <CustomPackageSection />
      <PricingFAQSection />
      <NextStepSection
        id="pricing-next-step-heading"
        {...pricingPageContent.nextStep}
      />
    </>
  );
}
