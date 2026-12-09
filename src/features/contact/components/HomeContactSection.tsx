import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { homeContactContent as content } from "@/content/contact";
import { EnquiryForm } from "@/features/contact/components/EnquiryForm";
import styles from "@/features/contact/components/HomeContactSection.module.css";

export function HomeContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="home-contact-heading"
      className={styles.section}
    >
      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Contact introduction">
          <EditorialHeading
            id="home-contact-heading"
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
          <Reveal className={styles.hint} delay={0.1}>
            <p>
              {content.snapshotHint.before}
              <strong>{content.snapshotHint.emphasis}</strong>
              {content.snapshotHint.after}
            </p>
          </Reveal>
          <Reveal className={styles.actionRow}>
            <Link className={styles.action} href={content.action.href}>
              {content.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </aside>
        <Reveal className={styles.formFrame} delay={0.06}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
