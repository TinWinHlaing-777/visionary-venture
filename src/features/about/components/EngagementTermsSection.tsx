import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { aboutPageContent } from "@/content/about";
import styles from "@/features/about/components/AboutPage.module.css";

export function EngagementTermsSection() {
  const content = aboutPageContent.terms;
  return (
    <section
      aria-labelledby="engagement-terms-heading"
      className={styles.section}
    >
      <div className={styles.termsLayout}>
        <EditorialHeading
          id="engagement-terms-heading"
          eyebrow={content.eyebrow}
          title={content.title}
        />
        <div>
          <ul aria-label={content.eyebrow} className={styles.terms} role="list">
            {content.items.map((term, index) => (
              <Reveal as="li" key={term} delay={index * 0.1}>
                <Check aria-hidden="true" />
                <p>{term}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className={styles.termsNote}>{content.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
