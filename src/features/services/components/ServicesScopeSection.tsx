import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { NumberedRows } from "@/components/common/NumberedRows";
import { servicesPageContent } from "@/content/services";
import { homeProcessContent } from "@/content/home";
import styles from "@/features/services/components/ServicesPage.module.css";

export function ServicesScopeSection() {
  const content = servicesPageContent.scope;
  return (
    <section
      aria-labelledby="services-scope-heading"
      className={`${styles.section} ${styles.tinted}`}
    >
      <div className={styles.scopeLayout}>
        <div>
          <EditorialHeading
            id="services-scope-heading"
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
          <Reveal>
            <Link href={content.action.href} className={styles.textAction}>
              {content.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <NumberedRows
          label="Engagement stages"
          items={homeProcessContent.stages}
        />
      </div>
    </section>
  );
}
