import { Reveal } from "@/components/animations/Reveal";
import { ServiceSummary } from "@/features/services/components/ServiceSummary";
import { ServicePanels } from "@/features/services/components/ServicePanels";
import type { ServiceEngagement } from "@/types/content";
import styles from "@/features/services/components/ServicesPage.module.css";

export function ServiceEngagementSection({
  service,
  reversed = false,
}: {
  service: Readonly<ServiceEngagement>;
  reversed?: boolean;
}) {
  const headingId = `${service.id}-heading`;
  return (
    <section
      id={service.id}
      aria-labelledby={headingId}
      className={`${styles.section} ${styles.engagement}`}
    >
      {service.anchorAlias ? (
        <span
          id={service.anchorAlias}
          className={styles.anchorAlias}
          aria-hidden="true"
        />
      ) : null}
      <div
        className={`${styles.engagementLayout} ${reversed ? styles.reversed : ""}`}
      >
        <Reveal
          className={styles.engagementSummary}
          role="group"
          aria-labelledby={headingId}
        >
          <ServiceSummary service={service} />
        </Reveal>
        <Reveal className={styles.engagementPanels}>
          <ServicePanels service={service} />
        </Reveal>
      </div>
    </section>
  );
}
