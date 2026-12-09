import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { EditorialProse } from "@/components/common/EditorialProse";
import { aboutPageContent } from "@/content/about";
import styles from "@/features/about/components/AboutPage.module.css";

export function FounderProfileSection() {
  const content = aboutPageContent.founder;
  return (
    <section
      aria-labelledby="founder-heading"
      className={`${styles.section} ${styles.tinted}`}
    >
      <div className={styles.founderLayout}>
        <aside className={styles.founderSidebar} aria-label="Founder portrait">
          <Reveal>
            <figure className={styles.portrait}>
              <Image
                {...content.image}
                alt={content.image.alt}
                sizes="(min-width: 1024px) 30vw, 85vw"
              />
              <figcaption>{content.availability}</figcaption>
            </figure>
          </Reveal>
        </aside>
        <div>
          <EditorialHeading
            id="founder-heading"
            eyebrow={content.eyebrow}
            title={[content.name]}
          />
          <Reveal>
            <p className={styles.founderRole}>{content.role}</p>
            <p className={styles.positioning}>{content.positioning}</p>
          </Reveal>
          <Reveal className={styles.biography}>
            <EditorialProse paragraphs={content.bio} />
          </Reveal>
          <div className={styles.focus}>
            <Reveal>
              <h3 id="founder-focus-heading" className={styles.label}>
                {content.focusHeading}
              </h3>
            </Reveal>
            <ol
              aria-labelledby="founder-focus-heading"
              className={styles.focusAreas}
              role="list"
            >
              {content.focusAreas.map((area, index) => (
                <Reveal as="li" key={area} delay={index * 0.1}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{area}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal className={styles.founderActions}>
            <a
              className={styles.linkedin}
              href={content.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true">in</span>
              {content.linkedin.label}
            </a>
            <Link className={styles.textAction} href={content.action.href}>
              {content.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
