import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { ImageCarousel } from "@/components/common/ImageCarousel";
import { aboutPageContent, aboutIntroductionSlides } from "@/content/about";
import styles from "@/features/about/components/AboutPage.module.css";

export function AboutIntroductionSection() {
  const content = aboutPageContent.introduction;
  return (
    <section
      aria-label={content.label}
      className={`${styles.section} ${styles.introduction}`}
    >
      <EditorialHeading
        id="consultancy-introduction-heading"
        eyebrow={content.label}
        title={[content.title]}
      />
      <Reveal>
        <ImageCarousel
          label={content.carouselLabel}
          slides={aboutIntroductionSlides}
        />
      </Reveal>
      <Reveal className={styles.location}>
        <h3 className={styles.label}>{content.locationHeading}</h3>
        <p>{content.locationDescription}</p>
      </Reveal>
    </section>
  );
}
