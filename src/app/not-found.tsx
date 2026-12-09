import Link from "next/link";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  openGraph: { images: [] },
  twitter: { images: [] },
};

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <MainContainer className="py-section">
        <Reveal className="space-y-6">
          <h1 className="text-heading">Page not found</h1>
          <p>The requested page is unavailable.</p>
          <Link href="/" className="underline underline-offset-4">
            Return home
          </Link>
        </Reveal>
      </MainContainer>
    </main>
  );
}
