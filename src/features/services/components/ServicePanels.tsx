import { Check } from "lucide-react";
import { servicesPageContent } from "@/content/services";
import styles from "@/features/services/components/ServicesPage.module.css";
import type { ServiceEngagement } from "@/types/content";

export function ServicePanels({
  service,
}: {
  service: Readonly<ServiceEngagement>;
}) {
  return (
    <div className={styles.panels}>
      <div className={styles.panel} data-interactive-surface>
        <h3 className={styles.label}>{servicesPageContent.includedLabel}</h3>
        <ul
          className={styles.included}
          aria-label={`${service.title}: ${servicesPageContent.includedLabel}`}
          role="list"
        >
          {service.included.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`${styles.panel} ${styles.questions}`}
        data-interactive-surface
      >
        <h3 className={styles.label}>{servicesPageContent.questionsLabel}</h3>
        <ul
          aria-label={`${service.title}: ${servicesPageContent.questionsLabel}`}
          role="list"
        >
          {service.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ul>
        <p className={styles.note}>{servicesPageContent.findingsNote}</p>
      </div>
    </div>
  );
}
