import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { pricingSectionContent } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingSection.module.css";

export function CustomEngagementCallout() {
  const content = pricingSectionContent.customEngagement;
  return (
    <Reveal className={styles.customEngagement} data-interactive-surface>
      <div>
        <h3>{content.title}</h3>
        <p>{content.description}</p>
      </div>
      <Link
        data-interactive-action
        className={styles.customAction}
        href={`${pricingSectionContent.contactHref}?inquiry=${content.id}`}
      >
        {content.actionLabel}
      </Link>
    </Reveal>
  );
}
