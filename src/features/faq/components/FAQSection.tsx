import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { faqs, faqSectionContent } from "@/content/faq";
import { FAQItem } from "@/components/common/FAQItem";
import styles from "@/features/faq/components/FAQSection.module.css";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className={styles.section}>
      <div className={styles.layout}>
        <aside
          className={styles.sidebar}
          aria-label="FAQ introduction and resources"
        >
          <EditorialHeading
            id="faq-heading"
            eyebrow={faqSectionContent.eyebrow}
            title={faqSectionContent.title}
            description={faqSectionContent.description}
          />
          <Reveal className={styles.resources}>
            <ul className={styles.links} role="list">
              {faqSectionContent.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <ArrowRight aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
        <div className={styles.questions}>
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              defaultOpen={index === 0}
              delay={Math.min(index * 0.05, 0.2)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
