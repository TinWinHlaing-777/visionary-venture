import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { pricingPlans, pricingSectionContent } from "@/content/pricing";
import { PricingPlanCard } from "@/features/pricing/components/PricingPlanCard";
import { CustomEngagementCallout } from "@/features/pricing/components/CustomEngagementCallout";
import styles from "@/features/pricing/components/PricingSection.module.css";

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className={styles.section}
    >
      <div className={styles.header}>
        <EditorialHeading
          id="pricing-heading"
          eyebrow={pricingSectionContent.eyebrow}
          title={pricingSectionContent.title}
          description={pricingSectionContent.description}
        />
        <Reveal delay={0.1}>
          <Link
            href={pricingSectionContent.detailsHref}
            className={styles.detailsLink}
          >
            {pricingSectionContent.detailsLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
      <ul
        className={styles.plans}
        aria-label={pricingSectionContent.plansLabel}
        role="list"
      >
        {pricingPlans.map((plan, index) => (
          <PricingPlanCard key={plan.id} plan={plan} delay={index * 0.1} />
        ))}
      </ul>
      <CustomEngagementCallout />
      <Reveal className={styles.paymentNote}>
        <p>{pricingSectionContent.paymentNote}</p>
      </Reveal>
    </section>
  );
}
