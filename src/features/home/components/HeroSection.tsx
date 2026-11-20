import { SectionContainer } from "@/components/layout/SectionContainer";
import { homeContent } from "@/content/home";

export function HeroSection() {
  return (
    <SectionContainer className="flex min-h-[65svh] items-center">
      <p className="mb-8 text-sm tracking-widest text-muted-foreground uppercase">
        {homeContent.eyebrow}
      </p>
      <h1 className="max-w-4xl text-display font-medium tracking-tight">
        {homeContent.title}
      </h1>
      <p className="mt-6 text-xl sm:text-2xl">{homeContent.description}</p>
      <p className="mt-12 max-w-prose border-t pt-6 text-muted-foreground">
        {homeContent.notice}
      </p>
    </SectionContainer>
  );
}
