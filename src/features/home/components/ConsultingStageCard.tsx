import { Reveal } from "@/components/animations/Reveal";
import type { ConsultingStage } from "@/types/content";
import styles from "@/features/home/components/ConsultingProcessSection.module.css";

interface ConsultingStageCardProps {
  stage: Readonly<ConsultingStage>;
  delay?: number;
}

export function ConsultingStageCard({
  stage,
  delay,
}: ConsultingStageCardProps) {
  return (
    <Reveal
      as="li"
      className={styles.stage}
      delay={delay}
      data-interactive-surface
    >
      <div className={styles.marker} aria-hidden="true" />
      <p className={styles.number} aria-hidden="true">
        {stage.number}
      </p>
      <h3 className={styles.title}>{stage.title}</h3>
      <p className={styles.description}>{stage.description}</p>
    </Reveal>
  );
}
