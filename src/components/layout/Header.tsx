import { BrandLogo } from "@/components/common/BrandLogo";
import { Navbar } from "@/components/layout/Navbar";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { CTAButton } from "@/components/common/CTAButton";
import { businessCta } from "@/config/navigation";
import styles from "@/components/layout/Header.module.css";
import { Reveal } from "@/components/animations/Reveal";

export function Header() {
  return (
    <header className={`${styles.header} border-b border-light-gray/60`}>
      <Reveal className="mx-auto grid min-h-(--header-height) w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-[clamp(1.25rem,2.8vw,5rem)] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <BrandLogo />
        <Navbar />
        <CTAButton
          href={businessCta.href}
          className="hidden min-h-[clamp(2.75rem,2.8vw,5rem)] justify-self-end rounded-[2px] bg-charcoal px-[clamp(1.25rem,1.4vw,2.5rem)] text-sm font-medium text-white hover:bg-dark-gray xl:inline-flex 2xl:text-[clamp(1rem,1.05vw,1.875rem)]"
        >
          {businessCta.label}
        </CTAButton>
        <MobileNavbar />
      </Reveal>
    </header>
  );
}
