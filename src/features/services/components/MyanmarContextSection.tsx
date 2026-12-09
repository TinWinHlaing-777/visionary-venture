import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { NumberedRows } from "@/components/common/NumberedRows";
import { servicesPageContent } from "@/content/services";
import styles from "@/features/services/components/ServicesPage.module.css";

export function MyanmarContextSection() {
  const content = servicesPageContent.context;
  return (
    <section
      aria-labelledby="myanmar-context-heading"
      className={styles.section}
    >
      <div className={styles.contextLayout}>
        <div>
          <EditorialHeading
            id="myanmar-context-heading"
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
          <Reveal>
            <p className={styles.contextNote}>{content.note}</p>
            <Link href={content.action.href} className={styles.textAction}>
              {content.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <NumberedRows
          label={content.eyebrow}
          items={content.items.map((description) => ({ description }))}
        />
      </div>
    </section>
  );
}
