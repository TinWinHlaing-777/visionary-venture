import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { homeAudienceContent } from "@/content/home";
import { AudienceSegmentRow } from "@/features/home/components/AudienceSegmentRow";
import styles from "@/features/home/components/AudienceSection.module.css";

export function AudienceSection() {
  return (
    <section
      id="who-we-work-with"
      aria-labelledby="audience-heading"
      className={`surface-inverse ${styles.section}`}
    >
      <div className={styles.layout}>
        <div className={styles.introduction}>
          <EditorialHeading
            id="audience-heading"
            eyebrow={homeAudienceContent.eyebrow}
            title={homeAudienceContent.title}
            description={homeAudienceContent.description}
          />
          <Reveal className={styles.imageFrame} delay={0.1}>
            <Image
              src={homeAudienceContent.image.src}
              alt={homeAudienceContent.image.alt}
              width={homeAudienceContent.image.width}
              height={homeAudienceContent.image.height}
              sizes="(min-width: 1024px) 40vw, 85vw"
              className={styles.image}
            />
          </Reveal>
        </div>
        <div className={styles.audiences}>
          <ol
            className={styles.segments}
            aria-label={homeAudienceContent.eyebrow}
            role="list"
          >
            {homeAudienceContent.segments.map((segment, index) => (
              <AudienceSegmentRow
                key={segment.id}
                segment={segment}
                delay={index * 0.1}
              />
            ))}
          </ol>
          <Reveal className={styles.note}>
            <p>{homeAudienceContent.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
