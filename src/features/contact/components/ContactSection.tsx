import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { PageHero } from "@/components/common/PageHero";
import { ContactDetailsSidebar } from "@/features/contact/components/ContactDetailsSidebar";
import { ContactQuestionsSection } from "@/features/contact/components/ContactQuestionsSection";
import { ContactConfidentialitySection } from "@/features/contact/components/ContactConfidentialitySection";
import { EnquiryForm } from "@/features/contact/components/EnquiryForm";
import {
  contactPageContent as content,
  homeContactContent,
} from "@/content/contact";
import styles from "@/features/contact/components/ContactPage.module.css";

export function ContactSection({
  subject,
  initialMessage,
  selectedPackage,
}: {
  subject?: string;
  initialMessage?: string;
  selectedPackage?: string;
}) {
  return (
    <>
      <PageHero id="contact-page-heading" {...content.hero}>
        <Reveal>
          <ul
            className={styles.assurances}
            aria-label="Enquiry assurances"
            role="list"
          >
            {content.hero.assurances.map((assurance) => (
              <li key={assurance}>
                <Check aria-hidden="true" />
                {assurance}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>
      <section
        className={styles.enquirySection}
        aria-labelledby="contact-form-heading"
      >
        <div className={styles.enquiryLayout}>
          <Reveal className={styles.formColumn}>
            <h2 id="contact-form-heading">{content.formHeading}</h2>
            <p className={styles.formIntroduction}>
              {content.formIntroduction}
            </p>
            {subject ? (
              <section
                aria-label={content.contextLabel}
                className={styles.context}
              >
                <h3>{content.contextLabel}</h3>
                <p>{subject}</p>
              </section>
            ) : null}
            {initialMessage ? (
              <section
                aria-label={content.customSelectionLabel}
                className={styles.context}
              >
                <h3>{content.customSelectionLabel}</h3>
                <p>{initialMessage}</p>
              </section>
            ) : null}
            <EnquiryForm
              key={`${selectedPackage ?? "general"}:${initialMessage ?? ""}`}
              idPrefix="contact-enquiry"
              selectedPackage={selectedPackage}
              enquiryContext={subject}
              engagementBrief={initialMessage}
              initialDetails={
                initialMessage &&
                initialMessage.length <= homeContactContent.detailsLimit
                  ? initialMessage
                  : ""
              }
            />
          </Reveal>
          <ContactDetailsSidebar />
        </div>
      </section>
      <ContactQuestionsSection />
      <ContactConfidentialitySection />
    </>
  );
}
