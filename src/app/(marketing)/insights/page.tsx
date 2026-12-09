import { PageHero } from "@/components/common/PageHero";
import { NextStepSection } from "@/components/common/NextStepSection";
import { InsightsListing } from "@/features/insights/components/InsightsListing";
import { insightsContent } from "@/content/insights";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata("Insights", "/insights");

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  return (
    <>
      <PageHero id="insights-heading" {...insightsContent.hero} />
      <InsightsListing category={category} />
      <NextStepSection id="insights-next-step" {...insightsContent.nextStep} />
    </>
  );
}
