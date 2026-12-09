import { ArrowRight } from "lucide-react";
import { CTAButton } from "@/components/common/CTAButton";
import { ServiceIcon } from "@/features/services/components/ServiceIcon";
import {
  servicesPageContent,
  servicesSectionContent,
} from "@/content/services";
import styles from "@/features/services/components/ServicesPage.module.css";
import type { ServiceEngagement } from "@/types/content";

export function ServiceSummary({
  service,
}: {
  service: Readonly<ServiceEngagement>;
}) {
  const headingId = `${service.id}-heading`;
  return (
    <div className={styles.summary}>
      <div className={styles.marker} aria-hidden="true">
        <span>{service.number}</span>
        <span className={styles.markerLine} />
        <span className={styles.icon}>
          <ServiceIcon name={service.icon} />
        </span>
      </div>
      <h2 id={headingId} className={styles.serviceTitle}>
        {service.title}
      </h2>
      <p className={styles.description}>{service.description}</p>
      <dl className={styles.outcomes}>
        <div>
          <dt>{servicesSectionContent.problemLabel}</dt>
          <dd>{service.problem}</dd>
        </div>
        <div>
          <dt>{servicesSectionContent.valueLabel}</dt>
          <dd>{service.potentialValue}</dd>
        </div>
      </dl>
      <CTAButton
        href={`/contact?service=${encodeURIComponent(service.id)}`}
        className={styles.engagementAction}
      >
        {servicesPageContent.actionLabel}
        <ArrowRight aria-hidden="true" />
      </CTAButton>
    </div>
  );
}
