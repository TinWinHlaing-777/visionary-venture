import { Reveal } from "@/components/animations/Reveal";
import { PrincipleIcon } from "@/features/about/components/PrincipleIcon";
import type { ConsultancyPrinciple } from "@/types/content";
import styles from "@/features/about/components/AboutPage.module.css";

interface ValueCardProps {
  principle: Readonly<ConsultancyPrinciple>;
  delay?: number;
}

export function ValueCard({ principle, delay }: ValueCardProps) {
  return (
    <Reveal
      as="li"
      className={styles.valueCard}
      delay={delay}
      data-interactive-surface
    >
      <span className={styles.valueIcon}>
        <PrincipleIcon name={principle.icon} />
      </span>
      <h3>{principle.title}</h3>
      <p>{principle.description}</p>
    </Reveal>
  );
}
