import { EditorialHeading } from "@/components/common/EditorialHeading";
import { Reveal } from "@/components/animations/Reveal";
import { CustomPackageBuilder } from "@/features/pricing/components/CustomPackageBuilder";
import { services } from "@/content/services";
import { pricingPageContent } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function CustomPackageSection() {
  const content = pricingPageContent.custom;
  return (
    <section
      id={content.id}
      aria-labelledby="custom-package-heading"
      className={styles.section}
    >
      <EditorialHeading
        id="custom-package-heading"
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <Reveal className={styles.builderFrame}>
        <CustomPackageBuilder
          options={services.map(({ id, title, description }) => ({
            id,
            title,
            description,
          }))}
        />
      </Reveal>
    </section>
  );
}
