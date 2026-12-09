import { createPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/features/home/components/HeroSection";
import { ApproachSection } from "@/features/home/components/ApproachSection";
import { ServicesSection } from "@/features/services/components/ServicesSection";
import { AudienceSection } from "@/features/home/components/AudienceSection";
import { ConsultingProcessSection } from "@/features/home/components/ConsultingProcessSection";
import { PricingSection } from "@/features/pricing/components/PricingSection";
import { PrinciplesSection } from "@/features/about/components/PrinciplesSection";
import { FAQSection } from "@/features/faq/components/FAQSection";
import { HomeContactSection } from "@/features/contact/components/HomeContactSection";

export const metadata = createPageMetadata("Home", "/");

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ApproachSection />
      <ServicesSection />
      <AudienceSection />
      <ConsultingProcessSection />
      <PricingSection />
      <PrinciplesSection />
      <FAQSection />
      <HomeContactSection />
    </>
  );
}
