import { services, servicesSectionContent } from "@/content/services";
import { ServiceCard } from "@/features/services/components/ServiceCard";
import styles from "@/features/services/components/ServicesSection.module.css";

export function ServiceGrid() {
  return (
    <ol
      className={styles.grid}
      aria-label={servicesSectionContent.eyebrow}
      role="list"
    >
      {services.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          delay={(index % 3) * 0.1}
        />
      ))}
    </ol>
  );
}
