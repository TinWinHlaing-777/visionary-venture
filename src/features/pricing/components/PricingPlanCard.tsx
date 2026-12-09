import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { pricingSectionContent } from "@/content/pricing";
import type { PricingPlan } from "@/types/content";
import styles from "@/features/pricing/components/PricingSection.module.css";

interface PricingPlanCardProps {
  plan: Readonly<PricingPlan>;
  delay?: number;
}

export function PricingPlanCard({ plan, delay }: PricingPlanCardProps) {
  return (
    <Reveal
      as="li"
      delay={delay}
      className={`${styles.card} ${plan.recommended ? styles.recommended : ""}`}
    >
      <div className={styles.cardHeader}>
        <p className={styles.tier}>{plan.tier}</p>
        {plan.recommended ? (
          <span className={styles.badge}>
            {pricingSectionContent.recommendedLabel}
          </span>
        ) : null}
      </div>
      <h3 className={styles.planTitle}>{plan.name}</h3>
      <p className={styles.price}>
        <strong>{plan.priceLabel}</strong> <span>{plan.billing}</span>
      </p>
      <p className={styles.planDescription}>{plan.description}</p>
      <ul
        className={styles.features}
        aria-label={`${plan.name} deliverables`}
        role="list"
      >
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check aria-hidden="true" strokeWidth={1.8} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className={styles.cardFooter}>
        <p className={styles.scopeNote}>{plan.scopeNote}</p>
        <Link
          className={styles.planAction}
          href={`${pricingSectionContent.contactHref}?plan=${encodeURIComponent(plan.id)}`}
        >
          {plan.actionLabel}
        </Link>
      </div>
    </Reveal>
  );
}
