import { Reveal } from "@/components/animations/Reveal";
import { Fragment } from "react";
import styles from "@/components/common/EditorialHeading.module.css";

interface EditorialHeadingProps {
  id: string;
  eyebrow: string;
  title: readonly string[];
  description?: string;
  as?: "h1" | "h2";
}

export function EditorialHeading({
  id,
  eyebrow,
  title,
  description,
  as: Heading = "h2",
}: EditorialHeadingProps) {
  return (
    <Reveal>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <Heading id={id} className={styles.title}>
        {title.map((line, index) => (
          <Fragment key={line}>
            {index > 0 ? " " : null}
            <span>{line}</span>
          </Fragment>
        ))}
      </Heading>
      {description ? <p className={styles.description}>{description}</p> : null}
    </Reveal>
  );
}
