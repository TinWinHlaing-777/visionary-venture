import { SectionContainer } from "@/components/layout/SectionContainer";
import { siteContent } from "@/content/site-content";

export function DevelopmentPlaceholder({ title }: { title: string }) {
  return (
    <SectionContainer>
      <p className="mb-6 text-sm text-muted-foreground">
        {siteContent.developmentLabel}
      </p>
      <h1 className="text-display font-medium tracking-tight">{title}</h1>
      <p className="mt-6 max-w-prose text-lg text-muted-foreground">
        {siteContent.pendingCopy}
      </p>
    </SectionContainer>
  );
}
