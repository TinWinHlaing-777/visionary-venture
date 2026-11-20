import { createPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/features/home/components/HeroSection";

export const metadata = createPageMetadata("Home", "/");

export default function HomePage() {
  return <HeroSection />;
}
