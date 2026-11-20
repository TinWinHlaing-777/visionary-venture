import { MainContainer } from "@/components/layout/MainContainer";
import { siteContent } from "@/content/site-content";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t">
      <MainContainer className="flex flex-col gap-3 py-8 text-sm sm:flex-row sm:justify-between">
        <p>{siteConfig.name}</p>
        <p className="text-muted-foreground">{siteContent.footer}</p>
      </MainContainer>
    </footer>
  );
}
