import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { PageHero } from "@/components/common/PageHero";
import { pricingPageContent, pricingPlans } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function PricingHeroSection() {
  const content = pricingPageContent;
  return (
    <PageHero id="pricing-page-heading" {...content.hero}>
      <Reveal className={styles.heroDetails}>
        <ul
          className={styles.assurances}
          role="list"
          aria-label="Engagement assurances"
        >
          {content.hero.assurances.map((assurance) => (
            <li key={assurance}>
              <Check aria-hidden="true" />
              {assurance}
            </li>
          ))}
        </ul>
        <nav aria-label={content.navigationLabel}>
          <ul className={styles.jumpLinks} role="list">
            {pricingPlans.map((plan) => (
              <li key={plan.id}>
                <Link href={`#${plan.id}`}>
                  {plan.tier}
                  <span>{plan.priceLabel}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="#custom-package">
                Custom<span>Let’s discuss</span>
              </Link>
            </li>
          </ul>
        </nav>
      </Reveal>
    </PageHero>
  );
}
