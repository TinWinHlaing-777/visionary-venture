import { EditorialHeading } from "@/components/common/EditorialHeading";
import { NumberedColumns } from "@/components/common/NumberedColumns";
import { aboutPageContent } from "@/content/about";
import styles from "@/features/about/components/AboutPage.module.css";

export function AboutApproachSection() {
  const content = aboutPageContent.approach;
  return (
    <section
      aria-labelledby="about-approach-heading"
      className={`${styles.section} ${styles.tinted}`}
    >
      <EditorialHeading
        id="about-approach-heading"
        eyebrow={content.eyebrow}
        title={content.title}
      />
      <NumberedColumns label={content.eyebrow} items={content.items} />
    </section>
  );
}
