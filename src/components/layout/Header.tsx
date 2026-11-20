import { BrandLogo } from "@/components/common/BrandLogo";
import { MainContainer } from "@/components/layout/MainContainer";
import { Navbar } from "@/components/layout/Navbar";
import { MobileNavbar } from "@/components/layout/MobileNavbar";

export function Header() {
  return (
    <header className="border-b">
      <MainContainer className="flex min-h-20 items-center justify-between gap-6">
        <BrandLogo />
        <Navbar />
        <MobileNavbar />
      </MainContainer>
    </header>
  );
}
