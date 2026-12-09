import { X } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { pricingPageContent } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function PricingExclusionsSection() {
  const content = pricingPageContent.exclusions;
  return (
    <section
      aria-labelledby="pricing-exclusions-heading"
      className={`${styles.section} ${styles.tinted}`}
    >
      <div className={styles.splitLayout}>
        <EditorialHeading id="pricing-exclusions-heading" {...content} />
        <ul
          className={styles.exclusions}
          aria-label="Package exclusions"
          role="list"
        >
          {content.items.map((item) => (
            <Reveal as="li" key={item}>
              <X aria-hidden="true" />
              <span>{item}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
