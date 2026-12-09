import { CTAButton } from "@/components/common/CTAButton";
import { HeroVisual } from "@/features/home/components/HeroVisual";
import { homeContent } from "@/content/home";
import styles from "@/features/home/components/HeroSection.module.css";
import { Reveal } from "@/components/animations/Reveal";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`page-grid ${styles.hero}`}
    >
      <div className={styles.layout}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>{homeContent.eyebrow}</p>
          <h1 id="hero-heading" className={styles.title}>
            <span>{homeContent.title[0]}</span>{" "}
            <span>{homeContent.title[1]}</span>
          </h1>
          <p className={styles.introduction}>{homeContent.introduction}</p>
          <div className={styles.actions}>
            {homeContent.actions.map((action) => (
              <CTAButton
                key={action.href}
                href={action.href}
                variant={action.variant}
                className={styles.action}
              >
                {action.label}
              </CTAButton>
            ))}
          </div>
          <p className={styles.tagline}>{homeContent.tagline}</p>
        </Reveal>
        <HeroVisual />
      </div>
    </section>
  );
}
