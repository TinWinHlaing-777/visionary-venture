import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import {
  insightArticles,
  insightCategories,
  insightsContent,
} from "@/content/insights";
import { InsightCard } from "@/features/insights/components/InsightCard";
import styles from "@/features/insights/components/Insights.module.css";

export function InsightsListing({
  category,
}: {
  category?: string | string[];
}) {
  const selected =
    insightCategories.find((item) => item.id === category) ??
    insightCategories[0];
  const articles =
    selected.id === "all"
      ? insightArticles
      : insightArticles.filter(
          (article) => article.category === selected.label,
        );
  return (
    <section
      id="outlines"
      aria-label="Insight outlines"
      className={styles.listing}
    >
      <Reveal className={styles.filters}>
        <nav
          aria-label="Filter insights by category"
          className={styles.categories}
        >
          {insightCategories.map((item) => (
            <Link
              key={item.id}
              href={
                item.id === "all"
                  ? "/insights#outlines"
                  : `/insights?category=${item.id}#outlines`
              }
              aria-current={selected.id === item.id ? "true" : undefined}
              scroll={false}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className={styles.count} role="status">
          {articles.length} {articles.length === 1 ? "outline" : "outlines"}
        </p>
      </Reveal>
      <ul className={styles.cards} aria-label="Insight outlines" role="list">
        {articles.map((article) => (
          <Reveal as="li" key={article.slug}>
            <InsightCard article={article} />
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className={styles.note}>{insightsContent.note}</p>
      </Reveal>
    </section>
  );
}
