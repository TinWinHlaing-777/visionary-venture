"use client";

import { Button } from "@/components/ui/button";
import { MainContainer } from "@/components/layout/MainContainer";
import { Reveal } from "@/components/animations/Reveal";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <MainContainer className="py-section">
        <Reveal className="space-y-6">
          <h1 className="text-heading">Something went wrong</h1>
          <p>Please try loading this page again.</p>
          <Button onClick={reset}>Try again</Button>
        </Reveal>
      </MainContainer>
    </main>
  );
}
