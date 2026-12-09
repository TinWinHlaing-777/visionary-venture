import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import type { NavigationItem } from "@/types/navigation";
import styles from "@/components/common/NextStepSection.module.css";

interface NextStepSectionProps {
  id: string;
  eyebrow: string;
  title: readonly string[];
  description: string;
  primaryAction: Readonly<NavigationItem>;
  secondaryAction: Readonly<NavigationItem>;
}

export function NextStepSection({
  id,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
}: NextStepSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className={`page-grid surface-inverse ${styles.section}`}
    >
      <div className={styles.layout}>
        <EditorialHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <Reveal className={styles.actions}>
          <Link
            className={styles.primary}
            href={primaryAction.href}
            data-interactive-action
          >
            {primaryAction.label}
          </Link>
          <Link
            className={styles.secondary}
            href={secondaryAction.href}
            data-interactive-action
          >
            {secondaryAction.label}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
