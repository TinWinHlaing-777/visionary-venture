import { Reveal } from "@/components/animations/Reveal";
import type { ConsultancyPrinciple } from "@/types/content";
import { PrincipleIcon } from "@/features/about/components/PrincipleIcon";
import styles from "@/features/about/components/PrinciplesSection.module.css";

interface PrincipleRowProps {
  principle: Readonly<ConsultancyPrinciple>;
  delay?: number;
}

export function PrincipleRow({ principle, delay }: PrincipleRowProps) {
  return (
    <Reveal
      as="li"
      className={styles.principle}
      delay={delay}
      data-interactive-surface
    >
      <span className={styles.icon} aria-hidden="true">
        <PrincipleIcon name={principle.icon} />
      </span>
      <div>
        <h3 className={styles.principleTitle}>{principle.title}</h3>
        <p className={styles.description}>{principle.description}</p>
      </div>
    </Reveal>
  );
}
