import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { EditorialHeading } from "@/components/common/EditorialHeading";
import { principlesSectionContent } from "@/content/about";
import { PrincipleRow } from "@/features/about/components/PrincipleRow";
import styles from "@/features/about/components/PrinciplesSection.module.css";

export function PrinciplesSection() {
  return (
    <section
      id="our-principles"
      aria-labelledby="principles-heading"
      className={styles.section}
    >
      <div className={styles.layout}>
        <Reveal className={styles.imageFrame}>
          <Image
            src={principlesSectionContent.image.src}
            alt={principlesSectionContent.image.alt}
            width={principlesSectionContent.image.width}
            height={principlesSectionContent.image.height}
            sizes="(min-width: 1024px) 40vw, 85vw"
            className={styles.image}
          />
        </Reveal>
        <div className={styles.content}>
          <EditorialHeading
            id="principles-heading"
            eyebrow={principlesSectionContent.eyebrow}
            title={principlesSectionContent.title}
          />
          <ul
            className={styles.principles}
            aria-label={principlesSectionContent.eyebrow}
            role="list"
          >
            {principlesSectionContent.principles.map((principle, index) => (
              <PrincipleRow
                key={principle.id}
                principle={principle}
                delay={index * 0.1}
              />
            ))}
          </ul>
          <Reveal className={styles.actionRow}>
            <Link
              href={principlesSectionContent.action.href}
              className={styles.action}
            >
              {principlesSectionContent.action.label}
              <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
