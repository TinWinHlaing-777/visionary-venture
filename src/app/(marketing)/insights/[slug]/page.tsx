import { notFound } from "next/navigation";
import { NextStepSection } from "@/components/common/NextStepSection";
import { insightArticles, insightsContent } from "@/content/insights";
import { InsightArticleHeader } from "@/features/insights/components/InsightArticleHeader";
import { InsightArticleBody } from "@/features/insights/components/InsightArticleBody";
import { createPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return insightArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return createPageMetadata(
    article.title,
    `/insights/${article.slug}`,
    article.excerpt,
  );
}

export default async function InsightPage({
  params,
}: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <article aria-label={article.title}>
        <InsightArticleHeader article={article} />
        <InsightArticleBody article={article} />
      </article>
      <NextStepSection
        id="outline-next-step"
        {...insightsContent.articleNextStep}
      />
    </>
  );
}
