import { EditorialHeading } from "@/components/common/EditorialHeading";
import { ValueCard } from "@/features/about/components/ValueCard";
import { aboutPageContent } from "@/content/about";
import styles from "@/features/about/components/AboutPage.module.css";

export function AboutValuesSection() {
  const content = aboutPageContent.values;
  return (
    <section aria-labelledby="about-values-heading" className={styles.section}>
      <div className={styles.valuesLayout}>
        <EditorialHeading
          id="about-values-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />
        <ul className={styles.values} aria-label={content.eyebrow} role="list">
          {content.items.map((principle, index) => (
            <ValueCard
              key={principle.id}
              principle={principle}
              delay={index * 0.1}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
