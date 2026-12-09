import { EditorialHeading } from "@/components/common/EditorialHeading";
import { servicesSectionContent } from "@/content/services";
import { ServiceGrid } from "@/features/services/components/ServiceGrid";
import styles from "@/features/services/components/ServicesSection.module.css";

export function ServicesSection() {
  return (
    <section
      id="consulting-services"
      aria-labelledby="services-heading"
      className={styles.section}
    >
      <EditorialHeading
        id="services-heading"
        eyebrow={servicesSectionContent.eyebrow}
        title={servicesSectionContent.title}
        description={servicesSectionContent.description}
      />
      <ServiceGrid />
    </section>
  );
}
