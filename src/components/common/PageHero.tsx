import { EditorialHeading } from "@/components/common/EditorialHeading";
import styles from "@/components/common/PageHero.module.css";
import type { ReactNode } from "react";

interface PageHeroProps {
  id: string;
  eyebrow: string;
  title: readonly string[];
  description: string;
  children?: ReactNode;
}

export function PageHero({
  id,
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section aria-labelledby={id} className={`page-grid ${styles.hero}`}>
      <EditorialHeading
        as="h1"
        id={id}
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      {children}
    </section>
  );
}
