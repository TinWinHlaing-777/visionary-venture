import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { insightArticles, insightsContent } from "@/content/insights";
import type { InsightArticle } from "@/types/insights";
import styles from "@/features/insights/components/Insights.module.css";

export function InsightSidebar({ article }: { article: InsightArticle }) {
  const content = insightsContent.sidebar;
  const related = insightArticles.filter((item) =>
    article.related.includes(item.slug),
  );
  return (
    <aside
      aria-label="Apply this thinking and related outlines"
      className={styles.sidebar}
    >
      <Reveal>
        <div className={styles.snapshot}>
          <p className={styles.eyebrow}>{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.description}</p>
          <div className={styles.actions}>
            <Link
              data-interactive-action
              href="/contact?package=free"
              className={styles.primary}
            >
              Request a Free Snapshot
            </Link>
            <Link
              data-interactive-action
              href="/services"
              className={styles.secondary}
            >
              Explore Services
            </Link>
          </div>
        </div>
        <nav aria-label="Related outlines" className={styles.related}>
          <h2 className={styles.eyebrow}>Related</h2>
          <ul role="list">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/insights/${item.slug}`}>
                  <span>{item.title}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Reveal>
    </aside>
  );
}
