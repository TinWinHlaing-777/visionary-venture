"use client";

import { Button } from "@/components/ui/button";
import { MainContainer } from "@/components/layout/MainContainer";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content">
      <MainContainer className="space-y-6 py-section">
        <h1 className="text-heading">Something went wrong</h1>
        <p>Please try loading this page again.</p>
        <Button onClick={reset}>Try again</Button>
      </MainContainer>
    </main>
  );
}
