import styles from "@/components/common/EditorialProse.module.css";

interface EditorialProseProps {
  lead?: string;
  paragraphs: readonly string[];
}

export function EditorialProse({ lead, paragraphs }: EditorialProseProps) {
  return (
    <div className={styles.prose}>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
