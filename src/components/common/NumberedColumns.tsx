import { Reveal } from "@/components/animations/Reveal";
import type { ApproachStep } from "@/types/content";
import styles from "@/components/common/NumberedColumns.module.css";

interface NumberedColumnsProps {
  label: string;
  items: readonly ApproachStep[];
}

export function NumberedColumns({ label, items }: NumberedColumnsProps) {
  return (
    <ol aria-label={label} className={styles.columns} role="list">
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.number}
          className={styles.item}
          delay={index * 0.1}
          data-interactive-surface
        >
          <p className={styles.number} aria-hidden="true">
            {item.number}
          </p>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.description}>{item.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
