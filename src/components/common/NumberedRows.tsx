import { Reveal } from "@/components/animations/Reveal";
import styles from "@/components/common/NumberedRows.module.css";

interface NumberedRow {
  title?: string;
  description: string;
}

export function NumberedRows({
  label,
  items,
}: {
  label: string;
  items: readonly NumberedRow[];
}) {
  return (
    <ol aria-label={label} className={styles.rows} role="list">
      {items.map((item, index) => (
        <Reveal as="li" key={item.description} data-interactive-surface>
          <span className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            {item.title ? <h3>{item.title}</h3> : null}
            <p>{item.description}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
