import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { contactPageContent } from "@/content/contact";
import { faqs } from "@/content/faq";
import styles from "@/features/contact/components/ContactPage.module.css";

export function ContactQuestionsSection() {
  const content = contactPageContent.questions;
  return (
    <section
      aria-labelledby="contact-questions"
      className={styles.questionsSection}
    >
      <div className={styles.questionsLayout}>
        <EditorialHeading id="contact-questions" {...content} />
        <div>
          <ul
            className={styles.questions}
            aria-label="Common enquiry questions"
            role="list"
          >
            {faqs.slice(0, 4).map((faq) => (
              <Reveal as="li" key={faq.id}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <Link href={content.action.href} className={styles.textLink}>
              {content.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
