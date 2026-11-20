import Link from "next/link";
import type { Metadata } from "next";
import { MainContainer } from "@/components/layout/MainContainer";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  openGraph: { images: [] },
  twitter: { images: [] },
};

export default function NotFound() {
  return (
    <main id="main-content">
      <MainContainer className="space-y-6 py-section">
        <h1 className="text-heading">Page not found</h1>
        <p>The requested page is unavailable.</p>
        <Link href="/" className="underline underline-offset-4">
          Return home
        </Link>
      </MainContainer>
    </main>
  );
}
