import { homeApproachContent } from "@/content/home";
import { ApproachStepCard } from "@/features/home/components/ApproachStepCard";
import styles from "@/features/home/components/ApproachSection.module.css";
import { EditorialHeading } from "@/components/common/EditorialHeading";

export function ApproachSection() {
  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className={styles.section}
    >
      <EditorialHeading
        id="approach-heading"
        eyebrow={homeApproachContent.eyebrow}
        title={homeApproachContent.title}
        description={homeApproachContent.description}
      />
      <ol
        className={styles.steps}
        aria-label={homeApproachContent.eyebrow}
        role="list"
      >
        {homeApproachContent.steps.map((step, index) => (
          <ApproachStepCard key={step.number} step={step} delay={index * 0.1} />
        ))}
      </ol>
    </section>
  );
}
