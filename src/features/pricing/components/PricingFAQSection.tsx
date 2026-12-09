import { EditorialHeading } from "@/components/common/EditorialHeading";
import { FAQItem } from "@/components/common/FAQItem";
import { faqs } from "@/content/faq";
import { pricingPageContent } from "@/content/pricing";
import styles from "@/features/pricing/components/PricingPage.module.css";

export function PricingFAQSection() {
  return (
    <section
      aria-labelledby="pricing-faq-heading"
      className={`${styles.section} ${styles.faqSection}`}
    >
      <div className={styles.faqLayout}>
        <aside
          className={styles.faqIntro}
          aria-label="Pricing FAQ introduction"
        >
          <EditorialHeading
            id="pricing-faq-heading"
            {...pricingPageContent.faq}
          />
        </aside>
        <div className={styles.faqItems}>
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              group="pricing-faq"
              idPrefix="pricing-faq"
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
