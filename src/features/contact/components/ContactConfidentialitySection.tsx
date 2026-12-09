import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { contactPageContent } from "@/content/contact";
import styles from "@/features/contact/components/ContactPage.module.css";

export function ContactConfidentialitySection() {
  const content = contactPageContent.confidentiality;
  return (
    <section
      aria-label="Enquiry confidentiality"
      className={styles.confidentiality}
    >
      <Reveal>
        <p>
          {content.before}
          <Link href={content.links[0].href}>{content.links[0].label}</Link>
          {content.between}
          <Link href={content.links[1].href}>{content.links[1].label}</Link>
          {content.after}
        </p>
      </Reveal>
    </section>
  );
}
