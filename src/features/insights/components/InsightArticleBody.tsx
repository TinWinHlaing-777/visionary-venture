import Image from "next/image";
import { FileText } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { InsightSidebar } from "@/features/insights/components/InsightSidebar";
import type { InsightArticle } from "@/types/insights";
import styles from "@/features/insights/components/Insights.module.css";

export function InsightArticleBody({ article }: { article: InsightArticle }) {
  return (
    <div className={styles.articleLayout}>
      <div className={styles.prose}>
        <Reveal>
          <Image
            className={styles.articleImage}
            src={article.image}
            alt={article.imageAlt}
            width={1200}
            height={800}
            sizes="(max-width: 1023px) 85vw, 47vw"
          />
        </Reveal>
        {article.sections.map((section, index) => (
          <section
            key={section.heading}
            aria-labelledby={`outline-section-${index}`}
          >
            <Reveal>
              <h2 id={`outline-section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul role="list" className={styles.bullets}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          </section>
        ))}
        <section
          className={styles.references}
          aria-labelledby="outline-references"
        >
          <Reveal>
            <h2 id="outline-references" className={styles.eyebrow}>
              References &amp; basis
            </h2>
            <ul role="list">
              {article.references.map((reference) => (
                <li key={reference}>
                  <FileText aria-hidden="true" />
                  <span>{reference}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>
      <InsightSidebar article={article} />
    </div>
  );
}
