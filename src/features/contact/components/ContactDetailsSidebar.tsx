import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { contactPageContent as content } from "@/content/contact";
import { footerContent } from "@/content/site-content";
import { homeProcessContent } from "@/content/home";
import { pricingPlans } from "@/content/pricing";
import styles from "@/features/contact/components/ContactPage.module.css";

export function ContactDetailsSidebar() {
  const packages = content.packageReference;
  return (
    <aside
      aria-label="Contact details and engagement information"
      className={styles.sidebar}
    >
      <Reveal className={`${styles.panel} ${styles.direct}`}>
        <h2 className={styles.eyebrow}>{content.direct.heading}</h2>
        <ul className={styles.contactDetails} role="list">
          <li>
            <Mail aria-hidden="true" />
            <div>
              <h3>{content.direct.emailLabel}</h3>
              <p className={styles.muted}>{content.direct.emailPlaceholder}</p>
            </div>
          </li>
          <li>
            <span aria-hidden="true" className={styles.profileIcon}>
              in
            </span>
            <div>
              <h3>{content.direct.profileLabel}</h3>
              <a
                href={footerContent.social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.direct.profileAction}
              </a>
            </div>
          </li>
          <li>
            <MapPin aria-hidden="true" />
            <div>
              <h3>{content.direct.location}</h3>
              <p className={styles.muted}>{content.direct.reach}</p>
            </div>
          </li>
        </ul>
      </Reveal>
      <Reveal className={styles.panel}>
        <h2 id="contact-packages" className={styles.eyebrow}>
          {packages.heading}
        </h2>
        <dl aria-labelledby="contact-packages" className={styles.packages}>
          {pricingPlans.map((plan, index) => (
            <div key={plan.id}>
              <dt>{plan.name}</dt>
              <dd>{packages.prices[index]}</dd>
            </div>
          ))}
          <div>
            <dt>{packages.custom.name}</dt>
            <dd>{packages.custom.price}</dd>
          </div>
        </dl>
        <Link href={packages.action.href} className={styles.textLink}>
          {packages.action.label}
          <ArrowRight aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal className={styles.panel}>
        <h2 id="contact-next" className={styles.eyebrow}>
          {content.processHeading}
        </h2>
        <ol
          aria-labelledby="contact-next"
          className={styles.process}
          role="list"
        >
          {homeProcessContent.stages.map((stage) => (
            <li key={stage.id}>
              <span className={styles.number}>{stage.number}</span>
              <p>
                <strong>{stage.title}.</strong> {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </aside>
  );
}
