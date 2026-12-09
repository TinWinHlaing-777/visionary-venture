import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { insightsContent } from "@/content/insights";
import type { InsightArticle } from "@/types/insights";
import styles from "@/features/insights/components/Insights.module.css";

export function InsightArticleHeader({ article }: { article: InsightArticle }) {
  return (
    <header className={`page-grid ${styles.articleHero}`}>
      <Reveal>
        <Link href="/insights" className={styles.backLink}>
          <ArrowLeft aria-hidden="true" />
          All insights
        </Link>
        <ul
          className={styles.articleMeta}
          aria-label="Outline information"
          role="list"
        >
          {[article.category, article.status, article.readTime].map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
        <h1>{article.title}</h1>
        <p className={styles.intro}>{article.intro}</p>
        <p className={styles.byline}>{insightsContent.byline}</p>
      </Reveal>
    </header>
  );
}
