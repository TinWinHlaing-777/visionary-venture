import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CTAButton } from "@/components/common/CTAButton";
import { pricingPageContent, pricingSectionContent } from "@/content/pricing";
import { services } from "@/content/services";
import type { PricingPackageDetail, PricingPlan } from "@/types/content";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function PricingPackageSection({
  plan,
  detail,
}: {
  plan: Readonly<PricingPlan>;
  detail: Readonly<PricingPackageDetail>;
}) {
  const content = pricingPageContent;
  const related = services.filter((service) =>
    detail.relatedServiceIds.includes(service.id),
  );
  return (
    <section
      id={plan.id}
      aria-labelledby={`${plan.id}-heading`}
      className={`${styles.section} ${styles.package} ${plan.recommended ? `surface-inverse ${styles.inverse}` : plan.tier === "Plus" ? styles.tinted : ""}`}
    >
      <div className={styles.packageLayout}>
        <Reveal>
          <div className={styles.packageMeta}>
            <p className={styles.label}>{plan.tier}</p>
            {plan.recommended ? (
              <span className={styles.badge}>
                {pricingSectionContent.recommendedLabel}
              </span>
            ) : null}
          </div>
          <h2 id={`${plan.id}-heading`} className={styles.packageTitle}>
            {plan.name}
          </h2>
          <p className={styles.price}>
            <strong>{plan.priceLabel}</strong>
            <span>{plan.billing}</span>
          </p>
          <p className={styles.lead}>{plan.description}</p>
          <p className={styles.body}>{detail.explanation}</p>
          <div className={styles.bestFor}>
            <h3 className={styles.label}>{content.bestForLabel}</h3>
            <p>{detail.bestFor}</p>
          </div>
          <CTAButton
            href={`/contact?package=${plan.tier.toLowerCase()}`}
            className={styles.primaryAction}
          >
            {plan.actionLabel}
          </CTAButton>
          <p className={styles.note}>{plan.scopeNote}</p>
        </Reveal>
        <Reveal className={styles.packageDetails}>
          <h3 className={styles.label}>{content.includedLabel}</h3>
          <ul
            className={styles.deliverables}
            aria-label={`${plan.name} deliverables`}
            role="list"
          >
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <dl className={styles.outputs}>
            <div>
              <dt>{content.outputLabel}</dt>
              <dd>{detail.output}</dd>
            </div>
            <div>
              <dt>{content.consultationLabel}</dt>
              <dd>{detail.consultation}</dd>
            </div>
          </dl>
          <div className={styles.related}>
            <h3 className={styles.label}>{content.relatedLabel}</h3>
            <ul role="list">
              {related.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
