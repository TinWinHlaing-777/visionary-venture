import { EditorialHeading } from "@/components/common/EditorialHeading";
import { homeProcessContent } from "@/content/home";
import { ConsultingStageCard } from "@/features/home/components/ConsultingStageCard";
import styles from "@/features/home/components/ConsultingProcessSection.module.css";

export function ConsultingProcessSection() {
  return (
    <section
      id="consulting-process"
      aria-labelledby="process-heading"
      className={styles.section}
    >
      <EditorialHeading
        id="process-heading"
        eyebrow={homeProcessContent.eyebrow}
        title={homeProcessContent.title}
        description={homeProcessContent.description}
      />
      <ol
        className={styles.stages}
        aria-label={homeProcessContent.eyebrow}
        role="list"
      >
        {homeProcessContent.stages.map((stage, index) => (
          <ConsultingStageCard
            key={stage.id}
            stage={stage}
            delay={index * 0.1}
          />
        ))}
      </ol>
    </section>
  );
}
