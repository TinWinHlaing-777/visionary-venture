import { Reveal } from "@/components/animations/Reveal";
import type { FAQ } from "@/types/content";
import styles from "@/components/common/FAQItem.module.css";

interface FAQItemProps {
  faq: Readonly<FAQ>;
  defaultOpen?: boolean;
  delay?: number;
  group?: string;
  idPrefix?: string;
}

export function FAQItem({
  faq,
  defaultOpen = false,
  delay,
  group = "home-faq",
  idPrefix = "faq",
}: FAQItemProps) {
  const questionId = `${idPrefix}-${faq.id}-question`;
  return (
    <Reveal delay={delay}>
      <details className={styles.item} name={group} open={defaultOpen}>
        <summary id={questionId} className={styles.trigger}>
          <span>{faq.question}</span>
          <span className={styles.indicator} aria-hidden="true" />
        </summary>
        <div
          className={`${styles.answer} fade-answer`}
          role="region"
          aria-labelledby={questionId}
        >
          <p>{faq.answer}</p>
        </div>
      </details>
    </Reveal>
  );
}
