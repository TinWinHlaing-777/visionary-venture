import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { BrandLogo } from "@/components/common/BrandLogo";
import { FooterNavigation } from "@/components/layout/FooterNavigation";
import { businessCta, navigation } from "@/config/navigation";
import { footerContent as content } from "@/content/site-content";
import styles from "@/components/layout/Footer.module.css";

/** Shared Server Component, mounted once by the marketing layout. */
export function Footer() {
  return (
    <footer className={`surface-inverse ${styles.footer}`}>
      <Reveal className={styles.grid}>
        <div className={styles.brand}>
          <BrandLogo tone="inverse" className={styles.logo} />
          <p className={styles.statement}>{content.statement}</p>
          <p className={styles.location}>{content.location}</p>
          <a
            className={styles.social}
            href={content.social.href}
            aria-label={content.social.label}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">in</span>
          </a>
        </div>
        <div className={styles.pages}>
          <FooterNavigation title={content.pagesHeading} links={navigation} />
        </div>
        <div className={styles.services}>
          <FooterNavigation
            title={content.servicesHeading}
            links={content.services}
          />
        </div>
        <div className={styles.legal}>
          <FooterNavigation
            title={content.legalHeading}
            links={content.legal}
          />
          <p className={styles.legalNotice}>{content.legalNotice}</p>
          <Link className={styles.action} href={businessCta.href}>
            {businessCta.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
      <Reveal className={styles.bottom}>
        <p>{content.copyright}</p>
        <p>{content.tagline}</p>
      </Reveal>
    </footer>
  );
}
