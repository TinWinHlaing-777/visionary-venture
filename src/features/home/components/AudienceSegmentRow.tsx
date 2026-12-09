import { Reveal } from "@/components/animations/Reveal";
import type { AudienceSegment } from "@/types/content";
import styles from "@/features/home/components/AudienceSection.module.css";

interface AudienceSegmentRowProps {
  segment: Readonly<AudienceSegment>;
  delay?: number;
}

export function AudienceSegmentRow({
  segment,
  delay,
}: AudienceSegmentRowProps) {
  return (
    <Reveal
      as="li"
      className={styles.segment}
      delay={delay}
      data-interactive-surface
    >
      <span className={styles.number} aria-hidden="true">
        {segment.number}
      </span>
      <div>
        <h3 className={styles.segmentTitle}>{segment.title}</h3>
        <p className={styles.segmentDescription}>{segment.description}</p>
      </div>
    </Reveal>
  );
}
