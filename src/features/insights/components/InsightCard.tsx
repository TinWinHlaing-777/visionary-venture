import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InsightArticle } from "@/types/insights";
import styles from "@/features/insights/components/Insights.module.css";

export function InsightCard({ article }: { article: InsightArticle }) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className={styles.card}
      aria-labelledby={`card-${article.slug}`}
    >
      <div className={styles.cardImage}>
        <Image
          src={article.image}
          alt={article.imageAlt}
          width={1200}
          height={800}
          sizes="(max-width: 639px) 85vw, (max-width: 1023px) 41vw, 27vw"
        />
        <span className={styles.badge}>{article.status}</span>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span>{article.category}</span>
          <span>{article.readTime}</span>
        </div>
        <h2 id={`card-${article.slug}`}>{article.title}</h2>
        <p>{article.excerpt}</p>
        <span className={styles.readLink}>
          Read outline <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
