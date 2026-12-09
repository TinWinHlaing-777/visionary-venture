import type { ApproachStep } from "@/types/content";
import styles from "@/features/home/components/ApproachSection.module.css";
import { Reveal } from "@/components/animations/Reveal";

interface ApproachStepCardProps {
  step: Readonly<ApproachStep>;
  delay?: number;
}

export function ApproachStepCard({ step, delay }: ApproachStepCardProps) {
  return (
    <Reveal
      as="li"
      className={styles.step}
      delay={delay}
      data-interactive-surface
    >
      <div className={styles.stepNumber} aria-hidden="true">
        <span>{step.number}</span>
      </div>
      <h3 className={styles.stepTitle}>{step.title}</h3>
      <p className={styles.stepDescription}>{step.description}</p>
    </Reveal>
  );
}
